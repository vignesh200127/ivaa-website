import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProgramStageCards from "./ProgramStageCards";

export const metadata: Metadata = {
  title: "Our Programs | IVAA Early Years",
  description:
    "Explore IVAA’s early years programmes, from Playgroup to Senior KG, plus daycare and after-school care in Hongasandra, Bengaluru.",
};

/* ───────── Data ───────── */
type Program = {
  id: string;
  name: string;
  age: string;
  tagline: string;
  text: string;
  points: string[];
  img: string;
  alt: string;
  chip: string; // chip background
  cutout?: boolean; // transparent PNG shown on white
  card: string; // short label used in the stage cards
  href: string;
};

const programs: Program[] = [
  {
    id: "playgroup",
    name: "Playgroup",
    card: "Playgroup",
    age: "1 yr 10 mo – 2 yrs 10 mo",
    tagline: "Little beginnings, big discoveries.",
    text: "A gentle first step into a world beyond home. Children begin to build confidence, friendships and curiosity through rhymes, sensory play and warm everyday routines.",
    points: [
      "Sharing and turn-taking",
      "First friendships",
      "Rhymes, music and movement",
      "Colours, shapes and textures",
      "Sensory exploration",
      "Early communication",
    ],
    img: "/images/home/playgroup.webp",
    alt: "A smiling toddler stacking colourful rings on a wooden peg",
    chip: "bg-[#fff4cf]",
    href: "/programs/playgroup",
  },
  {
    id: "nursery",
    name: "Nursery",
    card: "Nursery",
    age: "2 yrs 10 mo – 3 yrs 10 mo",
    tagline: "Curiosity becomes a habit.",
    text: "A playful learning environment where children begin to ask questions, express ideas and make sense of the world around them through stories, hands-on activities and guided discovery.",
    points: [
      "Language and communication",
      "Storytelling and role play",
      "Early phonics exposure",
      "Counting and sorting",
      "Fine and gross motor skills",
      "Social confidence",
    ],
    img: "/images/home/nursery.webp",
    alt: "A child painting a rainbow on an easel",
    chip: "bg-[#fbe4dc]",
    href: "/programs/nursery",
  },
  {
    id: "lkg",
    name: "LKG / Junior KG",
    card: "LKG",
    age: "3 yrs 10 mo – 4 yrs 10 mo",
    tagline: "A voice of their own.",
    text: "Children build on what they know through purposeful play and guided activities. Vocabulary, early literacy, number sense and creative expression become part of a richer learning journey.",
    points: [
      "Phonics and pre-reading",
      "Early number concepts",
      "Vocabulary building",
      "Creative arts and expression",
      "Social skills",
      "Independent routines",
    ],
    img: "/images/home/junior-kg.webp",
    alt: "Two children placing counters on wooden number boards",
    chip: "bg-[#edf3e7]",
    href: "/programs/lkg-junior-kg",
  },
  {
    id: "ukg",
    name: "UKG / Senior KG",
    card: "UKG",
    age: "4 yrs 10 mo – 5 yrs 10 mo",
    tagline: "Ready for the next big step.",
    text: "A supportive transition towards formal schooling. Children practise early reading and writing, explore mathematical ideas and develop the confidence to take on new challenges.",
    points: [
      "Reading readiness",
      "Writing practice",
      "Mathematical concepts",
      "Problem solving",
      "Story and language skills",
      "Confidence and independence",
    ],
    img: "/images/home/senior-kg.webp",
    alt: "Two children reading a picture book together",
    chip: "bg-[#dcecee]",
    href: "/programs/ukg-senior-kg",
  },
  {
    id: "daycare",
    name: "Daycare & After-school Care",
    card: "Daycare & After-school Care",
    age: "A caring space beyond school hours",
    tagline: "A second home for longer days.",
    text: "A welcoming extension of the school day, with time for rest, play, meaningful activities and caring adult support. Speak with the IVAA team to understand the routine and availability.",
    points: [
      "Warm welcome and settling in",
      "Creative and hands-on activities",
      "Time to play and unwind",
      "Story and reading moments",
      "Supportive routines",
      "Family communication",
    ],
    img: "/images/home/day-outdoor.webp",
    alt: "A girl in a yellow t-shirt kicking a colourful ball",
    chip: "bg-[#c7e6e3]",
    cutout: true,
    href: "/programs/daycare",
  },
];

const stagePath = [
  { name: "Playgroup", note: "from 1 yr 10 mo", bar: "bg-[#ffe58f]" },
  { name: "Nursery", note: "from 2 yrs 10 mo", bar: "bg-[#f9cdbd]" },
  { name: "LKG / Junior KG", note: "from 3 yrs 10 mo", bar: "bg-[#d3e5b3]" },
  {
    name: "UKG / Senior KG",
    note: "4 yrs 10 mo – 5 yrs 10 mo",
    bar: "bg-[#c7e6e3]",
  },
];

const experience = [
  {
    title: "Learn by doing",
    text: "Stories, art, music and hands-on exploration make ideas come alive.",
    tint: "bg-[#ffe58f]",
    icon: (
      <>
        <path
          d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2-.5-1.2.2-2.4 1.6-2.4H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="11" r="1.2" fill="currentColor" />
        <circle cx="11.5" cy="7.5" r="1.2" fill="currentColor" />
        <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" />
      </>
    ),
  },
  {
    title: "Grow together",
    text: "Everyday moments help children practise friendship, sharing and communication.",
    tint: "bg-[#f9cdbd]",
    icon: (
      <>
        <circle
          cx="9"
          cy="8"
          r="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="17"
          cy="9"
          r="2.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M15.5 14.2c2.7-.4 4.6 1.1 5 4.3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    title: "Find their pace",
    text: "Warm educators and thoughtful routines give children room to build confidence.",
    tint: "bg-[#d9e8b7]",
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

/* ───────── Pieces ───────── */
function ProgramPanel({ p, flip }: { p: Program; flip: boolean }) {
  return (
    <article
      id={p.id}
      data-scroll=""
      className="scroll-mt-60 overflow-hidden rounded-[2rem] border border-[#183d2c]/10 bg-white shadow-[0_20px_50px_-35px_rgba(24,61,44,0.4)]"
    >
      <div className="grid md:grid-cols-2">
        {/* Image */}
        <div
          className={`relative aspect-[4/3] md:aspect-auto md:min-h-[26rem] ${flip ? "md:order-2" : ""} ${
            p.cutout ? "bg-white" : ""
          }`}
        >
          <Image
            src={p.img}
            alt={p.alt}
            fill
            sizes="(min-width: 768px) 560px, 92vw"
            className={
              p.cutout
                ? "object-contain object-bottom p-4 sm:p-8"
                : "object-cover"
            }
          />
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <span
            className={`self-start rounded-full px-4 py-1.5 text-sm font-bold text-[#183d2c] ${p.chip}`}
          >
            {p.age}
          </span>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight">
            {p.name}
          </h2>
          <p className="mt-3 text-lg font-bold text-[#226A3B]">{p.tagline}</p>
          <p className="mt-4 text-base leading-relaxed text-[#3D4540] sm:text-lg">
            {p.text}
          </p>

          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {p.points.map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-3 text-base text-[#3D4540]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 text-sm text-[#ef6b5d]"
                >
                  ✦
                </span>
                {pt}
              </li>
            ))}
          </ul>

          <Link
            href={p.href}
            className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-[#226A3B] px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#19522d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B] sm:text-lg"
          >
            Explore {p.name}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ───────── Page ───────── */
export default function ProgramsPage() {
  return (
    <>
      {/* ───── Hero ───── */}
      <section className="theme-dark bg-[#235c43] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-sm text-[#E8EEE9] sm:text-base"
          >
            <Link href="/" className="underline underline-offset-4">
              Home
            </Link>{" "}
            / <span className="font-bold text-white">Our Programs</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffe58f]">
                Our programs
              </p>
              <h1 className="mt-4 text-[clamp(2.75rem,8vw,5.25rem)] font-extrabold leading-[1.02] tracking-tight">
                <span className="hl-2">Little steps.</span>{" "}
                <span className="hl">Wonderful journeys.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#E8EEE9]">
                Every age brings a new kind of wonder. Explore IVAA’s early
                years programmes, thoughtfully shaped around children’s changing
                interests, abilities and confidence.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/book-a-tour"
                  className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-center text-base font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043]"
                >
                  Book a Campus Tour
                </Link>
                <Link
                  href="#find-your-step"
                  className="rounded-full border border-white px-7 py-3.5 text-center text-base font-bold text-white transition-colors hover:bg-white/10"
                >
                  Explore the journey
                </Link>
              </div>
            </div>

            {/* Hero image with circle backdrop */}
            <div className="relative mx-auto flex w-full max-w-lg items-center justify-center lg:max-w-none">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute aspect-square w-[82%] rounded-full bg-[#2a5c44]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[6%] top-[10%] h-14 w-14 rounded-full bg-[#ffe58f] sm:h-16 sm:w-16"
              />
              <Image
                src="/images/banners/programhero.webp"
                alt="Children learning and playing across IVAA Early Years programs"
                width={1200}
                height={900}
                priority
                sizes="(min-width: 1024px) 560px, 92vw"
                className="relative z-10 h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* Age path */}
          <ol className="mt-12 grid grid-cols-2 gap-x-2 gap-y-6 md:grid-cols-4 md:gap-x-1">
            {stagePath.map((s) => (
              <li key={s.name}>
                <div
                  className={`h-3.5 rounded-full ${s.bar}`}
                  aria-hidden="true"
                />
                <p className="mt-3 text-lg font-extrabold leading-tight">
                  {s.name}
                </p>
                <p className="mt-0.5 text-sm text-[#cfe0d6]">{s.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───── Find their next step + Program panels (shared sticky scope) ───── */}
      <div className="bg-[#fffdf7]">
        <section id="find-your-step" className="scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 sm:pb-8 sm:pt-20 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#235c43]">
                Find their next step
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight">
                <span className="hl-2">One happy childhood,</span>{" "}
                <span className="hl">many milestones.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base text-[#3D4540] sm:text-lg">
                Choose a stage to explore the learning experience, key skills
                and age group.
              </p>
            </div>
          </div>
        </section>

        <ProgramStageCards
          items={programs.map((p) => ({ id: p.id, card: p.card, age: p.age }))}
        />

        {/* ───── Program panels ───── */}
        <section data-no-scroll className="bg-[#f6f5ef]">
          <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:space-y-8 sm:px-6 sm:py-16 lg:px-8">
            {programs.map((p, i) => (
              <ProgramPanel key={p.id} p={p} flip={i % 2 === 1} />
            ))}
          </div>
        </section>
      </div>

      {/* ───── The IVAA experience ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#235c43]">
              The IVAA experience
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Learning that feels{" "}
              <span className="hl">like childhood.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-[#3D4540] sm:text-lg">
              We create space for children to try, wonder, connect and grow at
              their own pace.
            </p>
          </div>

          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {experience.map((e) => (
              <li
                key={e.title}
                className="rounded-[1.75rem] bg-white p-7 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 place-items-center rounded-2xl text-[#183d2c] ${e.tint}`}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24">
                    {e.icon}
                  </svg>
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">
                  {e.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540] sm:text-lg">
                  {e.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="bg-[#fffdf7] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="theme-dark mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#ff9a21] via-[#ef6b5d] to-[#bd5470] px-6 py-14 text-center text-white sm:px-10 sm:py-20">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
            Wherever your child is today, there’s a <span className="hl">next step waiting.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-[#E8EEE9] sm:text-lg">
            Come meet our educators, see the classrooms and discover the IVAA
            experience in person.
          </p>
          <Link
            href="/book-a-tour"
            className="mt-8 inline-block rounded-full bg-[#F9BA00] px-8 py-4 text-lg font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Plan a campus visit
          </Link>
        </div>
      </section>
    </>
  );
}
