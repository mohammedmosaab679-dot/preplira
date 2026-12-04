import { QUESTIONS, type Question } from "./questions-core";
export { PRACTICE_GROUPS, getPracticeGroup, type PracticeGroup } from "./practice-groups";
import { getPracticeGroup } from "./practice-groups";

export { QUESTIONS };
export type { Question };

const SEC =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const WIC = "Which choice completes the text with the most logical and precise word or phrase?";
const TRANS = "Which choice completes the text with the most logical transition?";

function q(
  skill: string,
  passage: string,
  question: string,
  opts: [string, string][],
  answer: number,
): Question {
  return { skill, passage, question, answer, options: opts.map(([text, why]) => ({ text, why })) };
}

const EXTRA: Question[] = [
  q(
    "Standard English",
    "The flock of migrating geese ___ over the lake every October.",
    SEC,
    [
      ["fly", "Wrong — the subject is 'flock' (singular), not 'geese'."],
      [
        "flies",
        "Correct — 'flock' is a singular collective noun, so it takes the singular verb 'flies'.",
      ],
      ["are flying", "Wrong — plural verb, but the subject 'flock' is singular."],
      ["have flown", "Wrong — plural and the wrong tense for a recurring habit."],
    ],
    1,
  ),
  q(
    "Standard English",
    "The scientists submitted ___ findings to the journal before the deadline.",
    SEC,
    [
      [
        "their",
        "Correct — the plural possessive pronoun 'their' agrees with the plural antecedent 'scientists.'",
      ],
      [
        "they're",
        "Wrong — 'they're' means 'they are,' not the possessive form needed before 'findings.'",
      ],
      [
        "there",
        "Wrong — 'there' refers to a place or introduces a clause; it is not a possessive pronoun.",
      ],
      [
        "its",
        "Wrong — 'its' is singular and does not agree with the plural antecedent 'scientists.'",
      ],
    ],
    0,
  ),
  q(
    "Standard English",
    "Marine biologist Sylvia Earle ___ has logged more than 7,000 hours underwater, is known as 'Her Deepness.'",
    SEC,
    [
      [
        ", who",
        "Correct — the comma opens a nonessential relative clause, and 'who' is the subject of 'has logged.'",
      ],
      [
        "whom",
        "Wrong — 'whom' is an object pronoun, but this pronoun is the subject of 'has logged'; the nonessential clause also needs an opening comma.",
      ],
      [", which", "Wrong — 'which' does not normally refer to a person in this construction."],
      [
        "she",
        "Wrong — 'she' would create an ungrammatical clause sequence and would not open the nonessential modifier.",
      ],
    ],
    0,
  ),
  q(
    "Standard English",
    "By the time the bridge opened in 1937, workers ___ on it for over four years.",
    SEC,
    [
      ["work", "Wrong — present tense clashes with 1937."],
      ["have worked", "Wrong — present perfect connects to now, not to a past moment."],
      [
        "had worked",
        "Correct — past perfect shows an action completed before another past event (the opening).",
      ],
      ["will work", "Wrong — future tense makes no sense for a past event."],
    ],
    2,
  ),
  q(
    "Standard English",
    "The novel explores three themes: memory, ___ and belonging.",
    SEC,
    [
      ["loss;", "Wrong — semicolons are not used between simple items in this list."],
      [
        "loss,",
        "Correct — the comma cleanly separates the second item from the final 'and belonging' item.",
      ],
      ["loss:", "Wrong — a second colon does not belong inside this simple list."],
      ["loss.", "Wrong — a period would break the list and leave 'and belonging' as a fragment."],
    ],
    1,
  ),
  q(
    "Transitions",
    "Solar panels have become far cheaper in the last decade. ___ many homeowners still hesitate because of high installation costs.",
    TRANS,
    [
      ["Therefore,", "Wrong — cause/effect doesn't fit; cheaper panels wouldn't cause hesitation."],
      ["Similarly,", "Wrong — the second sentence contrasts with the first, not mirrors it."],
      ["However,", "Correct — cheaper panels vs. continued hesitation is a contrast."],
      ["For example,", "Wrong — the second sentence isn't an example of the first."],
    ],
    2,
  ),
  q(
    "Transitions",
    "Octopuses can change color in milliseconds. ___ they can alter the texture of their skin to mimic rocks or coral.",
    TRANS,
    [
      ["In addition,", "Correct — the second sentence adds another camouflage ability."],
      ["Nevertheless,", "Wrong — nothing contrasts; both sentences describe abilities."],
      ["As a result,", "Wrong — texture change isn't caused by color change."],
      ["In other words,", "Wrong — texture is a new point, not a restatement."],
    ],
    0,
  ),
  q(
    "Transitions",
    "The first prototype failed every stress test. ___ the engineers redesigned the frame using a lighter alloy.",
    TRANS,
    [
      ["Likewise,", "Wrong — the redesign isn't similar to the failure."],
      [
        "Consequently,",
        "Correct — the failure caused the redesign: a cause-and-effect relationship.",
      ],
      ["Conversely,", "Wrong — no opposing idea is presented."],
      ["Meanwhile,", "Wrong — the events are sequential and causal, not simultaneous."],
    ],
    1,
  ),
  q(
    "Words in Context",
    "The historian's account was ___: she cited dozens of primary sources for every claim.",
    WIC,
    [
      [
        "meticulous",
        "Correct — citing dozens of sources per claim shows extreme care and precision.",
      ],
      ["cursory", "Wrong — 'cursory' means hasty, the opposite of what's described."],
      ["whimsical", "Wrong — 'whimsical' means playful, unrelated to sourcing."],
      ["ambiguous", "Wrong — heavy citation makes the account clearer, not vaguer."],
    ],
    0,
  ),
  q(
    "Words in Context",
    "Rather than ___ the controversial policy, the mayor chose to defend it vigorously at the town meeting.",
    WIC,
    [
      [
        "champion",
        "Wrong — 'rather than' signals the opposite of defending, and 'champion' means defend.",
      ],
      [
        "repudiate",
        "Correct — 'repudiate' means reject; 'rather than' sets up rejecting vs. defending.",
      ],
      ["publicize", "Wrong — publicizing isn't the opposite of defending."],
      ["enact", "Wrong — she already supports it; enacting isn't a contrast with defending."],
    ],
    1,
  ),
  q(
    "Words in Context",
    "The drought proved so ___ that farmers in the region lost nearly half their harvest.",
    WIC,
    [
      ["negligible", "Wrong — negligible means tiny, but half the harvest was lost."],
      ["fleeting", "Wrong — fleeting means brief; severity, not duration, explains huge losses."],
      ["severe", "Correct — a drought causing half the harvest to fail is severe."],
      ["predictable", "Wrong — predictability doesn't explain the size of the loss."],
    ],
    2,
  ),
  q(
    "Information & Ideas",
    "Researchers found that students who slept at least eight hours before an exam scored, on average, 12% higher than those who slept fewer than six hours.",
    "Which choice best states a conclusion supported by the text?",
    [
      [
        "Sleep causes intelligence to increase",
        "Wrong — too broad; the study measured exam scores, not intelligence.",
      ],
      [
        "Sleep duration was associated with exam performance",
        "Correct — the data shows a relationship between sleep and scores, nothing more.",
      ],
      ["Students who study more sleep less", "Wrong — study time is never mentioned."],
      [
        "All students should sleep ten hours",
        "Wrong — ten hours appears nowhere; this overreaches.",
      ],
    ],
    1,
  ),
  q(
    "Information & Ideas",
    "Honeybees perform a 'waggle dance' whose angle indicates the direction of food relative to the sun, and whose duration indicates the distance.",
    "According to the text, what does the duration of the waggle dance communicate?",
    [
      ["The type of flower", "Wrong — flower type is never mentioned."],
      ["The direction of the food", "Wrong — direction is shown by the angle, not duration."],
      ["The distance to the food", "Correct — the text says duration indicates distance."],
      ["The amount of food available", "Wrong — quantity is not mentioned."],
    ],
    2,
  ),
  q(
    "Information & Ideas",
    "A city replaced asphalt lots with green spaces. Afterward, summer surface temperatures in those areas dropped by an average of 5°F, while nearby unchanged areas showed no drop.",
    "Which finding, if true, would most strengthen the claim that green spaces cooled the areas?",
    [
      [
        "Summer that year was hotter than usual citywide",
        "Correct — if the whole city was hotter yet the green areas still cooled, the green spaces are the likely cause.",
      ],
      ["Many residents enjoyed the new parks", "Wrong — enjoyment says nothing about temperature."],
      ["Asphalt is cheaper than grass", "Wrong — cost is irrelevant to the cooling claim."],
      [
        "The green spaces were built in spring",
        "Wrong — timing of construction doesn't test the cause.",
      ],
    ],
    0,
  ),
  q(
    "Craft & Structure",
    "Some critics dismiss graphic novels as mere entertainment. Yet works such as Art Spiegelman's Maus have won the Pulitzer Prize and are studied in universities worldwide.",
    "Which choice best describes the overall structure of the text?",
    [
      [
        "It presents a view, then offers evidence that challenges it",
        "Correct — critics' dismissal, then 'Yet' plus the Pulitzer as counterevidence.",
      ],
      ["It describes a problem, then proposes a solution", "Wrong — no solution is proposed."],
      ["It compares two novels in detail", "Wrong — only one work is named."],
      ["It traces the history of graphic novels", "Wrong — there's no historical timeline."],
    ],
    0,
  ),
  q(
    "Craft & Structure",
    "The poet describes the city at dawn as 'a sleeping giant, its breath rising in steam from a thousand vents.'",
    "The phrase 'a sleeping giant' primarily serves to",
    [
      ["criticize the city's pollution", "Wrong — the tone is atmospheric, not critical."],
      [
        "portray the city as vast and alive yet still",
        "Correct — the metaphor gives the city size, life (breath), and quiet (sleeping).",
      ],
      ["suggest the city is dangerous", "Wrong — nothing hints at a threat."],
      [
        "compare the city to a myth",
        "Wrong — it's a metaphor for the city's state, not a reference to a myth.",
      ],
    ],
    1,
  ),
  q(
    "Craft & Structure",
    "As used in the text, 'The committee will table the proposal until next month,' what does 'table' most nearly mean?",
    "Which choice best states the meaning of 'table' in context?",
    [
      ["Furnish", "Wrong — a literal furniture meaning doesn't fit."],
      ["Postpone", "Correct — 'until next month' shows the proposal is being delayed."],
      ["Display", "Wrong — displaying a proposal doesn't connect with 'until next month.'"],
      ["Approve", "Wrong — approval wouldn't need to wait a month."],
    ],
    1,
  ),
  q(
    "Rhetorical Synthesis",
    "Notes: • The Great Barrier Reef is the world's largest coral reef system. • It spans about 1,400 miles. • It contains thousands of individual reefs. The student wants to emphasize the reef system's size.",
    "Which choice most effectively uses relevant information to accomplish this goal?",
    [
      [
        "The Great Barrier Reef is a coral reef system off Australia.",
        "Wrong — location and category do not emphasize its size.",
      ],
      [
        "Spanning about 1,400 miles and containing thousands of individual reefs, the Great Barrier Reef is the world's largest coral reef system.",
        "Correct — it combines the notes that most directly emphasize the reef system's enormous scale.",
      ],
      [
        "Coral reefs provide habitat for many marine species.",
        "Wrong — that general fact does not address this reef system's size.",
      ],
      [
        "The Great Barrier Reef is made up of individual reefs.",
        "Wrong — this omits the scale details the student is supposed to emphasize.",
      ],
    ],
    1,
  ),
];

// Expert-level questions with denser traps for the diagnostic and hard practice
const HARD: Question[] = [
  q(
    "Standard English",
    "The committee's report, along with several appendices that ___ the methodology in detail, ___ submitted to the board last Friday.",
    SEC,
    [
      [
        "explains; were",
        "Wrong — 'appendices' is plural so 'explain' fits the first blank, but the subject of the second verb is the singular 'report,' so 'was' is required.",
      ],
      [
        "explain; was",
        "Correct — 'appendices' takes the plural 'explain'; the true subject 'report' (singular) takes 'was.' The phrase 'along with...' doesn't change the subject.",
      ],
      [
        "explain; were",
        "Wrong — 'along with several appendices' is a parenthetical phrase; the subject stays the singular 'report,' so 'was' is required.",
      ],
      [
        "explains; was",
        "Wrong — the relative pronoun 'that' refers to plural 'appendices,' so the verb must be 'explain.'",
      ],
    ],
    1,
  ),
  q(
    "Standard English",
    "Had the researchers anticipated the equipment failure, they ___ the experiment before the grant deadline.",
    SEC,
    [
      [
        "would complete",
        "Wrong — the inverted conditional 'Had...' requires 'would have' + past participle for a counterfactual past.",
      ],
      ["will have completed", "Wrong — future perfect clashes with the past counterfactual setup."],
      [
        "would have completed",
        "Correct — 'Had they anticipated...' is an inverted third conditional, completed by 'would have completed.'",
      ],
      [
        "completed",
        "Wrong — a simple past doesn't express the unreal, contrary-to-fact condition.",
      ],
    ],
    2,
  ),
  q(
    "Standard English",
    "The chef's tasting menu features dishes inspired by three regions: the saffron-rich stews of Valencia, Spain; the charcoal-grilled skewers of Osaka, Japan; ___",
    SEC,
    [
      [
        "and Oaxaca, Mexico, with its slow-roasted moles.",
        "Wrong — breaks parallelism; the other items are 'the [dish] of [city, country]' phrases.",
      ],
      [
        "and the slow-roasted moles of Oaxaca, Mexico.",
        "Correct — matches the parallel 'the [dish] of [city, country]' structure of the other two items.",
      ],
      [
        "plus, in Oaxaca, Mexico, moles are slow-roasted.",
        "Wrong — introduces a full clause, destroying the parallel list.",
      ],
      [
        "and Oaxaca, Mexico's slow-roasted moles.",
        "Wrong — the possessive form breaks the established pattern.",
      ],
    ],
    1,
  ),
  q(
    "Transitions",
    "Early balloons could drift for hours but could not be steered; pilots were entirely at the mercy of the wind. ___ by 1852 Henri Giffard had flown the first steam-powered airship, which could be directed against a light breeze.",
    TRANS,
    [
      [
        "However,",
        "Correct — the steerable airship contrasts with the earlier balloons' inability to be directed.",
      ],
      [
        "Consequently,",
        "Wrong — the text does not establish that the earlier limitation directly caused Giffard's invention.",
      ],
      [
        "Similarly,",
        "Wrong — a steerable airship differs from the unsteerable balloons in the key respect being discussed.",
      ],
      [
        "For instance,",
        "Wrong — Giffard's airship is not an example of an unsteerable balloon; it contrasts with one.",
      ],
    ],
    0,
  ),
  q(
    "Transitions",
    "The new alloy is lighter than steel and resists corrosion far better. ___ its production requires rare elements whose supply is concentrated in a handful of countries.",
    TRANS,
    [
      [
        "However,",
        "Correct — the second sentence introduces a drawback that contrasts with the alloy's advantages.",
      ],
      [
        "Accordingly,",
        "Wrong — the supply problem is not presented as a result of the alloy's advantages.",
      ],
      [
        "In addition,",
        "Wrong — the second sentence shifts from benefits to a disadvantage rather than simply adding a similar point.",
      ],
      ["That is,", "Wrong — the second sentence does not restate or clarify the first."],
    ],
    0,
  ),
  q(
    "Words in Context",
    "Although the diplomat's public statements were measured and conciliatory, her private correspondence revealed a growing ___ with the stalled negotiations, which she described as 'an exercise in theatrical futility.'",
    WIC,
    [
      [
        "ambivalence",
        "Wrong — ambivalence means mixed feelings; 'theatrical futility' expresses clear frustration, not uncertainty.",
      ],
      [
        "exasperation",
        "Correct — calling the talks 'an exercise in theatrical futility' shows intense irritation: exasperation.",
      ],
      [
        "trepidation",
        "Wrong — trepidation is fear or anxiety; nothing in the quote suggests fear.",
      ],
      [
        "resignation",
        "Wrong — resignation implies passive acceptance, but her biting description shows active frustration.",
      ],
    ],
    1,
  ),
  q(
    "Words in Context",
    "Far from being ___, the theory has been repeatedly ___ by experimental data gathered over four decades.",
    WIC,
    [
      [
        "refuted; corroborated",
        "Correct — 'far from being refuted' sets up the contrast: instead of being disproven, the theory was corroborated (confirmed) by data.",
      ],
      [
        "verified; corroborated",
        "Wrong — 'far from being verified' conflicts with saying the data repeatedly corroborated, or confirmed, the theory.",
      ],
      [
        "controversial; ignored",
        "Wrong — data can't 'ignore' a theory, and the pair doesn't form a coherent contrast.",
      ],
      ["novel; anticipated", "Wrong — data gathered later cannot 'anticipate' a theory."],
    ],
    0,
  ),
  q(
    "Information & Ideas",
    "In a study, two groups of rats were taught the same maze. Group A was tested after a full night's sleep; Group B was tested after being kept awake. Group A completed the maze 30% faster. However, Group B had also been handled more frequently by researchers during the sleep-deprivation procedure.",
    "Which choice best describes a limitation of the study as presented?",
    [
      [
        "The maze was too easy for the rats to solve",
        "Wrong — a 30% difference shows the maze discriminated between groups.",
      ],
      [
        "The handling difference is a confounding variable",
        "Correct — because Group B was handled more, the faster times might stem from handling, not sleep; the groups differ in two ways.",
      ],
      [
        "Rats cannot form memories of mazes",
        "Wrong — both groups learned the maze; the premise is contradicted.",
      ],
      [
        "Thirty percent is too small to matter",
        "Wrong — the text gives no basis for dismissing the size of the effect.",
      ],
    ],
    1,
  ),
  q(
    "Information & Ideas",
    "Economist Mara Jensen argues that a city's decision to subsidize rooftop gardens was wasteful, noting that the gardens supply less than 1% of the city's produce. Urban planner David Okafor responds that the program's budget was never intended to address food supply.",
    "Okafor's response most directly suggests that Jensen's argument",
    [
      [
        "relies on outdated data about the gardens' output",
        "Wrong — Okafor doesn't dispute the 1% figure.",
      ],
      [
        "overlooks the program's actual purpose",
        "Correct — Okafor says food supply was never the goal, so judging it by food output misses its purpose.",
      ],
      [
        "exaggerates the cost of the subsidies",
        "Wrong — cost is never mentioned by either speaker.",
      ],
      [
        "ignores evidence that gardens improve air quality",
        "Wrong — air quality is never mentioned; this invents a specific benefit.",
      ],
    ],
    1,
  ),
  q(
    "Craft & Structure",
    "The following is from a historian's essay: 'We remember 1969 as the year humanity first walked on the Moon. We forget that it was also the year the ARPANET sent its first stuttering message between two university computers — a transmission that crashed the network after two letters. One achievement filled stadiums with celebration; the other was noted by almost no one. History, it seems, is a poor prophet of its own turning points.'",
    "Which choice best states the main idea of the text?",
    [
      [
        "The Moon landing was less important than the ARPANET",
        "Wrong — the author never ranks the two; the point is about unpredictability, not importance.",
      ],
      [
        "Technological progress is usually celebrated by the public",
        "Wrong — the ARPANET example shows the opposite.",
      ],
      [
        "Events that transform history may go unrecognized at the time",
        "Correct — the contrast between the celebrated landing and the ignored network illustrates that history's 'turning points' aren't obvious when they happen.",
      ],
      [
        "The ARPANET failed because of technical problems",
        "Wrong — the crash is a vivid detail, not the main idea.",
      ],
    ],
    2,
  ),
  q(
    "Craft & Structure",
    "Passage 1: 'Mandatory voting laws, used in countries like Australia, boost turnout above 90% and make elections more representative.' Passage 2: 'Compelled voters often cast random or uninformed ballots, so high turnout under compulsion can dilute, rather than strengthen, the quality of democratic choice.'",
    "Based on the texts, the author of Passage 2 would most likely respond to the claim in Passage 1 by arguing that",
    [
      [
        "Australia's turnout statistics are inaccurate",
        "Wrong — Passage 2 never questions the data.",
      ],
      [
        "higher turnout does not necessarily mean better representation",
        "Correct — Passage 2's point is that compelled, uninformed voting can weaken democratic choice, directly challenging the 'more representative' claim.",
      ],
      [
        "voting should be optional in all democracies",
        "Wrong — this overreaches; Passage 2 critiques compulsion's effects but never states a policy conclusion.",
      ],
      [
        "random ballots cancel each other out",
        "Wrong — this contradicts Passage 2's concern that random ballots dilute quality.",
      ],
    ],
    1,
  ),
  q(
    "Rhetorical Synthesis",
    "Notes: • The axolotl can regenerate entire limbs. • Its genome is ten times larger than the human genome. • Wild axolotls are found only in Lake Xochimilco, Mexico. • The species is critically endangered in the wild. A student wants to introduce the axolotl to an audience unfamiliar with it by explaining why scientists value it.",
    "Which choice most effectively uses relevant information to accomplish this goal?",
    [
      [
        "The axolotl, found only in Lake Xochimilco, Mexico, is critically endangered in the wild.",
        "Wrong — this stresses rarity and location, not why scientists value it.",
      ],
      [
        "The axolotl's genome is ten times larger than the human genome.",
        "Wrong — genome size alone doesn't convey scientific value to a general audience.",
      ],
      [
        "Scientists prize the axolotl because it can regenerate entire limbs — an ability that makes it a unique window into regrowth.",
        "Correct — connects the regeneration fact directly to scientific value, matching the stated goal.",
      ],
      [
        "Lake Xochimilco, the axolotl's only wild habitat, is in Mexico.",
        "Wrong — habitat information says nothing about scientific value.",
      ],
    ],
    2,
  ),
];

export const BANK: Question[] = [...QUESTIONS, ...EXTRA];
export const HARD_BANK: Question[] = HARD;
export const ALL_QUESTIONS: Question[] = [...BANK, ...HARD_BANK];

export function questionKey(question: Question): string {
  const input = `${question.skill}\u0000${question.passage}\u0000${question.question}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `q-${(hash >>> 0).toString(16).padStart(8, "0")}`;
}

export const SKILLS = Array.from(new Set(BANK.map((x) => x.skill)));

// Deterministic PRNG so every test id always maps to the same questions
function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export const TEST_SIZE = 6;
export const TEST_COUNT = 40;
const THEMES = [
  "Grammar Gauntlet",
  "Context Clash",
  "Logic Ladder",
  "Transition Trial",
  "Evidence Arena",
  "Word Duel",
  "Structure Sprint",
  "Synthesis Showdown",
];
const LEVELS = ["Core", "Mixed", "Hard", "Expert"];

export type CompTest = { id: number; name: string; level: string; questions: Question[] };

export function getTest(id: number): CompTest | null {
  if (!Number.isInteger(id) || id < 1 || id > TEST_COUNT) return null;
  const r = rng(id);
  const levelIndex = (id - 1) % LEVELS.length;
  const level = LEVELS[levelIndex]!;
  // Every level has a genuinely different source mix. The core bank is not
  // labeled "easy" because its questions do not carry calibrated difficulty metadata.
  const source =
    levelIndex === 0
      ? BANK
      : levelIndex === 1
        ? [...BANK, ...HARD_BANK]
        : levelIndex === 2
          ? [...HARD_BANK, ...BANK.slice(-HARD_BANK.length)]
          : HARD_BANK;
  const pool = [...source];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  return {
    id,
    name: `${THEMES[(id - 1) % THEMES.length]} #${Math.ceil(id / THEMES.length)}`,
    level,
    questions: pool.slice(0, TEST_SIZE),
  };
}

export function questionsForGroup(slug: string): Question[] {
  const group = getPracticeGroup(slug);
  if (!group) return [];
  return [...BANK, ...HARD_BANK].filter((question) => group.skills.includes(question.skill));
}

export const ALL_TESTS: CompTest[] = Array.from({ length: TEST_COUNT }, (_, i) => getTest(i + 1)!);
