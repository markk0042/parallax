"use client";

import { useState, FormEvent } from "react";
import { appointmentTypes } from "@/lib/data";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-teal/20 bg-teal/5 p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 text-teal">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
          Request Received
        </h3>
        <p className="mt-2 text-muted">
          Our care team will contact you within one business day to confirm your
          appointment.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-teal hover:text-teal-dark transition-colors"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-navy">
            First Name *
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            placeholder="Jane"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-navy">
            Last Name *
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            placeholder="Smith"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            placeholder="jane@email.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            placeholder="(555) 123-4567"
          />
        </div>
      </div>

      <div>
        <label htmlFor="appointmentType" className="block text-sm font-medium text-navy">
          Appointment Type *
        </label>
        <select
          id="appointmentType"
          name="appointmentType"
          required
          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
        >
          <option value="">Select a type</option>
          {appointmentTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="preferredDate" className="block text-sm font-medium text-navy">
          Preferred Date
        </label>
        <input
          id="preferredDate"
          name="preferredDate"
          type="date"
          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
        />
      </div>

      <div>
        <label htmlFor="insurance" className="block text-sm font-medium text-navy">
          Insurance Provider
        </label>
        <input
          id="insurance"
          name="insurance"
          type="text"
          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          placeholder="e.g. Blue Cross Blue Shield"
        />
      </div>

      <div>
        <label htmlFor="symptoms" className="block text-sm font-medium text-navy">
          Describe Your Symptoms
        </label>
        <textarea
          id="symptoms"
          name="symptoms"
          rows={4}
          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          placeholder="Tell us about your sleep concerns — snoring, daytime fatigue, difficulty falling asleep, etc."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-teal px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-dark transition-colors disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Request Appointment"}
      </button>

      <p className="text-center text-xs text-muted">
        By submitting, you agree to be contacted by our care team. This form does
        not constitute a confirmed appointment.
      </p>
    </form>
  );
}
