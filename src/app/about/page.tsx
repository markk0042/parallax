import type { Metadata } from "next";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import { team, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the board-certified sleep medicine team at RestWell — dedicated to accurate diagnosis and compassionate patient care.",
};

const values = [
  {
    title: "Evidence-Based Medicine",
    description:
      "Every diagnostic protocol and treatment recommendation follows American Academy of Sleep Medicine guidelines.",
  },
  {
    title: "Patient-Centered Care",
    description:
      "We listen first. Your symptoms, lifestyle, and goals shape every decision we make about your care.",
  },
  {
    title: "Diagnostic Precision",
    description:
      "Our AASM-accredited lab and rigorous interpretation standards ensure you get an accurate diagnosis — not a guess.",
  },
  {
    title: "Continuity of Care",
    description:
      "From your first visit through treatment follow-up, you work with the same dedicated care team.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="About RestWell"
            title="Portland's trusted sleep medicine clinic"
            description="For over 15 years, we've helped thousands of patients understand and overcome their sleep disorders — with compassion, expertise, and the latest diagnostic technology."
            align="left"
            light
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-navy">
                Our mission
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Sleep disorders are among the most underdiagnosed conditions in
                medicine. Fatigue, brain fog, and mood changes are often
                dismissed — but they frequently point to treatable sleep
                conditions.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                At RestWell, our mission is to close that gap. We combine
                board-certified expertise with a warm, unhurried patient
                experience, so you leave with answers — and a clear path
                forward.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm"
                >
                  <p className="font-serif text-3xl font-semibold text-teal">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-dark py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Our Values"
            title="What guides our practice"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-white p-8 shadow-sm"
              >
                <h3 className="font-serif text-xl font-semibold text-navy">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Our Team"
            title="Meet your sleep specialists"
            description="Every member of our team is credentialed in sleep medicine and committed to your care."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {team.map((member) => (
              <div
                key={member.name}
                className="flex gap-6 rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy to-teal text-2xl font-serif font-semibold text-cream">
                  {member.name
                    .split(" ")
                    .filter((w) => w.length > 1 && w !== "Dr.")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-navy">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-teal">{member.role}</p>
                  <p className="mt-0.5 text-xs text-muted">{member.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-cream">
                AASM-Accredited Sleep Laboratory
              </h2>
              <p className="mt-4 leading-relaxed text-cream/70">
                Our in-lab sleep studies are performed in an American Academy of
                Sleep Medicine accredited facility — the gold standard for sleep
                diagnostic quality. Each suite is designed for comfort with
                premium bedding, climate control, and ensuite bathrooms.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Private sleep suites",
                "Continuous monitoring",
                "Same-week scheduling",
                "Results in 5 days",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-cream/10 bg-cream/5 px-4 py-3"
                >
                  <svg
                    className="h-5 w-5 shrink-0 text-teal-light"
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
                  <span className="text-sm text-cream/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
