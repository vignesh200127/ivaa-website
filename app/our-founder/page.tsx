import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Founder | IVAA Early Years",
  description:
    "Meet Ms. Ananya Rao, Founder & Director of IVAA Early Years. Explore our founder’s story, vision, mission, milestones, and leadership team.",
};

const milestones = [
  {
    year: "2018",
    title: "The Beginning",
    text: "IVAA was established with a vision for quality early learning.",
    bg: "bg-[#769B3A]",
    icon: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z" />
      </>
    ),
  },
  {
    year: "2020",
    title: "First Campus",
    text: "Launched our first preschool, setting the foundation for growth.",
    bg: "bg-[#F9BA00]",
    icon: (
      <>
        <path d="M3 20h18" />
        <path d="M5 20V8l7-4 7 4v12" />
        <path d="M9 20v-5h6v5" />
      </>
    ),
  },
  {
    year: "2023",
    title: "Expanding Horizons",
    text: "Welcomed more families and strengthened our learning ecosystem.",
    bg: "bg-[#4D8F92]",
    icon: (
      <>
        <circle cx="9" cy="8.5" r="2.8" />
        <circle cx="16.5" cy="9.5" r="2.2" />
        <path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15c2.4-.3 4.2 1 4.8 3.7" />
      </>
    ),
  },
  {
    year: "2026",
    title: "A Growing Family",
    text: "A trusted preschool brand, welcoming more learners and partners.",
    bg: "bg-[#F17E59]",
    icon: (
      <>
        <circle cx="12" cy="9" r="5" />
        <path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5" />
      </>
    ),
  },
];

const leadership = [
  {
    name: "Ms. Ananya Rao",
    role: "Founder & Director",
    img: "/images/home/founder-placeholder.webp",
    bg: "bg-[#ffe58f]",
  },
  {
    name: "Mr. Rohan Mehta",
    role: "Co-Founder & COO",
    img: "/images/home/campus-parents.webp",
    bg: "bg-[#dcecee]",
  },
  {
    name: "Ms. Kavita Iyer",
    role: "Head – Curriculum",
    img: "/images/home/campus-activities.webp",
    bg: "bg-[#e3eed2]",
  },
  {
    name: "Mr. Daniel Paul",
    role: "Head – Operations",
    img: "/images/home/campus-facilities.webp",
    bg: "bg-[#fbe4dc]",
  },
];

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span
    className={`inline-block rounded-full bg-[#fff4cf] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#226A3B] ${className}`}
  >
    {children}
  </span>
);

export default function OurFounderPage() {
  return (
    <>
      {/* ───── 1. Founder Hero ───── */}
      <section className="overflow-hidden bg-[#FFF9EC] bg-[radial-gradient(ellipse_at_top_left,#e3eed2_0%,transparent_48%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:px-8">
          {/* Left: Large founder portrait */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-[84%] w-[84%] rounded-[3rem] rounded-tl-[8rem] bg-[#F9BA00]/85"
            />
            <svg
              width="34"
              height="34"
              viewBox="0 0 34 34"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 top-4 z-20 text-[#F9BA00]"
            >
              <path
                d="M6 16l6-6M14 9l1-6M20 14l6-2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative z-10 aspect-[4/3.6] overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] border-4 border-white bg-[#e3eed2] shadow-[0_24px_48px_-20px_rgba(34,106,59,0.22)]">
              <Image
                src="/images/home/founder-placeholder.webp"
                alt="Ms. Ananya Rao, Founder and Director of IVAA Early Years"
                fill
                priority
                sizes="(min-width: 1024px) 540px, 92vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Name, designation & headline */}
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#626B63] sm:text-base">
              <Link href="/" className="underline underline-offset-4">
                Home
              </Link>{" "}
              /{" "}
              <Link href="/about" className="underline underline-offset-4">
                About
              </Link>{" "}
              / <span className="font-bold text-[#226A3B]">Our Founder</span>
            </nav>

            <Eyebrow className="mt-6">Our Founder</Eyebrow>

            <h1 className="mt-4 text-[clamp(2.5rem,6.5vw,4.35rem)] font-bold leading-[1.05] tracking-tight">
              The <span className="hl-2">Visionary</span>
              <br />
              Behind <span className="hl">IVAA</span>
            </h1>

            <svg
              viewBox="0 0 180 14"
              fill="none"
              aria-hidden="true"
              className="mt-1 w-36 text-[#F9BA00]"
            >
              <path
                d="M3 9C48 2 128 2 177 10"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 font-display text-2xl font-bold text-[#769B3A] sm:text-3xl">
              Ms. Ananya Rao
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#226A3B] sm:text-base">
              Founder &amp; Director, IVAA Early Years
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
              An early childhood education advocate, Ms. Ananya Rao founded IVAA with a simple
              belief — that every child deserves a joyful, nurturing and meaningful start to life.
            </p>
          </div>
        </div>
      </section>

      {/* ───── 2. Founder's Story & 3. Vision & Mission ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.05fr_1fr_1fr]">
            {/* Founder's Story */}
            <div className="flex flex-col justify-center pr-0 lg:pr-4">
              <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-tight">
                Our <span className="hl">Founder’s Story</span>
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3D4540] sm:text-lg">
                <p>
                  IVAA began with a deep passion for early childhood education and a vision to
                  create learning spaces where children feel safe, valued and inspired to explore,
                  learn and grow at their own pace.
                </p>
                <p>
                  With years of experience in education and a strong understanding of child
                  development, Ms. Ananya set out to build a preschool that blends care, creativity
                  and a future-ready curriculum.
                </p>
              </div>
            </div>

            {/* Our Vision */}
            <div className="rounded-[2rem] border border-[#226A3B]/10 bg-[#edf3e7] p-7 sm:p-8">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#769B3A] shadow-2xs"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                </svg>
              </span>
              <h3 className="mt-5 text-2xl font-semibold">
                Our <span className="hl">Vision</span>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#3D4540]">
                To be a leading preschool brand that nurtures happy, confident and compassionate
                global citizens.
              </p>
            </div>

            {/* Our Mission */}
            <div className="rounded-[2rem] border border-[#226A3B]/10 bg-[#fdece6] p-7 sm:p-8">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#F17E59] shadow-2xs"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
                </svg>
              </span>
              <h3 className="mt-5 text-2xl font-semibold">
                Our <span className="hl-2">Mission</span>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#3D4540]">
                To provide a safe, engaging and enriching learning environment that fosters
                curiosity, creativity, independence and a lifelong love for learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 4. Message from Founder ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.85fr_1.45fr] lg:gap-12 lg:px-8">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.1] tracking-tight">
              A Message from <span className="hl">the Founder</span>
            </h2>
            <svg
              viewBox="0 0 180 14"
              fill="none"
              aria-hidden="true"
              className="mt-2 w-40 text-[#F9BA00]"
            >
              <path
                d="M3 9C48 2 128 2 177 10"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <blockquote className="relative border-l-2 border-[#226A3B]/15 pl-6 sm:pl-8">
            <span
              aria-hidden="true"
              className="font-display text-5xl leading-none text-[#769B3A]"
            >
              “
            </span>
            <p className="-mt-3 text-lg font-medium leading-relaxed text-[#3D4540] sm:text-xl">
              At IVAA, we see every child as a unique individual with immense potential. Our goal is
              to create an environment where they can be curious, expressive and confident, while
              building a strong foundation for life.”
            </p>
          </blockquote>
        </div>
      </section>

      {/* ───── 5. Our Journey ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <Eyebrow>Our Journey</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.35rem)] font-bold leading-[1.08] tracking-tight">
              The <span className="hl-2">IVAA</span> <span className="hl">Journey</span>
            </h2>
            <p className="mt-3 text-base text-[#3D4540] sm:text-lg">
              A journey of passion, purpose and growing impact.
            </p>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 bg-[#F9BA00]/60 lg:block"
            />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {milestones.map((m) => (
                <li key={m.year} className="relative flex flex-col items-center text-center">
                  <span
                    className={`relative z-10 grid h-16 w-16 place-items-center rounded-full text-white shadow-md ${m.bg}`}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {m.icon}
                    </svg>
                  </span>
                  <p className="mt-4 font-display text-2xl font-bold text-[#226A3B]">{m.year}</p>
                  <h3 className="mt-1 text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#626B63]">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───── 6. Leadership Team ───── */}
      <section className="border-t border-[#226A3B]/10 bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.85fr_1.55fr] lg:gap-10 lg:px-8">
          <div>
            <Eyebrow>Our Leadership</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-tight">
              The People <span className="hl-2">Behind</span> <span className="hl">IVAA</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3D4540]">
              A dedicated team of educators and professionals committed to shaping meaningful early
              learning experiences.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {leadership.map((member) => (
              <li
                key={member.name}
                className="overflow-hidden rounded-[1.5rem] border border-[#226A3B]/10 bg-white p-3 text-center shadow-2xs"
              >
                <div className={`relative aspect-square overflow-hidden rounded-2xl ${member.bg}`}>
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 180px, 42vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-3 text-sm font-semibold leading-tight sm:text-base">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs text-[#626B63]">{member.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 7. Closing CTA ───── */}
      <section className="bg-[#fffdf7] px-4 pb-16 pt-2 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[2.25rem] bg-[#edf3e7] px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14 lg:py-12">
          <div>
            <h2 className="text-[clamp(2rem,4.5vw,3.15rem)] font-bold leading-[1.08] tracking-tight">
              Be a part of the <span className="hl-2">IVAA</span>{" "}
              <span className="hl">learning journey.</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Join us in nurturing happy, confident and future-ready children at IVAA Early Years.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-[#226A3B] px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#19522d]"
              >
                Know More About IVAA
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 place-items-center rounded-full bg-[#F9BA00] text-sm font-bold text-[#226A3B] transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="/book-a-tour"
                className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-base font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043]"
              >
                Book a Campus Tour
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-4 h-[90%] w-[90%] rounded-full bg-[#F9BA00]/80"
            />
            <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white shadow-md">
              <Image
                src="/images/banners/hero-flight.webp"
                alt="Smiling children playing at IVAA Early Years"
                fill
                sizes="(min-width: 1024px) 440px, 85vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
