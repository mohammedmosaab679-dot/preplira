import { LONG_COMPARISON_READING } from "./generated-reading-comparisons";
import type { ExamQuestion } from "./exam-bank";
import { LONG_READING_QUESTIONS, NEW_LONG_READING_QUESTIONS } from "./long-reading";
import { PUBLIC_DOMAIN_READING } from "./public-domain-reading";
import { MATH_MODULE_TWO_BANK, mathModuleTwoTraits } from "./math-module-two";
import { groupMathQuestions, mathFamilyId, mathFormNumber } from "./varied-math";

const longerReading = [
  ...LONG_READING_QUESTIONS,
  ...NEW_LONG_READING_QUESTIONS,
  ...LONG_COMPARISON_READING,
];
const literature = PUBLIC_DOMAIN_READING.filter((q) => q.skill === "Craft & Structure");

function expandGraphReading(question: ExamQuestion): ExamQuestion {
  if (question.figure?.kind !== "bars") return question;
  const [first, second, comparison] = question.figure.bars;
  if (!first || !second || !comparison) return question;
  const choices = [
    `The total at ${second.label} was ${second.value}, exceeding both the ${first.value} at ${first.label} and the ${comparison.value} at ${comparison.label}.`,
    `The total at ${comparison.label} was ${comparison.value}, which exceeded the ${first.value} at ${first.label}, a difference between those two sites.`,
    `Researchers recorded ${second.value} observations at ${second.label}, compared with ${first.value} at ${first.label}, a difference the researchers recorded during the same series of visits.`,
    `The totals at ${first.label} and ${comparison.label} were ${first.value + comparison.value} combined, representing the combined observations for those two locations over the study period.`,
  ];
  const answer = Number(question.answer);
  [choices[0], choices[answer]] = [choices[answer]!, choices[0]!];
  return {
    ...question,
    id: question.id + "-extended",
    difficulty: "advanced",
    passage:
      question.passage +
      " Their report uses the same definition of an observation at each location, so the totals describe comparable records. The researchers distinguish between two conclusions the graph might be used to evaluate. It can establish a ranking of the recorded totals directly. Establishing why the totals differ would require additional evidence about conditions at the sites. The report also cautions that a result from this schedule should not be treated as a year-round estimate.",
    choices,
  };
}

export function strengthenGeneratedReading(
  questions: ExamQuestion[],
  seed: number,
  order: (question: ExamQuestion) => number,
): ExamQuestion[] {
  const form = mathFormNumber(seed);
  const deck = longerReading.filter((_, i) => i % 2 === form % 2);
  let next = 0;
  return questions.map((question) => {
    if (question.figure) return expandGraphReading(question);
    if (/^(It was |In this poem|In this scene)/.test(question.passage)) {
      const entries = literature.filter((_, i) => i % 2 === form % 2);
      const excerpt = entries[Math.floor(form / 2) % entries.length]!;
      return {
        ...excerpt,
        id: question.id + "-literary-reviewed",
        passage: `In this scene from ${excerpt.source}, the narrator describes the following:\n\n${excerpt.passage}`,
      };
    }
    if (order(question) !== 1) return question;
    const candidate = deck[(Math.floor(form / 2) * 11 + next++) % deck.length]!;
    return { ...candidate, id: question.id + "-long-reviewed" };
  });
}

const multiStepMath = groupMathQuestions(
  MATH_MODULE_TWO_BANK.filter((q) => {
    const traits = mathModuleTwoTraits(q.id);
    return q.difficulty === "advanced" && traits?.introduced !== 10 && !/geometry/i.test(q.skill);
  }),
);

export function strengthenGeneratedMath(questions: ExamQuestion[], seed: number) {
  const form = mathFormNumber(seed);
  const result = [...questions];
  const usedFamilies = new Set<string>();
  const candidates = result
    .map((q, slot) => ({ q, slot }))
    .filter(({ q }) => q.difficulty !== "advanced" && !q.figure && !q.id.includes("-packet-"))
    .sort((a, b) => b.slot - a.slot);
  let replacements = 0;
  for (const { q, slot } of candidates) {
    const domain = multiStepMath.filter((family) => family[0]!.skill === q.skill);
    const families = domain.filter((_, i) => i % 2 === form % 2);
    for (let i = 0; i < families.length; i++) {
      const family = families[(Math.floor(form / 2) + replacements + i) % families.length]!;
      const familyId = mathFamilyId(family[0]!.id);
      if (usedFamilies.has(familyId)) continue;
      const formats = family.filter((candidate) => candidate.input === q.input);
      if (!formats.length) continue;
      const pick = formats[(form * 11 + slot * 3) % formats.length]!;
      result[slot] = { ...pick, id: q.id + "-step-reviewed" };
      usedFamilies.add(familyId);
      replacements++;
      break;
    }
    if (replacements >= 3) break;
  }
  const levels = { foundation: 0, standard: 1, advanced: 2 };
  return result.sort((a, b) => levels[a.difficulty] - levels[b.difficulty]);
}
