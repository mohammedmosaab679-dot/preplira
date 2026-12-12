import type { ExamQuestion } from "./exam-bank";

/**
 * Practice-only wording fixes. The shared subject–verb agreement questions end every sentence with a
 * fixed phrase ("reveals during the exhibition"), which leaves some keyed sentences incomplete. Exam
 * versions must regenerate exactly as students saw them, so those rows stay as they are and daily
 * training and the practice bank use a complete ending for each verb instead.
 */
const AGREEMENT_ENDINGS = [
  "on display in the museum",
  "published its findings in the latest report",
  "displayed in the museum",
  "a practical approach to the problem",
  "at the annual conference",
  "listed in the latest report",
  "where the caravans once stopped",
  "years of clinical testing",
  "to the museum’s permanent collection",
  "unchanged from year to year",
  "three species found only on the island",
  "widely from region to region",
  "across the valley at dusk",
  "how trading towns shifted over time",
  "from the eighteenth century",
  "in the latest report",
];

/** The noun that controls the verb, the nearby noun that does not, and the rule, one per row. */
const AGREEMENT_NOTES: [string, string, string][] = [
  ["collection", "manuscripts", "A collection is one group, so it takes a singular verb."],
  ["committee", "researchers", "A committee acting as one body takes a singular verb."],
  [
    "painting",
    "sketches",
    "With “neither … nor”, the verb agrees with the subject nearest to it, and that is “painting”.",
  ],
  ["Each", "solutions", "“Each” means one at a time, so it takes a singular verb."],
  ["series", "lectures", "A series is one set, so it takes a singular verb."],
  [
    "number",
    "internships",
    "“The number of” points to a single count, so it takes a singular verb.",
  ],
  ["map", "routes", "One map is the thing being described, so the verb is singular."],
  ["One", "treatments", "“One of the …” is about a single item, so the verb is singular."],
  ["book and article", "archive", "“Every” makes each item singular, so the verb is singular."],
  ["purpose", "discussions", "A single purpose takes a singular verb."],
  ["list", "species", "One list is the subject, so the verb is singular."],
  ["pattern", "rainfall", "One pattern is the subject, so the verb is singular."],
  ["sound", "whistles", "One sound is the subject, so the verb is singular."],
  ["analysis", "maps", "One analysis is the subject, so the verb is singular."],
  ["collection", "bowls", "One collection is the subject, so the verb is singular."],
  ["result", "tests", "One result is the subject, so the verb is singular."],
];

function agreementExplanation(question: ExamQuestion, index: number) {
  const note = AGREEMENT_NOTES[index];
  if (!note) return question.explanation;
  const [head, nearby, rule] = note;
  const [wrong, correct] = [question.choices[0], question.choices[1]];
  return (
    `The word that controls the verb is “${head}”, not “${nearby}”, which only belongs to the phrase that describes it. ${rule} ` +
    `So “${correct}” is correct and “${wrong}” would need a plural subject. ` +
    `The versions with a comma are wrong because a comma does not belong between a subject and its verb.`
  );
}

const fixed = new WeakMap<ExamQuestion, ExamQuestion>();

/** The same input always gives the same object, so ids resolve to the question the bank holds. */
export function practiceWording(question: ExamQuestion): ExamQuestion {
  const known = fixed.get(question);
  if (known) return known;
  const result = reword(question);
  fixed.set(question, result);
  fixed.set(result, result);
  return result;
}

/** Distractors that a careful student could defend are replaced by ones with a clear error (practice only). */
const DISTRACTOR_FIXES: Record<string, { choice: number; text: string }> = {
  // "and Oaxaca, Mexico, with its slow-roasted moles." was a defensible second answer.
  "rw-q-f195dfce": { choice: 0, text: "and Oaxaca, Mexico, are the slow-roasted moles." },
};

/**
 * Some generated punctuation questions put the next word inside every choice ("weather. Measuring")
 * but also leave it after the blank, so the finished sentence reads "Measuring measuring". When every
 * choice ends with the word that follows the blank, that word is dropped from the passage.
 */
function dropRepeatedWord(question: ExamQuestion): ExamQuestion {
  const after = /___\s+([A-Za-z’'-]+)/.exec(question.passage)?.[1];
  if (!after || question.choices.length !== 4) return question;
  const last = (choice: string) => /([A-Za-z’'-]+)\W*$/.exec(choice)?.[1]?.toLowerCase();
  if (!question.choices.every((choice) => last(choice) === after.toLowerCase())) return question;
  return { ...question, passage: question.passage.replace(/___\s+[A-Za-z’'-]+/, "___") };
}

function reword(original: ExamQuestion): ExamQuestion {
  const question = dropRepeatedWord(original);
  if (question !== original) return question;
  const fix = DISTRACTOR_FIXES[question.id];
  if (fix) {
    const choices = question.choices.map((choice, i) => (i === fix.choice ? fix.text : choice));
    return { ...question, choices };
  }
  const index = /^rw-agreement-(\d+)$/.exec(question.id)?.[1];
  const ending = index === undefined ? undefined : AGREEMENT_ENDINGS[Number(index)];
  if (!ending) return question;
  const passage = question.passage.replace(/___ [^_]*\.$/, `___ ${ending}.`);
  if (passage === question.passage) return question;
  return { ...question, passage, explanation: agreementExplanation(question, Number(index)) };
}
