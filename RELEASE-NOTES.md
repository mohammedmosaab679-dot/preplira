# Learning rebuild · 10 October 2026

The video library, video embeds, social-video cards, resource accordion and search entry have been removed. The old `/videos` URL redirects to the lesson library.

Learn now contains 14 substantial Reading & Writing lessons. Every lesson has three teaching sections with concrete sentence examples, a four-step solving method, a quick reference, two common traps, two worked examples with step-by-step solutions, and two independent checks with hints and explanations for all four choices. The 56 original teaching and practice problems include scientific text, literary interpretation, argument analysis, grammar and numerical tables. Five new topics cover commas, verb forms, modifiers/comparisons, pronouns/possession, and text structure/purpose. All nine previous lesson URLs still work.

Math & Desmos also expands all four existing strategies with conceptual teaching, algebra verification, common traps, and a fresh independent problem with option-by-option explanations. The live graphing workspace remains beside the guided material.

A lesson can be newly marked complete after both independent questions have been answered correctly. Wrong answers reveal the deciding clue and explain every distractor, with a retry and a link back to the method. Passed checks resume on return. Existing completions are retained; malformed saved data is handled safely. Completion does not claim an official SAT score or mastery rating. Practice links identify the broader skill family rather than promising exact-topic filtering.

The original palette, logo, homepage hero, five-section main navigation, exam workspace and side Desmos calculator are retained. Learn’s filters keep the topics in one library. Lesson shortcuts, reference tables and native radio controls support smaller screens and keyboard use.

Validation: 95 automated tests across 15 suites, strict TypeScript and production build pass. Full-project tests include the learner flow, saved-check recovery, navigation, exam lifecycle and calculator state continuity. Direct visual browser inspection and live external services remain unavailable in this executor; no deployed-site or external-service verification is claimed.

The conversation preview also passes all 14 lesson journeys, 28 correct checks, wrong-answer retries, worked-solution disclosure, completion persistence, resource removal, Math practice, the practice-to-dashboard handoff and the side exam calculator.

See LEARNING-UPDATE.md for the content map and student flow.

---

# Navigation and calculator polish · 10 October 2026

The header now contains exactly five destinations: Dashboard, Learn, Practice, Exams and Classroom. The large Explore directory is removed. Related tools share a page: daily training/custom sets in Practice; overview/plan/revision in Dashboard; lessons/rules/Math/resources in Learn. Teacher Studio and Classroom are one workspace. Legacy URLs redirect without losing shared drill IDs; resource links expand their matching resource section.

The homepage retains its supplied logo, warm palette and original hero layout. Repeated full tools have been replaced by concise section handoffs. Page hierarchy, parent links, mobile menu, active navigation, resource sections, touch targets and daily-session handoffs have been refined.

Desmos now docks beside Math questions in the exam workspace, practice, previews and revision. It remains alive when collapsed or moving between questions and restores saved working on return. On smaller screens it starts collapsed and opens below the problem.

Validation: 86 automated tests, TypeScript and the production build pass. Tests exercise five-section navigation, hub switching, legacy URLs, shared question IDs, resource links, keyboard/mobile navigation and calculator state continuity. The interactive preview also completes the actual training/revision/plan/custom-drill/rule/resources journey and checks the side calculator in a Math exam.

Direct browser layout inspection is unavailable in this executor. Live authentication, payment, classroom services and external embeds have not been exercised; they require the existing project configuration. The preview omits external Desmos/video embeds, while the full project retains their real integrations.

---

# Connected learning release · 10 October 2026

The homepage palette, two-column hero, supplied logo, top navigation and exam workspace are retained. The student journey now connects recognition, practice, confidence and scheduled recall.

- Training Room selects a daily focus from recent answers, prioritizes fresh questions and varies level tags after enough observations. Students can choose a skill, set size and mode. Reading, multiple-choice Math and numeric Math all work.
- Question Bank supports text search, section/skill/level/history filters, persistent bookmarks, single-question practice and custom drills of up to 20 questions. Copying a drill link shares the same selected question IDs.
- Smart Revision collects missed questions and correct guesses, deduplicates repeats, asks for recall before explanation, keeps a student-written rule and schedules the next review. Confident recalls use 1, 3, 7, 14 and 30-day intervals; misses return in ten minutes. Existing detailed R&W practice records are supported.
- Rule Lab has interactive experiments for agreement, boundaries, modifiers and transitions. Its explanatory grammar examples are learning tools, not additional scored SAT questions.
- Study Plan works before login and builds a seven-day rhythm from observed skills and time budget. Training and mock-exam completion check themselves off; manual reading/reflection checks persist.
- Dashboard adds six-week activity, session accuracy, confidence and revision counts, plus CSV export. All figures come from actual user history.
- Every destination is available in grouped Explore navigation. Global Ctrl/Command+K search now works without opening Explore and includes focused lessons.

Validation: all 75 tests, TypeScript and the production Cloudflare build pass. Targeted lint for the new product code passes. Tests cover fresh-question selection, confidence, fractional responses, wall-clock timing, saved question collections, revision scheduling, legacy history, automatic plan checks, Rule Lab changes and global search navigation. The interactive preview was exercised through the actual components from Training to Revision, custom drills, Study Plan, Rule Lab, Dashboard and search.

Direct browser layout inspection is unavailable in this executor. The preview uses local session storage and omits external embeds; the full project retains the actual Desmos integration. Live authentication, account sync, AI calls, Stripe payments and authenticated classrooms require configured services and were not exercised in this release.

---

# Exam workspace update

Starting an exam now opens a focused testing workspace with fixed top and bottom controls, a centered countdown, and independently scrolling passage/question panes on desktop. Small screens stack passage and question in one scroll area. Site navigation, the homepage layout, original palette, and supplied logo are retained.

The workspace includes directions, reversible answer elimination, mark-for-review, question navigation with answered/unanswered/marked states, passage highlighting, per-question notes, a line reader, passage expansion, larger text, Desmos, and the math reference sheet. Browser fullscreen is optional and starts only when chosen. A hidden timer becomes visible for the final five minutes.

The last question leads to module review. Submission requires confirmation and reports unanswered/marked counts. Submitted modules close. Deadline expiry automatically submits and dismisses tools. The scheduled break has its own countdown and automatically starts Math. Save & exit records the exact question; the current module deadline continues.

Validation: TypeScript, all 49 tests, and the Cloudflare production build passed. Interaction tests verify the exam tools and complete sitting lifecycle. Direct browser layout inspection remains unavailable in this executor; no live external service, payment, or authenticated classroom check is claimed. The inline sample uses the actual exam components with local preview storage; the external Desmos embed is available in the full project.

---

# Product refinement release

## Design

The original warm paper, tomato, butter, moss and lilac tokens remain unchanged. The official book-and-cap logo and the homepage’s header, two-column hero, practice/resources sections, dark lesson band and footer remain the basis of the layout. The hero now includes a working example question instead of an undifferentiated stack of feature cards. Shared headers, consistent spacing, meaningful section hierarchy, restrained entrance/hover animations, focus styles and reduced-motion support improve consistency.

All 19 destinations are available through the responsive Explore menu. Primary navigation highlights Dashboard, Learn, Practice, Exam Center and Classroom. Search is available in Explore, with Ctrl/Cmd+K as a shortcut. Teachers have a dedicated Teacher Studio destination.

## Connected learning

- Guided lessons: nine worked examples, nine checks for understanding, saved completion, next-lesson links and practice handoffs.
- Practice: four skill families; selectable length; immediate-feedback and timed modes; complete option-by-option review.
- History: multiple saved sessions, legacy result migration, malformed-data handling, account result retrieval and bounded browser storage.
- Dashboard: observed skill accuracy, recent sessions, weakest-skill mission and a configurable study goal. There are no fabricated scores or testimonials.
- Mistake Lab: real missed-question queue, skill filter, retry interaction, explanations and review status. AI coaching remains available separately for configured signed-in accounts.

## Exams and math

- Full SAT (98 questions), Reading & Writing (54), and Math (44) modes with the appropriate timed-module schedule.
- Module 2 selection uses Module 1 answer-key performance.
- Answer/flag/note/highlight storage, save-and-exit, numeric fractions, per-question time tracking, module-submit review, bounded exam archives and replay.
- Official Desmos API embed replaces the homemade graphing interface. The old parser remains only as a utility covered by existing integrity tests.
- Math Lab provides four guided graphing strategies and a saved free-graphing space. Formula reference remains available.

## Teachers

Teachers can prepare original-question assignments, specify instructions/points/deadlines, preview the student view, and save reusable browser drafts. A logged-in class owner can load a draft into the existing permission-backed publishing form. Existing private file upload, class invitations, submissions and manual grading remain in the connected workspace.

## Validation and boundaries

Production build, strict TypeScript check and all 30 automated tests passed. The development homepage returned HTTP 200. A self-contained conversation preview built from the page components passed DOM interaction checks for the homepage question, lesson completion, practice-to-dashboard history, and assignment drafting. This preview has no live account connection and opens Desmos externally because external API scripts cannot run there.

Direct visual browser checks were blocked by the executor’s browser/localhost separation. Cloudflare’s production preview additionally requires network-interface enumeration unavailable in this executor. Live Supabase permissions, AI requests, payments and deployed Cloudflare behavior require configured services and have not been verified in this release.
