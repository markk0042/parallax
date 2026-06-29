import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive sleep medicine services including polysomnography, home sleep testing, CPAP titration, and insomnia programs.",
};

const iconPaths: Record<string, React.ReactNode> = {
  clipboard: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c.712 0 1.22.611 1.22 1.22v.045a48.054 48.054 0 00-1.22-.13m-7.5 0a48.054 48.054 0 011.22-.13V3.75A2.251 2.251 0 0110.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.102.878-.533 1.087l-1.372.686a48.054 48.054 0 00-1.22.13m-7.5 0l1.106-4.423A1.125 1.125 0 015.25 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423" />
  ),
  moon: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
  ),
  home: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
  ),
  sun: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
  ),
  wind: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
  ),
  brain: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
  ),
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Services"
            title="Sleep assessments & diagnostics"
            description="Every service is performed by board-certified specialists using AASM-accredited protocols and state-of-the-art equipment."
            align="left"
            light
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className={`scroll-mt-24 grid gap-8 lg:grid-cols-2 lg:items-center ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      {iconPaths[service.icon]}
                    </svg>
                  </div>
                  <h2 className="mt-4 font-serif text-3xl font-semibold text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-navy/80"
                      >
                        <svg
                          className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/book"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-dark transition-colors"
                  >
                    Schedule this service
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
                <div
                  className={`rounded-2xl bg-gradient-to-br from-navy/5 to-teal/10 p-12 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex h-full min-h-[200px] flex-col items-center justify-center text-center">
                    <span className="font-serif text-6xl font-semibold text-teal/20">
                      0{index + 1}
                    </span>
                    <p className="mt-2 max-w-xs text-sm text-muted">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Not sure which service you need?"
        description="Start with an initial consultation. Our physicians will recommend the right diagnostic pathway for your symptoms."
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
