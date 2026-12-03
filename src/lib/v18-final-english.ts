import { v8Items, type V8Row } from "./v8-items";

/**
 * Final round of realism v18: rhetorical items written to the one rhetorical model the difficulty
 * review accepts, extended-rw-long-copies. Each passage sets a decision against a competing proposal
 * and gives the decision two purposes: a main reason and an accommodation for another need. The key
 * coordinates both. The three wrong choices each keep real elements of the passage: the right action
 * with the wrong purpose; the right purpose with the competing proposal's action; and the right
 * action pushed too far, dropping the accommodation. Labels are proposals for the difficulty review.
 */
const RELATION = (a: string, b: string) => `Which choice best describes the relationship between ${a} and ${b}?`;

const rows: V8Row[] = [
  [
    "structure",
    "a",
    "A museum preparing an exhibition of textiles from a coastal village must decide how to label pieces whose makers are unknown. Earlier catalogs attributed many of them to a single celebrated weaver, Ana Lusa, partly because her name raised their value at auction. One curator proposes removing her name from every label that lacks firm evidence. The exhibition’s organizer instead labels such pieces “attributed to Ana Lusa” and adds a panel explaining how the attributions arose, because visitors tracing how the village’s weaving came to be prized can learn as much from the history of the attributions as from the cloth. Pieces with documented makers carry those makers’ names alone.",
    RELATION("the organizer’s labeling decision", "the curator’s proposal"),
    "The organizer keeps the doubtful attributions, clearly qualified, because their history is informative, while using plain names where makers are documented.",
    "The organizer keeps Ana Lusa’s name on the doubtful labels to protect the value the attributions gave the pieces, while removing it where a maker is documented.",
    "The organizer treats the attributions’ history as informative but removes Ana Lusa’s name from the doubtful labels, describing that history only on a separate panel.",
    "The organizer labels every piece “attributed to,” including those with documented makers, so that visitors will question all of the village’s attributions equally.",
    "The qualified labels keep the attributions because their history teaches something, and documented pieces get plain names. Protecting auction value is the old motive, not the organizer’s; removing the name is the curator’s plan; and documented makers are not qualified.",
  ],
  [
    "structure",
    "a",
    "A translator preparing an English edition of a Portuguese novel must decide what to do with the many regional words its characters use for fish, winds, and boats. An earlier translation replaced each with the nearest English word, which made the book easy to read but erased the fact that the characters speak a dialect their relatives in the city find old-fashioned. A reviewer urged the new translator to keep every regional word and add a glossary. The translator instead keeps the regional words only in the dialogue of the fishing family, where the novel turns on how out of place they sound in the city, and translates them plainly in the narration, where they merely name things.",
    RELATION("the translator’s approach", "the reviewer’s suggestion"),
    "The translator keeps regional words where their sound matters to the story, as the reviewer wanted, but translates them plainly where they only name things.",
    "The translator keeps regional words in the family’s dialogue to make the book easier to read, while translating them plainly in the narration to preserve the dialect.",
    "The translator agrees that the dialect matters to the story and so keeps every regional word throughout the novel, explaining each one of them in a glossary.",
    "The translator follows the earlier translation in the narration and the reviewer in the dialogue, choosing between them by which one made the book easier to read.",
    "Like the reviewer, the translator values the dialect, but keeps it only where its strangeness drives the story and translates plainly elsewhere. Ease of reading is not why the words stay, keeping every word with a glossary is the reviewer’s plan, and readability does not decide where.",
  ],
  [
    "structure",
    "a",
    "A team publishing air-pollution measurements from 200 low-cost sensors placed around a city must decide how to handle readings from sensors later found to be faulty. Some faulty sensors gave readings that were simply too high; others stopped reporting during the hottest hours, when pollution peaks. A reviewer suggested deleting every reading from any sensor that ever malfunctioned. The team instead removes readings only from the periods when a sensor was known to be faulty, keeps the rest, and flags sensors with gaps during peak hours, because deleting those sensors entirely would remove most of the city’s eastern districts, where pollution is worst, from the map. Researchers who want only fully reliable sensors can filter out the flagged ones.",
    RELATION("the team’s approach", "the reviewer’s suggestion"),
    "The team drops only faulty periods to keep the worst-polluted districts on the map, while flagging gaps so others can apply the reviewer’s stricter standard.",
    "The team drops only faulty periods to keep its overall pollution averages as high as possible, while flagging gaps so that others can see which sensors failed.",
    "The team agrees that faulty sensors could distort the map and so deletes every reading from any sensor that malfunctioned, flagging the districts left uncovered.",
    "The team keeps all of the readings, including those from faulty periods, so that the eastern districts stay on the map, and flags every sensor that malfunctioned.",
    "Removing only faulty periods keeps the eastern districts mapped, and the flags let others apply the stricter rule. Raising averages is not the aim, deleting whole sensors is the reviewer’s plan, and faulty-period readings are removed, not kept.",
  ],
  [
    "structure",
    "a",
    "An editor preparing a new edition of a composer’s piano sonatas must decide what to do where the composer’s handwritten manuscript and the first printed edition disagree. Some differences are clearly the engraver’s mistakes. Others appear in passages the composer is known to have reworked after hearing early performances, sending corrections to the printer by letter. Both the manuscript and the first edition survive in a library in the composer’s home city. A scholar proposed printing only the manuscript text, as the composer’s first and purest version. The editor instead prints the later version wherever letters document the composer’s changes, gives the manuscript readings in small notes above the staff, and corrects the engraver’s mistakes without comment, since those mistakes reflect no one’s intentions.",
    RELATION("the editor’s approach", "the scholar’s proposal"),
    "The editor favors the composer’s documented later choices over the manuscript the scholar preferred, while keeping the manuscript readings visible for comparison.",
    "The editor prints the later version in order to correct the engraver’s mistakes, while keeping the manuscript readings visible to show where the engraver went wrong.",
    "The editor agrees that the manuscript is the composer’s purest version and prints its text throughout, noting the later printed readings in small notes above the staff.",
    "The editor prints the first printed edition’s text throughout, including the engraver’s mistakes, since the composer approved that edition in his letters to the printer.",
    "Documented revisions outrank the manuscript the scholar wanted, yet the manuscript readings stay visible; engraver’s errors are simply fixed. The later version reflects the composer’s changes, not the engraver’s errors; printing the manuscript is the scholar’s plan; the mistakes are corrected.",
  ],
  [
    "structure",
    "a",
    "A city planning to widen a crowded street must decide what to do with a row of century-old trees along one side. The engineers’ first plan removed all of them. A neighborhood group proposed keeping every tree and leaving the street at its current width. The final plan widens the street on the side without trees, removes the three trees whose roots had already cracked the sidewalk, and keeps the rest, because a city survey found that the trees’ shade lowers summer pavement temperatures enough to reduce repairs. Where the three trees stood, the plan adds young trees of the same species, which will take decades to give comparable shade.",
    RELATION("the final plan", "the neighborhood group’s proposal"),
    "The final plan keeps most trees, as the group wanted, but for their effect on repairs, while still widening the street and removing the trees already causing damage.",
    "The final plan keeps most of the trees in order to satisfy the neighborhood group, and widens the street on the other side in order to satisfy the engineers’ first plan.",
    "The final plan accepts the group’s view that the trees reduce repairs and so keeps every tree on the street, leaving the street at the width it has always had.",
    "The final plan removes all of the trees on that side of the street and replaces them with young trees of the same species, which will soon give comparable shade.",
    "Most trees stay, as the group wished, but because their shade cuts repairs; the street still widens and the damaging trees go. Pleasing each side is not the stated reason, keeping every tree is the group’s plan, and only three trees are replaced, slowly.",
  ],
  [
    "structure",
    "a",
    "An archive digitizing recorded interviews with elderly residents of a mill town must decide what to do with long stretches in which speakers wander from the interviewer’s questions into unrelated memories. A volunteer proposed cutting those stretches so that listeners could find the answers quickly. The archivist instead keeps every recording whole and adds a written index marking where each question is answered, because historians have often found that the digressions hold details, such as the prices of goods or the names of streets that no longer exist, that no one thought to ask about. Listeners who want only the answers can skip straight to them using the index.",
    RELATION("the archivist’s decision", "the volunteer’s proposal"),
    "The archivist keeps the digressions for the details they hold, while meeting the volunteer’s concern about finding answers by adding an index.",
    "The archivist keeps the digressions to preserve the speakers’ voices exactly as recorded, adding an index to mark where each speaker digresses.",
    "The archivist agrees that listeners need to find answers quickly and so cuts the digressions, listing what they contained in a written index.",
    "The archivist keeps every recording whole and adds no index, since historians value the speakers’ digressions more than the answers given.",
    "The whole recordings keep the unasked-for details, and the index serves the volunteer’s concern for quick answers. Voice is not the stated reason and the index marks answers, not digressions; cutting is the volunteer’s plan; and an index is added.",
  ],
];

export const V18_FINAL_ENGLISH = v8Items("final", rows, "v18");
