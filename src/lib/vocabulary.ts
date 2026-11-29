import { LAB_EVENT, readLabValue, writeLabValue } from "./training";
import { AUTHORED_WORDS } from "./vocab-questions";
import glossary from "./vocab-glossary.json";

export const VOCABULARY_KEY = "sel:vocabulary:v1";
export const WORD_GROUPS = [
  "Evidence & argument",
  "Certainty & nuance",
  "Change & influence",
  "Character & style",
  "Dictionary review",
] as const;
export type WordGroup = (typeof WORD_GROUPS)[number];
type Distractor = [meaning: string, why: string];
export type ContextWord = {
  id: string;
  group: WordGroup;
  meaning: string;
  sentence: string;
  clue: string;
  choices: { text: string; why: string }[];
  answer: number;
  dictionary?: boolean;
  partOfSpeech?: string;
};
const entries: [string, WordGroup, string, string, string, Distractor[]][] = [
  [
    "corroborate",
    WORD_GROUPS[0],
    "confirm with additional evidence",
    "To corroborate the witness’s account, the investigator located a second recording of the same event.",
    "A second recording provides independent support for an existing account.",
    [
      [
        "replace with a different explanation",
        "The account remains; the recording supports it rather than replaces it.",
      ],
      [
        "make more difficult to understand",
        "The new evidence confirms the account rather than obscures it.",
      ],
      [
        "criticize without evidence",
        "The investigator is locating evidence, not offering unsupported criticism.",
      ],
    ],
  ],
  [
    "substantiate",
    WORD_GROUPS[0],
    "support a claim with evidence",
    "The authors supplied measurements from three laboratories to substantiate their claim about the material’s strength.",
    "The measurements are evidence offered in support of the strength claim.",
    [
      ["make a claim less specific", "Supplying measurements adds support, not vagueness."],
      ["withdraw a claim", "The authors defend their claim rather than take it back."],
      ["repeat a claim more loudly", "The key action is supplying evidence, not repeating words."],
    ],
  ],
  [
    "refute",
    WORD_GROUPS[0],
    "show that a claim is false",
    "The newly dated manuscript helped refute the theory that the poem was written in the twentieth century: it already existed in 1840.",
    "An 1840 manuscript directly contradicts a twentieth-century origin.",
    [
      ["prove a theory correct", "The early date contradicts the theory; it does not verify it."],
      [
        "explain a theory in simpler language",
        "The evidence challenges the theory’s truth, not its wording.",
      ],
      ["avoid discussing a theory", "The date is used to address the theory directly."],
    ],
  ],
  [
    "concede",
    WORD_GROUPS[0],
    "acknowledge a point despite reluctance",
    "Although she defended the overall plan, the architect had to concede that the entrance was too narrow.",
    "Although signals a concession: she accepts a weakness while still supporting the plan.",
    [
      ["insist that an objection is false", "She accepts the objection about the entrance."],
      ["abandon the entire plan", "The text explicitly says she still defends the overall plan."],
      ["predict a future problem", "She acknowledges an existing flaw, not a possible future one."],
    ],
  ],
  [
    "underscore",
    WORD_GROUPS[0],
    "emphasize the importance of",
    "The repeated power failures underscore the need to replace the aging electrical system.",
    "Repeated failures make the need for replacement especially clear.",
    [
      ["reduce the importance of", "The failures make replacement more urgent, not less."],
      [
        "physically draw a line beneath",
        "Nothing is being written; underscore has a figurative meaning here.",
      ],
      [
        "provide an alternative to",
        "The failures emphasize a need rather than supply a replacement system.",
      ],
    ],
  ],
  [
    "spurious",
    WORD_GROUPS[0],
    "false or not genuine",
    "The supposed ancient coin proved spurious when an analysis revealed traces of a modern manufacturing process.",
    "A modern manufacturing process contradicts the claim that the coin is ancient.",
    [
      ["unusually valuable", "The analysis undermines authenticity; it does not establish value."],
      ["difficult to locate", "The coin has already been found and tested."],
      ["damaged through age", "The problem is modern manufacture, not wear over time."],
    ],
  ],
  [
    "tentative",
    WORD_GROUPS[1],
    "provisional and open to revision",
    "With only twelve observations available, the researchers described their conclusion as tentative and planned a larger study.",
    "Limited observations and plans for further study signal that the conclusion is not final.",
    [
      [
        "established beyond doubt",
        "The small sample is precisely why the researchers avoid certainty.",
      ],
      ["deliberately misleading", "Caution about evidence does not imply dishonesty."],
      [
        "irrelevant to the study",
        "The conclusion concerns the study; its certainty is what is limited.",
      ],
    ],
  ],
  [
    "plausible",
    WORD_GROUPS[1],
    "reasonable enough to be believable",
    "A change in ocean currents offers a plausible explanation for the temperature shift, although more data are needed to confirm it.",
    "The explanation is believable but not yet confirmed.",
    [
      ["certain to be correct", "The need for more data rules out certainty."],
      [
        "impossible to explain",
        "The text presents a reasonable explanation, not an impossibility.",
      ],
      ["unrelated to the evidence", "Ocean currents are proposed as a relevant explanation."],
    ],
  ],
  [
    "equivocal",
    WORD_GROUPS[1],
    "unclear or open to more than one interpretation",
    "The trial produced equivocal results: one measure improved, another declined, and neither change was statistically decisive.",
    "The mixed, inconclusive measures do not point clearly in one direction.",
    [
      [
        "consistently favorable",
        "One measure declined, so the results are not uniformly positive.",
      ],
      ["identical across all measures", "The two measures changed in opposite directions."],
      ["deliberately fabricated", "Unclear findings are not evidence of fabrication."],
    ],
  ],
  [
    "tenuous",
    WORD_GROUPS[1],
    "weak or insufficiently supported",
    "Because the argument relied on a single unverified anecdote, the connection it proposed remained tenuous.",
    "A single unverified anecdote provides weak support for the proposed connection.",
    [
      ["firmly established", "Unverified evidence cannot establish a firm connection."],
      ["unnecessarily complicated", "The issue is weak support, not complexity."],
      ["widely celebrated", "The text says nothing about popularity or praise."],
    ],
  ],
  [
    "nuanced",
    WORD_GROUPS[1],
    "attentive to subtle distinctions",
    "Rather than label the policy a complete success or failure, the historian offered a nuanced account of its different effects on different communities.",
    "Different effects on different communities require distinctions beyond a simple yes-or-no verdict.",
    [
      [
        "reduced to a single simple judgment",
        "The historian explicitly rejects a simple success-or-failure label.",
      ],
      [
        "limited to chronological facts",
        "The account distinguishes effects; it is not merely a timeline.",
      ],
      [
        "openly hostile toward the subject",
        "Attention to differences does not establish hostility.",
      ],
    ],
  ],
  [
    "ambivalent",
    WORD_GROUPS[1],
    "having mixed or conflicting feelings",
    "Leila was ambivalent about the promotion: she welcomed the new responsibilities but regretted having to leave her team.",
    "Welcomed and regretted show two conflicting feelings about the same change.",
    [
      [
        "completely indifferent",
        "She has strong positive and negative feelings, not an absence of feeling.",
      ],
      [
        "unable to understand the offer",
        "The conflict concerns her feelings, not her comprehension.",
      ],
      ["fully enthusiastic", "Regretting the move rules out unqualified enthusiasm."],
    ],
  ],
  [
    "mitigate",
    WORD_GROUPS[2],
    "make an effect less severe",
    "Trees cannot eliminate urban heat, but their shade can mitigate its effects on pedestrians.",
    "Cannot eliminate contrasts complete removal with a reduction in severity.",
    [
      ["remove completely", "The sentence explicitly says trees cannot eliminate the heat."],
      ["make more intense", "Shade reduces exposure; it does not intensify the heat."],
      ["measure with precision", "The text describes an effect of shade, not a measurement."],
    ],
  ],
  [
    "bolster",
    WORD_GROUPS[2],
    "strengthen or provide support for",
    "The discovery of additional nesting sites helped bolster the researchers’ estimate that the bird population was recovering.",
    "Additional nesting sites give the recovery estimate more support.",
    [
      ["weaken confidence in", "More nesting sites support recovery rather than undermine it."],
      [
        "replace with an unrelated idea",
        "The same estimate gains support; no unrelated idea appears.",
      ],
      ["conceal from other researchers", "Nothing in the passage suggests hiding evidence."],
    ],
  ],
  [
    "exacerbate",
    WORD_GROUPS[2],
    "make a problem worse",
    "Heavy traffic would exacerbate the bridge’s existing structural problems by placing additional stress on its supports.",
    "Additional stress worsens problems that already exist.",
    [
      ["solve permanently", "Added stress is harmful, not a solution."],
      [
        "make easier to detect",
        "The stated effect is extra structural stress, not improved detection.",
      ],
      ["prevent from beginning", "The problems already exist."],
    ],
  ],
  [
    "reconcile",
    WORD_GROUPS[2],
    "bring apparently conflicting things into agreement",
    "The scientist developed a model that could reconcile the two apparently contradictory measurements by accounting for differences in temperature.",
    "Accounting for temperature explains how both measurements can fit the same model.",
    [
      [
        "discard both measurements",
        "The model accommodates both measurements instead of throwing them out.",
      ],
      ["make the disagreement greater", "The model resolves the apparent contradiction."],
      [
        "repeat a measurement unchanged",
        "The important action is explaining the relationship between two results.",
      ],
    ],
  ],
  [
    "discern",
    WORD_GROUPS[2],
    "notice or distinguish something",
    "Only after examining the image under magnification could the conservator discern the faint signature beneath the varnish.",
    "Magnification makes a faint, previously unnoticed signature visible.",
    [
      ["remove from the surface", "The conservator identifies the signature; no removal occurs."],
      ["create a new version of", "The signature is already present beneath the varnish."],
      ["declare to be worthless", "Seeing the signature does not involve judging its value."],
    ],
  ],
  [
    "supplant",
    WORD_GROUPS[2],
    "take the place of",
    "As electric lighting became widespread, it began to supplant gas lamps in city streets.",
    "The newer lighting gradually takes over the role of the older lamps.",
    [
      ["make more expensive", "The text describes replacement, not a price change."],
      [
        "work alongside without replacing",
        "Supplant describes taking over the older technology’s role.",
      ],
      [
        "copy the appearance of",
        "The relationship is about function and replacement, not appearance.",
      ],
    ],
  ],
  [
    "pragmatic",
    WORD_GROUPS[3],
    "focused on practical results",
    "Instead of debating an ideal design for years, the council took a pragmatic approach and repaired the most dangerous crossings first.",
    "Immediate repairs to dangerous crossings favor useful action over an idealized debate.",
    [
      ["guided only by abstract ideals", "The approach prioritizes action over an ideal design."],
      ["unwilling to make any change", "The council does make changes: it repairs crossings."],
      [
        "concerned mainly with appearance",
        "Safety and immediate usefulness, not appearance, guide the decision.",
      ],
    ],
  ],
  [
    "austere",
    WORD_GROUPS[3],
    "plain and without decorative luxuries",
    "The room was austere, containing only a wooden bed, a desk, and unadorned white walls.",
    "Only essential furniture and unadorned walls signal a lack of decoration or luxury.",
    [
      ["lavishly decorated", "Unadorned walls and minimal furniture indicate the opposite."],
      ["difficult to enter", "The passage describes the furnishings, not access."],
      ["unusually noisy", "No sounds are described."],
    ],
  ],
  [
    "novel",
    WORD_GROUPS[3],
    "new or original",
    "The engineers proposed a novel cooling method that had never before been used in this type of battery.",
    "Never before been used directly signals a new approach.",
    [
      [
        "related to a fictional book",
        "Novel is an adjective describing a method here, not a noun naming a book.",
      ],
      ["long established", "The method has never been used in this setting."],
      ["certain to fail", "Newness does not determine whether the method will work."],
    ],
  ],
  [
    "pervasive",
    WORD_GROUPS[3],
    "spread widely throughout",
    "The influence of the printing press was pervasive, transforming education, religion, commerce, and political debate.",
    "Effects across four different areas show a wide-reaching influence.",
    [
      ["restricted to one narrow area", "The list explicitly spans several areas of society."],
      ["brief and quickly forgotten", "The passage describes breadth, not a short duration."],
      ["difficult to verify", "Specific examples of the influence are supplied."],
    ],
  ],
  [
    "anomalous",
    WORD_GROUPS[3],
    "different from the expected pattern",
    "Most sensors recorded a steady temperature, but one anomalous reading showed a sudden spike of forty degrees.",
    "One sudden spike stands apart from the otherwise steady readings.",
    [
      ["typical of the entire set", "The one spike contrasts with most sensors."],
      ["automatically more accurate", "An unusual reading is not necessarily a more accurate one."],
      ["too small to matter", "A forty-degree spike is not described as negligible."],
    ],
  ],
  [
    "impartial",
    WORD_GROUPS[3],
    "not favoring one side unfairly",
    "To keep the review impartial, the panel evaluated anonymous submissions without knowing which institution had produced each one.",
    "Removing institutional identities helps prevent favoritism.",
    [
      [
        "uninterested in the quality of work",
        "An unbiased review can still evaluate quality carefully.",
      ],
      ["designed to favor familiar institutions", "Anonymity prevents that form of favoritism."],
      ["completed without careful reading", "The text describes a fair process, not a rushed one."],
    ],
  ],
];
export const CONTEXT_WORDS: ContextWord[] = entries.map(
  ([id, group, meaning, sentence, clue, distractors], index) => {
    const answer = (index * 3 + 1) % 4;
    const choices = distractors.map(([text, why]) => ({ text, why }));
    choices.splice(answer, 0, { text: meaning, why: clue });
    return { id, group, meaning, sentence, clue, choices, answer };
  },
);

const vocabularyIds = new Set(CONTEXT_WORDS.map(({ id }) => id));
for (const word of AUTHORED_WORDS) {
  if (vocabularyIds.has(word.term)) continue;
  vocabularyIds.add(word.term);
  const clue = `${word.term} means “${word.meaning}.”`;
  const choices = word.distractors.map((other) => ({
    text: other.meaning,
    why: `This describes “${other.term}.”`,
  }));
  choices.splice(word.answer, 0, { text: word.meaning, why: clue });
  CONTEXT_WORDS.push({
    id: word.term,
    group: WORD_GROUPS[word.theme],
    meaning: word.meaning,
    sentence: word.context.replace("___", word.term),
    clue,
    choices,
    answer: word.answer,
  });
}

const partNames: Record<string, string> = { a: "Adjective", n: "Noun", r: "Adverb", v: "Verb" };
const glossaryByPart = new Map<string, string[][]>();
for (const entry of glossary) {
  const part = entry[1]!;
  const peers = glossaryByPart.get(part);
  if (peers) peers.push(entry);
  else glossaryByPart.set(part, [entry]);
}
for (const [index, [id, part, meaning, sentence]] of glossary.entries()) {
  if (!id || !part || !meaning || vocabularyIds.has(id)) continue;
  vocabularyIds.add(id);
  const peers = glossaryByPart.get(part)!;
  const used = new Set([meaning]);
  const choices = [];
  for (let offset = 0; choices.length < 3 && offset < peers.length; offset++) {
    const [other, , definition] = peers[(index * 37 + offset * 17) % peers.length]!;
    if (!other || !definition || other === id || used.has(definition)) continue;
    used.add(definition);
    choices.push({ text: definition, why: `This describes “${other}.”` });
  }
  const correct = { text: meaning, why: `One meaning of “${id}” is “${meaning}.”` };
  const answer = index % 4;
  choices.splice(answer, 0, correct);
  CONTEXT_WORDS.push({
    id,
    group: "Dictionary review",
    meaning,
    sentence: sentence ?? "",
    clue: correct.why,
    choices,
    answer,
    dictionary: true,
    partOfSpeech: partNames[part] ?? part,
  });
}
export type WordReview = {
  level: number;
  attempts: number;
  correct: boolean;
  reviewedAt: string;
  dueAt: string;
};
export type VocabularyProgress = Record<string, WordReview>;
export function validWordReview(value: unknown): value is WordReview {
  if (!value || typeof value !== "object") return false;
  const r = value as WordReview;
  return (
    Number.isInteger(r.level) &&
    r.level >= 0 &&
    r.level <= 5 &&
    Number.isInteger(r.attempts) &&
    r.attempts > 0 &&
    typeof r.correct === "boolean" &&
    typeof r.reviewedAt === "string" &&
    Number.isFinite(Date.parse(r.reviewedAt)) &&
    typeof r.dueAt === "string" &&
    Number.isFinite(Date.parse(r.dueAt))
  );
}
export function readVocabulary(): VocabularyProgress {
  const raw = readLabValue<unknown>(VOCABULARY_KEY, {});
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).filter(([id, record]) => vocabularyIds.has(id) && validWordReview(record)),
  );
}
export function nextWordReview(
  previous: WordReview | undefined,
  correct: boolean,
  confident: boolean,
  now = Date.now(),
): WordReview {
  const canAdvance =
    !previous || previous.level === 0 || now - Date.parse(previous.reviewedAt) >= 20 * 60 * 60000;
  const level = correct && confident ? Math.min(5, (previous?.level ?? 0) + Number(canAdvance)) : 0;
  const days = [1, 1, 3, 7, 14, 30][level]!;
  return {
    level,
    correct,
    attempts: (previous?.attempts ?? 0) + 1,
    reviewedAt: new Date(now).toISOString(),
    dueAt: new Date(now + (correct ? days * 86400000 : 10 * 60000)).toISOString(),
  };
}
export function saveWordReview(id: string, correct: boolean, confident: boolean) {
  if (!vocabularyIds.has(id)) return false;
  const progress = readVocabulary();
  return writeLabValue(VOCABULARY_KEY, {
    ...progress,
    [id]: nextWordReview(progress[id], correct, confident),
  });
}
export function wordSession(
  progress: VocabularyProgress,
  mode: "new" | "due",
  now = Date.now(),
  group = "All themes",
) {
  return CONTEXT_WORDS.filter(
    (w) =>
      (group === "All themes" || w.group === group) &&
      (mode === "new"
        ? !progress[w.id]
        : !!progress[w.id] && Date.parse(progress[w.id]!.dueAt) <= now),
  )
    .sort(
      (a, b) =>
        (progress[a.id] ? Date.parse(progress[a.id]!.dueAt) : 0) -
        (progress[b.id] ? Date.parse(progress[b.id]!.dueAt) : 0),
    )
    .slice(0, 5);
}
export function subscribeVocabulary(update: () => void) {
  window.addEventListener(LAB_EVENT, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(LAB_EVENT, update);
    window.removeEventListener("storage", update);
  };
}
