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
