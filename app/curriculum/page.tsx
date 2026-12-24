import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import CurriculumSubNav from "./CurriculumSubNav";

export const metadata: Metadata = {
  title: "Curriculum | IVAA Early Years",
  description:
    "What children learn, how they learn it, and how we share their progress with you at IVAA Early Years, Hongasandra.",
};

/* ═════════════ Animations (pure CSS – no client JS) ═════════════
   Only three: hero sun turns, philosophy circles bounce, bunting flags swing.
   Nothing moves for visitors who have asked for reduced motion. */
const animationCss = `
@media (prefers-reduced-motion: no-preference){
  @keyframes cur-bounce{0%,100%{transform:translateY(0) scale(1,1)}35%{transform:translateY(-28px) scale(1.03,.98)}60%{transform:translateY(0) scale(.97,1.04)}78%{transform:translateY(-9px) scale(1,1)}}
  @keyframes cur-spin{to{transform:rotate(360deg)}}
  @keyframes cur-swing{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}

  .cur-bounce{animation:cur-bounce 2.8s ease-in-out infinite}
  .cur-spin{animation:cur-spin 40s linear infinite}
  .cur-swing{transform-origin:top center;animation:cur-swing 3.4s ease-in-out infinite}
}
`;

const delay = (s: number, extra: CSSProperties = {}): CSSProperties => ({
  animationDelay: `${s}s`,
  ...extra,
});

const heroBadges = [
  {
    label: "Play First",
    bg: "bg-[#FDECE6]",
    icon: (
      <path d="M9 4h3a2 2 0 1 1 4 0h3v5a2 2 0 1 1 0 4v5h-5a2 2 0 1 1-4 0H4v-3a2 2 0 1 1 0-4V4h5Z" />
    ),
  },
  {
    label: "Explore",
    bg: "bg-[#E4F2F2]",
    icon: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z" />
      </>
    ),
  },
  {
    label: "Discover",
    bg: "bg-[#FFF6D6]",
    icon: (
      <>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3Z" />
      </>
    ),
  },
  {
    label: "Grow",
    bg: "bg-[#E7F4F4]",
    icon: (
      <>
        <circle cx="12" cy="7.5" r="2.5" />
        <circle cx="6.5" cy="9.5" r="2" />
        <circle cx="17.5" cy="9.5" r="2" />
        <path d="M8 19c.5-2.5 2-3.8 4-3.8s3.5 1.3 4 3.8M3.5 19c.3-1.8 1.4-2.8 3-2.8M20.5 19c-.3-1.8-1.4-2.8-3-2.8" />
      </>
    ),
  },
];

const flowerPetals = [
  { label: "Language", fill: "#ffe58f", angle: 0 },
  { label: "Literacy", fill: "#f9cdbd", angle: 60 },
  { label: "Numbers", fill: "#c7e6e3", angle: 120 },
  { label: "Creativity", fill: "#d3e5b3", angle: 180 },
  { label: "Movement", fill: "#f9cdbd", angle: 240 },
  { label: "Friendship", fill: "#ffe58f", angle: 300 },
];

const ageStages = [
  {
    name: "Playgroup",
    age: "1 yr 10 mo – 2 yrs 10 mo",
    desc: "Rhymes · Sensory play · First friends",
    img: "/images/home/day-outdoor.webp",
    bg: "bg-[#fff0cc]",
    chip: "bg-[#ffe58f]",
    offset: "lg:mt-20",
  },
  {
    name: "Nursery",
    age: "2 yrs 10 mo – 3 yrs 10 mo",
    desc: "Stories · Role play · Counting",
    img: "/images/home/day-story.webp",
    bg: "bg-[#fbe4dc]",
    chip: "bg-[#f9cdbd]",
    offset: "lg:mt-14",
  },
  {
    name: "LKG / Junior KG",
    age: "3 yrs 10 mo – 4 yrs 10 mo",
    desc: "Phonics · Numbers · Art",
    img: "/images/home/day-goodbye.webp",
    bg: "bg-[#e3eed2]",
    chip: "bg-[#d3e5b3]",
    offset: "lg:mt-7",
  },
  {
    name: "UKG / Senior KG",
    age: "4 yrs 10 mo – 5 yrs 10 mo",
    desc: "Reading · Writing · Problem solving",
    img: "/images/home/day-phonics.webp",
    bg: "bg-[#dcecee]",
    chip: "bg-[#c7e6e3]",
    offset: "",
  },
];

const learningAreas = [
  { title: "Language", desc: "Talk, listen, tell stories" },
  { title: "Literacy", desc: "Sounds, letters, early writing" },
  { title: "Numbers", desc: "Count, sort, spot shapes" },
  { title: "Creativity", desc: "Art, music, imagination" },
  { title: "Movement", desc: "Balance, run, build" },
  { title: "Friendship", desc: "Share, wait, care" },
];

const howCards = [
  {
    title: "Explore",
    text: "Montessori-inspired learning",
    bg: "bg-[#ffe58f]",
    rot: "lg:-rotate-2",
  },
  {
    title: "Play",
    text: "Hands-on, every day",
    bg: "bg-[#f9cdbd]",
    rot: "lg:rotate-2",
  },
  {
    title: "Wonder",
    text: "Guided discovery",
    bg: "bg-[#c7e6e3]",
    rot: "lg:-rotate-1",
  },
  {
    title: "Care",
    text: "Indian values",
    bg: "bg-[#d3e5b3]",
    rot: "lg:rotate-2",
  },
];

const flags = [
  { label: "Welcome circle", bg: "bg-[#ffe58f]" },
  { label: "Phonics fun", bg: "bg-[#f9cdbd]" },
  { label: "Snack time", bg: "bg-[#c7e6e3]" },
  { label: "Art & sensory", bg: "bg-[#d3e5b3]" },
  { label: "Outdoor play", bg: "bg-[#ffe58f]" },
  { label: "Story & music", bg: "bg-[#f9cdbd]" },
  { label: "Goodbye circle", bg: "bg-[#c7e6e3]" },
];

const progressSteps = [
  {
    n: "1",
    title: "Observe",
    text: "Watch how each child plays",
    bg: "bg-[#ffe58f]",
  },
  {
    n: "2",
    title: "Collect",
    text: "Work samples and moments",
    bg: "bg-[#f9cdbd]",
  },
  {
    n: "3",
    title: "Review",
    text: "Gentle milestone check-ins",
    bg: "bg-[#c7e6e3]",
  },
  {
    n: "4",
    title: "Share",
    text: "Update and talk with parents",
    bg: "bg-[#d3e5b3]",
  },
];

const parentTouches = [
  { title: "Regular updates", text: "What your child explored this week" },
  {
    title: "Parent–teacher chats",
    text: "Celebrate strengths, plan next steps",
  },
  { title: "An open door", text: "Questions are always welcome" },
];

export default function CurriculumPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: animationCss }} />

      {/* ───── HERO ───── */}
      <section className="overflow-hidden bg-[#FFF9EC] pb-14 pt-8 sm:pb-20 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.15fr] lg:gap-8">
            {/* Left column */}
            <div>
              <nav
                aria-label="Breadcrumb"
                className="text-sm text-[#626B63] sm:text-base"
              >
                <Link href="/" className="underline underline-offset-4">
                  Home
                </Link>{" "}
                / <span className="font-bold text-[#226A3B]">Curriculum</span>
              </nav>

              <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.35rem)] font-extrabold leading-[1.06] tracking-tight">
                A <span className="hl-2">Curriculum</span> That
                <br />
                <span className="hl">Grows</span> With
                <br />
                Your{" "}
                <span className="hl inline-flex items-center gap-2">
                  Child
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#F9BA00]"
                  >
                    <path
                      d="M4 10l6-3M6 16l7-1M5 22l5 2"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
                A play-based, child-centred learning journey that builds
                curiosity, confidence and foundation skills for life.
              </p>

              <Link
                href="/book-a-tour"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#F9BA00] px-7 py-3.5 text-base font-bold text-[#226A3B] shadow-sm transition-colors hover:bg-[#ffd043] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B] sm:text-lg"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M8 3v4M16 3v4M3 10h18" />
                </svg>
                Book a Campus Tour <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Right column: organic wavy blob photo + decorative accents + 4 stacked badges */}
            <div className="relative mx-auto w-full max-w-2xl py-4 lg:max-w-none">
              {/* Decorative sunshine icon (top-left) – slowly turns */}
              <svg
                width="54"
                height="54"
                viewBox="0 0 54 54"
                aria-hidden="true"
                className="cur-spin pointer-events-none absolute left-2 top-0 z-20 text-[#F9BA00] sm:left-4"
              >
                <circle cx="27" cy="27" r="11" fill="currentColor" />
                <path
                  d="M27 4v7M27 43v7M4 27h7M43 27h7M10.7 10.7l4.9 4.9M38.4 38.4l4.9 4.9M43.3 10.7l-4.9 4.9M15.6 38.4l-4.9 4.9"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Small green sparkle dashes (bottom-left) */}
              <svg
                width="30"
                height="30"
                viewBox="0 0 30 30"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-2 z-20 text-[#226A3B] sm:left-4"
              >
                <path
                  d="M6 14l5-2M9 20l4-1M14 25l3-2"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>

              {/* Organic wavy blob frame with photo */}
              <div className="relative mx-auto w-full sm:pr-6">
                <svg
                  viewBox="0 0 560 470"
                  role="img"
                  aria-label="Child playing and learning with colourful building blocks at IVAA Early Years"
                  className="h-auto w-full drop-shadow-[0_22px_45px_rgba(34,106,59,0.16)]"
                >
                  <defs>
                    <clipPath id="curriculum-hero-blob">
                      <path d="M295 26 C398 18 492 78 518 176 C544 274 494 384 398 424 C302 464 176 446 98 386 C20 326 10 242 54 178 C98 114 102 88 152 54 C202 20 232 31 295 26 Z" />
                    </clipPath>
                  </defs>
                  <image
                    href="/images/home/playgroup.webp"
                    width="560"
                    height="470"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#curriculum-hero-blob)"
                  />
                  <path
                    d="M295 26 C398 18 492 78 518 176 C544 274 494 384 398 424 C302 464 176 446 98 386 C20 326 10 242 54 178 C98 114 102 88 152 54 C202 20 232 31 295 26 Z"
                    fill="none"
                    stroke="#C5DCA0"
                    strokeWidth="8"
                  />
                </svg>
              </div>

              {/* 4 Stacked Floating Badges on right */}
              <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:absolute sm:right-0 sm:top-12 sm:mt-0 sm:flex-col sm:items-end sm:gap-3.5">
                {heroBadges.map((b) => (
                  <span
                    key={b.label}
                    className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-display text-sm font-bold text-[#226A3B] shadow-[0_10px_24px_rgba(34,106,59,0.14)] sm:px-5 sm:py-2.5 sm:text-base ${b.bg}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {b.icon}
                    </svg>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Sticky Sub-menu + Sections 1–5 ───── */}
      <div>
        <CurriculumSubNav />

        {/* ───── 1. PHILOSOPHY: overlapping, bouncing circles ───── */}
        <section
          id="philosophy"
          className="scroll-mt-44 bg-[#fffdf7] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#226A3B] sm:text-sm">
                1 · Our learning philosophy
              </p>
              <h2 className="mx-auto mt-3 max-w-3xl text-[clamp(2.25rem,5.5vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight">
                Children learn best when they feel{" "}
                <span className="hl">safe, curious and free.</span>
              </h2>
            </div>

            {/* Overlapping circles (desktop) – outer box positions, inner box bounces */}
            <div className="relative mx-auto mt-10 hidden h-[360px] max-w-[720px] sm:block md:h-[420px]">
              <div className="absolute left-[4%] top-[20px] aspect-square w-[42%] max-w-[300px]">
                <div className="cur-bounce grid h-full w-full place-items-center rounded-full bg-[#ffe58f]/90">
                  <span className="-ml-10 -mt-12 font-display text-3xl font-bold text-[#226A3B] md:-ml-14 md:-mt-16 md:text-4xl">
                    Safe
                  </span>
                </div>
              </div>
              <div className="absolute right-[4%] top-[20px] aspect-square w-[42%] max-w-[300px]">
                <div
                  style={delay(0.45)}
                  className="cur-bounce grid h-full w-full place-items-center rounded-full bg-[#f9cdbd]/90"
                >
                  <span className="-mt-12 ml-10 font-display text-3xl font-bold text-[#226A3B] md:-mt-16 md:ml-14 md:text-4xl">
                    Curious
                  </span>
                </div>
              </div>
              <div className="absolute left-1/2 top-[120px] aspect-square w-[42%] max-w-[300px] -translate-x-1/2 md:top-[140px]">
                <div
                  style={delay(0.9)}
                  className="cur-bounce grid h-full w-full place-items-center rounded-full bg-[#c7e6e3]/90"
                >
                  <span className="mt-16 font-display text-4xl font-bold text-[#226A3B]">
                    Free to play
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile circles */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:hidden">
              <div className="cur-bounce mx-auto grid h-44 w-44 place-items-center rounded-full bg-[#ffe58f]/90 font-display text-3xl font-bold text-[#226A3B]">
                Safe
              </div>
              <div
                style={delay(0.45)}
                className="cur-bounce mx-auto -mt-8 grid h-44 w-44 place-items-center rounded-full bg-[#f9cdbd]/90 font-display text-3xl font-bold text-[#226A3B]"
              >
                Curious
              </div>
              <div
                style={delay(0.9)}
                className="cur-bounce mx-auto -mt-8 grid h-44 w-44 place-items-center rounded-full bg-[#c7e6e3]/90 font-display text-3xl font-bold text-[#226A3B]"
              >
                Free to play
              </div>
            </div>
          </div>
        </section>

        {/* ───── 2. FLOWER: Six petals of everyday learning ───── */}
        <section
          id="learning-areas"
          className="scroll-mt-44 bg-[#e8f2e5] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#226A3B] sm:text-sm">
                2 · What children learn
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight">
                Six petals of <span className="hl">everyday learning</span>
              </h2>
                </div>

            <div className="mt-8">
              <svg
                viewBox="0 0 640 640"
                className="mx-auto block w-full max-w-[540px]"
                role="img"
                aria-label="Six learning areas around every child"
              >
                {flowerPetals.map((p) => {
                  const rad = (p.angle * Math.PI) / 180;
                  const tx = Math.round(320 + 178 * Math.sin(rad));
                  const ty = Math.round(320 - 178 * Math.cos(rad) + 7);
                  return (
                    <g key={p.label}>
                      <path
                        d="M320 320 C252 248 238 158 262 96 C280 54 360 54 378 96 C402 158 388 248 320 320 Z"
                        fill={p.fill}
                        opacity=".96"
                        transform={`rotate(${p.angle} 320 320)`}
                      />
                      <text
                        x={tx}
                        y={ty}
                        textAnchor="middle"
                        className="font-display"
                        fontWeight="700"
                        fontSize="22"
                        fill="#226A3B"
                      >
                        {p.label}
                      </text>
                    </g>
                  );
                })}
                <circle cx="320" cy="320" r="74" fill="#226A3B" />
                <text
                  x="320"
                  y="314"
                  textAnchor="middle"
                  className="font-display"
                  fontWeight="700"
                  fontSize="22"
                  fill="#ffe58f"
                >
                  Every
                </text>
                <text
                  x="320"
                  y="340"
                  textAnchor="middle"
                  className="font-display"
                  fontWeight="700"
                  fontSize="22"
                  fill="#ffe58f"
                >
                  child
                </text>
              </svg>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
              {learningAreas.map((area) => (
                <li key={area.title} className="text-center">
                  <h3 className="text-lg font-extrabold">{area.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3D4540]">
                    {area.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───── 3. GROWTH: Learning by age group ───── */}
        <section
          id="by-age"
          className="scroll-mt-44 bg-[#fffdf7] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#226A3B] sm:text-sm">
                3 · Learning by age group
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight">
                Watch them <span className="hl">grow,</span>{" "}
                <span className="hl-2">step by step</span>
              </h2>
            </div>

            <div className="mt-28 grid items-start gap-x-6 gap-y-28 sm:mt-32 sm:grid-cols-2 sm:gap-y-32 lg:mt-32 lg:grid-cols-4 lg:gap-6">
              {ageStages.map((s) => (
                <div
                  key={s.name}
                  className={`relative rounded-[2rem] px-5 pb-6 pt-24 text-center sm:px-6 sm:pb-7 sm:pt-24 ${s.bg} ${s.offset}`}
                >
                  <div className="pointer-events-none absolute -top-24 left-1/2 z-10 h-44 w-48 -translate-x-1/2 sm:-top-28 sm:h-48 sm:w-52">
                    <Image
                      src={s.img}
                      alt={s.name}
                      fill
                      sizes="(min-width: 1024px) 208px, (min-width: 640px) 208px, 192px"
                      className="object-contain object-bottom [filter:drop-shadow(0_0_2px_#ffffff)_drop-shadow(0_0_2px_#ffffff)_drop-shadow(0_10px_18px_rgba(34,106,59,0.16))]"
                    />
                  </div>
                  <span
                    className={`relative z-20 inline-block rounded-full px-3 py-1 text-xs font-bold text-[#226A3B] ${s.chip}`}
                  >
                    {s.age}
                  </span>
                  <h3 className="relative z-20 mt-3 text-2xl font-extrabold">
                    {s.name}
                  </h3>
                  <p className="relative z-20 mt-1.5 text-sm font-medium leading-relaxed text-[#3D4540]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── 4. HOW: Learning that feels like childhood + bunting flags ───── */}
        <section
          id="how"
          className="theme-dark scroll-mt-44 overflow-hidden bg-[#1d4a35] py-14 text-white sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ffe58f] sm:text-sm">
                4 · How children learn
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight">
                Learning that feels <span className="hl">like childhood.</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {howCards.map((c) => (
                <div
                  key={c.title}
                  className={`theme-light rounded-[2rem] p-8 shadow-[0_12px_0_rgba(24,61,44,0.18)] ${c.bg} ${c.rot}`}
                >
                  <h3 className="font-display text-5xl font-bold leading-none">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-base font-semibold text-[#3D4540]">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Bunting flags – swing one after another */}
            <div className="mt-16">
              <p className="font-display text-2xl font-bold text-[#ffe58f]">
                A day, one flag at a time
              </p>
              <div className="mt-3 h-0.5 rounded bg-white/40" />
              <div className="hidden gap-1.5 lg:flex">
                {flags.map((f, i) => (
                  <div
                    key={f.label}
                    style={delay(i * 0.25)}
                    className={`cur-swing flex h-32 flex-1 justify-center pt-4 [clip-path:polygon(0_0,100%_0,50%_100%)] ${f.bg}`}
                  >
                    <span className="w-24 text-center font-display text-sm font-semibold leading-tight text-[#226A3B]">
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
                {flags.map((f) => (
                  <span
                    key={f.label}
                    className={`rounded-full px-4 py-2 font-display text-sm font-semibold text-[#226A3B] ${f.bg}`}
                  >
                    {f.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───── 5. PROGRESS: Seeing every child grow ───── */}
        <section
          id="progress"
          className="scroll-mt-44 bg-[#edf3e7] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#226A3B] sm:text-sm">
                5 · How we track progress
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight">
                Seeing every child <span className="hl">grow</span>
              </h2>
            </div>

            <div className="relative mt-12">
              <div
                aria-hidden="true"
                className="absolute left-[12%] right-[12%] top-[60px] hidden border-t-[3px] border-dashed border-[#9fbf8a] lg:block"
              />
              <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                {progressSteps.map((s) => (
                  <div key={s.n} className="text-center">
                    <div
                      className={`mx-auto grid h-[120px] w-[120px] place-items-center rounded-full font-display text-5xl font-bold text-[#226A3B] shadow-[0_8px_0_rgba(24,61,44,0.12)] ${s.bg}`}
                    >
                      {s.n}
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold">{s.title}</h3>
                    <p className="mt-1 text-base text-[#3D4540]">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-3">
              {parentTouches.map((p) => (
                <div
                  key={p.title}
                  className="relative rounded-[1.75rem] bg-white px-7 py-6 shadow-[0_8px_0_rgba(24,61,44,0.08)]"
                >
                  <h3 className="text-xl font-extrabold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3D4540] sm:text-base">
                    {p.text}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3 left-9 h-6 w-6 rotate-45 rounded-br-md bg-white"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ───── CTA ───── */}
      <section className="bg-[#fffdf7] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="theme-dark relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#ff9a21] via-[#ef6b5d] to-[#bd5470] px-6 py-16 text-center text-white sm:px-10 sm:py-20">
          <span
            aria-hidden="true"
            className="absolute left-[6%] top-7 h-10 w-10 rounded-full bg-[#ffe58f]/90"
          />
          <span
            aria-hidden="true"
            className="absolute right-[8%] top-12 h-7 w-7 rotate-[20deg] rounded-lg bg-white/50"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-[12%] h-14 w-14 rounded-full bg-[#c7e6e3]/60"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-7 right-[12%] h-11 w-11 -rotate-[14deg] rounded-xl bg-[#ffe58f]/80"
          />

          <h2 className="relative mx-auto max-w-2xl text-[clamp(2.25rem,6vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight">
            See the curriculum <span className="hl">in action</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-base text-[#E8EEE9] sm:text-lg">
            Visit our campus and meet the educators who bring it to life.
          </p>
          <Link
            href="/book-a-tour"
            className="relative mt-7 inline-block rounded-full bg-[#F9BA00] px-8 py-4 text-lg font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Book a Campus Tour
          </Link>
        </div>
      </section>
    </>
  );
}
