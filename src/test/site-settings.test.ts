import { beforeEach, describe, expect, it } from "vitest";
import {
  changeSettings,
  prefersReducedMotion,
  readSettings,
  scrollMotion,
  SETTINGS_SCRIPT,
} from "@/lib/site-settings";

const root = document.documentElement;

describe("site settings", () => {
  beforeEach(() => {
    localStorage.clear();
    root.className = "";
    delete root.dataset["text"];
  });

  it("applies and remembers reduced animation and text size", () => {
    changeSettings({ motion: "reduced", text: "large" });
    expect(root.classList.contains("reduce-motion")).toBe(true);
    expect(root.dataset["text"]).toBe("large");
    expect(prefersReducedMotion()).toBe(true);
    expect(scrollMotion()).toBe("auto");
    // The script in the page head restores both before the first paint.
    root.className = "";
    delete root.dataset["text"];
    new Function(SETTINGS_SCRIPT)();
    expect(root.classList.contains("reduce-motion")).toBe(true);
    expect(root.dataset["text"]).toBe("large");
    expect(readSettings()).toMatchObject({ motion: "reduced", text: "large" });
  });

  it("switches back off", () => {
    changeSettings({ motion: "reduced" });
    changeSettings({ motion: "system" });
    expect(root.classList.contains("reduce-motion")).toBe(false);
  });
});
