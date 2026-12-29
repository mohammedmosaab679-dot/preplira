# Codex brief: turn ACT 2 questions into EST II tests

Everything in `reports/est-codex-brief.md` applies, except the parts changed here. The owner asked for
the ACT 2 questions Preplira already owns to be reused wherever they fit the EST.

Sources (read only the one for your subject, in parts, and never edit it):

| EST test | Source of questions |
|---|---|
| `math1` | `src/lib/act2/` files for Math 1 |
| `math2` | `src/lib/act-math2.ts` (`MATH2_WRITTEN` and the forms) |
| `biology` | `src/lib/act2/` files for Biology |
| `chemistry` | `src/lib/act2/` files for Chemistry |

Rows read `prompt | key | wrong1 | wrong2 | wrong3 | explanation | =check`; `@id` names a table or figure.

1. Take questions that fit a 2026 EST topic in `docs/est-2026-spec.md`. Skip every topic listed there as out.
2. Never take a question already used in an earlier `<subject>-*.ts` paper.
3. Add a real fifth choice: a mistake the other three wrong choices do not cover, in the same form and
   length. If no believable fifth mistake exists, use another question.
4. Solve each question again. Fix weak wording and give the explanation the EST style of the main brief.
   Keep a source question's numbers unless they are wrong.
5. The source has many easy questions. Meet the paper's level and difficulty mix by choosing well, and
   write new questions for the hard end and for any domain the source does not cover.
6. Biology and Chemistry Part A matching sets are not in the source, so write those new.
7. Copy the figure or table a question needs into this paper's own `passages`.

In your report also give: how many questions came from ACT 2, how many are new, and how many suitable
source questions are still unused for the next paper.

## No repeated data

Never reuse a table, graph, data set or passage from an earlier EST paper, even with new questions
about it. When an ACT 2 question depends on one that is already used, change the setting and every
number, then rework the answer. Prefer a different ACT 2 data set. Ecology, solid geometry and
right-triangle trigonometry have few unused ACT 2 structures, so write new ones there.
