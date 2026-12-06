---
name: preplira-question-validation
description: Check Preplira SAT questions (ExamQuestion objects in src/lib) for a single correct key, four distinct choices, SAT scope, length rules and repeats before they enter an exam pool. Use when reviewing or auditing existing or newly written items, when a math-answer-keys, content or variety test fails, or when a student reports a wrong answer. Not for writing new items (preplira-question-generation) or changing difficulty labels (Codex's job).
---

# Validating Preplira questions

Every item is an `ExamQuestion` (`src/lib/exam-bank.ts:81`):
`section` "rw" | "math", `skill`, `passage`, `prompt`, `choices`, `answer`, `explanation`,
`difficulty` "foundation" | "standard" | "advanced", `input` "choice" | "number",
plus optional `figure`, `choiceFigures`, `acceptedAnswers`, `underlinedText`, `sourceReferences`.

- Multiple choice: `answer` is the **index as a string** ("0"–"3"), not the letter or text.
- Grid-in (SPR): `input: "number"`, `choices: []`, `answer` is the normalized number;
  alternatives (fractions, decimals) go in `acceptedAnswers`. Normalization: `cleanNumericAnswer`
  in `exam-bank.ts`.

## Checklist, per item

1. **Key is right and unique.** Solve it yourself before reading `answer`. For math, recompute
   with the numbers in the prompt. For generated families (`G(...)`, `Q(...)` from `v11-kit.ts`),
   the `ok` argument must be a real check, not `true`.
2. **Every distractor is wrong for one nameable reason.** Math: an intermediate value, a sign or
   single-operation slip (see the `v19-math.ts` header). English: same moves of the text in the
   wrong role, a real detail in the wrong scope, or a too-strong claim. No joke or blank choices.
3. **Four distinct choices** (`new Set(choices).size === 4`); the realism pass drops items that
   fail this (`usable` in `exam-realism.ts`). Choice lengths comparable; the key is not always longest.
4. **Explanation** says why the key is right and names each wrong choice's flaw. No "obviously".
5. **SAT scope.** Math: Algebra, Advanced Math, Problem Solving and Data Analysis, Geometry and
   Trigonometry only; nothing beyond the reference sheet (no calculus, matrices, complex roots
   beyond i², logs). English: one short passage (two for cross-text), one question, College
   Board question stems (`INFER`, `MAIN`, `OVERALL` constants in `v18-*-english.ts`).
6. **Length.** RW Information and Ideas passages: 40–150 words (realism v1 enforces). Module 2
   English stays long (lock averages: passages ~69+ words, choices ~10.5 words). Keep a mix.
7. **Notation renders.** Math text uses Unicode (² − × ÷ √ π) that `formatMathNotation`
   (`src/components/MathNotation.tsx`) understands; no raw LaTeX or `^`. Figures go through
   `ExamFigure` / `GeometryDiagram`, never an image of copied material.
8. **Original.** No copied College Board, Khan or commercial text. `reports/No credit SAT question
   banks.md` and `Open SAT exam sources.md` list what may be adapted; public-domain reading uses
   `public-domain-reading.ts` with `sourceReferences`.
9. **Not a repeat.** Compare `practicePromptKey` and `practiceFamily` (`practice-variety.ts`)
   and, for math, `mathShapeKey` (`math-shapes.ts`) against the pool. Renamed numbers in the
   same structure still count as a repeat of that structure.

## Tools that already check this

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/math-answer-keys.test.ts src/test/math-pool-audit.test.ts src/test/realism-audit.test.ts
```

Add the file's own test (`v19-math.test.ts` style) when items are new. For many items, write a
throwaway script in the scratchpad that imports the pool and asserts the checklist, rather than
reading items one by one.

## When an item is wrong

Released versions must regenerate exactly (`FROZEN_VERSIONS` in `src/test/exam-lock-limits.ts`).
Never edit a shared item in place. Fix it only inside the next realism version (as
`demandShapeV9` in `v9-math.ts` does) and record the old id. Labels belong to Codex; if the
difficulty looks wrong, write it down for the Codex brief instead of changing it.
