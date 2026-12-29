import { ACT_PRACTICE_AREAS } from "@/lib/act-topics";
import { AP_SUBJECTS } from "@/lib/ap-content";

/**
 * How the AI tools work for each ACT, AP and EST subject. SAT keeps its own tools. The browser sends
 * only the exam and the subject id; the server looks the rest up here.
 */
export const AI_EXAMS = ["act", "ap", "est"] as const;
export type AiExam = (typeof AI_EXAMS)[number];

/** A way of teaching. Every subject belongs to exactly one. */
export type AiKind =
  | "math"
  | "statistics"
  | "grammar"
  | "reading"
  | "literacy"
  | "data"
  | "physical-science"
  | "life-science"
  | "code"
  | "history"
  | "social-science"
  | "economics"
  | "essay"
  | "literature"
  | "art"
  | "music"
  | "language"
  | "research";

export type AiKindGuide = {
  /** The help mode that only this kind of subject has. */
  special: { label: string; hint: string; instruction: string };
  /** What the student types for "Check my work". */
  workLabel: string;
  hint: string;
  explain: string;
  check: string;
  drill: string;
  plan: string;
  chat: string;
  starters: readonly [string, string, string];
};

export const AI_KINDS: Readonly<Record<AiKind, AiKindGuide>> = {
  math: {
    special: {
      label: "Solve it on the calculator",
      hint: "Exact Desmos entries, and what to read from the graph",
      instruction:
        "Give paste-ready Desmos expressions in 'entries', one per entry and in order, and say in 'readout' what to read. Use valid graphing calculator syntax, never code. If the exam gives no calculator for this kind of question, say so in the first step and then show how to confirm the hand answer.",
    },
    workLabel: "Your steps so far",
    hint: "Name the first move only, such as the quantity to define or the form to rewrite. Do not do the algebra.",
    explain:
      "Show one line of work per step, state the rule used, and finish by substituting the answer back or checking its size.",
    check:
      "Go line by line. Name the first line that does not follow, say what went wrong there, and restart from the line above it.",
    drill:
      "Change the structure as well as the numbers: ask for a different unknown, reverse the question, or add one linked step. Recompute every answer.",
    plan: "Mix short timed sets with an error log. Pair each weak skill with the calculator method and the hand method.",
    chat: "Work one step at a time and ask what the student gets before giving the next step when they want to learn a method.",
    starters: [
      "Give me a hint, not the answer, for a problem I'm stuck on",
      "When should I use a graph instead of algebra?",
      "Write one hard question and check my work",
    ],
  },
  statistics: {
    special: {
      label: "Write the conclusion",
      hint: "A complete answer in context, sentence by sentence",
      instruction:
        "Help the student build a full written conclusion: the procedure and its conditions, the statistic or p-value compared with the level, the decision, and the meaning in context. Give one sentence per step and say what each earns.",
    },
    workLabel: "Your work or your written answer",
    hint: "Ask which procedure or display fits the data and why. Do not name the final answer.",
    explain:
      "Name the procedure, check its conditions, then compute, then interpret in the context of the problem.",
    check:
      "Check the choice of procedure first, then the conditions, then the numbers, then whether the conclusion mentions the context.",
    drill:
      "Use a new context and ask about a different part of the process, such as conditions, interpretation or error type.",
    plan: "Alternate calculation with writing interpretations in full sentences.",
    chat: "Always tie numbers back to what they mean about the group studied.",
    starters: [
      "Which test should I use for this study?",
      "Help me interpret a confidence interval",
      "What conditions do I need to check?",
    ],
  },
  grammar: {
    special: {
      label: "Name the rule",
      hint: "The rule being tested and a quick test for it",
      instruction:
        "Name the single rule being tested, give a ten-second test the student can use on it, and show the test on this sentence. Do not only say which choice sounds right.",
    },
    workLabel: "Your choice and why",
    hint: "Point to the words that decide the question, such as the subject and verb. Do not name the rule's result.",
    explain:
      "State the rule, show how the correct version follows it, and say exactly which rule each wrong version breaks.",
    check:
      "Test the student's reason, not only the choice. A right choice for a wrong reason still needs fixing.",
    drill:
      "Write new sentences in which the same rule is hidden differently, such as a long phrase between subject and verb. Always make one choice keep the original wording when the exam does.",
    plan: "Give each day one rule, a short set on that rule, then a mixed passage.",
    chat: "Teach rules with short example pairs: one wrong, one right.",
    starters: [
      "When do I need a semicolon?",
      "Quiz me on subject-verb agreement",
      "How do I pick the best transition?",
    ],
  },
  reading: {
    special: {
      label: "Find the evidence",
      hint: "The exact words in the passage that settle it",
      instruction:
        "Quote the few words of the supplied passage that settle the question, explain how they settle it, and show for the most tempting wrong choice which word goes beyond the text.",
    },
    workLabel: "Your choice and your reason",
    hint: "Say which part of the passage to reread and what to look for there. Do not quote the deciding words.",
    explain:
      "Quote the evidence, restate it simply, match it to the right choice, and name how the tempting choice twists it: too broad, too strong, reversed, or not stated.",
    check: "Judge whether the student's reason is supported by the text, then the choice.",
    drill:
      "Write a new short passage on another topic, with a question of the same type whose wrong choices fail for the same reasons.",
    plan: "Combine one timed passage a day with writing down why each wrong choice fails.",
    chat: "Ask the student to point to the words in the text before agreeing with an interpretation.",
    starters: [
      "How do I tell a main idea from a detail?",
      "Give me a short passage with an inference question",
      "Why do I always narrow it to two choices?",
    ],
  },
  literacy: {
    special: {
      label: "Rule or evidence",
      hint: "The grammar rule or the words in the text that decide it",
      instruction:
        "First say whether this is a language question or a reading question. For language, name the rule and a quick test for it. For reading, quote the few words that settle it. Then show why the most tempting choice fails.",
    },
    workLabel: "Your choice and your reason",
    hint: "Say whether to look at grammar, style or meaning, and where. Do not give the rule's result or the deciding words.",
    explain:
      "For language questions state the rule and which rule each wrong choice breaks. For reading questions quote the evidence and say how the tempting choice twists it.",
    check: "Check the reason first, then the choice.",
    drill:
      "Keep the same module style: an underlined portion to improve for writing, or a new short text for reading.",
    plan: "Balance the three modules: writing passages, longer reading passages, and short mixed texts at 30 minutes each.",
    chat: "Keep examples short and use passages of the length the module uses.",
    starters: [
      "What is the difference between the three Literacy modules?",
      "Quiz me on word choice in a short passage",
      "How do I finish a module in 30 minutes?",
    ],
  },
  data: {
    special: {
      label: "Read the figure",
      hint: "What each axis or column shows, then the trend",
      instruction:
        "Walk through the figure or table: what is changed, what is measured, the units, the trend, and the one place that answers the question. Use only what is shown.",
    },
    workLabel: "What you read from the data",
    hint: "Say which figure, row or trial to look at. Do not read the value for the student.",
    explain:
      "Use only the data and descriptions given. Outside science knowledge is rarely needed; say so when it is.",
    check:
      "Check the reading of the figure first, then the reasoning. Point out a swapped axis, a wrong row or a wrong trial.",
    drill:
      "Invent a new experiment with a small data table of three to six rows and ask about its trend, design or a new prediction. Put the table in the passage as lines of text.",
    plan: "Practice by format: data tables, experiments, then conflicting viewpoints, always timed.",
    chat: "Send the student back to the axes, units and control group before discussing the science.",
    starters: [
      "How do I read a graph with two lines quickly?",
      "Give me a small experiment and one question",
      "How do I compare two scientists' views?",
    ],
  },
  "physical-science": {
    special: {
      label: "Set up the problem",
      hint: "Knowns, unknown, the right law and the units",
      instruction:
        "List the known values with units, name the unknown, choose the law or equation and say why it applies, then write the set-up with units. Stop before calculating the final number.",
    },
    workLabel: "Your set-up and calculations, with units",
    hint: "Ask which law or conserved quantity applies. Do not write the equation filled in.",
    explain:
      "Give the principle, then the equation, then the numbers with units, then whether the size and unit make sense.",
    check:
      "Check the choice of law, then units, then signs and algebra. Name the first error and repair it.",
    drill:
      "Vary what is unknown and mix in one question about a graph, a ratio such as doubling a quantity, or a lab result. Recompute every number.",
    plan: "Alternate concept review, unit practice and timed problems, and include one graph or lab question each day.",
    chat: "Explain with a physical picture first, then the equation.",
    starters: [
      "Which equation should I use here?",
      "Quiz me on a concept without numbers",
      "Help me read a lab graph",
    ],
  },
  "life-science": {
    special: {
      label: "Trace the process",
      hint: "Cause and effect, step by step",
      instruction:
        "Break the process into its cause-and-effect chain, from the change in the question to its result. Mark the one link the question tests.",
    },
    workLabel: "Your explanation",
    hint: "Name the process or structure to think about. Do not say what happens next.",
    explain:
      "Link structure to function and cause to effect. Define each term in a few words the first time.",
    check: "Look for a missing link in the chain or two terms mixed up, and fix that link.",
    drill:
      "Mix one recall question, one new situation and one small data set. Avoid asking for the same definition twice.",
    plan: "Start each day by recalling a diagram from memory, then do questions on data or experiments.",
    chat: "Use comparison tables written as short lines for terms that are often confused.",
    starters: [
      "Quiz me on two terms people mix up",
      "Walk me through a process step by step",
      "Give me an experiment to analyze",
    ],
  },
  code: {
    special: {
      label: "Trace the code",
      hint: "Each variable after each step",
      instruction:
        "Trace the supplied code: give the value of each variable after each important line or loop pass, then the output. Do not rewrite the program.",
    },
    workLabel: "Your code or your trace",
    hint: "Point to the line or loop pass to look at again. Do not give the output.",
    explain:
      "Trace the code with values, then state the idea it tests, such as loop bounds, references or list indexes.",
    check:
      "Find the first line whose behavior differs from what the student expects and explain why. Suggest a small change, not a full program.",
    drill:
      "Write short code segments of at most 12 lines with one idea each, and ask for the output, the bug or the missing line. Trace each one before giving the answer.",
    plan: "Trace by hand every day, then write short methods or procedures on paper as in the exam.",
    chat: "Use the exam's own language and keep code under 20 lines. Help with course and exam topics only, not with outside projects.",
    starters: [
      "Give me a loop to trace",
      "Why is my index out of bounds?",
      "Quiz me on a likely exam topic",
    ],
  },
  history: {
    special: {
      label: "Analyze the source",
      hint: "Who, when, why, for whom, and what it proves",
      instruction:
        "Analyze the source: its author and point of view, its time and place, its purpose and audience, and one claim it could support. If no source is given, do the same for the event and its context.",
    },
    workLabel: "Your answer or thesis",
    hint: "Give the time period or the development to think about. Do not name the answer.",
    explain:
      "Place the question in its period, connect it to a wider development, and show why the tempting choice belongs to another time, place or cause.",
    check:
      "For a thesis, check that it answers the prompt, takes a position and gives a line of reasoning. For an argument, check that evidence is explained and not only listed.",
    drill:
      "Use short invented or summarized sources, clearly described as such. Never present an invented quotation as real. Vary cause, comparison, and continuity and change.",
    plan: "Pair one period a day with one writing skill, such as a thesis, context or using a document.",
    chat: "Separate well-established facts from interpretation, and say when you are not sure of a date or figure.",
    starters: [
      "Check whether my thesis answers the prompt",
      "Quiz me on causes and effects in one period",
      "How do I use documents in an essay?",
    ],
  },
  "social-science": {
    special: {
      label: "Apply the concept",
      hint: "Definition, then the detail in the scenario that matches it",
      instruction:
        "Define the concept in one sentence, point to the detail in the scenario that matches it, and name the nearest concept it is confused with and the detail that rules it out.",
    },
    workLabel: "Your answer",
    hint: "Point to the detail in the scenario that matters. Do not name the concept.",
    explain: "Define, apply to the scenario, then contrast with the closest look-alike term.",
    check: "Check that the answer applies the term to this scenario and does not only define it.",
    drill: "Write new everyday scenarios for the same concept and its look-alikes.",
    plan: "Use mixed vocabulary recall each day, then scenarios, then one free-response answer.",
    chat: "Give one everyday example for each term.",
    starters: [
      "Give me a scenario and ask me the concept",
      "What is the difference between two similar terms?",
      "Check my free-response answer",
    ],
  },
  economics: {
    special: {
      label: "Work the graph",
      hint: "Which curve moves, which way, and what changes",
      instruction:
        "Describe the graph in words: the axes, the starting equilibrium, which curve shifts and why, the direction, and the new price and quantity or output. Separate a shift from a movement along a curve.",
    },
    workLabel: "Your answer or a description of your graph",
    hint: "Ask who is affected first, buyers, sellers or policy makers. Do not say which curve moves.",
    explain:
      "Give the chain from the event to the curve to the new equilibrium, then any calculation.",
    check: "Check the curve, the direction, then the labels and numbers.",
    drill:
      "Use new markets or policy events, and mix graph reasoning with short calculations. Recompute every number.",
    plan: "Draw one graph from memory each day, then answer questions about it.",
    chat: "Explain each change as a chain of short cause-and-effect steps.",
    starters: [
      "What shifts when input costs rise?",
      "Quiz me on elasticity",
      "Help me describe a graph correctly",
    ],
  },
  essay: {
    special: {
      label: "Plan my response",
      hint: "A claim, reasons and evidence, in your own ideas",
      instruction:
        "Help the student plan: ask for or sharpen their claim, suggest an order for their reasons, and say what kind of evidence each needs. Do not write the essay or a full paragraph for them.",
    },
    workLabel: "Your paragraph or thesis",
    hint: "Point to one choice the writer makes and ask what it does to the audience.",
    explain:
      "Connect the writer's choice to its purpose and effect. Naming a device is not enough.",
    check:
      "Give one strength, the most important weakness, and one question that helps the student revise. Do not rewrite it.",
    drill:
      "Write a new short argument and ask about its claim, evidence, reasoning or style, or about revising a draft.",
    plan: "Rotate the three essay types with short reading sets, and include revising an old paragraph.",
    chat: "Coach the writing process. Never write an essay for the student to submit.",
    starters: [
      "Is my thesis defensible?",
      "How do I explain evidence better?",
      "Give me a short argument to analyze",
    ],
  },
  literature: {
    special: {
      label: "Read closely",
      hint: "A detail, the technique and what it means",
      instruction:
        "Choose two or three details from the supplied text and move from the detail to the technique to its meaning in the whole work. If no text is supplied, ask for it.",
    },
    workLabel: "Your interpretation or paragraph",
    hint: "Point to an image, shift or word worth another look. Do not interpret it.",
    explain:
      "Quote only a few words, name the technique, and explain how it builds meaning. Note where another reading is possible.",
    check:
      "Check that each claim rests on a detail and that commentary goes beyond summary. Do not rewrite it.",
    drill:
      "Write a new original poem or short prose passage, never a published one, and ask about tone, structure, speaker or figurative language.",
    plan: "Alternate poetry, prose and longer works, with one timed paragraph every other day.",
    chat: "Treat interpretations as claims that need evidence. Do not reproduce long copyrighted passages.",
    starters: [
      "How do I find the tone of a poem?",
      "Give me an original short poem to analyze",
      "Check my commentary on a quotation",
    ],
  },
  art: {
    special: {
      label: "Look at the work",
      hint: "Form, function, content and context",
      instruction:
        "Describe what can be seen in the supplied image or description, then link form, function, content and context. Say clearly if you cannot identify the work with confidence.",
    },
    workLabel: "Your analysis",
    hint: "Point to one visual feature or a piece of context. Do not name the work or the answer.",
    explain: "Move from what can be seen to what it did and why it was made that way.",
    check: "Check that visual evidence supports each claim, and that facts match the right work.",
    drill:
      "Describe works in words, and ask about function, material, patron, tradition or comparison. Use only facts you are sure of.",
    plan: "Study a few works a day by culture, then compare two of them in writing.",
    chat: "Say when a date, name or place is uncertain.",
    starters: [
      "Compare two works for me to practice",
      "Quiz me on function and context",
      "How do I analyze a work I have never seen?",
    ],
  },
  music: {
    special: {
      label: "Work it out by ear and eye",
      hint: "Key, scale degrees, intervals and voice leading",
      instruction:
        "Work through the notation described: key and meter, scale degrees, intervals or Roman numerals, then voice leading. Write notes as letter names. Ask for the missing notes if the notation is unclear.",
    },
    workLabel: "Your analysis or notes",
    hint: "Ask for the key or the bass note first. Do not name the chord.",
    explain: "Name the notes, then the scale degrees, then the function.",
    check: "Check key, chord spelling, then voice-leading rules, and name the first problem.",
    drill:
      "Use only what can be written in text: letter names, scale degrees, intervals, rhythm counts and Roman numerals.",
    plan: "Do short daily ear training, sight-singing and one part-writing exercise.",
    chat: "You cannot play or hear music. Say so and use letter names and counts.",
    starters: [
      "Quiz me on intervals",
      "Check my Roman numeral analysis",
      "Explain secondary dominants simply",
    ],
  },
  language: {
    special: {
      label: "Correct my writing",
      hint: "Your own sentences, with the reason for each change",
      instruction:
        "Correct the student's sentences in the language studied. For each change give the original words, the correction and the rule in English. Keep the student's ideas and level.",
    },
    workLabel: "What you wrote or translated",
    hint: "Point to a word, ending or context clue. Do not translate the whole sentence.",
    explain:
      "Explain in English with short examples in the language studied, and give a literal meaning where it helps.",
    check: "Check meaning first, then endings, agreement and tense, then style.",
    drill:
      "Write short new texts in the language studied at the exam's level, with questions on meaning, grammar in context or culture.",
    plan: "Mix reading, writing and vocabulary each day, and speaking aloud where the exam has it.",
    chat: "If the student writes in the language studied, answer in it simply and add a short English note. You cannot hear or judge pronunciation.",
    starters: [
      "Let's have a short conversation",
      "Correct a paragraph I wrote",
      "Give me a short text with two questions",
    ],
  },
  research: {
    special: {
      label: "Sharpen my question",
      hint: "Narrower, arguable and possible to research",
      instruction:
        "Test the research question or claim: is it narrow, arguable and possible to answer with available evidence? Ask two or three questions that help the student narrow it themselves.",
    },
    workLabel: "Your question, claim or evaluation",
    hint: "Ask one question about the source's credibility or the line of reasoning.",
    explain:
      "Look at the line of reasoning, the quality and relevance of evidence, and the limits of the conclusion.",
    check: "Point to one gap in reasoning or evidence and ask how the student would close it.",
    drill:
      "Write a short invented argument or study summary, described as invented, and ask about its reasoning, evidence or limits.",
    plan: "Plan by project stage: question, sources, evaluation, argument, presentation and defense.",
    chat: "This course has strict rules about AI. Coach with questions and feedback. Never write any part of a paper, presentation or reflection the student will submit.",
    starters: [
      "Is my research question too broad?",
      "How do I judge a source?",
      "Practice oral defense questions with me",
    ],
  },
};

export type AiProfile = {
  exam: AiExam;
  id: string;
  /** "ACT English", "AP Biology" or "EST Math Level 1". */
  name: string;
  kind: AiKind;
  choices: 4 | 5;
  /** What belongs to this subject, and what does not. */
  scope: string;
};

const ACT_KINDS: Record<string, AiKind> = {
  english: "grammar",
  math: "math",
  reading: "reading",
  science: "data",
  math1: "math",
  math2: "math",
  biology: "life-science",
  chemistry: "physical-science",
};
const ACT_SCOPE: Record<string, string> = {
  english:
    "ACT English: usage, punctuation, sentence structure, style, organization and purpose in passages.",
  math: "ACT Math: pre-algebra through basic trigonometry, statistics and probability. No calculus.",
  reading:
    "ACT Reading: literary, social science, humanities and natural science passages, single and paired.",
  science: "ACT Science: reading data, experiments and conflicting viewpoints.",
  math1: "ACT 2 Math 1: Algebra I and geometry.",
  math2: "ACT 2 Math 2: Algebra II and precalculus. No calculus.",
  biology: "ACT 2 Biology: a first high school biology course.",
  chemistry: "ACT 2 Chemistry: a first high school chemistry course.",
};

const AP_KINDS: Record<string, AiKind> = {
  "calculus-ab": "math",
  "calculus-bc": "math",
  precalculus: "math",
  statistics: "statistics",
  "computer-science-a": "code",
  "computer-science-principles": "code",
  biology: "life-science",
  chemistry: "physical-science",
  "physics-1": "physical-science",
  "physics-2": "physical-science",
  "physics-c-mechanics": "physical-science",
  "physics-c-electricity-and-magnetism": "physical-science",
  "environmental-science": "life-science",
  "us-history": "history",
  "world-history": "history",
  "european-history": "history",
  "african-american-studies": "history",
  "us-government": "social-science",
  "comparative-government": "social-science",
  "human-geography": "social-science",
  psychology: "social-science",
  macroeconomics: "economics",
  microeconomics: "economics",
  "english-language": "essay",
  "english-literature": "literature",
  "art-history": "art",
  "2-d-art-and-design": "art",
  "3-d-art-and-design": "art",
  drawing: "art",
  "music-theory": "music",
  seminar: "research",
  research: "research",
};
const PORTFOLIO =
  "A portfolio course with no written exam: help with the inquiry question, written evidence, materials and process. The artwork and its writing must be the student's own.";
/** What a student of this course most needs the tutor to know. */
const AP_NOTES: Record<string, string> = {
  "2-d-art-and-design": PORTFOLIO,
  "3-d-art-and-design": PORTFOLIO,
  drawing: PORTFOLIO,
  "calculus-ab":
    "Limits, derivatives, integrals and their applications. No series, parametric or polar topics.",
  "calculus-bc": "All of Calculus AB plus series, parametric, polar and vector functions.",
  precalculus:
    "Polynomial, rational, exponential, logarithmic, trigonometric and polar functions. No calculus.",
  "computer-science-a": "Code is in Java.",
  "computer-science-principles":
    "Code is in the exam's own pseudocode, where lists start at index 1. The Create task must be the student's own work.",
  "physics-1": "Algebra-based mechanics and fluids. No calculus.",
  "physics-2":
    "Algebra-based thermodynamics, electricity, magnetism, waves, optics and modern physics. No calculus.",
  "physics-c-mechanics": "Mechanics with calculus.",
  "physics-c-electricity-and-magnetism": "Electricity and magnetism with calculus.",
};

const EST_PROFILES: readonly Omit<AiProfile, "exam">[] = [
  {
    id: "literacy",
    name: "EST Literacy",
    kind: "literacy",
    choices: 4,
    scope:
      "EST I Literacy (2026): a Writing module, a Reading module and a mixed module of short texts.",
  },
  {
    id: "math",
    name: "EST Math",
    kind: "math",
    choices: 4,
    scope:
      "EST I Math (2026): foundational algebra, data analysis and probability, advanced algebra and functions, geometry and trigonometry. A calculator is allowed throughout. No calculus.",
  },
  {
    id: "math1",
    name: "EST Math Level 1",
    kind: "math",
    choices: 5,
    scope:
      "EST II Math Level 1 (2026): numbers, algebra and functions, plane geometry, coordinate geometry, basic trigonometry and data. No logarithms, 3D geometry, cubic equations or conditional probability.",
  },
  {
    id: "math2",
    name: "EST Math Level 2",
    kind: "math",
    choices: 5,
    scope:
      "EST II Math Level 2 (2026): complex numbers, matrices, vectors, functions with logarithms and trigonometry, conics, solids and advanced data. No series, polar or parametric topics and no calculus.",
  },
  {
    id: "biology",
    name: "EST Biology",
    kind: "life-science",
    choices: 5,
    scope:
      "EST II Biology (2026): cells and molecular biology, ecology, genetics, human body systems and plants, classification and evolution.",
  },
  {
    id: "chemistry",
    name: "EST Chemistry",
    kind: "physical-science",
    choices: 5,
    scope:
      "EST II Chemistry (2026): atoms, bonding and the periodic table, reactions and quantities, solutions and gases, rates and equilibrium, and lab skills. No buffers, entropy, free energy or resonance.",
  },
  {
    id: "physics",
    name: "EST Physics",
    kind: "physical-science",
    choices: 5,
    scope:
      "EST II Physics (2026): mechanics, electricity and magnetism, waves and optics, heat, and modern physics, without calculus. No relativity, ideal gas law, entropy or Lenz's law.",
  },
];

const PROFILES: readonly AiProfile[] = [
  ...ACT_PRACTICE_AREAS.map(({ id, name, test }) => ({
    exam: "act" as const,
    id,
    name: test === "ACT 2" ? `ACT 2 ${name}` : `ACT ${name}`,
    kind: ACT_KINDS[id]!,
    choices: 4 as const,
    scope: ACT_SCOPE[id]!,
  })),
  ...AP_SUBJECTS.map(({ slug, name }) => ({
    exam: "ap" as const,
    id: slug,
    name: name.startsWith("AP ") ? name : `AP ${name}`,
    kind: AP_KINDS[slug] ?? ("language" as const),
    choices: 4 as const,
    scope: `The AP ${name.replace(/^AP /, "")} course and exam.${AP_NOTES[slug] ? ` ${AP_NOTES[slug]}` : ""}`,
  })),
  ...EST_PROFILES.map((profile) => ({ exam: "est" as const, ...profile })),
];

export const aiProfiles = (exam: AiExam) => PROFILES.filter((profile) => profile.exam === exam);
export const aiProfile = (exam: string, id: string) =>
  PROFILES.find((profile) => profile.exam === exam && profile.id === id);

/**
 * The subject behind a practice set's area name, such as "math", "act1-form-math", "act-biology-2-1",
 * "ap-us-history-test-3" or "est-math1-4".
 */
export function aiProfileOfArea(exam: string, area: string) {
  const exact = aiProfile(exam, area);
  if (exact) return exact;
  // Longer ids first, so "math1" is not read as "math".
  return PROFILES.filter((profile) => profile.exam === exam)
    .sort((a, b) => b.id.length - a.id.length)
    .find((profile) => `-${area}-`.includes(`-${profile.id}-`));
}

/** Seconds per multiple-choice question, close to each real exam's pace. */
const ACT_SECONDS: Record<string, number> = { english: 42, math: 67, reading: 67, science: 60 };
const KIND_SECONDS: Partial<Record<AiKind, number>> = {
  math: 135,
  statistics: 135,
  code: 125,
  "physical-science": 100,
  "life-science": 90,
  essay: 80,
  history: 60,
  literature: 65,
  economics: 64,
  "social-science": 65,
};
export function aiSecondsPerQuestion({ exam, id, kind }: AiProfile) {
  if (exam === "act") return ACT_SECONDS[id] ?? 75;
  if (exam === "est") return kind === "math" ? 90 : 62;
  return KIND_SECONDS[kind] ?? 75;
}

export const AI_HELP_MODES = ["hint", "explain", "check", "special"] as const;
export type AiHelpMode = (typeof AI_HELP_MODES)[number];
