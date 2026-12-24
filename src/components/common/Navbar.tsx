"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type NavChild = { label: string; href: string };
type NavItem = { label: string; href?: string; children?: NavChild[] };

const links: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      {
        label: "Why IVAA",
        href: "/why-ivaa",
      },
      {
        label: "Founder",
        href: "/our-founder",
      },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Playgroup", href: "/programs#playgroup" },
      { label: "Nursery", href: "/programs#nursery" },
      { label: "LKG / Junior KG", href: "/programs#lkg" },
      { label: "UKG / Senior KG", href: "/programs#ukg" },
      { label: "Daycare & After-school Care", href: "/programs#daycare" },
    ],
  },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "Admissions", href: "/admissions" },
  { label: "Blogs", href: "/blog" },
  {
    label: "Contact Us",
    children: [
      { label: "Reach IVAA", href: "/book-a-tour" },
      { label: "Career at IVAA", href: "/careers" },
      { label: "Franchise", href: "/franchise" },
    ],
  },
];

const CTA = { label: "Book a Campus Tour", href: "/book-a-tour" };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close on Escape + lock body scroll while the mobile menu is open
  useEffect(() => {
    if (!open && !openDropdown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKey);
    if (open) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, openDropdown]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openDropdown]);

  // Close the menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="relative mx-auto flex w-full max-w-[84rem] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8"
    >
      {/* Logo */}
      <Link href="/" className="shrink-0" aria-label="IVAA Early Years home">
        <Image
          src="/images/logo/logo.png"
          alt="IVAA Early Years"
          width={220}
          height={96}
          priority
          className="h-11 w-auto sm:h-12 lg:h-12 xl:h-14"
        />
      </Link>

      {/* Desktop links */}
      <ul className="hidden items-center gap-2.5 lg:flex xl:gap-5 2xl:gap-6">
        {links.map((l) => {
          const isDropOpen = openDropdown === l.label;
          return l.children ? (
            <li
              key={l.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(l.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="flex items-center gap-0.5">
                {l.href ? (
                  <Link
                    href={l.href}
                    onClick={() => setOpenDropdown(null)}
                    className="whitespace-nowrap text-[13px] font-semibold text-[#183d2c] transition-colors hover:text-[#235c43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] xl:text-[15px]"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-expanded={isDropOpen}
                    onClick={() => setOpenDropdown(isDropOpen ? null : l.label)}
                    className="whitespace-nowrap text-[13px] font-semibold text-[#183d2c] transition-colors hover:text-[#235c43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] xl:text-[15px]"
                  >
                    {l.label}
                  </button>
                )}
                <button
                  type="button"
                  aria-expanded={isDropOpen}
                  aria-label={`Toggle ${l.label} submenu`}
                  onClick={() => setOpenDropdown(isDropOpen ? null : l.label)}
                  className="grid h-5 w-5 place-items-center rounded-full text-[#183d2c] hover:bg-[#183d2c]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#235c43]"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isDropOpen ? "rotate-180" : ""}`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </div>

              {isDropOpen && (
                <div className="absolute left-0 top-full z-50 w-60 pt-2">
                  <ul className="rounded-2xl border border-[#183d2c]/10 bg-[#fffdf7] p-2 shadow-xl">
                    {l.children.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          data-no-modal={
                            sub.label === "Reach IVAA" ? "true" : undefined
                          }
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#183d2c] transition-colors hover:bg-[#edf3e7] hover:text-[#235c43]"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ) : (
            <li key={l.label}>
              <Link
                href={l.href ?? "/"}
                className="whitespace-nowrap text-[13px] font-semibold text-[#183d2c] transition-colors hover:text-[#235c43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#235c43] xl:text-[15px]"
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Desktop CTA */}
      <Link
        href={CTA.href}
        className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#226A3B] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#19522d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B] lg:inline-block xl:px-5 xl:py-2.5 xl:text-sm"
      >
        {CTA.label}
      </Link>

      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="group grid h-11 w-11 place-items-center rounded-full text-[#183d2c] hover:bg-[#183d2c]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#235c43] lg:hidden"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          <path
            d="M4.5 8.3Q14 6.7 23.5 8.2"
            stroke="#245f43"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "14px 8px" }}
            className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open
                ? "translate-y-[6px] rotate-45"
                : "group-hover:-translate-y-0.5 group-hover:-rotate-3"
            }`}
          />
          <path
            d="M5.2 14.3Q14.2 12.9 22.8 14.1"
            stroke="#f8cc52"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "14px 14px" }}
            className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open
                ? "scale-x-0 opacity-0"
                : "group-hover:translate-x-0.5 group-hover:scale-x-95"
            }`}
          />
          <path
            d="M4.8 19.7Q13.8 21.2 23.2 19.6"
            stroke="#8ccab8"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ transformOrigin: "14px 20px" }}
            className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open
                ? "-translate-y-[6px] -rotate-45 stroke-[#245f43]"
                : "group-hover:translate-y-0.5 group-hover:rotate-3"
            }`}
          />
        </svg>
      </button>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute left-0 right-0 top-full z-50 max-h-[80vh] overflow-y-auto border-t border-[#183d2c]/10 bg-[#fffdf7] px-4 pb-6 pt-2 shadow-lg sm:px-6 lg:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => {
            const isMobileOpen = mobileDropdown === l.label;
            return l.children ? (
              <li key={l.label} className="border-b border-[#183d2c]/10">
                <div className="flex items-center justify-between">
                  {l.href ? (
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex-1 py-4 text-xl font-semibold text-[#183d2c]"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={isMobileOpen}
                      onClick={() =>
                        setMobileDropdown(isMobileOpen ? null : l.label)
                      }
                      className="flex-1 py-4 text-left text-xl font-semibold text-[#183d2c]"
                    >
                      {l.label}
                    </button>
                  )}
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-label={`Toggle ${l.label} submenu`}
                    onClick={() =>
                      setMobileDropdown(isMobileOpen ? null : l.label)
                    }
                    className="grid h-10 w-10 place-items-center rounded-full text-[#183d2c] hover:bg-[#183d2c]/10"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${isMobileOpen ? "rotate-180" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>
                {isMobileOpen && (
                  <ul className="mb-3 space-y-1 pl-4">
                    {l.children.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          data-no-modal={
                            sub.label === "Reach IVAA" ? "true" : undefined
                          }
                          onClick={() => {
                            setMobileDropdown(null);
                            setOpen(false);
                          }}
                          className="block rounded-xl px-3 py-2 text-base font-semibold text-[#235c43] hover:bg-[#edf3e7]"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={l.label} className="border-b border-[#183d2c]/10">
                <Link
                  href={l.href ?? "/"}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-xl font-semibold text-[#183d2c]"
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={CTA.href}
          onClick={() => setOpen(false)}
          className="mt-5 block rounded-full bg-[#235c43] px-6 py-4 text-center text-lg font-bold text-white hover:bg-[#183d2c]"
        >
          {CTA.label}
        </Link>
      </div>
    </nav>
  );
}
