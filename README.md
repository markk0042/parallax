# RestWell Sleep Medicine

A professional website and web app for a sleep clinic specializing in sleep assessments and diagnostics.

## Features

- **Homepage** — Hero, services overview, conditions treated, patient journey, testimonials, and insurance info
- **Services** — Detailed pages for sleep assessments, polysomnography, home sleep testing, MSLT/MWT, CPAP titration, and insomnia programs
- **About** — Mission, values, team profiles, and AASM-accredited lab information
- **Book Appointment** — Patient intake form with appointment type selection
- **Contact** — Contact form, office hours, location, and phone/email

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/           # Pages (home, services, about, book, contact)
├── components/    # Reusable UI components
└── lib/           # Clinic data and content
```

## Customization

Clinic information, services, team members, and testimonials are centralized in `src/lib/data.ts` for easy updates.
