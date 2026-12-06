<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Publishing preplira.fyi

preplira.fyi is hosted on the owner's Cloudflare Worker `preplira`, **not** OpenAI Sites. Publishing to
Sites no longer updates the live site.

- Commit your work, then publish with `npm run deploy` (details in `CLOUDFLARE-DEPLOY.md`).
- Never put keys in committed files. Server secrets live in Cloudflare; deploy credentials live in `.env.local`.
- Keep Paymob off, and do not touch the email DNS records for preplira.fyi.

## Who owns what on the exams

Two AIs work on the exams. The owner decided the split; follow it even when a request seems to overlap.

| | Codex: difficulty | Claude: variety |
|---|---|---|
| Changes | difficulty labels, reasoning demand, how many hard questions each module gets | new questions and structures, how they are spread across tests, repeat checks |
| Must not change | how questions are spread across tests; removing questions from the pool | labels of existing questions; the easy/medium/hard mix of a module |

- **Locks:** `src/test/exam-locks.test.ts` runs before every publish and fails if difficulty, variety or a
  released version changes. If one fails, fix the work or stop and tell the owner. Never edit the test or
  loosen `src/test/exam-lock-limits.ts`; only the owner may approve that. Tightening a limit after a
  measured improvement also needs the owner's yes. Adding the fingerprint of a newly released version is fine.
- **New questions** (Claude) ship with a proposed label. Codex reviews the label before they are published.
- **Fewer usable questions** (Codex): if a relabel or rewrite makes the variety lock fail, do not force it
  through. Leave it unpublished and ask the owner to have Claude add replacements first.
- **Relabeling and rewriting:** never edit a shared question in place, because older versions select from the
  same pools. Apply the change only inside the new version, as `demandShapeV9` in `src/lib/v9-math.ts` does.
- **Every exam change is a new realism version.** Released versions must regenerate exactly, so they can be graded.
- **Take turns.** Only one AI works in this folder at a time. Start by reading `git log` and `git status`; if
  the tree has uncommitted work you did not make, stop and tell the owner. Finish by committing.
- **Both:** English stays hard and long with a mix of lengths; Math stays multistep and complex; both stay at
  real SAT level and scope. Content is original. Publish only when the owner says so.

## Running the loop without copy-paste

The owner asked that Claude hand work to Codex directly instead of through pasted messages.

- Claude finishes its part, commits, then starts Codex with the command-line tool, for example
  `codex exec -s workspace-write -o <report file> "<brief>"`. The brief names the version, the files Codex may
  change and the numbers that must not move, as in the pasted briefs before.
- Codex works alone in the folder while that command runs and writes its report. Its sandbox keeps `.git`
  read-only, so Codex leaves its changes uncommitted; Claude reviews them and commits them with Codex as the
  author. Claude does not edit files until Codex has finished.
- Claude then checks Codex's commit, fixes problems inside its own area, rates the result and stops for the
  owner. The owner still decides whether to publish.
- Codex starts only from a brief Claude writes for the owner's request. Neither AI starts the other in a loop
  that runs on by itself.

## Project skills (both AIs)

Preplira's working guides live in `.claude/skills/<name>/SKILL.md`. Claude loads them automatically.
Codex: before starting, read every guide whose topic matches the task, and follow it unless this file
says otherwise (this file wins). Claude's briefs to Codex name the guides that apply.

| Guide | Read it when the task touches |
|---|---|
| `preplira-question-validation` | checking items: answer keys, choices, SAT scope, repeats |
| `preplira-question-generation` | writing new questions or structures |
| `preplira-adaptive-exam` | module routing, timing, realism versions, exam locks |
| `preplira-score-estimation` | 200–800 scores, the dashboard estimate, calibration |
| `preplira-design-consistency` | any page, component or style |
| `preplira-database` | Supabase tables, migrations, policies, queries |
| `preplira-security-privacy` | server functions, auth, Pro, credits, uploads, student data |
| `preplira-seo` | titles, descriptions, sitemap, canonical links |
| `preplira-performance` | slow pages, bundle size, Worker limits |
| `preplira-ai-tutor` | AI prompts, answers, quotas |
| `preplira-release-check` | getting a change ready for the owner to publish |

## Saving usage (both AIs)

The owner wants both AIs to finish the same work with less usage.

- **Keep big output out of the chat.** If context-mode is available (`ctx_execute`, `ctx_search`), run
  commands whose output is long through it and print only the answer. Without it, pipe to `head`,
  `tail -n 20` or `grep -c`, and never print a whole question-bank file.
- **Search before reading.** Use `rg -n` with a narrow pattern, then read only the lines you need
  (`sed -n 120,180p`). The files in `src/lib/v*-*.ts` are very large.
- **Tests:** run the one test file you touched first (`npx vitest run src/test/<file>`), then the full
  suite and `src/test/exam-locks.test.ts` once at the end, with `| grep -E "Test Files|Tests |FAIL"`.
- **Typecheck once at the end** with `npx tsc --noEmit -p . 2>&1 | head`.
- **Formatting:** run Prettier only on files you changed, and do not reformat lines you did not edit in
  shared files such as `src/lib/exam-engine.ts`.
- **Reports stay short:** numbers, files changed, and what is left. No pasted code.
- **Claude's briefs** name the exact files to open, so Codex does not survey the repo.
