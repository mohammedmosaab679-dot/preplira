---
name: preplira-design-consistency
description: Preplira's own design system and UI rules (styles.css tokens paper/ink/moss/butter/tomato, Fraunces/Inter/JetBrains Mono, shadcn ui components, PageShell, dark class, the exam workspace look, Preplira brand assets). Use when building or restyling any Preplira page or component so it matches the existing site. For fresh aesthetic direction on a brand-new surface, frontend-design applies; this skill only covers consistency with what exists.
---

# Preplira UI and design consistency

## Tokens (`src/styles.css`)

- Use semantic Tailwind classes backed by tokens: `bg-background text-foreground`, `bg-card`,
  `text-muted-foreground`, `border-border`, `bg-primary`, plus the brand set
  `paper`, `ink`, `moss` (green accent), `butter` (yellow), `tomato` / `tomato-ink` (pink), `lilac`,
  `line`. Never hard-code hex in components; if a colour is missing, add a token in both themes.
- Fonts: `font-display` Fraunces (headings, scores), `font-body` Inter (text), `font-mono`
  JetBrains Mono (timers, counts, codes).
- Radius via `rounded-sm/md/lg/xl` (from `--radius`). Do not invent pixel radii.
- Theme: `.dark` on `<html>` (`ThemeToggle.tsx`). Every new style must be checked in both themes;
  `.dark .bg-white` and similar overrides in styles.css exist because someone forgot.

## Components

- Reuse `src/components/ui/*` (shadcn on Radix) before writing a control. Variants via `cva`.
- Page frame: `PageShell`, navigation in `SiteSidebar` / `StudentSidebar` / `LabNavigation`, hubs
  with `HubTabs` / `SubjectHub`. Pro-only features wrap in `ProFeatureGate`.
- Math text always through `MathNotation` / `formatMathNotation`; figures through
  `ExamFigureView`, `GeometryDiagram`, `CoordinatePlot`, `DesmosGraph`.
- Shared page components live in `src/components/pages`; route files export only `Route`.

## The exam workspace is different on purpose

`ExamWorkspace`, `.exam-workspace`, `.exam-break` and `--exam-surface` / `--exam-muted` imitate
the Bluebook test app: calm, light surface, no brand colour, no animation, no gamification
(credits, crates, ranks) inside a timed section. Keep it that way; the brand look belongs to
hubs, dashboards and rewards.

## Copy

- Brand name is **Preplira** (see `BRANDING-NOTES.md`); older ids like "sat-english-lab" in
  storage keys stay unchanged.
- Plain, short, student-facing words. Say "estimate" for scores. Do not call anything "official"
  or use College Board / Bluebook marks as our branding.
- Assets: `public/preplira-logo.png`, `preplira-icon-*.png`, `og-image.jpg`.

## Accessibility floor

Visible focus ring (`ring` token), 4.5:1 text contrast in both themes, real `<button>`/`<a>`,
labels on inputs, timers announced politely, nothing that conveys correctness by colour alone
(add ✓/✗ or text).

## Check

Preview with the `preplira-dev` launch config, screenshot light and dark plus a 375px mobile
width, and run:

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/exam-workspace.test.tsx src/test/section-tours.test.tsx src/test/app-routing.test.tsx
```
