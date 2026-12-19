import type { TrackPassage, TrackQuestion } from "./track-questions";
import {
  T1_ENGLISH_2,
  T1_MATH_EXTRA,
  T1_READING_2,
  T1_SCIENCE_2,
  T2_ENGLISH,
  T2_MATH,
  T2_READING,
  T2_SCIENCE,
} from "./act-tests";

export type ActSectionId = "english" | "math" | "reading" | "science" | "writing";

export type ActSection = {
  id: ActSectionId;
  name: string;
  optional: boolean;
  questions: number;
  scored?: number;
  minutes: number;
  tagline: string;
  overview: string;
  categories: { name: string; detail: string }[];
  strategies: string[];
};

/**
 * The enhanced ACT (national testing from September 2025). Checked against ACT’s
 * “Understanding Your Scores” page and “Preparing for the ACT 2025–2026”.
 */
export const ACT_SECTIONS: readonly ActSection[] = [
  {
    id: "english",
    name: "English",
    optional: false,
    questions: 50,
    scored: 40,
    minutes: 35,
    tagline: "Edit essays for grammar, punctuation and clear writing.",
    overview:
      "You revise short essays. Most questions ask whether an underlined portion is best as written or should change; others ask about the essay as a whole.",
    categories: [
      {
        name: "Production of Writing",
        detail: "Topic development, focus, organization and transitions.",
      },
      {
        name: "Knowledge of Language",
        detail: "Precise, concise wording and a consistent style and tone.",
      },
      {
        name: "Conventions of Standard English",
        detail: "Sentence structure, punctuation, agreement and usage.",
      },
    ],
    strategies: [
      "Read the whole sentence, not just the underlined part: agreement errors hide across phrases.",
      "When two choices are both correct, the shorter one that keeps the meaning usually wins.",
      "For transitions, name the relationship first (contrast, cause, example), then look.",
      "Take NO CHANGE seriously: it is the right answer as often as any other choice.",
    ],
  },
  {
    id: "math",
    name: "Math",
    optional: false,
    questions: 45,
    scored: 41,
    minutes: 50,
    tagline: "Algebra, functions, geometry, statistics and trigonometry.",
    overview:
      "Multiple-choice questions with four answer choices, from pre-algebra through trigonometry. A permitted calculator may be used on the whole section.",
    categories: [
      {
        name: "Preparing for Higher Math",
        detail: "Number and quantity, algebra, functions, geometry, statistics and probability.",
      },
      {
        name: "Integrating Essential Skills",
        detail: "Rates, percentages, proportions, area and volume in multistep problems.",
      },
      { name: "Modeling", detail: "Building and interpreting models of real situations." },
    ],
    strategies: [
      "Every question counts the same: skip a slow one and come back.",
      "Back-solve from the answer choices when the algebra looks long.",
      "Underline what the question asks for before you calculate: x, or 2x + 1?",
      "Formulas are not provided: know slope, the Pythagorean theorem and SOH-CAH-TOA.",
    ],
  },
  {
    id: "reading",
    name: "Reading",
    optional: false,
    questions: 36,
    scored: 27,
    minutes: 40,
    tagline: "Literary and informational passages, some paired.",
    overview:
      "Passages from literature, social science, humanities and natural science, each followed by questions on ideas, details, word meaning, purpose and how texts relate.",
    categories: [
      {
        name: "Key Ideas & Details",
        detail: "Central ideas, summaries, relationships and inferences.",
      },
      { name: "Craft & Structure", detail: "Word meaning, purpose, point of view and structure." },
      {
        name: "Integration of Knowledge & Ideas",
        detail: "Arguments, evidence and connections between paired texts.",
      },
    ],
    strategies: [
      "Read the passage once at a steady pace; constant re-reading costs more time.",
      "The right answer can always be supported with words from the passage.",
      "For word-in-context, put each choice into the sentence and reread it.",
      "Beware of choices that are true in life but never stated in the passage.",
    ],
  },
  {
    id: "science",
    name: "Science",
    optional: true,
    questions: 40,
    scored: 34,
    minutes: 40,
    tagline: "Optional. Data, experiments and competing hypotheses.",
    overview:
      "Reasoning with tables, graphs and descriptions of experiments in biology, chemistry, physics and Earth science. Calculators are not permitted. Science counts toward a STEM score, not the Composite.",
    categories: [
      {
        name: "Interpretation of Data",
        detail: "Reading tables and graphs, trends and predictions.",
      },
      { name: "Scientific Investigation", detail: "Variables, controls and experimental design." },
      {
        name: "Evaluation of Models & Results",
        detail: "Judging which hypothesis or model the data support.",
      },
    ],
    strategies: [
      "Go to the figure first: labels, units and the trend answer most questions.",
      "Find what the researchers changed (independent variable) before anything else.",
      "For conflicting viewpoints, write one line summarizing each scientist’s claim.",
      "A value between two data points falls between their results if the trend is steady.",
    ],
  },
  {
    id: "writing",
    name: "Writing",
    optional: true,
    questions: 1,
    minutes: 40,
    tagline: "Optional essay on an issue with three perspectives.",
    overview:
      "You read an issue and three perspectives on it, then write an essay that develops your own perspective and relates it to at least one of the others.",
    categories: [
      { name: "Ideas and Analysis", detail: "A clear position that engages the perspectives." },
      { name: "Development and Support", detail: "Reasoning and examples that strengthen it." },
      { name: "Organization", detail: "A logical structure with clear transitions." },
      { name: "Language Use and Conventions", detail: "Precise wording and correct conventions." },
    ],
    strategies: [
      "Plan for 8–10 minutes: your thesis, two or three reasons, and the perspective you answer.",
      "Address a counterargument; qualified positions score higher than one-sided ones.",
      "Specific examples beat general statements, even hypothetical ones.",
      "Leave 3 minutes to proofread for missing words and run-ons.",
    ],
  },
];

export function getActSection(id: string) {
  return ACT_SECTIONS.find((section) => section.id === id);
}

/* ---------------- English: one essay, ACT layout ---------------- */

const LOGBOOKS: TrackPassage = {
  id: "act-en-logbooks",
  title: "Passage I · The Keepers’ Logbooks",
  paragraphs: [
    "For more than a century, the keepers of Marrow Point Light recorded the weather, the ships they saw, and the small events of their days in leather-bound logbooks. When the lighthouse was automated in 1962, [[1|the logbooks were packed into crates, and they were shipped]] to a county archive, where they sat largely unread.",
    "In 2019, a retired schoolteacher named Elena Ruiz began transcribing [[2|them one page at a time, a task]] that would take her four years. She had expected dry lists of wind speeds and tide times. Instead, she found [[3|that the keepers had wrote]] about storms that lasted for days, about a seal that slept on the rocks every spring, and about the loneliness of long winters. [[4|However,]] one keeper even sketched the birds he could not identify, hoping a later reader might name them.",
    "Ruiz soon realized that the logbooks mattered to more than historians. Climate researchers, [[5|who study long-term changes in coastal weather,]] asked to use her transcriptions, because few written records from the region go back so far. [[6|The keepers’ notes on the date of each year’s first frost turned out to be among the most reliable data available.]]",
    "Today the full collection is online, and volunteers from [[7|across the country]] help Ruiz check her work. She says the project has changed how she thinks about ordinary record keeping: “Someone always reads it eventually.”",
  ],
};

const ENGLISH: TrackQuestion[] = [
  {
    id: "act-en-1",
    skill: "Concision",
    passage: LOGBOOKS,
    ref: 1,
    prompt: "",
    choices: [
      "NO CHANGE",
      "the logbooks were packed into crates and shipped",
      "the logbooks, being packed into crates and shipped,",
      "the logbooks were packed into crates, they were shipped",
    ],
    answer: 1,
    explanation:
      "One subject can take two verbs: “were packed … and shipped.” The original repeats “they were” for no reason, C leaves the sentence without a main verb, and D joins two sentences with only a comma.",
  },
  {
    id: "act-en-2",
    skill: "Punctuation",
    passage: LOGBOOKS,
    ref: 2,
    prompt: "",
    choices: [
      "NO CHANGE",
      "them one page at a time; a task",
      "them one page at a time. A task",
      "them, one page at a time a task",
    ],
    answer: 0,
    explanation:
      "“A task that would take her four years” renames the whole action, so it follows a comma. A semicolon or period would leave “a task that…” as a fragment, and D runs the phrase together.",
  },
  {
    id: "act-en-3",
    skill: "Verb forms",
    passage: LOGBOOKS,
    ref: 3,
    prompt: "",
    choices: [
      "NO CHANGE",
      "that the keepers had written",
      "that the keepers have wrote",
      "that the keepers writing",
    ],
    answer: 1,
    explanation:
      "The past perfect uses the past participle: “had written.” “Wrote” is the simple past and cannot follow “had” or “have,” and “writing” leaves the clause without a verb.",
  },
  {
    id: "act-en-4",
    skill: "Transitions",
    passage: LOGBOOKS,
    ref: 4,
    prompt: "",
    choices: ["NO CHANGE", "Nevertheless,", "As a result,", "In fact,"],
    answer: 3,
    explanation:
      "The sketches go a step beyond the personal entries just described; “even” signals that build. “In fact” intensifies. “However” and “Nevertheless” signal contrast, and “As a result” signals cause.",
  },
  {
    id: "act-en-5",
    skill: "Nonessential clauses",
    passage: LOGBOOKS,
    ref: 5,
    prompt: "",
    choices: [
      "NO CHANGE",
      "who study long-term changes in coastal weather",
      "whom study long-term changes in coastal weather,",
      "who studies long-term changes in coastal weather,",
    ],
    answer: 0,
    explanation:
      "The clause adds extra information, so it is set off by a pair of commas. B drops the closing comma, “whom” is an object pronoun, and “studies” does not agree with the plural “researchers.”",
  },
  {
    id: "act-en-6",
    skill: "Adding and deleting",
    passage: LOGBOOKS,
    ref: 6,
    prompt:
      "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
    choices: [
      "Kept, because it gives a specific example of how the logbooks helped climate researchers.",
      "Kept, because it explains why Ruiz decided to transcribe the logbooks.",
      "Deleted, because it repeats information stated earlier in the paragraph.",
      "Deleted, because it shifts the focus away from the climate researchers.",
    ],
    answer: 0,
    explanation:
      "The paragraph claims the records help climate researchers; the frost data is the concrete example. It does not explain Ruiz’s motive, repeat anything, or change the focus.",
  },
  {
    id: "act-en-7",
    skill: "Word choice",
    passage: LOGBOOKS,
    ref: 7,
    prompt: "",
    choices: [
      "NO CHANGE",
      "all over the place from the whole country",
      "across the entirety of the country’s whole area",
      "many places located throughout the country",
    ],
    answer: 0,
    explanation:
      "“Across the country” is clear and concise. The other choices are wordy, and B and C repeat themselves (“all over … whole,” “entirety … whole”).",
  },
  {
    id: "act-en-8",
    skill: "Purpose of the essay",
    passage: LOGBOOKS,
    prompt:
      "Suppose the writer’s primary purpose had been to explain how climate scientists collect historical weather data. Would this essay accomplish that purpose?",
    choices: [
      "Yes, because it describes how researchers used the keepers’ notes about the first frost.",
      "Yes, because it explains how volunteers check Ruiz’s transcriptions.",
      "No, because it focuses mainly on one person’s project to transcribe and share the logbooks.",
      "No, because it suggests that the logbooks contain no useful weather data.",
    ],
    answer: 2,
    explanation:
      "Researchers appear in only one paragraph; the essay is about Ruiz and the logbooks. D is false: the essay says the frost records were valuable.",
  },
];

/* ---------------- Math: four choices, rising difficulty ---------------- */

const MATH: TrackQuestion[] = [
  {
    id: "act-ma-1",
    skill: "Linear models",
    prompt:
      "A phone plan costs $25 per month plus $0.10 per text message. Mia’s bill last month was $31.40. How many text messages did she send?",
    choices: ["44", "54", "59", "64"],
    answer: 3,
    explanation:
      "Subtract the fixed cost: 31.40 − 25 = 6.40. Divide by the cost per text: 6.40 ÷ 0.10 = 64.",
  },
  {
    id: "act-ma-2",
    skill: "Expressions",
    prompt: "What is the value of 2x² − 3x when x = −2 ?",
    choices: ["−2", "2", "8", "14"],
    answer: 3,
    explanation: "2(−2)² − 3(−2) = 2(4) + 6 = 14. A common slip is (−2)² = −4, which gives −2.",
  },
  {
    id: "act-ma-3",
    skill: "Linear equations",
    prompt: "What value of x satisfies the equation 5(x − 2) = 3x + 6 ?",
    choices: ["−2", "2", "4", "8"],
    answer: 3,
    explanation: "Distribute: 5x − 10 = 3x + 6. Then 2x = 16, so x = 8.",
  },
  {
    id: "act-ma-4",
    skill: "Lines",
    prompt:
      "In the standard (x, y) coordinate plane, which of the following is an equation of the line that passes through (1, 2) and is parallel to y = −3x + 7 ?",
    choices: ["y = 3x − 1", "y = −3x + 5", "y = (1/3)x + 5/3", "y = −3x + 2"],
    answer: 1,
    explanation:
      "Parallel lines share the slope −3. Using (1, 2): 2 = −3(1) + b, so b = 5 and the line is y = −3x + 5.",
  },
  {
    id: "act-ma-5",
    skill: "Geometry",
    prompt:
      "The length of a rectangle is 3 inches more than twice its width. The perimeter of the rectangle is 54 inches. What is its area, in square inches?",
    choices: ["135", "152", "171", "190"],
    answer: 1,
    explanation:
      "With width w, length = 2w + 3. Perimeter: 2(w + 2w + 3) = 54, so 3w + 3 = 27 and w = 8. Length = 19, and area = 8 × 19 = 152.",
  },
  {
    id: "act-ma-6",
    skill: "Circles",
    prompt:
      "What are the center and radius of the circle with equation (x − 3)² + (y + 2)² = 49 in the standard (x, y) coordinate plane?",
    choices: [
      "Center (−3, 2), radius 7",
      "Center (3, −2), radius 7",
      "Center (3, −2), radius 49",
      "Center (−3, 2), radius 49",
    ],
    answer: 1,
    explanation:
      "The form (x − h)² + (y − k)² = r² has center (h, k) and radius r. Here h = 3, k = −2 and r = √49 = 7.",
  },
  {
    id: "act-ma-7",
    skill: "Statistics",
    prompt:
      "The mean of Andre’s 5 test scores is 84. Four of the scores are 80, 90, 78 and 88. What is the fifth score?",
    choices: ["82", "84", "86", "88"],
    answer: 1,
    explanation:
      "The 5 scores total 5 × 84 = 420. The four known scores total 336, so the fifth is 420 − 336 = 84.",
  },
  {
    id: "act-ma-8",
    skill: "Exponential growth",
    prompt:
      "A culture begins with 2,000 bacteria, and the number of bacteria doubles every 3 hours. How many bacteria are in the culture after 12 hours?",
    choices: ["8,000", "16,000", "24,000", "32,000"],
    answer: 3,
    explanation: "12 hours is 4 doubling periods: 2,000 × 2⁴ = 2,000 × 16 = 32,000.",
  },
  {
    id: "act-ma-9",
    skill: "Trigonometry",
    prompt:
      "In right triangle ABC, angle C is the right angle, AC = 8 and BC = 15. What is sin A ?",
    choices: ["8/15", "8/17", "15/8", "15/17"],
    answer: 3,
    explanation:
      "The hypotenuse is AB = √(8² + 15²) = √289 = 17. The side opposite angle A is BC = 15, so sin A = 15/17.",
  },
  {
    id: "act-ma-10",
    skill: "Functions",
    prompt: "Given f(x) = 2x + 1 and g(x) = x² − 3, what is the value of f(g(2)) ?",
    choices: ["3", "5", "22", "25"],
    answer: 0,
    explanation:
      "Work from the inside: g(2) = 4 − 3 = 1. Then f(1) = 2(1) + 1 = 3. (22 is g(f(2)), the reverse order.)",
  },
  {
    id: "act-ma-11",
    skill: "Complex numbers",
    prompt: "For i = √−1, what is the product (3 + 2i)(1 − i) ?",
    choices: ["1 − i", "5 − i", "5 + i", "3 − 2i"],
    answer: 1,
    explanation: "Expand: 3 − 3i + 2i − 2i². Since i² = −1, this is 3 − i + 2 = 5 − i.",
  },
  {
    id: "act-ma-12",
    skill: "Probability",
    prompt:
      "Two fair 6-sided dice are rolled. What is the probability that the sum of the numbers rolled is 7 ?",
    choices: ["1/12", "1/9", "1/6", "7/36"],
    answer: 2,
    explanation:
      "Of the 36 equally likely outcomes, 6 sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). 6/36 = 1/6.",
  },
];

/* ---------------- Reading: literary narrative ---------------- */

const CLOCKS: TrackPassage = {
  id: "act-re-clocks",
  title: "Passage I · Literary Narrative",
  intro: "This passage is an original story written for Preplira practice.",
  paragraphs: [
    "My grandfather repaired clocks in a shop so narrow that two customers could not stand side by side. As a child I thought this was the point: a person came in, waited, and left with time that worked again. He never hurried. When I asked him once why he didn’t hang a sign promising same-day repairs, as the shop across the street did, he looked at me over his glasses as if I had suggested painting the clocks orange.",
    "“A clock that is rushed,” he said, “will rush.”",
    "I spent the summer I turned fifteen behind his counter. My job, at first, was to sweep, to write repair tickets in block letters, and to stay out of the way. The shop smelled of oil and brass, and the walls ticked in a dozen rhythms that never quite agreed. By July I could hear when one of them was wrong—a hesitation, a beat that landed a fraction late—though I could not have said how I knew.",
    "My grandfather noticed before I did. One afternoon a woman brought in a mantel clock that had belonged to her mother. It ran, she said, but it “sounded tired.” He set it on the bench, listened for a long minute, and then slid it toward me.",
    "“Tell me,” he said.",
    "I wanted to say something impressive. Instead I said the only thing I heard: that the tick was heavier than the tock, as if the clock were limping. He nodded, opened the back, and showed me a pivot worn into an oval where it should have been round. It took him three days to make the new part. He let me hold the tweezers.",
    "When the woman returned, she lifted the clock to her ear before she paid, the way someone might check a seashell for the ocean. Then she smiled, and I understood something about the shop that I had missed for years. People did not come to my grandfather only for clocks that kept time. They came for clocks that sounded the way they remembered.",
    "The shop across the street closed the following spring. My grandfather did not seem pleased about it; he simply bought one of its old workbenches and set it beside his own, and the next morning he handed me a screwdriver.",
  ],
};

const READING: TrackQuestion[] = [
  {
    id: "act-re-1",
    skill: "Central idea",
    passage: CLOCKS,
    prompt: "The passage is primarily concerned with:",
    choices: [
      "a summer the narrator spent in a clock shop and what the narrator learned there.",
      "the rivalry between two clock shops on the same street.",
      "the history and design of mantel clocks.",
      "a grandfather teaching the narrator how to run a business efficiently.",
    ],
    answer: 0,
    explanation:
      "The story follows the narrator’s summer working for the grandfather and ends with a realization about the shop. The rival shop is a minor detail, and the grandfather rejects speed and efficiency.",
  },
  {
    id: "act-re-2",
    skill: "Character",
    passage: CLOCKS,
    prompt:
      "The grandfather’s statement “A clock that is rushed will rush” most strongly suggests that he believes:",
    choices: [
      "careful, unhurried work produces better repairs.",
      "clocks naturally run faster in busy shops.",
      "same-day repairs cost customers too much.",
      "customers should not watch repairs being done.",
    ],
    answer: 0,
    explanation:
      "He says it in reply to the idea of same-day repairs, and the narrator notes “He never hurried.” He links hurried work to poor results.",
  },
  {
    id: "act-re-3",
    skill: "Detail",
    passage: CLOCKS,
    prompt: "According to the passage, the narrator’s first duties in the shop included:",
    choices: [
      "making replacement parts.",
      "opening clocks to find worn pivots.",
      "selling clocks to customers.",
      "sweeping and writing repair tickets.",
    ],
    answer: 3,
    explanation:
      "“My job, at first, was to sweep, to write repair tickets in block letters, and to stay out of the way.”",
  },
  {
    id: "act-re-4",
    skill: "Words in context",
    passage: CLOCKS,
    prompt: "As it is used in the third paragraph, the word agreed most nearly means:",
    choices: ["consented.", "decided.", "matched.", "approved."],
    answer: 2,
    explanation: "The dozen clocks ticked in rhythms that never quite matched one another.",
  },
  {
    id: "act-re-5",
    skill: "Figurative language",
    passage: CLOCKS,
    prompt:
      "The comparison of the woman to someone checking “a seashell for the ocean” primarily suggests that she:",
    choices: [
      "doubts that the clock has been repaired at all.",
      "is listening for a familiar sound that matters to her.",
      "has never owned a clock like this one before.",
      "is more interested in the shop than in the clock.",
    ],
    answer: 1,
    explanation:
      "People hold a shell to the ear to hear a sound they expect. The next sentences confirm it: customers wanted clocks that “sounded the way they remembered.”",
  },
  {
    id: "act-re-6",
    skill: "Inference",
    passage: CLOCKS,
    prompt:
      "Based on the last paragraph, it can most reasonably be inferred that the grandfather sets up the second workbench because he:",
    choices: [
      "is pleased that his competitor has gone out of business.",
      "intends to offer same-day repairs after all.",
      "now sees the narrator as ready to begin repair work.",
      "needs more space for the clocks he sells.",
    ],
    answer: 2,
    explanation:
      "He places the bench beside his own and hands the narrator a screwdriver: an invitation to do real repair work. The passage says he did not seem pleased about the closing.",
  },
  {
    id: "act-re-7",
    skill: "Structure",
    passage: CLOCKS,
    prompt: "The episode with the mantel clock mainly serves to:",
    choices: [
      "show the moment the narrator begins to hear what the grandfather hears.",
      "explain why the shop across the street closed.",
      "describe how the grandfather first learned his trade.",
      "suggest that the woman’s mother had also repaired clocks.",
    ],
    answer: 0,
    explanation:
      "The grandfather asks the narrator to diagnose the clock, and the narrator correctly hears the uneven tick. It marks the narrator’s growing skill.",
  },
];

/* ---------------- Science: research summaries ---------------- */

const PENDULUM: TrackPassage = {
  id: "act-sc-pendulum",
  title: "Passage I · Research Summaries",
  intro:
    "Students studied how a pendulum’s period (the time for one complete back-and-forth swing) depends on the bob’s mass and the string’s length. In every trial, the bob was released from 10° and the time for 10 swings was divided by 10. Each value below is the average of 5 trials.",
  paragraphs: [
    "Experiment 1: The string length was kept at 1.00 m while the mass of the bob was varied.",
    "Experiment 2: The bob’s mass was kept at 100 g while the string length was varied.",
  ],
  tables: [
    {
      caption: "Table 1 · Experiment 1 (length 1.00 m)",
      headers: ["Mass (g)", "Period (s)"],
      rows: [
        ["50", "2.01"],
        ["100", "2.00"],
        ["200", "2.01"],
      ],
    },
    {
      caption: "Table 2 · Experiment 2 (mass 100 g)",
      headers: ["Length (m)", "Period (s)"],
      rows: [
        ["0.25", "1.00"],
        ["0.50", "1.42"],
        ["1.00", "2.00"],
        ["2.00", "2.84"],
      ],
    },
  ],
};

const SCIENCE: TrackQuestion[] = [
  {
    id: "act-sc-1",
    skill: "Interpretation of data",
    passage: PENDULUM,
    prompt:
      "According to Table 1, as the mass of the bob increased from 50 g to 200 g, the period:",
    choices: [
      "increased only.",
      "decreased only.",
      "stayed about the same.",
      "increased and then decreased.",
    ],
    answer: 2,
    explanation: "The periods were 2.01 s, 2.00 s and 2.01 s: essentially unchanged.",
  },
  {
    id: "act-sc-2",
    skill: "Prediction",
    passage: PENDULUM,
    prompt:
      "Based on Table 2, a pendulum with a 100 g bob and a 1.50 m string would most likely have a period:",
    choices: [
      "less than 1.42 s.",
      "between 1.42 s and 2.00 s.",
      "between 2.00 s and 2.84 s.",
      "greater than 2.84 s.",
    ],
    answer: 2,
    explanation:
      "1.50 m is between 1.00 m (2.00 s) and 2.00 m (2.84 s), and the period rises steadily with length.",
  },
  {
    id: "act-sc-3",
    skill: "Experimental design",
    passage: PENDULUM,
    prompt: "Which variable was held constant in Experiment 2 but varied in Experiment 1?",
    choices: ["String length", "Release angle", "Number of trials", "Bob mass"],
    answer: 3,
    explanation:
      "Experiment 2 kept the mass at 100 g; Experiment 1 changed the mass. Release angle and trials were the same in both.",
  },
  {
    id: "act-sc-4",
    skill: "Relationships",
    passage: PENDULUM,
    prompt:
      "In Experiment 2, when the string length was multiplied by 4 (from 0.25 m to 1.00 m), the period was:",
    choices: ["halved.", "unchanged.", "doubled.", "multiplied by 4."],
    answer: 2,
    explanation: "The period went from 1.00 s to 2.00 s, so it doubled.",
  },
  {
    id: "act-sc-5",
    skill: "Evaluation of hypotheses",
    passage: PENDULUM,
    prompt:
      "A student predicted that heavier bobs swing more slowly and therefore have longer periods. Do the results of Experiment 1 support this prediction?",
    choices: [
      "Yes; the 200 g bob had a longer period than the 50 g bob.",
      "Yes; the period increased as the string length increased.",
      "No; the period was about the same for all three masses.",
      "No; the period decreased as the mass increased.",
    ],
    answer: 2,
    explanation:
      "Mass made no meaningful difference (2.01, 2.00, 2.01 s). B cites length, which is not what the prediction is about.",
  },
  {
    id: "act-sc-6",
    skill: "Scientific investigation",
    passage: PENDULUM,
    prompt:
      "The students timed 10 swings and divided by 10, rather than timing a single swing, most likely to:",
    choices: [
      "reduce the effect of reaction-time errors on each measurement.",
      "make the pendulum swing faster.",
      "keep the release angle at exactly 10°.",
      "make it possible to change the bob’s mass between swings.",
    ],
    answer: 0,
    explanation:
      "A stopwatch error of a few tenths of a second matters less when it is spread over 10 swings. Timing does not affect the swing itself.",
  },
];

export type ActTestSectionId = Exclude<ActSectionId, "writing">;

/** Order of a real sitting. */
export const ACT_TEST_ORDER: readonly ActTestSectionId[] = [
  "english",
  "math",
  "reading",
  "science",
];

/** Seconds per question at real-test pace: 35/50, 50/45, 40/36 and 40/40 minutes. */
export const ACT_PACE: Record<ActTestSectionId, number> = {
  english: 42,
  math: 67,
  reading: 67,
  science: 60,
};

export type ActPracticeTest = {
  id: "1" | "2";
  name: string;
  sections: Record<ActTestSectionId, TrackQuestion[]>;
};

export const ACT_TESTS: readonly ActPracticeTest[] = [
  {
    id: "1",
    name: "ACT 1",
    sections: {
      english: [...ENGLISH, ...T1_ENGLISH_2],
      math: [...MATH, ...T1_MATH_EXTRA],
      reading: [...READING, ...T1_READING_2],
      science: [...SCIENCE, ...T1_SCIENCE_2],
    },
  },
  {
    id: "2",
    name: "ACT 2",
    sections: { english: T2_ENGLISH, math: T2_MATH, reading: T2_READING, science: T2_SCIENCE },
  },
];

export function getActTest(id: string) {
  return ACT_TESTS.find((test) => test.id === id);
}

export function actTestMinutes(test: ActPracticeTest, section: ActTestSectionId) {
  return Math.round((test.sections[section].length * ACT_PACE[section]) / 60);
}

/** Section practice draws on Test 1 by default; the section pages can switch to Test 2. */
export const ACT_QUESTIONS = ACT_TESTS[0]!.sections;

export const ACT_ALL_QUESTIONS: TrackQuestion[] = ACT_TEST_ORDER.flatMap(
  (section) => ACT_TESTS[0]!.sections[section],
);

/** A small item for the ACT home page, in the English-test layout. */
export const ACT_SAMPLE = ENGLISH[2]!;

export const ACT_WRITING_PROMPT = {
  title: "Practice prompt · Screens in the Classroom",
  issue:
    "Many schools now give every student a laptop or tablet. Supporters say devices prepare students for the modern world; critics say they distract more than they teach. As classrooms change, it is worth asking what role screens should play in learning.",
  perspectives: [
    {
      name: "Perspective One",
      text: "Devices open the world’s knowledge to every student. Schools that hold back are leaving their students behind.",
    },
    {
      name: "Perspective Two",
      text: "Learning requires focus. A tool that also carries games and messages does more harm than good in a classroom.",
    },
    {
      name: "Perspective Three",
      text: "The device matters less than the teaching. Screens help when they are used for a clear purpose and are set aside when they are not.",
    },
  ],
};

export const ACT_SCORING = [
  {
    label: "Section scores",
    value: "1–36",
    detail: "English, Math, Reading and, if taken, Science.",
  },
  { label: "Composite", value: "1–36", detail: "Average of English, Math and Reading, rounded." },
  { label: "STEM", value: "1–36", detail: "Average of Math and Science, when Science is taken." },
  { label: "Writing", value: "2–12", detail: "Reported separately; not part of the Composite." },
];
