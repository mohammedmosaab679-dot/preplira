import { describe, expect, it, vi } from "vitest";
import { printExam } from "@/components/ExamPdf";

describe("printable exams", () => {
  it.each([
    ["full", 98, 4, false],
    ["rw", 54, 2, false],
    ["math", 44, 2, false],
    ["full", 98, 4, true],
  ] as const)("exports every module for %s (fresh %s)", (mode, count, modules, fresh) => {
    const doc = document.implementation.createHTMLDocument();
    Object.defineProperty(doc, "fonts", { value: { ready: Promise.resolve() } });
    const popup = { document: doc, print: vi.fn(), closed: false } as unknown as Window;
    printExam(popup, "Practice <script>alert(1)</script>", mode, 1, fresh);
    expect(doc.querySelectorAll("article")).toHaveLength(count);
    expect(doc.querySelectorAll("section")).toHaveLength(modules);
    expect(doc.querySelector("script")).toBeNull();
    expect(doc.querySelector("h1")?.textContent).toContain("<script>");
    expect(doc.body.textContent).not.toContain("Correct answer");
    expect(doc.querySelector("button")?.textContent).toContain("Save as PDF");
    expect(doc.querySelector(".print-watermark")?.textContent).toBe("Preplira");
    expect(doc.querySelector(".print-watermark")?.getAttribute("aria-hidden")).toBe("true");
    expect(doc.querySelector("style")?.textContent).toContain("position:fixed");
  });
});
