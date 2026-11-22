import type { ExamQuestion } from "./exam-bank";

type Item = {
  passage: string;
  prompt: string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
};

const wordPrompt =
  "Which choice completes the text with the most logical and precise word or phrase?";
const purposePrompt =
  "Which choice best describes the function of the final sentence in the text as a whole?";

const words: Item[] = [
  {
    passage:
      "A coastal museum displayed both successful and failed attempts to restore a salt-damaged painting. By putting the test panels beside the finished work, the curators hoped to ______ the restoration process. Viewers could see why some colors had been left alone and why others had been carefully retouched.",
    prompt: wordPrompt,
    answer: "demystify",
    distractors: ["streamline", "replicate", "standardize"],
    explanation:
      "Showing the tests and the final work makes the reasoning behind the restoration easier to understand, which is what it means to demystify a process.",
  },
  {
    passage:
      "Early maps regularly place a footbridge at the same bend in the river. That agreement seems to ______ the claim that a crossing once stood there. However, the maps may all have copied a single survey, so the agreement cannot be treated as several independent observations.",
    prompt: wordPrompt,
    answer: "corroborate",
    distractors: ["reconcile", "complicate", "restate"],
    explanation:
      "The maps initially seem to support the claim. The second sentence qualifies the strength of that apparent support.",
  },
  {
    passage:
      "The first stage of the ventilation project targeted the school's warmest rooms. The measurements from those rooms are valuable, but staff cautioned that treating the results as typical of the entire building would ______ the improvement likely to occur elsewhere.",
    prompt: wordPrompt,
    answer: "overstate",
    distractors: ["isolate", "preserve", "obscure"],
    explanation:
      "The warmest rooms give the project more room for improvement. Applying those results to the whole building would exaggerate the typical improvement.",
  },
  {
    passage:
      "Conservator Mara Ko documented the marks beneath several coats of paint before cleaning an old stage backdrop. Some marks were quick repair notes from later crews. Ko chose to ______ them, reasoning that the backdrop's history included its years of use as well as its original design.",
    prompt: wordPrompt,
    answer: "retain",
    distractors: ["reproduce", "decipher", "standardize"],
    explanation:
      "Ko keeps the original repair marks because she considers them evidence of how the backdrop was used.",
  },
  {
    passage:
      "The restoration plan called for removing every patch of reeds from the reservoir. To ______ that recommendation, field researchers pointed out that the most densely packed reeds suppressed other plants but the smaller patches sheltered newly hatched fish.",
    prompt: wordPrompt,
    answer: "qualify",
    distractors: ["validate", "implement", "publicize"],
    explanation:
      "The researchers identify conditions under which removal would help and conditions under which it would hurt. Their finding limits the scope of the recommendation.",
  },
  {
    passage:
      "Certain pottery fragments from the inland site contain minerals common on the coast, leading one researcher to suggest the pots were traded inland. A second researcher argued that this evidence alone is ______, because the coastal minerals also occur in a smaller deposit near the inland site.",
    prompt: wordPrompt,
    answer: "inconclusive",
    distractors: ["inconsistent", "inaccessible", "inaccurate"],
    explanation:
      "The minerals can be accurately identified while still failing to decide between local production and trade.",
  },
];

const structure: Item[] = [
  {
    passage:
      "For years, a city judged its tree-planting program by counting the new trees alive at the end of each summer. Analyst Nura Hale added a check three winters after planting. In blocks near salted roads, many trees counted as summer successes were dead by the time of Hale's check.",
    prompt: purposePrompt,
    answer:
      "It illustrates how the timing of an evaluation can make an intervention appear more successful than it was.",
    distractors: [
      "It explains why the city originally scheduled its surveys for summer.",
      "It identifies how Hale determined which streets were exposed to road salt.",
      "It shows that a measurement taken after one summer reliably predicts survival in less exposed areas.",
    ],
    explanation:
      "The final sentence gives an example in which the short-term survey credited trees that did not survive in the longer run.",
  },
  {
    passage:
      "A collection lists the date when each letter left the sender's town. For a study of how quickly news traveled, Imran wanted to know when the letters reached their destinations. In several cases, a shopkeeper copied the letters into a ledger immediately on receipt, and the copies bear dates absent from the originals.",
    prompt: purposePrompt,
    answer: "It identifies a separate source that can supply dates needed for the study.",
    distractors: [
      "It explains why the listed departure dates can't be trusted.",
      "It describes a check Imran used to confirm the wording of the originals.",
      "It argues that ledger copies provide a better record of the contents of every letter.",
    ],
    explanation: "The ledger supplies evidence about receipt, the missing endpoint Imran needs.",
  },
  {
    passage:
      "Biologists expected a new feeding platform to draw more shorebirds to a small inlet. The count at the platform rose within days, but the count across the whole inlet hardly changed. Birds previously seen along the western bank were now gathering at the platform.",
    prompt: purposePrompt,
    answer:
      "It offers an explanation for why local and inlet-wide counts changed by different amounts.",
    distractors: [
      "It explains how researchers avoided counting each bird twice.",
      "It identifies a second location that drew additional birds into the inlet.",
      "It shows that the inlet-wide count increased before the platform was installed.",
    ],
    explanation:
      "The birds moved within the inlet, which can raise the platform count without raising the total.",
  },
  {
    passage:
      "Text 1\nA team testing reflective roofs reported that volunteers in treated apartment buildings used less electricity during the afternoon. The team concluded that the new coating could reduce demand at peak hours.\n\nText 2\nAn analyst noted that several treated buildings had unusually high vacancy during the study. She suggested comparing occupied units directly before attributing the decline to the coating.",
    prompt: "How would the analyst in Text 2 most likely respond to the conclusion in Text 1?",
    answer:
      "She would say the reported drop is consistent with the conclusion, but the occupancy difference leaves another explanation open.",
    distractors: [
      "She would say the decline must be caused by vacancy because untreated units were excluded from the study.",
      "She would treat the study as persuasive because vacancy affects treated and untreated buildings in exactly the same way.",
      "She would say that the authors used the wrong time of day to study peak electricity demand.",
    ],
    explanation:
      "Text 2 raises vacancy as a competing explanation and requests a comparison that addresses it.",
  },
  {
    passage:
      "Text 1\nA survey of neighborhood orchards found more bee species in orchards with flowering ground cover. The authors urged growers to leave that cover unmown throughout spring.\n\nText 2\nA trial in dry orchards compared mowing in early spring with mowing after the fruit trees flowered. The late mowing allowed bees to forage during flowering without a detectable decrease in soil moisture afterward.",
    prompt: "How does Text 2 most directly relate to the recommendation in Text 1?",
    answer:
      "It suggests a shorter period of leaving the cover unmown that preserves a benefit emphasized in Text 1.",
    distractors: [
      "It confirms that growers must leave the cover unmown for all of spring to protect bee foraging.",
      "It argues that the link between flowering ground cover and bee foraging disappears in dry orchards.",
      "It attributes the greater diversity of bee species in Text 1 entirely to soil moisture.",
    ],
    explanation:
      "Text 2 shows that waiting until after the flowering period can support foraging, without extending the practice through the whole season.",
  },
  {
    passage:
      "Text 1\nLiterary critic Salma Rees reads the unnamed narrator of a novel as a reliable guide. Although the narrator withholds some facts, she usually corrects her own accounts by the end of a chapter.\n\nText 2\nDavid Lin agrees that the narrator corrects factual mistakes. He argues, however, that in doing so she often leaves her initial guesses about other characters' motives intact, even when their actions contradict those guesses.",
    prompt: "Which point would both critics most likely agree on?",
    answer: "The narrator sometimes revises an earlier account to correct a factual detail.",
    distractors: [
      "The narrator's interpretations of other characters become dependable when she revises an account.",
      "The narrator's reliability is best measured solely by how quickly she corrects errors.",
      "Any information the narrator withholds is eventually supplied before the chapter closes.",
    ],
    explanation:
      "Both critics acknowledge factual corrections. They differ on what those corrections show about reliability.",
  },
];

function makeQuestion(item: Item, skill: string, index: number): ExamQuestion {
  const choices = [...item.distractors];
  const answerIndex = (index + Number(skill !== "Words in Context")) % 4;
  choices.splice(answerIndex, 0, item.answer);
  return {
    id: `older-craft-${index}`,
    section: "rw",
    skill,
    difficulty: index % 6 < 3 && index < 9 ? "standard" : "advanced",
    passage: item.passage,
    prompt: item.prompt,
    choices,
    answer: String(answerIndex),
    explanation: item.explanation,
    input: "choice",
  };
}

const vocabulary = words.map((item, index) => makeQuestion(item, "Words in Context", index));
const analysis = structure.map((item, index) =>
  makeQuestion(
    item,
    index < 3 ? "Text Structure and Purpose" : "Cross-Text Connections",
    index + words.length,
  ),
);

export function rotateOlderCraftQuestions(
  questions: ExamQuestion[],
  seed: number,
  moduleNumber: 1 | 2,
  advanced: boolean,
  order: (q: ExamQuestion) => number,
): ExamQuestion[] {
  const originalSeed = seed - (moduleNumber === 2 ? 21 : 0);
  const form = originalSeed % 104729 === 0 ? originalSeed / 104729 : Math.abs(originalSeed);
  // Preserve Module 2's long passages and Module 1's literary and visual questions.
  const reading = moduleNumber === 1;
  const replacement = reading
    ? analysis[form % analysis.length]!
    : vocabulary[(advanced ? 3 : 0) + (form % 3)]!;
  const slots = questions.flatMap((q, index) => {
    if (!reading) return order(q) === 0 ? [index] : [];
    return order(q) === 1 &&
      !q.figure &&
      !/literar|^(It was |In this poem|In this scene)/i.test(q.passage)
      ? [index]
      : [];
  });
  const slot = slots[form % slots.length];
  return questions.map((q, index) =>
    index === slot ? { ...replacement, id: q.id + "-" + replacement.id + "-reviewed" } : q,
  );
}
