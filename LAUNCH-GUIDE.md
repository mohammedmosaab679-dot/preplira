# Preplira — Deployment and ownership guide

Official brand: **Preplira** — `https://thesatenglishlab.com`.

## Delivered in this package

- Brand artwork supplied by the owner, matching favicon, social preview, navigation, account pages and site identity.
- `/mock-exam`: 98-question four-module timed practice exam: R&W 27+27, 10-min break, Math 22+22, with modules lasting 32/32/35/35 min; original 96 R&W and 96 math items in the reusable question pool; different adaptive Module 2 mixes; local browser resume/autosave; review navigation, flagging, answer crossing-out, passage highlights, scratchpad, custom graphing/scientific calculator, math formula reference, accuracy + explanations after testing. The exam is unofficial and does NOT generate a College Board calibrated score.
- `/dashboard`: progress chart, diagnostic/practice history, skill breakdown, credits, streak, student homework queue and learning links.
- `/teacher`: live Supabase classroom creation, code joining, assignment posting, due dates, homework submissions, revisions, manual grading and feedback, private class materials and student roster (requires migrations and signed-in users).
- `/pro`: Standard at $0; Pro at $7.99 USD/month through Stripe Checkout and billing portal, private premium library, database-controlled subscriptions; six original premium pieces included. Stripe integration code is ready but **cannot process live money until you connect YOUR Stripe account and deploy the Edge Functions**.
- `/ranks`: existing friend challenges, 40 competitive tests, ranks and rewards, with a dedicated competition page. Targeted practice and existing learning modules are retained.
- PostgreSQL RLS policies for each classroom action, private storage bucket, and premium library access.

## Local run

1. Install Node.js LTS (compatible with the dependencies in `package.json`).
2. In the extracted project root (the folder with `package.json`):

   ```bash
   npm install
   cp .env.example .env.local    # Windows: copy .env.example .env.local
   npm run dev
   ```

3. Add public Supabase URL and publishable key to `.env.local`. **Never put service-role or Stripe secrets in any `VITE_` variable.**
4. Open the URL reported by Vite, typically `http://localhost:8080`.
5. `npm run test`, then `npm run build`. This container had no installed dependencies and could not finish `npm install`; build and Vitest execution must be verified on a machine with npm registry access before publishing. TypeScript/TSX files were syntax-checked and the question pools/98-question module generator were run through offline integrity checks.

## Database

Run the SQL files in `drizzle/migrations/` **in order** from `0000` to `0006` against your Supabase project. These are SQL migrations, not a web API call. Back up any existing data first.

- `0004_hardening_progress_and_ai.sql` is a prerequisite for existing challenge/reward security and progress.
- `0005_classrooms_and_pro.sql` creates classroom data, private Storage bucket and RLS, teacher grade procedure, Pro status table.
- `0006_pro_library.sql` provides server-protected Pro content and entitlements.

Test with **two different accounts**: teacher creates class → copies code → student joins → teacher publishes homework and uploads PDF → student submits → teacher grades → student sees grade. Confirm an unrelated third user cannot read another class's data or download files.

## Stripe setup ($7.99 USD/month recurring)

1. In your own Stripe account create a product "Preplira Pro" with an active **recurring USD $7.99/month** price (799 cents, billed every one month). Copy the `price_...` identifier. If Stripe is already configured with a different price, create a new $7.99 monthly price and update `STRIPE_PRO_PRICE_ID` before redeploying `create-checkout`. Checkout rejects other amounts or billing intervals.
2. Install and log in to Supabase CLI, link the intended project.
3. Configure Supabase Edge Function secrets (server-only):

   - `STRIPE_SECRET_KEY` (Stripe live secret or test secret for test mode)
   - `STRIPE_PRO_PRICE_ID` (actual $7.99/month recurring price)
   - `STRIPE_WEBHOOK_SECRET` (Stripe signing secret for this particular endpoint)
   - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (Supabase-hosted projects generally inject standard Supabase variables; verify them)
   - `PUBLIC_SITE_URL=https://thesatenglishlab.com`

4. Deploy:

   ```bash
   supabase functions deploy create-checkout
   supabase functions deploy create-billing-portal
   supabase functions deploy stripe-webhook --no-verify-jwt
   ```

5. In Stripe Developers > Webhooks, point the endpoint to `https://YOUR_SUPABASE_PROJECT.supabase.co/functions/v1/stripe-webhook` and subscribe to `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`.
6. Test the *entire* loop with Stripe test-mode cards: checkout → webhook → account gains Pro → library content visible → cancel → expiry → content locked. Turn on live Stripe only after this works. Configure Stripe billing portal in Stripe Dashboard.

If a function is not deployed, the Pro page displays a setup error rather than pretending payment succeeded.

## Cloudflare and the domain

The domain being in Cloudflare DNS **does not itself deploy the app**. This repository is a TanStack Start server-rendered application, not just HTML. Use a hosting platform supporting TanStack Start / Cloudflare Workers runtime, not static-only Cloudflare Pages output.

1. After a successful `npm run build`, check Nitro's generated Cloudflare output under `.output/`. Configure Cloudflare Workers/Wrangler's main entry, assets directory and compatibility flags to match the actual build. The project uses `@lovable.dev/vite-tanstack-config`, which may control those paths. Don't deploy guessed artifact paths.
2. Set public Supabase `VITE_` values **at build time**, plus any required server secrets only in secure Worker bindings. On Cloudflare enable `nodejs_compat` if the selected Nitro target requires it.
3. Publish a Worker. Under Workers & Pages > your Worker > Settings / Domains, add the custom domain `thesatenglishlab.com`. Set up `www.thesatenglishlab.com` as an alias/redirect to the preferred root domain. Cloudflare should issue an HTTPS certificate.
4. Supabase Authentication > URL Configuration: Site URL `https://thesatenglishlab.com`; allow redirect `https://thesatenglishlab.com/auth` and, if needed, the `www` version. Set allowed local dev callback URLs separately. Set Google OAuth callback URLs for Supabase if Google login is enabled.
5. Verify from a separate device: homepage, auth, dashboard, teacher upload/submission/grade, friend challenge, Pro checkout, webhook, expiry logic and HTTPS redirects.

## Licensing and accuracy

- This platform is independently developed; it is **not** College Board Bluebook and is not endorsed by College Board or Desmos.
- The local graphing calculator is independently implemented. It is not Desmos and doesn't imply a vendor licensing agreement. Official Desmos functionality would require approved integration and licensing.
- Practice questions are original or from the existing project; they are not copied from live or unreleased SAT tests.
- Official past-paper resources are linked externally. Premium content contains original study explanations and focus advice, not copyrighted College Board questions. Get written rights before hosting/selling third-party test content.
- Premium "exam-focus" pages cannot know actual upcoming SAT questions. Never advertise verified predictions, leaks or guaranteed scores.
- A full 98-question simulation is **not** the same as a scientifically calibrated adaptive score from College Board; accuracy is always labeled unofficial.

## Production launch checklist

- [ ] SQL migrations 0000–0006 executed without errors in the actual database
- [ ] Public Supabase env values configured, service-role key kept private
- [ ] Build and tests succeed locally and in CI
- [ ] Two-account teacher/student permissions tested, file storage private
- [ ] Third uninvited account blocked from classroom, uploads and premium library
- [ ] Stripe test-mode cycle works from signup through webhook and cancellation
- [ ] Stripe live mode verified with appropriate payment compliance
- [ ] Bluebook and calculator non-affiliation notices visible
- [ ] Accessibility and browser/mobile review completed on real devices
- [ ] Worker deployed to Cloudflare and HTTPS on both root and www handled
- [ ] No `.env.local` files, keys or billing secrets in public repository or ZIP
