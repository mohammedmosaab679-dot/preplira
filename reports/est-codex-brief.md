# Codex brief: write original EST practice tests

You write; Claude checks and commits. Work only in this folder. Leave your work uncommitted.

Read first, and nothing else unless you need it:
- `docs/est-2026-spec.md` (format, topics that are out)
- `docs/est-2026-style.md` (how the real test is written; it wins over this brief on style)
- `src/lib/est/blueprint.ts` and `src/lib/est/types.ts` (exact counts, domain names, types)
- `src/lib/track-figure.ts` lines 1-48 and `TrackPassage` in `src/lib/track-questions.ts`
- `src/test/est-papers.test.ts`
- `.claude/skills/preplira-question-validation/SKILL.md`

Create only the files named in the task, as `src/lib/est/papers/<subject>-<n>.ts`:

    import type { EstPaper } from "../types";
    export const PAPER: EstPaper = { subject, form, passages: [...], questions: [...] };

Write each file out in full. Do not generate questions with a script, loop or template: every
question is written and solved on its own.

## Quality

- Original only. Do not copy or closely paraphrase any EST, SAT, ACT, textbook or prep-book question,
  and do not look for any online. Invent people, places and data. A real scientific fact must be true.
- One clearly correct answer. Solve each question again from the start after writing it.
- Each wrong choice comes from a specific mistake. No joke choices.
- Real test level: about 30% easy, 45% medium, 25% hard. Hard means more linked steps or closer
  reading, not ugly numbers. Spread the hard questions out, with more near the end.
- Similar length across the choices of a question. The key is not usually the longest one.
- Spread the key evenly over the positions, with no visible pattern.
- Explanations say why the key is right and name the most tempting mistake. Never name a choice letter.
- Plain text math: x², √, π, ≤, −, ×, and 6.0 × 10^3 for large powers. No LaTeX.
- Use figures and tables where the real test would: 6 to 10 questions in each math test, 9 to 15 in
  each science test. Figures must hold the data the question needs. Never mention one that is not there.
- `check` recomputes the answer from the numbers in the question. Never just repeat the answer.
- Do not reuse a structure from another EST file. Read the prompts already in `src/lib/est/papers` for
  that subject first (`rg -n "prompt:" src/lib/est/papers/<subject>-*.ts`).
- Set in schools, labs, markets, travel and daily life anywhere. Nothing unsuitable for ages 14 to 18.

## Before you finish

    node node_modules/vitest/vitest.mjs run src/test/est-papers.test.ts

Fix your questions until it passes. Never edit the test, the blueprint or the types. If a rule cannot be met,
stop and say which one. Then list, in under 200 words: the files, how many questions, any question you are
not sure of, and any topic that is running out of new structures.

## No repeated data

Never reuse a table, graph, data set or passage from an earlier EST paper, even with new questions
about it. When an ACT 2 question depends on one that is already used, change the setting and every
number, then rework the answer. Prefer a different ACT 2 data set. Ecology, solid geometry and
right-triangle trigonometry have few unused ACT 2 structures, so write new ones there.
