"use client";

import { useState } from "react";

const reasons = [
  {
    icon: "✦",
    tint: "bg-[#ffe58f]",
    title: "Eight years of trust in Hongasandra",
    detail: "Hundreds of local families have grown with us since our first batch.",
  },
  {
    icon: "♡",
    tint: "bg-[#f9cdbd]",
    title: "Experienced, caring educators",
    detail: "Our teachers know every child by name, and by how they like to learn.",
  },
  {
    icon: "✿",
    tint: "bg-[#c7e6e3]",
    title: "Play-based, child-centred learning",
    detail: "Children learn through stories, music, art and hands-on exploration.",
  },
  {
    icon: "✓",
    tint: "bg-[#d9e8b7]",
    title: "A safe, hygienic campus",
    detail: "Clean, secure classrooms and play areas, looked after every day.",
  },
  {
    icon: "✷",
    tint: "bg-[#f9cdbd]",
    title: "Small batches and personal attention",
    detail: "Small groups mean each child is seen, heard and supported.",
  },
  {
    icon: "◎",
    tint: "bg-[#c7e6e3]",
    title: "Strong parent partnerships",
    detail: "Regular updates and open conversations, so you’re always in the loop.",
  },
];

export default function StatsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#edf3e7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#235c43] sm:text-sm">
            Why IVAA?
          </p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-tight tracking-tight text-[#1b3a2a]">
            What families can <span className="text-[#235c43]">count on</span>
          </h2>
        </div>

        <ul className="mt-10 grid items-start gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const open = openIndex === i;
            return (
              <li key={r.title} className="rounded-3xl border border-[#183d2c]/10 bg-white">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`reason-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center gap-4 rounded-3xl p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#235c43]"
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg text-[#183d2c] ${r.tint}`}
                  >
                    {r.icon}
                  </span>
                  <span className="flex-1 font-bold text-[#183d2c]">{r.title}</span>
                  <span aria-hidden="true" className="text-xl font-bold text-[#183d2c]">
                    {open ? "−" : "+"}
                  </span>
                </button>
                <p id={`reason-${i}`} hidden={!open} className="px-4 pb-5 pl-[4.75rem] text-[#3d5247]">
                  {r.detail}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
