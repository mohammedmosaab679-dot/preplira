import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TrackFigureView } from "@/components/track/TrackFigureView";
import type { EstPaper } from "@/lib/est/types";

const papers = Object.entries(
  import.meta.glob<{ PAPER: EstPaper }>("../lib/est/papers/*.ts", { eager: true }),
).map(([path, { PAPER }]) => ({ name: path.split("/").pop()!, PAPER }));

afterEach(cleanup);

describe("EST figures", () => {
  it.each(papers)("draws every figure in $name", ({ PAPER }) => {
    for (const { id, figure } of PAPER.passages) {
      if (!figure) continue;
      const { container } = render(<TrackFigureView figure={figure} />);
      expect(container.innerHTML, id).not.toMatch(/NaN|undefined/);
      const width = Number(container.querySelector("svg")!.getAttribute("viewBox")!.split(" ")[2]);
      if (figure.kind === "shapes")
        for (const label of container.querySelectorAll("text")) {
          // About 8.5 units a letter; labels are centered on x.
          const half = [...label.textContent!].length * 4.25;
          const x = Number(label.getAttribute("x"));
          expect(x - half, `${id}: "${label.textContent}" is cut off`).toBeGreaterThanOrEqual(0);
          expect(x + half, `${id}: "${label.textContent}" is cut off`).toBeLessThanOrEqual(width);
        }
      cleanup();
    }
  });
});
