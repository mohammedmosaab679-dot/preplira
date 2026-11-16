# Learning update

The learning library is now a teaching sequence instead of a collection of brief rule summaries. Videos and social-video links are removed. The original logo, colors and five-section navigation remain.

Every topic includes an objective, recognition cues, three substantial teaching sections, concrete sentence examples, a four-step solving method, a reference table, common traps, two worked solutions and two independent practice questions. Students can try each worked example before revealing its reasoning. Every correct answer and distractor is explained.

| Topic | What students learn to do |
| --- | --- |
| Sentence boundaries | Identify main verbs and independent/dependent clauses; use semicolons, conjunctions and colons correctly |
| Commas & extra information | Preserve the sentence core; distinguish identification from added description; match paired punctuation |
| Subject–verb agreement | Find the head noun, ignore distracting phrases, and resolve inverted subjects |
| Verb tense & sentence structure | Supply a main verb, build an event timeline, and match parallel forms |
| Modifiers & logical comparisons | Attach introductory descriptions to the right subject and compare the same category of thing |
| Pronouns & possession | Trace antecedents, expand contractions and count owners before placing apostrophes |
| Transitions | Predict contrast, consequence, example, addition and restatement from the ideas |
| Words in context | Predict meaning from clues and check direction, precision and the local sense of a word |
| Main idea & inference | Separate central ideas, stated details and conclusions; keep scope and certainty within the evidence |
| Command of evidence | Support or weaken a specific relationship; read tables, units, means and percentage denominators |
| Text structure & purpose | Describe a sentence’s rhetorical job and map the passage’s organization |
| Cross-text connections | Compare precise claims, distinguish qualification from rejection, and separate observations from causes |
| Rhetorical synthesis | Convert the writer’s goal into requirements and choose relevant, accurate notes |
| R&W pacing strategy | Use a flexible first pass, meaningful flags and evidence-based review; diagnose speed versus knowledge issues |

Math & Desmos additionally teaches systems, quadratic roots, exponential models and function evaluation with conceptual explanations, algebra checks, common traps and four fresh independent questions. Its graphing workspace remains available alongside the lesson.

The 28 Reading & Writing worked examples and 28 independent checks are original teaching problems. They are not official College Board questions. Skill alignment and standard module timing link to their official sources in the lessons. They do not add fabricated scores or performance claims.

## Student flow

1. Choose a topic in Learn, or follow the first unfinished lesson.
2. Read the explanation and sentence examples, then use the solving method.
3. Try the worked examples before opening their step-by-step solutions.
4. Select an independent answer and press Check answer. A wrong answer reveals the deciding clue, the correct reasoning and explanations for every distractor.
5. Retry when needed. Both independent checks must have been solved correctly to newly mark the lesson complete.
6. Continue to the next lesson or practice the broader skill family.

Solved checks and lesson completions stay on the current browser. Old lesson completions are preserved. Invalid or unavailable browser storage does not crash the lesson; unavailable storage is identified when saving fails. Learning progress is separate from scored exam or practice history.

The local topic filters are Grammar, Reading, Expression and Strategy. The five main site sections and four Learn views remain unchanged. Rule Lab links appear on topics supported by its actual experiments. The old `/videos` URL leads to Learn.

## Validation

95 tests across 15 suites, strict TypeScript and production build passed. The actual route tree exercises worked-solution disclosure, wrong-answer explanations, retries, completion gating, restored progress, fresh state after changing lessons, topic filters, and legacy video redirects. Progress tests cover malformed data, deduplication and blocked storage. Existing exam, calculator and practice checks continue to pass.

The conversation preview also passes all 14 lesson journeys, 28 correct checks, wrong-answer retries, worked-solution disclosure, completion persistence, resource removal, Math practice, the practice-to-dashboard handoff and the side exam calculator.

Direct browser layout inspection and live service checks were unavailable in this executor. The self-contained conversation preview uses the actual project components with local session state; external services still require their project configuration.
