import { describe, expect, it } from "vitest";
import { actPracticePool, actTopicQuestions, buildActSet } from "@/lib/act-practice";
import { ACT_PRACTICE_AREAS, actTopicOf, actTopics } from "@/lib/act-topics";

describe("ACT practice by topic", () => {
  it.each(ACT_PRACTICE_AREAS.map((a) => a.id))(
    "%s: every topic has questions, and sets do not repeat early",
    (area) => {
      const pool = actPracticePool(area);
      expect(new Set(pool.map((q) => q.id)).size).toBe(pool.length);
      const counts = actTopics(area).map((topic) => actTopicQuestions(area, topic).length);
      for (const [i, n] of counts.entries())
        expect(n, actTopics(area)[i]).toBeGreaterThanOrEqual(12);
      expect(counts.reduce((a, b) => a + b, 0)).toBe(pool.length);
      for (const topic of [null, ...actTopics(area)]) {
        const items = actTopicQuestions(area, topic);
        if (topic) for (const q of items) expect(actTopicOf(area, q.skill)).toBe(topic);
        // Questions on one passage stay next to each other.
        const firstAt = new Map<string, number>();
        items.forEach(
          (q, i) => q.passage && !firstAt.has(q.passage.id) && firstAt.set(q.passage.id, i),
        );
        items.forEach(
          (q, i) =>
            q.passage &&
            expect(i - firstAt.get(q.passage.id)!).toBeLessThan(
              items.filter((x) => x.passage?.id === q.passage!.id).length,
            ),
        );
        for (const size of [5, 7, items.length]) {
          const round = Array.from(
            { length: Math.ceil(items.length / Math.min(size, items.length)) },
            (_, k) => buildActSet(items, k, size),
          )
            .flat()
            .slice(0, items.length);
          expect(new Set(round.map((q) => q.id.replace(/^act-practice-q\d+-/, ""))).size).toBe(
            items.length,
          );
        }
        for (const q of items) {
          expect(new Set(q.choices).size, q.id).toBe(q.choices.length);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.choices.length);
        }
      }
    },
  );
});
