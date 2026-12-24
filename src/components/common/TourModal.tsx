"use client";

import { useEffect, useState } from "react";
import TourBookingForm from "@/app/book-a-tour/TourBookingForm";

export default function TourModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("data-no-modal")) return;

      const href = anchor.getAttribute("href") ?? "";
      if (href === "/book-a-tour" || href.startsWith("/book-a-tour?")) {
        e.preventDefault();
        setOpen(true);
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Campus Tour"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#183d2c]/60 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem]">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close booking form"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#edf3e7] text-lg font-bold text-[#226A3B] transition-colors hover:bg-[#F9BA00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#226A3B] sm:right-6 sm:top-6"
        >
          ✕
        </button>

        <TourBookingForm idPrefix="modal-" />
      </div>
    </div>
  );
}
