"use client";

import { useState } from "react";

const cities = [
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Coimbatore",
  "Pune",
  "Delhi NCR",
  "Mumbai",
  "Other City",
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  message: "",
};

const inputCls =
  "w-full rounded-xl border border-[#226A3B]/15 bg-[#fffdf7] px-4 py-3 text-sm text-[#3D4540] placeholder:text-[#626B63]/70 focus:border-[#226A3B] focus:bg-white focus:outline-none sm:text-base";

export default function FranchiseEnquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-[2rem] border border-[#226A3B]/20 bg-[#edf3e7] p-7 sm:p-10"
      >
        <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-[#226A3B] text-xl font-bold text-white">
          ✓
        </span>
        <h3 className="mt-5 text-2xl font-bold text-[#226A3B] sm:text-3xl">
          Thank you for your franchise enquiry!
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[#3D4540]">
          We’ve received your interest, <strong className="text-[#226A3B]">{form.name}</strong>. Our
          franchise partnerships team will reach out on{" "}
          <strong className="text-[#226A3B]">{form.phone}</strong> regarding{" "}
          <strong className="text-[#226A3B]">{form.city || "your preferred location"}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="mt-6 rounded-full bg-[#226A3B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#19522d]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-[#226A3B]/10 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(34,106,59,0.22)] sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="sr-only">
            Your Name
          </label>
          <input
            id="f-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your Name *"
            autoComplete="name"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-phone" className="sr-only">
            Phone Number
          </label>
          <input
            id="f-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone Number *"
            autoComplete="tel"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-email" className="sr-only">
            Email Address
          </label>
          <input
            id="f-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email Address *"
            autoComplete="email"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="f-city" className="sr-only">
            Preferred City
          </label>
          <select
            id="f-city"
            required
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className={inputCls}
          >
            <option value="" disabled>
              Preferred City *
            </option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="f-message" className="sr-only">
            Tell us about your interest
          </label>
          <textarea
            id="f-message"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us about your interest (Optional)"
            className={inputCls}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#226A3B] px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#19522d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#226A3B]"
      >
        Send Enquiry <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
