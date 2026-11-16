# Hubs, membership, and launch setup

Implemented routes:

- `/teacher`: Teachers Hub with Educational/Social tabs, course publishing and enrollment, private files, homework with a course attachment, grading, student announcements, and an AI assistant bubble.
- `/student` (also available at `/classroom`): Student Hub with course discovery, enrollment by code, questions/replies, announcements/materials, homework submissions, and teacher feedback. Teachers explicitly opt in to listing a published course; private courses and join codes are not exposed through discovery.
- `/english` and `/math`: subject-specific exam shortcuts, resources, and filtered question banks. English includes all fourteen existing lessons.
- `/real-exams`: 600 free original non-adaptive practice combinations,100 Pro adaptive options, dated-paper availability and a personal Pro PDF shelf.
- `/december-outlook`: free editorial December 2026 preparation guidance based on the published SAT domains, not forecasts of unreleased questions.

Dark mode follows the system initially and can be changed using the sun/moon button. The choice is saved in the browser. Shared section links appear in the sidebar.

## Access rules

| Feature | Access |
| --- | --- |
| Subject hubs, lessons, question bank, non-adaptive practice tests, December outlook | Free |
| Teacher course tools and teacher social lounge | Teacher account |
| Teachers Hub AI assistant | Free teacher account, 3 requests per rolling 24 hours |
| Teacher social profile advice and creative content plans | Free teacher account; shares the same daily AI limit |
| Student AI coaching, review plans, generated drills | Pro, 3 requests per rolling 24 hours |
| Full/section adaptive Preplira mocks, short adaptive simulation, personal PDF shelf | Pro |

Supabase subscription records are read-only to browsers. Server functions check paid status before student AI and adaptive exam starts. Free non-adaptive practice does not need a subscription. No licensed dated live-exam papers have been added.

## Required before live use

1. Connect the intended Supabase project using the public variables and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` for local use. Do not overwrite the existing OpenAI key. In production, set server secrets in the hosting runtime.
2. Apply migrations `0000` through `0012` in order. Migrations `0008_teachers_hub.sql`, `0009_teacher_social_planner.sql`, and `0010_student_hub.sql` are registered in the migration journal. They add account roles, course publishing, announcements, private social profiles/content plans, atomic reviewed-draft publishing, course discovery, and course Q&A.
3. Account type is chosen at signup or once at first sign-in for older/untyped accounts. A database row stores the choice and browsers cannot update it. Existing course owners migrate to teacher accounts. Changing user metadata alone cannot promote a student. Creating a teacher account is self-service, not a certification or staff-admin role. Account-type corrections require an owner/admin action.
4. Keep the existing classroom bucket private. The migration creates a separate private `teacher-social` bucket. Files are limited to 15 MB; assistant attachments are limited to 3 files and 15 MB combined. Only selected attachments are sent to OpenAI. Sorting sends file names and folder names only.
5. Configure Stripe Checkout, webhook, and billing portal using the existing Supabase Edge Functions. The supported plan remains $7.99 USD/month. Subscription changes must come from the trusted Stripe workflow, not browser metadata.
6. Add API credits to the OpenAI organization. Local dev reads the saved server key from `.env.local`; production requires `OPENAI_API_KEY` in hosting secrets. `OPENAI_MODEL` is configurable and defaults to the existing `gpt-6-astra` model. Free teacher requests also consume the owner's API credits. Keep that in the launch budget.
7. Test with a real teacher, a second teacher, a student, and a Pro student before publishing. Verify private files, course isolation, enrollment, submissions/feedback, and Stripe updates. This workspace has no Supabase credentials, so live shared accounts and uploads cannot be verified until it is connected.

## Exam sources and imports

The Social tab also supports Instagram, TikTok, YouTube, Facebook, LinkedIn, or another app's public profile URL, plus audience, brand voice, and goals. The free teacher AI creates advice and 3–5 suggested posts with hooks, captions, hashtags, calls to action, and carousel/video/image directions. Plans are saved privately and can be copied, downloaded, or marked as used outside Preplira. A profile URL does not authenticate the account, fetch analytics, or grant external publishing access. No social-app posting or scheduling is performed; that requires a separate provider-authorized integration.

The exam shelf now hosts 300 full-length, 150 English and 150 Math non-adaptive practice combinations for free, plus 100 Pro adaptive starting papers. These draw from a shared original question bank and clearly disclose cross-test repetition. FlashSAT and other provider directories were removed. English modules follow vocabulary, comprehension, conventions, transitions and notes ordering; Math includes Desmos and a formula sheet.

Dated 2025–2026 papers remain unavailable without a verified licensed source. Pro includes a personal browser-only PDF shelf for permitted imports; no official past-paper archive is represented as available. See [COMPETITIVE-SETUP.md](COMPETITIVE-SETUP.md) for current exam, competition, rewards, migrations0011–0012 and earned20% Stripe coupon configuration. The question bank still supports attributed original/licensed JSON imports up to200 questions/1MB on the local browser.

## Validation

`npm run test`, `npm run typecheck`, `npm run build`.

The database tests run migrations against embedded PostgreSQL with actual RLS roles. They cover student promotion attempts, teacher-only social data/storage, published enrollment, course isolation, private answer keys, idempotent publishing, cross-course attachments, and atomic file organization. UI tests exercise course creation, homework attachments, guarded roles, assistant errors, tabs, and explicit publishing.

`GENERATE_HUB_PREVIEW=1` while running `teacher-hub.test.tsx` exports a static, labeled fixture preview into ignored `.preview/teachers-hub.html`. It contains sample data only and does not bypass account access in the real application.
