# MastermindAI

A premium AI-education platform — an "AI University" with four paid courses
(206 lessons) covering **ChatGPT, Claude, Midjourney, and Gemini**. Built with
Next.js 14, TypeScript, Tailwind CSS, and Framer Motion, with **Supabase**
(auth + database), **Stripe** (payments), and **Resend** (email).

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in keys (see "Services" below)
npm run dev                        # http://localhost:3000
npm run build                      # production build
```

The app runs **without any keys**: public pages render and all course content is
locked behind sign-in / purchase. Wire up the services to enable accounts and
payments.

## What it does

- **Public pages** — home, `/courses`, `/courses/[course]` (lesson list with
  locks), `/pricing`, `/about`.
- **Auth** — `/auth/signup` + `/auth/login` (Supabase email/password).
- **Paid access** — every lesson is gated. A course unlocks after a Stripe
  purchase (single course €49, or All Access €149). Recorded server-side via the
  Stripe webhook only.
- **Progress** — saved per user in Supabase; drives the profile dashboard.
- **Profile** (`/profile`) — purchased courses with progress, available courses
  to buy, and earned certificates.
- **Certificates** — auto-eligible once every lesson in a course is complete;
  generated as a PDF (`pdf-lib`) and downloadable.
- **Coming Soon** — homepage section with a Resend-backed waitlist.

## Services to configure

1. **Supabase** (database + auth)
   - Create a project, then run [`supabase/schema.sql`](supabase/schema.sql) in
     the SQL editor (creates tables, RLS policies, the profile trigger, and the
     `certificates` storage bucket).
   - Copy the project URL + anon key + service-role key into `.env.local`.
2. **Stripe** (payments)
   - Create 5 one-time Prices (4 courses + All Access) and put their IDs in
     `.env.local` (`STRIPE_PRICE_*`).
   - Add a webhook endpoint pointing to `/api/stripe/webhook` for the
     `checkout.session.completed` event; copy the signing secret to
     `STRIPE_WEBHOOK_SECRET`.
3. **Resend** (email) — add `RESEND_API_KEY` and a verified `RESEND_FROM`.

All variables are listed in [`.env.local.example`](.env.local.example).

## Security model

- Lessons are gated at **two layers**: `middleware.ts` (redirects unauthenticated
  users) **and** the page itself (verifies purchase server-side). Lesson content
  is never sent to a user without an active purchase.
- Purchases are written **only** by the Stripe webhook using the service-role
  key — never trusted from the client.
- Supabase **Row Level Security** is enabled on every table; users can read only
  their own rows.

## Key files

```
middleware.ts                         Route protection
lib/supabase-server.ts                Server + admin Supabase clients (SSR cookies)
lib/supabase-browser.ts               Browser Supabase client
lib/stripe.ts · lib/email.ts          Stripe + Resend helpers
lib/access.ts                         Auth / purchase / progress queries
lib/certificate.ts                    PDF certificate (pdf-lib)
lib/config.ts                         "is this service configured?" flags
app/api/stripe/checkout · webhook     Checkout + fulfillment
app/api/progress                      Mark / read lesson progress
app/api/certificate/generate          Verify + generate certificate (POST records, GET downloads)
app/profile · app/profile/certificate/[course]
content/{chatgpt,claude,midjourney,gemini}/   206 lesson .md files
```

## Content

Lesson `.md` files are parsed server-side at build (`lib/lessons.ts`). To add a
lesson, drop a file into the right `content/<course>/` folder following the
header format (`# Course` / `## Module N — Lesson M` / `### "Title"`). Counts and
modules are derived from the files.

## Deploying & a note on local builds

- **Vercel** is the target: import the repo, add all env vars, and set the
  Stripe webhook to the deployed `/api/stripe/webhook` URL. Update the base URL
  (`NEXT_PUBLIC_APP_URL`) and the URLs in `app/layout.tsx`.
- **Local `npm run build` inside OneDrive** can fail intermittently because
  OneDrive locks the `.next` folder (`EBUSY`). `npm run dev` is unaffected. For a
  local production build, pause OneDrive sync or keep the repo outside a synced
  folder. Vercel is unaffected.
