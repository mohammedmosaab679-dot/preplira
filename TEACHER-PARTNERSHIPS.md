# Teacher partnerships and study workspace

## Navigation

The five main destinations remain Dashboard, Learn, Practice, Exams, and Classroom. Dashboard has a left sidebar for Overview, Study plan, Mistakes & recall, and Progress & backup. Supporting tools stay inside these destinations.

## Available without a student backend

- **School command center:** import `Student,Cohort,Skill,Correct,Total,Seconds` CSV data. Cohort is optional; anonymous student labels work. Results stay in browser memory and are cleared on leaving. The file is not uploaded. Weighted practice accuracy, cohort filters, teaching priorities, lesson links, question-pack links, and aggregate CSV exports use the imported data only.
- **Practice outlook:** an optional `Date` column (`YYYY-MM-DD`) enables a simple seven-day practice-accuracy trend projection after six qualifying days spanning two weeks. Each day needs five answers. This assumes comparable questions and continued conditions; it is not a standardized SAT score prediction.
- **Assignment drafts:** choose original questions, preview the student handout, save locally, and copy a practice-pack link. Links contain question IDs, not student records, answers, or classroom permissions.
- **Tutor profile drafts:** prepare a bio, qualifications, availability, subject, language, and rate. Local drafts are not published directory profiles.
- **Context vocabulary:** 24 original contexts with explained choices, search/themes, and spaced review. Immediate repetition does not inflate retention levels.
- **Weekly debrief:** distinguish confident mistakes and correct guesses. Trap profiles use recorded answers and explanation tags, with pattern reminders and follow-up lessons. They do not depend on an unconfigured external AI service.
- **Answer elimination:** cross out and restore practice choices. Crossing out a selected answer clears the selection.
- **Time-bank training:** initial allowances approximate section averages (71s R&W, 95s Math). After every three completed questions, accuracy of at least 80% reduces the next allowance by two seconds, capped at twelve seconds. Rules are visible.
- **Confidence practice:** each session starts with 20 virtual practice points. Stakes affect session points only, with no purchases, payouts, earned credits, or scaled score.
- **Progress backup:** validated imports merge sessions, lesson checks, recall notes, vocabulary, saved questions, and the study plan. Matching sessions deduplicate; newer reviews win. Credentials, teacher rosters, and active exams are excluded.

## Shared-account activation

The classroom implementation uses Supabase authentication and row-level security. Apply migrations `0000` through `0007`, then configure the public project URL/publishable key and server-only keys as described in `LAUNCH-GUIDE.md`. The inspected Cloudflare preview has only the ASSETS binding; student backend credentials were not configured for this update.

`0007_tutor_network.sql` adds owner-managed tutor profiles, reviewed directory listings, subject/language matching, private student introduction requests, tutor accept/decline controls, and realtime publication for existing classroom assignments, memberships, and submissions. Existing RLS still controls reads; only authorized class records are refetched after a change.

Profiles cannot self-verify. Column-level grants protect approval fields, and editing a reviewed profile invalidates its approval. Introduction requests are visible only to their student and tutor. Submitting a tutor profile does not grant access to student records. An authorized platform operator can approve a reviewed profile through a trusted database workflow:

```sql
UPDATE public.tutor_profiles
SET verified_at = now(), listing_state = 'published'
WHERE user_id = '<reviewed-auth-user-uuid>';
```

Never expose a service-role key in frontend code. Tutor and classroom shared-account workflows cannot be verified end to end until the backend and migrations are connected. Empty states are intentional; no fake rosters or tutor profiles are inserted. No introductions or invitations were sent during implementation.

Cross-school principal authorization and school tenancy require a separate access model before production. The browser CSV command center provides cohort analysis without granting global access to private classrooms. The platform does not expose unrelated personal practice history or claim to track gaze or millisecond-by-millisecond behavior.

## Exam library and rehearsal

The Exam Center links to eight official College Board practice bundles (Tests 4–11): paper, scoring guide, and answer explanations. All 24 links were resolved from the current official catalog on 2026-10-16. These are nonadaptive practice PDFs, not dated live-exam releases. A historical index records SAT Weekend sittings from March 2025 through October 2026; digital SAT QAS/SAS are not available.

Sources:

- https://satsuite.collegeboard.org/practice/practice-tests/paper
- https://satsuite.collegeboard.org/scores/sending-sat-scores/additional/score-verification
- https://satsuite.collegeboard.org/media/pdf/digital-sat-calendar.pdf
- https://counselors.collegeboard.org/media/pdf/AP-SAT-Dates.pdf
- https://satsuite.collegeboard.org/scores/score-release-dates

The two-minute rehearsal includes a preparation checklist, optional fullscreen, focus-change counts, a local camera mirror, and printable scratch-paper organizer. It does not lock the browser, record/upload video, infer posture, or predict official violations. Users can stop the camera and exit fullscreen. Actual test-day procedures remain governed by College Board and the test center.
