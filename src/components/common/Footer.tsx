import Image from "next/image";
import Link from "next/link";

const exploreLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Our Programs", href: "/programs" },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "Admissions", href: "/admissions" },
];

export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#fffdf7]">
      {/* Scalloped top edge */}
      <div
        aria-hidden="true"
        className="h-5 w-full bg-repeat-x sm:h-7"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 100% at 50% 100%, #183d2c 98%, transparent 100%)",
          backgroundSize: "clamp(56px, 5vw, 95px) 100%",
        }}
      />

      <div className="theme-dark bg-[#183d2c] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-8 sm:px-8 sm:pt-10 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr] lg:gap-16">
            {/* Brand + tagline */}
            <div className="text-center md:col-span-2 md:text-left lg:col-span-1">
              <div className="inline-block rounded-2xl bg-[#fffdf7] p-2">
                <Image
                  src="/images/logo/logo.png"
                  alt="IVAA Early Years"
                  width={170}
                  height={107}
                  className="h-auto w-28 sm:w-36 lg:w-[170px]"
                />
              </div>
              <p className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight">
                Where Little Wings Take{" "}
                <em className="font-extrabold not-italic text-[#ffe08a]">Flight.</em>
              </p>
              <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-white/85 md:mx-0">
                Same Nest, New Wings. Same heart, a new beginning.
              </p>
            </div>

            {/* Explore links */}
            <nav aria-label="Footer" className="text-center md:text-left lg:pt-12">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Explore IVAA</h2>
              <ul className="mt-4 space-y-2.5">
                {exploreLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-block py-0.5 text-lg font-semibold hover:text-[#ffe08a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffe08a]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact card */}
            <div className="theme-light relative self-start rounded-[2rem] rounded-tr-[3.5rem] bg-[#ffe08a] p-6 text-center text-[#3D4540] sm:p-8 md:text-left lg:mt-6">
              <span
                aria-hidden="true"
                className="absolute -top-5 right-4 grid h-12 w-12 place-items-center rounded-full bg-[#f6b8a8] sm:right-6"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#183d2c">
                  <circle cx="12" cy="5.5" r="3.6" />
                  <circle cx="18.5" cy="10.5" r="3.6" />
                  <circle cx="16" cy="18" r="3.6" />
                  <circle cx="8" cy="18" r="3.6" />
                  <circle cx="5.5" cy="10.5" r="3.6" />
                </svg>
              </span>
              <h2 className="text-2xl font-extrabold !text-[#226A3B] sm:text-3xl">Come say hello</h2>
              <p className="mt-2 text-lg font-medium">Hongasandra, Bengaluru</p>
              <div className="mt-4 flex flex-col items-center gap-2 text-base font-bold md:items-start">
                <a
                  href="https://maps.google.com/?q=Hongasandra+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#235c43]"
                >
                  Find us on Google Maps <span aria-hidden="true">↗</span>
                </a>
                <Link
                  href="/book-a-tour"
                  className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#235c43]"
                >
                  Plan a campus visit <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <Link
                href="/book-a-tour"
                className="mt-5 inline-block w-full rounded-full bg-[#226A3B] px-6 py-3.5 text-center text-lg font-bold text-white transition-colors hover:bg-[#19522d] sm:w-auto"
              >
                Book a Campus Tour
              </Link>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-5 text-center text-sm text-white/90 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:text-base">
            <p>
              © {year} IVAA Early Years. All rights reserved.{" "}
              <span className="block sm:inline sm:before:content-['·_']">
                Preschool · Playgroup to UKG · Daycare
              </span>
            </p>
            <a href="#top" className="underline underline-offset-4 hover:text-[#ffe08a]">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
