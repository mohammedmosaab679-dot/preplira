---
name: preplira-seo
description: How SEO is wired in the Preplira codebase (src/lib/seo.ts pageMeta/canonicalUrl/NO_INDEX, src/lib/sitemap.ts and public/sitemap.xml, route head() functions, __root canonical and og tags, robots.txt). Use when adding a public page, lesson or practice group, changing titles or descriptions, or fixing indexing of preplira.fyi in code. For auditing the live site or Search Console data, use the seo-audit plugin skills.
---

# SEO in the Preplira code

## Pieces

- `src/lib/seo.ts`: `SITE_URL` (https://preplira.fyi), `canonicalUrl(path)` (no query, no
  trailing slash), `pageMeta(title, description)` (title, description, og:title,
  og:description), `NO_INDEX` (`noindex, follow`).
- `src/routes/__root.tsx`: site-wide meta, `<link rel="canonical">` and `og:url` from the current
  path, default `preplira-share.png`.
- Each route: `head: () => ({ meta: pageMeta("…", "…") })`.
- `src/lib/sitemap.ts`: `SITEMAP_PATHS` (public pages, every `LESSONS` slug, every
  `PRACTICE_GROUPS` slug). `public/sitemap.xml` must equal `sitemapXml()`; `seo.test.ts` checks.
- `public/robots.txt`, Google verification file `google11ba86ad3f1ce21b.html` (leave it).

## Adding or changing a public page

1. `head` with `pageMeta`: title ≤ 60 chars, `… | Preplira`; description 120–160 chars that
   says what a student can do there ("Free Digital SAT Math practice…").
2. Add the path to `SITEMAP_PATHS`, then regenerate the static file:

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/tsx/dist/cli.mjs -e "import('./src/lib/sitemap.ts').then(m=>require('fs').writeFileSync('public/sitemap.xml', m.sitemapXml()))"
```

3. Signed-in or personal pages (dashboard, student, teacher, classroom, auth, exam sittings)
   get `NO_INDEX` and stay out of the sitemap.
4. One `<h1>` per page that matches the topic; lessons and practice groups need real text in
   the server-rendered HTML, not only after hydration.
5. Never claim to be official or affiliated with College Board; "Digital SAT practice" is fine,
   "official SAT" is not.

## Verify

```powershell
& "$env:LOCALAPPDATA/SAT-Lab-Preview/node-v22.16.0-win-x64/node.exe" node_modules/vitest/vitest.mjs run src/test/seo.test.ts src/test/public-exam-catalog.test.ts
```

Then load the page in the preview and confirm `document.title`, the canonical link and the meta
description in `read_page` or `javascript_tool`.
