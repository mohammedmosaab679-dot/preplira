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
      const draw = () => render(<TrackFigureView figure={figure} />).container.innerHTML;
      expect(draw, id).not.toThrow();
      expect(draw(), id).not.toMatch(/NaN|undefined/);
    }
  });
});
