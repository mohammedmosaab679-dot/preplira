import type { ExamQuestion } from "./exam-bank";

type ConventionsItem = [
  passage: string,
  correct: string,
  distractors: [string, string, string],
  explanation: string,
];

const items: Array<(sample: number, year: number) => ConventionsItem> = [
  (n, year) => [
    `In ${year}, the restoration team inspected ${n} ceramic fragments from a riverside kiln. The fragments ___ that local potters fired some vessels more than once.`,
    "provide evidence",
    ["provides evidence", "providing evidence", "to provide evidence"],
    "The plural subject “fragments” needs the finite plural verb “provide.”",
  ],
  (n, year) => [
    `In ${year}, curators numbered ${n} shells on display. Before publishing a new catalog, ___ against the labels in the display cases.`,
    "the curators checked each entry",
    [
      "each entry gave the curators a check",
      "the display cases checked the curators",
      "there was a check by the labels",
    ],
    "The curators published the catalog, so they are the subject that must follow the opening modifier.",
  ],
  (n, year) => [
    `A ${year} survey recorded ${n} carvings on the walls of a single courtyard. The survey identified two recurring ___ leaf and a spiral.`,
    "designs: a",
    ["designs; a", "designs. a", "designs a"],
    "The complete clause can end with a colon introducing the two designs.",
  ],
  (n, year) => [
    `Librarians in ${year} digitized ${n} maps for an exhibition about river trade. Some of the maps show shipping ___ mark the locations of warehouses.`,
    "routes. Others",
    ["routes, others", "routes others", "routes: and others"],
    "A period separates the complete statements “Some of the maps show shipping routes” and “Others mark the locations of warehouses.”",
  ],
  (n, year) => [
    `The field team installed ${n} sensors in ${year} to track frost damage. The team delayed the next round of measurements ___ sensors needed replacement batteries.`,
    "because several",
    ["because, several", "because; several", "because. Several"],
    "“Because” introduces a reason that belongs with the main clause. The conjunction and its subject should stay together.",
  ],
  (n, year) => [
    `In ${year}, two artists collaborated on a mural made from ${n} painted tiles. The artists ___ a pattern that can be seen from the far end of the station.`,
    "arranged their tiles in",
    ["arranged they're tiles in", "arranged there tiles in", "arranged its tiles in"],
    "“Their” is the possessive pronoun that refers to both artists.",
  ],
  (n, year) => [
    `A report published in ${year} describes how a crew photographed ${n} signs along an old railway. The crew took each photo from the same ___ allowing later reviewers to compare lettering without correcting for changes in angle.`,
    "distance, thereby",
    ["distance; thereby", "distance. Thereby", "distance thereby,"],
    "A comma introduces “thereby allowing,” which explains the effect of taking each photograph from the same distance.",
  ],
  (n, year) => [
    `In ${year}, a museum prepared ${n} postcards reproducing drawings by its former director. The postcards ___ now sold in the museum shop.`,
    "are",
    ["is", "being", "to be"],
    "The plural subject “postcards” takes “are,” which completes the present-tense verb phrase.",
  ],
  (n, year) => [
    `In ${year}, surveyors logged ${n} hours observing a canal. They worked during the ___ the morning, and the afternoon, when traffic on the water was heaviest.`,
    "evening,",
    ["evening;", "evening:", "evening."],
    "The sentence lists three times of day, so a comma separates the first item from the second.",
  ],
  (n, year) => [
    `The lab started with ${n} pages of handwritten measurements from ${year}. After the scans were complete, technicians ___ the digital copies by the date each measurement was taken.`,
    "organized",
    ["organizing", "to organize", "will organize"],
    "The completed events are narrated in the past. “Organized” is the finite past-tense verb for “technicians.”",
  ],
  (n, year) => [
    `The ${year} inventory documented ${n} tools that once belonged to a print shop. Every tool on the upper shelves ___ an accession label identifying where it was found.`,
    "has",
    ["have", "having", "to have"],
    "“Every tool” is singular, even though “shelves” is plural, so the verb is “has.”",
  ],
  (n, year) => [
    `A ${year} assessment tracked ${n} rooftop gardens. The team measured the gardens during clear ___ measuring them during heavy rain would have required different equipment.`,
    "weather. Measuring",
    ["weather, measuring", "weather measuring", "weather: because measuring"],
    "A period separates the two complete clauses. The second explains why the study used clear conditions.",
  ],
];

const prompt =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";

export function hasPunctuationOnlyChoice(question: ExamQuestion) {
  return (
    question.section === "rw" &&
    (/conventions of Standard English/i.test(question.prompt) ||
      /convention|boundar|punctuation|grammar|standard english/i.test(question.skill)) &&
    question.choices.some((choice) => !/[\p{L}\p{N}]/u.test(choice))
  );
}

export function replacePunctuationOnlyChoice(question: ExamQuestion, seed: number, slot: number) {
  if (!hasPunctuationOnlyChoice(question)) return question;
  const form = Math.floor(Math.abs(seed) / 104729);
  const variant = (form + slot + (Math.abs(seed) % 104729)) % items.length;
  const sample = 24 + ((form * 37 + slot * 71 + (Math.abs(seed) % 104729)) % 900);
  const year = 1940 + ((form * 17 + slot + (Math.abs(seed) % 104729)) % 85);
  const [passage, correct, distractors, explanation] = items[variant]!(sample, year);
  const answer = (form + slot) % 4;
  const choices = [...distractors];
  choices.splice(answer, 0, correct);
  return {
    ...question,
    id: question.id + "-word-choice",
    passage,
    prompt,
    choices,
    answer: String(answer),
    explanation,
  };
}
