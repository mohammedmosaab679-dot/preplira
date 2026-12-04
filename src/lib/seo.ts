export const SITE_URL = "https://preplira.fyi";

/** The address search engines should treat as this page's own: no query, no trailing slash. */
export function canonicalUrl(pathname: string) {
  const path = pathname.replace(/[?#].*$/, "").replace(/\/+$/, "");
  return `${SITE_URL}${path}`;
}

/** Title, description and their social-card copies for one page. */
export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ];
}

/** For signed-in workspaces and the log-in page: keep them out of search results. */
export const NO_INDEX = { name: "robots", content: "noindex, follow" };
