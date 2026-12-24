import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FranchiseEnquiryForm from "./FranchiseEnquiryForm";

export const metadata: Metadata = {
  title: "Franchise | IVAA Early Years",
  description:
    "Own an IVAA Early Years preschool. Explore our Unit and Master franchise models, investment range, end-to-end support, and open territories across India.",
};

const heroTrust = [
  {
    label: "Growing Brand",
    icon: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V10l6-5 6 5v10" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
  },
  {
    label: "End-to-End Support",
    icon: (
      <>
        <circle cx="9" cy="8" r="2.8" />
        <circle cx="16.5" cy="9.5" r="2.2" />
        <path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15c2.4-.3 4.2 1 4.8 3.7" />
      </>
    ),
  },
  {
    label: "Proven Model",
    icon: (
      <>
        <path d="M4 19h16" />
        <path d="M7 16v-4M12 16V9M17 16V6" />
        <path d="m6 10 5-4 6-2" />
      </>
    ),
  },
  {
    label: "Child-Centric Curriculum",
    icon: (
      <>
        <circle cx="12" cy="9" r="5" />
        <path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5" />
      </>
    ),
  },
];

const benefits = [
  {
    title: "Low Risk, High Potential",
    text: "A proven and scalable preschool model.",
    cardBg: "bg-[#fdece6]",
    badgeBg: "bg-[#F17E59]",
    icon: (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
  {
    title: "Growing Market Demand",
    text: "Be part of the rapidly expanding early education sector.",
    cardBg: "bg-[#eef5e3]",
    badgeBg: "bg-[#769B3A]",
    icon: (
      <>
        <path d="M4 19h16" />
        <path d="M7 15v-3M12 15v-6M17 15V7" />
      </>
    ),
  },
  {
    title: "End-to-End Setup & Support",
    text: "From planning to launch and beyond.",
    cardBg: "bg-[#e5f3f3]",
    badgeBg: "bg-[#4D8F92]",
    icon: (
      <>
        <circle cx="9" cy="8.5" r="2.8" />
        <circle cx="16" cy="9.5" r="2.2" />
        <path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15c2.2-.3 4 1 4.5 3.7" />
      </>
    ),
  },
  {
    title: "A Brand Parents Trust",
    text: "Known for quality, care and holistic development.",
    cardBg: "bg-[#fff6db]",
    badgeBg: "bg-[#F9BA00]",
    icon: (
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7C19.5 15.9 12 20.5 12 20.5Z" />
    ),
  },
];

const unitPoints = [
  "Run an IVAA Preschool in your city/area.",
  "Full operational and curriculum support.",
  "Ideal for individual investors and education entrepreneurs.",
];

const masterPoints = [
  "Own and develop multiple IVAA centres in a region.",
  "Rights to onboard and support unit franchises.",
  "Ideal for experienced investors or education groups.",
];

const investmentItems = [
  "Brand licensing & curriculum kit",
  "Classroom design & furniture guide",
  "Educator hiring & launch marketing",
];

const provides = [
  {
    title: "Proven Curriculum",
    bg: "bg-[#fdece6]",
    color: "text-[#F17E59]",
    icon: (
      <>
        <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 1 2 17.5v-11Z" />
        <path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5a2.5 2.5 0 0 0 2.5-2.5v-11Z" />
      </>
    ),
  },
  {
    title: "Staff Training",
    bg: "bg-[#eef5e3]",
    color: "text-[#769B3A]",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    title: "Brand & Marketing Support",
    bg: "bg-[#e5f3f3]",
    color: "text-[#4D8F92]",
    icon: (
      <>
        <path d="M4 11v2a2 2 0 0 0 2 2h2l5 4V5L8 9H6a2 2 0 0 0-2 2Z" />
        <path d="M17 8.5a4 4 0 0 1 0 7" />
      </>
    ),
  },
  {
    title: "Operational Guidance",
    bg: "bg-[#fff6db]",
    color: "text-[#F9BA00]",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
      </>
    ),
  },
  {
    title: "Continuous Mentorship",
    bg: "bg-[#e8f2e5]",
    color: "text-[#226A3B]",
    icon: (
      <>
        <circle cx="9" cy="8.5" r="2.8" />
        <circle cx="16.5" cy="9.5" r="2.2" />
        <path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15c2.4-.3 4.2 1 4.8 3.7" />
      </>
    ),
  },
];

const onboardingSteps = [
  {
    n: "1",
    title: "Enquire",
    text: "Share your interest with us.",
    circleBg: "bg-[#eef5e3]",
    badgeBg: "bg-[#769B3A] text-white",
    iconColor: "text-[#226A3B]",
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
  },
  {
    n: "2",
    title: "Connect",
    text: "Speak with our franchise team.",
    circleBg: "bg-[#fff6db]",
    badgeBg: "bg-[#F9BA00] text-[#226A3B]",
    iconColor: "text-[#226A3B]",
    icon: (
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1L3 20.5l1.5-4.8A8.4 8.4 0 0 1 3.5 11.5 8.5 8.5 0 1 1 21 11.5Z" />
    ),
  },
  {
    n: "3",
    title: "Site & Approval",
    text: "Finalize location and get approval.",
    circleBg: "bg-[#e5f3f3]",
    badgeBg: "bg-[#4D8F92] text-white",
    iconColor: "text-[#226A3B]",
    icon: (
      <>
        <path d="M12 21s6-5.2 6-10.5a6 6 0 1 0-12 0C6 15.8 12 21 12 21Z" />
        <circle cx="12" cy="10.5" r="2.2" />
      </>
    ),
  },
  {
    n: "4",
    title: "Setup & Launch",
    text: "Get end-to-end support to set up your school.",
    circleBg: "bg-[#fdece6]",
    badgeBg: "bg-[#F17E59] text-white",
    iconColor: "text-[#226A3B]",
    icon: (
      <>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
      </>
    ),
  },
  {
    n: "5",
    title: "Grow Together",
    text: "Run, scale and succeed with IVAA.",
    circleBg: "bg-[#eef5e3]",
    badgeBg: "bg-[#226A3B] text-white",
    iconColor: "text-[#226A3B]",
    icon: (
      <>
        <path d="M12 21v-9" />
        <path d="M12 12c0-4 2.6-6.5 7-6.5 0 4-2.6 6.5-7 6.5ZM12 14.5C12 11 9.8 9 6 9c0 3.5 2.2 5.5 6 5.5Z" />
      </>
    ),
  },
];

const territories = [
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Coimbatore",
  "Pune",
  "Delhi NCR",
  "Mumbai",
  "Other Cities",
];

const Eyebrow = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={`inline-block rounded-full bg-[#e3eed2] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#226A3B] ${className}`}
  >
    {children}
  </span>
);

export default function FranchisePage() {
  return (
    <>
      {/* ───── 1. Hero section – Own an IVAA Preschool ───── */}
      <section className="overflow-hidden bg-[#FFF9EC] bg-[radial-gradient(ellipse_at_top_right,#e3eed2_0%,transparent_55%)]">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 pt-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-8">
          <div className="pb-6 lg:pb-14">
            <nav
              aria-label="Breadcrumb"
              className="text-sm text-[#626B63] sm:text-base"
            >
              <Link href="/" className="underline underline-offset-4">
                Home
              </Link>{" "}
              / <span className="font-bold text-[#226A3B]">Franchise</span>
            </nav>

            <Eyebrow className="mt-6">Franchise Opportunity</Eyebrow>

            <h1 className="mt-4 text-[clamp(2.6rem,6.5vw,4.5rem)] font-bold leading-[1.04] tracking-tight">
              Own an <span className="hl-2">IVAA</span>
              <br />
              <span className="hl inline-block">
                Preschool
                <svg
                  viewBox="0 0 220 14"
                  fill="none"
                  aria-hidden="true"
                  className="-mt-1 w-full text-[#F9BA00]"
                >
                  <path
                    d="M3 9C56 2 156 2 217 10"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Be a part of a trusted and growing preschool brand that nurtures
              happy, confident and future-ready children.
            </p>

            <div className="mt-7">
              <a
                href="#franchise-enquiry"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#226A3B] px-7 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#19522d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B]"
              >
                Become a Franchise Partner
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 place-items-center rounded-full bg-[#F9BA00] text-sm font-bold text-[#226A3B] transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>

            <ul className="mt-9 grid grid-cols-2 gap-4 border-t border-[#226A3B]/15 pt-5 sm:grid-cols-4">
              {heroTrust.map((item) => (
                <li key={item.label} className="flex items-center gap-2.5">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 text-[#769B3A]"
                  >
                    {item.icon}
                  </svg>
                  <span className="text-xs font-bold leading-tight text-[#226A3B] sm:text-sm">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right visual: franchise-banner.webp */}
          <div className="relative mx-auto w-full max-w-xl self-end pt-4 lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[6%] bottom-0 top-[14%] rounded-t-[14rem] bg-[#e3eed2]/75"
            />
            <svg
              width="34"
              height="34"
              viewBox="0 0 34 34"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-6 z-20 text-[#F9BA00]"
            >
              <path
                d="M6 16l6-6M14 9l1-6M20 14l6-2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <Image
              src="/images/banners/franchisebanner.webp"
              alt="Three happy children smiling together at IVAA Early Years"
              width={1200}
              height={700}
              priority
              sizes="(min-width: 1024px) 580px, 95vw"
              className="relative z-10 h-auto w-full object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      {/* ───── 2. Why invest in IVAA – Franchise benefits ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Why partner with IVAA</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.35rem)] font-bold leading-[1.08] tracking-tight">
              A preschool business that <span className="hl">pays you</span>{" "}
              <span className="hl-2">back twice.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Build a meaningful, profitable and future-ready preschool in your
              own community with the strength of IVAA’s proven model.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <li
                key={b.title}
                className={`rounded-[2rem] border border-[#226A3B]/10 p-6 sm:p-7 ${b.cardBg}`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 place-items-center rounded-full text-white shadow-sm ${b.badgeBg}`}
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
                    {b.icon}
                  </svg>
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-snug">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4540] sm:text-base">
                  {b.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 3. Franchise models & 4. Investment breakdown ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-stretch gap-5 lg:grid-cols-[0.88fr_1fr_1fr_0.95fr]">
            {/* Intro column */}
            <div className="flex flex-col justify-center">
              <Eyebrow className="self-start bg-white">
                Franchise models
              </Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.08] tracking-tight">
                Choose the <span className="hl">model</span> that fits{" "}
                <span className="hl-2">your vision.</span>
              </h2>
              <svg
                viewBox="0 0 180 14"
                fill="none"
                aria-hidden="true"
                className="mt-2 w-36 text-[#F9BA00]"
              >
                <path
                  d="M3 9C48 2 128 2 177 10"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Unit Franchise */}
            <div className="rounded-[2rem] border border-[#226A3B]/10 bg-white p-6 shadow-xs sm:p-7">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eef5e3] text-[#769B3A]"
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
                  <path d="M3 10h18l-1.5-5h-15L3 10Z" />
                  <path d="M5 10v10h14V10M10 20v-5h4v5" />
                </svg>
              </span>
              <h3 className="mt-4 text-xl font-semibold sm:text-2xl">
                Unit Franchise
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#3D4540] sm:text-base">
                {unitPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 font-bold text-[#769B3A]"
                    >
                      ✓
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Master Franchise */}
            <div className="rounded-[2rem] border border-[#226A3B]/10 bg-white p-6 shadow-xs sm:p-7">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e5f3f3] text-[#4D8F92]"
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
                  <path d="M3 20h18" />
                  <path d="M5 20V8l4-3 4 3v12M13 20v-8l4-2 2 2v8" />
                </svg>
              </span>
              <h3 className="mt-4 text-xl font-semibold sm:text-2xl">
                Master Franchise
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#3D4540] sm:text-base">
                {masterPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 font-bold text-[#769B3A]"
                    >
                      ✓
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Investment Breakdown */}
            <div className="theme-dark flex flex-col justify-between rounded-[2rem] bg-[#226A3B] p-6 text-white shadow-md sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-[#F9BA00]"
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
                      <ellipse cx="12" cy="7" rx="6" ry="2.5" />
                      <path d="M6 7v5c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V7" />
                      <path d="M6 12v5c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5v-5" />
                    </svg>
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#ffe58f]">
                    Investment
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium text-[#E8EEE9]">
                  Investment Range
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-[#F9BA00]">
                  ₹15 – 20 L
                </p>
                <p className="mt-1 text-xs text-[#E8EEE9]/85">
                  (Depending on location &amp; model)
                </p>
              </div>

              <ul className="mt-5 space-y-1.5 border-t border-white/15 pt-4 text-xs text-[#E8EEE9]">
                {investmentItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-[#F9BA00]">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 5. What IVAA provides ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.85fr_1.4fr] lg:gap-12 lg:px-8">
          <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
            <div className="relative aspect-square overflow-hidden rounded-full border-8 border-[#ffe58f] bg-[#fff4cf] shadow-md">
              <Image
                src="/images/home/nursery.webp"
                alt="Happy child learning at IVAA Early Years"
                fill
                sizes="(min-width: 1024px) 340px, 80vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <Eyebrow>The IVAA Advantage</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.08] tracking-tight">
              Everything you need to run a{" "}
              <span className="hl">successful</span>{" "}
              <span className="hl-2">preschool.</span>
            </h2>

            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {provides.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col items-center rounded-[1.5rem] border border-[#226A3B]/10 bg-white p-4 text-center"
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${item.bg} ${item.color}`}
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
                      {item.icon}
                    </svg>
                  </span>
                  <h3 className="mt-3 text-sm font-semibold leading-snug">
                    {item.title}
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───── 6. Franchise onboarding process ───── */}
      <section className="border-t border-[#226A3B]/10 bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.85fr_1.6fr] lg:gap-10 lg:px-8">
          <div>
            <Eyebrow>Get started easily</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-tight">
              Your franchise journey in <span className="hl">five</span>{" "}
              <span className="hl-2">simple steps.</span>
            </h2>
          </div>

          <ol className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {onboardingSteps.map((s) => (
              <li key={s.n} className="flex flex-col items-center text-center">
                <div className="relative">
                  <span
                    className={`grid h-16 w-16 place-items-center rounded-full ${s.circleBg} ${s.iconColor}`}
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
                      aria-hidden="true"
                    >
                      {s.icon}
                    </svg>
                  </span>
                  <span
                    className={`absolute -left-1 -top-1 grid h-6 w-6 place-items-center rounded-full text-xs font-bold shadow-xs ${s.badgeBg}`}
                  >
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#626B63] sm:text-sm">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───── 7. Available territories ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.3fr_0.5fr] lg:px-8">
          <div>
            <Eyebrow className="bg-white">Explore opportunities</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.85rem,4vw,2.65rem)] font-bold leading-[1.08] tracking-tight">
              Territories <span className="hl">open</span>{" "}
              <span className="hl-2">right now.</span>
            </h2>
          </div>

          <ul className="flex flex-wrap gap-2.5 sm:gap-3">
            {territories.map((city) => (
              <li
                key={city}
                className="inline-flex items-center gap-2 rounded-full border border-[#226A3B]/15 bg-white px-4 py-2 text-sm font-bold text-[#226A3B] shadow-2xs"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-[#769B3A]"
                >
                  <path d="M12 21s6-5.2 6-10.5a6 6 0 1 0-12 0C6 15.8 12 21 12 21Z" />
                  <circle cx="12" cy="10.5" r="2" />
                </svg>
                {city}
              </li>
            ))}
          </ul>

          <div className="hidden justify-end lg:flex" aria-hidden="true">
            <svg width="130" height="90" viewBox="0 0 140 96" fill="none">
              <path
                d="M14 26L46 14L92 28L126 16V74L92 86L46 72L14 84V26Z"
                fill="#d3e5b3"
                stroke="#ffffff"
                strokeWidth="3"
              />
              <path d="M46 14V72M92 28V86" stroke="#ffffff" strokeWidth="2.5" />
              <path
                d="M92 4C84.8 4 79 9.8 79 17C79 26.5 92 38 92 38C92 38 105 26.5 105 17C105 9.8 99.2 4 92 4Z"
                fill="#F17E59"
              />
              <circle cx="92" cy="17" r="4.5" fill="#ffffff" />
            </svg>
          </div>
        </div>
      </section>

      {/* ───── 8. Franchise enquiry form ───── */}
      <section id="franchise-enquiry" className="scroll-mt-28 bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          <div>
            <Eyebrow>Partner with us</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.08] tracking-tight">
              Tell us where you <span className="hl">want</span>{" "}
              <span className="hl-2">to build.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Take the first step towards owning an IVAA Preschool. Share your
              details and our franchise team will get in touch with you shortly.
            </p>
          </div>

          <FranchiseEnquiryForm />
        </div>
      </section>
    </>
  );
}
