import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Approach | IVAA Early Years",
  description:
    "Stories, music, movement, creative activities and hands-on discovery. Explore the Montessori-inspired approach at IVAA Early Years, Hongasandra.",
};

/* ───────── Data ───────── */
const chips = [
  { label: "Stories", pos: "left-0 top-[4%]", bg: "bg-[#ffe58f]" },
  { label: "Music", pos: "right-0 top-[10%]", bg: "bg-[#f9cdbd]" },
  { label: "Movement", pos: "-right-1 top-[48%]", bg: "bg-[#c7e6e3]" },
  { label: "Creative play", pos: "-left-1 bottom-[20%]", bg: "bg-[#d3e5b3]" },
  { label: "Hands-on discovery", pos: "bottom-[6%] right-[4%]", bg: "bg-white" },
];

const ideas = [
  {
    n: "1",
    title: "Montessori-inspired learning",
    text: "Child-sized spaces and purposeful activities that invite children to explore.",
    bg: "bg-[#ffe58f]",
    num: "text-[#f9c74f]",
  },
  {
    n: "2",
    title: "Hands-on play",
    text: "Stories, music, art and movement that make ideas come alive.",
    bg: "bg-[#f9cdbd]",
    num: "text-[#ef6b5d]",
  },
  {
    n: "3",
    title: "Indian values",
    text: "Warmth, respect and community woven into the everyday routine.",
    bg: "bg-[#c7e6e3]",
    num: "text-[#1f8a82]",
  },
];

const skills = [
  {
    label: "Communication",
    bg: "bg-[#ffe58f]",
    icon: (
      <path d="M21 14.5a2 2 0 0 1-2 2H8l-4 4V5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v9Z" />
    ),
  },
  {
    label: "Movement",
    bg: "bg-[#f9cdbd]",
    icon: (
      <>
        <circle cx="14" cy="5.5" r="2" />
        <path d="m7 19 3.5-5.5 2.5 2 3-5.5 3 2.5M6 12.5l4-2 2.5 1.5" />
      </>
    ),
  },
  {
    label: "Creativity",
    bg: "bg-[#c7e6e3]",
    icon: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2-.5-1.2.2-2.4 1.6-2.4H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z" />
        <circle cx="8" cy="11" r="1" fill="currentColor" stroke="none" />
        <circle cx="11.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "Independence",
    bg: "bg-[#d3e5b3]",
    icon: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z" />
      </>
    ),
  },
  {
    label: "Social learning",
    bg: "bg-[#f9cdbd]",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="16.5" cy="9.5" r="2.5" />
        <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 14.8c2.4-.3 4.2 1 4.8 4.2" />
      </>
    ),
  },
  {
    label: "Curiosity",
    bg: "bg-[#ffe58f]",
    icon: (
      <>
        <circle cx="10.5" cy="10.5" r="5.5" />
        <path d="m15 15 5 5" />
      </>
    ),
  },
];

const ages = [
  { name: "Playgroup", line: "Little beginnings, big discoveries.", bg: "bg-[#fff4cf]", href: "/programs#playgroup" },
  { name: "Nursery", line: "Curiosity becomes a habit.", bg: "bg-[#fbe4dc]", href: "/programs#nursery" },
  { name: "LKG / Junior KG", line: "A voice of their own.", bg: "bg-[#edf3e7]", href: "/programs#lkg" },
  { name: "UKG / Senior KG", line: "Ready for the next big step.", bg: "bg-[#dcecee]", href: "/programs#ukg" },
];

const promise = [
  {
    title: "Warm relationships",
    text: "Patient support as children settle, connect and gain confidence.",
    tint: "bg-[#f9cdbd]",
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
    title: "Active exploration",
    text: "Hands-on opportunities to investigate and make discoveries.",
    tint: "bg-[#ffe58f]",
    icon: (
      <>
        <circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Whole-child growth",
    text: "Attention to communication, movement, creativity and social learning.",
    tint: "bg-[#c7e6e3]",
    icon: (
      <>
        <path d="M4 17a8 8 0 0 1 16 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M7.5 17a4.5 4.5 0 0 1 9 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
];

const faqs = [
  {
    q: "Is the daily schedule fixed?",
    a: "Every day follows familiar routines with fresh things to explore. Exact class schedules can be confirmed with the campus team.",
  },
  {
    q: "What does “Montessori-inspired” mean here?",
    a: "Hands-on play, purposeful activities and room for children to explore at their own pace.",
  },
  {
    q: "Do you offer daycare?",
    a: "Yes, daycare and after-school care are available. Speak with the IVAA team about routine and availability.",
  },
  {
    q: "Can I see the classrooms?",
    a: "Of course. Book a campus tour and meet our educators in person.",
  },
];

const Eyebrow = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p className={`text-sm font-bold uppercase tracking-[0.18em] text-[#235c43] ${className}`}>
    {children}
  </p>
);
const h2Cls =
  "mt-3 text-[clamp(2.25rem,5.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight";

/* ───────── Page ───────── */
export default function ApproachPage() {
  return (
    <>
      {/* ───── 1. Hero: orbiting chips ───── */}
      <section className="overflow-hidden bg-[#dcecee]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#3d5247] sm:text-base">
              <Link href="/" className="underline underline-offset-4">
                Home
              </Link>{" "}
              / <span className="font-bold text-[#183d2c]">Our Approach</span>
            </nav>
            <Eyebrow className="mt-8">Our approach</Eyebrow>
            <h1 className="mt-4 text-[clamp(2.75rem,8vw,5.25rem)] font-extrabold leading-[1.05] tracking-tight">
              <span className="hl-2">Curiosity in motion.</span>{" "}
              <span className="hl underline decoration-[#F9BA00] decoration-wavy decoration-[3px] underline-offset-[10px]">
                Confidence in bloom.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3D4540]">
              Stories, music, movement, creative activities and hands-on discovery come together in
              a day shaped around the wonder of early childhood.
            </p>
            <Link
              href="/programs"
              className="mt-8 inline-block rounded-full bg-[#226A3B] px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#19522d]"
            >
              Explore programmes
            </Link>
          </div>

          {/* Circle photo + floating chips */}
          <div className="relative mx-auto aspect-square w-full max-w-md px-3 lg:max-w-none">
            <span
              aria-hidden="true"
              className="absolute inset-3 rounded-full border-2 border-dashed border-[#1f8a82] sm:inset-5"
            />
            <div className="absolute inset-[12%] overflow-hidden rounded-full bg-[#e1d4f3]">
              <Image
                src="/images/home/day-art.webp"
                alt="A smiling girl holding a paintbrush and a colourful palette"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 80vw"
                className="object-contain object-bottom"
              />
            </div>
            {chips.map((c) => (
              <span
                key={c.label}
                className={`absolute rounded-full px-3.5 py-2 text-sm font-extrabold text-[#183d2c] shadow-[0_10px_28px_rgba(24,61,44,0.15)] sm:px-5 sm:py-3 sm:text-lg ${c.pos} ${c.bg}`}
              >
                {c.label}
              </span>
            ))}
            <p className="absolute -bottom-3 left-[8%] -rotate-3 rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-[#183d2c] shadow-lg sm:px-5 sm:py-3 sm:text-base">
              Wonder is welcome here <span aria-hidden="true">✦</span>
            </p>
          </div>
        </div>
      </section>

      {/* ───── 2. How children learn ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8">
          <div>
            <Eyebrow>How children learn</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Learning is more than <span className="hl">worksheets.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Children make sense of the world through meaningful experiences. Our learning
              environment brings together play, communication, creative expression and
              opportunities to practise independence.
            </p>
          </div>
          <div className="relative mx-auto aspect-[4/4.4] w-full max-w-sm lg:max-w-none">
            <Image
              src="/images/home/day-story.webp"
              alt="A girl sitting cross-legged reading a picture book"
              fill
              sizes="(min-width: 1024px) 460px, 80vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      {/* ───── 3. Three ideas ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow>Our approach in three ideas</Eyebrow>
            <h2 className={h2Cls}>
              Room to find <span className="hl">their own voice</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {ideas.map((i) => (
              <li key={i.title} className={`rounded-[2rem] p-7 sm:p-9 md:min-h-[17.5rem] ${i.bg}`}>
                <span aria-hidden="true" className={`text-6xl font-extrabold leading-none ${i.num}`}>
                  {i.n}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">{i.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540]">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 4. What children build ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <Eyebrow>What children build</Eyebrow>
            <h2 className={h2Cls}>
              Skills that <span className="hl">grow with play</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {skills.map((s) => (
              <li
                key={s.label}
                className="flex items-center gap-4 rounded-[1.75rem] border border-[#183d2c]/10 bg-white px-6 py-5"
              >
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[#183d2c] ${s.bg}`}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {s.icon}
                  </svg>
                </span>
                <span className="text-xl font-extrabold text-[#183d2c] sm:text-2xl">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 5. The approach at every age ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow>The approach at every age</Eyebrow>
            <h2 className={h2Cls}>
              One approach, <span className="hl">four stages</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ages.map((a) => (
              <li key={a.name}>
                <Link
                  href={a.href}
                  className={`flex h-full min-h-[12rem] flex-col justify-end rounded-[1.75rem] p-6 transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] sm:p-7 ${a.bg}`}
                >
                  <h3 className="text-2xl font-extrabold">{a.name}</h3>
                  <p className="mt-2 text-base text-[#3D4540]">{a.line}</p>
                  <span className="mt-3 font-bold text-[#226A3B]">Explore →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 6. Our promise ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <Eyebrow>Our promise</Eyebrow>
            <h2 className={`mx-auto max-w-3xl ${h2Cls}`}>
              Every child deserves to <span className="hl">feel seen.</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {promise.map((p) => (
              <li
                key={p.title}
                className="rounded-[1.75rem] border border-[#183d2c]/10 bg-white p-7 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 place-items-center rounded-2xl text-[#183d2c] ${p.tint}`}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24">
                    {p.icon}
                  </svg>
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540] sm:text-lg">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 7. Quote strip ───── */}
      <section className="theme-dark bg-[#235c43] text-center text-white">
        <figure className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <blockquote className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-snug text-white">
            “Five stars are not enough for this school to be reviewed.”
          </blockquote>
          <figcaption className="mt-4 font-bold text-[#F9BA00]">Ishaan’s grandmother</figcaption>
        </figure>
      </section>

      {/* ───── 8. FAQ ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8">
          <div>
            <Eyebrow>Good to know</Eyebrow>
            <h2 className={h2Cls}>Questions parents ask</h2>
            <p className="mt-4 text-base text-[#3d5247] sm:text-lg">
              Can’t find your answer? Our campus team is happy to help.
            </p>
          </div>
          <div className="border-t border-[#183d2c]/15">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-[#183d2c]/15 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-extrabold text-[#183d2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] sm:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-3xl leading-none text-[#235c43] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3d5247] sm:text-lg">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 9. CTA ───── */}
      <section className="bg-[#fffdf7] px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="theme-dark mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#ff9a21] via-[#ef6b5d] to-[#bd5470] px-6 py-14 text-center text-white sm:px-10 sm:py-20">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
            See the approach <span className="hl">in action.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-[#E8EEE9] sm:text-lg">
            Come meet our educators, see the classrooms and discover the IVAA experience in person.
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
