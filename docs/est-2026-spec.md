# EST format used by Preplira

Source: "EST High School Assessment Suite, 2026 Specifications, Description Document", linked from
the Teacher Resources news on egypt.estests.com, and the official 2026 sample papers in the folder
linked there. Read 2026-12-29. The exact numbers are in `src/lib/est/blueprint.ts`.

- **EST I:** Literacy (85 questions, 90 minutes, three 30-minute modules) and Math (50 questions,
  75 minutes, calculator throughout). Four choices, A to D. The essay is optional.
- **EST II:** five choices, A to E. Math Level 1 and Math Level 2: 40 questions in 60 minutes.
  Biology, Chemistry and Physics: 60 questions in 60 minutes.
- **Part A of the sciences** is 15 to 20 recall questions in sets. Each set has one list of five
  choices; a choice may be used once, more than once or not at all. Part B is ordinary questions.
- **Economics, English Literature and World History** also exist and keep their 2024 design. They
  are not built yet.
- The test is not described as adaptive. The scoring scale is not in the parts we read, so the site
  shows the number correct and no scaled score until that is confirmed.
- Wrong answers are not penalized (official FAQ).

## Literacy

- Module 1, Writing: 3 passages of 300 to 800 words, 35 questions on grammar, word choice, clarity,
  transitions, organization and support. "NO CHANGE" is a normal first choice. Every question has a stem.
- Module 2, Reading: 2 passages of 400 to 800 words, 25 questions on main idea, detail, inference,
  words in context, structure, purpose, tone, evidence and comparing texts or visuals.
- Module 3, mixed: several passages of 25 to 100 words, 25 questions.
- Texts range from grade 6 to grade 14 and are literary, informational, explanatory and argumentative.

## Topics the 2026 tests no longer cover

- **Math Level 1:** cubic equations, exponential and logarithmic functions, 3D geometry, logic,
  conditional probability, double-angle formulas.
- **Math Level 2:** series, piecewise, recursive and parametric functions, polar coordinates,
  symmetry, transformations, quadratic and exponential regression.
- **Physics:** satellites in circular orbits, efficiency, Lenz's law, linear polarization, colors, entropy,
  ideal gas, special relativity, history of physics, superconductivity, chaos, semiconductors,
  microprocessors, astrophysics. (The topic table still lists heat engine efficiency, so avoid it.)
- **Chemistry:** metallic bonding, coordinate covalent bonds, crystal structures, resonance, buffers,
  molality, thermodynamic variables (ΔU, ΔS, ΔG), laws of thermodynamics, reaction intermediates,
  rate-determining steps.
- **Biology:** energy expenditure, basal metabolism, community ecology, biomes, population ecology,
  inherited genetic diseases, genetic recombination, animal body systems, hormonal communication and
  regulation in animals, human evolution. (Human body systems stay.)

Physics also asks that 9 to 15 questions use graphs, tables or proportional reasoning.
