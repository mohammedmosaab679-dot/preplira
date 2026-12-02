import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 9 of realism v18: long English questions whose wrong choices never contradict the passage.
 * Each wrong choice could be true but needs one step the passage does not license — an absence
 * read as proof, a familiar device mistaken for the cause, a caution about conclusions mistaken for
 * a limit on data collection — and the closest one shares most of its wording with the key.
 * Reviewed as standard: length and plausible alternatives do not by themselves add reasoning steps.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  [
    "inference",
    "s",
    "The earliest written records of a language are often centuries younger than the language itself, so historical linguists reconstruct its earlier stages by comparing the languages descended from it. When several descendants share an inherited word for something, the thing is usually assumed to have been familiar to the speakers of the common ancestor. The descendants of one ancient language share inherited words for snow, beech trees, and salmon, but their words for olives and for lions are unrelated to one another, each having been borrowed from a different neighboring language. Linguists who accept the usual assumption would most likely conclude that the speakers of the ancestral language ___",
    INFER,
    "knew snow, beech trees, and salmon, though the comparison offers no evidence about whether they knew olives or lions.",
    "knew snow, beech trees, and salmon, and had no word of their own for olives or for lions before their descendants split.",
    "lived in a region where olives and lions were absent, since each descendant borrowed its words for them from a neighbor.",
    "knew snow, beech trees, and salmon better than did the speakers of the languages from which the descendants borrowed.",
    "Shared inherited words show familiarity; unrelated borrowed words show only that the descendants did not keep a common word, not that the ancestors lacked one.",
  ],
  [
    "evidence-text",
    "s",
    "Some species of ants farm fungus, carrying cut leaves into their nests to feed fungal gardens that they then harvest and eat. Biologist Kenji Arai has proposed that farming began by accident: fungus first grew on seeds and other food that ancestral ants had stored, and colonies that tolerated it gained a dependable food source, so that cultivation emerged from tolerance. Other biologists have argued instead that the earliest farming ants deliberately gathered fungus from the forest floor around their nests and brought it inside.",
    "Which finding, if true, would most directly support Arai’s proposal over the alternative?",
    "The fungi grown by the oldest lineages of farming ants are most closely related to fungi that grow on stored seeds, not to forest-floor fungi.",
    "Ants in the oldest farming lineages tend their fungus less intensively than ants in the lineages that began farming much more recently.",
    "Several species of ants that do not farm fungus remove any fungus that begins to grow on the seeds and other food stored in their nests.",
    "Fungi growing on the forest floor near ant nests are eaten by many species of ants that do not themselves farm fungus in their nests.",
    "Only the fungi’s relatives distinguish the two origins; less intensive tending fits gradual farming from either source.",
  ],
  [
    "synthesis",
    "s",
    "While researching a topic, a student has taken the following notes:\n• In a recent study, ecologists tracked 40 monarch butterflies migrating from Canada to Mexico.\n• Each butterfly carried a tag weighing less than a tenth of a gram that relayed its position to radio towers along the route.\n• The tracked butterflies traveled an average of 85 miles per day.\n• The towers were concentrated in the eastern United States, so butterflies that flew farther west were tracked for only part of their journey.\n• The researchers cautioned that the average might not represent the whole migrating population.",
    "The student wants to present the study’s main finding while acknowledging a limitation of how the data were collected. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    "The monarchs averaged 85 miles a day, though because the towers were mostly in the East, those flying farther west were tracked only in part.",
    "The monarchs averaged 85 miles a day, a figure that the researchers cautioned might not represent the whole population of migrating monarchs.",
    "Tags weighing under a tenth of a gram let ecologists track 40 monarchs, though towers covered only part of the route of those flying farther west.",
    "Ecologists tracked 40 monarchs from Canada to Mexico using tags that relayed each butterfly’s position to radio towers located along the route.",
    "Only this choice gives the finding and a limit on collecting the data; the researchers’ caution concerns the conclusion, and the tag choice omits the finding.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nStudies comparing reading on screens with reading on paper have produced mixed results, but a 2018 review of 54 such studies found that readers understood informational texts better on paper, especially when they had limited time. The reviewers suggested that screens encourage a habit of skimming carried over from everyday web browsing.\n\nText 2\nPsychologist Rina Duval notes that most participants in such studies grew up reading mainly on paper and were tested on devices they did not own. In her own experiment, students who had used a particular tablet daily for at least a year showed no comprehension deficit when reading on that tablet, although the same students did show a deficit when reading on an unfamiliar laptop.",
    "Based on the texts, how would Duval (Text 2) most likely respond to the reviewers’ suggestion in Text 1?",
    "She would suggest that the advantage of paper may reflect readers’ unfamiliarity with particular devices more than a habit carried over from browsing.",
    "She would suggest that the advantage of paper holds only for laptops and that reading on a tablet does not reduce comprehension of informational texts.",
    "She would agree that screens reduce comprehension but argue that the effect disappears once readers no longer have to read under limits on their time.",
    "She would argue that skimming habits formed through web browsing affect reading on paper about as much as they affect reading on screens of any kind.",
    "The familiar-tablet result makes unfamiliarity a plausible alternative to browsing habits. Because familiarity and device type vary together, the experiment does not establish which caused the difference.",
  ],
  [
    "structure",
    "s",
    "Medieval scribes copying manuscripts by hand sometimes wrote brief notes in the margins, complaining about the cold, the poor quality of their ink, or the length of the text in front of them. Historians long treated these notes as charming curiosities. Some have recently used them to estimate how quickly scribes worked, since a scribe who recorded the date at two points in a manuscript left a record of how many pages were copied in between. Such estimates suggest that a skilled scribe could copy only a few pages a day, a pace that helps explain why even a modest monastic library represented many years of labor.",
    "Which choice best describes the function of the third sentence in the text as a whole?",
    "It shows how material long regarded as trivial has been used to answer a question about how medieval books were produced.",
    "It presents the evidence historians first used to establish that medieval scribes resented the labor of copying manuscripts.",
    "It reports the finding about copying speed that the last sentence uses to qualify the claim made in the second sentence.",
    "It describes a practice of scribes that historians overlooked until the notes in the margins were first studied with care.",
    "The marginal notes, once “curiosities,” become a way to measure copying speed; the sentence gives the method, and the finding comes next.",
  ],
];

export const V18_SUBTLE_ENGLISH = v8Items("subtle", rows, "v18");
