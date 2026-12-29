# AI help across SAT, ACT, AP and EST

Date: 2026-12-29. Status: approved and built on 2026-12-29, not yet published.

**Changed after approval:** the owner asked for every SAT AI tool in ACT, AP and EST. Diagnostic analysis
(as Quick check), PDF practice and a subject-specific help mode in place of Desmos are therefore included,
and EST is accepted. Where this document says otherwise below, this note wins. Code: `src/lib/exam-ai/`,
`src/lib/exam-ai.functions.ts`, `src/components/track/ai/`.

## Summary

Students get the SAT section's main AI help in ACT and AP too, and in EST once that section exists.
All of it uses one monthly allowance.

**What a student will see**

- An **AI tutor** page in the ACT menu and the AP menu. It has four parts: Chat, Question help,
  Practice my mistakes and Study plan. One menu entry, not four.
- The page stays in the ACT or AP look and talks about that exam. An AP student picks a subject first.
- The same allowance ring as in SAT, with "Shared across SAT, ACT and AP".
- "Explain my mistake" stays where it is, under a missed question. A new "Practice this" button next
  to it opens the drill with that question filled in.
- SAT pages and SAT answers do not change.

**The allowance does not change**

| Plan | Allowance | Covers |
|---|---|---|
| Pro | 30 a month | Every AI tool, all exams together |
| Free | 20 a month | Chat only, all exams together |

This is already one counter per student. A long chat still counts as 2. The work here is to show it
in ACT and AP and to say clearly that it is shared.

**What it is for:** the owner asked for the SAT AI features in ACT, AP and EST with linked usage.
We take the reason to be that a student preparing for more than one exam should get the same help
everywhere on one plan.

## Approaches

1. **One set of AI tools that knows the exam (chosen).** Each exam and subject has a short profile:
   what is in scope, skill names, number of choices, allowed help modes. The tools read the profile.
   Adding EST means adding profiles. Trade-off: shared code must be tested against SAT so it stays
   the same.
2. **Separate copies for each exam.** Quick to start, but four versions of every fix, and the exams
   would drift apart.
3. **Only widen the chatbot.** Smallest change, but no drills, study plan or photo help, which is
   most of what was asked for.

The owner was shown 1 and 2 on 2026-12-29 with 1 recommended, and asked for this design.

## Features

| Feature | ACT | AP | Plan needed |
|---|---|---|---|
| Chat | All sections and ACT 2 subjects | All listed subjects | Free or Pro |
| Question help: hint, explain, check my work, photo | Yes | Yes | Pro |
| Explain my mistake | Already live | Already live | Pro |
| Practice my mistakes | Yes | Yes | Pro |
| Study plan | Yes | Yes | Pro |
| Free-response grading | No | Already live | Pro |

Staying SAT-only: the diagnostic analysis, turning a PDF into an exam, and the Desmos help mode.

## Build order

Each phase can be published alone, when the owner says so.

### Phase 1: Chat, question help and the allowance ring

No database change.

- New profile module, for example `src/lib/ai-exam-profile.ts`. A profile is found by exam (`sat`,
  `act`, `ap`, `est`) plus area (an ACT section or ACT 2 subject, or an AP subject slug). The server
  looks it up from validated ids; the browser never sends scope text.
- The AI exam type is separate from `Track` and `TRACKS`. Adding EST there would show it in the
  exam switcher before the section exists.
- `askAiTutor` and `askQuestionAssistant` accept an exam and area, defaulting to SAT. With the
  default, the SAT instructions sent to the model must be identical to today's.
- Routes `/act/ai` and `/ap/ai`, with the part in the address (`?tool=chat|question|mistakes|plan`).
  Parts that are not built yet are not shown. They reuse the existing chat and question components.
  Pages under `/ai-chat` or `/dashboard` would switch the student to the SAT look and menu.
- Both pages are private, so they get `NO_INDEX` and stay out of the sitemap.
- The allowance ring appears on both pages. Its tooltip and the Pro messages name the shared exams.
- `feature` names saved with usage stay as they are. The free plan check compares against `chat`,
  and the Pro messages are looked up by that name.

### Phase 2: Save ACT and AP results to the account

ACT and AP results are kept only in the browser today, and only as totals.

- New table `track_results` in the next free migration number (0030 at the time of writing).
  Columns: `id`, `user_id`, `exam`, `area`, `area_label`, `correct`, `total`, `seconds`, `items`
  (jsonb), `created_at`. The exam check allows `act`, `ap` and `est`, so EST needs no second change.
- It is not added to `study_results`. The SAT study plan uses the newest row there and the SAT
  history uses the newest 60, so ACT and AP rows would replace SAT ones.
- Row security: students read, insert and delete only their own rows. Index on
  `(user_id, exam, created_at desc)`. Rows go when the account is deleted. A size limit on `items`.
- Each item holds the skill and whether it was right. Missed questions also hold the question,
  choices, the pick, the key and a passage excerpt of up to 3,000 characters.
- Saving hooks into `finish` in `QuestionSet.tsx`, the one place these results are recorded. The
  browser copy is still saved first. If the account save fails, the student keeps the browser
  result and the test is not interrupted.
- Each result gets an id in the browser, so a retry cannot save it twice.
- "Clear" on the progress page deletes the account rows for that exam too, and says so.
- Older browser results are not uploaded. They are not tied to a user, so on a shared computer they
  could go to the wrong student.
- AP free-response answers are not saved.
- `routes/privacy.tsx` says that ACT and AP results are saved to the account.
- **Order:** the owner applies the migration, then the code is published.

### Phase 3: Practice my mistakes and Study plan

- **Mistakes:** lists recent missed questions from the account, newest first. The student picks one
  and asks for 2 to 5 new questions on the same skill. The server drops any question without the
  right number of different choices, or with an answer outside them.
- **Study plan:** built from the last 30 days for that exam. AP plans are for one subject. Skills are
  grouped by the existing ACT topics (`act-topics.ts`) and AP units (`ap-units.ts`), because the plan
  accepts at most 12 skills and the raw skill names are finer than that.
- With no saved results, both explain that they start after the first finished set and link to it.
  They do not use up an AI request.
- The hand-over from Question help to Mistakes includes the exam and area, so an ACT question cannot
  open in the SAT lab.

### EST

Its profile is written with the EST section, from the official 2026 specification. Until then EST is
not accepted by the server and not shown anywhere. The number of choices comes from the profile.

## Cases that need care

- **AP Computer Science:** today's filters reject requests and answers that contain code. For the two
  Computer Science subjects, code tied to a practice question is allowed. Unrelated coding is not.
  Every other subject keeps the filter.
- **AP Calculus:** the current question instructions refuse calculus and other exams. The AP profile
  allows calculus for the calculus subjects, and where the course uses it, as in Physics C.
- **ACT English:** these questions have no question text, only an underlined part of a passage. The
  underlined words and their sentence are turned into a full question before saving or sending.
- **Graphs and diagrams:** described in words with `describeFigure`. A question that needs a picture
  we cannot describe is not offered for a drill.
- **Free response in question help:** it can hint and check work, but scoring stays with the AP
  grader, so the two cannot give different scores.
- **Wrong exam:** a question from another exam gets a short message pointing to the right section.

## Safety

- Every tool still requires sign-in, checks Pro on the server and validates its input.
- Student text, passages and pictures are treated as data; instructions inside them are ignored.
- Hint mode never gives the answer.
- New AI entry points use a per-account rate limit like the existing ACT/AP tutor.
- The model and its settings do not change, so the cost of one request stays about the same.

## Not included

- Raising or splitting the allowance, or new prices.
- Changes to exams, difficulty labels or question banks.
- Changes to the SAT AI tools.
- Building the EST section, which has its own design.

## How it is checked

- Tests that SAT instructions are identical to today's when no exam is given.
- Tests that requests from different exams use the same allowance, that Free gets chat only, and that
  a student at the limit is stopped in every section.
- Tests for each case above, for row security in the migration, and for a failed account save.
- Existing AI, allowance, navigation and exam-lock tests still pass.
- Phone and desktop, light and dark, in ACT and AP.
- **Real AI check:** about 24 requests before publishing phase 1: 4 SAT, 8 ACT and 12 AP, including
  calculus, code, a hint, a photo and off-topic requests. These cost real AI credit, so approving
  this design also approves this check. Phase 3 needs its own check, agreed at that point.

## For the owner to know

- **Free chat has a limit for the whole site:** 100 a day across all free students. ACT and AP
  students will share it, so it may run out earlier in the day. Keep it for now and watch it. It can
  be raised in Cloudflare without a code change.
- **Unpublished questions:** this branch also contains the 100 new ACT questions (65329cb) that are
  not live. Publishing from here publishes them too, unless they are held back.
