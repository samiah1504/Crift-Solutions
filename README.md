# Crift Solutions — Website

**Business Systems. Real Progress.**

Production website for Crift Solutions, a custom business systems agency:
conversion-focused marketing site, 17 industry landing pages, lead capture
with marketing attribution, and an internal admin dashboard.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS · Supabase**,
ready to deploy on **Vercel**.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in values (see below)
npm run dev                  # http://localhost:3000
```

The site runs without any env vars (forms and admin degrade gracefully),
but for full functionality configure Supabase and the contact channels.

## Project structure

```
src/
  app/
    (site)/          Public pages (home, solutions, industries, pricing, …)
    industries/[slug]  → dynamic industry landing pages
    admin/           Protected admin area (Supabase Auth)
    api/leads/       Lead capture endpoint (server-side, service role)
    sitemap.ts       robots.ts — SEO
  components/        Reusable UI (cards, sections, forms, mockups, analytics)
  data/              Structured content: solutions catalogue + 17 industries
  lib/               site config, analytics, attribution, leads schema,
                     recommendation engine, Supabase clients
supabase/
  migrations/        Database schema + RLS policies
  seed.sql           Optional reference-data seed
public/brand/        Logo placeholders — replace with final assets
```

**Content model:** public content lives in typed TypeScript files
(`src/data`). Adding an industry = adding one content file and one line in
`src/data/industries/index.ts`; the route, sitemap, navigation and footer
pick it up automatically. The Supabase `industries`/`solutions` tables
mirror these shapes so content can move into the database later.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/migrations/0001_init.sql`, then
   `supabase/migrations/0002_grants.sql`, then (optionally)
   `supabase/seed.sql`.
3. Copy the project URL and keys into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` — **server-only**, never exposed to the
     browser (guarded by the `server-only` package).
4. Create admin users under **Authentication → Users → Add user**
   (email + password). There is no public sign-up. Any authenticated user
   can access the admin dashboard — tighten the RLS policies to a role
   claim if you later add non-admin users.

### Security model

- The browser never writes to the database. Lead submissions POST to
  `/api/leads`, which validates with Zod (plus honeypot + rate limiting)
  and inserts using the service-role key server-side.
- Row Level Security is enabled on every table. The anon key has **no**
  access to leads; authenticated staff can read/update them.
- `/admin` is gated by middleware + Supabase Auth and marked `noindex`.

## Analytics, ads & attribution

**Tracking IDs are managed in the admin area at `/admin/tracking`:** one
Google Analytics 4 ID, up to 4 Meta Pixels and up to 4 TikTok Pixels. They
are stored in Supabase (`site_settings`, key `tracking`), served to the
browser by `/api/tracking` (edge-cached for 60 s) and go live within about a
minute — no redeploy. IDs are validated against strict formats on save and
again when served. Tracking never loads on `/admin` pages.

The env vars below still work as a fallback (admin values take priority),
and GTM / Google Ads remain env-only. Scripts only load when an ID is set:

| Variable | What it enables |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel (+ Lead events) |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Google Ads tag |
| `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID` | Lead conversion event |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console meta tag |
| `NEXT_PUBLIC_REQUIRE_CONSENT` | `true` = consent banner gates all scripts |

Events tracked: `page_view`, `view_industry` (with `industry`/`industry_slug`),
`view_solution`, `view_pricing`, `click_whatsapp`, `click_phone`,
`click_consultation`, `consultation_started`, `consultation_submitted`,
`lead_started`, `budget_selected`, `solution_selected`, `lead_submitted`
and `generate_lead` (with industry, budget, solutions, source, landing
page). **No names, emails, phone numbers or other personal data are ever
sent to browser analytics.** The only exception is the server-side Meta
Conversions API below, which receives them SHA-256 hashed (disclosed in the
privacy policy).

**Attribution:** first-touch UTM parameters, `gclid`/`fbclid`, landing page
and referrer are captured on arrival, persisted in `localStorage`, and
attached to the lead on submission — so a Google Ads visit to
`/industries/schools` that converts days later on `/contact` still records
`source=google / medium=cpc / landing_page=/industries/schools`.

Meta **Conversions API**: each Meta Pixel in `/admin/tracking` can have a
name (admin-only label) and a Conversions API access token. When a lead is
saved, `/api/leads` sends a server-side `Lead` event to every pixel with a
token (`src/lib/meta-capi.ts`, Graph API v26.0), after the response so the
visitor never waits. The browser Pixel and the server share one `event_id`,
so Meta counts the lead once. Email, phone and name are normalised and
SHA-256 hashed on the server; `_fbp`/`_fbc` cookies (or the stored
`fbclid`), IP and user agent are included for match quality. Tokens are
stored in a separate `site_settings` row (`tracking_secrets`) that the public
`/api/tracking` endpoint never reads, and the admin page only ever shows the
last 4 characters. An optional test event code routes events to Events
Manager → Test events while you verify the setup.

## WhatsApp & phone

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format, no `+`) and
`NEXT_PUBLIC_PHONE_NUMBER`. WhatsApp CTAs (floating button, section
buttons, contact page) and phone links appear only when configured.

## Deploying to Vercel

1. Push this repository to GitHub and import it in Vercel.
2. Add every variable from `.env.example` under Project → Settings →
   Environment Variables (at minimum the Supabase trio and
   `NEXT_PUBLIC_SITE_URL=https://crift.ng`).
3. Deploy. Point the `crift.ng` domain at the project.
4. After launch: submit `https://crift.ng/sitemap.xml` in Google Search
   Console.

## Brand assets

`public/brand/` contains the real Crift Solutions logo assets:

| File | Use |
| --- | --- |
| `logo-dark.png` | Full lockup, espresso wordmark — light backgrounds (navbar) |
| `logo-light.png` | Full lockup, cream wordmark — dark backgrounds (footer) |
| `logo-icon.png` | Mark only, original colours — light backgrounds |
| `logo-icon-light.png` | Mark only, cream C — dark backgrounds (admin header) |
| `favicon.png` | Mark on cream rounded square (also `src/app/icon.png`, the favicon) |

To update the logo later, replace these files keeping the same names —
`src/components/ui/Logo.tsx` renders them via next/image.

## Scripts

```bash
npm run dev     # local development
npm run lint    # ESLint
npm run build   # production build (also type-checks)
npm start       # serve the production build
```
