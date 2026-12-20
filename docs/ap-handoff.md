# Handoff: AP full exams (branch `act-bank`)

Read `AGENTS.md`, then `docs/ap-subject-brief.md`. Nothing here is published; the owner decides that.

## Goal (owner)
Every AP subject that has a written exam gets 500 free full exams with the real numbers of multiple-choice
and free-response questions, low repeats between neighbouring tests, and realism of 8.4–8.5 or higher
against the College Board course frameworks.

## How it works
- `src/lib/ap-forms.ts` builds test N of a subject from its bank; `apPlan(slug)` reads the counts from
  `src/lib/ap-content.ts`. Seeded templates never repeat their numbers within 3 tests; written items never
  within 4; stimulus sets stay whole; Biology/Chemistry/Econ take their long/short free-response mix.
- Banks: `src/lib/ap-banks/<slug>-mcq.ts` and `<slug>-frq.ts`, joined in `src/lib/ap-banks/index.ts`.
  `AP_READY_SUBJECTS` there lists the subjects shown on the AP page; add a subject only when both
  checks pass:
  `node node_modules/vitest/vitest.mjs run src/test/ap-forms.test.ts src/test/ap-variety.test.ts -t "AP <slug>"`
  and `node node_modules/typescript/bin/tsc --noEmit -p .`
- Free response is scored against guideline points by the student, or by AI for Pro (`gradeApFreeResponse`).

## Status (2026-12-20, evening)
Done and on the page (11): calculus-ab, precalculus, statistics, biology, us-history, macroeconomics,
environmental-science, chemistry, calculus-bc, physics-1, microeconomics.

Who is doing the rest:
- Claude 1 (main folder, branch act-bank): english-language reading sets + 3 essay types
  (english-language-mcq.ts, english-language-frq.ts), being written now. If Claude 1 stops, its
  uncommitted files stay in the main folder: run the checks and commit them.
- Claude 2 (folder ../preplira-claude2, branch ap-claude2): english-language-mcq-2.ts (writing-section
  sets: revision, rhetorical choices, at least 90 items in sets), then english-literature, then latin.
  Commit on ap-claude2 after each subject passes; whoever runs the main folder merges into act-bank.
- Codex CLI (folder ../preplira-codex, branch ap-codex-stem, leaves files uncommitted): physics-2,
  physics-c-mechanics, physics-c-electricity-and-magnetism, computer-science-a,
  computer-science-principles. Reports: C:/Users/moham/AppData/Local/Temp/claude/s/715276652285/scratchpad/codex/report-<slug>.md.
  Review, copy the two files per subject into act-bank, commit as Codex
  (git -c user.name=Codex -c user.email=noreply@openai.com commit).
- Codex web (owner runs it at chatgpt.com/codex, one task per subject, PRs into act-bank): world-history,
  european-history, us-government, comparative-government, human-geography, psychology,
  african-american-studies. Needs the GitHub connector with access to mohammedmosaab679-dot/preplira.

Adding a finished subject: put its slug in AP_READY_SUBJECTS (src/lib/ap-banks/index.ts) after both
checks pass, commit, push act-bank (only that branch).

## Review (2026-12-20, late)
On the page (17): the 11 above plus physics-2, computer-science-a, english-language, and (owner accepts 8.0
and above for now) both Physics C and computer-science-principles.
Also on the page (19 in all): english-literature (~8.2), latin (~8.3; key is longest in 34%).

Known gaps (only world-history is still held back, below 8.0):
- physics-c-mechanics (~8.2): template answers like "0.5555556 rad/s" need rounding; key is the longest
  choice in 40% of written items (aim near 25%).
- physics-c-electricity-and-magnetism (~8.0): templates are mostly one step; add multistep and symbolic ones.
- computer-science-principles (~8.0): adjacent-number distractors, "1 samples" wording, simulated project tasks.
- world-history (~7.5): many wrong choices are still absurd; use real attributed sources.

## Left (2026-12-20, 21:00) - waiting for the Codex limit to reset
- us-government written and listed (20 on the page), own rating about 8.0.
- african-american-studies written but NOT listed (own rating about 7.3: 251 multiple-choice, 17 short-answer/document-based, 5 project-validation items; many wrong choices were only lengthened, not made sharper; needs a rewrite pass like world-history and european-history).
- european-history written but NOT listed (own rating about 7.5: many weak wrong choices in the standalone questions; same fix needed as world-history).
- human-geography written and listed (23 on the page), own rating about 8.1.
- comparative-government written and listed (22 on the page), own rating about 8.2.
- psychology written and listed (21 on the page); 61 study-data and application items added, own rating about 8.3.
- Write: comparative-government,
  african-american-studies (8.0 minimum, aim 8.4).
- Improve world-history from about 7.5 to 8.0 or higher, then list it.
- Sample ratings of the 11 earlier subjects were all 8.0 or higher (precalculus and environmental-science 8.0).

## Before release
- Spot-check quoted primary sources in the US History files (writers quoted from memory).
- Rate each subject 1–10 against its CED; fix the two biggest gaps where below 8.4.
- Full test suite, tsc, build; then ask the owner whether to publish.
