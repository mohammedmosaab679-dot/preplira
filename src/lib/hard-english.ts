import type { ExamFigure, ExamQuestion } from "./exam-bank";

/** Hand-written, original hard Reading & Writing questions. People and studies are fictional. */
type Item = {
  skill: string;
  passage: string;
  prompt: string;
  choices: [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
  explanation: string;
  figure?: ExamFigure;
};

const WORD_PROMPT =
  "Which choice completes the text with the most logical and precise word or phrase?";
const COMPLETE_PROMPT = "Which choice most logically completes the text?";
const STANDARD_PROMPT =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const TRANSITION_PROMPT = "Which choice completes the text with the most logical transition?";

const ITEMS: Item[] = [
  {
    skill: "Words in Context",
    passage:
      "Although critics initially dismissed the composer's late quartets as ___, later listeners recognized that their apparent disorder concealed an intricate system of recurring motifs.",
    prompt: WORD_PROMPT,
    choices: ["derivative", "incoherent", "sentimental", "austere"],
    correct: 1,
    explanation:
      'The contrast with "an intricate system" and the phrase "apparent disorder" show that critics found the music lacking in logical order.',
  },
  {
    skill: "Words in Context",
    passage:
      "The historian's account is notable less for uncovering new documents than for its ___ reading of familiar ones: she notices qualifications and hesitations that generations of scholars, skimming for names and dates, passed over.",
    prompt: WORD_PROMPT,
    choices: ["cursory", "partisan", "nostalgic", "discerning"],
    correct: 3,
    explanation: "Noticing subtle details that others missed shows perceptive judgment.",
  },
  {
    skill: "Words in Context",
    passage:
      "Because the species' range contracted so gradually, its decline remained ___ for decades: each annual survey differed only slightly from the last, and no single year offered cause for alarm.",
    prompt: WORD_PROMPT,
    choices: ["inconspicuous", "precipitous", "reversible", "exaggerated"],
    correct: 0,
    explanation: "Small yearly changes that raised no alarm made the decline hard to notice.",
  },
  {
    skill: "Inferences",
    passage:
      "Ceramic vessels from a coastal settlement contain residues of fish oil, yet the settlement's refuse pits hold very few fish bones. Archaeologist Dalia Moreno notes that bones are often discarded where fish are processed rather than where they are eaten, and that abundant bone deposits occur at tidal flats a day's walk away. Taken together, these findings suggest that the settlement's inhabitants ___",
    prompt: COMPLETE_PROMPT,
    choices: [
      "used the vessels only to store goods received through distant trade.",
      "stopped eating fish soon after the settlement was founded.",
      "ate fish that had been prepared elsewhere before being carried to the settlement.",
      "caught most of their fish in waters directly beside the settlement.",
    ],
    correct: 2,
    explanation:
      "Oil residue shows fish were consumed, while bones at the distant flats point to processing there.",
  },
  {
    skill: "Inferences",
    passage:
      "When the city of Varnholt introduced a fee for driving downtown, car traffic there fell 18 percent, but retail sales did not change. Some merchants had predicted that the fee would drive customers away. A survey conducted before the fee began, however, found that most downtown shoppers already arrived by train or bus. The merchants' prediction therefore most likely failed because it ___",
    prompt: COMPLETE_PROMPT,
    choices: [
      "overestimated the share of downtown shoppers who would be affected by a charge on driving.",
      "assumed that the fee would be too small to change how often people drove.",
      "ignored evidence that shoppers would begin driving downtown more often.",
      "treated train and bus riders as more likely than drivers to shop downtown.",
    ],
    correct: 0,
    explanation:
      "Because most shoppers did not drive, a driving fee touched relatively few of them.",
  },
  {
    skill: "Inferences",
    passage:
      "In the laboratory, leaf beetle larvae raised on low-nitrogen plants matured more slowly than those raised on high-nitrogen plants but reached the same adult size. In open field plots, low-nitrogen plants supported far fewer surviving beetles; when cages excluded predators, that difference disappeared. These results suggest that low-nitrogen plants reduce beetle numbers in the field chiefly because ___",
    prompt: COMPLETE_PROMPT,
    choices: [
      "adults reared on such plants are too small to reproduce.",
      "predators are more strongly attracted to the taste of such plants.",
      "larvae on such plants cannot obtain enough nitrogen to reach adulthood.",
      "slower development leaves larvae exposed to predators for a longer time.",
    ],
    correct: 3,
    explanation:
      "Removing predators erased the difference, and the known effect of low nitrogen is slower growth.",
  },
  {
    skill: "Text Structure and Purpose",
    passage:
      "Early descriptions of whistled speech treated it as a simple signaling code, useful only for brief messages across mountain valleys. Recordings made by phonetician Aino Salmi complicate that view: skilled whistlers preserve the vowel contrasts and rhythm of the spoken language, allowing listeners to follow sentences they have never heard before. Salmi cautions, however, that this fluency fades in communities where whistling is no longer needed for daily work.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It describes a practice, explains its origins, and predicts its spread to new regions.",
      "It presents an earlier view, offers evidence that challenges it, and notes a condition that limits the practice.",
      "It compares two theories, rejects both, and proposes a method for testing a third.",
      "It outlines a research plan, lists its likely obstacles, and recommends a change in funding.",
    ],
    correct: 1,
    explanation: "The text moves from the old view, to Salmi's contrary evidence, to her caution.",
  },
  {
    skill: "Central Ideas and Details",
    passage:
      "Museums often present restoration as a return to an object's original state. Conservator Hana Okoye argues that this framing misleads. Every cleaning removes evidence of an object's later life, from old repairs to the traces left by generations of handling, and every addition reflects present-day judgments about how the object ought to look. For Okoye, restoration is therefore less a recovery of the past than a decision about which past to preserve.",
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Okoye believes that museums should stop displaying objects that have been repaired.",
      "Okoye argues that older restoration methods were more accurate than current ones.",
      "Okoye contends that restoration involves choices about an object's history rather than simply recovering its original form.",
      "Okoye claims that visitors care more about an object's appearance than about its age.",
    ],
    correct: 2,
    explanation: "The final sentence states her central claim about choosing which past to keep.",
  },
  {
    skill: "Command of Evidence",
    passage:
      "Ecologist Priya Raman hypothesizes that kestrels in cities begin nesting earlier than rural kestrels because streetlights extend the hours during which the birds can hunt.",
    prompt: "Which finding, if true, would most directly support Raman's hypothesis?",
    choices: [
      "Within one city, kestrels in brightly lit districts lay eggs earlier than kestrels in dark parks, although prey is equally abundant in both areas.",
      "City kestrels eat a wider variety of prey than rural kestrels do.",
      "Rural kestrels usually build their nests higher above the ground than city kestrels do.",
      "Kestrels in cities and rural areas raise about the same number of chicks each year.",
    ],
    correct: 0,
    explanation: "This isolates lighting as the factor linked to earlier nesting.",
  },
  {
    skill: "Command of Evidence",
    passage:
      "Agronomist Teodor Lund measured how much a winter cover crop raised spring soil moisture on the same farm in three years with different rainfall. He concluded that the crop's benefit was greatest when rainfall was lowest.",
    prompt: "Which choice most effectively uses data from the graph to support Lund's conclusion?",
    choices: [
      "The cover crop raised soil moisture in the wet year and in the moderate year.",
      "The gain in soil moisture was 4 points in the moderate year.",
      "The gain in the wet year was 2 points, which was smaller than the gain in the moderate year.",
      "The gain was 7 points in the dry year, compared with 4 points in the moderate year and 2 points in the wet year.",
    ],
    correct: 3,
    explanation: "Only this choice compares the driest year with both wetter years.",
    figure: {
      kind: "bars",
      title: "Soil moisture gain (points)",
      bars: [
        { label: "Wet year", value: 2 },
        { label: "Moderate year", value: 4 },
        { label: "Dry year", value: 7 },
      ],
    },
  },
  {
    skill: "Cross-Text Connections",
    passage:
      "Text 1\nUrban planners often argue that protected bike lanes reduce car traffic because new cyclists leave their cars at home. They point to several cities where cycling rose sharply soon after such lanes were built.\n\nText 2\nTransportation researcher Mateus Prado surveyed riders on newly protected corridors and found that most had previously walked or taken transit. Car volumes on those corridors barely changed, he reports, although the lanes may still make streets safer.",
    prompt:
      "Based on the texts, how would Prado most likely respond to the planners' argument in Text 1?",
    choices: [
      "By claiming that protected lanes tend to make streets less safe for cyclists",
      "By pointing out that a rise in cycling does not necessarily mean that fewer people are driving",
      "By agreeing that cyclists in these cities have mostly given up driving",
      "By arguing that cycling has not actually increased on protected corridors",
    ],
    correct: 1,
    explanation: "Prado found that new riders mostly came from walking and transit, not cars.",
  },
  {
    skill: "Cross-Text Connections",
    passage:
      "Text 1\nThe spare sentences of novelist Ilse Varga, critics often say, are the product of relentless cutting. They imagine her pruning long, ornate drafts until only the essentials remain.\n\nText 2\nVarga's manuscripts tell a different story. Her earliest drafts consist of fragments only a few words long, and successive versions grow as she adds just enough to let each sentence stand. The finished prose is spare, but it was reached by accumulation.",
    prompt:
      "Based on the texts, how would the author of Text 2 most likely view the critics' claim in Text 1?",
    choices: [
      "As correct about the style of Varga's finished prose but mistaken about how she achieved it",
      "As persuasive because Varga's manuscripts show extensive cutting",
      "As unfair because Varga's finished prose is actually ornate",
      "As irrelevant because a writer's drafts reveal nothing about her methods",
    ],
    correct: 0,
    explanation: "Text 2 accepts that the prose is spare but says it grew by addition.",
  },
  {
    skill: "Inferences",
    passage:
      "Aunt Corvina never said that she disapproved of the new curtains. She merely admired, at some length, the old ones, recalling how well they had kept out the afternoon sun, how faithfully they had been mended, and how few people nowadays understood the value of a thing that did not call attention to itself. Then she sat down with her back to the window.",
    prompt: "Based on the text, what can most reasonably be inferred about Aunt Corvina?",
    choices: [
      "She cannot remember what the old curtains looked like.",
      "She hopes to buy curtains like the new ones for herself.",
      "She conveys her dislike of the new curtains without stating it directly.",
      "She moved her chair to get a better view of the garden.",
    ],
    correct: 2,
    explanation: "Her praise of the old curtains and turned back reveal unspoken disapproval.",
  },
  {
    skill: "Central Ideas and Details",
    passage:
      "I called the river idle once,\nfor all its wandering through the plain,\nits long delays at every stone,\nits turning back to turn again.\nNow, weary of the straightest road,\nI watch the water take its time\nand reach, by every slow excuse,\nthe sea it never hurried toward.",
    prompt:
      "Which choice best describes how the speaker's view changes over the course of the poem?",
    choices: [
      "The speaker comes to appreciate an unhurried course that was once dismissed.",
      "The speaker grows frustrated by the river's failure to reach the sea.",
      "The speaker decides that roads are more beautiful than rivers.",
      "The speaker begins to fear the power of moving water.",
    ],
    correct: 0,
    explanation: 'The speaker moves from calling the river "idle" to admiring its patient arrival.',
  },
  {
    skill: "Boundaries",
    passage:
      "The observatory's oldest photographic plates, fragile and easily scratched, were digitized ___ plates, stored in climate-controlled vaults, could safely wait.",
    prompt: STANDARD_PROMPT,
    choices: ["first, newer", "first newer", "first; newer", "first and, newer"],
    correct: 2,
    explanation: "A semicolon correctly joins the two independent clauses.",
  },
  {
    skill: "Standard English: Form, Structure, and Sense",
    passage:
      "The collection of letters, diaries, and shipping ledgers that the archivist assembled over three decades ___ now the principal source for historians of the port.",
    prompt: STANDARD_PROMPT,
    choices: ["are", "is", "were", "have been"],
    correct: 1,
    explanation: 'The singular subject "collection" requires "is."',
  },
  {
    skill: "Standard English: Form, Structure, and Sense",
    passage: "Trained as a cartographer before she turned to painting, ___",
    prompt: STANDARD_PROMPT,
    choices: [
      "the landscapes of Lucia Ferro contain the precise contour lines of survey maps.",
      "precise contour lines from survey maps appear in Lucia Ferro's landscapes.",
      "survey maps inspired the contour lines in the landscapes of Lucia Ferro.",
      "Lucia Ferro filled her landscapes with the precise contour lines of survey maps.",
    ],
    correct: 3,
    explanation: "The opening phrase describes Ferro, so her name must come right after it.",
  },
  {
    skill: "Transitions",
    passage:
      "Planners expected the new bridge toll to reduce the number of vehicles crossing the river each day. ___ crossings rose during the first year, as drivers paid to avoid long delays in the aging tunnel nearby.",
    prompt: TRANSITION_PROMPT,
    choices: ["Similarly,", "For instance,", "Instead,", "Moreover,"],
    correct: 2,
    explanation: "The actual result was the opposite of what planners expected.",
  },
  {
    skill: "Transitions",
    passage:
      "Honeybee foragers share the location of food through movements performed inside the hive. Many stingless bees, ___ lay scent trails that nestmates can follow directly to a flower patch.",
    prompt: TRANSITION_PROMPT,
    choices: ["by contrast,", "for example,", "as a result,", "in addition,"],
    correct: 0,
    explanation: "The sentence presents a different method of communication.",
  },
  {
    skill: "Rhetorical Synthesis",
    passage:
      "While researching historic bridges, a student has taken the following notes:\n• The Alder Bridge was completed in 1887.\n• The Marrow Bridge was completed in 1931.\n• The Alder Bridge is built of hand-cut limestone.\n• The Marrow Bridge is built of reinforced concrete.\n• Both bridges were designed to survive severe spring floods.",
    prompt:
      "The student wants to emphasize a similarity between the two bridges. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "The Alder Bridge is limestone, while the Marrow Bridge is reinforced concrete.",
      "Although built decades apart from different materials, the Alder and Marrow Bridges were both designed to survive severe spring floods.",
      "The Marrow Bridge was completed in 1931, 44 years after the Alder Bridge.",
      "The Alder Bridge, completed in 1887, is built of hand-cut limestone.",
    ],
    correct: 1,
    explanation: "Only this choice highlights what the bridges have in common.",
  },
];

export const HARD_ENGLISH_BATCH: ExamQuestion[] = ITEMS.map(({ correct, ...item }, index) => ({
  ...item,
  id: `hard-rw-${String(index + 1).padStart(3, "0")}`,
  section: "rw",
  answer: String(correct),
  difficulty: "advanced",
  input: "choice",
}));
