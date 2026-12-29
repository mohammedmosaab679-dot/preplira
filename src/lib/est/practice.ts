import type { BankItem } from "@/lib/track-bank";
import type { TrackQuestion } from "@/lib/track-questions";

/**
 * A practice set of about `size` questions. Questions on one passage or matching list stay together
 * and in order, so a set can end a few questions over.
 */
export function estPracticeSet(
  items: readonly BankItem[],
  size: number,
  random: () => number = Math.random,
): TrackQuestion[] {
  const groups = new Map<string, TrackQuestion[]>();
  for (const { question } of items) {
    const id = question.passage?.id ?? question.id;
    groups.set(id, [...(groups.get(id) ?? []), question]);
  }
  const order = [...groups.values()];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  const set: TrackQuestion[] = [];
  for (const group of order) {
    if (set.length >= size) break;
    // A long passage would swamp a short set: take its first questions only.
    set.push(...group.slice(0, Math.max(5, size - set.length)));
  }
  return set;
}
