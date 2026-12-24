"use client";

import { useState } from "react";

const programs = [
  "Playgroup (1 yr 10 mo – 2 yrs 10 mo)",
  "Nursery (2 yrs 10 mo – 3 yrs 10 mo)",
  "LKG / Junior KG (3 yrs 10 mo – 4 yrs 10 mo)",
  "UKG / Senior KG (4 yrs 10 mo – 5 yrs 10 mo)",
  "Daycare & After-school Care",
];

const timeSlots = [
  "Morning (9:30 AM – 11:30 AM)",
  "Midday (11:30 AM – 1:30 PM)",
  "Afternoon (3:00 PM – 5:00 PM)",
];

type FormState = {
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  program: string;
  visitDate: string;
  timeSlot: string;
  notes: string;
};

const initialForm: FormState = {
  parentName: "",
  phone: "",
  email: "",
  childName: "",
  program: programs[0],
  visitDate: "",
  timeSlot: timeSlots[0],
  notes: "",
};

const inputCls =
  "w-full rounded-2xl border border-[#183d2c]/15 bg-[#fffdf7] py-3 pl-11 pr-4 text-[#183d2c] placeholder:text-[#3d5247]/60 focus:border-[#235c43] focus:outline-none";

export default function TourBookingForm({ idPrefix = "" }: { idPrefix?: string }) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[2rem] border border-[#235c43]/20 bg-[#edf3e7] p-7 sm:p-10">
        <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-[#235c43] text-xl font-bold text-white">
          ✓
        </span>
        <h2 className="mt-5 text-3xl font-extrabold text-[#183d2c]">
          Your campus tour request is noted!
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#3d5247]">
          Thank you, <strong className="text-[#183d2c]">{form.parentName}</strong>. Our
          Hongasandra campus team will reach out on{" "}
          <strong className="text-[#183d2c]">{form.phone}</strong> to confirm your visit
          {form.visitDate ? ` for ${form.visitDate}` : ""} ({form.timeSlot}).
        </p>
        <div className="mt-6 rounded-2xl bg-white p-5 text-sm text-[#3d5247]">
          <p>
            <strong className="text-[#183d2c]">Child:</strong> {form.childName || "—"}
          </p>
          <p className="mt-1">
            <strong className="text-[#183d2c]">Program of interest:</strong> {form.program}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
          className="mt-6 rounded-full bg-[#235c43] px-6 py-3 text-sm font-bold text-white hover:bg-[#183d2c]"
        >
          Book another visit
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-[2rem] border border-[#183d2c]/10 bg-white p-6 shadow-[0_24px_60px_-35px_rgba(24,61,44,0.25)] sm:p-10"
    >
      <div className="flex items-start gap-2">
        <div>
          <h2 className="inline-flex items-center gap-2 text-2xl font-extrabold text-[#183d2c] sm:text-3xl">
            Request a campus tour
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#f9c74f]"
            >
              <path
                d="M4 14l4-4M9 9l1-5M13 13l5-2"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </h2>
          <p className="mt-1.5 text-sm text-[#3d5247] sm:text-base">
            Share a few details and we’ll confirm your visit time.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {/* Parent / Guardian Name */}
        <div>
          <label htmlFor={`${idPrefix}parentName`} className="block text-sm font-bold text-[#183d2c]">
            Parent / Guardian Name *
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
            </svg>
            <input
              id={`${idPrefix}parentName`}
              type="text"
              required
              value={form.parentName}
              onChange={(e) => setForm({ ...form, parentName: e.target.value })}
              placeholder="Your full name"
              className={inputCls}
            />
          </div>
        </div>

        {/* Phone / WhatsApp Number */}
        <div>
          <label htmlFor={`${idPrefix}phone`} className="block text-sm font-bold text-[#183d2c]">
            Phone / WhatsApp Number *
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
            </svg>
            <input
              id={`${idPrefix}phone`}
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98XXX XXXXX"
              className={inputCls}
            />
          </div>
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor={`${idPrefix}email`} className="block text-sm font-bold text-[#183d2c]">
            Email Address
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <input
              id={`${idPrefix}email`}
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>
        </div>

        {/* Child's Name */}
        <div>
          <label htmlFor={`${idPrefix}childName`} className="block text-sm font-bold text-[#183d2c]">
            Child’s Name *
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <circle cx="9" cy="8" r="3" />
              <circle cx="16.5" cy="9.5" r="2.5" />
              <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 14.8c2.4-.3 4.2 1 4.8 4.2" />
            </svg>
            <input
              id={`${idPrefix}childName`}
              type="text"
              required
              value={form.childName}
              onChange={(e) => setForm({ ...form, childName: e.target.value })}
              placeholder="Child’s name"
              className={inputCls}
            />
          </div>
        </div>

        {/* Program of Interest */}
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}program`} className="block text-sm font-bold text-[#183d2c]">
            Program of Interest *
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <path d="m2 10 10-5 10 5-10 5-10-5Z" />
              <path d="M6 12v5c3 2 9 2 12 0v-5" />
            </svg>
            <select
              id={`${idPrefix}program`}
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
              className={inputCls}
            >
              {programs.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor={`${idPrefix}visitDate`} className="block text-sm font-bold text-[#183d2c]">
            Preferred Date
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M8 3v4M16 3v4M3 10h18" />
            </svg>
            <input
              id={`${idPrefix}visitDate`}
              type="date"
              value={form.visitDate}
              onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        {/* Preferred Time Slot */}
        <div>
          <label htmlFor={`${idPrefix}timeSlot`} className="block text-sm font-bold text-[#183d2c]">
            Preferred Time Slot
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3d5247]/70"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <select
              id={`${idPrefix}timeSlot`}
              value={form.timeSlot}
              onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
              className={inputCls}
            >
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}notes`} className="block text-sm font-bold text-[#183d2c]">
            Anything you’d like us to know?
          </label>
          <div className="relative mt-1.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-3.5 text-[#3d5247]/70"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <textarea
              id={`${idPrefix}notes`}
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Questions about timings, daycare or admissions..."
              className="w-full rounded-2xl border border-[#183d2c]/15 bg-[#fffdf7] py-3 pl-11 pr-4 text-[#183d2c] placeholder:text-[#3d5247]/60 focus:border-[#235c43] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#183d2c] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-[#235c43] sm:w-auto sm:text-lg"
      >
        Book My Campus Tour <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
