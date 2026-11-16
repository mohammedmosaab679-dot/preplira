# SAT English Lab — repair summary

This package is a full repair pass over the uploaded project. It preserves the existing visual identity while fixing the broken flows and misleading behavior found in the audit.

## Product and learning flow

- Replaced dead homepage practice cards with real targeted practice routes.
- Added nine real lesson pages with checklists and direct practice handoffs.
- Added a dedicated video library and reduced homepage embeds to four featured videos.
- Added a mobile navigation menu instead of hiding navigation on small screens.
- Relabeled the built-in timed test as a shorter adaptive simulation rather than a full-length SAT.
- Removed fake 200–800 score projections; the site now reports practice accuracy.
- Uses official-style R&W pacing (~71 seconds/question) while clearly directing students to Bluebook for official full-length tests.
- Reworked competition levels so Core, Mixed, Hard, and Expert use different source mixes.
- Corrected multiple ambiguous or inaccurate question-bank items and malformed punctuation blanks.

## Accounts and progress

- Login/sign-up now preserves `returnTo`, so challenge links and gated tools resume where the user started.
- Sign-up includes country for the local leaderboard; existing users can set it from the leaderboard itself.
- Diagnostic/test/practice results sync to `study_results` for signed-in users, with local fallback for guests.

## Security and abuse prevention

- Browser clients can no longer directly update profile credit balances.
- Practice credits are recalculated by trusted server code from server-known question keys and submitted answers.
- Practice awards use an atomic rolling 24-hour cap and serialized DB checks.
- Friend challenge creation/completion is handled by trusted server functions; client-supplied scores are ignored and recalculated.
- Challenge time is display-only and no longer decides ties.
- AI usage is rate-limited with an atomic server-side quota (8/hour, 30/24 hours).
- AI-generated drills do not award public leaderboard credits because their answer keys are not part of the server-verified static bank.
- `.env` files are ignored; `.env.example` documents required public and server-only variables.

## Official SAT resources

- Replaced speculative date-specific “hot topic” predictions with official resources.
- Corrected the March 2027 SAT date to March 6, 2027.
- Added Bluebook, College Board linear practice, Student Question Bank, and Khan Academy links.

## Database deployment requirement

Apply `drizzle/migrations/0004_hardening_progress_and_ai.sql` before deploying this frontend. The trusted server functions also require `SUPABASE_SERVICE_ROLE_KEY` on the server. Never expose that key through a `VITE_` variable.

## Verification

Static TypeScript/TSX syntax checks and question-bank integrity checks were run on this repaired package. The environment used for this repair could not complete `npm install`, so a real `npm run build`, `npm run test`, and `npm run lint` could not be executed here. Run all three after installing dependencies in your normal development environment.
