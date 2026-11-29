import type { Difficulty, ExamQuestion } from "./exam-bank";

type ReadingFocusDraft = {
  id: string;
  skill: string;
  passage: string;
  prompt: string;
  choices: [correct: string, string, string, string];
  explanation: string;
  difficulty?: Difficulty;
  underlinedText?: string;
};

export const LONG_BANK_PASSAGE_WORDS = 120;

const longReading: ReadingFocusDraft[] = [
  {
    id: "school-maps",
    skill: "Inferences",
    passage:
      "A historian compared two sets of maps that a city had used to decide which elementary school each child would attend. A printed map from 1964 placed a neighborhood entirely within one attendance zone. An internal map made the same year showed a line dividing the neighborhood, with a few blocks assigned to another school. The historian initially thought the printed map had simply been drawn too early. Yet a dated memo shows that clerks kept using the divided map even after receiving the printed one. In addition, the divided map bears a handwritten note instructing clerks to explain atypical assignments to parents who visited the office. The historian argues that the maps were maintained for different audiences and that each document made sense only when read alongside the instructions that governed its use.",
    prompt: "Which inference is best supported by the evidence presented?",
    choices: [
      "The public map and the internal map could coexist because the public document communicated a general rule that clerks applied with exceptions.",
      "The printed map was produced after the clerks stopped explaining exceptions, which made the two maps equally precise.",
      "Parents usually relied on the divided map to assign children to schools without consulting the office.",
      "The handwritten note establishes that the internal map was drawn earlier than the printed one.",
    ],
    explanation:
      "The dated memo shows simultaneous use, while the instructions explain why clerks retained a map showing exceptions that the public map did not display.",
  },
  {
    id: "unseen-birdsong",
    skill: "Command of Evidence",
    passage:
      "An ornithologist used microphones to compare the singing activity of two bird species. Near the forest edge, recordings contained many more calls from species A than from species B. Inside the forest, the two species appeared to sing with similar frequency. One explanation was that species A actually sang more often at the edge. A colleague proposed a different explanation: the pitch of A’s call might travel farther through a relatively open landscape, allowing the same microphone to detect a larger area for that species. To evaluate this possibility, the researchers considered playing recordings of each species at known distances from identical microphones. They would use the same volume for both species and repeat the trial both inside the forest and at its edge. The proposed test addresses what the microphones could hear before the researchers draw conclusions about what birds did.",
    prompt:
      "Which result from the proposed test would most directly support the colleague’s explanation?",
    choices: [
      "At the forest edge, the microphone reliably detects recordings of species A farther away than recordings of species B, whereas the detectable distances are similar inside the forest.",
      "Species A’s recorded calls are easier to identify than B’s when both are played directly beside a microphone in a quiet room.",
      "Recordings of both species are detected equally far away at the forest edge and at shorter distances inside the forest.",
      "Visual surveys identify more birds of both species inside the forest than at the forest edge.",
    ],
    explanation:
      "The colleague predicts a difference in detection range at the edge that narrows inside the forest. Holding playback volume constant isolates the conditions under which each call is detected.",
  },
  {
    id: "repair-archives",
    skill: "Text Structure and Purpose",
    passage:
      "For much of the twentieth century, a small museum listed its broken mechanical objects as inactive exhibits. The designation was largely practical: staff had too little time to repair all of them. A visiting historian, however, noticed that the objects’ earlier repairs were often more revealing than their original mechanisms. One demonstration clock had been fitted with a spring made from a discarded measuring instrument. Another clock contained instructions penciled onto its case by a technician who had been unable to find a printed manual. Neither modification was necessary to establish the designer’s intentions. Both nevertheless supported a different kind of inquiry into how institutions maintained objects when replacement parts and formal instructions were unavailable. The historian therefore proposed cataloging repairs alongside original features, a change that would make some of the least functional exhibits especially valuable for research.",
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It introduces a classification based on whether objects function, gives examples of information that classification overlooks, and proposes a broader way to catalog the objects.",
      "It traces the development of two clocks, identifies the reasons their designers rejected different springs, and recommends returning the clocks to their original condition.",
      "It compares two attempts to repair an exhibit and concludes that technical expertise matters more than access to replacement parts.",
      "It presents a dispute about whether technicians should record repairs and resolves it by showing that manuals are usually easier to preserve.",
    ],
    explanation:
      "The museum’s initial category concerns operation. The examples show what a repair can reveal about maintenance practices, motivating a catalog that records those changes.",
  },
  {
    id: "grain-salinity",
    skill: "Central Ideas and Details",
    passage:
      "When breeders tested two varieties of barley in salty soil, the first produced more grain in a single controlled trial. It was tempting to conclude that the first variety was more suitable for the entire coastal plain. The next experiment instead used soil from six different farms. On farms with unusually high salinity, the first variety retained its advantage. On moderately salty farms, however, the second variety often produced more grain. The researchers also found that some plots differed substantially in drainage, which could affect how long salt remained in the soil after irrigation. They argued that a single ranking of the varieties concealed these practical differences. Their published recommendation gave farmers a range of expected yields for each combination of drainage and salinity, rather than ranking the varieties from best to worst.",
    prompt: "Which choice best states the main idea?",
    choices: [
      "By testing barley in a wider range of conditions, breeders found that the preferable variety depends on field characteristics and produced recommendations that reflect that variability.",
      "Testing at several farms proved that one variety produces a higher yield at every point on the coastal plain.",
      "Drainage, unlike salinity, had already been shown to eliminate differences between the varieties in the first trial.",
      "The breeders could give usable recommendations only after determining the exact cause of each individual plot’s yield.",
    ],
    explanation:
      "The first trial suggested a single winner; the farm tests show advantages can change with conditions, so the recommendation reflects local soil and drainage.",
  },
  {
    id: "lighting-cost",
    skill: "Cross-Text Connections",
    passage:
      "Text 1\nA city might assess new streetlights by comparing energy use before and after installation. Such a comparison captures electricity savings, but it may miss important changes in where and when people walk. On streets that become easier to navigate, a lighting system might encourage residents to make an evening trip on foot, even if overall energy use changes very little. A review of the system should consider how residents use the streets as well as how much electricity is used.\n\nText 2\nSurveys of people who use improved walking routes can be useful, but the streets chosen for upgrades may already have been attracting new activity. To estimate the effect of lighting, planners should compare changes on streets that receive new lighting with changes on comparable streets that have yet to receive it. Without that comparison, rising foot traffic after installation may reflect a change that was already underway.",
    prompt: "How would the author of Text 2 most likely respond to the recommendation in Text 1?",
    choices: [
      "Measuring walking behavior is useful, and a comparison with streets that have yet to receive upgrades would help determine whether lighting caused any change.",
      "Measuring walking behavior has little value because electricity use is more easily measured.",
      "A rise in activity after installation by itself would show that the new lighting led people to walk more often.",
      "Before-and-after energy measurements can replace a comparison of foot traffic if the upgraded streets are already popular.",
    ],
    explanation:
      "Text 2 adds a comparison to separate the effects of lighting from trends that were already affecting where people walked.",
  },
  {
    id: "microfilm-captions",
    skill: "Inferences",
    passage:
      "During a project to digitize a newspaper, staff transcribed a set of captions from microfilm. Several captions placed the same photographer at separate events on the same afternoon. Because the places were far apart, a researcher suspected the captions were mistaken. In a box of correspondence, she found that the photographer routinely sent his prints to the paper with a small date stamp on the reverse. Editors then assigned many of those images to news stories printed days later. The captions sometimes named the day on which a story occurred, even though the corresponding image had been selected from earlier stock. The researcher did not conclude that the captions should be removed from the database. Instead, she proposed adding a separate field for the date the photograph was taken whenever that date could be confirmed.",
    prompt:
      "What is the strongest reason for keeping the caption while adding a separate date field?",
    choices: [
      "The caption can preserve how the newspaper used an image, while the additional field distinguishes that use from when the image was made.",
      "The printed caption generally gives the camera’s exact date, while the separate field preserves the date of the event described in the story.",
      "The date added to the database can prove that the photographer traveled between all the events named in the captions.",
      "A separate field allows the archive to replace every caption with the date on the back of its photograph.",
    ],
    explanation:
      "An image's use in a published story and the making of that image are distinct events, and each provides information a researcher might need.",
  },
];

const underlinedReading: ReadingFocusDraft[] = [
  {
    id: "gate-route",
    skill: "Inferences",
    passage:
      "A gardener unlocked the gate to a short path only on market days. On other days, passersby followed the much longer public lane. The council proposed leaving the gate open all week. The gardener asked whether the council could first provide a second entrance for her delivery carts.",
    underlinedText:
      "The gardener asked whether the council could first provide a second entrance for her delivery carts.",
    prompt: "What does the underlined sentence most strongly suggest about the gardener?",
    choices: [
      "She is concerned that regular public access could interfere with a route she depends on for deliveries.",
      "She believes that the public lane is shorter for delivery drivers than the path.",
      "She intends to stop sending carts through the garden even if the gate remains locked.",
      "She expects the council to stop holding the market.",
    ],
    explanation:
      "Her request links changes in public access to the need for a separate route the carts can use.",
  },
  {
    id: "draft-markings",
    skill: "Text Structure and Purpose",
    passage:
      "A composer’s working score contains several pencil marks that indicate where a performer should breathe. The printed edition omits the marks. An early recording, however, places nearly all its pauses at the penciled locations. This correspondence gives the marks a significance that the printed score alone would not suggest.",
    underlinedText:
      "An early recording, however, places nearly all its pauses at the penciled locations.",
    prompt: "What is the function of the underlined sentence?",
    choices: [
      "It provides evidence that a performance may have followed directions absent from the printed edition.",
      "It explains why the composer added the marks only after hearing the recording.",
      "It shows that no performer knew the directions in the working score.",
      "It introduces a source that contradicts the locations of the working score’s marks.",
    ],
    explanation:
      "The performance matches the optional evidence in the working score, so the marks may record meaningful performance choices.",
  },
  {
    id: "observatory-visitor",
    skill: "Inferences",
    passage:
      "The observatory director showed visitors the new telescope first and the old instrument last. When one guest asked which telescope the astronomers preferred, the director took the group back to the older instrument. Its observations dated back eighty years, allowing the scientists to compare measurements from decades before the new telescope was built.",
    underlinedText:
      "Its observations dated back eighty years, allowing the scientists to compare measurements from decades before the new telescope was built.",
    prompt: "Which inference is best supported by the underlined sentence?",
    choices: [
      "The value of the older telescope includes continuity with an existing record, even if a newer instrument can make observations too.",
      "The newer telescope made it impossible to continue recording measurements with the old one.",
      "The older telescope produces images that are always clearer than the new instrument’s images.",
      "Astronomers can compare measurements only if all observations were made on the same evening.",
    ],
    explanation:
      "The historical observations are useful for tracking differences across decades. That usefulness does not depend on which telescope is newer.",
  },
  {
    id: "archive-seal",
    skill: "Inferences",
    passage:
      "Restorers expected the container’s wax seal to contain a badge representing the merchant who shipped it. Analysis revealed the outline of a plant instead. The same outline appeared on several containers sent from different ports, all of which held the same spice.",
    underlinedText:
      "The same outline appeared on several containers sent from different ports, all of which held the same spice.",
    prompt: "What interpretation does the underlined sentence most directly support?",
    choices: [
      "The mark may have been used to identify the contents of the container.",
      "Each port used an entirely different plant outline for the spice.",
      "The restorer can determine the individual shipper solely from the mark.",
      "Wax seals were used only on containers packed with one particular spice.",
    ],
    explanation:
      "The mark occurs across different shipment origins but is associated with the same contents.",
  },
  {
    id: "public-clock-report",
    skill: "Text Structure and Purpose",
    passage:
      "A repair report says that a clock was stopped on Thursday and running again by Saturday. The town chronicle, unusually, devotes a full paragraph to meals that began late on Friday. That record is useful precisely because it was not written to describe the clock.",
    underlinedText:
      "That record is useful precisely because it was not written to describe the clock.",
    prompt: "How does the underlined sentence contribute to the text?",
    choices: [
      "It proposes that a record about ordinary routines can show consequences absent from a document about the repair itself.",
      "It calls into question the reliability of every statement in the town chronicle.",
      "It suggests that meals never began late while the clock was operating normally.",
      "It explains why the person repairing the clock decided to mention meals in the repair report.",
    ],
    explanation:
      "The chronicle describes a different kind of evidence, namely how disrupted timekeeping may have affected daily life.",
  },
];

const modifierPrompt =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const modifierRows = [
  [
    "contour-map",
    "Drawn from measurements collected at low tide, _____",
    "the map showed a channel that disappeared under water at high tide.",
    "the surveyors could see a channel on the map.",
    "the channel was easy for the surveyors to locate on the map.",
    "low tide gave the surveyors a clear view of the map.",
    "The map is the thing drawn from measurements. Place it immediately after the opening modifier.",
  ],
  [
    "glass-panel",
    "To determine whether ultraviolet light had faded the letters, _____",
    "the conservator compared the exposed glass with a portion covered by the frame.",
    "the exposed letters and the letters behind the frame were compared.",
    "a portion of the glass sheltered by the frame was selected for comparison.",
    "the comparison focused on the glass behind the frame.",
    "The opening phrase expresses the conservator’s purpose. The conservator must be the main clause’s subject.",
  ],
  [
    "borrowed-notation",
    "While translating the ledger’s shorthand into modern notation, _____",
    "the archivist noticed that two symbols had been used for the same quantity.",
    "the symbols in the ledger appeared to represent the same quantity.",
    "the original notation became clearer to the research team.",
    "an equivalent quantity could be identified by comparing two symbols.",
    "The person translating is the archivist, so the archivist should follow the introductory clause.",
  ],
  [
    "asteroid-image",
    "Nearly invisible in any single exposure, _____",
    "the asteroid became easier to detect once technicians combined several images.",
    "the technicians combined images until they could detect the asteroid.",
    "the images were combined so the technicians could detect the asteroid.",
    "the process of combining images helped the technicians detect the asteroid.",
    "The asteroid is nearly invisible. The other choices put a different noun right after that description.",
  ],
  [
    "braided-cable",
    "Designed to stay flexible even in winter, _____",
    "the braided cable could bend without breaking as the bridge moved.",
    "engineers tested the braided cable during the coldest weeks of the year.",
    "the bridge engineers chose equipment that could move with the bridge.",
    "winter temperatures failed to prevent movement in the bridge.",
    "The braided cable was designed to be flexible. Its noun belongs next to the opening modifier.",
  ],
  [
    "museum-lens",
    "Having compared the portraits with sketches in the artist’s notebook, _____",
    "the curator attributed the third portrait to a different painter.",
    "differences in the third portrait led to a new attribution.",
    "the notebook revealed changes to the curator’s original attribution.",
    "the third portrait was attributed to a different painter.",
    "The curator made the comparison. In the other choices, the grammatical subject could not have compared the portraits.",
  ],
  [
    "rail-panels",
    "Mounted between the rails to reduce vibration, _____",
    "the rubber panels made the test vehicle quieter as it passed.",
    "the engineers heard less noise after they added the rubber panels.",
    "the test vehicle made less noise over the modified rails.",
    "the amount of noise fell after engineers installed the panels.",
    "The rubber panels are mounted between the rails. The opening phrase must modify them.",
  ],
] as const;

const drafts = [
  ...longReading,
  ...underlinedReading,
  ...modifierRows.map(([id, passage, correct, a, b, c, explanation]): ReadingFocusDraft => ({
    id,
    skill: "Modifiers",
    passage,
    prompt: modifierPrompt,
    choices: [correct, a, b, c],
    explanation,
    difficulty: "standard",
  })),
];

export const FOCUSED_ENGLISH_QUESTIONS: ExamQuestion[] = drafts.map(
  (
    {
      id,
      skill,
      passage,
      prompt,
      choices: [correct, ...choices],
      explanation,
      difficulty = "advanced",
      underlinedText,
    },
    index,
  ) => {
    const answer = (3 * index + 2) % 4;
    choices.splice(answer, 0, correct);
    return {
      id: "reviewed-rw-focus-" + id,
      section: "rw",
      skill,
      difficulty,
      passage,
      prompt,
      choices,
      answer: String(answer),
      input: "choice",
      explanation,
      ...(underlinedText ? { underlinedText } : {}),
    };
  },
);

export function isLongBankPassage(question: Pick<ExamQuestion, "section" | "passage">) {
  return (
    question.section === "rw" &&
    question.passage.trim().split(/\s+/).length >= LONG_BANK_PASSAGE_WORDS
  );
}
