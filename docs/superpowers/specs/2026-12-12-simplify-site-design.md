# Simplify the site (revamp), design

Owner request, 2026-12-12: students say the site feels complex. Simplify like FlashSAT and TopTierPrep.
Change: layout, placement, getting lost, the "made by AI" feel. Do not change: colours, decoration, fonts.
The one thing a student does first on a normal day: **continue practice**.

## Findings
- Navigation is built three times (top dropdowns, a left sidebar on every page, a phone menu) with about 20 choices.
- Every page opens with the same header: small uppercase label, large title, explanatory paragraph.
- About 40 routes; many overlap (English, Math, Practice, Question bank, Learn, Revision, Mistake Lab, Rule Lab...).

## Approaches considered
- A. Slim the frame only (one nav, no sidebar, plain page headers). Quick, but pages still overlap.
- B. Four sections (Practice, Exams, Learn, Progress), merge overlapping pages, new homes. Chosen by the owner.
- C. Rebuild every page. Too risky for working exams and scoring; little gain over B.

## Chosen design (B), staged; each stage is shippable alone
1. **Frame.** One navigation: Practice (small menu), Exams, Learn, Progress, More. No left sidebar. Plain page headers
   (no uppercase label, no filler tagline). Phone menu uses the same list.
2. **Home.** Signed in: a single "Continue practice" action, then two suggestions. Signed out: one sentence, two buttons,
   four short benefits.
3. **Sections.** One landing page each for Practice, Exams, Learn, Progress; overlapping pages become tabs or filters; old
   URLs redirect.
4. **Copy pass.** Short plain text, no groups-of-three feature lists.

## Goals / non-goals
Goals: fewer choices on screen, one obvious next step, no dead ends, nothing that reads as generated.
Non-goals: new features, new colours, fonts or decorations, changes to exams, scoring, Pro, credits, or the database.
Anti-goal: a pretty redesign where students still cannot find practice.

## Constraints
Exam screens, locks and question pools are not touched. Seasonal looks stay in Competitive only. Every update gets a bell
entry (the owner's standing rule), so stage 1 adds one. Publishing waits for the owner.
