---
name: preplira-adaptive-exam
description: How Preplira's Digital SAT exam engine builds, routes, times, versions and resumes adaptive modules (exam-engine.ts, exam-bank.ts selectModule, exam-realism*.ts, prepareRealisticExam, mock-exam route, exam-locks test). Use when touching module selection, the hard/easy Module 2 route, stage timing, free vs Pro adaptive tests, saved-session resume, or when adding a new realism version. Not for question content itself.
---

# Preplira adaptive exams

## Shape (`src/lib/exam-engine.ts`)

`STAGES`: RW Module 1 (27 items, 32 min) → RW Module 2 (27, 32 min) → 10-min break →
Math Module 1 (22, 35 min) → Math Module 2 (22, 35 min). Stage 5 = submitted. `mode` "rw" jumps
from stage 1 to 5. `ExamState.stageSeconds` can override timing (accommodations, dated forms).

## Routing

`advanceExam` builds Module 2 when leaving Module 1, via
`selectModule(section, 2, seed, takenIds, route, contentVersion)` in `exam-bank.ts`:

- `route` = fraction correct in Module 1, or `"hard"` when `adaptive === false`.
- `ADAPTIVE_HARD_CUTOFFS` (`exam-bank.ts:828`): RW 22/27, Math 18/22 for the hard route.
- Math Module 2 also gets `varyMathModule` and, on the hard route only, `applyExamSolidGeometry`.
- Catalog forms and private papers (`catalogForm`, `privatePaper`) never rebuild modules.

## Versions (the part that breaks most)

New sittings call `prepareRealisticExam(exam)` with the newest version (default param, currently
20). It runs `realismPass(version)` over stages 0, 1, 3, 4 and stamps `realistic: version`.
Saved sittings keep their version and must **regenerate identically** so they can be graded.

To add version N+1:
1. Add `N+1` to the version unions in `realismPass` and `prepareRealisticExam`, and make it the default.
2. Put new behaviour behind `version >= N+1` or `=== N+1`; never change what N or older produce.
3. Keep `id` prefixes (`realism-vN-…-pick-<id>`); `advanceExam` splits on `-pick-` to find taken ids.
4. After release, add the fingerprint to `FROZEN_VERSIONS` (`src/test/exam-lock-limits.ts`). That is
   the only edit to that file allowed without the owner.

## Locks (AGENTS.md)

`src/test/exam-locks.test.ts` measures the default version over 36 sittings: advanced share per
module, passage and choice length, Math steps, and repeats across tests 2/4/6/12. Never edit the
test or loosen `exam-lock-limits.ts`. If it fails, fix the work or stop and tell the owner.
Claude owns variety (new items, spread, repeats); Codex owns difficulty (labels, hard-item counts).

## Free and Pro

`FREE_ADAPTIVE_TESTS` = 50 full adaptive tests (seed = n × 104729, `free-adaptive.ts`); others and
section-only adaptive tests are Pro. The server re-checks with `pro-access.server.ts`; never trust
the client's paper number.

## Verify

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/exam-engine.test.ts src/test/adaptive-sections.test.ts src/test/exam-session.test.tsx src/test/free-adaptive.test.ts
```

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/exam-locks.test.ts
```

The lock test takes minutes; run it in the background. Set `LOCK_REPORT` to a scratchpad path to
get the measured numbers.
