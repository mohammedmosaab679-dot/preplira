import type { ExamQuestion } from "./exam-bank";

/** Each wrong answer preserves a relevant detail but misreads its scope, cause or implication. */
const WRONG: Record<string, readonly [string, string, string]> = {
  "central-9": [
    "By debating coffee, its supporters and opponents settled which kinds of talk its use was most likely to cause there.",
    "By debating coffee, its supporters persuaded their opponents to accept a belief about conversation that the opponents had initially refused to share.",
    "By debating coffee, its supporters and opponents confirmed an established custom of gathering to talk that had already developed independently of their dispute.",
  ],
  "central-10": [
    "Long storage can gradually change a seed collection by preserving the traits for which farmers originally selected its seeds.",
    "Long storage can alter seeds by making each of them better able to survive drought once planted outside.",
    "Long storage can gradually change a seed collection because surviving seeds are those best suited to their original environments.",
  ],
  "evidence-text-12": [
    "Adult males given extra food only after reaching adulthood sang more complicated songs than other males did, even though their parents had spent little time near their nests.",
    "Adult males that had received extra food as nestlings sang more frequently than other males did, but their songs were equally complicated after their current health was taken into account.",
    "Adult males fed well as nestlings sang more complex songs than males fed poorly, but this gap vanished when males of equal current health were compared.",
  ],
  "evidence-text-14": [
    "Small exposed fragments lost more species than large exposed fragments, though the edges of both were equally dry.",
    "Small protected fragments lost more species than large protected fragments, but fewer than otherwise similar fragments whose edges remained exposed.",
    "Small protected fragments retained their species despite receiving as much sunlight at their centers as similar small exposed fragments.",
  ],
  "evidence-text-15": [
    "Dray's small-cast plays written after 1612 retained their casts when other companies presented them at theaters with much wider stages than his own.",
    "Dray's early plays with large casts had scenes for only three actors, even when they were staged in large theaters.",
    "Dray's audiences after 1612 praised his small-cast plays for their attention to individual characters, while continuing to admire crowds in his earlier work.",
  ],
  "inference-19": [
    "old landmarks will help the bees find the new hive as easily as after a one-meter move.",
    "unfamiliar landmarks will prevent the bees from learning a new position, as happens after moves over five kilometers.",
    "familiar landmarks will prompt the bees to memorize the new hive position instead of returning to the old one.",
  ],
  "inference-20": [
    "regarded the untouched red as evidence that costly dyes were permitted wherever they remained visible.",
    "replaced the red because the bishop's visit revealed damage, rather than concern about costly dyes.",
    "used blue to save all red, whether seen from below or hidden from view.",
  ],
  "inference-21": [
    "use foot counts, since a small mean error rules out any false trend in the deer count.",
    "combine the two methods, since variable errors in counts on foot necessarily cancel the airplane's consistent underestimate each season.",
    "prefer airplane counts only after adding the same fixed number each season to correct for the constant share missed.",
  ],
  "inference-22": [
    "the tax fell on loose sheets but not on books.",
    "their sheets were sewn before sale and therefore escaped the tax.",
    "their printing required reporting even though their sales were not recorded.",
  ],
  "inference-23": [
    "using shell weight alone to choose the first drop's height.",
    "treating every shell as thick regardless of its appearance before the drop.",
    "detecting hidden cracks and lowering the first drop to avoid unnecessary effort.",
  ],
  "inference-24": [
    "the quiet ending preceded the loud one, because impressions of the loud ending show existing music underneath.",
    "both were written at once, since the same sheets bear the ink and the marks.",
    "both endings date from the 1940s, because the quiet ending's ink fills impressions in paper made then.",
  ],
  "inference-25": [
    "on busy avenues where a steady stream of familiar trucks becomes more frequent.",
    "on loud roads where trucks pass at the same times each night.",
    "on avenues where all trucks have recently stopped passing at their usual times.",
  ],
  "cross-text-26": [
    "He would say that it correctly explains borrowings made where another language is used in courts and schools.",
    "He would say that it overlooks borrowings replacing existing words after the things those words named had disappeared.",
    "He would say that it correctly explains borrowings but underestimates how often borrowed words replace a language's earlier vocabulary.",
  ],
  "cross-text-27": [
    "The city stood beside a marsh, but surviving texts describe agreements with neighboring cities rather than withdrawals during attacks.",
    "Layers of ash are found among the ruins, but surviving records attribute each layer to clearing buildings for reconstruction.",
    "The city stood by a marsh, but the ash was found only in ovens used to cook food.",
  ],
};

export function readingDemandV15(q: ExamQuestion): ExamQuestion {
  if (q.section !== "rw" || q.difficulty !== "advanced" || q.input !== "choice") return q;
  const key = /(?:^|-)v14-reading-(.+)$/.exec(q.id)?.[1];
  const wrong = key && WRONG[key];
  if (!wrong) return q;
  let index = 0;
  return {
    ...q,
    choices: q.choices.map((choice, i) => (i === Number(q.answer) ? choice : wrong[index++]!)),
  };
}
