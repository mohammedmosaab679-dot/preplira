import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// A route file that exports anything besides `Route` cannot be split, so the whole file and
// everything it imports (the exam engine, question banks) loads on every page of the site.
// Shared page components belong in src/components/pages.
describe("page code loads only where it is used", () => {
  it("route files export only Route", () => {
    const offenders = readdirSync("src/routes")
      .filter((file) => file.endsWith(".tsx") && file !== "__root.tsx")
      .flatMap((file) =>
        [
          ...readFileSync(`src/routes/${file}`, "utf8").matchAll(
            /^export\s+(?!const Route\b)\S+\s+(\w+)/gm,
          ),
        ].map((match) => `${file}: ${match[1]}`),
      );
    expect(offenders).toEqual([]);
  });
});
