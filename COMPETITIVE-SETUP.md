# Competition, exams, rewards and billing setup

## Current exam library

- 300 full-length non-adaptive practice combinations, free.
- 150 English combinations and 150 Math combinations, free.
- 100 numbered full-length adaptive starting papers, Pro. The simulator also supports Pro adaptive subject sittings.
- Each numbered paper uses a fixed seed. Questions come from a shared original bank, so questions repeat across different tests. No claim of 700 independently authored exams is made.
- Full papers have 98 distinct questions, with English modules of 27 questions and Math modules of 22. The full schedule is 134 working minutes plus a 10-minute break.
- English modules include vocabulary, comprehension, conventions, transitions and notes, in that order. Sixteen original hypothetical notes tasks were added.
- Free Module 2 is fixed independently of answers. Pro Module 2 uses Module 1 performance. Neither reports an official scaled SAT score.
- Math includes embedded Desmos and a formula reference. Before production, configure a domain-appropriate Desmos API key in VITE_DESMOS_API_KEY; the preview's fallback key shows a trial notice.
- Provider directories and FlashSAT promotional links were removed. The library starts tests inside Preplira.

## Past papers

No licensed past-paper files were supplied or verified for August/November/December2025 or June/October/November2026. These dates appear as unavailable; they never open an unrelated original test under an official label.

College Board's published policy says digital SAT QAS/SAS is unavailable, and official SAT materials are not available for commercial licensing/test-prep reproduction. Search results advertising dated files do not establish redistribution permission. See:

- https://satsuite.collegeboard.org/scores/sending-sat-scores/additional/score-verification
- https://privacy.collegeboard.org/copyright-trademark/request-instructions

Pro's personal PDF shelf accepts permitted PDFs (20 files, 20MB/file) into IndexedDB and reads them in the browser. It does not publish, sync, extract, grade or send these files to AI. The account's Pro gate controls the shelf UI; it does not protect local files from the device owner. There is no shared official-paper collection. For a published collection, obtain original author/publisher permission and a licensed delivery workflow first.

## Supabase

Apply migrations in journal order through0012. New migrations:

-0011_competitive_practice.sql: lifetime credits; private rooms, papers, players; service-only room/timing/answer/settlement functions.
-0012_credit_rewards.sql: metadata-only reward catalogue, private owned redemptions/content, frame equipment, lifetime leaderboard and capped legacy bonuses.

Set SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY and SUPABASE_SERVICE_ROLE_KEY on the trusted application server. Supabase Edge Functions use the platform-provided SUPABASE_ANON_KEY. Configure the corresponding VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY browser settings as described in .env.example. Never expose the service role key in VITE variables.

Competition RPCs cannot be called by the browser. Authenticated application server functions identify the user, grade answers and invoke service-only RPCs. Client-supplied scores/correctness are not accepted. Papers/answer keys stay on the server until both players finish. Scores in full-length rooms stay hidden until the room finishes. Joining requires a room code, student account and a waiting room. A room holds two students, or one solo student. Both friends must be ready; only the host starts the shared countdown. Signed-in students can enter up to10 sessions per rolling24 hours. A new room code expires after24 hours.

Rain lasts600 seconds. Full length uses shared timed modules and a shared break. Leaving does not stop the clock. Refreshing an expired session settles both students, including an offline friend. Finishing early locks that player's answers; keys stay hidden until the room settles.

## Credit economy

All credit awards share a 100-credit rolling 24-hour cap. Each correct answer earns 1 credit. Full exams cap at 75, subject exams at 40, and Question Rain at 20. Full competition wins add 5; Rain wins add 2. Ties split the integer bonus. Legacy six-question friend duels award up to 5 to the winner or 2 each for ties. Zero-correct games have no win bonus. Repeated claims do not pay twice. Ranks use lifetime earned credits.

Wallet credits can be spent. Lifetime earned credits never decrease on redemption. Existing wallets are backfilled as the initial lifetime total; previously spent historical credits cannot be reconstructed.

Ranks: 0–99 Unranked; 100–199 Bronze; 200–399 Silver; 400–699 Gold; 700–999 Platinum; 1000–1299 Diamond; 1300–1599 Elite; 1600–1999 Champion; 2000+ Master. Rank titles aren't SAT scores. Leaderboard shows actual top100 student accounts, with lifetime credits, wallet and equipped frame; no fabricated players.

Rewards: Grammar Rescue Kit1000; Math Field Guide1200;7-Day Sprint1500;Exam-Day Toolkit2000;Champion Profile Frame2500;30-Day Score Builder3000. Packs contain actual original Markdown resources. Frame is equipped on the leaderboard. Redemption deducts once and permanently unlocks the item on that account. Contents stay server-protected until redeemed.

## Earned20% Pro discount

At5000 lifetime credits, the ongoing20% discount is unlocked without spending credits. Configure an active Stripe coupon with percent_off20, durationforever, no amount_off, and product restriction including the supported Pro product (if restricted). Store its ID as STRIPE_CREDITS_COUPON_ID in Supabase Edge secrets. The existing supported base price remains USD7.99/month.

Deploy create-checkout and apply-credit-discount alongside the existing Stripe webhook and portal. Both use trusted profile lifetime credits. Checkout blocks an eligible purchase if its discount configuration is missing/invalid rather than charging full price. Existing active subscribers can use Apply earned discount; ownership and Pro price are checked and existing discounts are retained. This is billing code, not a configured live promotion. Test checkout, webhook and existing subscriber discount in Stripe test mode before launch.

## Validation limits

Database security tests run actual migrations0000–0012 in PGlite with Supabase-like auth roles and storage schemas. Tests cover private grading/papers, role protections, shared readiness/timers, replay/module/break/expiry restrictions, settlement/idempotency/daily cap, ties/offline settlement, wallet vs lifetime, redemption/content/frame and leaderboard ordering. Engine tests cover all300 full and150-per-subject options, English ordering/category coverage,100 adaptive options, fixed free routing and coupon checks. Server-state tests cover membership and deferred key disclosure.

Local browser checked free Math start as guest, formula sheet, embedded Desmos, dark-mode readability, arena guest state and Math catalogue switching. Live two-account multiplayer, email, uploads, payment and discount application require configured Supabase/Stripe and were not exercised against live services. Nothing was deployed.
