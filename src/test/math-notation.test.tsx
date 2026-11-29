import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { formatMathNotation } from "@/components/MathNotation";

it("renders conventional radicals and preserves the source offsets used by highlights", () => {
  const text = "The function is y=sqrt(36-(x-2)^2) and z=√(3+sqrt(x)).";
  const surface = document.createElement("div");
  surface.innerHTML = renderToStaticMarkup(<div>{formatMathNotation(text)}</div>);
  expect(surface.textContent).toBe(text);
  expect(surface.querySelectorAll(".math-radical")).toHaveLength(3);
  expect(surface.querySelector(".math-radicand sup")?.textContent).toBe("2");
});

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

it("renders fractions within an exponent and keeps thousands separators together", () => {
  const text = "704.20(1.001)^((x−4)/2) and 9/4,096";
  const html = renderToStaticMarkup(<div>{formatMathNotation(text)}</div>);
  const surface = document.createElement("div");
  surface.innerHTML = html;
  expect(surface.querySelector("sup .math-fraction-top")?.textContent).toBe("(x−4)");
  expect(surface.querySelectorAll(".math-fraction-bottom")[1]?.textContent).toBe("4,096");
  expect(surface.textContent).toBe(text);
});
