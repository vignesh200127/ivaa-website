import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About IVAA | IVAA Early Years",
  description:
    "After eight wonderful years as T.I.M.E. Kids, Hongasandra, we’re now IVAA Early Years. Same love, same teachers, same campus.",
};

const guides = [
  {
    title: "Care comes first",
    text: "Warm relationships help children feel secure, seen and ready to explore.",
    icon: (
      <path
        d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7C19.5 15.9 12 20.5 12 20.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Curiosity leads",
    text: "We make room for questions, discovery and learning through doing.",
    icon: (
      <path
        d="M12 2c.6 5.2 2.8 8.4 8 10-5.2 1.6-7.4 4.8-8 10-.6-5.2-2.8-8.4-8-10 5.2-1.6 7.4-4.8 8-10Z"
        fill="currentColor"
      />
    ),
  },
  {
    title: "Every child is growing",
    text: "Children develop at their own pace, with encouragement along the way.",
    icon: (
      <>
        <path
          d="M12 21v-9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

const promises = [
  { num: "01", title: "Play-based learning", text: "Stories, music, art and exploration." },
  { num: "02", title: "Caring, experienced educators", text: "Every child known by name." },
  { num: "03", title: "Small batches", text: "Personal attention for each child." },
  { num: "04", title: "A safe, hygienic campus", text: "A second home, kept clean and secure." },
  { num: "05", title: "Strong parent partnership", text: "Open, regular conversations." },
  { num: "06", title: "Indian values", text: "Learning rooted in what families care about." },
];

export default function AboutPage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="overflow-hidden bg-[#fff4cf] pt-10 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#235c43] sm:text-sm">
            About us
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-[clamp(2.5rem,7vw,4.75rem)] font-extrabold leading-[1.06] tracking-tight">
            <span className="hl-2">We’re the people</span>
            <br />
            behind <span className="hl">little wings.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
            Eight years of Hongasandra’s mornings, rhymes and first friendships. Now with a new
            name, IVAA Early Years.
          </p>

          {/* 3-card tilted photo showcase */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 items-end gap-3 sm:mt-12 sm:gap-6 lg:gap-8">
            <div className="relative aspect-[4/4.3] translate-y-5 -rotate-3 overflow-hidden rounded-t-[1.75rem] bg-[#f9cdbd] sm:translate-y-7 sm:rounded-t-[2.25rem]">
              <Image
                src="/images/home/day-welcome.webp"
                alt="Children enjoying circle time at IVAA Early Years"
                fill
                priority
                sizes="(min-width: 1024px) 280px, 33vw"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 aspect-[4/4.7] translate-y-2 overflow-hidden rounded-t-[1.75rem] bg-[#d3e5b3] sm:rounded-t-[2.25rem]">
              <Image
                src="/images/home/campus-facilities.webp"
                alt="Bright IVAA Early Years classroom"
                fill
                priority
                sizes="(min-width: 1024px) 300px, 34vw"
                className="object-cover"
              />
            </div>

            <div className="relative aspect-[4/4.3] translate-y-5 rotate-3 overflow-hidden rounded-t-[1.75rem] bg-[#c7e6e3] sm:translate-y-7 sm:rounded-t-[2.25rem]">
              <Image
                src="/images/home/campus-activities.webp"
                alt="Outdoor play at IVAA Early Years"
                fill
                priority
                sizes="(min-width: 1024px) 280px, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── A new beginning ───────── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#235c43]">
              A new beginning
            </p>
            <h2 className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight">
              Childhood deserves <span className="hl">room to bloom.</span>
            </h2>
          </div>
          <div className="max-w-xl space-y-4 text-lg leading-relaxed text-[#3D4540] lg:pt-3">
            <p>
              For eight years, families in Hongasandra trusted us as T.I.M.E. Kids. Today, that
              trust takes a new flight as IVAA Early Years.
            </p>
            <p>
              IVAA is a place where childhood is celebrated, curiosity is nurtured and every child
              has room to grow at their own pace. We believe the early years are for falling in
              love with learning.
            </p>
            <p>
              In our warm, joyful classrooms, children learn through play, stories, music, art and
              exploration.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Mission & Vision ───────── */}
      <section className="bg-[#fffdf7]" aria-label="Mission and vision">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 pb-14 sm:px-6 sm:pb-20 md:grid-cols-2 md:gap-6 lg:px-8">
          <article className="rounded-[2rem] bg-[#ffe58f] p-7 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#235c43]">
              Our mission
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-tight">
              Make early learning <span className="hl">joyful, safe and personal.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              To give every child a warm, play-based start to learning, with caring educators,
              small batches and a safe, hygienic campus.
            </p>
          </article>

          <article className="rounded-[2rem] bg-[#f9cdbd] p-7 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#235c43]">
              Our vision
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-tight">
              Every child rooted in love and <span className="hl">ready to fly.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              A community where children grow at their own pace, curious about the world and
              confident in who they are.
            </p>
          </article>
        </div>
      </section>

      {/* ───────── Six promises / Why IVAA ───────── */}
      <section id="why-ivaa" data-no-scroll className="scroll-mt-36 bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:items-start lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-36">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#235c43] sm:text-sm">
              What we stand for
            </p>
            <h2 className="mt-3 max-w-sm text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.08] tracking-tight">
              Six promises to <span className="hl">every family</span>
            </h2>
          </div>

          <ol className="divide-y divide-[#183d2c]/10">
            {promises.map((p) => (
              <li
                key={p.num}
                className="flex items-start gap-5 py-5 first:pt-0 last:pb-0 sm:gap-7 sm:py-6"
              >
                <span className="font-display text-2xl font-bold leading-none text-[#f9c74f] sm:text-3xl">
                  {p.num}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold sm:text-xl">{p.title}</h3>
                  <p className="mt-1 text-sm text-[#3D4540] sm:text-base">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── What guides us ───────── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#235c43]">
              What guides us
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Little people. <span className="hl">Limitless possibilities.</span>
            </h2>
          </div>

          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {guides.map((g) => (
              <li key={g.title} className="rounded-[1.75rem] bg-white p-7 sm:p-8">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="text-[#183d2c]"
                >
                  {g.icon}
                </svg>
                <h3 className="mt-5 text-2xl font-extrabold">{g.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540] sm:text-lg">
                  {g.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="bg-[#fffdf7] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="theme-dark mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#ff9a21] via-[#ef6b5d] to-[#bd5470] px-6 py-14 text-center text-white sm:px-10 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
            Get to know the people behind the <span className="hl">little beginnings.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-[#E8EEE9] sm:text-lg">
            Visit our campus, meet our educators and experience the IVAA environment.
          </p>
          <Link
            href="/book-a-tour"
            className="mt-8 inline-block rounded-full bg-[#F9BA00] px-8 py-4 text-lg font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Plan your visit
          </Link>
        </div>
      </section>
    </>
  );
}
