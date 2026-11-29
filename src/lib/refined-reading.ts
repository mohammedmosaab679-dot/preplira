import type { ExamQuestion } from "./exam-bank";

type Draft = {
  type: string;
  passage: string;
  prompt: string;
  choices: [string, string, string, string];
  explanation: string;
  underlinedText?: string;
};
/** Original questions reviewed for evidence scope and plausible, mutually exclusive alternatives. */
const drafts: Draft[] = [
  {
    type: "Cross-Text Connections",
    passage:
      "Text 1\nAn economic historian argues that the arrival of a railway caused a mountain town's craft industry to decline. Workshop closures accelerated shortly after the station opened, and cheaper manufactured goods could then reach the town.\n\nText 2\nA second historian finds that orders for local crafts had begun falling several years before the railway arrived. She nevertheless notes that workshops closest to the station closed sooner than equally indebted workshops farther away, even after accounting for differences in their customers.",
    prompt: "How would the second historian most likely assess the explanation in Text 1?",
    choices: [
      "The railway may have accelerated a decline whose beginnings require an additional explanation.",
      "The earlier fall in orders establishes that the railway made no contribution to workshop closures.",
      "The workshop comparisons establish that railway access caused the earlier reduction in orders.",
      "The railway probably caused the entire decline, although indebted workshops experienced it first.",
    ],
    explanation:
      "Earlier declining orders limit the railway explanation's scope. The later workshop comparison still supports a possible additional railway effect.",
  },
  {
    type: "Cross-Text Connections",
    passage:
      "Text 1\nA conservation report recommends treating an entire wetland as one management unit. Its authors argue that dividing the area into separately managed parcels would overlook the movement of water and animals across parcel boundaries.\n\nText 2\nAn ecologist agrees that the parcels are connected but finds that identical water-level targets reduce nesting success in some parcels while increasing it in others. She recommends coordinating water releases across the wetland while allowing each parcel's targets to reflect its vegetation and breeding season.",
    prompt: "Which choice best describes the relationship between the recommendations?",
    choices: [
      "The ecologist retains coordination across the wetland while challenging the need for uniform local targets.",
      "The ecologist rejects the report's account of connections between parcels in favor of independent management.",
      "The report anticipates the ecologist's proposal by recommending different targets for each breeding season.",
      "The ecologist endorses identical targets provided that managers coordinate the timing of water releases.",
    ],
    explanation:
      "Text 2 accepts interconnectedness and coordination but distinguishes them from imposing the same target everywhere.",
  },
  {
    type: "Cross-Text Connections",
    passage:
      "Text 1\nA literary scholar reads a novelist's repeated use of unfinished letters as a sign that the characters cannot communicate their feelings. The letters begin confidently but break off before the writers identify what they want from their readers.\n\nText 2\nAnother scholar points out that the intended recipients often change their behavior after finding the unfinished letters. In her view, the missing endings invite recipients to interpret what remains unsaid, although those interpretations occasionally differ from the writers' intentions.",
    prompt:
      "The second scholar would most likely qualify the first scholar's interpretation by arguing that the letters",
    choices: [
      "can affect recipients despite leaving the writers' intentions partly unresolved.",
      "communicate their writers' intended requests more precisely because they remain unfinished.",
      "fail as communication only when recipients already know the writers' feelings.",
      "are completed in the recipients' minds in ways that consistently fulfill the writers' aims.",
    ],
    explanation:
      "Behavioral changes show an effect, but differing interpretations prevent a claim of precise or consistently successful communication.",
  },
  {
    type: "Cross-Text Connections",
    passage:
      "Text 1\nA museum curator argues that replacing faded pigments with their original colors would restore a mural's intended visual balance. Surviving paint beneath its frame indicates that the background was once much brighter than it appears today.\n\nText 2\nA conservator accepts the evidence about the background but notes that its neighboring pigments have changed at different rates. Brightening only the background could therefore produce a contrast that existed neither when the mural was painted nor at any later point in its history.",
    prompt: "What is the conservator's principal objection to the curator's proposal?",
    choices: [
      "Recovering one original color may fail to recover the original relationship among colors.",
      "Paint preserved beneath the frame cannot provide evidence of the background's earlier brightness.",
      "A mural's intended balance depends mainly on contrasts introduced by uneven fading.",
      "Replacing every faded pigment would preserve more historical evidence than leaving them intact.",
    ],
    explanation:
      "The conservator accepts the preserved paint evidence but questions the inference from one restored component to the overall balance.",
  },
  {
    type: "Inferences",
    passage:
      "A researcher studying an island language found that speakers used two different terms for the same coastal inlet. Older interviewees generally used one term, while younger speakers used the other. This initially seemed to document a change between generations. However, recordings made thirty years earlier contain both terms, and several people who used the newer term in public interviews used the older one while describing family fishing trips. The researcher therefore separated the age of a speaker from the setting in which a term was used before interpreting the interview results.",
    prompt: "Which inference is best supported by the text?",
    choices: [
      "Differences between interview settings could partly account for the apparent relationship between age and term choice.",
      "The public interviews establish that the younger speakers did not know the older term.",
      "The earlier recordings show that speakers used both terms equally often in every setting.",
      "The term used on family fishing trips was introduced after the public interviews were recorded.",
    ],
    explanation:
      "The same speakers' differing choices across settings show that age alone may not explain the observed distribution. Equal frequencies and dates of introduction are not established.",
  },
  {
    type: "Inferences",
    passage:
      "Engineers tested two insulating materials in identical containers. Material A reduced heat loss more than material B when the containers were dry. After repeated exposure to humid air, however, containers using A lost heat faster, while the performance of B changed little. Returning A to a dry environment restored most of its initial advantage. The engineers did not measure how quickly either material absorbed moisture. Their results therefore distinguish a reversible change in performance from a permanent loss of insulating ability without identifying the physical process responsible.",
    prompt: "Which conclusion is most strongly supported?",
    choices: [
      "A's relative performance depends on environmental conditions even though its poorer humid-air performance need not be permanent.",
      "A absorbs moisture faster than B, which explains the difference between the humid-air results.",
      "B provides better insulation than A whenever either material has previously encountered humid air.",
      "Drying A removes all effects of humidity, so future tests would reproduce its initial performance exactly.",
    ],
    explanation:
      "The experiment establishes condition-dependent performance and substantial recovery. It does not identify absorption rates or demonstrate complete recovery.",
  },
  {
    type: "Command of Evidence",
    passage:
      "A team found that seedlings planted near a certain shrub survived dry weeks more often than seedlings planted in open ground. The team proposed that shade from the shrub reduced water loss. A colleague suggested that richer soil under the shrubs, rather than shade, explained the difference. To distinguish these explanations, the researchers planned to grow seedlings in identical soil, using screens that reproduce the shrub's shade without changing the amount of rainfall reaching the soil. They would compare those seedlings with unscreened seedlings during equally dry conditions.",
    prompt:
      "Which result would most directly support the team's proposed explanation over the colleague's?",
    choices: [
      "Screened seedlings lose less water and survive more often than unscreened seedlings grown in the same soil.",
      "Seedlings in soil collected beneath shrubs survive more often than seedlings in soil from open ground.",
      "The amount of rainfall reaching screened soil matches the amount reaching unscreened soil.",
      "Both screened and unscreened seedlings survive more often when additional water is supplied.",
    ],
    explanation:
      "The first result changes shade while holding soil constant and connects shade to both the proposed mechanism and survival. The rainfall comparison is a control, not evidence of the effect.",
  },
  {
    type: "Command of Evidence",
    passage:
      "An art historian dates a group of unsigned sketches to a painter's early career because they use a paper stock common in the city where the painter trained. A colleague notes that artists sometimes kept unused paper for decades. The historian acknowledges this possibility but argues that the paper still supports an early date because it ceased being manufactured before the painter moved away. The disagreement concerns whether the age and location of a material can establish when an artist actually used it.",
    prompt: "Which discovery would most seriously weaken the historian's reasoning?",
    choices: [
      "A documented late-career drawing by the painter uses paper from the same stock as the unsigned sketches.",
      "Several other artists working in the training city bought the same paper stock during the painter's youth.",
      "The manufacturer supplied paper to the city for several years before the painter began training there.",
      "The unsigned sketches depict subjects that also appear in some of the painter's early signed works.",
    ],
    explanation:
      "A verified late use directly undermines the inference from an early manufacturing date to an early drawing date. The other findings remain compatible with an early date.",
  },
  {
    type: "Text Structure and Purpose",
    passage:
      "A historian investigating a town's early market consulted both tax rolls and merchants' letters. The tax rolls suggested that trade expanded steadily over twenty years. The letters described repeated shortages and abrupt interruptions. Neither source, she argues, supplies a complete account on its own. Taxes were assessed annually and could smooth over brief disruptions; merchants wrote most often when deliveries failed. The disagreement between the records thus reveals something about the circumstances of their production as well as about the market they describe.",
    underlinedText: "merchants wrote most often when deliveries failed",
    prompt: "What is the main function of the underlined portion?",
    choices: [
      "It identifies a feature of how one source was produced that helps explain its emphasis on disruption.",
      "It supplies evidence that merchants deliberately exaggerated the severity of shortages to reduce taxes.",
      "It establishes that the tax rolls describe a different twenty-year period from the merchants' letters.",
      "It demonstrates that annual tax records are more accurate than letters about individual deliveries.",
    ],
    explanation:
      "The timing of correspondence explains the letters' selective emphasis. It does not establish dishonest reporting or rank the sources' overall accuracy.",
  },
  {
    type: "Text Structure and Purpose",
    passage:
      "When a composer first heard recordings of her early works, she was surprised by passages she remembered as slow. They seemed brisker than anything she would now write. At first she attributed the difference to an inaccurate memory of the performances. After comparing dated scores, however, she found that the tempo markings themselves had changed across her career. The recordings had prompted a question about memory, but the scores allowed her to distinguish a change in recollection from a change in compositional practice.",
    prompt: "Which choice best describes the text's overall structure?",
    choices: [
      "An unexpected impression prompts an initial explanation, which a comparison of independent records leads the composer to revise.",
      "A composer's dissatisfaction with an early performance leads her to replace its tempo markings with new ones.",
      "Two conflicting accounts of a performance are reconciled by identifying errors in a surviving recording.",
      "An assumption about changes in composition is confirmed solely by a composer's recollection of her early works.",
    ],
    explanation:
      "The initial memory explanation is reconsidered using dated scores. Neither revising the early scores nor recording errors is described.",
  },
  {
    type: "Rhetorical Synthesis",
    passage:
      "While researching a topic, a student has taken the following notes:\n• A mobile library visits three rural villages each week.\n• Residents requested evening visits because many work during the day.\n• After evening visits began, borrowing increased in two villages.\n• Borrowing remained stable in the third village, where evening bus service ends early.\n• The library has not yet surveyed residents who do not borrow books.",
    prompt:
      "The student wants to describe a limitation of the evidence that evening visits improved access for all residents. Which choice best accomplishes this goal?",
    choices: [
      "Borrowing rose in two villages, but the available records do not show whether residents who borrow no books gained better access.",
      "Residents requested evening visits because daytime work prevented some of them from visiting the mobile library.",
      "The mobile library visits three villages weekly, and borrowing remained stable in the village with limited evening transport.",
      "The increase in borrowing in two villages followed the introduction of evening visits requested by local residents.",
    ],
    explanation:
      "All four choices use notes, but only the first identifies the missing evidence about the full population named in the goal.",
  },
  {
    type: "Rhetorical Synthesis",
    passage:
      "While researching a topic, a student has taken the following notes:\n• A historical atlas prints maps from two coastal surveys.\n• The first survey marked the boundary between land and water at high tide.\n• The second marked the boundary at low tide.\n• The second survey shows a wider area of exposed shore.\n• Both surveys used the same scale and covered the same coastline.",
    prompt:
      "The student wants to explain why the maps alone do not demonstrate a change in the coastline over time. Which choice best accomplishes this goal?",
    choices: [
      "The surveys used different tidal boundaries, so the wider shore on one map may reflect how the boundary was defined.",
      "Although the maps use the same scale, the second survey shows a wider area of exposed shore than the first.",
      "Both surveys cover the same coastline, allowing readers of the historical atlas to compare their mapped areas.",
      "The first survey recorded high tide, whereas the second survey recorded low tide along the same coast.",
    ],
    explanation:
      "The first choice explicitly connects the differing definitions to the inference the goal asks the student to evaluate. The last merely lists the difference.",
  },
];

const contexts = [
  [
    "distribution",
    "seeds recovered from the excavation",
    "several of which were found far from the storage pits",
    "suggests that food was processed in more than one part of the settlement",
  ],
  [
    "pattern",
    "changes in the birds' departure times",
    "some of which occurred before local temperatures fell",
    "indicates that temperature alone did not determine when the birds migrated",
  ],
  [
    "comparison",
    "letters sent from the two ports",
    "many of which mention delays absent from official logs",
    "reveals a difference between recorded shipping schedules and merchants' experiences",
  ],
  [
    "collection",
    "sketches of the bridge's early designs",
    "including several that show a tower missing from the final version",
    "documents how the engineer adapted the structure to the riverbank",
  ],
  [
    "sequence",
    "mineral layers in the cave walls",
    "the oldest of which formed during a period of low rainfall",
    "provides a record of changes that nearby surface deposits no longer preserve",
  ],
  [
    "arrangement",
    "sensors installed along the stream",
    "most of which transmit readings at ten-minute intervals",
    "allows the researchers to distinguish an upstream change from a local disturbance",
  ],
  [
    "analysis",
    "annotations in successive editions of the atlas",
    "some of which contradict the printed place names",
    "shows how readers adapted a published map to changing local knowledge",
  ],
  [
    "proportion",
    "young trees surviving the dry season",
    "many of which grew beneath the temporary screens",
    "varies with both soil depth and the amount of afternoon shade",
  ],
  [
    "inventory",
    "tools left in the abandoned workshops",
    "several of which still bear owners' marks",
    "offers evidence about specialized tasks that written accounts mention only briefly",
  ],
  [
    "series",
    "recordings made during the rehearsals",
    "the earliest of which predates the revised score",
    "captures changes in phrasing that the composer's written instructions do not describe",
  ],
  [
    "range",
    "responses to the revised survey questions",
    "some of which came from residents interviewed twice",
    "demonstrates how the wording of a question can influence the answers it elicits",
  ],
  [
    "account",
    "repairs to the town's irrigation channels",
    "many of which were undertaken by neighboring households",
    "suggests that maintenance depended on cooperation beyond the boundaries of individual farms",
  ],
  [
    "map",
    "routes followed by the tagged animals",
    "several of which crossed the same valley on successive nights",
    "identifies a corridor that occasional daytime sightings had failed to reveal",
  ],
  [
    "record",
    "prices paid at the weekly markets",
    "some of which rose before transport costs increased",
    "complicates the claim that the new railway charges caused the entire price increase",
  ],
  [
    "study",
    "fragments preserved in the museum's storerooms",
    "the smallest of which were once dismissed as packing material",
    "connects objects that earlier catalogers had assigned to separate buildings",
  ],
  [
    "set",
    "measurements taken beneath the floating platforms",
    "many of which were repeated after the wind changed",
    "supports the team's distinction between a temporary surface effect and a deeper current",
  ],
] as const;

const agreementDrafts: Draft[] = contexts.flatMap(([head, objects, detail, predicate]) => {
  const verb = predicate.split(" ")[0]!;
  const root = verb === "varies" ? "vary" : verb.slice(0, -1);
  const remainder = predicate.slice(verb.length);
  const past =
    root === "show"
      ? "shown"
      : root.endsWith("e")
        ? root + "d"
        : root.endsWith("y")
          ? root.slice(0, -1) + "ied"
          : root + "ed";
  return [
    {
      type: "Form, Structure, and Sense",
      passage: `The ${head} of ${objects}, ${detail}, ___${remainder}.`,
      prompt:
        "Which choice completes the text so that it conforms to the conventions of Standard English?",
      choices: [verb, root, `have ${past}`, `are ${root.replace(/e$/, "")}ing`],
      explanation: `The head of the subject is the singular noun “${head}.” The plural nouns inside its modifiers do not determine the number of the main verb.`,
    },
    {
      type: "Boundaries",
      passage: `Researchers examined ${objects} while preparing a new report. Although the ${head} initially seemed difficult to ___ a closer examination revealed that the observations could be compared once their different dates were taken into account.`,
      prompt:
        "Which choice completes the text so that it conforms to the conventions of Standard English?",
      choices: ["interpret,", "interpret;", "interpret:", "interpret"],
      explanation:
        "The introductory dependent clause begins with “Although” and ends at “interpret.” A comma separates it from the independent clause that follows.",
    },
  ] as Draft[];
});

export const REFINED_READING: ExamQuestion[] = [...drafts, ...agreementDrafts].map((d, index) => {
  const position = index % 4;
  const choices = [...d.choices.slice(1)];
  choices.splice(position, 0, d.choices[0]);
  return {
    ...d,
    id: `reviewed-rw-v4-${index}`,
    section: "rw",
    skill: d.type,
    difficulty: "advanced",
    input: "choice",
    choices,
    answer: String(position),
  };
});

/** Fix only the new version so old saved exams and their credit checks remain reproducible. */
export function refineReadingCandidate(q: ExamQuestion): ExamQuestion {
  let next = q;
  if (q.passage.includes("Her conclusion is surprisingly ___") && q.choices.includes("simple;"))
    next = { ...q, choices: q.choices.map((c) => (c === "simple;" ? "simple; because" : c)) };
  if (
    next.difficulty === "advanced" &&
    /Cross-Text|Inferences|Central Ideas|Command of Evidence/.test(next.skill) &&
    next.passage.split(/\s+/).length < 65
  )
    return { ...next, difficulty: "standard" };
  return next;
}
