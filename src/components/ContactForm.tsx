"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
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
          Message Sent
        </h3>
        <p className="mt-2 text-muted">
          We&apos;ll get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contactName" className="block text-sm font-medium text-navy">
            Name *
          </label>
          <input
            id="contactName"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
        </div>
        <div>
          <label htmlFor="contactEmail" className="block text-sm font-medium text-navy">
            Email *
          </label>
          <input
            id="contactEmail"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-navy">
          Subject *
        </label>
        <select
          id="subject"
          name="subject"
          required
          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
        >
          <option value="">Select a topic</option>
          <option value="general">General Inquiry</option>
          <option value="insurance">Insurance Question</option>
          <option value="records">Medical Records</option>
          <option value="billing">Billing</option>
          <option value="referral">Physician Referral</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/50 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          placeholder="How can we help?"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-teal px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-dark transition-colors disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
