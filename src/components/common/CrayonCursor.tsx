"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "pointer" | "media" | "text";

type Burst = {
  id: number;
  x: number;
  y: number;
};

const BURST_DOTS = [
  { bx: "-14px", by: "-14px", color: "#226A3B" },
  { bx: "15px", by: "-12px", color: "#F9BA00" },
  { bx: "18px", by: "8px", color: "#4D8F92" },
  { bx: "-2px", by: "18px", color: "#F17E59" },
  { bx: "-17px", by: "6px", color: "#769B3A" },
];

export default function CrayonCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const burstId = useRef(0);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      if (finePointer.matches) {
        setEnabled(true);
        document.documentElement.classList.add("has-crayon-cursor");
      } else {
        setEnabled(false);
        document.documentElement.classList.remove("has-crayon-cursor");
      }
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (
        target.closest(
          'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea'
        )
      ) {
        return "text";
      }
      if (target.closest('a, button, summary, select, [role="button"], label[for]')) {
        return "pointer";
      }
      if (target.closest("img, article, figure, svg[role='img']")) {
        return "media";
      }
      return "default";
    };

    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
      setMode(resolveMode(e.target));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const onDown = (e: MouseEvent) => {
      setPressed(true);
      if (reduceMotion.matches) return;
      const id = ++burstId.current;
      setBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 450);
    };

    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });

    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      document.documentElement.classList.remove("has-crayon-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  if (!enabled) return null;

  const isHidden = !visible || mode === "text";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Click colour bursts */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          style={{ left: burst.x, top: burst.y }}
          className="pointer-events-none fixed"
        >
          {BURST_DOTS.map((dot, idx) => (
            <span
              key={idx}
              style={
                {
                  backgroundColor: dot.color,
                  "--bx": dot.bx,
                  "--by": dot.by,
                } as React.CSSProperties
              }
              className="animate-crayon-burst absolute h-2 w-2 rounded-full"
            />
          ))}
        </div>
      ))}

      {/* Crayon pointer */}
      <div
        ref={cursorRef}
        className={`fixed left-0 top-0 -translate-x-[3px] -translate-y-[3px] transition-opacity duration-150 will-change-transform ${
          isHidden ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className={`relative transition-transform duration-150 ease-out motion-reduce:transition-none ${
            pressed
              ? "scale-90 -rotate-6"
              : mode === "pointer"
                ? "scale-110 -rotate-12"
                : mode === "media"
                  ? "scale-105 rotate-6"
                  : "scale-100 rotate-0"
          }`}
        >
          {mode === "pointer" ? (
            /* Playful hand / pointer crayon */
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path
                d="M11 4.5a2 2 0 0 1 4 0v9h1.5a2 2 0 0 1 2 2v1h1.5a2 2 0 0 1 2 2v1h1.5a2 2 0 0 1 2 2v3.5c0 3.6-2.9 6.5-6.5 6.5h-4.2c-2.3 0-4.4-1.2-5.6-3.2L8.3 20a2 2 0 0 1 2.7-2.7V4.5Z"
                fill="#F9BA00"
                stroke="#226A3B"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle cx="13" cy="6" r="1.4" fill="#F17E59" />
            </svg>
          ) : (
            /* Compact colourful crayon */
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path
                d="M3 3l5.5 2 15.5 15.5-3.5 3.5L5 8.5 3 3Z"
                fill="#F9BA00"
                stroke="#226A3B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M3 3l5.5 2-3.5 3.5L3 3Z"
                fill="#F17E59"
                stroke="#226A3B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 11.5l3.5-3.5M18 21l3.5-3.5"
                stroke="#226A3B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M20.5 24l3.5-3.5 2 2a2.5 2.5 0 0 1-3.5 3.5l-2-2Z"
                fill="#4D8F92"
                stroke="#226A3B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Subtle sparkle when hovering images or cards */}
          {mode === "media" && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#F9BA00"
              stroke="#769B3A"
              strokeWidth="1.4"
              className="animate-crayon-sparkle absolute -right-2 -top-2"
            >
              <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Z" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
