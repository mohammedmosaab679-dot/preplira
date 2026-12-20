# Brief: write one AP subject's full-exam bank

Read `AGENTS.md` first. This task writes practice content only; never touch SAT or ACT files.

## Your task
One subject, named in the task as `<slug>` (e.g. `world-history`). Fill exactly two files:
`src/lib/ap-banks/<slug>-mcq.ts` and `src/lib/ap-banks/<slug>-frq.ts`. Keep the export names already
in them (`<SLUG>_MCQ`, `<SLUG>_FRQ`, typed `Partial<ApBank>`). Edit no other file (Claude adds the subject to the AP page after review).

Read first: `src/lib/ap-forms.ts` (types and `apPlan`), `src/lib/track-questions.ts` (`TrackQuestion`,
`TrackPassage`), the subject's entry in `src/lib/ap-content.ts` (units and exam format). Model on the
finished banks: `macroeconomics-*.ts` (seeded templates), `us-history-mcq*.ts` and `us-history-frq.ts`
(source sets, short answer, DBQ, long essay), `biology-frq-2.ts`.

## Counts per test (from `apPlan(slug)`)
The engine builds 500 tests per subject. Per test it needs `apPlan(slug).mcq.count` multiple-choice and
the free-response counts per part. Written MCQ never come back within 4 neighbouring tests, so:
- written-only MCQ subjects need at least 4 × (MCQ per test) written items, in stimulus sets;
- subjects with seeded `mcqTemplates` need at least as many templates as half the MCQ count, plus
  written items (the engine uses pool/4 written items per test, up to half the section).
- Free response: no question may repeat within 3 neighbouring tests, so each free-response part needs
  at least 4 × its count of written items, or seeded `frqTemplates` that vary widely (≥ 40 distinct
  outputs over 300 seeds; the varying numbers/scenario must appear in `intro` or `stimulus`).
- When `ap-content.ts` lists several free-response parts (Short answer / Document-based question /
  Long essay, Project validation question / Free response), set each item's `part` to that exact name.

## Realism (target 8.5 / 10 against the College Board Course and Exam Description)
Same skills, stimulus types (sources, data, graphs or tables described in words, passages, code),
command verbs ("Identify", "Describe", "Explain", "Justify", "Calculate", "Evaluate", "Support an
argument") and AP difficulty, not easier. Do NOT copy or paraphrase released AP questions or scoring
guidelines. Allowed sources: public-domain texts (published before 1931, or US federal documents),
CC BY data, and invented studies or secondary-source summaries labeled "written for Preplira practice".
Quote public-domain sources accurately and briefly, with author, title and year.

## Item rules
- MCQ: four choices, `answer` index, explanation ≥ 12 words saying why the key is right and the main
  trap wrong, never naming positions ("choice B"). The key is the single longest choice in 15–25% of
  written items. Plain Unicode math (x², √, π, ∫, ≤, →, −), no LaTeX.
- `mcqTemplates`: `make(r)` uses only `r`; every seed gives clean values; key checked a second way;
  distractors are specific mistakes.
- Free response: `parts` with `prompt`, `guide` (one line per scoring point, "1 point: …") and
  `sample` (a full-credit response, ≥ 8 words). Match the real point structure of the question type.

## Checks (both must pass for your subject)
```
node node_modules/vitest/vitest.mjs run src/test/ap-forms.test.ts src/test/ap-variety.test.ts -t "AP <slug>"
node node_modules/typescript/bin/tsc --noEmit -p .
```

## Report (under 150 words)
Counts, units covered, the variety numbers (`AP_VARIETY_REPORT=1` prints them), a 1–10 realism rating
against the CED with the two biggest gaps, and any quotations you are unsure of.
