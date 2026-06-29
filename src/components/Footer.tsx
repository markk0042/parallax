import Link from "next/link";
import { clinic, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy text-cream/80">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal/20 text-teal-light">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              </div>
              <div>
                <span className="font-serif text-xl font-semibold text-cream">
                  RestWell
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-cream/50">
                  Sleep Medicine
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              Board-certified sleep specialists dedicated to accurate diagnosis
              and compassionate care for every patient.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-teal-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/60">
              <li>{clinic.address.street}</li>
              <li>
                {clinic.address.city}, {clinic.address.state}{" "}
                {clinic.address.zip}
              </li>
              <li>
                <a
                  href={clinic.phoneHref}
                  className="hover:text-teal-light transition-colors"
                >
                  {clinic.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinic.email}`}
                  className="hover:text-teal-light transition-colors"
                >
                  {clinic.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cream">
              Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-cream/60">
              {clinic.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-cream/40">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} RestWell Sleep Medicine. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-cream/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-cream/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
