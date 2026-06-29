import Link from "next/link";

interface CTABannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  title = "Ready to sleep better?",
  description = "Schedule your consultation today. Most patients are seen within one week.",
  primaryLabel = "Book Appointment",
  primaryHref = "/book",
  secondaryLabel = "Call Us",
  secondaryHref = "tel:+15554827378",
}: CTABannerProps) {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="font-serif text-3xl font-semibold text-cream sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/70">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryHref}
            className="rounded-full bg-teal px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-teal-light transition-colors"
          >
            {primaryLabel}
          </Link>
          <a
            href={secondaryHref}
            className="rounded-full border border-cream/20 px-8 py-3.5 text-sm font-semibold text-cream hover:bg-cream/10 transition-colors"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
