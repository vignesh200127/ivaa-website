import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DayOnCampus from "./DayOnCampus";

export const metadata: Metadata = {
  title: "Campus Life | IVAA Early Years",
  description:
    "Bright learning spaces, playful experiences and a caring community. Explore the IVAA Early Years campus in Hongasandra, Bengaluru.",
};

/* ───────── Data ───────── */
const explore = [
  {
    title: "Learning spaces",
    text: "Bright classrooms and child-friendly areas for everyday activities.",
    img: "/images/home/campus-facilities.webp",
  },
  {
    title: "Safety & hygiene",
    text: "A focus on safe routines, clean spaces and attentive supervision.",
    img: "/images/home/campus-safety.webp",
  },
  {
    title: "Parent partnership",
    text: "Families are important partners in a child’s early learning journey.",
    img: "/images/home/campus-parents.webp",
  },
  {
    title: "Beyond the classroom",
    text: "Celebrations, activities and shared experiences add colour to the year.",
    img: "/images/home/campus-activities.webp",
  },
];

const safety = [
  { title: "Safe routines", text: "Predictable, caring daily rhythms." },
  { title: "Clean spaces", text: "Hygienic classrooms and play areas." },
  { title: "Attentive supervision", text: "Caring adults close by, always." },
  { title: "Small batches", text: "Personal attention for every child." },
];

const beyond = [
  {
    title: "Celebrations",
    text: "Festivals and special days that bring the IVAA community together.",
    bg: "bg-[#ffe58f]",
  },
  {
    title: "Activity days",
    text: "Themed days and hands-on activities that make learning feel like play.",
    bg: "bg-[#f9cdbd]",
  },
  {
    title: "Shared experiences",
    text: "Moments for children, families and educators to enjoy side by side.",
    bg: "bg-[#c7e6e3]",
  },
];

const gallery = [
  { img: "/images/home/playgroup.webp", cls: "row-span-2" },
  { img: "/images/home/nursery.webp", cls: "" },
  { img: "/images/home/junior-kg.webp", cls: "" },
  { img: "/images/home/senior-kg.webp", cls: "" },
  { img: "/images/home/campus-activities.webp", cls: "lg:row-span-2" },
  { img: "/images/home/campus-facilities.webp", cls: "col-span-2 lg:col-span-2" },
];

const visitSteps = [
  { n: "1", title: "Book a tour", text: "Pick a time that suits you through the IVAA team." },
  { n: "2", title: "Walk the campus", text: "See the learning spaces and routines in person." },
  { n: "3", title: "Meet the team", text: "Ask about programmes, daycare and availability." },
];

/* Small reusable heading pieces */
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
export default function CampusLifePage() {
  return (
    <>
      {/* ───── 1. Hero: photo mosaic ───── */}
      <section className="overflow-hidden bg-[#fff4cf]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#3d5247] sm:text-base">
              <Link href="/" className="underline underline-offset-4">
                Home
              </Link>{" "}
              / <span className="font-bold text-[#183d2c]">Campus Life</span>
            </nav>
            <Eyebrow className="mt-8">Campus life</Eyebrow>
            <h1 className="mt-4 text-[clamp(2.2rem,7.5vw,4.9rem)] font-extrabold leading-[1.08] tracking-tight">
              <span className="hl-2">A little world</span> made for{" "}
              <span className="hl rounded-2xl bg-[#ffe58f] px-3 [box-decoration-break:clone]">
                big wonder.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3D4540]">
              Bright learning spaces, playful experiences and a caring community create the setting
              for everyday discoveries at IVAA.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-a-tour"
                className="rounded-full bg-[#226A3B] px-7 py-3.5 text-center text-base font-bold text-white transition-colors hover:bg-[#19522d]"
              >
                Visit our campus
              </Link>
              <Link
                href="#spaces"
                className="rounded-full bg-[#F9BA00] px-7 py-3.5 text-center text-base font-bold text-[#226A3B] transition-colors hover:bg-[#f0ad00]"
              >
                See the spaces
              </Link>
            </div>
          </div>

          {/* Mosaic */}
          <div className="relative">
            <div className="grid grid-cols-[1.3fr_1fr] grid-rows-2 gap-3 sm:gap-4">
              <div className="relative row-span-2 min-h-[20rem] overflow-hidden rounded-[2rem] rounded-tr-[6rem] sm:min-h-[28rem] lg:rounded-tr-[8rem]">
                <Image
                  src="/images/home/campus-facilities.webp"
                  alt="A bright IVAA classroom with bookshelves, plants and bean bags"
                  fill
                  priority
                  sizes="(min-width: 1024px) 400px, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="relative overflow-hidden rounded-[2rem]">
                <Image
                  src="/images/home/day-art.webp"
                  alt="A child painting at an easel"
                  fill
                  sizes="(min-width: 1024px) 300px, 36vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-end rounded-[2rem] bg-[#235c43] p-4 sm:p-6">
                <p className="text-xl font-extrabold leading-tight text-[#ffe58f] sm:text-3xl">
                  Bright, calm, child-sized
                </p>
              </div>
            </div>
            <p className="absolute -bottom-4 left-2 -rotate-3 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-[#183d2c] shadow-lg sm:-left-6 sm:bottom-10 sm:px-5 sm:py-3 sm:text-lg">
              Space to play and explore <span aria-hidden="true">✿</span>
            </p>
          </div>
        </div>
      </section>

      {/* ───── 2. Explore our campus ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <Eyebrow>Explore our campus</Eyebrow>
            <h2 className={`mx-auto max-w-3xl ${h2Cls}`}>
              Designed around <span className="hl">little learners.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#3D4540] sm:text-lg">
              Explore the areas that help make up the IVAA campus experience.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((c) => (
              <li key={c.title} className="rounded-[1.75rem] border border-[#183d2c]/10 bg-white p-3.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={c.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 px-2 text-2xl font-extrabold text-[#183d2c]">{c.title}</h3>
                <p className="mb-2 mt-1.5 px-2 text-base leading-relaxed text-[#3d5247]">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 3. A look around (bento) ───── */}
      <section id="spaces" className="scroll-mt-28 bg-[#edf3e7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Eyebrow>A look around</Eyebrow>
          <h2 className={`max-w-2xl ${h2Cls}`}>
            A space for every <span className="text-[#235c43]">part of the day</span>
          </h2>

          <div className="mt-10 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12.5rem] sm:gap-4 lg:grid-cols-4">
            {[
              {
                label: "Circle-time corner",
                img: "/images/home/day-welcome.webp",
                cls: "col-span-2 row-span-2",
                tint: "from-[#f9c74f]/70",
              },
              {
                label: "Reading nook",
                img: "/images/home/day-story.webp",
                cls: "",
                tint: "from-[#ef6b5d]/70",
              },
              {
                label: "Art & sensory area",
                img: "/images/home/day-art.webp",
                cls: "",
                tint: "from-[#1f8a82]/70",
              },
              {
                label: "Outdoor play",
                img: "/images/home/campus-activities.webp",
                cls: "col-span-2",
                tint: "from-[#73a950]/70",
              },
            ].map((t) => (
              <div key={t.label} className={`relative overflow-hidden rounded-[1.75rem] ${t.cls}`}>
                <Image
                  src={t.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-t ${t.tint} via-transparent to-transparent`}
                />
                <span className="absolute bottom-4 left-4 right-4 text-xl font-extrabold text-white drop-shadow sm:text-2xl">
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 4. Safety & hygiene ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <Eyebrow>Safety &amp; hygiene</Eyebrow>
            <h2 className={h2Cls}>
              A campus that feels <span className="text-[#235c43]">safe and settled</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#3d5247] sm:text-lg">
              Little ones thrive when the day feels predictable and cared for. Safe routines, clean
              spaces and attentive supervision are part of every day at IVAA.
            </p>
            <Link
              href="/book-a-tour"
              className="mt-7 inline-block rounded-full bg-[#235c43] px-7 py-3.5 text-base font-bold text-white hover:bg-[#183d2c]"
            >
              Arrange a campus visit
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {safety.map((s) => (
              <li key={s.title} className="rounded-[1.75rem] border border-[#183d2c]/10 bg-white p-6">
                <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-[#d9e8b7]">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#183d2c"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#183d2c]">{s.title}</h3>
                <p className="mt-1.5 text-[#3d5247]">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 5. A day on campus (scroll stepper) ───── */}
      <DayOnCampus />

      {/* ───── 6. Beyond the classroom ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Beyond the classroom</Eyebrow>
            <h2 className={h2Cls}>
              Moments that add <span className="hl">colour to the year</span>
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {beyond.map((b) => (
              <li
                key={b.title}
                className={`flex min-h-[15rem] flex-col justify-end rounded-[2rem] p-7 sm:p-9 ${b.bg}`}
              >
                <h3 className="text-3xl font-extrabold text-[#183d2c]">{b.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#183d2c]">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── 7. Parent partnership ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] rounded-tr-[6rem] lg:rounded-tr-[8rem]">
            <Image
              src="/images/home/campus-parents.webp"
              alt="Parents and a teacher talking together"
              fill
              sizes="(min-width: 1024px) 480px, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>Parent partnership</Eyebrow>
            <h2 className={h2Cls}>
              Families are part of <span className="hl">every step</span>
            </h2>
            <figure className="mt-6">
              <blockquote className="text-xl font-semibold leading-relaxed text-[#3D4540] sm:text-2xl">
                “They made sure to make him comfortable and not push him into activities unless he
                was interested. After few months he really enjoyed going there.”
              </blockquote>
              <figcaption className="mt-3 text-sm font-bold text-[#626B63]">Playgroup parent</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ───── 8. Gallery ───── */}
      <section className="bg-[#fffdf7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Moments at IVAA</Eyebrow>
              <h2 className={h2Cls}>
                A peek into <span className="hl">our days</span>
              </h2>
            </div>
          </div>
          <div className="mt-10 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <div key={g.img} className={`group relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] ${g.cls}`}>
                <Image
                  src={g.img}
                  alt={`IVAA campus moment ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 380px, 50vw"
                  className="ivaa-zoom-img object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 9. Plan your visit ───── */}
      <section className="bg-[#fff4cf]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <Eyebrow>Plan your visit</Eyebrow>
            <h2 className={h2Cls}>Three easy steps</h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {visitSteps.map((s) => (
              <li key={s.n} className="rounded-[1.75rem] bg-white p-7">
                <span className="text-5xl font-extrabold leading-none text-[#f9c74f]" aria-hidden="true">
                  {s.n}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-[#183d2c]">{s.title}</h3>
                <p className="mt-1.5 text-[#3d5247]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───── 10. Come take a look ───── */}
      <section className="bg-[#edf3e7]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <Eyebrow>Come take a look</Eyebrow>
            <h2 className="mt-3 text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Photos are lovely. <span className="hl">Being here is better.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#3D4540] sm:text-lg">
              Walk through the campus, see the learning spaces and speak with our team about the
              programmes available.
            </p>
            <Link
              href="/book-a-tour"
              className="mt-7 inline-block rounded-full bg-[#226A3B] px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#19522d]"
            >
              Arrange a campus visit
            </Link>
          </div>
          <div className="relative aspect-[7/6] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/home/campus-facilities.webp"
              alt="Sunlit IVAA classroom with wooden shelves and floor cushions"
              fill
              sizes="(min-width: 1024px) 560px, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
