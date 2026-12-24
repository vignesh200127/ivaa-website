"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="bg-[#fffdf7]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
        {/* Copy */}
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#235c43] sm:text-sm">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#f9c74f]"
              aria-hidden="true"
            />
            Preschool &amp; daycare in Hongasandra
          </p>

          <h1 className="mt-4 text-[clamp(2.2rem,8vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight">
            Where <span className="hl-2">Little Wings</span> Take{" "}
            <span className="hl inline-block border-b-[6px] border-[#F9BA00]">
              Flight
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
            <strong className="text-[#226A3B]">Same Nest, New Wings.</strong>{" "}
            After eight wonderful years as T.I.M.E. Kids, Hongasandra, we’re now
            IVAA Early Years. Same love, same teachers, same campus, with an
            identity of our own.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/book-a-tour"
              className="rounded-full bg-[#226A3B] px-7 py-3.5 text-center font-bold text-white transition-colors hover:bg-[#19522d]"
            >
              Book a Campus Tour
            </Link>
            <Link
              href="/programs"
              className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-center font-bold text-[#226A3B] transition-colors hover:bg-[#f0ad00]"
            >
              Explore Programs
            </Link>
          </div>
        </div>

        {/* Arch photo */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-t-[14rem] rounded-b-[3rem] border-2 border-[#cfe0b9] p-2 sm:p-3">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[13rem] rounded-b-[2.5rem]">
              <Image
                src="/images/banners/hero-flight.webp"
                alt="Two smiling children playing outdoors, one holding up a paper bird"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="absolute right-0 top-6 grid h-14 w-14 place-items-center rounded-full bg-[#f9c74f] text-2xl text-[#183d2c] sm:h-16 sm:w-16 lg:right-2"
          >
            ✦
          </span>

          <p className="absolute -bottom-4 left-3 rounded-2xl bg-[#ffe58f] px-4 py-3 text-sm text-[#183d2c] shadow-md sm:left-6 sm:text-base">
            <strong>8 years</strong> of trust in Hongasandra
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- AboutSection ---------- */
const highlights = [
  { icon: "✿", label: "Play-based learning" },
  { icon: "✷", label: "Small batches" },
  { icon: "♥", label: "Experienced educators" },
  { icon: "✦", label: "Preschool + daycare" },
];

function AboutSection() {
  return (
    <>
      {/* Highlights strip */}
      <div className="border-y border-[#183d2c]/10 bg-[#edf3e7]">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-3 px-4 py-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {highlights.map((h) => (
            <li
              key={h.label}
              className="flex items-center gap-2.5 text-sm font-bold text-[#183d2c] sm:text-base lg:justify-center"
            >
              <span aria-hidden="true">{h.icon}</span>
              {h.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Our story */}
      <section id="about" className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#235c43] sm:text-sm">
              Our story
            </p>
            <h2 className="mt-4 text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Same nest.
              <br />
              <span className="hl">New wings.</span>
              <br />
              <span className="hl-2">Same heart.</span>
            </h2>
          </div>

          <div className="max-w-xl space-y-4 text-base leading-relaxed text-[#3D4540] sm:text-lg lg:pt-2">
            <p>
              For eight years, parents in Hongasandra trusted us as T.I.M.E.
              Kids. Today, that trust takes a new flight as IVAA Early Years.
            </p>
            <p>
              IVAA means a new beginning. It’s a place where childhood is
              celebrated, curiosity is nurtured, and every child has room to
              grow at their own pace.
            </p>
            <p>
              We believe the early years are for falling in love with learning.
              In our warm, joyful classrooms, children learn through play,
              stories, music, art and exploration.
            </p>
            <Link
              href="#founder"
              className="inline-block font-bold underline decoration-2 underline-offset-4 hover:text-[#235c43]"
            >
              Read our founder’s message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- StatsSection ---------- */
const reasons = [
  {
    icon: "✦",
    tint: "bg-[#ffe58f]",
    title: "Eight years of trust in Hongasandra",
    detail:
      "Hundreds of local families have grown with us since our first batch.",
  },
  {
    icon: "♡",
    tint: "bg-[#f9cdbd]",
    title: "Experienced, caring educators",
    detail:
      "Our teachers know every child by name, and by how they like to learn.",
  },
  {
    icon: "✿",
    tint: "bg-[#c7e6e3]",
    title: "Play-based, child-centred learning",
    detail:
      "Children learn through stories, music, art and hands-on exploration.",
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
    detail:
      "Regular updates and open conversations, so you’re always in the loop.",
  },
];

function StatsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#edf3e7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#235c43] sm:text-sm">
            Why IVAA?
          </p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-tight tracking-tight">
            What <span className="hl-2">families</span> can <span className="hl">count on</span>
          </h2>
        </div>

        <ul className="mt-10 grid items-start gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const open = openIndex === i;
            return (
              <li
                key={r.title}
                className="rounded-3xl border border-[#183d2c]/10 bg-white"
              >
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
                  <span className="flex-1 font-bold text-[#183d2c]">
                    {r.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xl font-bold text-[#183d2c]"
                  >
                    {open ? "−" : "+"}
                  </span>
                </button>
                <p
                  id={`reason-${i}`}
                  hidden={!open}
                  className="px-4 pb-5 pl-[4.75rem] text-[#3D4540]"
                >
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

/* ---------- AcademicSection ---------- */
const programs = [
  {
    name: "Playgroup",
    age: "1 yr 10 mo – 2 yrs 10 mo",
    text: "First steps away from home, filled with rhymes, sensory play and love.",
    img: "/images/home/playgroup.webp",
    card: "bg-[#fff4cf]",
    chip: "bg-[#ffe58f]",
  },
  {
    name: "Nursery",
    age: "2 yrs 10 mo – 3 yrs 10 mo",
    text: "Language, motor skills and social confidence through joyful play.",
    img: "/images/home/nursery.webp",
    card: "bg-[#fbe4dc]",
    chip: "bg-[#f9cdbd]",
  },
  {
    name: "LKG / Junior KG",
    age: "3 yrs 10 mo – 4 yrs 10 mo",
    text: "Phonics, numbers, stories and creative exploration.",
    img: "/images/home/junior-kg.webp",
    card: "bg-[#edf3e7]",
    chip: "bg-[#d3e5b3]",
  },
  {
    name: "UKG / Senior KG",
    age: "4 yrs 10 mo – 5 yrs 10 mo",
    text: "School readiness through reading, writing, confidence and independence.",
    img: "/images/home/senior-kg.webp",
    card: "bg-[#dcecee]",
    chip: "bg-[#c7e6e3]",
  },
];

function AcademicSection() {
  return (
    <section id="programs" className="bg-[#f3f7ec]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#235c43]">
            Our programs
          </p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight">
            <span className="hl-2">Room to grow</span> <span className="hl block">at every stage</span>
          </h2>
          <p className="mt-4 text-[#3D4540]">
            Explore Playgroup to Senior KG, with daycare and after-school care
            for families who need it.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {programs.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col gap-4 rounded-3xl p-3 sm:flex-row sm:items-center ${p.card}`}
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl sm:aspect-square sm:w-40 lg:w-44">
                <Image
                  src={p.img}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 176px, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="px-1 pb-2 sm:pb-0 sm:pr-4">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold text-[#183d2c] ${p.chip}`}
                >
                  {p.age}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">{p.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#3D4540]">
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="theme-dark mt-4 flex flex-col gap-4 rounded-3xl bg-[#235c43] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-2xl font-extrabold">
              Daycare &amp; <span className="hl">after-school care</span>
            </h3>
            <p className="mt-1 text-sm text-[#E8EEE9] sm:text-base">
              A safe second home with homework support, time to play and
              nutritious care.
            </p>
          </div>
          <Link
            href="/book-a-tour"
            className="shrink-0 rounded-full bg-[#F9BA00] px-6 py-3 text-center font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043]"
          >
            Ask about daycare
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- DayAtIvaa ---------- */
const steps = [
  {
    title: "Welcome Circle",
    text: "Say hello and settle in together.",
    img: "/images/home/day-welcome.webp",
    bg: "bg-[#f9c74f]",
  },
  {
    title: "Phonics & Language Fun",
    text: "Explore sounds, rhymes and new words.",
    img: "/images/home/day-phonics.webp",
    bg: "bg-[#f4a99a]",
  },
  {
    title: "Snack & Social Time",
    text: "Share a snack and chat with friends.",
    img: "/images/home/day-snack.webp",
    bg: "bg-[#9fd3c7]",
  },
  {
    title: "Art & Sensory Play",
    text: "Discover colours, textures and shapes.",
    img: "/images/home/day-art.webp",
    bg: "bg-[#f9c74f]",
  },
  {
    title: "Outdoor Play & Motor Skills",
    text: "Move, balance and play outside.",
    img: "/images/home/day-outdoor.webp",
    bg: "bg-[#f4a99a]",
  },
  {
    title: "Story & Music",
    text: "Listen, sing and imagine together.",
    img: "/images/home/day-story.webp",
    bg: "bg-[#9fd3c7]",
  },
  {
    title: "Goodbye Circle",
    text: "Remember a favourite moment and say goodbye.",
    img: "/images/home/day-goodbye.webp",
    bg: "bg-[#f9c74f]",
  },
];

/**
 * Desktop (lg+): the section is tall and its content is sticky, so scrolling
 * reveals one step at a time. Smaller screens: a swipeable row, all visible.
 */
function DayAtIvaa() {
  const wrapRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1); // 1 = everything visible (no-JS / mobile)
  const [visible, setVisible] = useState(steps.length);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const el = wrapRef.current;
      if (!el || !desktop.matches || reduce.matches) {
        setProgress(1);
        setVisible(steps.length);
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const raw = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      const p = Math.min(1, raw / 0.85); // finish a little before the section ends
      setProgress(p);
      setVisible(
        Math.min(steps.length, Math.max(1, Math.ceil(p * steps.length))),
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    desktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      id="a-day-at-ivaa"
      data-no-scroll
      className="theme-dark bg-[#235c43] text-white lg:h-[350vh]"
    >
      <div className="lg:sticky lg:top-28 lg:flex lg:min-h-[calc(100vh-7rem)] lg:items-center">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#ffe58f]">
            Our approach
          </p>
          <h2 className="mt-3 text-[clamp(2.5rem,7vw,4.5rem)] font-extrabold leading-none tracking-tight">
            <span className="hl-2">A Day</span> at <span className="hl">IVAA</span>
          </h2>
          <p className="mt-4 max-w-xl text-[#E8EEE9]">
            Montessori-inspired learning, hands-on play and Indian values come
            together in a daily routine that gives children room to find their
            own voice.
          </p>
          <p className="mt-4 hidden text-sm text-[#ffe58f] lg:block">
            Scroll to follow the day ↓
          </p>
          <p className="mt-4 text-sm text-[#ffe58f] lg:hidden">
            Swipe to follow the day →
          </p>

          {/* Steps */}
          <ol className="-mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:snap-none lg:gap-0 lg:overflow-visible lg:px-0">
            {steps.map((s, i) => {
              const shown = i < visible;
              const active = i === visible - 1;
              return (
                <li
                  key={s.title}
                  className={`relative w-36 shrink-0 snap-start text-center transition-all duration-500 sm:w-40 lg:w-auto lg:flex-1 lg:px-2 ${
                    shown
                      ? "opacity-100 lg:translate-y-0"
                      : "lg:translate-y-4 lg:opacity-0"
                  }`}
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -left-2 top-16 hidden h-px w-4 bg-[#ffe58f] lg:block"
                    />
                  )}
                  <div
                    className={`relative mx-auto h-28 w-24 overflow-hidden rounded-t-full rounded-b-[45%] sm:h-32 sm:w-28 xl:h-36 xl:w-32 ${s.bg}`}
                  >
                    <Image
                      src={s.img}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                    />
                  </div>
                  <h3
                    className={`mt-3 text-sm font-extrabold leading-tight sm:text-base ${active ? "text-[#ffe58f]" : "text-white"}`}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-white/85 sm:text-sm">
                    {s.text}
                  </p>
                </li>
              );
            })}
          </ol>

          {/* Progress bar */}
          <div
            className="mt-4 h-1 w-full rounded-full bg-white/25"
            role="presentation"
          >
            <div
              className="h-full rounded-full bg-[#ffe58f] transition-[width] duration-300"
              style={{
                width: `${Math.max(progress, 1 / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- CampusSection ---------- */
const cards = [
  {
    title: "Our campus & facilities",
    desc: "Bright classrooms, outdoor play zones and child-friendly corners built for curiosity.",
    href: "/campus#facilities",
    img: "/images/home/campus-facilities.webp",
  },
  {
    title: "Safety & hygiene",
    desc: "Clean spaces, safe routines and attentive supervision throughout the day.",
    href: "/campus#safety",
    img: "/images/home/campus-safety.webp",
  },
  {
    title: "Parent partnership",
    desc: "Open communication, regular updates and shared milestones with every family.",
    href: "/campus#parents",
    img: "/images/home/campus-parents.webp",
  },
  {
    title: "Beyond the classroom",
    desc: "Festivals, themed activity days and joyful moments that bring our community together.",
    href: "/campus#beyond",
    img: "/images/home/campus-activities.webp",
  },
];

function CampusSection() {
  return (
    <section id="campus-life" className="bg-[#fffdf7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#235c43]">
          Campus life
        </p>
        <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight">
          Space to <span className="hl">play</span> and <span className="hl-2">explore</span>
        </h2>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {cards.map((c) => (
            <li key={c.title}>
              <Link
                href={c.href}
                className="group block aspect-[3/4] [perspective:1000px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B] lg:aspect-[4/5]"
              >
                <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] motion-reduce:transition-none motion-reduce:group-hover:[transform:none] motion-reduce:group-focus-visible:[transform:none]">
                  {/* Front Side */}
                  <div className="absolute inset-0 h-full w-full overflow-hidden rounded-2xl [backface-visibility:hidden] sm:rounded-3xl">
                    <Image
                      src={c.img}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#183d2c]/90 via-[#183d2c]/20 to-transparent"
                    />
                    <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                      <span className="text-base font-extrabold leading-tight text-white sm:text-lg lg:text-xl">
                        {c.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F9BA00] text-sm font-bold text-[#226A3B] sm:h-8 sm:w-8 sm:text-base"
                      >
                        +
                      </span>
                    </span>
                  </div>

                  {/* Back Side */}
                  <div className="theme-dark absolute inset-0 flex h-full w-full flex-col justify-between rounded-2xl bg-[#226A3B] p-3 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] sm:rounded-3xl sm:p-5 lg:p-6">
                    <div>
                      <h3 className="text-sm font-extrabold leading-tight text-white sm:text-lg lg:text-xl">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-4 text-[11px] leading-snug text-[#E8EEE9] sm:mt-3 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                        {c.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
const quotes = [
  {
    text: "They made sure to make him comfortable and not push him into activities unless he was interested. After few months he really enjoyed going there.",
    who: "Playgroup parent",
  },
  {
    text: "Five stars are not enough for this school to be reviewed.",
    who: "Ishaan’s grandmother",
  },
  {
    text: "Thank you for 5 wonderful years of support, learning, and cherished memories.",
    who: "Teacher Savitha",
  },
];

function Testimonials() {
  return (
    <>
      {/* Founder's message */}
      <section id="founder" className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8">
          <div className="order-2 md:order-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#235c43]">
              Founder’s message
            </p>
            <h2 className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-tight">
              <span className="hl-2">Rooted in love.</span>
              <span className="hl block">Ready to fly.</span>
            </h2>
            <blockquote className="mt-6 max-w-xl text-lg font-semibold leading-relaxed text-[#3D4540] sm:text-xl">
              “For 8 years, I watched hundreds of little ones take their first
              steps into learning at Hongasandra. IVAA is my dream to give them
              an identity of their own — a place that is rooted in love and
              ready to fly. Thank you for trusting us with your most precious
              gift.”
            </blockquote>
            <p className="mt-4 text-sm font-bold text-[#626B63]">
              Director, IVAA Early Years
            </p>
          </div>

          <div className="order-1 mx-auto w-full max-w-xs md:order-2 md:max-w-none">
            <div className="rounded-t-[12rem] rounded-b-3xl border border-[#b9d3a0] p-1.5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[11rem] rounded-b-[1.25rem]">
                <Image
                  src="/images/home/founder-placeholder.webp"
                  alt="Director of IVAA Early Years"
                  fill
                  sizes="(min-width: 768px) 400px, 80vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parent voices */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#235c43]">
            The IVAA community
          </p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight">
            In their <span className="hl">own words</span>
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {quotes.map((q) => (
              <li key={q.who}>
                <figure className="flex h-full flex-col justify-between rounded-3xl border border-[#183d2c]/15 bg-white p-6">
                  <blockquote className="text-sm leading-relaxed text-[#3D4540] sm:text-base">
                    “{q.text}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-bold text-[#626B63]">
                    {q.who}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ---------- CTASection ---------- */
function CTASection() {
  return (
    <section className="bg-[#fffdf7] px-4 pb-16 pt-4 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#ffe58f] px-6 py-12 text-center sm:px-10 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-wider text-[#235c43]">
          Playgroup to UKG + daycare
        </p>
        <h2 className="mt-3 text-[clamp(2rem,6vw,4rem)] font-extrabold leading-tight tracking-tight">
          <span className="hl-2">Admissions</span> Open <span className="hl">2026–27</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[#3D4540]">
          Visit our campus, meet our teachers and see how children learn and
          play at IVAA.
        </p>
        <Link
          href="/book-a-tour"
          className="mt-6 inline-block rounded-full bg-[#226A3B] px-7 py-3.5 font-bold text-white transition-colors hover:bg-[#19522d]"
        >
          Book a Free Campus Tour
        </Link>
        <p className="mt-4 text-sm text-[#626B63]">Hongasandra, Bengaluru</p>
      </div>
    </section>
  );
}

/* ---------- Home ---------- */
export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <StatsSection />
      <AcademicSection />
      <DayAtIvaa />
      <CampusSection />
      <Testimonials />
      <CTASection />
    </>
  );
}
