# Publishing preplira.fyi to Cloudflare

The production site runs on a Cloudflare Worker named `preplira` in the owner's Cloudflare account (the
same account that registers `preplira.fyi`). It moved off OpenAI Sites on 2026-11-28; publishing to Sites
no longer updates preplira.fyi. Claude and Codex both publish with:

```sh
npm run deploy
```

## What `npm run deploy` does

1. Refuses to publish if tracked files have uncommitted changes. **Commit first**, so neither agent
   ships the other's half-finished work.
2. Runs the typecheck and the full test suite (`--skip-tests` to skip).
3. Builds the site and runs `scripts/prepare-sites-build.mjs`, which refuses to package secrets or
   private files. The output in `dist/` is the same artifact OpenAI Sites publishes.
4. Uploads `dist/` with `wrangler deploy --config wrangler.production.jsonc`, labelled with the commit.

`npm run deploy -- --dry-run` does everything except the upload.

## Rules

- Never put keys in `wrangler.production.jsonc` or any committed file. Server secrets live in Cloudflare
  under Workers > preplira > Settings > Variables and Secrets.
- Deploy credentials (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) live only in `.env.local`, or log in
  once with `npx wrangler login`.
- The Worker's secrets are `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
  `OPENAI_API_KEY`, `OPENAI_MODEL`, `PUBLIC_SITE_URL` and `PREPLIRA_USERNAME_NAMESPACE`. The username key
  also lives in `.env.local`; changing it locks out username-only accounts unless they are re-keyed.
- `preplira.fyi` is attached as a custom domain in `wrangler.production.jsonc`, so deploys keep it attached.
- Keep Paymob keys unset; Paymob stays off.
- Do not touch the Resend email DNS records (`send.mail`, `rsend.mail`, `resend._domainkey.mail`) or `_dmarc`.
- A bad publish can be rolled back in Cloudflare: Workers > preplira > Deployments.
- The private preview Worker (`the-sat-english-lab`, behind Cloudflare Access) is separate and unchanged.
