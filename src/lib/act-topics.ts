/**
 * ACT practice topics: each question's fine-grained skill is placed in one broad topic, close to
 * the categories ACT reports. The first rule that matches wins; anything left goes to the last.
 */
export type ActPracticeArea =
  "english" | "math" | "reading" | "science" | "math1" | "math2" | "biology" | "chemistry";

type Rule = readonly [topic: string, pattern: RegExp];

const MATH: readonly Rule[] = [
  [
    "Statistics and probability",
    /statistic|probab|\bmean|median|mode\b|data|counting|permutation|combination|expected|sampl|spread|standard deviation|percentile|chart|frequency|survey|odds|distribution|binomial|overlapping|set intersection/i,
  ],
  [
    "Geometry and trigonometry",
    /geometr|trig|triangle|circle|angle|area|volume|perimeter|polygon|quadrilateral|solid|pythag|coordinate|distance|midpoint|similar|congruen|\barc|sector|radian|sine|cosine|tangent|law of|cone|sphere|cylinder|prism|reflection|rotation|ellipse|conic|vector|figure|sinusoid|amplitude|period|midline/i,
  ],
  [
    "Functions",
    /function|graph|domain|range|inverse|composition|exponential|logarithm|\blogs?\b|growth|decay|transform|sequence|series|polynomial|rational|asymptote|end behavior|limit|continuity|parametric|polar|variation/i,
  ],
  [
    "Number and quantity",
    /number|integer|fraction|decimal|percent|ratio|proportion|\brates?\b|unit|conversion|scientific notation|exponent|radical|root|complex|powers of i|matri|prime|factor|divisib|absolute|order of operations|estimat|round|digit|place value|multiple|remainder|modular/i,
  ],
  ["Algebra", /./],
];

const RULES: Record<ActPracticeArea, readonly Rule[]> = {
  english: [
    [
      "Production of writing",
      /transition|relevan|purpose|conclusion|introduc|organi|order|placement|sequence|\badd|delet|topic sentence|focus|support|main idea|logic|cohesion|structure/i,
    ],
    [
      "Knowledge of language",
      /concis|redundan|wordy|word choice|precision|diction|style|tone|register|formal|idiom|clarity|vague|exact/i,
    ],
    ["Usage and punctuation", /./],
  ],
  reading: [
    [
      "Craft and structure",
      /function|vocab|word|meaning|purpose|point of view|perspective|tone|structure|organi|technique|narrat|author|rhetor|figurative|style|claim/i,
    ],
    [
      "Integrating ideas",
      /visual|graph|table|chart|figure|compar|both passages|passage a|passage b|paired|evidence|argument|evaluat|synthes|integrat|connect|analogy/i,
    ],
    ["Key ideas and details", /./],
  ],
  science: [
    [
      "Scientific investigation",
      /design|method|procedure|control|variable|setup|hypothes|purpose of|experiment|measure|instrument|\btest|replicat|error|precision|sample|plan|investigation|reliab/i,
    ],
    [
      "Evaluating models and viewpoints",
      /model|viewpoint|evaluat|explain|explanation|scientist|student|theory|conflict|agree|support|claim|argument|inference|conclusion|assum|evidence/i,
    ],
    ["Interpreting data", /./],
  ],
  math: MATH,
  math1: MATH,
  math2: MATH,
  biology: [
    [
      "Experiments and data",
      /experiment|design|\bdata|sample|evidence|graph|variable|control|measure|microscop|method|working with numbers|lab safety|hypothes|theor/i,
    ],
    [
      "Genetics and evolution",
      /gene|genetic|dna|rna|nucleic|heredit|inherit|allele|pedigree|mutation|chromosom|meiosis|mitosis|cell cycle|evolution|selection|species|speciation|classification|kingdom|virus|fossil|phylogen|adaptation|biotech|breeding|clon|transcription|translation|protein synthesis|expression|early life/i,
    ],
    [
      "Ecology and organisms",
      /ecolog|ecosystem|population|communit|food|energy flow|cycles of matter|nutrient|biome|plants?\b|plant structure|animal|organs?\b|organism|homeostasis|immun|nerv|hormone|sense|health|disease|behavior|reproduc|digest|circulat|breath|bone|muscle|skin|kidney|waste|human/i,
    ],
    ["Cells and molecules", /./],
  ],
  chemistry: [
    [
      "Solutions, acids and equilibrium",
      /solution|solub|dissolv|salts? in water|dilut|concentrat|molarity|acid|\bbases?\b|\bph\b|buffer|titrat|equilibri|le ch|colligative|precipitat/i,
    ],
    [
      "Energy, gases and rates",
      /\bgas|pressure|kinetic|\brates?\b|enthalp|entrop|energy|heat|thermo|spontane|calorim|temperature|phase|changes of state|diffus|catalys|activation|electrochem|cell potential|redox|oxidation/i,
    ],
    [
      "Atoms, bonding and the periodic table",
      /atom|electron|orbital|periodic|\bions?\b|ionic|ioniz|isotope|nucle|bond|lewis|shape|polar|intermolecular|between molecules|light|spectra|quantum|configuration|groups and reactivity|metal/i,
    ],
    ["Reactions, measurement and lab skills", /./],
  ],
};

/** Topic names of one area, in order. */
export const actTopics = (area: ActPracticeArea) => RULES[area].map(([topic]) => topic);

/** Topic of a question in one area, from its skill. */
export function actTopicOf(area: ActPracticeArea, skill: string) {
  return RULES[area].find(([, pattern]) => pattern.test(skill))![0];
}

/** Subjects offered in ACT practice, with real-test pace in seconds per question. */
export const ACT_PRACTICE_AREAS: readonly {
  id: ActPracticeArea;
  name: string;
  test: "ACT 1" | "ACT 2";
  pace: number;
}[] = [
  { id: "english", name: "English", test: "ACT 1", pace: 42 },
  { id: "math", name: "Math", test: "ACT 1", pace: 67 },
  { id: "reading", name: "Reading", test: "ACT 1", pace: 67 },
  { id: "science", name: "Science", test: "ACT 1", pace: 60 },
  { id: "math1", name: "Math 1", test: "ACT 2", pace: 72 },
  { id: "math2", name: "Math 2", test: "ACT 2", pace: 72 },
  { id: "biology", name: "Biology", test: "ACT 2", pace: 71 },
  { id: "chemistry", name: "Chemistry", test: "ACT 2", pace: 71 },
];

export const getActPracticeArea = (id: string) => ACT_PRACTICE_AREAS.find((a) => a.id === id);
