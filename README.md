# JAMII ONE

JAMII ONE is a Vite + React + TypeScript family and community app prototype. Supabase
email authentication and an initial row-level-secured schema are being prepared, but
the social features are not yet connected to the database. Do not treat it as a
production social network yet.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`.

## Connect Supabase

1. In Supabase, open **SQL Editor**, paste and run
   `supabase/migrations/20261216040000_initial_social_schema.sql`.
2. In **Authentication → Providers**, enable email/password and email confirmation.
   Set the site's URL and allowed redirect URLs to the deployed HTTPS origin.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using `.env.example` as a
   guide. The publishable/anon key is intended for browser use; never use the
   `service_role` key in this app or commit it.
4. Configure Supabase Auth's built-in email rate limits, CAPTCHA/bot protection,
   strong-password checks, and SMTP before accepting public sign-ups.

The database migration creates profile, follow, post, comment, and like tables with
row-level security. It also creates profiles on auth sign-up and rejects accounts
claiming to be under 18. A date-of-birth field is self-declared, not verified; this
is not an age-assurance or parental-consent system. Do not onboard minors until a
qualified consent/age-verification flow and child-safety review are complete.

## Deploy on Vercel

1. Import `husseinibrahimissck-cmyk/Jami-one` from the Vercel dashboard.
2. Keep the project root at `.` and the framework preset as **Vite**.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Vercel environment
   variables for the Production (and Preview, if desired) environments.
5. Add the final Vercel HTTPS domain to Supabase Auth's site URL and redirect URL
   allowlist, then deploy. Vercel will redeploy when changes are pushed to `main`.

## Launch status

The authentication interface uses Supabase email/password auth when configured.
The current app intentionally hides demo content after sign-in: the live social
feed and interactions have not yet been connected to these database tables. Do not
describe the product as a fully functional social network until those features,
moderation, account deletion, operational monitoring, and security testing are
implemented. An SVG/PWA icon is included; Google Play publication additionally
requires an Android package/signing setup, a Play Console developer account,
privacy/data-safety declarations, and store review.
