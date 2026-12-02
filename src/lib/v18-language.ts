import type { RwType } from "./realism-audit";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Hard language questions for realism v18. Each one turns on a structure that a quick reading gets
 * wrong: a subject far from its verb, a modifier that attaches to the wrong noun, a series whose
 * items contain commas, or a transition whose logic only shows across three sentences.
 */
type Short = ["s" | "a", string, string, string, string, string, string];
const asRows = (type: RwType, prompt: string, items: Short[]): V8Row[] =>
  items.map(([level, passage, ...rest]) => [type, level, passage, prompt, ...rest]);
const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const TRANSITION = "Which choice completes the text with the most logical transition?";

const form: Short[] = [
  [
    "a",
    "The survey of the harbor's shipwrecks took eleven summers. Among the most surprising of its findings, given how often the bay was described in the old pilot books as calm and free of rocks, ___ that more than half of the wrecks lay within a mile of the lighthouse.",
    "was the discovery",
    "were the discovery",
    "the discovery was",
    "being the discovery",
    "In this inverted sentence the singular subject “the discovery” follows the verb, which must be the singular “was.”",
  ],
  [
    "a",
    "When the committee compared the two proposals for the library, it found that the cost of building the reading room and the cost of moving the archive, though described in very different terms by their supporters, ___ almost exactly the same.",
    "were",
    "was",
    "is",
    "has been",
    "The compound subject “the cost of building … and the cost of moving …” is plural and needs “were”; the intervening phrase does not change that.",
  ],
  [
    "a",
    "Neither the captain nor the officers who survived the storm with him ___ able to explain why the lifeboats had been launched on the side of the ship facing the wind.",
    "were",
    "was",
    "has been",
    "is",
    "With “neither … nor,” the verb agrees with the nearer subject, the plural “officers,” so “were” is required; the past tense matches “survived” and “had been launched.”",
  ],
  [
    "a",
    "Having been rebuilt three times after floods destroyed it, ___ is now raised on pillars high enough that the river can pass beneath it in all but the worst years.",
    "the market hall",
    "residents decided that the market hall",
    "the town raised the market hall, which",
    "it was decided that the market hall",
    "The opening modifier “Having been rebuilt three times” describes the market hall, so “the market hall” must immediately follow it.",
  ],
  [
    "a",
    "The researchers concluded that the birds use the stars to steer, the sun to keep time, and ___ to correct their course when clouds hide both.",
    "the earth's magnetic field",
    "using the earth's magnetic field",
    "they use the earth's magnetic field",
    "by the earth's magnetic field",
    "Parallel structure requires a third noun phrase to match “the stars” and “the sun,” each the object of “use.”",
  ],
  [
    "a",
    "By the time the expedition's maps were published, the river whose course they recorded so carefully ___ to a channel nearly two miles to the east, leaving the mapped bed dry.",
    "had shifted",
    "has shifted",
    "shifts",
    "will have shifted",
    "The past perfect “had shifted” shows that the change happened before the past event of publication.",
  ],
  [
    "a",
    "Few historians now accept the old account of the treaty. The documents that ___ to support it were shown in 1962 to have been copied, with several crucial changes, from a draft that the other side had rejected.",
    "were once thought",
    "once was thought",
    "was once thought",
    "once thinks",
    "The plural antecedent “documents” requires the plural verb “were,” and the past tense fits “were shown in 1962.”",
  ],
];

const boundaries: Short[] = [
  [
    "a",
    "The letters that the two scientists exchanged over forty years, now held in separate archives on two continents, reveal how often each relied on the other's ___ even when their published papers attacked each other's conclusions.",
    "judgment,",
    "judgment;",
    "judgment:",
    "judgment",
    "A comma sets off the contrasting clause beginning with “even when”; a semicolon or colon would require an independent clause to follow.",
  ],
  [
    "a",
    "The exhibition brings together three portraits of the composer: one painted in Vienna in 1802, when he was still a celebrated ___ one sketched in pencil by a friend a decade later; and one completed after his death from a cast of his face.",
    "pianist;",
    "pianist,",
    "pianist:",
    "pianist",
    "Because the items in this series contain internal commas, semicolons separate the items; “pianist” ends the first item.",
  ],
  [
    "a",
    "The reef's recovery surprised even the biologists who had predicted ___ within five years of the storm, new coral covered nearly half of the area that had been reduced to rubble.",
    "it:",
    "it,",
    "it",
    "it, while",
    "A colon introduces the explanation of how surprising the recovery was; a comma alone would join two independent clauses incorrectly.",
  ],
  [
    "a",
    "The novelist's final ___ which she revised for nine years and never allowed to be published in her lifetime, was found in a trunk along with the letters of rejection she had kept from her first attempts.",
    "book,",
    "book;",
    "book",
    "book—",
    "The nonessential clause “which she revised … lifetime” must be set off by a pair of commas.",
  ],
  [
    "a",
    "In the archive's oldest ledger, each entry records the same four facts in the same ___ the name of the ship, the port it had left, the date it arrived, and the goods it carried.",
    "order:",
    "order,",
    "order;",
    "order",
    "A colon introduces the list that explains “the same four facts in the same order.”",
  ],
  [
    "a",
    "Glaciologist Paavo Lind measured the ice at the same stake every spring for thirty ___ by the end, the stake he had driven into the surface stood more than twenty meters above it.",
    "years;",
    "years,",
    "years",
    "years, and,",
    "A semicolon separates two independent clauses; a comma alone would create a comma splice.",
  ],
];

const transitions: Short[] = [
  [
    "a",
    "Many critics have called the novel a failure because its plot never resolves. The author's letters show that she wrote several endings and discarded each one. ___ the lack of a resolution may have been not a failure of planning but a choice that she made repeatedly.",
    "In other words,",
    "Nevertheless,",
    "For example,",
    "On the other hand,",
    "The final sentence restates the significance of the discarded endings, so “In other words” fits.",
  ],
  [
    "a",
    "Early observers assumed that the island's birds had no fear of people because they had never been hunted. Later studies found that the birds were equally calm around large animals of every kind. ___ their calm seems to reflect the absence of large predators of any sort, not the absence of people in particular.",
    "Thus,",
    "Nonetheless,",
    "Similarly,",
    "For instance,",
    "The later finding leads to the revised explanation in the final sentence, so a transition of result is needed; nothing in it contrasts with, resembles or exemplifies the finding.",
  ],
  [
    "a",
    "The new bridge was expected to shorten commutes across the river. For the first year, it did. ___ the shorter trip drew so many new drivers that by the third year the average commute was longer than it had been before the bridge opened.",
    "Later, however,",
    "As a result,",
    "In particular,",
    "By comparison,",
    "The text moves from an early effect to a later reversal, which “Later, however,” signals.",
  ],
  [
    "a",
    "Most of the town's oldest houses face south, toward the sun. This has usually been explained as a way to stay warm in winter. ___ the houses built after the town's sea wall was raised face every direction, which suggests that the south-facing ones may have been turned away from the storms that came off the sea to the north.",
    "Yet",
    "Thus",
    "Likewise",
    "For example",
    "The evidence about later houses challenges the usual explanation, so a contrasting transition is needed.",
  ],
  [
    "s",
    "The museum's guards are instructed to keep visitors at least a meter from the paintings. ___ they are told to make an exception for visitors using magnifiers to study the brushwork, provided those visitors do not touch the frames.",
    "However,",
    "Therefore,",
    "Similarly,",
    "For instance,",
    "The exception contrasts with the general rule.",
  ],
];

export const V18_LANGUAGE = v8Items(
  "language",
  [
    ...asRows("form", CONVENTIONS, form),
    ...asRows("boundaries", CONVENTIONS, boundaries),
    ...asRows("transition", TRANSITION, transitions),
  ],
  "v18",
);
