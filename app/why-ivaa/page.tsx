import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why IVAA | IVAA Early Years",
  description:
    "Discover why families in Hongasandra, Bengaluru trust IVAA Early Years — experienced educators, safe spaces, play-based learning, and warm parent partnership.",
};

const differentiators = [
  {
    title: "8+ Years of Local Trust",
    text: "Rooted in Hongasandra for eight wonderful years, nurturing hundreds of neighbourhood families.",
    bg: "bg-[#fff0cc]",
    iconBg: "bg-[#ffe58f]",
    icon: (
      <path d="M12 2l2.6 5.3 5.9.9-4.2 4.1 1 5.9L12 15.4l-5.3 2.8 1-5.9-4.2-4.1 5.9-.9L12 2Z" />
    ),
  },
  {
    title: "Small Batch Sizes",
    text: "Thoughtful educator-to-child ratios so every child is known by name, pace, and personality.",
    bg: "bg-[#fbe4dc]",
    iconBg: "bg-[#f9cdbd]",
    icon: (
      <>
        <circle cx="9" cy="8.5" r="2.8" />
        <circle cx="16.5" cy="9.5" r="2.2" />
        <path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15c2.4-.3 4.2 1 4.8 3.7" />
      </>
    ),
  },
  {
    title: "Play-First Learning",
    text: "Stories, music, sensory play, and hands-on discovery instead of early academic pressure.",
    bg: "bg-[#e3eed2]",
    iconBg: "bg-[#d3e5b3]",
    icon: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z" />
      </>
    ),
  },
  {
    title: "Warm, Experienced Educators",
    text: "Patient teachers and caregivers who bring consistency, affection, and calm daily routines.",
    bg: "bg-[#dcecee]",
    iconBg: "bg-[#c7e6e3]",
    icon: (
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7C19.5 15.9 12 20.5 12 20.5Z" />
    ),
  },
  {
    title: "Preschool + Daycare",
    text: "Seamless Playgroup to UKG programmes paired with caring extended-hours daycare.",
    bg: "bg-[#ece8f6]",
    iconBg: "bg-[#d9cdf0]",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5v4.8l3.2 2" />
      </>
    ),
  },
  {
    title: "Close Parent Partnership",
    text: "Open communication, regular classroom glimpses, and genuine teamwork with every family.",
    bg: "bg-[#fff0cc]",
    iconBg: "bg-[#ffe58f]",
    icon: (
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1L3 20.5l1.5-4.8A8.4 8.4 0 0 1 3.5 11.5 8.5 8.5 0 1 1 21 11.5Z" />
    ),
  },
];

const approachPillars = [
  {
    title: "Montessori-Inspired",
    text: "Child-sized shelves, inviting corners, and purposeful materials that build independence.",
    bg: "bg-[#ffe58f]",
  },
  {
    title: "Hands-On Discovery",
    text: "Children touch, sort, pour, stack, and explore ideas through real-world play.",
    bg: "bg-[#f9cdbd]",
  },
  {
    title: "Stories, Music & Art",
    text: "Rhymes, storytelling, movement, and creative expression woven into every morning.",
    bg: "bg-[#c7e6e3]",
  },
  {
    title: "Indian Values",
    text: "Kindness, respect, sharing, and community celebrations that feel like home.",
    bg: "bg-[#d3e5b3]",
  },
];

const safetyPillars = [
  {
    title: "Clean & Hygienic Spaces",
    text: "Sanitised classrooms, child-safe materials, and clean dining and rest areas.",
  },
  {
    title: "Child-Friendly Design",
    text: "Rounded edges, bright natural light, and age-appropriate play equipment.",
  },
  {
    title: "Attentive Supervision",
    text: "Caring adults present across every classroom, transition, and outdoor play session.",
  },
  {
    title: "Predictable Routines",
    text: "Gentle daily rhythms that help young children feel settled, secure, and confident.",
  },
];

const parentTouchpoints = [
  {
    title: "Weekly Glimpses",
    text: "Regular updates on stories, songs, themes, and classroom moments your child enjoyed.",
    bg: "bg-[#fff0cc]",
  },
  {
    title: "Open-Door Chats",
    text: "Friendly check-ins at drop-off or pick-up, plus unhurried parent–teacher conversations.",
    bg: "bg-[#dcecee]",
  },
  {
    title: "Shared Celebrations",
    text: "Festivals, activity mornings, and milestone days that bring families and teachers together.",
    bg: "bg-[#fbe4dc]",
  },
];

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-xs font-bold uppercase tracking-[0.18em] text-[#226A3B] sm:text-sm ${className}`}>
    {children}
  </p>
);

export default function WhyIvaaPage() {
  return (
    <>
      {/* ───── 1. Hero – First impression ───── */}
      <section className="overflow-hidden bg-[#FFF9EC] bg-[radial-gradient(ellipse_at_top_right,#e3eed2_0%,transparent_52%),radial-gradient(ellipse_at_bottom_left,#ffe8a0_0%,transparent_48%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#626B63] sm:text-base">
              <Link href="/" className="underline underline-offset-4">
                Home
              </Link>{" "}
              / <span className="font-bold text-[#226A3B]">Why IVAA</span>
            </nav>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e3eed2] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#226A3B] sm:text-sm">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F9BA00]" />
              Why IVAA Early Years
            </p>

            <h1 className="mt-4 text-[clamp(2.5rem,7vw,4.65rem)] font-bold leading-[1.05] tracking-tight">
              A gentle nest where <span className="hl">little wings</span>{" "}
              <span className="hl-2">take flight.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
              After eight wonderful years in Hongasandra, IVAA Early Years brings together the
              warmth of familiar teachers, unhurried play-based learning, and a campus built around
              how young children truly grow.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-a-tour"
                className="rounded-full bg-[#226A3B] px-7 py-3.5 text-center text-base font-bold text-white hover:bg-[#19522d]"
              >
                Book a Campus Tour
              </Link>
              <Link
                href="/programs"
                className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-center text-base font-bold text-[#226A3B] hover:bg-[#ffd043]"
              >
                Explore Our Programs
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#226A3B]/15 pt-6">
              <div>
                <dt className="text-xs font-medium text-[#626B63] sm:text-sm">In Hongasandra</dt>
                <dd className="font-display text-xl font-bold text-[#226A3B] sm:text-2xl">8+ Years</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#626B63] sm:text-sm">Classrooms</dt>
                <dd className="font-display text-xl font-bold text-[#226A3B] sm:text-2xl">Small Batches</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#626B63] sm:text-sm">Age Groups</dt>
                <dd className="font-display text-xl font-bold text-[#226A3B] sm:text-2xl">1.8 – 6 Yrs</dd>
              </div>
            </dl>
          </div>

          {/* Right visual: layered collage */}
          <div className="relative mx-auto w-full max-w-lg pb-10 lg:max-w-none">
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 top-6 z-20 text-[#F9BA00] sm:left-0"
            >
              <path
                d="M22 4l2.8 11.2L36 18l-11.2 2.8L22 32l-2.8-11.2L8 18l11.2-2.8L22 4Z"
                fill="currentColor"
              />
            </svg>

            <div className="relative ml-auto w-[88%] overflow-hidden rounded-[2.5rem] rounded-tr-[6.5rem] border-4 border-white bg-[#e3eed2] shadow-[0_24px_48px_-20px_rgba(34,106,59,0.22)]">
              <div className="relative aspect-[4/4.1]">
                <Image
                  src="/images/home/playgroup.webp"
                  alt="Smiling young child playing and learning with colourful blocks at IVAA Early Years"
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 85vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="relative -mt-20 w-[48%] overflow-hidden rounded-[2rem] border-4 border-[#FFF9EC] bg-[#fbe4dc] shadow-xl sm:-mt-24">
              <div className="relative aspect-[4/3.6]">
                <Image
                  src="/images/home/nursery.webp"
                  alt="Child painting creatively at IVAA Early Years"
                  fill
                  sizes="(min-width: 1024px) 240px, 45vw"
                  className="object-cover"
                />
              </div>
            </div>

            <p className="absolute -top-3 right-2 rotate-3 rounded-full bg-[#F9BA00] px-4 py-2 text-xs font-bold text-[#226A3B] shadow-md sm:right-6 sm:px-5 sm:py-2.5 sm:text-sm">
              Same Nest, New Wings ✦
            </p>

            <div className="absolute bottom-2 right-0 rounded-2xl border border-[#226A3B]/10 bg-white px-4 py-3 shadow-lg sm:right-4 sm:px-5 sm:py-3.5">
              <p className="font-display text-sm font-bold text-[#226A3B] sm:text-base">
                Play-based &amp; nurturing
              </p>
              <p className="text-xs text-[#626B63]">Preschool · Daycare · After-school</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 2. Why Choose IVAA – Key differentiators ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Why choose IVAA</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
              <span className="hl-2">What makes</span> IVAA <span className="hl">feel different</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Every detail of our campus and routine is designed around comfort, curiosity, and
              parent peace of mind.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d) => (
              <li
                key={d.title}
                className={`group rounded-[2rem] border border-[#226A3B]/10 p-6 sm:p-7 ${d.bg}`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 place-items-center rounded-2xl text-[#226A3B] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${d.iconBg}`}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {d.icon}
                  </svg>
                </span>
                <h3 className="mt-4 text-xl font-semibold sm:text-2xl">{d.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540]">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 3. More Than a Preschool – Emotional connection ───── */}
      <section className="bg-[#fff4cf]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-md overflow-hidden rounded-t-[11rem] rounded-b-[2.25rem] bg-[#d3e5b3] lg:max-w-none">
            <Image
              src="/images/home/campus-activities.webp"
              alt="Children enjoying joyful activities together at IVAA Early Years"
              fill
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover"
            />
          </div>

          <div>
            <Eyebrow>More than a preschool</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
              <span className="hl-2">Same nest.</span> <span className="hl">Same heart.</span>
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              <p>
                A child’s first school shouldn’t feel rushed or overwhelming. It should feel like a
                warm, welcoming extension of home where every morning begins with a smile.
              </p>
              <p>
                At IVAA, we give little ones room to settle in gently, build their first real
                friendships, and fall in love with learning at a pace that honours who they are.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 font-bold text-[#226A3B] underline decoration-2 underline-offset-4 hover:text-[#4D8F92]"
            >
              Read our full story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───── 4. Our Learning Approach – Educational value ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Our learning approach</Eyebrow>
              <h2 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
                Curiosity leads, <span className="hl">confidence follows</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/our-approach"
                className="rounded-full bg-[#226A3B] px-6 py-3 text-sm font-bold text-white hover:bg-[#19522d] sm:text-base"
              >
                Explore Our Approach
              </Link>
              <Link
                href="/curriculum"
                className="rounded-full bg-[#F9BA00] px-6 py-3 text-sm font-bold text-[#226A3B] hover:bg-[#ffd043] sm:text-base"
              >
                See Curriculum
              </Link>
            </div>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approachPillars.map((p) => (
              <li key={p.title} className={`rounded-[2rem] p-6 sm:p-7 ${p.bg}`}>
                <h3 className="text-xl font-semibold sm:text-2xl">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540]">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 5. Safe Environment – Parent confidence ───── */}
      <section className="theme-dark bg-[#1d4a35] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffe58f] sm:text-sm">
              Safe environment
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
              Built for <span className="hl-2">peace of mind,</span>{" "}
              <span className="hl">every single day</span>
            </h2>
            <p className="body-copy mt-4 text-base leading-relaxed sm:text-lg">
              Safety and hygiene are woven into every corner of our Hongasandra campus so children
              can explore freely and parents can feel completely assured.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {safetyPillars.map((s) => (
              <li
                key={s.title}
                className="rounded-[2rem] border border-white/15 bg-white/10 p-6 sm:p-7"
              >
                <h3 className="text-xl font-semibold sm:text-2xl">{s.title}</h3>
                <p className="body-copy mt-2 text-base leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 6. Our Educators – Trust and care ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">
          <div>
            <Eyebrow>Our educators</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
              Patient hands, <span className="hl">caring hearts</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Our teachers and caregivers are the soul of IVAA. With small batches and ongoing
              mentoring in early childhood practices, they notice the little things—a shy smile, a
              new word, a proud first drawing.
            </p>

            <blockquote className="mt-6 rounded-3xl border border-[#226A3B]/15 bg-white p-6">
              <p className="text-lg font-medium leading-relaxed text-[#3D4540]">
                “Thank you for 5 wonderful years of support, learning, and cherished memories.”
              </p>
              <footer className="mt-3 text-sm font-bold text-[#226A3B]">Teacher Savitha</footer>
            </blockquote>

            <Link
              href="/careers"
              className="mt-6 inline-flex items-center gap-1.5 font-bold text-[#226A3B] underline decoration-2 underline-offset-4 hover:text-[#4D8F92]"
            >
              See careers at IVAA <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="relative mx-auto aspect-[4/3.4] w-full max-w-md overflow-hidden rounded-[2.5rem] rounded-tl-[6rem] bg-[#d3e5b3] shadow-md lg:max-w-none">
            <Image
              src="/images/home/campus-parents.webp"
              alt="IVAA Early Years educators and families smiling together"
              fill
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ───── 7. Parent Partnership – Communication ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Parent partnership</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
              Growing together, <span className="hl">hand in hand</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              You are your child’s first teacher. We keep communication warm, transparent, and
              consistent all year round.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {parentTouchpoints.map((item) => (
              <li
                key={item.title}
                className={`rounded-[2rem] border border-[#226A3B]/10 p-6 sm:p-8 ${item.bg}`}
              >
                <h3 className="text-xl font-semibold sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#3D4540]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 8. Final CTA – Campus visit ───── */}
      <section className="bg-[#fffdf7] px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2.25rem] bg-[#ffe8a0] px-6 py-14 text-center sm:px-10 sm:py-16">
          <Eyebrow>Visit our campus</Eyebrow>
          <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(2rem,5.5vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
            Come see where <span className="hl">little wings</span>{" "}
            <span className="hl-2">take flight</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
            Walk through our classrooms in Hongasandra, meet our educators, and experience the IVAA
            atmosphere in person.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/book-a-tour"
              className="rounded-full bg-[#226A3B] px-8 py-4 text-base font-bold text-white hover:bg-[#19522d] sm:text-lg"
            >
              Book a Campus Tour
            </Link>
            <Link
              href="/admissions"
              className="rounded-full border border-[#226A3B] bg-white/70 px-8 py-4 text-base font-bold text-[#226A3B] hover:bg-white sm:text-lg"
            >
              Explore Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
