# Food Manager Pro

A mobile-first study companion for the ServSafe Food Protection Manager
certification exam (9th Edition). Built with React, Vite, Tailwind CSS, and the
Base44 platform.

**Live app:** https://passservsafenow.com

---

## What is in the app

- 10-week structured curriculum with lessons, infographics, and weekly quizzes
- Practice exams: 40-question sets, a timed 90-question simulation, adaptive
  exams weighted to weak domains, and domain drills
- Flashcards with SM-2 spaced repetition across pathogens, temperatures,
  procedures, and definitions
- Interactive Lab, scenario practice, and a hazard-spotting game
- Kitchen tools: Temp Checker, Smart Fridge, Sanitation Station, Staff Health,
  TCS Tracker, and Crisis Mode
- AI study assistant backed by four configured agents
- Training modules with downloadable PDF certificates
- Printable food safety logs generated on demand
- Points, badges, streaks, and week completion celebrations
- Personalized Study Path with weak-area analysis and readiness estimate
- Offline study mode and Add to Home Screen installation
- Admin dashboard, analytics, and user management

Full details are in [DOCUMENTATION.md](./DOCUMENTATION.md).
Reusable build and documentation prompts are in [PROMPTS.md](./PROMPTS.md).

---

## Quick start

```bash
npm install
npm run dev
```

Create an `.env.local` file in the project root:

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url
```

Open the local URL shown by Vite. Sign in with an account that exists in the app.

---

## Scripts

- `npm run dev` - start the development server
- `npm run build` - production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint
- `npm run typecheck` - type check with the project jsconfig

---

## Project structure

```
src/
  pages/          Route-level screens
  components/     Feature components, UI primitives, and shared logic
  lib/            Auth context, query client, PDF and markdown helpers
  api/            Pre-initialized Base44 SDK client
base44/
  entities/       Data schemas and row-level security
  functions/      Backend functions
  agents/         AI agent configurations
  workflows/      Automations
```

Routing lives in `src/pages.config.js` and `src/App.jsx`. The shared layout is
`src/Layout.jsx`.

---

## Backend functions

- `generateCertificate` - course completion certificate PDF
- `generateModuleCertificate` - training module certificate PDF
- `generateFoodSafetyForms` - printable food safety log PDFs
- `getAnalytics` - admin user list for the dashboard
- `sendWelcomeEmail` - branded welcome email
- `sendDailyReminders` - admin-run daily reminder emails
- `sendFraudAlert` - admin-run trial abuse report

Request and response details for each are in
[DOCUMENTATION.md](./DOCUMENTATION.md), section 7.

---

## Data and security

Each entity declares row-level security so a signed-in user can only read and
write their own records. `FoodSafetyLimit` is public reference data, writable only
by admins. Admin pages verify the admin role before rendering.

---

## Publishing

Make changes in the editor or push to the connected repository, then use the
Publish button. Publishing is not done from the dashboard settings.

To install without an app store, open the published site on a phone and use
Add to Home Screen (Safari on iOS, Chrome menu on Android).

---

## License and notice

Independent study tool. Not affiliated with, endorsed by, or sponsored by the
National Restaurant Association or ServSafe.
