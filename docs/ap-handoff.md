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

## Status (2026-12-20)
Done and on the page: calculus-ab, precalculus, statistics, biology, us-history, macroeconomics.

Who is doing the rest:
- Claude (Sonnet writers, local): calculus-bc (needs free response), environmental-science (needs free
  response), then chemistry (1 failing check), physics-1 (1), microeconomics (3), then english-language,
  english-literature, latin.
- Codex CLI (local worktree `../preplira-codex`, branch `ap-codex-stem`, uncommitted output): physics-2,
  physics-c-mechanics, physics-c-electricity-and-magnetism, computer-science-a, computer-science-principles.
  Reports go to the session scratchpad `codex/report-<slug>.md`. Review, copy the two files per subject
  into `act-bank`, commit as Codex (`git -c user.name=Codex -c user.email=noreply@openai.com commit`).
- Codex web (owner runs it, one task per subject, PRs into `act-bank`): world-history, european-history,
  us-government, comparative-government, human-geography, psychology, african-american-studies.

## Before release
- Spot-check quoted primary sources in the US History files (writers quoted from memory).
- Rate each subject 1–10 against its CED; fix the two biggest gaps where below 8.4.
- Full test suite, tsc, build; then ask the owner whether to publish.
