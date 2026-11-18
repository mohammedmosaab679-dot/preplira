import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { formatMathNotation } from "@/components/MathNotation";

it("renders slashes and division signs as stacked fractions without altering source character offsets", () => {
  const text = "Evaluate (x^2 + 1)/(x − 2) or 12 ÷ 3.";
  const html = renderToStaticMarkup(<div>{formatMathNotation(text)}</div>);
  const surface = document.createElement("div");
  surface.innerHTML = html;
  expect(surface.querySelectorAll(".math-fraction")).toHaveLength(2);
  expect(surface.querySelector(".math-fraction-top sup")?.textContent).toBe("2");
  expect(surface.textContent).toBe(text);
});

it("leaves URLs, dates, and written units alone", () => {
  const html = renderToStaticMarkup(
    <div>{formatMathNotation("https://example.com/a/b and 1/2/2026 at 25 km/h")}</div>,
  );
  expect(html).not.toContain("math-fraction");
});
