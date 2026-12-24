import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TourBookingForm from "./TourBookingForm";

export const metadata: Metadata = {
  title: "Book a Campus Tour | IVAA Early Years",
  description:
    "Schedule a visit to the IVAA Early Years campus in Hongasandra, Bengaluru. Meet our educators and explore our Playgroup to Senior KG and daycare spaces.",
};

const visitSteps = [
  {
    n: "01",
    title: "Pick a time",
    text: "Choose a morning or afternoon slot that works for your family.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </>
    ),
  },
  {
    n: "02",
    title: "Walk the campus",
    text: "See our classrooms, outdoor play areas and daily learning corners.",
    icon: (
      <>
        <path d="M3 21h18M5 21V9l7-5 7 5v12" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  {
    n: "03",
    title: "Meet our team",
    text: "Ask about Playgroup to Senior KG, daycare and admissions for 2026–27.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="16.5" cy="9.5" r="2.5" />
        <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 14.8c2.4-.3 4.2 1 4.8 4.2" />
      </>
    ),
  },
];

const trustItems = [
  {
    label: "Child-Centric Learning Spaces",
    icon: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z" />
      </>
    ),
  },
  {
    label: "Safe & Nurturing Environment",
    icon: (
      <>
        <path d="M12 3 4 7v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    label: "Play, Explore & Learn",
    icon: (
      <>
        <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 1 2 17.5v-11Z" />
        <path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5a2.5 2.5 0 0 0 2.5-2.5v-11Z" />
      </>
    ),
  },
  {
    label: "Caring & Experienced Educators",
    icon: (
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7C19.5 15.9 12 20.5 12 20.5Z" />
    ),
  },
];

export default function BookATourPage() {
  return (
    <>
      {/* ───── 1. Hero ───── */}
      <section className="overflow-hidden bg-[#fffdf7] bg-[radial-gradient(ellipse_at_top_left,#fff4cf_0%,transparent_55%)]">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-[#3d5247] sm:text-base">
            <Link href="/" className="underline underline-offset-4">
              Home
            </Link>{" "}
            / <span className="font-bold text-[#183d2c]">Book a Campus Tour</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            {/* Left */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#235c43] sm:text-sm">
                Plan your visit
              </p>
              <h1 className="mt-3 text-[clamp(2.5rem,6.5vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight">
                Come see where <span className="hl-2">little wings</span>{" "}
                <span className="hl">take flight.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#3D4540] sm:text-lg">
                Visit our Hongasandra campus, meet our warm educators and experience the IVAA Early
                Years environment in person.
              </p>
              <a
                href="#tour-form"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#F9BA00] px-7 py-3.5 text-base font-bold text-[#226A3B] shadow-sm transition-colors hover:bg-[#f0ad00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B]"
              >
                Request a Campus Tour{" "}
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Right: Children on blocks + organic arch & paper plane */}
            <div className="relative mx-auto flex w-full max-w-xl items-end justify-center lg:max-w-none">
              {/* Soft mint organic arch backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[10%] bottom-0 top-[8%] rounded-t-[16rem] rounded-b-[2rem] bg-[#edf3e7]/80"
              />

              {/* Dotted flight path + yellow paper plane */}
              <svg
                viewBox="0 0 220 120"
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 top-[14%] z-20 hidden w-44 sm:block lg:-left-10 lg:w-52"
              >
                <path
                  d="M10 98 C55 95 75 72 68 58 C60 44 45 62 66 72 C92 84 128 52 152 34"
                  fill="none"
                  stroke="#235c43"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                />
                <path d="M148 34 L196 14 L172 48 Z" fill="#f9c74f" />
                <path d="M172 48 L196 14 L204 42 Z" fill="#f9c74f" />
              </svg>

              {/* Soft leaf accent */}
              <svg
                viewBox="0 0 60 80"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-0 z-20 hidden w-12 text-[#73a950] sm:block"
              >
                <path
                  d="M12 75 C12 42 28 18 52 10 C50 40 34 65 12 75Z"
                  fill="currentColor"
                  opacity="0.85"
                />
              </svg>

              <Image
                src="/images/banners/programhero.webp"
                alt="Happy children sitting on colourful blocks at IVAA Early Years"
                width={1200}
                height={900}
                priority
                sizes="(min-width: 1024px) 620px, 92vw"
                className="relative z-10 h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───── 2. Booking Form Card ───── */}
      <section id="tour-form" className="scroll-mt-32 bg-[#fffdf7] pb-12 pt-4 sm:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <TourBookingForm />
        </div>
      </section>

      {/* ───── 3. Campus Location & What to Expect ───── */}
      <section className="bg-[#fffdf7] pb-12 sm:pb-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {/* Card 1: Campus Location */}
          <div className="flex flex-col justify-between rounded-[2rem] bg-[#edf3e7] p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#235c43]">
                  Campus location
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#183d2c] sm:text-3xl">
                  IVAA Early Years
                </h2>
                <p className="mt-1.5 text-base text-[#3d5247]">Hongasandra, Bengaluru</p>
              </div>

              {/* Folded map + orange pin illustration */}
              <svg
                viewBox="0 0 110 90"
                aria-hidden="true"
                className="h-20 w-24 shrink-0"
              >
                <polygon points="8,24 38,14 38,72 8,82" fill="#d3e5b3" />
                <polygon points="38,14 70,24 70,82 38,72" fill="#f3f7ec" />
                <polygon points="70,24 100,14 100,72 70,82" fill="#cfe0b9" />
                <path
                  d="M16 58 Q38 42 54 54 T92 38"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M54 10 C45 10 38 17 38 26 C38 38 54 54 54 54 C54 54 70 38 70 26 C70 17 63 10 54 10Z"
                  fill="#ef6b5d"
                />
                <circle cx="54" cy="26" r="6" fill="#fffdf7" />
              </svg>
            </div>

            <div className="mt-6 border-t border-[#183d2c]/10 pt-5">
              <div className="flex items-start gap-2.5 text-sm text-[#3d5247] sm:text-base">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#235c43"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                >
                  <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <p className="font-bold text-[#183d2c]">Visiting Hours</p>
                  <p className="mt-0.5">Monday – Saturday · 9:30 AM – 5:00 PM</p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Hongasandra+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#183d2c] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#235c43] sm:text-base"
              >
                Find us on Google Maps
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Card 2: What to Expect */}
          <div className="rounded-[2rem] bg-[#ffe58f] p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold text-[#183d2c] sm:text-3xl">What to expect</h2>
            <ol className="mt-5 divide-y divide-[#183d2c]/10">
              {visitSteps.map((s) => (
                <li
                  key={s.n}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#235c43] shadow-xs"
                  >
                    <svg
                      width="20"
                      height="20"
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
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-base font-bold text-[#183d2c]">
                        {s.n}
                      </span>
                      <h3 className="text-base font-extrabold text-[#183d2c] sm:text-lg">
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#235c43]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───── 4. Additional Trust Section ───── */}
      <section className="bg-[#fffdf7] pb-16 pt-2 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-2 gap-6 border-t border-[#183d2c]/10 pt-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#183d2c]/15">
            {trustItems.map((item) => (
              <li
                key={item.label}
                className="flex flex-col items-center px-3 text-center"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#235c43"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
                <p className="mt-3 max-w-[16ch] text-sm font-bold leading-snug text-[#183d2c] sm:text-base">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
