# BookRouter

Lead routing, scheduling and AI qualification. Next.js 16 (webpack build), React 19, Tailwind 4, Supabase, Gemini.

## Setup
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Copy `.env.example` to `.env.local` and fill it in.
3. In Supabase Auth settings add your site URL and `<site>/auth/callback` as redirect URLs.
4. `npm install && npm run dev`

## Payments
Plans use Stripe Payment Links (`lib/plans.ts`). Paid access is activated only by a signature-verified
`checkout.session.completed` webhook at `/api/stripe/webhook`. In Stripe add that endpoint and set
`STRIPE_WEBHOOK_SECRET`. The billing page appends `client_reference_id` so the payment maps to the user.
Plans are matched by amount ($47 / $57 / $97), so keep link prices in sync with `priceToPlan`.

## Hostinger (Node.js Web App, GitHub integration)
- Framework: Next.js, Node.js 22, package manager npm
- Build: `npm run build` (runs `next build --webpack`)
- Start: `npm run start`, output `.next`
- Add every variable from `.env.example` in the Hostinger dashboard.
- Custom domain: add it in Hostinger, point DNS, then set `NEXT_PUBLIC_SITE_URL` and the Supabase redirect URLs.
