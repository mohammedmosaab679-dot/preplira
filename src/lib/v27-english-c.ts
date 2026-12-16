import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";
/**
 * Realism v27 English, batch C: inference rows written to Codex's pilot rules. Each one makes the
 * student revise a first conclusion: a gap that comes from a changed mix of groups, a count that
 * overstates the years, a date that marks the paper rather than the writing, or a sample that
 * overstates one group. Labels are proposals for Codex's review. Never reorder these rows.
 */
const INFER = "Which choice most logically completes the text?";
const rows: V8Row[] = [
  // ---------- A seasonal gap that comes from the mix of dogs ----------
  [
    "inference",
    "a",
    `The Brookfield animal shelter found that 19 percent of the dogs adopted in summer were later returned, compared with only 12 percent of the dogs adopted in winter. The shelter's director suggested that people who adopt in winter are more committed, perhaps because they plan carefully rather than adopting on a whim during summer outings. A volunteer then sorted the records by age. Puppies, which many owners find harder to train than they expected, were returned at a rate of about 25 percent in both seasons, and adult dogs at about 10 percent in both seasons. Puppies made up three of every five summer adoptions but only one of every eight winter adoptions. These records suggest that the difference between the seasons ___`,
    INFER,
    "arises from the larger share of puppies adopted in summer, not from any difference in commitment between the people who adopt in each season.",
    "shows that winter adopters are more committed than summer adopters, though only toward the adult dogs that most of them chose to adopt.",
    "would reverse if the shelter placed as many puppies in winter as in summer, since winter adopters return puppies more often than other adopters do.",
    "reflects the greater difficulty of training dogs in summer, when many owners spend more of their time away from home on trips and outings.",
    "Within each age group the return rate is the same in summer and winter, so adopters in one season are no more likely than those in the other to return a dog of a given age. The seasonal gap comes from the mix: summer adoptions include far more puppies, which are returned more often. Greater winter commitment ignores the equal rates within each group, the reversal claim invents a winter puppy rate the records contradict, and summer training trouble would raise summer returns within each age group, which did not happen.",
  ],
  // ---------- Layers that overstate the years ----------
  [
    "inference",
    "a",
    `Geologist Ruth Okafor is dating a column of mud drawn from the bottom of Lake Tarn. Like many lakes, Tarn lays down a light layer of silt each summer and a dark layer of plant matter each winter, so Okafor counted the pairs of layers to estimate how many years the column covers. She counted 440 pairs and first concluded that the mud had taken about 440 years to form. Lab tests later showed, however, that in a year with a large spring flood the lake lays down two light-and-dark pairs instead of the usual one, and the region's records going back centuries show that such floods occur in about one year out of ten. Given this, the column most likely covers ___`,
    INFER,
    "about 400 years, since every ten years of mud at the lake would contain about eleven pairs of layers rather than ten.",
    "about 484 years, since about one year in every ten would have left no pair of layers for Okafor's team to count.",
    "about 440 years, as she first concluded, since each pair of layers still records one summer and one winter at the lake.",
    "too few years to estimate, since Okafor cannot tell which of the pairs she counted were laid down in flood years.",
    "Flood years add an extra pair, so the count of pairs runs ahead of the count of years: ten years leave about eleven pairs, and 440 pairs correspond to about 440 ÷ 1.1, or 400 years. Raising the figure to 484 applies the correction in the wrong direction, keeping 440 ignores the extra pairs, and the claim that no estimate is possible overlooks that the known flood rate lets her correct the total without knowing which pairs are extra.",
  ],
  // ---------- A watermark dates the paper, not the letter ----------
  [
    "inference",
    "a",
    `An undated letter by the merchant Josiah Penrose is written on paper bearing a watermark from a mold that a nearby paper mill used only from 1748 to 1752. An archivist first concluded from this that Penrose wrote the letter no later than 1752. But the letter describes the new stone bridge over the river Lune as already open, and town records show that the bridge first opened to traffic in 1755. Penrose's account books also show that in 1751 he bought a large stock of paper from that mill, enough to last him until his death in 1763, and that he never bought paper from anyone else afterward. Taken together, this evidence indicates that Penrose wrote the letter ___`,
    INFER,
    "between 1755 and 1763, since the watermark shows only when the paper was made, and he used that stock long after.",
    "between 1748 and 1752, since the watermark shows that the mill made the paper during those years and at no later time.",
    "in 1755, since a merchant would have described the new bridge in a letter soon after it opened to traffic that year.",
    "between 1751 and 1755, since he bought the paper in 1751 and wrote about the bridge before it was finally opened.",
    "The watermark dates the paper's making, not the writing: Penrose bought the paper in 1751 and used that stock until 1763. The bridge, which the letter describes as open, sets the earliest date at 1755, and his death sets the latest at 1763. Holding to 1752 treats the paper's date as the letter's, fixing the year at 1755 assumes he wrote at once, and ending the range at 1755 contradicts the letter's description of the bridge as already open.",
  ],
  // ---------- A catch that overstates the young birds ----------
  [
    "inference",
    "a",
    `At a mountain pass, ornithologist Dana Whitcomb catches migrating warblers in fine nets, records whether each one is a young bird hatched that summer or an older adult, and then releases it. This autumn, young birds made up 60 percent of the birds in her catch, and she first took this as a sign of an excellent breeding season. But in a test at a nearby pass, where cameras recorded every warbler that flew past a net, a young bird passing a net was about twice as likely to be caught as an adult, apparently because young birds fly lower and have not yet learned to avoid nets. If the same was true at her pass, young birds most likely made up ___`,
    INFER,
    "closer to 40 percent than to 60 percent of the warblers that flew through the pass, since each young bird was about twice as likely to be caught.",
    "closer to 75 percent than to 60 percent of the warblers that flew through the pass, since the adults were better than young birds at avoiding her nets.",
    "about 60 percent of the warblers that flew through the pass, since her nets caught birds of every age throughout the whole migration season.",
    "closer to 30 percent than to 40 percent of the warblers that flew through the pass, since only half of the young birds caught would remain.",
    "If young birds are caught at twice the rate of adults, the catch overstates them. Dividing the 60 young birds in every 100 caught by two puts them on the same footing as the 40 adults, so young birds made up about 30 of every 70 birds that passed, or about 43 percent. Seventy-five percent applies the correction backward, keeping 60 percent ignores the bias, and 30 percent halves the young birds without recomputing their share of the total.",
  ],
];

export const V27_C_ENGLISH: ExamQuestion[] = v8Items("c", rows, "v27");
