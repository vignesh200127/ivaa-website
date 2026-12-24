"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const BRAND_DOTS = [
  { color: "#769B3A", delay: "0ms" },
  { color: "#F9BA00", delay: "140ms" },
  { color: "#4D8F92", delay: "280ms" },
  { color: "#F17E59", delay: "420ms" },
];

export default function Preloader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let rafId: number | undefined;

    const finishLoading = () => {
      rafId = window.requestAnimationFrame(() => {
        if (reducedMotion) {
          setPhase("done");
          return;
        }
        setPhase("fading");
        fadeTimer = setTimeout(() => {
          setPhase("done");
        }, 350);
      });
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
      if (fadeTimer !== undefined) clearTimeout(fadeTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isFading = phase === "fading";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading IVAA Early Years"
      aria-hidden={isFading}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFF9EC] px-6 transition-opacity duration-350 ease-out motion-reduce:transition-none ${
        isFading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Logo Stage */}
        <div className="relative w-[240px] sm:w-[300px] md:w-[340px]">
          {/* Animated Growing Little Leaves (top-left, matching logo) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 72"
            className="ivaa-preloader-stage-decor pointer-events-none absolute -left-[1%] -top-[2%] z-20 w-[21%]"
            fill="none"
          >
            <path
              d="M36 66C14 54 4 32 8 10C28 14 40 34 36 66Z"
              fill="#226A3B"
              className="ivaa-preloader-leaf-left"
            />
            <path
              d="M40 66C40 36 52 16 72 6C74 28 64 52 40 66Z"
              fill="#769B3A"
              className="ivaa-preloader-leaf-right"
            />
          </svg>

          {/* Animated Rising Sun & Rays (top-right, matching logo) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 110 90"
            className="ivaa-preloader-stage-decor pointer-events-none absolute right-[13%] top-[1%] z-20 w-[27%]"
            fill="none"
          >
            <g className="ivaa-preloader-sun">
              <circle cx="55" cy="54" r="21" fill="#F9BA00" />
              <g stroke="#F9BA00" strokeWidth="6" strokeLinecap="round" className="ivaa-preloader-rays">
                <line x1="55" y1="12" x2="55" y2="23" />
                <line x1="25" y1="22" x2="33" y2="30" />
                <line x1="85" y1="22" x2="77" y2="30" />
                <line x1="14" y1="48" x2="25" y2="50" />
                <line x1="96" y1="48" x2="85" y2="50" />
              </g>
            </g>
          </svg>

          {/* Original Official IVAA Early Years Logo */}
          <Image
            src="/images/logo/logo.png"
            alt="IVAA Early Years"
            width={596}
            height={394}
            priority
            className="ivaa-preloader-logo relative z-10 h-auto w-full select-none"
          />
        </div>

        {/* Tagline */}
        <p className="ivaa-preloader-tagline mt-5 text-center font-display text-lg font-semibold tracking-wide text-[#226A3B] sm:text-xl">
          Growing, Learning, Shining...
        </p>

        {/* Four Brand-Coloured Dots */}
        <div className="mt-4 flex items-center gap-2.5" aria-hidden="true">
          {BRAND_DOTS.map((dot) => (
            <span
              key={dot.color}
              className="ivaa-preloader-dot h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3"
              style={{
                backgroundColor: dot.color,
                animationDelay: dot.delay,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
