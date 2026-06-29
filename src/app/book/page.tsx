import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import SectionHeader from "@/components/SectionHeader";
import { clinic, processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule your sleep assessment or consultation with RestWell Sleep Medicine. Most patients are seen within one week.",
};

export default function BookPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Book Appointment"
            title="Take the first step toward better sleep"
            description="Complete the form below and our care team will contact you within one business day to confirm your appointment."
            align="left"
            light
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
                <BookingForm />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="sticky top-28 space-y-8">
                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    What to expect
                  </h3>
                  <ol className="mt-4 space-y-4">
                    {processSteps.map((step) => (
                      <li key={step.step} className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal/10 text-xs font-semibold text-teal">
                          {step.step}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-navy">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl bg-navy p-6 text-cream">
                  <h3 className="font-serif text-xl font-semibold">
                    Prefer to call?
                  </h3>
                  <p className="mt-2 text-sm text-cream/70">
                    Our scheduling team is available Monday through Friday, 7 AM
                    to 6 PM.
                  </p>
                  <a
                    href={clinic.phoneHref}
                    className="mt-4 inline-block text-lg font-semibold text-teal-light hover:text-teal transition-colors"
                  >
                    {clinic.phone}
                  </a>
                </div>

                <div className="rounded-2xl border border-border bg-cream-dark p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">
                    New patients
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Please bring your insurance card, photo ID, and a list of
                    current medications to your first visit. If you have prior
                    sleep study results, bring those as well.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
