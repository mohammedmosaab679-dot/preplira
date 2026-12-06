---
name: preplira-question-generation
description: Write new original Digital SAT Math families or Reading and Writing items for Preplira's exam pools, in the house formats (ShapeFamily with G/Q from v11-kit, V8Row tables) and inside a new realism version. Use when asked for new questions, structures, more variety, replacements for demoted items, or a v21+ content round. Run preplira-question-validation on the result.
---

# Writing original Preplira questions

Claude's lane (AGENTS.md): new questions and structures, their spread across tests, repeat checks.
Give each new item a **proposed** difficulty; Codex reviews labels before publishing. Never change
an existing item's label or a module's easy/medium/hard mix.

## Before writing

1. Read `git log -5` and the newest `reports/v*-*.md` for what the last round asked for.
2. List what already exists for the target skill: grep the `skill` string and family ids
   (`v1[0-9]-`, `v2[0-9]-`). Pick structures that are **not** there (`mathShapeKey` decides math
   repeats; renaming numbers does not make a new structure).
3. Check `reports/Digital SAT Math realism guide.md` and `SAT past sitting blueprints.md` for
   real SAT scope and wording.

## Math: a `ShapeFamily` per structure (model: `src/lib/v19-math.ts`)

```ts
G("short-id", domain /*0 alg 1 adv 2 data 3 geo*/, "f" | "s" | "a", (r) => {
  const a = r.int(2, 6);          // seeded random; no Math.random
  const ans = ...;
  return Q(prompt, ans, [wrong1, wrong2, wrong3], explanation, /*real check*/ ans === ...);
});
```

- Three distractors, each a specific mistake (stopped one step early, sign slip, used diameter
  for radius). The `G` wrapper throws on a failed check or duplicate choice; keep it.
- Choose ranges so every seed gives integers or clean fractions and no zero or negative lengths.
- Hard items are multistep: two or more linked ideas, not big numbers.
- Grid-ins: `Q` with numeric answer; add `acceptedAnswers` for equivalent forms.

## English: `V8Row` rows (model: `src/lib/v18-supply4-english.ts`)

`[type, level, passage, prompt, correct, wrong1, wrong2, wrong3, explanation]`. `v8Items` puts the
key at position `(index·3 + 1) % 4` and gives ids `<version>-<group>-<type>-<index>`, so never
reorder rows in a released file. Use the shared stems (`INFER`, `MAIN`, `OVERALL`, "most logically completes").
Hard items: all choices describe the passage's real moves; only one assigns the right role.
Mix lengths; Module 2 needs many 95+ word passages. Invent researchers, places and studies; do
not paraphrase a published SAT passage. Literary items may use public-domain text with
`sourceReferences`.

## Wiring it in

1. New file `src/lib/v<N>-<topic>.ts`; export the array.
2. Use it only from version N's branch of `realismPass` (`exam-engine.ts`). Older versions keep
   their pools.
3. Add `src/test/v<N>-<topic>.test.ts`: every seed solves, choices distinct, no repeats with the
   pool, counts per domain.
4. Run `& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/exam-locks.test.ts` (background). Variety must not drop below
   `VARIETY_LOCK`; difficulty must not move.
5. Commit, then hand label review to Codex per AGENTS.md ("Running the loop without copy-paste").
   Publishing waits for the owner.
