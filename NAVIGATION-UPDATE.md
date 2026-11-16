# Organized release · 10 October 2026

The top navigation now has five sections. The large Explore directory has been removed. Tools live within the section where students need them, with one shared header and page title.

| Section | What belongs here |
| --- | --- |
| Dashboard | Overview, study plan, revision; a compact community area for challenges, standings and rewards |
| Learn | Lessons, Rule Lab, Math & Desmos, resources; test-day strategies and official tools share one shelf |
| Practice | Daily training and question bank/custom drills |
| Exams | Full SAT and section mocks, saved sittings, replays and links to shorter checks |
| Classroom | Student homework, materials, feedback and the teacher assignment workspace |

Teacher Studio and Classroom previously opened the same workspace; `/teacher` now redirects to `/classroom`. Mistake Lab and Smart Revision now share Dashboard → Revision, including the optional AI coach. Existing lesson, drill, bookmark, account and exam data is retained.

The homepage keeps the supplied logo, palette and two-column hero. Repeated diagnostic, video, reward and leaderboard blocks have been replaced by clear handoffs to their sections. Its lesson band shows four examples and a link to the complete library. Daily training has a simpler before/after handoff instead of repeating the same start action in several cards.

Desmos is docked beside Math questions in exams, drills, question previews and revision. Students can collapse it to give the question more room. The calculator stays mounted while collapsed and across questions in a sitting; working is saved to browser storage. On screens at or below 900 pixels it starts collapsed and opens below the question. Reference formulas remain a separate compact dialog.

Keyboard search starts with the five sections and reveals detailed tools and lessons when searching. The mobile menu has the same structure, closes with Escape and restores focus. Supporting pages highlight their parent section and offer a return link.

Validation and limits are recorded in RELEASE-NOTES.md. The conversation preview uses the actual page components with local session data; live account services and the external Desmos API are available in the full project rather than inside that preview.

## Existing links

- `/training` → `/practice?view=daily`
- `/question-bank?ids=…` → `/practice?view=bank&ids=…` (selection retained)
- `/revision` and `/mistake-lab` → `/dashboard?view=revision`
- `/review-plan` → `/dashboard?view=plan`
- `/rule-lab` → `/learn?view=rules`
- `/math-lab` → `/learn?view=math`
- `/tips` and `/exams` → the matching expanded section in `/learn?view=resources`
- `/videos` → `/learn` (video library removed)
- `/teacher` → `/classroom`

Detailed tools remain findable through Ctrl/Command+K without taking another top-level tab.
