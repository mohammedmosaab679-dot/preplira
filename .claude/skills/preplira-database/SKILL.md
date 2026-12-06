---
name: preplira-database
description: Preplira's Supabase Postgres schema, migrations (drizzle/migrations 0000–0022), RLS policies, SECURITY DEFINER functions and query patterns from server functions. Use when adding or changing a table, column, index, policy or RPC, when a query is slow or hits RLS errors, or when reviewing database load from study_results, ai_requests, competition or credit tables. Never touches production data.
---

# Preplira database work

## Where things are

- Migrations: `drizzle/migrations/NNNN_name.sql`, numbered, plain SQL. Next file is `0023_…`.
  `drizzle/schema.ts` is a stub; the SQL files are the source of truth.
  `SUPABASE-SETUP.sql` is only for fresh projects; do not edit it to change the live database.
- Tables: profiles, account_roles, study_results, ai_requests, challenges, competition_rooms /
  players / papers, course_questions / replies, classroom_announcements, teacher_posts / replies /
  ai_drafts / content_plans / social_accounts, credit_rewards, user_rewards, reward_redemptions,
  practice_awards, referrals.
- Clients: browser `src/integrations/supabase/client.ts` (publishable key, RLS applies).
  Server `client.server.ts` exports `supabaseAdmin` (service role, bypasses RLS) and is only for
  `*.server.ts` / server functions after `requireSupabaseAuth` has set `context.userId`.

## Rules

1. **Production is off limits.** Do not run SQL against the live project (Supabase MCP
   `execute_sql`, `apply_migration`) unless the owner asks for that exact change in chat. Write
   the migration file; the owner applies it. Read-only inspection (`list_tables`, `get_advisors`)
   is fine.
2. Every new table: `ENABLE ROW LEVEL SECURITY`, explicit `GRANT`s, policies keyed on
   `auth.uid()`. Pattern: `0000` profiles, tightened in `0020_restrict_profile_reads.sql`.
3. `SECURITY DEFINER` functions must `SET search_path = public` and check the caller inside.
   Credits, rewards and tournament settlement change balances only through these functions,
   never by client `update`.
4. Migrations are additive and idempotent where possible (`IF NOT EXISTS`); never drop or
   rewrite a column that released code reads. Old exam versions still load saved sittings.
5. With the service role, always filter by `context.userId` yourself; RLS will not.

## Performance checklist

- Index every column used in `where`, `order by` or a policy (`user_id`, `created_at`,
  `room_id`). Composite `(user_id, created_at desc)` for history lists.
- Select named columns, not `*`; paginate history (`range`) instead of loading all
  `study_results`.
- Counting quotas (`ai_requests`, `monthly-ai-quota.server.ts`): prefer one RPC that checks and
  inserts atomically over read-then-write from the Worker.
- Policies that call functions per row: wrap `auth.uid()` as `(select auth.uid())`.
- After a change, run Supabase advisors (security and performance) and fix new findings.

## Verify

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/competitive-security.test.ts src/test/teacher-security.test.ts src/test/referrals.test.ts src/test/monthly-ai-quota.test.ts
```
