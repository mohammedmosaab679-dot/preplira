import { STUDIES } from "@/lib/dynamic-exam";
import type { ExamQuestion } from "@/lib/exam-bank";

export function normalizedScenario(text: string) {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/\d[\d,.]*/g, "#")
    .replace(/\s+/g, " ")
    .trim();
}

const topics = STUDIES.map(({ group }) => group.toLowerCase());
export function examQuestionStudy(question: ExamQuestion) {
  if (question.section !== "rw") return undefined;
  const passage = question.passage.toLowerCase();
  return topics.find((group) => passage.includes(group));
}

const fingerprints = new Map<string, Set<string>>();
function shingles(text: string) {
  const existing = fingerprints.get(text);
  if (existing) return existing;
  const words = normalizedScenario(text).match(/[\p{L}#]+/gu) ?? [];
  const result = new Set<string>();
  for (let i = 0; i + 4 <= words.length; i++) result.add(words.slice(i, i + 4).join(" "));
  fingerprints.set(text, result);
  return result;
}

export function similarExamPassages(first: ExamQuestion, second: ExamQuestion) {
  if (first.section !== "rw" || second.section !== "rw") return false;
  const a = shingles(first.passage);
  const b = shingles(second.passage);
  if (Math.min(a.size, b.size) < 14) return false;
  const shorter = a.size <= b.size ? a : b;
  const longer = shorter === a ? b : a;
  let shared = 0;
  for (const item of shorter) if (longer.has(item)) shared++;
  return shared / shorter.size >= 0.67;
}
