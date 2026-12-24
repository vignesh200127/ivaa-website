import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admissions 2026–27 | IVAA Early Years",
  description:
    "Admissions open for 2026–27 at IVAA Early Years, Hongasandra, Bengaluru. Explore age criteria, the 4-step admission process, required documents, and book a campus tour.",
};

const ageGroups = [
  {
    name: "Playgroup",
    age: "1 yr 10 mo – 2 yrs 10 mo",
    text: "A warm, gentle first step into rhymes, sensory play and early friendships.",
    bg: "bg-[#fff4cf]",
    chip: "bg-[#ffe58f]",
    href: "/programs#playgroup",
  },
  {
    name: "Nursery",
    age: "2 yrs 10 mo – 3 yrs 10 mo",
    text: "Language, stories, motor skills and social confidence through joyful play.",
    bg: "bg-[#fbe4dc]",
    chip: "bg-[#f9cdbd]",
    href: "/programs#nursery",
  },
  {
    name: "LKG / Junior KG",
    age: "3 yrs 10 mo – 4 yrs 10 mo",
    text: "Phonics, early number sense, vocabulary and creative exploration.",
    bg: "bg-[#edf3e7]",
    chip: "bg-[#d3e5b3]",
    href: "/programs#lkg",
  },
  {
    name: "UKG / Senior KG",
    age: "4 yrs 10 mo – 5 yrs 10 mo",
    text: "Reading, writing, problem-solving and confidence for formal schooling.",
    bg: "bg-[#dcecee]",
    chip: "bg-[#c7e6e3]",
    href: "/programs#ukg",
  },
];

const admissionSteps = [
  {
    n: "01",
    title: "Enquire or Book a Tour",
    text: "Schedule a campus visit online or reach out via WhatsApp or phone.",
    bg: "bg-[#ffe58f]",
  },
  {
    n: "02",
    title: "Walk the Campus",
    text: "Meet our teachers, see the classrooms and experience our daily rhythm.",
    bg: "bg-[#f9cdbd]",
  },
  {
    n: "03",
    title: "Application & Interaction",
    text: "Share your child’s details and join a relaxed, friendly interaction.",
    bg: "bg-[#d3e5b3]",
  },
  {
    n: "04",
    title: "Confirm Enrolment",
    text: "Submit documents, complete registration and welcome your child to IVAA.",
    bg: "bg-[#c7e6e3]",
  },
];

const documents = [
  "Copy of child’s birth certificate",
  "Passport-size photographs of child (2) and parents",
  "Parent / guardian ID and address proof",
  "Immunization / basic health record",
];

const faqs = [
  {
    q: "When are admissions open for 2026–27?",
    a: "Admissions are open now for Playgroup, Nursery, LKG, UKG, and daycare. We recommend booking a campus tour early as batches are kept small.",
  },
  {
    q: "Is there an entrance test for young children?",
    a: "No formal test. We have a warm, relaxed interaction so we can understand your child’s comfort and readiness.",
  },
  {
    q: "Can we opt for daycare along with preschool?",
    a: "Yes, daycare and after-school care are available for families who need extended hours. Speak with our team during your visit for timings and availability.",
  },
  {
    q: "Can we tour the classrooms before applying?",
    a: "Yes, we encourage parents to visit the Hongasandra campus, meet our educators and see the spaces first-hand.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      {/* ───── 1. Hero ───── */}
      <section className="overflow-hidden bg-[#fffdf7] bg-[radial-gradient(ellipse_at_top,#fff4cf_0%,transparent_65%)]">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-[#3d5247] sm:text-base">
            <Link href="/" className="underline underline-offset-4">
              Home
            </Link>{" "}
            / <span className="font-bold text-[#183d2c]">Admissions</span>
          </nav>

          {/* Centered header */}
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#edf3e7] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#235c43] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#f9c74f]" aria-hidden="true" />
              Admissions Open 2026–27
            </p>

            <h1 className="mt-5 text-[clamp(2.5rem,7vw,4.75rem)] font-extrabold leading-[1.05] tracking-tight">
              <span className="hl-2">Give your child</span> a joyful{" "}
              <span className="hl inline-block rounded-2xl bg-[#ffe58f] px-3">
                first flight.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Small batches, caring educators and play-based learning from Playgroup to Senior KG,
              plus flexible daycare and after-school care in Hongasandra, Bengaluru.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/book-a-tour"
                className="rounded-full bg-[#226A3B] px-7 py-3.5 text-center text-base font-bold text-white transition-colors hover:bg-[#19522d]"
              >
                Book a Campus Tour →
              </Link>
              <Link
                href="#age-criteria"
                className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-center text-base font-bold text-[#226A3B] transition-colors hover:bg-[#f0ad00]"
              >
                Check Age Eligibility
              </Link>
            </div>
          </div>

          {/* Bottom 3-column admissions snapshot bar */}
          <div className="theme-dark mx-auto mt-12 grid max-w-6xl items-stretch gap-4 rounded-[2rem] bg-[#235c43] p-4 text-white sm:p-6 lg:grid-cols-[1fr_1.3fr_1fr] lg:gap-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] lg:aspect-auto lg:min-h-[14rem]">
              <Image
                src="/images/home/playgroup.webp"
                alt="Toddlers engaged in play-based learning at IVAA Early Years"
                fill
                priority
                sizes="(min-width: 1024px) 320px, 90vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center rounded-[1.5rem] bg-white/10 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffe58f]">
                2026–27 Intake Snapshot
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:text-base">
                <div>
                  <dt className="text-white/75">Age Group</dt>
                  <dd className="mt-0.5 font-bold text-white">1 yr 10 mo – 5 yr 10 mo</dd>
                </div>
                <div>
                  <dt className="text-white/75">Programs</dt>
                  <dd className="mt-0.5 font-bold text-white">Playgroup to UKG</dd>
                </div>
                <div>
                  <dt className="text-white/75">Extended Care</dt>
                  <dd className="mt-0.5 font-bold text-white">Daycare &amp; After-school</dd>
                </div>
                <div>
                  <dt className="text-white/75">Campus</dt>
                  <dd className="mt-0.5 font-bold text-white">Hongasandra, Bengaluru</dd>
                </div>
              </dl>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] lg:aspect-auto lg:min-h-[14rem]">
              <Image
                src="/images/home/day-welcome.webp"
                alt="Children enjoying morning welcome circle at IVAA Early Years"
                fill
                sizes="(min-width: 1024px) 320px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───── 2. Age Criteria ───── */}
      <section id="age-criteria" className="scroll-mt-28 bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#235c43] sm:text-sm">
              Age criteria
            </p>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight">
              Find the right <span className="hl">starting stage</span>
            </h2>
            <p className="mt-4 text-base text-[#3D4540] sm:text-lg">
              Age guidelines for the 2026–27 academic year. Speak with our team if your child’s
              birthdate falls near a transition.
            </p>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ageGroups.map((g) => (
              <li
                key={g.name}
                className={`flex flex-col justify-between rounded-[2rem] p-6 sm:p-7 ${g.bg}`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold text-[#183d2c] ${g.chip}`}
                  >
                    {g.age}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-[#183d2c]">{g.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3d5247] sm:text-base">
                    {g.text}
                  </p>
                </div>
                <Link
                  href={g.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#235c43] hover:underline"
                >
                  Explore program <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="theme-dark mt-5 flex flex-col gap-4 rounded-[2rem] bg-[#235c43] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h3 className="text-2xl font-extrabold">
                Daycare &amp; <span className="hl">after-school care</span>
              </h3>
              <p className="mt-1 text-sm text-[#E8EEE9] sm:text-base">
                Flexible, caring extended-day support with play, rest and nutritious routines.
              </p>
            </div>
            <Link
              href="/book-a-tour"
              className="shrink-0 rounded-full bg-[#F9BA00] px-6 py-3 text-center text-sm font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043] sm:text-base"
            >
              Enquire about daycare
            </Link>
          </div>
        </div>
      </section>

      {/* ───── 3. How to Apply ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#235c43] sm:text-sm">
              Admission process
            </p>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight">
              Four simple steps <span className="hl">to join IVAA</span>
            </h2>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((s) => (
              <li key={s.n} className="rounded-[2rem] bg-white p-6 sm:p-7">
                <span
                  className={`inline-grid h-12 w-12 place-items-center rounded-2xl font-display text-xl font-bold text-[#183d2c] ${s.bg}`}
                >
                  {s.n}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#183d2c] sm:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d5247] sm:text-base">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───── 4. Documents & FAQs ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.95fr_1.25fr] lg:gap-14 lg:px-8">
          {/* Documents checklist */}
          <div className="rounded-[2rem] bg-[#ffe58f] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#235c43]">
              Keep ready
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#183d2c] sm:text-3xl">
              Documents for enrolment
            </h2>
            <p className="mt-2 text-sm text-[#235c43] sm:text-base">
              You don’t need these for a campus tour — only when confirming admission.
            </p>
            <ul className="mt-6 space-y-3">
              {documents.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-sm font-semibold text-[#183d2c] sm:text-base">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-[#235c43]"
                  >
                    ✓
                  </span>
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions FAQ */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#235c43]">
              Good to know
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#183d2c] sm:text-4xl">
              Admissions questions
            </h2>
            <div className="mt-6 border-t border-[#183d2c]/15">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-[#183d2c]/15 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold text-[#183d2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] sm:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-2xl leading-none text-[#235c43] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#3d5247] sm:text-base">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── 5. CTA ───── */}
      <section className="bg-[#fffdf7] px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="theme-dark mx-auto max-w-6xl rounded-[2rem] bg-gradient-to-br from-[#ff9a21] via-[#ef6b5d] to-[#bd5470] px-6 py-14 text-center text-white sm:px-10 sm:py-20">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.25rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
            Ready to visit <span className="hl">IVAA Early Years?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-[#E8EEE9] sm:text-lg">
            Book a free campus tour in Hongasandra, meet our educators and reserve your child’s
            place for 2026–27.
          </p>
          <Link
            href="/book-a-tour"
            className="mt-8 inline-block rounded-full bg-[#F9BA00] px-8 py-4 text-lg font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Book a Free Campus Tour
          </Link>
        </div>
      </section>
    </>
  );
}
