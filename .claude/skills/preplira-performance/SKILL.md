---
name: preplira-performance
description: Performance work specific to Preplira (TanStack Start on a Cloudflare Worker, Vite route splitting, very large question-bank modules in src/lib, exam generation cost, Supabase round trips, Desmos loading). Use when a page or the exam is slow, the bundle grows, a Worker hits CPU or size limits, or a change imports question banks into a new place.
---

# Preplira performance

## Where the weight is

- `src/lib` holds about 200 modules, many of them large question banks (`v1x-*.ts`,
  `*-forms.json`, `exam-bank.ts`). Importing any exam module pulls a big chunk.
- Route files must export only `Route` so TanStack can split them
  (`src/test/route-splitting.test.ts`). Shared page code goes in `src/components/pages`.
- The Worker runs on Cloudflare: CPU time per request and bundle size are limited.

## Rules

1. **Keep banks out of pages that don't need them.** Home, marketing, lessons, auth, pricing must
   not import `exam-engine`, `exam-bank` or `v*-*.ts`. Use dynamic `import()` for features opened
   on demand (PDF studio, Desmos, AI tools), as `ai-coach.functions.ts` does on the server.
2. **Generate exams on the client in the exam route**, once per stage. Do not call
   `prepareRealisticExam` or `selectModule` inside render; memoize on seed and stage.
3. **Do not regenerate released versions for display.** Results pages read stored modules.
4. **Big constant tables**: build lookup `Map`/`Set` once at module level, not per call
   (`practicePromptKey` sets in loops are a common hot spot).
5. **Supabase**: one query per screen where possible, named columns, pagination; no queries in
   loops. Server functions should batch.
6. **Images**: `public/` assets are served as-is; keep new ones WebP/optimized and sized; give
   `width`/`height` to avoid layout shift. Desmos loads only when a calculator is opened.
7. **Tests must stay fast enough to deploy**: the deploy script runs the whole suite; heavy
   new tests sample seeds rather than loop over all forms.

## Measure, don't guess

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vite/bin/vite.js build
```

Compare chunk sizes in the build output before and after (save both to the scratchpad). For a
slow interaction, open the `preplira-dev` preview and time it with `performance.now()` in
`javascript_tool`; for exam generation, time `createAdaptiveExam` + `prepareRealisticExam` in a
scratchpad script. Report numbers, not impressions.

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/route-splitting.test.ts
```
