# Codex brief: restyle a finished EST test

The answers in our EST tests are right, but the wording is not like the real exam. Rewrite one finished test in
place so that a student who sat the real 2026 EST could not tell the two apart. Work only on the file named in
the task and leave it uncommitted.

Read first: `docs/est-2026-style.md` (it decides the style), `docs/est-2026-spec.md`,
`reports/est-codex-brief.md`, `src/lib/est/blueprint.ts`, `src/lib/est/types.ts`, `src/lib/track-figure.ts` lines
1-48, `src/test/est-papers.test.ts` and `src/test/est-style.test.ts`.

## What to do

1. Keep the counts of part, domain, level and difficulty. You may reorder questions inside a part to spread the
   hard ones; ids always follow the position. Questions that share a passage stay together.
   If the test was already restyled once, keep what already meets the guide and change only what does not.
2. Keep a sound question's idea and answer where you can. Cut the story, shorten it, and change its form.
3. Replace a question when it tests experiment design beyond the limit in the guide, or cannot be made short.
   The new one must have a structure that no other EST test uses, in any subject.
4. Put numeric choices in order. Move the key by choosing different wrong values, each from a real mistake.
5. Sciences: add figures until at least 4 passages are figures and 9 to 15 questions use a figure or table.
6. Literacy: use the standard question wordings. Keep the passages unless one is far from the register in the guide.
   When the original wording is a choice, write it as "NO CHANGE" and put it first.
7. Rewrite the explanation and `check` whenever the question, its numbers or its choices change.

Do not write in a checklist way: the test should not be all one form, and a short question can still be hard.
Every rule of `reports/est-codex-brief.md` on originality, one right answer, real mistakes and no repeated data
still holds. Solve every question again from the start when you finish.

## Before you finish

Both must pass. Never edit a test, the blueprint or the types; if a rule cannot be met, stop and say which.

- `src/test/est-papers.test.ts` with EST_ONLY unset
- `src/test/est-style.test.ts` with EST_ONLY set to the test you are rewriting

Then list, in under 200 words: the ids you replaced with new questions, and any question you are not sure of.

## Repeats between papers

Before finishing, search the other papers in `src/lib/est/papers` for your equations and number sets. Two papers, even in different subjects, must not share a question with the same numbers.
