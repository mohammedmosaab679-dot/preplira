> **Preplira production package** — See [LAUNCH-GUIDE.md](LAUNCH-GUIDE.md) for the latest features, domain setup, Stripe, migrations and launch checklist.

> **Private Cloudflare preview:** https://preview.thesatenglishlab.com — See [PRIVATE-PREVIEW.md](PRIVATE-PREVIEW.md) for access and deployment details.

# Preplira

Preplira is a Digital SAT study site with a 98-question four-module mock exam, a shorter adaptive simulation, fourteen in-depth Reading & Writing lessons, Math practice with Desmos, mistake review, and optional account-backed classroom and study tools.

The latest update adds a student sidebar, context vocabulary, weekly trap reports, time-bank and confidence practice, portable progress, eight official exam-practice bundles, test-day rehearsal, school-result analysis, and a reviewed tutor-network implementation. See [TEACHER-PARTNERSHIPS.md](TEACHER-PARTNERSHIPS.md) for features and shared-account activation requirements.

## Development

See [HUBS-SETUP.md](HUBS-SETUP.md) for the Teachers Hub, social planner, Student Hub, subject hubs, dark mode, membership access, and required migrations `0008`–`0010`.

Requirements: Node.js 22+ and npm.

```sh
npm install
cp .env.example .env.local
# fill in the public Supabase values plus the server-only keys in .env.local
npm run dev
```

The project is also connected to Lovable. Avoid force-pushing or rewriting published Git history because Lovable syncs from the connected branch.

`SUPABASE_SERVICE_ROLE_KEY` is required by the trusted server functions that verify practice credits, create/complete friend challenges, and enforce AI quotas. Keep it server-only: **never** prefix it with `VITE_` and never commit `.env.local`. `OPENAI_API_KEY` is likewise server-only and is needed for the AI coach features. The server calls OpenAI's Responses API directly; `OPENAI_MODEL` optionally overrides the default `gpt-6-astra` model. Store these variables in the hosting service's server secrets for deployment. Restart the development server after editing `.env.local`. Real AI features also require working Supabase authentication and the quota migration below.

## Database migration

Apply migrations `0000` through `0010` in order. `0004_hardening_progress_and_ai.sql` is required for:

- account-backed study results
- AI request quotas
- protected, server-verified practice credit balances / reward unlocks
- safer challenge completion
- editable country / local leaderboard support

`0005` adds private classrooms, `0006` adds the Pro library, and `0007_tutor_network.sql` adds reviewed tutor profiles, private introduction requests, and classroom realtime publication.

Apply the migration through your Lovable/Supabase database workflow before deploying the updated frontend. If `LOVABLE_DB_MIGRATION_URL` is available locally, you can run:

```sh
npm run db:migrate
```

## Verification

```sh
npm run test
npm run lint
npm run build
```

For official full-length adaptive SAT practice, the site links students to College Board Bluebook. The built-in adaptive experience is deliberately labeled as a shorter practice simulation and does not claim to calculate an official 200–800 scaled score.

## Current exams and competition

The library includes 300 full-length, 150 English and 150 Math non-adaptive practice combinations (free), plus 100 Pro adaptive starting papers, using a shared original bank. `/competitive` adds shared full-length practice and ten-minute Question Rain, solo or with a friend. Real lifetime-credit rankings, redeemable original resources and the earned20% Pro discount use migrations0011–0012. Read [COMPETITIVE-SETUP.md](COMPETITIVE-SETUP.md) for deployment requirements and verification limits. No licensed dated past papers have been added.
