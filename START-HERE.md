# The SAT English Lab

## Open the project

Open this folder (the one containing `package.json`) in VS Code. In its terminal, run:

```bash
npm install
npm run dev
```

Open the local address Vite prints. You can use the homepage, original question practice, lessons, guest dashboard, exam simulator, Math Lab, and assignment drafts before configuring an account provider.

## Check a release

```bash
npm run typecheck
npm run test
npm run build
```

All three passed for this release. The test suite contains 95 passing tests. It verifies full/section exam structure, second-module routing, resume validation, replay storage, study history/migration, quiz behavior, page routing, question-bank integrity, and the Desmos script loader. Learning checks cover guided solutions, wrong-answer explanations, retries, correct-check completion, restored progress, category filters, and removal of videos. Exam interaction checks cover tools, confirmation, saved question position, deadline expiry, module locking, the scheduled break, and completion.

`npm run preview` now invokes Nitro’s preview command for the generated Cloudflare build, rather than TanStack’s incompatible default preview entry. Cloudflare preview uses Wrangler. Production preview could not be completed in this executor because the runtime disallows network-interface enumeration. `npm run dev` and HTTP page rendering were verified here.

## Your connected services

Copy `.env.example` to `.env.local`, then configure your own Supabase environment. Apply the SQL migrations in the order described in `LAUNCH-GUIDE.md`. Supabase enables account sync, private classrooms/materials, published assignments, grading, friend-challenge links and shared ranks.

The supplied Desmos browser API key is configured in `src/lib/desmos.ts`. Override it with `VITE_DESMOS_API_KEY` when necessary. The embed loads the official API, handles errors and retries, saves calculator state for a practice sitting, and uses SAT-oriented calculator restrictions. Your Desmos account controls domain approval and API access.

Stripe checkout, the billing portal and Pro entitlement enforcement are retained from the existing project. Pro is $7.99 USD per month. These need configured Edge Functions, Stripe secrets and webhook routing before accepting subscriptions. This release did not execute a live payment or authenticated classroom session.

## Where everything lives

The main navigation has five sections: Dashboard, Learn, Practice, Exams and Classroom. There is no long Explore menu.

- **Practice → Daily training** chooses a session from your answers. **Question bank** lets you search, bookmark and build a custom set.
- **Dashboard → Revision** brings missed questions and correct guesses together; try a recall, save your rule and schedule the next review. **Study plan** keeps your week and time budget here too.
- **Learn** groups lessons, Rule Lab, Math & Desmos and a resource shelf for test-day strategies and official SAT tools.
- **Exams** keeps full SAT/section sittings, saved exams, replays and shorter checks together.
- **Classroom** combines student and teacher tools. Older Teacher Studio and Mistake Lab links lead to their consolidated section.

Desmos opens beside Math questions on desktop. Collapse it to expand your question; on a small screen, Show Desmos opens a panel below the question. Working stays available across questions within the same session.

Training, custom drill and single-question attempts save locally and sync study results when a configured account is signed in. Bookmarks, review intervals, notes and manual plan checks stay on the current browser. Dashboard reports actual sessions and supports CSV export.

## Other project flows

1. Try the example question on Home.
2. Open Learn → Subject–verb agreement; follow the worked solutions, solve both independent checks, and mark the lesson complete.
3. Open Practice → Standard English and complete a 5-question learning drill.
4. Open Dashboard to see the saved session and observed skill accuracy.
5. Open Dashboard → Revision to recall missed and uncertain questions and schedule their next review.
6. Open Exam Center. Choose the full SAT, R&W-only or Math-only sitting. Starting a sitting enters the dedicated exam workspace. Use the centered timer, split passage/question view, highlights, line reader, notes, mark-for-review, choice elimination, question menu, Desmos, and reference sheet. Review the module before confirming submission. Save & exit resumes at the same question; the current module deadline continues while you are away.
7. Open Classroom to build, preview and save an assignment draft. When logged in as the selected class’s teacher, load the draft into Publish homework and publish it to that class.

Guest history, lesson completion, goals, assignment drafts, graph state and exam replay are stored on the current browser. Account study results additionally sync through Supabase. Guest data is not a shared leaderboard score.
