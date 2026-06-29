import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import {
  services,
  stats,
  testimonials,
  processSteps,
  conditions,
  insuranceProviders,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-lavender/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-light">
              Board-Certified Sleep Medicine
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Rest easier with expert sleep diagnostics
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/70">
              From initial assessment to personalized treatment, our specialists
              uncover the root cause of your sleep problems — so you can finally
              get the rest you deserve.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/book"
                className="rounded-full bg-teal px-8 py-3.5 text-center text-sm font-semibold text-white shadow-lg hover:bg-teal-light transition-colors"
              >
                Book Your Assessment
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-cream/20 px-8 py-3.5 text-center text-sm font-semibold text-cream hover:bg-cream/10 transition-colors"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-serif text-3xl font-semibold text-cream sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-cream/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive sleep diagnostics"
            description="We offer the full spectrum of sleep medicine services — from clinical assessments to advanced overnight studies — all under one roof."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.shortDescription}
                icon={service.icon}
                href={`/services#${service.id}`}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-dark transition-colors"
            >
              View all services
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Conditions We Treat */}
      <section className="bg-cream-dark py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Conditions We Diagnose"
            title="Specialized care for every sleep disorder"
            description="Our physicians are trained to identify and treat the full range of sleep-related conditions."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {conditions.map((condition) => (
              <span
                key={condition}
                className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-navy"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Your Journey"
            title="How it works"
            description="We've designed a clear, supportive path from your first call to your treatment plan."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-serif text-lg font-semibold text-cream">
                  {step.step}
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream-dark py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Patient Stories"
            title="Trusted by thousands of patients"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <SectionHeader
            eyebrow="Insurance"
            title="We work with major providers"
            description="We accept most major insurance plans. Contact us to verify your coverage before your visit."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {insuranceProviders.map((provider) => (
              <span
                key={provider}
                className="rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium text-navy/80"
              >
                {provider}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
