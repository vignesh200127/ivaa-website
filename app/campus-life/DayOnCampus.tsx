"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const steps = [
  { title: "Welcome Circle", text: "Say hello and settle in together.", img: "/images/home/day-welcome.webp", bg: "bg-[#ffe58f]" },
  { title: "Phonics & Language Fun", text: "Explore sounds, rhymes and new words.", img: "/images/home/day-phonics.webp", bg: "bg-[#f9cdbd]" },
  { title: "Snack & Social Time", text: "Share a snack and chat with friends.", img: "/images/home/day-snack.webp", bg: "bg-[#c7e6e3]" },
  { title: "Art & Sensory Play", text: "Discover colours, textures and shapes.", img: "/images/home/day-art.webp", bg: "bg-[#ffe58f]" },
  { title: "Outdoor Play & Motor Skills", text: "Move, balance and play outside.", img: "/images/home/day-outdoor.webp", bg: "bg-[#f9cdbd]" },
  { title: "Story & Music", text: "Listen, sing and imagine together.", img: "/images/home/day-story.webp", bg: "bg-[#c7e6e3]" },
  { title: "Goodbye Circle", text: "Remember a favourite moment and say goodbye.", img: "/images/home/day-goodbye.webp", bg: "bg-[#ffe58f]" },
];

const N = steps.length;

/* Mobile: each step fades up as it scrolls into view */
function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`relative pl-14 transition-all duration-700 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {children}
    </li>
  );
}

export default function DayOnCampus() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  // Desktop: scroll position drives the active step
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      const el = wrapRef.current;
      if (!el || !desktop.matches) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const raw = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(raw);
      setActive(Math.min(N - 1, Math.floor(raw * N)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Clicking a step scrolls to its position
  const goTo = useCallback((i: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / N) * total, behavior: "smooth" });
  }, []);

  return (
    <section id="day-on-campus" data-no-scroll className="theme-dark bg-[#235c43] text-white">
      {/* ─────────── Desktop: sticky scroll stepper ─────────── */}
      <div ref={wrapRef} className="relative hidden lg:block lg:h-[550vh]">
        <div className="sticky top-0 flex min-h-screen items-center">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_1.15fr] items-center gap-14 px-8 py-16">
            {/* Left: heading + stepper */}
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffe58f]">
                A day on campus
              </p>
              <h2 className="mt-3 text-5xl font-extrabold leading-tight tracking-tight xl:text-6xl">
                From hello to <span className="hl">goodbye</span>
              </h2>

              <ol className="relative mt-10">
                {/* progress track */}
                <span aria-hidden="true" className="absolute bottom-5 left-[21px] top-5 w-0.5 bg-white/20" />
                <span
                  aria-hidden="true"
                  className="absolute left-[21px] top-5 w-0.5 bg-[#ffe58f] transition-[height] duration-300"
                  style={{ height: `calc((100% - 2.5rem) * ${progress})` }}
                />
                {steps.map((s, i) => {
                  const done = i < active;
                  const current = i === active;
                  return (
                    <li key={s.title} className="relative">
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={current ? "step" : undefined}
                        className="flex w-full items-start gap-4 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe58f]"
                      >
                        <span
                          className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 text-base font-extrabold transition-all duration-300 ${
                            current
                              ? "scale-110 border-[#ffe58f] bg-[#ffe58f] text-[#183d2c] shadow-[0_0_0_6px_rgba(255,229,143,0.25)]"
                              : done
                              ? "border-[#ffe58f] bg-[#ffe58f] text-[#183d2c]"
                              : "border-white/30 bg-[#235c43] text-white/70"
                          }`}
                        >
                          {done ? "✓" : i + 1}
                        </span>
                        <span className="pt-2">
                          <span
                            className={`block text-lg font-extrabold transition-colors ${
                              current ? "text-[#ffe58f]" : done ? "text-white" : "text-white/60"
                            }`}
                          >
                            {s.title}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-6 text-sm text-[#ffe58f]">Scroll to follow the day ↓</p>
            </div>

            {/* Right: active step card */}
            <div>
              <div className="relative h-[34rem]">
                {steps.map((s, i) => (
                  <article
                    key={s.title}
                    aria-hidden={i !== active}
                    className={`theme-light absolute inset-0 grid grid-rows-[1fr_auto] overflow-hidden rounded-[2.25rem] text-[#3D4540] transition-all duration-500 motion-reduce:transition-none ${s.bg} ${
                      i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
                    }`}
                  >
                    <div className="relative">
                      <Image src={s.img} alt="" fill sizes="600px" className="object-contain object-bottom px-10 pt-6" />
                    </div>
                    <div className="bg-white/55 p-8">
                      <p className="text-sm font-bold uppercase tracking-wider text-[#235c43]">
                        Step {i + 1} of {N}
                      </p>
                      <h3 className="mt-1 text-3xl font-extrabold">{s.title}</h3>
                      <p className="mt-2 text-lg text-[#235c43]">{s.text}</p>
                    </div>
                  </article>
                ))}
              </div>

              {/* mini dots */}
              <div className="mt-5 flex items-center gap-2" aria-hidden="true">
                {steps.map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active ? "w-10 bg-[#ffe58f]" : i < active ? "w-4 bg-[#ffe58f]/70" : "w-4 bg-white/25"
                    }`}
                  />
                ))}
              </div>
              <p className="sr-only" aria-live="polite">
                Step {active + 1} of {N}: {steps[active].title}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────── Mobile / tablet: vertical timeline ─────────── */}
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20 lg:hidden">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffe58f]">A day on campus</p>
        <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          From hello to <span className="hl">goodbye</span>
        </h2>

        <ol className="relative mt-10 space-y-6">
          <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-[#ffe58f]/40" />
          {steps.map((s, i) => (
            <Reveal key={s.title}>
              <span className="absolute left-0 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-[#ffe58f] text-base font-extrabold text-[#183d2c]">
                {i + 1}
              </span>
              <div className={`theme-light flex items-center gap-4 overflow-hidden rounded-3xl p-4 text-[#3D4540] ${s.bg}`}>
                <div className="relative h-24 w-20 shrink-0 sm:h-28 sm:w-24">
                  <Image src={s.img} alt="" fill sizes="96px" className="object-contain object-bottom" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold leading-tight">{s.title}</h3>
                  <p className="mt-1 text-sm text-[#235c43] sm:text-base">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
