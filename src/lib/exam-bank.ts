import { rotateOlderCraftQuestions } from "./older-craft-questions";
import { addExactMathPacket } from "./exact-math-packet";
import { strengthenGeneratedMath, strengthenGeneratedReading } from "./generated-module-review";
import { replacePunctuationOnlyChoice } from "./conventions-word-choices";
import { STUDENT_NOTES_BANK, VARIED_STUDENT_NOTES } from "./student-notes-bank";
import {
  PRIVATE_MATH_PACKET,
  rotatePrivateHardMath,
  rotatePrivateStudentNotes,
} from "./private-exam-rotation";
import { blendDynamicEnglish, blendDynamicMath } from "./dynamic-exam";
import { selectFreshModule } from "./fresh-exam";
import { LONG_READING_QUESTIONS, NEW_LONG_READING_QUESTIONS } from "./long-reading";
import { PUBLIC_DOMAIN_READING } from "./public-domain-reading";
import { HARD_READING_QUESTIONS } from "./extended-reading";
import { VOCAB_QUESTIONS } from "./vocab-questions";
import {
  addReviewedMathPacket,
  MATH_MODULE_TWO_BANK,
  selectDiagrammedGeometry,
  selectHardMathModule,
  selectVariedHardMathModule,
} from "./math-module-two";
import {
  groupMathQuestions,
  isMathGeometry,
  mathFamilyId,
  mathGeometryCount,
  mathHash,
  mathPaperQuestions,
} from "./varied-math";
import { buildMathVariants, mathVariantFamily } from "./math-practice-variants";
import { ALL_QUESTIONS, questionKey, type Question } from "./question-bank";

export type ExamSection = "rw" | "math";
export type Difficulty = "foundation" | "standard" | "advanced";
export type ExamFigure =
  | { kind: "image"; src: string; description: string }
  | {
      kind: "coordinate";
      xRange: [number, number];
      yRange: [number, number];
      plots: { points: [number, number][]; dashed?: boolean }[];
      dots?: [number, number][];
      shade?: { axis: "x" | "y"; value: number; positive: boolean };
      description: string;
    }
  | { kind: "bars"; title: string; bars: { label: string; value: number }[] }
  | {
      kind: "table";
      title: string;
      columns: string[];
      rows: { label: string; values: (string | number)[] }[];
    }
  | {
      kind: "scatter";
      xLabel: string;
      yLabel: string;
      points: [number, number][];
      slope: number;
      intercept: number;
      /** v22: horizontal gridlines every yStep, so a plotted value can be read exactly. */
      yStep?: number;
    }
  /** v22: bars over consecutive intervals [edges[i], edges[i + 1]); one count per interval. */
  | {
      kind: "histogram";
      title: string;
      xLabel: string;
      yLabel: string;
      edges: number[];
      counts: number[];
    }
  /** v22: values over time joined by segments; gridlines every yStep. */
  | {
      kind: "line";
      title: string;
      xLabel: string;
      yLabel: string;
      points: { label: string; value: number }[];
      yStep: number;
    }
  /** v22: one or more box plots (min, Q1, median, Q3, max) on a shared number line. */
  | {
      kind: "boxplot";
      title: string;
      axisLabel: string;
      axis: { min: number; max: number; step: number };
      boxes: { label: string; values: [number, number, number, number, number] }[];
    }
  | {
      kind: "right-triangle";
      vertical: string;
      base: string;
      hypotenuse: string;
      incircle?: true;
      altitudeSegments?: [string, string];
      /** v22: vertex letters at the top, the right angle, and the far end of the base. */
      vertices?: [string, string, string];
    }
  | { kind: "inscribed-square"; vertical: number; base: number }
  | { kind: "cone"; radius: string; height: string; slant: string; cutRatio?: number }
  | { kind: "square-pyramid"; side: string; slant: string }
  | { kind: "right-tetrahedron"; legs: [string, string]; height: string }
  | { kind: "rectangle"; length: string; width: string }
  | { kind: "sector"; radius: string; angle: number }
  | { kind: "circle"; radius: string }
  | { kind: "annulus-chord"; chord: string }
  | { kind: "chord-triangle"; centerBelowChord: boolean; radius: string; offsetRatio: number }
  | { kind: "triangle"; angles: [string, string, string] }
  | { kind: "parallel"; first: string; second: string }
  /** Triangle ABC with D on AB and E on AC, DE parallel to BC, AD/AB = ratio (v22). */
  | { kind: "triangle-parallel"; ratio: number }
  /** Equilateral triangle whose altitude is the shorter leg of a 30-60-90 triangle (v22). */
  | { kind: "linked-triangles"; side: string };
export type ExamQuestion = {
  choiceFigures?: ExamFigure[];
  diagramSourceId?: string;
  id: string;
  source?: string;
  sourceReferences?: { label: string; url: string }[];
  artwork?: string;
  figure?: ExamFigure;
  acceptedAnswers?: string[];
  section: ExamSection;
  skill: string;
  passage: string;
  prompt: string;
  underlinedText?: string;
  underlinedParts?: string[];
  choices: string[];
  answer: string; // MC: a choice index; SPR: normalized numeric response
  explanation: string;
  difficulty: Difficulty;
  input: "choice" | "number";
};

function reading(
  id: string,
  skill: string,
  passage: string,
  prompt: string,
  choices: string[],
  correct: number,
  explanation: string,
  difficulty: Difficulty = "standard",
): ExamQuestion {
  return {
    id,
    section: "rw",
    skill,
    passage,
    prompt,
    choices,
    answer: String(correct),
    explanation,
    difficulty,
    input: "choice",
  };
}

// Independently written practice questions, not questions reproduced from College Board exams.
const extraReading: ExamQuestion[] = [];
const subjects: [string, string, string, string][] = [
  ["A collection of rare manuscripts", "was", "were", "The head noun collection is singular."],
  ["The committee of researchers", "has", "have", "The head noun committee is singular."],
  [
    "Neither the sketches nor the completed painting",
    "is",
    "are",
    "The nearer subject painting is singular.",
  ],
  ["Each of the proposed solutions", "offers", "offer", "Each is singular."],
  ["The series of lectures on climate science", "begins", "begin", "Series is singular here."],
  ["The number of available internships", "is", "are", "The number is a singular subject."],
  ["A map of the ancient trade routes", "shows", "show", "Map is the singular subject."],
  ["One of the most promising treatments", "requires", "require", "One is the singular subject."],
  [
    "Every book and article in the archive",
    "belongs",
    "belong",
    "Every takes a singular verb here.",
  ],
  [
    "The purpose of the weekly discussions",
    "remains",
    "remain",
    "Purpose is singular despite the nearby plural noun.",
  ],
  [
    "The list of endangered plant species",
    "includes",
    "include",
    "List, not species, controls the verb.",
  ],
  ["The pattern of annual rainfall", "varies", "vary", "Pattern is singular."],
  ["The sound of distant train whistles", "echoes", "echo", "Sound is singular."],
  ["An analysis of three historical maps", "reveals", "reveal", "Analysis is singular."],
  ["The collection of ceramic bowls", "dates", "date", "Collection is singular."],
  ["The result of the recent soil tests", "appears", "appear", "Result is singular."],
];
subjects.forEach(([subject, correct, wrong, why], i) => {
  const uses = [
    "in the museum",
    "during the exhibition",
    "in the latest report",
    "at the annual conference",
  ][i % 4];
  extraReading.push(
    reading(
      `rw-agreement-${i}`,
      "Standard English",
      `${subject} ___ ${uses}.`,
      "Which choice completes the text according to Standard English conventions?",
      [wrong, correct, `${correct},`, `${wrong},`],
      1,
      why,
      i % 4 === 0 ? "foundation" : "standard",
    ),
  );
});
const transitions: [string, string, string, string, string][] = [
  [
    "The new telescope captured sharper images of distant galaxies.",
    "its larger mirror collected more light.",
    "Specifically,",
    "However,",
    "The second sentence specifies the reason for the improvement.",
  ],
  [
    "The initial trial yielded inconclusive results.",
    "the researchers repeated the experiment with a larger sample.",
    "Consequently,",
    "Similarly,",
    "A second trial follows as a result of the first.",
  ],
  [
    "Many insects thrive in warm climates.",
    "some species survive winters by entering dormancy.",
    "Nevertheless,",
    "Therefore,",
    "The second idea contrasts with the first.",
  ],
  [
    "The painter first worked mainly in watercolor.",
    "she began experimenting with oil paints.",
    "Later,",
    "For example,",
    "The text describes a chronological change.",
  ],
  [
    "The village installed rooftop solar panels.",
    "its reliance on imported electricity decreased.",
    "As a result,",
    "In contrast,",
    "The second event is an outcome of the first.",
  ],
  [
    "Some early dictionaries included only familiar words.",
    "modern dictionaries often document slang and regional expressions.",
    "By contrast,",
    "Likewise,",
    "Modern practice differs from the early practice.",
  ],
  [
    "A tide pool is exposed when the tide goes out.",
    "it becomes submerged again when the tide rises.",
    "Conversely,",
    "For instance,",
    "The two tidal conditions are opposite.",
  ],
  [
    "The archival letters revealed a previously unknown friendship.",
    "they helped historians establish a more precise timeline.",
    "Moreover,",
    "Instead,",
    "The second sentence adds another benefit.",
  ],
  [
    "The bridge was designed to withstand strong winds.",
    "engineers tested it in a wind tunnel.",
    "To that end,",
    "Nonetheless,",
    "The testing serves the stated design goal.",
  ],
  [
    "Several species migrate thousands of kilometers each year.",
    "the Arctic tern travels from one polar region to the other.",
    "For example,",
    "Otherwise,",
    "The Arctic tern illustrates the previous general claim.",
  ],
  [
    "Soil in the valley retains more moisture than soil on nearby slopes.",
    "crops in the valley often require less irrigation.",
    "Accordingly,",
    "Nevertheless,",
    "The farming difference follows from the soil difference.",
  ],
  [
    "Older maps indicated a single trade route through the mountains.",
    "recent archaeological discoveries suggest several alternative routes.",
    "However,",
    "Likewise,",
    "The new evidence disputes the earlier view.",
  ],
  [
    "The scientist expected the material to expand in heat.",
    "it contracted under the same conditions.",
    "Surprisingly,",
    "As expected,",
    "The observed result contradicts the expectation.",
  ],
  [
    "The orchestra rehearsed the piece for several weeks.",
    "its final performance was unusually coordinated.",
    "Consequently,",
    "By comparison,",
    "The coordinated performance is a plausible result.",
  ],
  [
    "The first translation retained the poem’s rhythm.",
    "the second prioritized the exact meanings of individual words.",
    "In contrast,",
    "In addition,",
    "The translations emphasize different priorities.",
  ],
  [
    "Several cities have introduced protected bike lanes.",
    "some have added secure bicycle parking near transit stations.",
    "Additionally,",
    "Nevertheless,",
    "The second measure adds to the first.",
  ],
];
transitions.forEach(([before, after, right, wrong, why], i) =>
  extraReading.push(
    reading(
      `rw-transition-${i}`,
      "Transitions",
      `${before} ___ ${after}`,
      "Which choice completes the text with the most logical transition?",
      ["In other words,", wrong, right, "Meanwhile,"],
      2,
      why,
      i % 3 === 0 ? "advanced" : "standard",
    ),
  ),
);
const vocabulary: [string, string, string, string][] = [
  [
    "Rather than make a quick decision, the committee conducted a ___ review of every proposal.",
    "thorough",
    "hasty",
    "They examine every proposal; the review is thorough.",
  ],
  [
    "The astronomer called the measurement ___ because independent observations produced nearly identical values.",
    "reliable",
    "erratic",
    "Reproducible measurements are reliable.",
  ],
  [
    "The engineer designed a ___ solution that worked under several different conditions.",
    "versatile",
    "fragile",
    "Working under many conditions makes the solution versatile.",
  ],
  [
    "The artist chose a deliberately ___ palette, using only two muted colors.",
    "restrained",
    "lavish",
    "A two-color muted palette is restrained.",
  ],
  [
    "Without independent evidence, the researcher described the conclusion as ___ rather than definitive.",
    "tentative",
    "certain",
    "Tentative means not yet settled.",
  ],
  [
    "The city’s new policy was ___: it addressed transportation, housing, and water conservation.",
    "comprehensive",
    "narrow",
    "Addressing many areas makes it comprehensive.",
  ],
  [
    "The historian sought to ___ the earlier theory by locating records that contradicted it.",
    "challenge",
    "affirm",
    "Contradictory records challenge a theory.",
  ],
  [
    "The curator used a ___ label so visitors could understand the artifact without specialized knowledge.",
    "lucid",
    "obscure",
    "Accessible explanations are lucid.",
  ],
  [
    "The team wanted to ___ the effect of sunlight by keeping every other condition constant.",
    "isolate",
    "ignore",
    "Controlling other variables isolates sunlight.",
  ],
  [
    "The structure remained ___ despite decades of exposure to wind and rain.",
    "intact",
    "fragmented",
    "Remaining undamaged means intact.",
  ],
  [
    "The professor encouraged students to ___ assumptions that appeared obvious but lacked evidence.",
    "scrutinize",
    "accept",
    "Checking assumptions carefully means scrutinizing them.",
  ],
  [
    "A ___ explanation accounts for all the reported results, not just the most convenient ones.",
    "coherent",
    "contradictory",
    "An explanation consistent with all data is coherent.",
  ],
  [
    "The painter hoped to ___ the sensation of movement through repeated diagonal lines.",
    "evoke",
    "conceal",
    "The lines are intended to evoke a sensation.",
  ],
  [
    "The historian described the document as ___ because it was written by someone who witnessed the event.",
    "firsthand",
    "speculative",
    "An eyewitness account is firsthand.",
  ],
  [
    "The scientist called the trend ___ after it continued in the same direction across five studies.",
    "consistent",
    "random",
    "Repetition across studies shows consistency.",
  ],
  [
    "The novel’s ending was intentionally ___, leaving two different interpretations possible.",
    "ambiguous",
    "explicit",
    "Multiple plausible interpretations make it ambiguous.",
  ],
];
vocabulary.forEach(([passage, correct, wrong, why], i) =>
  extraReading.push(
    reading(
      `rw-vocab-${i}`,
      "Words in Context",
      passage,
      "Which choice completes the text with the most logical and precise word?",
      ["irrelevant", "conventional", wrong, correct],
      3,
      why,
      i % 5 === 0 ? "advanced" : "standard",
    ),
  ),
);
const reasoning: [string, string, string, string][] = [
  [
    "In one neighborhood, a library extended weekend hours. In the following month, weekend visits rose 18%, while weekday visits remained stable.",
    "What finding is supported?",
    "Weekend library use increased after weekend hours were extended.",
    "The figures show an increase in weekend visits but do not establish broader causation.",
  ],
  [
    "Two varieties of wheat received the same amount of water, but one produced more grain in a shaded field.",
    "Which inference is best supported?",
    "The wheat varieties responded differently to the growing conditions.",
    "Equal watering and different yields permit this limited conclusion.",
  ],
  [
    "A museum surveyed visitors about its interactive exhibits. Most respondents said the exhibits helped them understand the topic.",
    "Which conclusion is justified?",
    "Most surveyed visitors reported that the exhibits improved their understanding.",
    "The result concerns survey responses, not an objectively measured learning effect.",
  ],
  [
    "At a coastal site, archaeologists discovered imported ceramics dated to three centuries before the previously accepted first trading settlement.",
    "What would the finding most directly suggest?",
    "Exchange networks may have reached the coast earlier than previously believed.",
    "Earlier imported ceramics challenge the established timeline.",
  ],
  [
    "After the city planted shade trees near three bus stops, sensors recorded lower afternoon temperatures at those stops than at nearby unshaded stops.",
    "Which claim does the evidence most directly support?",
    "The planted stops were cooler during the measured afternoons.",
    "The sensors compare measured temperatures; broader health claims would go beyond the evidence.",
  ],
  [
    "A small study found that hikers who used maps were faster to complete a route than hikers who did not. The groups had different levels of hiking experience.",
    "Which limitation is most important?",
    "Differences in experience could partly explain the completion-time gap.",
    "Experience is a plausible confounding variable.",
  ],
  [
    "A researcher reviewed 200 years of rainfall data and found that annual totals fluctuated widely, even though the long-term average was nearly unchanged.",
    "Which statement follows?",
    "A stable long-term average can hide substantial year-to-year variation.",
    "An average can be stable while individual values fluctuate.",
  ],
  [
    "The architect reduced a building’s window area and installed improved insulation. Energy use then fell.",
    "Why is a strong causal conclusion difficult?",
    "Both changes occurred, so their individual effects cannot be separated.",
    "Multiple simultaneous interventions prevent attribution to one change.",
  ],
  [
    "A botanist observed that a flower opens earlier on warmer mornings than on cooler mornings, but the observation did not control for sunlight.",
    "What further study would help?",
    "Compare opening times at different temperatures while holding sunlight constant.",
    "Controlling sunlight tests temperature more directly.",
  ],
  [
    "A historian found two letters describing the same ceremony. One was written during the event; the other was recalled fifty years later.",
    "Which comparison is reasonable?",
    "The contemporary letter may preserve details less affected by memory over time.",
    "A document written at the event is less reliant on distant recollection.",
  ],
  [
    "A city’s cycling rate increased after protected lanes were installed. Over the same period, the cost of driving rose.",
    "What makes attribution uncertain?",
    "Changes in driving costs may also have influenced cycling rates.",
    "Another simultaneous change is a plausible alternative explanation.",
  ],
  [
    "A language study found that speakers used one grammatical construction more often in interviews than in casual conversations.",
    "What conclusion is supported?",
    "The frequency of that construction varied by conversational context.",
    "Only context-specific usage was measured.",
  ],
];
reasoning.forEach(([passage, prompt, correct, why], i) =>
  extraReading.push(
    reading(
      `rw-reason-${i}`,
      "Information & Ideas",
      passage,
      prompt,
      [
        "The results prove the effect applies to everyone.",
        "No pattern was observed in the data.",
        correct,
        "The information establishes a universal causal law.",
      ],
      2,
      why,
      i % 4 === 2 ? "advanced" : "standard",
    ),
  ),
);

const legacy: ExamQuestion[] = ALL_QUESTIONS.map((q: Question, i: number) => ({
  id: `rw-${questionKey(q)}`,
  section: "rw",
  skill: q.skill,
  passage: q.passage,
  prompt: q.question,
  choices: q.options.map((o) => o.text),
  answer: String(q.answer),
  explanation:
    q.options[q.answer]?.why ?? "Review the relationship between the claim and the evidence.",
  difficulty: i >= ALL_QUESTIONS.length - 12 ? "advanced" : i % 6 === 0 ? "foundation" : "standard",
  input: "choice",
}));

const mathBank: ExamQuestion[] = [];
function addMath(
  id: string,
  skill: string,
  prompt: string,
  correct: number,
  why: string,
  difficulty: Difficulty,
  spr = false,
) {
  const answer = String(Number(correct.toFixed(5)));
  const distances = [2, -3, 5, -2, 3, 7];
  const distractors: string[] = [];
  for (const delta of distances) {
    const candidate = String(Number((correct + delta).toFixed(5)));
    if (candidate !== answer && !distractors.includes(candidate)) distractors.push(candidate);
  }
  const choices = spr ? [] : [distractors[0]!, answer, distractors[1]!, distractors[2]!];
  mathBank.push({
    id,
    section: "math",
    skill,
    passage: "",
    prompt,
    choices,
    answer: spr ? answer : "1",
    explanation: why,
    difficulty,
    input: spr ? "number" : "choice",
  });
}
for (let k = 1; k <= 12; k++) {
  const x = k + 2,
    a = 2 + (k % 5),
    b = 4 + k,
    c = a * x + b;
  addMath(
    `math-linear-${k}`,
    "Algebra",
    `If ${a}x + ${b} = ${c}, what is x?`,
    x,
    `Subtract ${b}, then divide by ${a}: x = ${x}.`,
    "foundation",
    k % 4 === 0,
  );
  addMath(
    `math-function-${k}`,
    "Advanced Math",
    `The function f(t) = ${a}t² − ${b}t + ${k} is defined for all real t. What is f(2)?`,
    a * 4 - b * 2 + k,
    `Substitute t = 2: ${a}·4 − ${b}·2 + ${k} = ${a * 4 - b * 2 + k}.`,
    "standard",
    k % 3 === 0,
  );
  addMath(
    `math-slope-${k}`,
    "Algebra",
    `A line passes through (${k}, ${2 * k + 1}) and (${k + 3}, ${2 * k + 7}). What is its slope?`,
    2,
    `Slope = change in y / change in x = 6/3 = 2.`,
    "foundation",
    k % 5 === 0,
  );
  addMath(
    `math-percent-${k}`,
    "Problem Solving & Data Analysis",
    `A jacket originally costs $${20 + k * 5}. Its price increases by 20%. What is its new price in dollars?`,
    (20 + k * 5) * 1.2,
    `Multiply the original price by 1.20.`,
    "standard",
    k % 4 === 1,
  );
  addMath(
    `math-geometry-${k}`,
    "Geometry & Trigonometry",
    `A right triangle has legs of lengths ${3 * k} and ${4 * k}. What is the length of its hypotenuse?`,
    5 * k,
    `The Pythagorean theorem gives √((${3 * k})² + (${4 * k})²) = ${5 * k}.`,
    "standard",
    k % 4 === 2,
  );
  addMath(
    `math-system-${k}`,
    "Algebra",
    `The system x + y = ${2 * k + 7} and x − y = ${3} has solution (x, y). What is x?`,
    k + 5,
    `Add the equations: 2x = ${2 * k + 10}, so x = ${k + 5}.`,
    "advanced",
    k % 4 === 3,
  );
  addMath(
    `math-average-${k}`,
    "Problem Solving & Data Analysis",
    `The mean of ${k + 2}, ${k + 6}, and z is ${k + 5}. What is z?`,
    k + 7,
    `The required total is 3(${k + 5}); subtract the other two values to get ${k + 7}.`,
    "standard",
    k % 5 === 0,
  );
  addMath(
    `math-polynomial-${k}`,
    "Advanced Math",
    `The expression (x − ${k})(x − ${k + 4}) is expanded. What is the coefficient of x?`,
    -(2 * k + 4),
    `The middle term is −(${k} + ${k + 4})x = −${2 * k + 4}x.`,
    "advanced",
    k % 3 === 2,
  );
}

// Original hypothetical study notes for rhetorical-synthesis practice.
const noteComparisons: [string, string, string, string][] = [
  [
    "two school gardens",
    "Garden North used raised beds and produced 42 kilograms of vegetables.",
    "Garden South used ground-level beds and produced 31 kilograms of vegetables.",
    "Garden North produced 11 more kilograms of vegetables than Garden South.",
  ],
  [
    "two library projects",
    "The Lakeside project added 24 weekend opening hours each month.",
    "The Hillcrest project added 12 weekend opening hours each month.",
    "Lakeside added twice as many weekend opening hours as Hillcrest.",
  ],
  [
    "two student-designed filters",
    "Filter A used sand and removed 80% of the visible particles in a test sample.",
    "Filter B used charcoal and removed 95% of the visible particles in an identical sample.",
    "In the test, Filter B removed a larger percentage of visible particles than Filter A.",
  ],
  [
    "two walking tours",
    "The River tour covered 3 kilometers and focused on local architecture.",
    "The Park tour covered 5 kilometers and focused on local trees.",
    "The River tour was shorter and emphasized architecture, while the Park tour emphasized trees.",
  ],
  [
    "two school archives",
    "The Cedar archive digitized 600 photographs in its first year.",
    "The Elm archive digitized 450 photographs in its first year.",
    "Cedar digitized 150 more photographs than Elm during the first year.",
  ],
  [
    "two reading programs",
    "Program Green offered six weekly meetings for groups of ten students.",
    "Program Blue offered six weekly meetings for groups of five students.",
    "Both programs ran for six weeks, but Program Blue used smaller groups.",
  ],
  [
    "two exhibition models",
    "Model East used recycled cardboard and cost 18 dollars to build.",
    "Model West used wood and cost 35 dollars to build.",
    "Model East cost less to build and used recycled cardboard rather than wood.",
  ],
  [
    "two transport surveys",
    "In Harbor School's survey, 45% of students walked to school.",
    "In Valley School's survey, 30% of students walked to school.",
    "The reported proportion walking to school was 15 percentage points higher at Harbor School.",
  ],
  [
    "two rehearsal schedules",
    "Group One rehearsed for 30 minutes on each of four days.",
    "Group Two rehearsed for 60 minutes on each of two days.",
    "Both groups rehearsed for a total of 120 minutes, distributed across different numbers of days.",
  ],
  [
    "two seed trials",
    "Trial A placed 50 seeds in direct light; 40 germinated.",
    "Trial B placed 50 seeds in shade; 30 germinated.",
    "More seeds germinated in Trial A than in Trial B, with the same starting number of seeds.",
  ],
  [
    "two art workshops",
    "Workshop One taught printmaking to twelve participants.",
    "Workshop Two taught ceramics to eight participants.",
    "Workshop One had more participants and taught printmaking, while Workshop Two taught ceramics.",
  ],
  [
    "two map projects",
    "The Canal map depicted the town in 1900 and included 18 named streets.",
    "The Station map depicted the town in 1950 and included 36 named streets.",
    "The later Station map included twice as many named streets as the Canal map.",
  ],
  [
    "two school magazines",
    "Magazine Pine published four issues containing 20 pages each.",
    "Magazine Birch published two issues containing 40 pages each.",
    "Both magazines published 80 pages in total, but Pine produced more issues.",
  ],
  [
    "two sound-recording projects",
    "Project Dawn recorded bird calls at sunrise in a city park.",
    "Project Dusk recorded bird calls at sunset in the same city park.",
    "The projects recorded bird calls in the same park at different times of day.",
  ],
  [
    "two water-use designs",
    "Design A used 10 liters of water per demonstration.",
    "Design B used 6 liters of water for the same demonstration.",
    "Design B used 4 fewer liters per demonstration than Design A.",
  ],
  [
    "two translation workshops",
    "Workshop East compared three translations of one poem.",
    "Workshop West compared three poems by one translator.",
    "Workshop East varied the translations of a single poem, while Workshop West varied the poems.",
  ],
];
noteComparisons.forEach(([topic, a, b, answer], index) => {
  const choices = [
    answer,
    "The notes establish that one project was superior in every possible respect.",
    "Neither project recorded any information about its activities.",
    "The two projects used identical methods and obtained identical results.",
  ];
  const position = index % 4;
  [choices[0], choices[position]] = [choices[position]!, choices[0]!];
  extraReading.push(
    reading(
      "rw-notes-" + index,
      "Rhetorical Synthesis",
      "While researching " +
        topic +
        ", a student has taken the following notes:\n• " +
        a +
        "\n• " +
        b,
      "The student wants to accurately compare the two examples. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
      choices,
      position,
      "The correct comparison directly combines the two recorded findings without adding unsupported judgments. " +
        answer,
      index % 3 === 0 ? "advanced" : "standard",
    ),
  );
});
const originalReading = [...legacy, ...extraReading];
const expandedLongReading = [...LONG_READING_QUESTIONS, ...NEW_LONG_READING_QUESTIONS];
const mathVariants = buildMathVariants();
const advancedMath = mathVariants.filter((q) => q.difficulty === "advanced");
const mathModuleOneFinish = [
  ["variant-math-parameter-system", "variant-math-inverse-shift"],
  ["variant-math-root-product", "variant-math-tangent-parameter", "variant-math-rational-root"],
  ["variant-math-circle-tangent", "variant-math-slope-area", "variant-math-weighted-percent"],
].map((families) => advancedMath.filter((q) => families.includes(mathVariantFamily(q.id))));
export const READING_BANK = [
  ...originalReading,
  ...STUDENT_NOTES_BANK,
  ...VARIED_STUDENT_NOTES,
  ...HARD_READING_QUESTIONS,
  ...expandedLongReading,
  ...PUBLIC_DOMAIN_READING,
  ...VOCAB_QUESTIONS,
].map((question, slot) => replacePunctuationOnlyChoice(question, 419, slot));
export const MATH_BANK = [...mathBank, ...mathVariants, ...MATH_MODULE_TWO_BANK];
export const ALL_EXAM_QUESTIONS = [...READING_BANK, ...MATH_BANK];
export const MATH_VARIANT_COUNT = mathVariants.length + MATH_MODULE_TWO_BANK.length;
export const BASE_EXAM_CONTENT = 10;
export const CURRENT_EXAM_CONTENT = 14;
export const WORD_CHOICE_DYNAMIC_CONTENT = 15;
export const WORD_CHOICE_NUMBERED_CONTENT = 16;
export const PACKET_NUMBERED_CONTENT = 17;
export const PACKET_DYNAMIC_CONTENT = 18;
export const LEGACY_DYNAMIC_EXAM_CONTENT = 11;
export const DYNAMIC_EXAM_CONTENT = 12;
export const REVIEWED_FREE_EXAM_CONTENT = 13;
export const LEGACY_FRESH_EXAM_CONTENT = 19;
export const FRESH_EXAM_CONTENT = 20;
export const REVISED_NUMBERED_CONTENT = 21;
export const REVISED_DYNAMIC_CONTENT = 22;
export type ExamContentVersion =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | typeof PACKET_NUMBERED_CONTENT
  | typeof PACKET_DYNAMIC_CONTENT
  | typeof BASE_EXAM_CONTENT
  | typeof WORD_CHOICE_DYNAMIC_CONTENT
  | typeof WORD_CHOICE_NUMBERED_CONTENT
  | typeof CURRENT_EXAM_CONTENT
  | typeof LEGACY_DYNAMIC_EXAM_CONTENT
  | typeof DYNAMIC_EXAM_CONTENT
  | typeof REVIEWED_FREE_EXAM_CONTENT
  | typeof LEGACY_FRESH_EXAM_CONTENT
  | typeof FRESH_EXAM_CONTENT
  | typeof REVISED_NUMBERED_CONTENT
  | typeof REVISED_DYNAMIC_CONTENT;
export const ADAPTIVE_HARD_CUTOFFS = {
  rw: { correct: 22, total: 27 },
  math: { correct: 18, total: 22 },
} as const;

export function cleanNumericAnswer(input: string): string {
  const value = input.trim();
  if (!value) return "";
  let n = Number(value);
  if (/^-?\d+(?:\.\d+)?\/-?\d+(?:\.\d+)?$/.test(value)) {
    const [a, b] = value.split("/").map(Number);
    n = b === 0 ? NaN : a! / b!;
  }
  return Number.isFinite(n) ? String(Number(n.toFixed(5))) : "";
}
export function isCorrect(q: ExamQuestion, answer?: string): boolean {
  if (answer === undefined || answer === "" || !q.answer) return false;
  if (q.input === "choice") return answer === q.answer;
  const cleaned = cleanNumericAnswer(answer);
  return (
    cleaned !== "" &&
    [q.answer, ...(q.acceptedAnswers ?? [])].some(
      (accepted) => cleanNumericAnswer(accepted) === cleaned,
    )
  );
}
function shuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}
const variedMathGroups = groupMathQuestions(MATH_BANK);

function selectStandardMathModule(moduleNumber: 1 | 2, seed: number, taken: Set<string>) {
  const seenFamilies = new Set([...taken].map(mathFamilyId));
  const ordered = shuffle(variedMathGroups, mathHash(seed)).sort(
    (a, b) =>
      Number(seenFamilies.has(mathFamilyId(a[0]!.id))) -
      Number(seenFamilies.has(mathFamilyId(b[0]!.id))),
  );
  const geometryCount = mathGeometryCount(seed, moduleNumber);
  const geometry = ordered.filter(([q]) => isMathGeometry(q!) && q!.difficulty === "standard");
  const basic = ordered.filter(([q]) => !isMathGeometry(q!) && q!.difficulty === "foundation");
  const standard = ordered.filter(([q]) => !isMathGeometry(q!) && q!.difficulty === "standard");
  const stretch = ordered.filter(
    ([q]) =>
      !isMathGeometry(q!) && q!.difficulty === "advanced" && q!.id.startsWith("variant-math-"),
  );
  const firstModule = moduleNumber === 1;
  const basicCount = (firstModule ? 4 : 6) + (mathHash(seed + 71) % 3);
  const stretchCount = firstModule ? 3 : 2;
  const foundations = basic.slice(0, basicCount);
  const main = [
    ...geometry.slice(0, geometryCount),
    ...foundations,
    ...standard.slice(0, 22 - stretchCount - geometryCount - foundations.length),
  ];
  const last = stretch.slice(0, stretchCount);
  const groups = firstModule
    ? [...shuffle(main, mathHash(seed + 193)), ...last]
    : shuffle([...main, ...last], mathHash(seed + 193));
  return mathPaperQuestions(groups, seed, taken);
}

const vocabularyTracks = [false, true].map((advanced) => {
  const pool = shuffle(
    VOCAB_QUESTIONS.filter((q) => (q.difficulty === "advanced") === advanced),
    advanced ? 211 : 107,
  );
  const lengths = advanced ? [13, 15, 17, 19] : [17, 19, 21, 23];
  let start = 0;
  return lengths.map((length) => {
    const track = pool.slice(start, start + length);
    start += length;
    return track;
  });
});

function selectVocabulary(moduleNumber: 1 | 2, seed: number, high: boolean, taken: Set<string>) {
  const tracks = vocabularyTracks[Number(high)]!;
  const paperSeed = moduleNumber === 2 ? seed - 21 : seed;
  const paper = paperSeed / 104729;
  if (Number.isInteger(paper) && paper > 0) {
    // Walk four tracks of different lengths so adjacent numbered papers never repeat a word.
    return tracks.map((track) => track[(paper * 4 + (moduleNumber - 1)) % track.length]!);
  }
  return shuffle(
    tracks.flat().filter((question) => !taken.has(question.id)),
    seed,
  ).slice(0, 4);
}
// Within each English module: vocabulary, comprehension, conventions, transitions, notes.
export function englishQuestionOrder(question: Pick<ExamQuestion, "skill">): number {
  const skill = question.skill.toLowerCase();
  if (/word|vocab/.test(skill)) return 0;
  if (/standard|convention|boundar|punctuation|grammar/.test(skill)) return 2;
  if (/transition/.test(skill)) return 3;
  if (/rhetoric|synthes|note/.test(skill)) return 4;
  return 1;
}
function selectHardMathForVersion(seed: number, taken: Set<string>, version: ExamContentVersion) {
  const questions = selectVariedHardMathModule(seed, shuffle, taken, version >= 10);
  return version >= 10 ? rotatePrivateHardMath(questions, seed, taken) : questions;
}

function selectStudentNotes(moduleNumber: 1 | 2, seed: number, taken: Set<string>) {
  const baseSeed = seed - (moduleNumber === 2 ? 21 : 0);
  const paper = baseSeed > 0 && baseSeed % 104729 === 0 ? baseSeed / 104729 : mathHash(baseSeed);
  const studyCount = STUDENT_NOTES_BANK.length / 4;
  const offset = 6 * paper + 3 * (moduleNumber - 1);
  const questions = Array.from({ length: 3 }, (_, slot) => {
    const position = (offset + slot) % STUDENT_NOTES_BANK.length;
    const study = position % studyCount;
    const goal = Math.floor(position / studyCount);
    return STUDENT_NOTES_BANK[4 * study + goal]!;
  });
  if (moduleNumber === 2 && paper % 3 === 0) {
    questions[2] = VARIED_STUDENT_NOTES[Math.floor(paper / 3) % VARIED_STUDENT_NOTES.length]!;
  }
  return rotatePrivateStudentNotes(questions, paper, moduleNumber, taken);
}

export function selectModule(
  section: ExamSection,
  moduleNumber: 1 | 2,
  seed: number,
  takenIds: string[],
  route: number | "hard" = 0,
  contentVersion: ExamContentVersion = CURRENT_EXAM_CONTENT,
): ExamQuestion[] {
  if (contentVersion === FRESH_EXAM_CONTENT || contentVersion === LEGACY_FRESH_EXAM_CONTENT) {
    const route2 = moduleNumber === 2 ? "hard" : route;
    const base = selectModule(section, moduleNumber, seed, takenIds, route2, BASE_EXAM_CONTENT);
    return selectFreshModule(
      section,
      moduleNumber,
      seed,
      base,
      englishQuestionOrder,
      contentVersion === LEGACY_FRESH_EXAM_CONTENT,
    );
  }
  const revised =
    contentVersion === REVISED_NUMBERED_CONTENT || contentVersion === REVISED_DYNAMIC_CONTENT;
  const packetDynamic =
    contentVersion === PACKET_DYNAMIC_CONTENT || contentVersion === REVISED_DYNAMIC_CONTENT;
  if (contentVersion === PACKET_NUMBERED_CONTENT || packetDynamic || revised) {
    const baseline = packetDynamic ? WORD_CHOICE_DYNAMIC_CONTENT : WORD_CHOICE_NUMBERED_CONTENT;
    const questions = selectModule(section, moduleNumber, seed, takenIds, route, baseline);
    if (section === "math") {
      const reviewed = packetDynamic
        ? questions.map((q) => {
            const prompt = q.prompt
              .replace(/A app\b/g, "An app")
              .replace(/([a-z])² \+ kx \+ m/g, "$1² + k$1 + m");
            return prompt === q.prompt ? q : { ...q, prompt, id: q.id + "-clean" };
          })
        : questions;
      return moduleNumber === 2 ? addExactMathPacket(reviewed, seed, route, revised) : reviewed;
    }
    const high = moduleNumber === 2 && (route === "hard" || route >= 22 / 27);
    if (!packetDynamic)
      return revised
        ? rotateOlderCraftQuestions(questions, seed, moduleNumber, high, englishQuestionOrder)
        : questions;
    const taken = new Set(takenIds);
    const vocab = selectVocabulary(moduleNumber, seed, high, taken);
    const notes = selectStudentNotes(moduleNumber, seed, taken);
    let nextNote = 0;
    const reviewed = questions.map((q, index) => {
      const selected =
        index < 4 ? vocab[index] : englishQuestionOrder(q) === 4 ? notes[nextNote++] : undefined;
      return selected ? { ...selected, id: q.id + "-varied-reviewed" } : q;
    });
    return revised
      ? rotateOlderCraftQuestions(reviewed, seed, moduleNumber, high, englishQuestionOrder)
      : reviewed;
  }
  if (
    contentVersion === CURRENT_EXAM_CONTENT ||
    contentVersion === WORD_CHOICE_DYNAMIC_CONTENT ||
    contentVersion === WORD_CHOICE_NUMBERED_CONTENT
  ) {
    const baseVersion =
      contentVersion === WORD_CHOICE_DYNAMIC_CONTENT
        ? DYNAMIC_EXAM_CONTENT
        : contentVersion === WORD_CHOICE_NUMBERED_CONTENT
          ? REVIEWED_FREE_EXAM_CONTENT
          : BASE_EXAM_CONTENT;
    const questions = selectModule(
      section,
      moduleNumber,
      seed,
      takenIds.map((id) => id.replace(/-word-choice$/, "")),
      route,
      baseVersion,
    ).map((question, slot) => replacePunctuationOnlyChoice(question, seed, slot));
    const cutoff = ADAPTIVE_HARD_CUTOFFS[section];
    const hard = moduleNumber === 2 && (route === "hard" || route >= cutoff.correct / cutoff.total);
    if (contentVersion !== WORD_CHOICE_DYNAMIC_CONTENT || !hard) return questions;
    return section === "rw"
      ? strengthenGeneratedReading(questions, seed, englishQuestionOrder)
      : strengthenGeneratedMath(questions, seed);
  }
  if (contentVersion === REVIEWED_FREE_EXAM_CONTENT) {
    if (
      section === "math" &&
      moduleNumber === 2 &&
      (route === "hard" ||
        route >= ADAPTIVE_HARD_CUTOFFS.math.correct / ADAPTIVE_HARD_CUTOFFS.math.total)
    ) {
      const math = selectVariedHardMathModule(seed, shuffle, new Set(takenIds));
      return addReviewedMathPacket(math, seed, route, PRIVATE_MATH_PACKET);
    }
    return selectModule(section, moduleNumber, seed, takenIds, route, BASE_EXAM_CONTENT);
  }
  if (contentVersion === DYNAMIC_EXAM_CONTENT || contentVersion === LEGACY_DYNAMIC_EXAM_CONTENT) {
    const revised = contentVersion === DYNAMIC_EXAM_CONTENT;
    const base = selectModule(section, moduleNumber, seed, takenIds, route, BASE_EXAM_CONTENT);
    const limit = ADAPTIVE_HARD_CUTOFFS[section];
    const hardRoute =
      moduleNumber === 2 && (route === "hard" || route >= limit.correct / limit.total);
    if (section === "rw")
      return blendDynamicEnglish(
        base,
        seed,
        moduleNumber,
        englishQuestionOrder,
        hardRoute,
        revised,
      );
    const math = blendDynamicMath(base, seed, moduleNumber, takenIds, hardRoute, revised);
    return revised && moduleNumber === 2
      ? addReviewedMathPacket(math, seed, route, PRIVATE_MATH_PACKET)
      : math;
  }
  const finish = section === "math" && moduleNumber === 1 && contentVersion >= 5;
  const count = section === "rw" ? 27 : finish ? 19 : 22;
  const taken = new Set(takenIds);
  const cutoff = ADAPTIVE_HARD_CUTOFFS[section];
  const hardThreshold = contentVersion >= 6 ? cutoff.correct / cutoff.total : 0.65;
  const high = moduleNumber === 2 && (route === "hard" || route >= hardThreshold);
  if (section === "math" && contentVersion >= 9) {
    return high
      ? selectHardMathForVersion(seed, taken, contentVersion)
      : selectStandardMathModule(moduleNumber, seed, taken);
  }
  if (section === "math" && high && contentVersion >= 5) {
    return selectHardMathModule(seed, shuffle, contentVersion >= 8, takenIds);
  }
  if (section === "rw" && contentVersion >= 3) {
    // 15 or 16 questions before conventions, followed by transitions and synthesis.
    const comprehensionCount = 11 + ((seed >>> 0) % 2);
    const counts = [4, comprehensionCount, 17 - comprehensionCount, 3, 3];
    return counts.flatMap((size, category) => {
      if (category === 0 && contentVersion >= 4)
        return selectVocabulary(moduleNumber, seed, high, taken);
      if (category === 4 && contentVersion >= 10)
        return selectStudentNotes(moduleNumber, seed, taken);
      const pool = high
        ? category === 1
          ? contentVersion >= 5
            ? expandedLongReading
            : LONG_READING_QUESTIONS
          : HARD_READING_QUESTIONS
        : originalReading;
      const candidates = pool.filter(
        (q) => !taken.has(q.id) && englishQuestionOrder(q) === category,
      );
      const categorySeed = seed + category * 83;
      const original = shuffle(candidates, categorySeed);
      if (category === 1 && contentVersion >= 7) {
        const sourced = shuffle(
          PUBLIC_DOMAIN_READING.filter((q) => !taken.has(q.id)),
          categorySeed + 191,
        ).slice(0, high ? 2 : 1);
        return shuffle(
          [...original.slice(0, size - sourced.length), ...sourced],
          categorySeed + 23,
        );
      }
      return original.slice(0, size);
    });
  }
  if (high && contentVersion >= 2) {
    if (section === "rw") {
      // Match the exam's skill order and give inference and evidence most of the reading seats.
      return [4, 12, 4, 3, 4].flatMap((size, category) =>
        shuffle(
          HARD_READING_QUESTIONS.filter(
            (q) => !taken.has(q.id) && englishQuestionOrder(q) === category,
          ),
          seed + category * 83,
        ).slice(0, size),
      );
    }
    const distinct = new Map<string, ExamQuestion>();
    for (const q of shuffle(advancedMath, seed)) {
      const family = mathVariantFamily(q.id);
      if (!taken.has(q.id) && !distinct.has(family)) distinct.set(family, q);
    }
    return [...distinct.values()].slice(0, count);
  }
  const pool = (section === "rw" ? originalReading : mathBank).filter((q) => !taken.has(q.id));
  const target =
    moduleNumber === 1
      ? { foundation: 0.2, standard: 0.6, advanced: 0.2 }
      : high
        ? { foundation: 0.05, standard: 0.35, advanced: 0.6 }
        : { foundation: 0.35, standard: 0.55, advanced: 0.1 };
  const selected: ExamQuestion[] = [];
  for (const d of ["foundation", "standard", "advanced"] as Difficulty[]) {
    selected.push(
      ...shuffle(
        pool.filter((q) => q.difficulty === d),
        seed + d.length,
      ).slice(0, Math.round(count * target[d])),
    );
  }
  selected.push(
    ...shuffle(
      pool.filter((q) => !selected.some((s) => s.id === q.id)),
      seed * 7,
    ).slice(0, count - selected.length),
  );
  const result = shuffle(selected.slice(0, count), seed + 17);
  if (section === "math" && contentVersion >= 8) {
    selectDiagrammedGeometry(seed, taken, shuffle).forEach((question, index) => {
      result[7 + 8 * index] = question;
    });
  }
  if (finish) {
    return [
      ...result,
      ...mathModuleOneFinish.map((bank, index) => {
        const order = Math.imul(seed + 311 * (index + 1), 2654435761) >>> 0;
        return bank[order % bank.length]!;
      }),
    ];
  }
  if (section === "rw") {
    // Retain every available English category, even after difficulty-based selection.
    for (const category of [0, 1, 2, 3, 4]) {
      if (result.some((q) => englishQuestionOrder(q) === category)) continue;
      const candidates = shuffle(
        pool.filter((q) => englishQuestionOrder(q) === category),
        seed + category * 83,
      );
      const replacement =
        candidates.find((q) => q.difficulty === (high ? "advanced" : "standard")) ?? candidates[0];
      if (!replacement) continue;
      const index = result.findIndex(
        (q) =>
          result.filter((other) => englishQuestionOrder(other) === englishQuestionOrder(q)).length >
            1 && q.difficulty === replacement.difficulty,
      );
      const fallback =
        index >= 0
          ? index
          : result.findIndex(
              (q) =>
                result.filter((other) => englishQuestionOrder(other) === englishQuestionOrder(q))
                  .length > 1,
            );
      if (fallback >= 0) result[fallback] = replacement;
    }
  }
  return section === "rw"
    ? result.sort((a, b) => englishQuestionOrder(a) - englishQuestionOrder(b))
    : result;
}
