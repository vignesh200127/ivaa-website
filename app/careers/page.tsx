import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Careers | IVAA Early Years",
  description:
    "Join the IVAA Early Years team in Hongasandra, Bengaluru. Explore open roles for preschool teachers, daycare facilitators and more.",
};

/* ───────── Data ───────── */
const perks = [
  { title: "Learn and grow", text: "Training and mentoring to build your early years skills.", bg: "bg-[#ffe58f]" },
  { title: "A caring team", text: "Colleagues who support each other, every day.", bg: "bg-[#f9cdbd]" },
  { title: "Play-based classrooms", text: "Teach the way children actually learn.", bg: "bg-[#c7e6e3]" },
  { title: "Small batches", text: "Time to know every child by name.", bg: "bg-[#d3e5b3]" },
  { title: "Celebrations", text: "Festivals, events and plenty of smiles.", bg: "bg-[#f9cdbd]" },
  { title: "A bright campus", text: "Child-friendly spaces in Hongasandra.", bg: "bg-[#ffe58f]" },
];

const roles = [
  {
    title: "Preschool Teacher",
    type: "Full-time",
    where: "Playgroup · Nursery · KG",
    bg: "bg-[#ffe58f]",
    icon: (
      <>
        <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 1 2 17.5v-11Z" />
        <path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5a2.5 2.5 0 0 0 2.5-2.5v-11Z" />
      </>
    ),
  },
  {
    title: "Daycare Facilitator",
    type: "Full-time",
    where: "After-school care",
    bg: "bg-[#f9cdbd]",
    icon: (
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7C19.5 15.9 12 20.5 12 20.5Z" />
    ),
  },
  {
    title: "Teaching Assistant",
    type: "Full-time",
    where: "All classrooms",
    bg: "bg-[#c7e6e3]",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9.5" r="2.2" />
        <path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M15.5 14.5c2.5-.3 4.3 1.1 4.8 4" />
      </>
    ),
  },
  {
    title: "Front Office Executive",
    type: "Full-time",
    where: "Admissions & parent desk",
    bg: "bg-[#d3e5b3]",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </>
    ),
  },
];

const steps = [
  { n: "1", title: "Apply", text: "Send your CV and a short note.", bg: "bg-[#ffe58f]" },
  { n: "2", title: "Chat", text: "A friendly conversation with our team.", bg: "bg-[#f9cdbd]" },
  { n: "3", title: "Classroom visit", text: "Spend time with the children.", bg: "bg-[#c7e6e3]" },
  { n: "4", title: "Welcome", text: "Join the IVAA family.", bg: "bg-[#d3e5b3]" },
];

/* ───────── Form handler (server action – runs on the server, no API route needed) ─────────
   Note: Next.js limits server-action bodies to 1 MB by default, so the CV limit below is 1 MB.
   To allow bigger files, add to next.config:
     experimental: { serverActions: { bodySizeLimit: "6mb" } } and raise MAX_CV_BYTES. */
const MAX_CV_BYTES = 1 * 1024 * 1024;
const ALLOWED_EXT = [".pdf", ".doc", ".docx"];

async function submitApplication(formData: FormData) {
  "use server";

  // Honeypot: bots fill this hidden field – pretend success and drop it.
  if (String(formData.get("website") ?? "").trim()) redirect("/careers?sent=1#apply");

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const role = String(formData.get("role") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const cv = formData.get("cv");

  if (!name || !phone || !role || !/^\S+@\S+\.\S+$/.test(email)) redirect("/careers?error=1#apply");

  let cvInfo: { name: string; size: number } | null = null;
  if (cv instanceof File && cv.size > 0) {
    const okType = ALLOWED_EXT.some((ext) => cv.name.toLowerCase().endsWith(ext));
    if (!okType || cv.size > MAX_CV_BYTES) redirect("/careers?error=1#apply");
    cvInfo = { name: cv.name, size: cv.size };
    // const buffer = Buffer.from(await cv.arrayBuffer()); // attach to an email or upload to storage
  }

  console.log("Careers application", { name, phone, email, role, message, cv: cvInfo });

  redirect("/careers?sent=1#apply");
}

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-sm font-bold uppercase tracking-[0.18em] text-[#226A3B] ${className}`}>{children}</p>
);
const h2Cls = "mt-3 text-[clamp(2.25rem,5.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight";
const fieldCls =
  "w-full rounded-2xl border border-transparent bg-[#f6f7ef] px-5 py-4 text-base text-[#3D4540] outline-none placeholder:text-[#626B63]/70 focus:border-[#226A3B] focus:bg-white";

type SearchParamsPromise = Promise<{ role?: string; sent?: string; error?: string }>;

function ApplicationForm({
  selectedRole = "",
  sent = false,
  error = false,
}: {
  selectedRole?: string;
  sent?: boolean;
  error?: boolean;
}) {
  return (
    <div className="rounded-[2rem] border border-[#226A3B]/10 bg-white p-6 sm:p-9">
      {sent && (
        <p role="status" className="mb-5 rounded-2xl bg-[#e3eed2] px-5 py-4 font-bold text-[#226A3B]">
          Thank you! We’ve received your application and will be in touch soon.
        </p>
      )}
      {error && (
        <p role="alert" className="mb-5 rounded-2xl bg-[#fbe4dc] px-5 py-4 font-bold text-[#8a2f1c]">
          Something went wrong. Please check your details and try again.
        </p>
      )}

      <form action={submitApplication} className="grid gap-4">
        {/* honeypot – real people never see or fill this */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="sr-only">Full name</label>
            <input id="c-name" name="name" required placeholder="Full name" autoComplete="name" className={fieldCls} />
          </div>
          <div>
            <label htmlFor="c-phone" className="sr-only">Phone number</label>
            <input id="c-phone" name="phone" type="tel" required placeholder="Phone number" autoComplete="tel" className={fieldCls} />
          </div>
        </div>
        <div>
          <label htmlFor="c-email" className="sr-only">Email address</label>
          <input id="c-email" name="email" type="email" required placeholder="Email address" autoComplete="email" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="c-role" className="sr-only">Role you’re applying for</label>
          <select id="c-role" name="role" required defaultValue={selectedRole} className={fieldCls}>
            <option value="" disabled>Role you’re applying for</option>
            {roles.map((r) => (
              <option key={r.title} value={r.title}>{r.title}</option>
            ))}
            <option value="Other">Other / general application</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-message" className="sr-only">A few words about you</label>
          <textarea id="c-message" name="message" rows={4} placeholder="A few words about you" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="c-cv" className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed border-[#b9d3a0] px-5 py-5 text-center font-bold text-[#226A3B] hover:bg-[#edf3e7]">
            Upload your CV (PDF)
            <span className="text-sm font-medium text-[#626B63]">PDF, DOC or DOCX · up to 1 MB</span>
          </label>
          <input
            id="c-cv"
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            className="mt-2 w-full text-sm text-[#3D4540] file:mr-3 file:rounded-full file:border-0 file:bg-[#e3eed2] file:px-4 file:py-2 file:font-bold file:text-[#226A3B]"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-[#226A3B] px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-[#19522d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B]"
        >
          Submit application
        </button>
      </form>
    </div>
  );
}

async function DynamicApplicationForm({ searchParams }: { searchParams: SearchParamsPromise }) {
  const { role, sent, error } = await searchParams;
  const selectedRole = roles.some((r) => r.title === role) ? role : "";
  return <ApplicationForm selectedRole={selectedRole} sent={Boolean(sent)} error={Boolean(error)} />;
}

type Props = { searchParams: SearchParamsPromise };

/* ───────── Page ───────── */
export default function CareersPage({ searchParams }: Props) {
  return (
    <>
      {/* ───── Hero ───── */}
      <section className="overflow-hidden bg-[#efe9f7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#626B63] sm:text-base">
              <Link href="/" className="underline underline-offset-4">Home</Link> /{" "}
              <span className="font-bold text-[#226A3B]">Careers</span>
            </nav>
            <Eyebrow className="mt-8">Careers at IVAA</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.75rem,8vw,5.25rem)] font-extrabold leading-[1.04] tracking-tight">
              Come{" "}
              <span className="hl underline decoration-[#F9BA00] decoration-wavy decoration-[3px] underline-offset-[10px]">grow</span>{" "}
              <span className="hl-2">with us.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#3D4540]">
              Help little children take their first steps into learning, in a warm, joyful team that cares for you too.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#roles"
                className="rounded-full bg-[#226A3B] px-7 py-3.5 text-center text-base font-bold text-white transition-colors hover:bg-[#19522d]"
              >
                See open roles ↓
              </a>
              <a
                href="#apply"
                className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-center text-base font-bold text-[#226A3B] transition-colors hover:bg-[#ffd043]"
              >
                Send your CV
              </a>
            </div>
          </div>

          {/* Tilted photo + stickers */}
          <div className="relative mx-auto aspect-[1/1.02] w-full max-w-md lg:max-w-[32rem]">
            <div className="absolute inset-[4%_8%_4%_4%] rotate-3 overflow-hidden rounded-[2.5rem] bg-[#e1d4f3] sm:rounded-[3rem]">
              <Image
                src="/images/home/campus-parents.webp"
                alt="An IVAA teacher with a group of smiling children"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 85vw"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -left-1 top-[6%] grid h-24 w-24 -rotate-12 place-items-center rounded-full bg-[#F9BA00] text-center text-base font-extrabold leading-tight text-[#226A3B] shadow-[0_10px_0_rgba(34,106,59,0.12)] sm:h-28 sm:w-28 sm:text-xl"
            >
              We’re<br />hiring!
            </span>
            <span className="absolute -right-1 top-[18%] rotate-[4deg] rounded-full bg-white px-4 py-2.5 text-base font-extrabold text-[#226A3B] shadow-lg sm:px-5 sm:py-3 sm:text-lg">
              Teach with heart <span aria-hidden="true">♥</span>
            </span>
            <span className="absolute bottom-0 left-[6%] -rotate-3 rounded-full bg-white px-4 py-2.5 text-base font-extrabold text-[#226A3B] shadow-lg sm:px-5 sm:py-3 sm:text-lg">
              Hongasandra, Bengaluru
            </span>
          </div>
        </div>
      </section>

      {/* ───── Why IVAA ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Why IVAA</Eyebrow>
            <h2 className={h2Cls}>
              A place where <span className="hl">educators bloom</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p) => (
              <li key={p.title} className="rounded-[1.75rem] border border-[#226A3B]/10 bg-white p-6 sm:p-7">
                <span aria-hidden="true" className={`block h-[3.25rem] w-[3.25rem] rounded-2xl ${p.bg}`} />
                <h3 className="mt-4 text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#3D4540]">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── Life at IVAA ───── */}
      <section className="bg-[#fff4cf]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-md overflow-hidden rounded-t-[12rem] rounded-b-[2.25rem] bg-[#d3e5b3] lg:max-w-none">
            <Image
              src="/images/home/campus-activities.webp"
              alt="The IVAA Early Years team"
              fill
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>Life at IVAA</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight">
              Little moments, <span className="hl">big smiles</span>
            </h2>
            <figure className="mt-6">
              <blockquote className="text-xl font-semibold leading-relaxed text-[#3D4540] sm:text-2xl">
                “Thank you for 5 wonderful years of support, learning, and cherished memories.”
              </blockquote>
              <figcaption className="mt-3 font-bold text-[#226A3B]">Teacher Savitha</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ───── Open positions ───── */}
      <section id="roles" className="scroll-mt-28 bg-[#fffdf7]">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Eyebrow>Open positions</Eyebrow>
          <h2 className={h2Cls}>
            Find <span className="hl">your role</span>
          </h2>

          <ul className="mt-10 grid gap-4">
            {roles.map((r) => (
              <li key={r.title} className="flex flex-col gap-4 rounded-[1.75rem] border border-[#226A3B]/10 bg-white p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                <span aria-hidden="true" className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-[#226A3B] sm:h-16 sm:w-16 ${r.bg}`}>
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {r.icon}
                  </svg>
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl font-extrabold">{r.title}</h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[#3D4540]">
                    <span className={`rounded-full px-3 py-0.5 text-xs font-bold text-[#226A3B] ${r.bg}`}>{r.type}</span>
                    {r.where} · Hongasandra, Bengaluru
                  </p>
                </div>
                <Link
                  href={`/careers?role=${encodeURIComponent(r.title)}#apply`}
                  className="rounded-full bg-[#226A3B] px-6 py-3 text-center font-bold text-white transition-colors hover:bg-[#19522d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B]"
                >
                  Apply →
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 rounded-[1.75rem] bg-[#edf3e7] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <h3 className="text-2xl font-extrabold">Don’t see your role?</h3>
              <p className="mt-1 text-[#3D4540]">We’re always happy to meet caring early years people.</p>
            </div>
            <a
              href="#apply"
              className="rounded-full bg-[#226A3B] px-6 py-3 text-center font-bold text-white transition-colors hover:bg-[#19522d]"
            >
              Send your CV
            </a>
          </div>
        </div>
      </section>

      {/* ───── How hiring works ───── */}
      <section className="theme-dark bg-[#1d4a35] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffe58f]">How hiring works</p>
            <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight">
              Four <span className="hl">simple steps</span>
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="text-center">
                <span className={`mx-auto grid h-24 w-24 place-items-center rounded-full text-4xl font-extrabold text-[#226A3B] shadow-[0_8px_0_rgba(0,0,0,0.18)] ${s.bg}`}>
                  {s.n}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-1 text-[#E8EEE9]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───── Apply ───── */}
      <section id="apply" className="scroll-mt-28 bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
          <div>
            <Eyebrow>Apply now</Eyebrow>
            <h2 className={h2Cls}>
              Tell us a little <span className="hl">about you</span>
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Share your details and CV. Our team will get back to you soon.
            </p>
          </div>

          <Suspense fallback={<ApplicationForm />}>
            <DynamicApplicationForm searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="bg-[#fffdf7] px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#ffe8a0] px-6 py-14 text-center sm:px-10 sm:py-16">
          <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight">
            Come meet our <span className="hl">little learners</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[#3D4540]">
            Visit our campus and see what a day at IVAA feels like.
          </p>
          <Link
            href="/book-a-tour"
            className="mt-6 inline-block rounded-full bg-[#226A3B] px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-[#19522d]"
          >
            Book a Campus Tour
          </Link>
        </div>
      </section>
    </>
  );
}
