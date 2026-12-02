import { v8Items, type V8Row } from "./v8-items";

/**
 * Hard English replacements for realism v18. The kinds that ran out late in a group of tests
 * (literary passages, text structure, inference, form and boundaries) each gain original items, so
 * later tests repeat fewer questions. Round 5 review labels these standard: length does not add reasoning demand.
 * The literary passages are original prose and are not attributed to any published work.
 */
const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";

const literary: V8Row[] = [
  [
    "structure",
    "s",
    "In the following text, a narrator describes her grandfather’s workshop.\n\nEvery tool in my grandfather’s workshop hung on the wall inside its own painted outline, so that a missing chisel announced itself as a dark silhouette against the pale boards. As a child I believed this arrangement simply expressed his love of order. Only after his death, when I found the notebooks in which he had recorded every tool he had lent and to whom, along with the date it came back or the words “not returned,” did I understand that the outlines had been less a display of tidiness than a ledger of his trust in his neighbors.",
    "Which choice best describes the overall structure of the text?",
    "The narrator describes a feature of a place, recalls how she once understood it, and then reports a discovery that changed that understanding.",
    "The narrator describes a feature of a place, explains why she admired it as a child, and then reports her decision to preserve it after a death.",
    "The narrator describes a feature of a place, recalls a dispute that it caused, and then explains how her grandfather finally settled that dispute.",
    "The narrator describes a feature of a place, contrasts it with her own habits, and then admits that she has come to share her grandfather’s values.",
    "The outlines first seem to show “love of order”; the notebooks reveal them as “a ledger of his trust.”",
  ],
  [
    "central",
    "s",
    "In the following text, a ship’s cook reflects on a long voyage.\n\nFor the first weeks Harlan counted the days by the provisions: the last of the fresh bread, the last of the eggs, the morning the apples went soft and had to be stewed. By the second month he no longer counted at all. The barrels emptied in an order he knew so well that he could have named the date from what remained in them, and it seemed to him that the ship had stopped traveling toward any port and was instead simply using itself up, plank by plank and biscuit by biscuit, on a sea that did not change.",
    "Which choice best states the main idea of the text?",
    "As the voyage goes on, the cook comes to experience it less as progress toward a destination than as the slow exhaustion of the ship itself.",
    "As the voyage goes on, the cook grows anxious that the ship’s provisions will run out before it can reach the port toward which it is bound.",
    "As the voyage goes on, the cook loses track of time because the routine of preparing meals leaves him no opportunity to count the days.",
    "As the voyage goes on, the cook learns to judge the ship’s position at sea by noting which of its provisions have already been used up.",
    "The ship seems to have “stopped traveling toward any port” and to be “using itself up”; nothing shows fear, and the provisions mark the date, not position.",
  ],
  [
    "inference",
    "s",
    "In the following text, a narrator describes a conversation with her sister.\n\nWhen Lena announced that she was leaving the orchestra, she said it the way she said everything important, quickly and while looking at something else—in this case the kettle, which she watched as if it might boil over at any moment. I asked whether she was sure. She said that she had never been surer of anything in her life, and then she asked, still without looking at me, whether I thought our mother would be disappointed.",
    "Based on the text, what can most reasonably be inferred about Lena?",
    "Although emphatic about her decision, she remains uneasy about how that decision will be received by members of her family.",
    "Her decision to leave the orchestra was prompted mainly by a wish to avoid disappointing both the narrator and their mother.",
    "Her habit of avoiding eye contact shows that she does not trust the narrator to keep her decision a secret from their mother.",
    "Her announcement surprised the narrator less than it surprised their mother, who had expected Lena to stay in the orchestra.",
    "Certainty about leaving can coexist with concern about others’ reactions: Lena immediately asks whether their mother will be disappointed.",
  ],
];

const reading: V8Row[] = [
  [
    "structure",
    "s",
    "For more than a century, the intricate patterns on the shells of some marine snails were treated as mere decoration, interesting to collectors but of no use to the animals themselves. In the 1990s, mathematical biologist Hans Meinhardt showed that such patterns could be produced by simple chemical reactions spreading along a shell’s growing edge, a result that explained how the designs form but not why they persist. Some researchers have since proposed a partial answer: if the pigments are waste products the snail must dispose of, the designs may record its chemistry rather than serve any purpose at all.",
    "Which choice best describes the overall structure of the text?",
    "It notes an old view of a feature, reports work explaining how the feature arises but not why, and then presents a proposal that partly agrees with the old view.",
    "It notes an old view of a feature, reports work showing that the view was mistaken, and then presents a proposal that challenges the work it has just reported.",
    "It notes an old view of a feature, reports work explaining why the feature persists, and then presents a proposal about how that feature first came to arise.",
    "It notes an old view of a feature, reports work supporting the old view, and then presents a proposal explaining why researchers rejected both the view and the work.",
    "Meinhardt explained how the patterns form “but not why”; the waste-product proposal suggests they may serve no purpose, much as the old view held.",
  ],
  [
    "structure",
    "s",
    "Transportation economists have long observed that when a city widens a crowded highway, traffic on it soon returns to its former levels. This pattern is often cited as proof that widening roads is pointless. Yet the same observation can be read differently: the added lanes were filled by trips that people had previously chosen not to make because of the delays, which suggests that the wider road delivered real benefits even though it did not reduce congestion. Whether those benefits justify the cost of construction is a separate question that traffic counts alone cannot answer.",
    "Which choice best describes the function of the third sentence in the overall structure of the text?",
    "It offers another interpretation of an observation, one that treats as a benefit what others have taken as a sign that a project failed.",
    "It presents evidence that contradicts the observation described in the first sentence and shows that the wider roads reduced congestion.",
    "It explains why the cost of widening roads is greater than the benefits that the economists in the first sentence originally predicted.",
    "It qualifies the claim made in the second sentence by noting that some widened roads reduce congestion more than other widened roads do.",
    "The sentence reads the same refilled traffic as new trips people now make—a benefit—rather than as proof the widening was pointless.",
  ],
  [
    "inference",
    "s",
    "Archaeologists excavating a Bronze Age settlement found that the houses nearest the river contained large numbers of fish bones, while houses farther upslope contained almost none. One team member proposed that the upslope households simply ate less fish. Another noted that the upslope houses had been rebuilt several times on the same spot, each rebuilding beginning with the old floors being scraped clean, whereas the riverside houses had been occupied only once and then abandoned. If the second team member’s observation is correct, the difference in the number of fish bones ___",
    "Which choice most logically completes the text?",
    "may reflect how the floors of the houses were treated rather than what each of the households actually ate.",
    "shows that the households beside the river traded much of the fish they caught to households living upslope.",
    "suggests that the upslope houses were occupied for a shorter period of time than the houses beside the river.",
    "indicates that fish were more plentiful in the river when the riverside houses were built than in later years.",
    "Repeatedly scraped floors would remove bones regardless of diet, so the pattern need not show that upslope households ate less fish.",
  ],
];

const form: V8Row[] = [
  [
    "form",
    "s",
    "Historians of the overland trade routes linking China and the Mediterranean once pictured caravans that carried goods along the entire distance, from one end of Asia to the other. Records preserved in the oasis towns of Central Asia tell a different story: most merchants traveled only a single segment of the route, perhaps a few hundred miles, before ___ heading farther on, who in turn sold it again.",
    CONVENTIONS,
    "selling their cargo to traders",
    "selling its cargo to the traders",
    "selling his cargo to the traders",
    "selling one’s cargo to traders",
    "The plural pronoun “their” is required because it refers to the plural noun “most merchants”; “its,” “his,” and “one’s” do not match that antecedent.",
  ],
  [
    "form",
    "s",
    "The researchers had planned to spend the whole summer on the island, counting nesting seabirds and banding their chicks. A storm in August destroyed their supply depot, and for weeks they rationed what little food remained. By the time the relief ship finally reached the island in late October, the researchers, who had been working on half rations since the storm, ___ most of the colonies they had come to study.",
    CONVENTIONS,
    "had already surveyed",
    "have already surveyed",
    "will already survey",
    "would already survey",
    "“By the time” the ship arrived marks a moment in the past, and the surveying was finished before it, so the past perfect “had already surveyed” is needed.",
  ],
  [
    "form",
    "s",
    "In the nineteenth century, poetry reached most readers through newspapers, magazines, and recitations in crowded parlors, and many poets became well known in their own lifetimes. Unlike the poems of most writers of her generation, which were printed widely and often read aloud at public gatherings, ___ almost entirely unknown to the public until after her death in 1886, when her sister found nearly 1,800 of them in a locked chest.",
    CONVENTIONS,
    "those of Emily Dickinson remained",
    "Emily Dickinson, by contrast, remained",
    "the reclusive Emily Dickinson remained",
    "Emily Dickinson, as a poet, remained",
    "The sentence must compare poems with poems: “those of Emily Dickinson” stands for her poems, while the other choices compare the poems of other writers with a person.",
  ],
];

const boundaries: V8Row[] = [
  [
    "boundaries",
    "s",
    "The museum has long displayed only a fraction of what it owns. Its new wing, which opens next spring after nearly a decade of planning and construction, will house three permanent collections: woven textiles from the Andes, some of them more than two thousand years ___ ceramic vessels from coastal Peru, many shaped like animals or human faces; and gold ornaments from what is now Colombia, most of them recovered from a single offering site.",
    CONVENTIONS,
    "old;",
    "old,",
    "old:",
    "old—",
    "Because the items in this list contain commas of their own, the items must be separated with semicolons, as the semicolon after “faces” shows.",
  ],
  [
    "boundaries",
    "s",
    "When a newly opened footbridge began swaying alarmingly beneath crowds of pedestrians, engineers at first suspected a flaw in its steel or in the welds that held its deck together. Their eventual explanation, published after months of testing, was surprisingly ___, sensing a slight sideways motion, had unconsciously fallen into step with it, amplifying the very movement that they were reacting to and forcing the bridge to close.",
    CONVENTIONS,
    "simple: walkers",
    "simple, walkers",
    "simple walkers",
    "simple, which walkers",
    "A colon introduces the explanation that follows it; a comma or no punctuation would join two independent clauses incorrectly.",
  ],
  [
    "boundaries",
    "s",
    "Physicists sometimes call it the most beautiful result in their field, and students meet it in nearly every advanced course. The theorem that the mathematician Emmy Noether published in 1918—which links every continuous symmetry in the laws of nature to a quantity that is conserved, such as energy or momentum___ now regarded as one of the foundations of modern physics, although for years she was not paid for her teaching.",
    CONVENTIONS,
    "momentum—is",
    "momentum, is",
    "momentum is",
    "momentum; is",
    "The interrupting clause opened with a dash after “1918” must be closed with a matching dash before the verb “is.”",
  ],
];

export const V18_REPLACEMENTS = [
  ...v8Items("literary", literary, "v18"),
  ...v8Items("replacement", [...reading, ...form, ...boundaries], "v18"),
];
