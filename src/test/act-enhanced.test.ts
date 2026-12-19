import { expect, it } from "vitest";
import { actCompositeEstimate } from "@/lib/act-score";
import { ACT_ENGLISH_B } from "@/lib/act-english-b";
import { ACT_FORM_COUNTS, ACT_FORM_MINUTES } from "@/lib/act-forms";

it("uses enhanced ACT section lengths and standard time", () => {
  expect(ACT_FORM_COUNTS).toEqual({ english: 50, math: 45, reading: 36, science: 40 });
  expect(ACT_FORM_MINUTES).toEqual({ english: 35, math: 50, reading: 40, science: 40 });
});

it("rounds the three scaled scores once, whether or not Science was completed", () => {
  const english = { correct: 25, total: 50 };
  const math = { correct: 45, total: 45 };
  const reading = { correct: 27, total: 36 };
  const science = { correct: 0, total: 40 };
  expect(actCompositeEstimate({ english, math, science })).toBeNull();
  expect(actCompositeEstimate({ math, reading, science })).toBeNull();
  expect(actCompositeEstimate({ english, reading, science })).toBeNull();
  expect(actCompositeEstimate({ english, math, reading })).toBe(27);
  expect(actCompositeEstimate({ english, math, reading, science })).toBe(27);
});

function correctedPassage(id: string) {
  const set = ACT_ENGLISH_B.find((s) => s.id === id)!;
  return set.passage
    .paragraphs!.join(" ")
    .replace(/\[\[(\d+)\|([^\]]+)\]\]/g, (_, ref, original) => {
      const q = set.questions[Number(ref) - 1]!;
      return q.answer === 0 ? original : q.choices[q.answer]!;
    });
}

it("fits keyed edits into their full sentences", () => {
  expect(correctedPassage("eb-honeybee-dance")).toContain("in the dark hive, so the other bees");
  expect(correctedPassage("eb-hurricane-hunters")).toContain(
    "Flying through the eyewall, Soto grips",
  );
});
