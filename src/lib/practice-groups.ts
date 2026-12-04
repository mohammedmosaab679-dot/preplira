/** The four Reading and Writing skill groups that have their own practice page. */
export type PracticeGroup = {
  slug: string;
  title: string;
  description: string;
  skills: string[];
};

export const PRACTICE_GROUPS: PracticeGroup[] = [
  {
    slug: "craft-structure",
    title: "Craft & Structure",
    description: "Words in context, text structure, purpose, and cross-text connections.",
    skills: ["Craft & Structure", "Words in Context", "Transitions"],
  },
  {
    slug: "information-ideas",
    title: "Information & Ideas",
    description: "Main ideas, inferences, evidence, and quantitative reasoning from short texts.",
    skills: ["Information & Ideas"],
  },
  {
    slug: "standard-english",
    title: "Standard English",
    description: "Sentence boundaries, agreement, modifiers, punctuation, and usage.",
    skills: ["Standard English"],
  },
  {
    slug: "rhetorical-synthesis",
    title: "Rhetorical Synthesis",
    description: "Use notes strategically to accomplish a specific writing goal.",
    skills: ["Rhetorical Synthesis"],
  },
];

export function getPracticeGroup(slug: string) {
  return PRACTICE_GROUPS.find((group) => group.slug === slug) ?? null;
}
