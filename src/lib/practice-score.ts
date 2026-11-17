/** Linear practice estimate for a single subject, rounded to the nearest 10. */
export function practiceSectionScore(correct: number, total: number): number {
  const accuracy = total > 0 ? Math.min(1, Math.max(0, correct / total)) : 0;
  return 200 + 10 * Math.round(60 * accuracy);
}
