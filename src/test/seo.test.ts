import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { canonicalUrl } from "@/lib/seo";
import { SITEMAP_PATHS, sitemapXml } from "@/lib/sitemap";

describe("search engine setup", () => {
  it("publishes the generated sitemap", () => {
    expect(readFileSync("public/sitemap.xml", "utf8")).toBe(sitemapXml());
  });

  it("lists only public, unique pages", () => {
    expect(new Set(SITEMAP_PATHS).size).toBe(SITEMAP_PATHS.length);
    for (const path of ["/", "/auth", "/dashboard", "/teacher", "/student", "/classroom"])
      expect(SITEMAP_PATHS).not.toContain(path);
    expect(SITEMAP_PATHS).toContain("/lesson/transitions");
  });

  it("gives each page its own canonical address", () => {
    expect(canonicalUrl("/english")).toBe("https://preplira.fyi/english");
    expect(canonicalUrl("/learn/?view=rules")).toBe("https://preplira.fyi/learn");
    expect(canonicalUrl("/")).toBe("https://preplira.fyi");
  });
});
