import Link from "next/link";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#fffdf7]">
      {/* Announcement bar */}
      <div className="bg-[#183d2c] px-4 py-2.5 text-center text-sm text-white sm:text-base">
        <span className="inline-block">Admissions open for 2026–27</span>
        <Link
          href="/book-a-tour"
          className="ml-2 inline-block font-medium text-[#ffe08a] underline underline-offset-4 hover:text-white sm:ml-5"
        >
          Plan your visit
        </Link>
      </div>

      <Navbar />
    </header>
  );
}
