---
name: preplira-score-estimation
description: How Preplira turns answers into 200–800 SAT section scores and the dashboard estimate (practice-score.ts, sat-estimate.ts, SatScoreEstimate, mock-exam results, weekly benchmark, competitive scoring). Use when changing, explaining or debugging a predicted or reported score, its calibration, or which attempts count. Not for module routing (preplira-adaptive-exam).
---

# Preplira score estimation

## The three scorers (`src/lib/practice-score.ts`)

| Function | Used by | What it does |
|---|---|---|
| `difficultyAdjustedScore(evidence, "exam")` | mock exam results (`routes/mock-exam.tsx:730`), sat-estimate timed tests | 2PL logistic fit of one ability over three difficulty buckets; score = 500 + 105·θ, clamped 200–800 |
| `difficultyAdjustedScore(evidence, "drill")` | sat-estimate drills | same fit, but each bucket's evidence saturates at `drillLimit` (18/28/56), because self-chosen drills say less |
| `practiceSectionScore(correct, total)` | weekly benchmark, competitive (same questions for everyone) | 200 + 10·round(60·accuracy) |

Calibration: foundation challenge −1.35 / discrimination 0.82; standard 0 / 1; advanced 1.25 / 1.38.
A prior of −0.75·θ keeps all-right or all-wrong samples off the extremes. An exam with zero
correct returns 200. Always finish with `roundSectionEstimate` (nearest 10, clamped).

## Dashboard estimate (`src/lib/sat-estimate.ts`)

- Per section. Timed tests count only if they are a full section (54 RW / 44 Math items), come
  from `timedSources` or a `Weekly benchmark` title, and are a form not already counted. At most
  5 tests, weighted 0.75ⁿ by recency.
- Drills count only from `drillSources`, deduplicated by `practicePromptKey`, up to 80 items,
  newest first; skipped items do not count. Need `MIN_ESTIMATE_QUESTIONS` (10) distinct.
- Blend: exam 85% + drill 15% when both exist. Total only when both sections have a score.

## Rules for changes

1. Section scores and the total must stay multiples of 10 within 200–800 and 400–1600.
2. Present these as **Preplira estimates**, never official or guaranteed College Board scores
   (the code comment says "The settings are Preplira estimates"). Ranges are more honest than points.
3. A change to calibration changes every student's displayed history. Before shipping, compute
   old vs new for representative profiles (all foundation right, mixed, adaptive hard route
   strong, adaptive easy route strong) and show the table to the owner.
4. Adaptive routing sets an implicit ceiling: a student on the easier Module 2 sees fewer
   advanced items, so the fit already caps them. Do not add a second cap.
5. New attempt sources must be added to `timedSources` or `drillSources` on purpose; anything
   else (lessons, Question Rain, competitive) is ignored by design.
6. Never write a score to Supabase from the client; `study_results` rows come through server
   functions.

## Verify

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/sat-estimate.test.ts src/test/mock-exam.test.ts src/test/competitive-engine.test.ts
```

For a quick sanity table, run a scratchpad script that calls `difficultyAdjustedScore` with
synthetic evidence (e.g. 54 items at the v9 module mix) and prints the score for 0–54 correct; it
should rise monotonically and reach 800 only near a perfect paper.
