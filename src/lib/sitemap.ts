import { LESSONS } from "./lessons";
import { PRACTICE_GROUPS } from "./practice-groups";
import { canonicalUrl } from "./seo";

/** Public pages worth finding in search, in the order public/sitemap.xml lists them. */
export const SITEMAP_PATHS = [
  "/home",
  "/english",
  "/math",
  "/learn",
  ...LESSONS.map((lesson) => `/lesson/${lesson.slug}`),
  "/practice",
  ...PRACTICE_GROUPS.map((group) => `/practice/${group.slug}`),
  "/mock-exam",
  "/real-exams",
  "/full-test",
  "/diagnostic",
  "/december-outlook",
  "/vocab",
  "/desmos-practice",
  "/ai-chat",
  "/about",
  "/pro",
  "/ranks",
  "/privacy",
  "/terms",
  "/refund-policy",
];

export function sitemapXml(paths = SITEMAP_PATHS) {
  const urls = paths.map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
