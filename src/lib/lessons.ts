export type LessonCategory = "Grammar" | "Reading" | "Expression" | "Strategy" | "Math";
export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  skillSlug: string;
  category: LessonCategory;
  focus: string;
};

export const LESSONS: Lesson[] = [
  {
    slug: "boundaries",
    title: "Sentence boundaries",
    minutes: 16,
    category: "Grammar",
    focus: "Clauses · semicolons · colons",
    skillSlug: "standard-english",
    summary:
      "Find the sentence’s skeleton, then choose punctuation that actually connects its parts.",
  },
  {
    slug: "commas",
    title: "Commas & extra information",
    minutes: 14,
    category: "Grammar",
    focus: "Essential details · paired punctuation",
    skillSlug: "standard-english",
    summary:
      "Decide what belongs to the sentence and what interrupts it. Stop using commas by ear.",
  },
  {
    slug: "agreement",
    title: "Subject–verb agreement",
    minutes: 14,
    category: "Grammar",
    focus: "Hidden subjects · singular & plural",
    skillSlug: "standard-english",
    summary: "Find the noun that controls the verb, even when other nouns are closer to the blank.",
  },
  {
    slug: "verb-forms",
    title: "Verb tense & sentence structure",
    minutes: 16,
    category: "Grammar",
    focus: "Timelines · main verbs · parallel forms",
    skillSlug: "standard-english",
    summary:
      "Use the timeline and sentence structure to choose between tense, participles, and infinitives.",
  },
  {
    slug: "modifiers",
    title: "Modifiers & logical comparisons",
    minutes: 14,
    category: "Grammar",
    focus: "Who did it? · compare like with like",
    skillSlug: "standard-english",
    summary:
      "Attach descriptions to the right person or thing and keep comparisons logically balanced.",
  },
  {
    slug: "pronouns",
    title: "Pronouns & possession",
    minutes: 14,
    category: "Grammar",
    focus: "Antecedents · apostrophes · contractions",
    skillSlug: "standard-english",
    summary:
      "Trace a pronoun to its noun and distinguish plural forms, possessives, and contractions.",
  },
  {
    slug: "transitions",
    title: "Transitions by relationship",
    minutes: 14,
    category: "Expression",
    focus: "Contrast · result · example · addition",
    skillSlug: "craft-structure",
    summary:
      "Describe the connection between two ideas before looking for a transition that expresses it.",
  },
  {
    slug: "words-in-context",
    title: "Words in context",
    minutes: 14,
    category: "Reading",
    focus: "Prediction · direction · precision",
    skillSlug: "craft-structure",
    summary: "Build a plain-language prediction from clues, then test every word against the text.",
  },
  {
    slug: "main-idea-inference",
    title: "Main idea & inference",
    minutes: 18,
    category: "Reading",
    focus: "Central claims · supported conclusions",
    skillSlug: "information-ideas",
    summary: "Separate what a passage mainly says from what its evidence allows you to conclude.",
  },
  {
    slug: "command-of-evidence",
    title: "Command of evidence",
    minutes: 18,
    category: "Reading",
    focus: "Support · weaken · tables & graphs",
    skillSlug: "information-ideas",
    summary:
      "Translate a claim into an evidence test and read data with its labels, units, and limits.",
  },
  {
    slug: "text-purpose",
    title: "Text structure & purpose",
    minutes: 14,
    category: "Reading",
    focus: "Function · organization · author’s purpose",
    skillSlug: "craft-structure",
    summary:
      "Explain what a sentence does in an argument and how the passage’s parts work together.",
  },
  {
    slug: "cross-text",
    title: "Cross-text connections",
    minutes: 14,
    category: "Reading",
    focus: "Agreement · disagreement · qualification",
    skillSlug: "craft-structure",
    summary: "Compare two precise claims and predict how one author would respond to the other.",
  },
  {
    slug: "rhetorical-synthesis",
    title: "Rhetorical synthesis",
    minutes: 14,
    category: "Expression",
    focus: "Notes · goals · relevant details",
    skillSlug: "rhetorical-synthesis",
    summary: "Turn the writer’s goal into a checklist and use only the notes that meet it.",
  },
  {
    slug: "pacing",
    title: "R&W pacing strategy",
    minutes: 12,
    category: "Strategy",
    focus: "First pass · flagging · purposeful review",
    skillSlug: "craft-structure",
    summary: "Build a flexible module plan and know exactly what to do when a question stalls.",
  },
  {
    slug: "linear-systems",
    title: "Systems of linear equations",
    minutes: 14,
    category: "Math",
    focus: "Elimination · no or infinitely many solutions",
    skillSlug: "math",
    summary: "Solve two-equation systems fast and tell how many solutions a system has.",
  },
  {
    slug: "nonlinear-functions",
    title: "Quadratic & exponential functions",
    minutes: 16,
    category: "Math",
    focus: "Vertex form · completing the square · growth",
    skillSlug: "math",
    summary: "Read each form of a function for the feature the question asks about.",
  },
  {
    slug: "percent-statistics",
    title: "Percentages & data",
    minutes: 14,
    category: "Math",
    focus: "Percent change · reverse percents · mean & median",
    skillSlug: "math",
    summary: "Track the base of every percent and see how changes move the mean and median.",
  },
  {
    slug: "circles",
    title: "Circles",
    minutes: 14,
    category: "Math",
    focus: "Center-radius form · arcs · tangents",
    skillSlug: "math",
    summary: "Complete the square to read a circle, then use arcs, sectors and tangents.",
  },
];

export function getLesson(slug: string) {
  return LESSONS.find((lesson) => lesson.slug === slug) ?? null;
}
