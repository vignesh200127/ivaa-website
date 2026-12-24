import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-[#fffdf7] px-4 pb-16 pt-4 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#ffe8a0] px-6 py-12 text-center sm:px-10 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-wider text-[#235c43]">
          Playgroup to UKG + daycare
        </p>
        <h2 className="mt-3 text-[clamp(2rem,6vw,4rem)] font-extrabold leading-tight tracking-tight text-[#1b3a2a]">
          Admissions Open 2026–27
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[#1b3a2a]">
          Visit our campus, meet our teachers and see how children learn and play at IVAA.
        </p>
        <Link
          href="/book-a-tour"
          className="mt-6 inline-block rounded-full bg-[#235c43] px-7 py-3.5 font-bold text-white hover:bg-[#183d2c]"
        >
          Book a Free Campus Tour
        </Link>
        <p className="mt-4 text-sm text-[#1b3a2a]">Hongasandra, Bengaluru</p>
      </div>
    </section>
  );
}
