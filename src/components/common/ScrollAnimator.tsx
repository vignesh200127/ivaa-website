"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SECTION_SELECTOR =
  "main section:not([data-no-scroll]), footer:not([data-no-scroll]), [data-scroll]";

/**
 * Observes sections, footer, `[data-scroll]`, and key content elements
 * (headings, paragraphs, cards, and images) site-wide for subtle scroll-in
 * and restrained scroll-out animations.
 */
export default function ScrollAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      document.documentElement.dataset.scrollReady = "true";
      return;
    }

    let sectionObserver: IntersectionObserver | null = null;
    let elementObserver: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    let rafId = 0;
    const observed = new WeakSet<HTMLElement>();
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const markVisibleIfInView = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.dataset.in = "true";
        el.dataset.revealed = "true";
      }
    };

    const tagSectionChildren = (section: HTMLElement, isFirstSection: boolean) => {
      if (isFirstSection || section.id === "day-on-campus" || section.hasAttribute("data-no-scroll")) {
        return;
      }

      // Headings
      section.querySelectorAll<HTMLElement>("h1, h2, h3").forEach((el) => {
        if (el.dataset.anim || el.closest(".sticky, [data-no-scroll], nav")) return;
        el.dataset.anim = "heading";
        markVisibleIfInView(el);
      });

      // Paragraphs & quotes
      section.querySelectorAll<HTMLElement>("p:not(.sr-only), blockquote").forEach((el) => {
        if (el.dataset.anim || el.closest(".sticky, [data-no-scroll], nav, li")) return;
        el.dataset.anim = "copy";
        markVisibleIfInView(el);
      });

      // Card lists / grids (staggered)
      section.querySelectorAll<HTMLElement>("ul, ol").forEach((list) => {
        if (list.closest(".sticky, [data-no-scroll], nav")) return;
        const items = Array.from(list.children).filter(
          (child): child is HTMLElement => child.tagName === "LI"
        );
        if (items.length < 2) return;
        items.forEach((item, idx) => {
          if (item.dataset.anim) return;
          item.dataset.anim = "card";
          const step = isMobile ? 50 : 85;
          const cap = isMobile ? 150 : 340;
          item.style.setProperty("--anim-delay", `${Math.min(idx * step, cap)}ms`);
          markVisibleIfInView(item);
        });
      });

      // Images (skip images inside cards so card + image don't double-animate)
      section.querySelectorAll<HTMLElement>("img").forEach((img) => {
        if (img.dataset.anim || img.closest(".sticky, [data-no-scroll], [data-anim='card']")) return;
        img.dataset.anim = "media";
        markVisibleIfInView(img);
      });
    };

    const observeTargets = () => {
      if (!sectionObserver || !elementObserver) return;

      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
      const firstSection = sections[0];

      document.querySelectorAll<HTMLElement>(SECTION_SELECTOR).forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          if (el === firstSection) {
            el.dataset.in = "true";
            el.dataset.revealed = "true";
          } else {
            markVisibleIfInView(el);
          }
          sectionObserver?.observe(el);
        }
        if (el.tagName === "SECTION") {
          tagSectionChildren(el, el === firstSection);
        }
      });

      document.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          elementObserver?.observe(el);
        }
      });
    };

    const initObserver = () => {
      rafId = window.requestAnimationFrame(() => {
        sectionObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const target = entry.target as HTMLElement;
              if (entry.isIntersecting) {
                target.dataset.in = "true";
                target.dataset.revealed = "true";
              } else if (target.dataset.revealed === "true") {
                target.dataset.in = "false";
              }
            }
          },
          {
            threshold: 0.02,
            rootMargin: "0px 0px -4% 0px",
          }
        );

        // Granular child elements animate in once cleanly and stay visible
        elementObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const target = entry.target as HTMLElement;
                target.dataset.in = "true";
                elementObserver?.unobserve(target);
              }
            }
          },
          {
            threshold: 0.04,
            rootMargin: "0px 0px -5% 0px",
          }
        );

        observeTargets();
        document.documentElement.dataset.scrollReady = "true";

        const main = document.querySelector("main");
        if (main) {
          mo = new MutationObserver(() => observeTargets());
          mo.observe(main, { childList: true, subtree: true });
        }
      });
    };

    if (document.readyState === "complete") {
      initObserver();
    } else {
      window.addEventListener("load", initObserver, { once: true });
    }

    return () => {
      window.removeEventListener("load", initObserver);
      window.cancelAnimationFrame(rafId);
      mo?.disconnect();
      sectionObserver?.disconnect();
      elementObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
