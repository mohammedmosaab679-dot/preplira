# ACT practice variety

**Current catalog:** Six general ACT (ACT 1) full-length forms total, three per set, with no reused passage, Math family, Science investigation, or question across the catalog. The former 1,000-form rolling audit below is historical. ACT 2 holds the subject tests. Math 1, Biology and Chemistry have four full forms each (`src/lib/act2`): test n uses the nth question of every topic, so no question repeats, and `src/test/act2.test.ts` checks this. Math 2 is generated separately, currently two full forms with distinct questions and no reused generator ID from ACT 1. The current generator calculates the maximum catalog size from the available pools and the existing difficulty, content, and passage mix. Run `node scripts/act-draws.cjs` and the ACT variety test after expanding the pools.

ACT 1 and ACT 2 are Preplira practice series. They use a shared catalog. A form number identifies a deterministic selection, so 1,000 forms do not imply 1,000 independent sets of passages.

## Audit of both 500-form series

| Section                 | Pool before | Pool now | Long-term target | Distinct unordered section combinations across 1,000 forms |
| ----------------------- | ----------: | -------: | ---------------: | ---------------------------------------------------------: |
| English passages        |          40 |       61 |              500 |                                                        864 |
| Reading passages        |          42 |       52 |              400 |                                                        905 |
| Math generator families |          90 |      606 |              600 |                                                      1,000 |
| Science investigations  |          24 |       75 |              250 |                                                      1,000 |

Combinations count sorted sets of source IDs. Numerical substitutions, answer shuffles, passage ordering and question IDs specific to a sitting do not increase those counts. Distinct IDs can still share reasoning patterns. The counts are a development metric, not a realism rating.

## What the automated checks cover

- For each series separately, compare each form against up to 11 preceding forms. No repeated question content was detected. The comparison uses the stem, passage and data, strips underline numbering and ignores choice order. English edits also include their alternative wordings.
- No written passage or Science investigation is reused in that window. A Science investigation can include several questions in a single form. Multiple investigations use related analysis tasks.
- The same numbered tests in the two series have disjoint written passages. Alternating series or skipping forms is outside the window guarantee.
- By Test 12 in either series, 17 of 45 Math families have appeared in earlier tests. The previous selection reused all 45. A family is identified by generator ID. Mathematically similar ideas may occur in different families.
- Both Test 13 English sections reuse four of five passages from Test 1. In Reading, Test 13 reuses zero passages in series 1 and two in series 2. Reuse over a student's entire history can exceed 5%.

## Maintaining the pool

1. Add independent English essays with 10 edits or writing questions each and Reading passages with 9 questions each. Keep the four Reading categories balanced. Have a second reviewer check alternatives, especially where wording admits several interpretations.
2. Add original Science investigations across data representation, research summaries and conflicting viewpoints. The current form uses two, three and one respectively. Vary the reasoning as well as the scientific setting.
3. For shared Math, only text and supported table drafts can enter. The offline check requires at least 150 passing samples and 12 distinct prompts or tables in 300 seeded attempts per family. It cannot establish the correctness of every key. Keep ACT-specific content in every difficulty band.
4. Run `node scripts/act-draws.cjs` after generator changes. Commit the regenerated allowlist and draw offsets with the source change. The script chooses draws offline so the browser can open later forms directly.
5. Run `npx vitest run src/test/act-forms.test.ts src/test/act-variety.test.ts` and the normal release checks. No publication is automatic.

The next priority is original written content. A lifetime cap of 5% previously seen items over 500 sequential forms per series would need at least 2,378 English passage sets and 1,903 Reading passage sets, assuming reuse is counted per item, the first 12 forms are clean, and later forms average 95% fresh content. A strict per-form cap requires entirely new written sets because a single reused passage already exceeds 5% of either section.

## AP exam variety

The five full AP banks now support two complete tests each. The AP selector derives its count from the available multiple-choice and free-response pools. Stimulus groups stay intact, and selection stops when another complete form cannot be assembled. Precalculus includes one of each of the four free-response task types in each test. The AP tests check content and source IDs across every available form. Similar underlying mathematical skills can still occur in different question families.

Add questions or free-response templates to the relevant AP bank, run the AP content tests, and the available form count grows automatically when there is enough material for another complete test.

**ACT 2 science update (2026-12-21):** In each Biology and Chemistry test, 26 or 27 of the 76 questions use an experiment, data table or diagram (`src/lib/act2/studies.ts`, `figures.ts`). Before, it was 3. Questions about one set stay together, and no set appears in two tests.

**ACT figures update (2026-12-21):** ACT 1 Math has 67 figure questions (9 to 12 in each test) (`src/lib/act-figures-math.ts`), each in the place and at the level of an older family. ACT 1 Science has 19 written investigations with a graph and a table (`src/lib/act-figures-science.ts`) in place of the simulated `lab-*` studies. ACT 2 Math 1 has 84 new multistep or figure questions, Math 2 now has four tests (`src/lib/act2/math2-tests.ts`), and 31 Biology recall questions were replaced. One science passage in each ACT 1 Reading test has a graph or table with two questions (`src/lib/act-reading-figures.ts`). `act2.test.ts` recomputes the numeric Math answers and checks that no figure repeats.
