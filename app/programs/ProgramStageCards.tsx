"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type StageCard = {
  id: string;
  card: string;
  age: string;
};

export default function ProgramStageCards({ items }: { items: StageCard[] }) {
  const [activeId, setActiveId] = useState<string>("");
  const [topOffset, setTopOffset] = useState<number>(128);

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
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div
      style={{ top: `${topOffset}px` }}
      className="sticky z-30 bg-[#fffdf7]/95 py-4 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="flex gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
          {items.map((p) => {
            const isActive = activeId === p.id;
            return (
              <li key={p.id} className="w-48 shrink-0 lg:w-auto">
                <Link
                  href={`#${p.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex h-full flex-col rounded-3xl border p-4 text-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] sm:p-5 ${
                    isActive
                      ? "border-[#235c43] bg-[#edf3e7] shadow-md"
                      : "border-[#183d2c]/10 bg-white hover:shadow-lg"
                  }`}
                >
                  <span className="text-lg font-extrabold text-[#183d2c] sm:text-xl">
                    {p.card}
                  </span>
                  <span className="mt-1.5 text-xs leading-relaxed text-[#3d5247] sm:text-sm">
                    {p.age}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
