> Current brand: **Preplira**. Logo renamed while preserving the original design. User confirmed the business is registered in Egypt. Stripe merchant onboarding is unavailable for Egypt; Paymob/Kashier are possible next providers but are NOT integrated. Read CONNECT-PREPLIRA.md. CONNECT-SUPABASE.ps1 securely prompts locally and preserves existing .env.local settings; SUPABASE-SETUP.sql bundles migrations for a fresh project. No Supabase project credentials have been entered yet. Rebrand verification:196 tests passed, TypeScript check passed, production build passed; homepage/header/logo checked in browser. The setup helper passed PowerShell syntax validation and the combined fresh-project SQL ran successfully in PGlite.

# Continue Preplira in Claude

Please continue the existing local project. Do not rebuild it from scratch.

Project folder:
C:\Users\moham\OneDrive\Documents\ChatGPT\The SAT Lab\The-SAT-English-Lab

User is a beginner. Explain setup in very simple steps. Read AGENTS.md and COMPETITIVE-SETUP.md. Do not print .env.local or credentials. Do not send messages, deploy, charge cards or submit permission forms without user authorization. No work was deployed.

## What is finished locally

- Student/teacher role selection and email-code login, protected teacher and student hubs. Teachers publish courses, upload files, assign/grade homework, post announcements and respond to Q&A. Students discover listed courses, join by code, submit homework and see announcements. Real accounts need Supabase setup.
- Teacher Social tab: save Instagram/other public profile URLs, private brand details, AI advice and creative post drafts, copy/download content. External posting/management needs provider OAuth; a URL alone doesn't grant account access.
- Free teacher AI assistant and social planner share3 requests/24hours. Student AI requires Pro. OpenAI integration is server-only. API credits/billing status needs user verification; don't expose the saved key. A key was exposed earlier in chat and should be rotated.
- English and Math hubs, question bank/imports, sidebar, dark mode and December preparation guidance.
- Exam library:150 Math,150 English,300 full-length non-adaptive numbered practice combinations free;100 numbered Pro adaptive starting papers. Tests are stable seeded combinations from a shared original bank. Questions repeat across different tests. Do not call these700 independently authored exams.
- Free Module2 stays fixed regardless of answers. Pro Module2 responds to Module1 performance. Full tests98 questions; English54;Math44. Each full test has no repeated questions. English modules include vocabulary, comprehension/main idea, conventions, transitions and notes in that order.16 original hypothetical notes tasks added. Math includes working Desmos and formula reference. Dark-mode exam contrast fixed.
- FlashSAT/provider directory and exam-source promo links removed. Tests run inside the Lab. Official registration/informational citations and Desmos remain where relevant.
- /competitive: solo or two-student shared full-length exam; Question Rain600seconds solo/friend; private server-owned papers, common timers, ready/host-start lobby, invite codes, server grading, refresh, results and own submitted review after both finish. Full competition is a fixed non-adaptive free sitting. Ten competitive entries/rolling24hours.
- /ranks: actual top100 students by lifetime earned credits. Wallet displayed separately. Ranks: 0–99 Unranked, 100–199 Bronze, 200–399 Silver, 400–699 Gold, 700–999 Platinum, 1000–1299 Diamond, 1300–1599 Elite, 1600–1999 Champion, 2000+ Master. Titles aren't SAT scores.
- /rewards: actual six original digital rewards costing1000/1200/1500/2000/2500/3000 credits, permanent account unlocks and actual gold avatar frame. Server redemption deducts once; private content only readable after ownership. No fake leaderboard/demo credit awards.
- Shared500-credit/rolling24hours award cap. Full10/correct max300 +40friend win/tie20 each. Rain5/correct max150 +20win/tie10 each. Solo/zero-correct runs get no win bonus. Settlement and claims idempotent; offline peer settled when expired room is read. Spending doesn't lower lifetime rank.
- At5000 lifetime credits, ongoing20%Pro discount. Trusted Stripe checkout eligibility check and apply-credit-discount edge endpoint implemented. Coupon must be valid20%,durationforever, eligible for Pro. Missing discount config blocks eligible checkout instead of charging full price. Existing subscriptions retain other discounts. Not configured or tested against live Stripe.
- SocialPlanner stale saved-plan load no longer overwrites a newly generated plan.

## Past papers: important limitation

User requested August2025/November2025/December2025/June2026/October2026/November2026 papers. Searches found third-party advertising/recalled-paper collections, but no verified redistribution rights. No official past-paper files were downloaded/copied or added. Dated archive labels unavailable honestly. Pro personal PDF shelf accepts permitted user PDFs in browser IndexedDB (20files/20MB each), with viewer/removal/download; no sync, public posting, grading or AI upload.

College Board says digital SAT QAS/SAS aren't available, and SAT materials are NOT available for commercial licensing or test-prep reproduction:
https://satsuite.collegeboard.org/scores/sending-sat-scores/additional/score-verification
https://privacy.collegeboard.org/copyright-trademark/request-instructions
Permission request processing4–6weeks; this isn't a promise of approval. We corrected earlier advice suggesting the permission form was a reliable commercial route. Original authored or separately licensed publisher/teacher exams are the viable content path. Don't mislabel originals as dated official exams.

## Verification

All196 tests across28 files passed after final source changes. The final TypeScript typecheck and production build also passed. Logs are .preview/final-tests.log and .preview/final-build.log. Database tests execute actual migrations0000–0012 in PGlite, exercising roles/private papers/timers/replay/caps/settlement/ties/offline expiry/rewards/lifetime/frame/leaderboard. Engine tests cover all300 full and150 subject choices, uniqueness, every English category, ordering and100 adaptive variants. Server-state tests cover private membership and answer-key withholding. UI tests check catalogue pagination/filtering/completion and hubs.

Browser verified guest free Math start, Desmos loaded, formula reference, readable dark exam, arena guest state and Math150 catalogue selection. Live multiplayer/accounts/credits/emails/teacher uploads/Stripe payments require configuration and weren't tested live. Personal PDF shelf UI is implemented but persistence wasn't browser-tested under a real Pro account.

Screenshots in parent folder:
exam-library-preview.jpg
competitive-practice-preview.jpg

## Next useful work

1. Help user configure Supabase project/auth/email settings and local/production env securely; apply migrations0000–0012 in journal order. New0011competitive and0012rewards are registered. Never use service key in browser VITE variables.
2. Test real teacher,student,second student and Pro student. Verify course/file isolation, email OTP, shared two-device timed sessions, credits/rewards, offline settlement and reload.
3. Configure Stripe test mode, supportedUSD7.99/month price, webhook/portal and STRIPE_CREDITS_COUPON_ID. Deploy create-checkout/apply-credit-discount alongside existing billing endpoints; verify actual new and existing subscriptions before live launch.
4. Configure production Desmos domain key:VITE_DESMOS_API_KEY. Fallback currently shows Desmos trial notice.
5. Expand the original question bank with editorial review if user expects many genuinely independent tests. Current catalogue counts refer to combinations sharing one bank. Obtain original/license-approved content before importing shared papers. Do not scrape copyrighted banks.
6. Run production QA and deploy only when user selects/configures hosting. Existing site is TanStack Start/Nitro with server functions; static-only hosting won't support authenticated server features.

## Runtime

PowerShell. Node isn't on defaultPATH. Use:
$nodePath=Join-Path $env:LOCALAPPDATA 'SAT-Lab-Preview/node-v22.16.0-win-x64'
$env:Path="$nodePath;$env:Path"
& "$nodePath/node.exe" "$nodePath/node_modules/npm/bin/npm-cli.js" run typecheck
& "$nodePath/node.exe" "$nodePath/node_modules/npm/bin/npm-cli.js" test
& "$nodePath/node.exe" "$nodePath/node_modules/npm/bin/npm-cli.js" run build

node_modules already installed. Existing Vite previews on5173/5174/5175; reuse5173 where available. Ignored .preview folder contains temporary fixtures/logs and isn't production. Avoid starting more duplicate servers. Keep published Lovable history intact per AGENTS.md.

Latest Supabase onboarding: user created project qxhlylmtboeqiadtyryy. Windows PowerShell blocks .ps1 execution. Do not change execution policy. CONNECT-SUPABASE.mjs provides hidden local key prompts using the already installed Node runtime; project URL is prefilled. Syntax and fake-data preservation checks passed. User still needs to enter keys; no actual credentials were read during this change.

Supabase connection verified after local web-form setup: owner keys saved in ignored .env.local, correct project qxhlylmtboeqiadtyryy, publishable and server key accepted by live Supabase, browser env matched. Live profiles/account_roles/classrooms/competition_rooms/credit_rewards tables already existed; do NOT rerun fresh-project SUPABASE-SETUP.sql. Email enabled and signups allowed. Preview auth returned200 and Student/Teacher email-code UI loaded. No login email or test signup was submitted; inbox delivery, OTP templates and SMTP still need a real user test. Temporary web setup closed automatically after save. Windows security settings were not changed.

Google login: code now uses Supabase OAuth directly instead of the old Lovable broker. Student/Teacher selection and return destination preserved; basic identity scopes only.10 focused auth tests, typecheck and build passed. The live Google provider is OFF; owner needs Google OAuth Web client and provider settings. User explicitly refuses payment/free-trial billing; use the free project creation page and GOOGLE-LOGIN-SETUP.md. Do not claim Google login is live until configured and tested.

Google provider is now enabled in live Supabase. Authorization endpoint returned302 to accounts.google.com and used the expected Supabase /auth/v1/callback. Owner created Google project preplira and OAuth Web client. Remaining blocker found by reading dashboard URL Configuration: Site URL still http://localhost:3000, Redirect URLs empty. Change Site URL to local Preplira /auth and add local /auth return allowlist before testing Google login. No Google login completed yet. Do not log or expose client secret.

Owner reports saving Supabase Site URL http://127.0.0.1:5173/auth and redirect allowlist http://127.0.0.1:5173/auth**. Google sign-in test initially hit an unreachable local page because nothing was listening on5173. Restarted Vite explicitly on127.0.0.1:5173 (retained exec session20634); /auth now returnsHTTP200 with Preplira content. A separate older Vite listener still exists on5174; do not change the configured Google/login URLs to that port. User still needs to complete a real Google sign-in and confirm the return to Preplira.

CORRECTION: Earlier database readiness checks used HEAD requests, which returned null counts with no parsed error and falsely looked ready. Actual SELECT limit0 returnedPGRST205; claim_account_type RPC returnedPGRST202. Supabase SQL Editor confirmed0 public tables. Google login succeeded but application setup was never applied. Added migration0013_existing_account_profiles and journal entry, rebuilt SUPABASE-SETUP.sql (0000–0013 in a transaction). Backfills missing profiles/roles for existing Google auth users without changing existing roles/profiles. Actual bundled SQL tested with preexisting auth accounts;7 focused database tests passed. Complete query is loaded and verified via editor SelectAll/Copy equality in Supabase SQL Editor tab23, marked handoff. NOT executed yet: user must click Run to approve the access-rule changes. Browser safety policy requires approval before changing security-sensitive access. After user runs, handle any actual SQL confirmation, inspect real SELECT results/RPC (not HEAD) and refresh Preplira auth to finish the existing session. Do not rerun full setup after it succeeds.

RESOLVED: Owner ran the prepared SQL and reported Success. Actual REST SELECT limit0 now succeeds for profiles/account_roles/classrooms/competition_rooms/credit_rewards/pro_subscriptions. claim_account_type exists and correctly rejects a service call without an authenticated user. Existing Google account now has a student role and profile. Reloaded the existing Preplira /auth callback in browser tab22; it automatically completed role verification and redirected to /dashboard. Google sign-in is now verified end-to-end for this student account. Do NOT rerun full SUPABASE-SETUP.sql on this initialized project. Teacher Google sign-in and production hosting/email/payment tests are separate remaining checks.


## 2026-11-16 public preview preparation
Supabase migration 0014 was applied successfully to project qxhlylmtboeqiadtyryy through the SQL editor. It changes business award functions only, preserving access grants. Credit rules: 1/correct; full75, subject40, Rain20; friend bonuses full5/Rain2; legacy duels up to5, tied2; zero-correct no bonus. Shared rolling24h cap100. Existing wallets and tier thresholds unchanged. Master2000; 5000 lifetime20%Pro milestone remains. All206 original tests passed; added legacy daily-cap test passes (207 total expected). Type check passed.
Sites project appgprj_6afb65d551a48191952d128acb8cb937 exists with public access. Never recreate. Public hosting URL must be verified from successful deployment before announcing. Paymob account approval/credentials are pending; Pro checkout intentionally closed. Hosted OpenAI secret has not been configured. Public Google redirect still needs configuration and a live test. Local Google login already verified. Build uses npm (obsolete bun.lock backed up in parent folder). .env.local ignored and source scan found no secret values in307 source files.
