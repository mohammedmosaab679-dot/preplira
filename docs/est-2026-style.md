# How the real 2026 EST is written

From Claude's reading and measuring of the official January 2026 papers and the 2026 samples. This describes
style only. Do not look for those papers and do not reproduce their questions. This guide wins over
`reports/est-codex-brief.md` where they differ. `docs/est-2026-spec.md` still decides topics and counts.
`src/test/est-style.test.ts` checks the parts that can be measured.

Our first papers are correct but read like the ACT: long set-ups, a story in almost every question, too
much experiment analysis. The real EST is short, direct and textbook-like.

| Official paper             | Median words in a question | Over 45 words |
| -------------------------- | -------------------------- | ------------- |
| Literacy, January 2026     | 8                          | 0 of 78       |
| Math Level 1, January 2026 | 26                         | 7 of 40       |
| Math Level 2, January 2026 | 27                         | 6 of 40       |
| Biology, January 2026      | 17                         | 3 of 44       |
| Chemistry, January 2026    | 18                         | 3 of 46       |
| Physics, 2026 sample       | 22                         | 6 of 47       |

## All subjects

- Most questions are 5 to 25 words. Only a few pass 45. Cut any setting the solution does not need.
- Mix the forms the EST uses:
  - "Which of the following ...?"
  - an unfinished sentence that the choices complete: "The total current in the circuit is:"
  - "All of the following are true, except:" / "Which of the following is false?"
  - three statements marked I., II., III. with choices such as "I only", "I and III only"
  - a fill-in blank, sometimes two: "the law is ____ and the final volume is ____"
  - "Both A and B" or "None of the above", in at most 2 questions of a test
- Numeric choices run from smallest to largest (or largest to smallest). Get an even spread of keys by
  choosing the wrong values, never by scrambling the order.
- Several questions in a row may share one figure, table or short set-up ("Questions 20 and 21 refer to ...").
- Give needed constants as "Given: ..." at the end of the question.
- Questions are not in order of difficulty. Easy ones appear late and hard ones appear early.
- The three EST rules from the main brief stay: one right answer, wrong choices from real mistakes, original.

- What the site can draw: `lines` (labelled curves or straight graphs on axes), `shapes` (geometry, circuits,
  forces, apparatus, simple diagrams), `pedigree` and `tree`. There are no bar charts, photos or graphs as answer
  choices. Use a table, or one figure with curves labelled A to E.
- Use more than one kind of figure. At least 2 figures in a science test are diagrams, not line graphs:
  Biology a pedigree, a branching tree, a food web or cell drawn with `shapes`; Chemistry a cell, an energy
  diagram or apparatus; Physics forces, circuits, rays or a track.
- Hard questions are spread through the test. No more than half of them sit in the last third.
- Short does not mean clipped. Write full, natural sentences. Do not squeeze an experiment into two
  telegraphic sentences: ask a plain textbook question instead.
- An unfinished sentence ends "is:" or has a blank inside it, never "is: ____".
- Ask for the plain quantity a textbook asks for, not a twist on it that must be read twice.
- The choices must answer the question asked, in matching grammar.
- A figure must carry data that the question needs. Check its coordinates against the numbers in the answer.

## Literacy

- Module 1 stems are short and generic, and they repeat. Use these forms:
  "Which option is the most grammatically correct?" (about 12 of 35), "Which word works best in this
  context?" (about 10), "Which option provides the most logical transition?", "Which option is the most
  concise and precise?", "Which option provides the most logical introduction?" (or conclusion), "Which
  sentence best supports this paragraph?", one or two on keeping or deleting an underlined sentence, and
  one or two "To make the paragraph more logical, sentence 4 should be placed" with numbered sentences.
- The stem never says which rule is tested and never hints at the answer.
- When the underlined words are one of the choices, that choice is "NO CHANGE" and it is always first.
  Nearly every underlined question has it. It is right about one time in five.
- Reading questions: main idea, inference, purpose of a paragraph, author's perspective, "Which choice best
  supports the idea that ...", how a phrase affects tone, evaluating the author's reasoning, and 3 to 5 of
  "As used in paragraph 3, 'computed' most nearly means".
- Texts sound like edited older books and essays: memoir, natural history, travel, education, science for the
  general reader, classic fiction. Write original prose in that register, including the fictional author's
  name after the title. Keep a few modern informational texts.
- One reading passage has a picture, table or graph with a question on how it supports the text.
- Module 3 has 12 to 16 short passages. Most carry 1 or 2 questions, mixing both kinds. At least two have a table
  or figure ("Which choice best reflects the graphic?").

  Use 12 to 18 passages for the 25 questions, so about ten of them carry two questions.

- Give the two long reading passages a fictional author in `intro`, such as "Adapted from an essay by Lena Marsh".

## EST I Math

- Mostly bare algebra: solve, evaluate, compose f(g(x)), remainder of a polynomial division, vertex form,
  tangency through the discriminant, asymptotes, domain, exponents, systems, inequalities as points,
  complex numbers (1 or 2), identities with unknown constants.
- Everyday word problems are about a third of the test, one or two sentences each.
- Data questions: simple probability, mean, median, mode, interquartile range, a bar chart or table.

## Math Level 1 and Math Level 2

- Level 1: parallelograms, circles, tangents and symmetry points, sequences, slopes, sets of statements about
  a quadratic, solution sets of inequalities, counting, reading a graph of f, terms like "opposite angle".
- Level 2: matrices and determinants, vectors, distance and midpoints in three dimensions, trigonometric
  simplification, period, limits, inverse functions, complex numbers, conditional probability,
  inscribed solids, regression line reading. Few stories.

## Sciences

- Staple questions to include where the domain counts allow. Biology: a pedigree set, allele frequencies from
  p and q, a food chain, non-disjunction, blood groups, organelles, kidney and hormones, a named mutation.
  Chemistry: quantum numbers, bond angles and polarity, titration, limiting reactant, gas laws, reaction
  quotient, a cooling curve, empirical formula. Physics: resistors, lenses, projectiles, friction, capacitors.
  Vary the way each one is asked. Hard "reasoning" questions can be about these; they need not be experiments.

- Part A: short sets, some with symbols, formulas or graphs as the shared choices. An item may be only a name
  or a formula ("CO₂").
- Part B is mostly direct knowledge and one or two step calculation. At most 8 questions need real experiment design.
- Physics: plug-in and ratio problems, circuits, graphs, waves, atoms; formulas with symbols as choices.
- Chemistry: naming, balancing, periodic table, bonding, gas laws, pH, Ksp, enthalpy sums, rate laws from a
  table, yields, laboratory safety and equipment.
- Biology: name the process or structure, read a table or graph and "What conclusion can be drawn?", food chain
  energy, base pairing counts, pedigrees, trees, stages of division.
- 9 to 15 questions use a figure, graph or table, and at least 4 of the passages are figures, not tables.
- A question without a calculation about which solute lowers the freezing point most is fine. Molality is not.

## Powers of ten

Write powers of ten with superscript characters (10⁻⁷), never `10^−7`. The exam page shows plain text.
