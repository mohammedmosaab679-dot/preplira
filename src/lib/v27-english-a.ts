import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";
/**
 * Realism v27 English, batch A: the pilot rows, rewritten after Codex's pilot review
 * (reports/v27-pilot-codex.md). Each decisive finding separates explanations that each fit some of
 * the data, a model has to be revised, or a critique must be applied to a qualified claim. Every
 * wrong choice fits part of the evidence or one rival account. Labels are proposals for Codex's
 * review. Never reorder these rows: ids come from their positions.
 */
const INFER = "Which choice most logically completes the text?";
const rows: V8Row[] = [
  // ---------- Command of Evidence: two mechanisms, a pattern across four groups ----------
  [
    "evidence-text",
    "a",
    `In a study of 400 university students, those who took lecture notes by hand scored about 9 points higher on the final exam than those who typed. Psychologist Hana Ruiz argues that the advantage comes from rephrasing: handwriting is too slow for copying, so students must put ideas into their own words. Psychologist Omar Lindqvist argues instead that the physical act of forming letters helps students remember what they write, whether or not they rephrase it. To test the two accounts, Ruiz ran a follow-up in which some typists were told to rephrase everything and some handwriters were told to copy the lecturer's words as closely as they could.`,
    "Which finding from the follow-up, if true, would most strongly support Ruiz's account over Lindqvist's?",
    "Typists told to rephrase scored about as well as ordinary handwriters, while handwriters told to copy scored about as poorly as ordinary typists.",
    "Typists told to rephrase scored higher than ordinary typists, but they still scored well below ordinary handwriters on every section of the final exam.",
    "Handwriters told to copy scored higher than ordinary typists, though they recorded nearly as many of the lecturer's exact words as the typists did.",
    "Ordinary handwriters wrote far fewer words per lecture than ordinary typists did, and fewer of their sentences matched the lecturer's wording exactly.",
    "Both accounts predict that ordinary handwriters beat ordinary typists, so only the instructed groups can separate them. If rephrasing matters, typists who rephrase should catch up and handwriters who copy should lose their edge; if forming letters matters, the reverse. The full pattern in the key fits Ruiz alone. Rephrasing typists who gain but stay well below handwriters suggest that rephrasing explains only part of the edge, copying handwriters who still win support Lindqvist, and fewer copied words fit both accounts.",
  ],
  // ---------- Command of Evidence: calibrate a method change against a cause ----------
  [
    "evidence-text",
    "a",
    `Ornithologist Teo Barros reports that the number of wood thrushes counted in Velan Forest fell by about 40 percent between 2017 and 2021. He attributes the fall to logging that began in the forest's eastern half in 2018. Barros's data come from an annual June survey in which volunteers walk the same twenty routes and record every thrush they hear singing. A colleague points out that in 2019 the survey moved its walks from dawn to late morning, when thrushes sing less, so part of the fall may reflect fewer songs rather than fewer birds. Barros agrees that the change lowered counts but maintains that logging explains most of the decline.`,
    "Which finding, if true, would most directly undermine Barros's claim that logging explains most of the decline?",
    "When volunteers walked every route at both times of day in 2022, late-morning counts were about 40 percent below dawn counts on logged and unlogged routes alike.",
    "When volunteers walked every route at both times of day in 2022, late-morning counts were about 10 percent below dawn counts, on logged and unlogged routes alike.",
    "After the 2019 change, counts fell further on the routes through the logged eastern half of the forest than on the routes through the unlogged western half.",
    "The largest single drop in the count came between 2018 and 2019, the year when the survey's walks first moved from dawn to late morning.",
    "Both men accept that the later walks lowered counts, so the question is how much. If late-morning walks alone cut counts by about 40 percent on every route, the timing change can account for the whole fall, leaving little for logging. A 10 percent effect leaves most of the fall unexplained by timing and so supports Barros, a steeper fall on logged routes also supports him, and a large drop in 2019 fits both accounts, since logging had begun the year before.",
  ],
  // ---------- Command of Evidence: three explanations, matched goods ----------
  [
    "evidence-text",
    "a",
    `In the 1870s, wheat prices in the inland town of Marrow fell from about 40 percent above prices at the port of Selby to about 10 percent above them. Historian Ama Owusu credits the canal opened between the towns in 1872, which carried heavy goods cheaply. Piet Lang credits Marrow's farms, which grew more wheat, so that the town bought less from the coast. A third historian notes that inland prices across the region drew closer to coastal prices in that decade as roads improved, and suggests the canal mattered little. Owusu has price records for coal, which Marrow never produced and received by canal after 1872, and for tea, a light good that still came by road.`,
    "Which pattern in Owusu's records would most strongly support her explanation over both of the others?",
    "The coal gap narrowed about as much as the wheat gap did, while the tea gap between Marrow and Selby stayed about the same through the decade.",
    "The coal gap and the tea gap both narrowed about as much as the wheat gap did, with most of the narrowing coming in the years after 1872.",
    "The wheat gap narrowed most in the years right after harvests that Marrow's farmers described as unusually large, while the coal gap barely changed.",
    "The tea gap narrowed somewhat during the decade, while the coal gap narrowed slightly less than the wheat gap did after the canal was opened in 1872.",
    "Coal answers Lang, because local farming cannot lower the price of a good Marrow never produced, and tea answers the road account, because a road-borne good should have converged too if better roads drove the change. Only coal narrowing while tea does not points to the canal. Narrowing for both goods fits the road account, a wheat gap tied to big harvests with flat coal supports Lang, and some tea narrowing with less coal narrowing leaves the road account open.",
  ],
  // ---------- Inference: correct a proportion ----------
  [
    "inference",
    "a",
    `To estimate how many trout live in Lake Ilva, biologist Sanna Holm caught 200 trout, fixed a small tag to each one's fin, and released them. A month later her team caught 300 trout from across the lake and found that 30 of them carried tags. Because 30 is one tenth of 300, she first reasoned that the 200 tagged fish made up about one tenth of the lake's trout, which would put the population at about 2,000. A test in a holding pond later showed, however, that about half of all tags of this kind fall off within a month, while the fish that lose them survive and behave as before. If the tags fell off at that rate in the lake, the number of trout in the lake was most likely ___`,
    INFER,
    "closer to 1,000 than to 2,000, since only about 100 tagged trout remained to make up one tenth of the lake's trout when her team returned.",
    "closer to 4,000 than to 2,000, since the fish that had lost their tags would have been counted as untagged trout when her team returned to the lake.",
    "about 2,000, as she first reasoned, since fish that lost their tags still lived in the lake and were part of its trout population.",
    "impossible to estimate from her catch, since her team could not tell which of the untagged fish in the second catch had lost a tag.",
    "If half of the tags fell off, only about 100 of the 200 tagged trout still carried tags a month later. One tenth of the catch was tagged, so those 100 tagged fish were about one tenth of the lake, giving roughly 1,000 trout. Doubling to 4,000 reverses the correction, keeping 2,000 ignores that fewer tags were left to find, and the claim that no estimate is possible overlooks that the known loss rate lets her adjust the count.",
  ],
  // ---------- Inference: a second record changes how the first applies ----------
  [
    "inference",
    "a",
    `Archaeologist Ilse Brandt is dating a hearth at Corran, beside a small lake in Scotland. Pollen in the lake's mud records the trees that grew within about a kilometer of it: hazel pollen first appears around 6200 BCE, and pine pollen falls to almost nothing around 5800 BCE. The hearth's charcoal includes hazel and plenty of pine, and Brandt first assumed that its wood came from beside the lake. But mud from a second lake on Ben Arra, a hill six kilometers away, shows that pine kept growing there until about 5300 BCE, and the hearth also held flint that occurs only on Ben Arra, so the people at Corran plainly traveled there. Given this, Brandt should conclude that the hearth was used ___`,
    INFER,
    "after about 6200 BCE and possibly as late as about 5300 BCE, since its pine could have been gathered on Ben Arra after the trees near the lake had disappeared.",
    "between about 6200 and 5800 BCE, since hazel had to be growing beside the lake and pine had to be growing there as well at the time the hearth's wood was burned.",
    "after about 5800 BCE, since the flint shows that the people at Corran brought materials from Ben Arra only after the pine near the lake had disappeared.",
    "at some time before about 5300 BCE, since the second lake's record replaces the first and shows only when pine stopped growing on Ben Arra itself.",
    "The hazel still sets the earliest date: hazel charcoal means the hearth is later than about 6200 BCE. The pine no longer sets a latest date of 5800 BCE, because the flint shows trips to Ben Arra, where pine lasted until about 5300 BCE. Holding to 5800 BCE keeps the assumption the new evidence undercuts, dating every trip after 5800 BCE reads more into the flint than it shows, and dropping the hazel limit discards the part of the first record that still applies.",
  ],
  // ---------- Cross-Text: a correction that rests on one word ----------
  [
    "cross-text",
    "a",
    `Text 1\nLinguist Joon Rhee dates new words by counting their appearances in newspapers. Aware that editors keep slang out of print for a time, he measured that delay for "naff," a word whose spoken use is well documented, and found that newspapers lagged speech by about five years. Since "skint" jumps from a handful of articles a year to several hundred around 1990, Rhee concludes that it came into common use in the mid-1980s.\n\nText 2\nLinguist Mara Ortiz agrees that newspapers trail everyday speech, but she argues that the delay differs greatly from word to word: editors admit mild words quickly and rude or regional ones only after many years. In private letters, she finds some slang decades before it reaches print.`,
    "Based on the texts, how would Ortiz (Text 2) most likely respond to Rhee's conclusion about the word “skint”?",
    "She would accept that print trails speech, but argue that the five-year lag measured for “naff” may not apply to “skint,” whose spoken use could be much older.",
    "She would agree with his date, since measuring the delay for a word whose spoken use is well documented corrects the bias she describes in newspaper counts of slang.",
    "She would argue that the newspaper counts reveal nothing about when people began saying “skint,” since the word may have been printed before it was ever spoken.",
    "She would argue that “skint” probably came into common use after 1990, since private letters tend to record new slang words later than newspapers do.",
    "Ortiz shares Rhee's premise that print trails speech but denies that one word's delay fits another, because editors treat mild and rude or regional words differently. Rhee's correction rests entirely on the five years measured for “naff,” so she would question applying it to “skint” and allow that its spoken use began earlier. Full agreement ignores her objection, saying print could come before speech contradicts the premise she accepts, and the later date reverses what she finds in letters.",
  ],
];

export const V27_A_ENGLISH: ExamQuestion[] = v8Items("a", rows, "v27");
