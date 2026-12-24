"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const items = [
  { id: "philosophy", label: "Philosophy" },
  { id: "learning-areas", label: "Learning Areas" },
  { id: "by-age", label: "By Age" },
  { id: "how", label: "How We Learn" },
  { id: "progress", label: "Progress" },
];

export default function CurriculumSubNav() {
  const [activeId, setActiveId] = useState<string>("philosophy");
  const [topOffset, setTopOffset] = useState<number>(112);

  useEffect(() => {
    const updateHeaderHeight = () => {
      const header = document.querySelector("header");
      if (header) {
        setTopOffset(Math.round(header.getBoundingClientRect().height));
      }
    };

    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);
    return () => window.removeEventListener("resize", updateHeaderHeight);
  }, []);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{ top: `${topOffset}px` }}
      className="sticky z-30 border-y border-[#226A3B]/10 bg-[#fffdf7]/95 py-2.5 backdrop-blur-sm"
    >
      <nav
        aria-label="Curriculum sections"
        className="mx-auto flex max-w-7xl items-center gap-2.5 overflow-x-auto px-4 py-1 sm:px-6 lg:justify-center lg:px-8"
      >
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <Link
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`shrink-0 rounded-full border px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#226A3B] sm:text-base ${
                isActive
                  ? "border-[#226A3B] bg-[#226A3B] text-white shadow-xs"
                  : "border-[#226A3B]/15 bg-white text-[#226A3B] hover:bg-[#edf3e7]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
