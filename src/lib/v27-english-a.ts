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
  // ---------- Command of Evidence: a calibration that leaves the question open ----------
  [
    "evidence-text",
    "a",
    `Ornithologist Teo Barros reports that the number of wood thrushes counted in Velan Forest fell by about 40 percent between 2017 and 2021, and he attributes most of the fall to logging that began in the forest's eastern half in 2018. His data come from an annual June survey in which volunteers walk the same twenty routes, ten in each half, and record every thrush they hear singing. In 2019 the survey moved its walks from dawn to late morning, when thrushes sing less. To measure that effect, volunteers in 2022 walked every route at both times, and late-morning counts were about 15 percent below dawn counts on logged and unlogged routes alike.`,
    "Which finding, if true, would most directly undermine Barros's claim that logging explains most of the decline?",
    "Once the 15 percent timing effect is removed, counts on the unlogged western routes fell by about as much as counts on the logged eastern routes did.",
    "Once the 15 percent timing effect is removed, counts fell by about 35 percent on the logged eastern routes and by about 5 percent on the western ones.",
    "In the 2022 test, the gap between late-morning and dawn counts was a few points wider on the logged eastern routes than on the unlogged western ones.",
    "In a nearby forest that was never logged and was always surveyed at dawn, the number of thrushes counted fell by about 10 percent over the same years.",
    "The calibration settles only part of the question: removing a 15 percent timing effect still leaves most of the fall to explain, and either logging or a cause affecting the whole forest could account for it. Only a comparison of corrected changes in the two halves separates those. If unlogged routes fell as much as logged ones, the remaining decline is unlikely to come mainly from logging. A much steeper corrected fall on logged routes supports Barros, a slightly wider timing gap on logged routes changes the correction only a little, and a 10 percent regional decline still leaves most of the remaining fall for logging to explain.",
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
    `Archaeologist Ilse Brandt is dating a hearth at Corran, beside a small lake in Scotland. Pollen in the lake's mud records the trees that grew within about a kilometer of it: hazel pollen first appears around 6200 BCE, and pine pollen falls to almost nothing around 5800 BCE. The hearth's charcoal includes hazel and plenty of pine, and Brandt first assumed that its wood came from beside the lake. But mud from a second lake on Ben Arra, a hill six kilometers away, shows that pine kept growing there until about 5300 BCE, and the hearth also held flint that occurs only on Ben Arra, so the people at Corran plainly traveled there. No hazel pollen occurs anywhere in the Ben Arra record. Given this, Brandt should conclude that the hearth was used ___`,
    INFER,
    "after about 6200 BCE and possibly as late as about 5300 BCE, since its pine could have been gathered on Ben Arra after the trees near the lake had disappeared.",
    "between about 6200 and 5800 BCE, since hazel had to be growing beside the lake and pine had to be growing there as well at the time the hearth's wood was burned.",
    "after about 5800 BCE, since the flint shows that the people at Corran brought materials from Ben Arra only after the pine near the lake had disappeared.",
    "at some time before about 5300 BCE, since the second lake's record replaces the first and shows only when pine stopped growing on Ben Arra itself.",
    "Because hazel never grew on Ben Arra, the hazel wood must have come from near the lake, so it still sets the earliest date of about 6200 BCE. The pine no longer sets a firm latest date of 5800 BCE: the flint shows trips to Ben Arra, where pine lasted until about 5300 BCE, so the pine may have been gathered there. Holding to 5800 BCE keeps the assumption the new evidence undercuts, dating every trip after 5800 BCE reads more into the flint than it shows, and dropping the hazel limit discards the part of the first record that still applies.",
  ],
  // ---------- Cross-Text: a correction that rests on one word ----------
  [
    "cross-text",
    "a",
    `Text 1\nLinguist Joon Rhee dates new words by counting their appearances in newspapers. Aware that editors keep slang out of print for a time, he measured that delay for "naff," a mild word whose spoken use is well documented, and found that newspapers lagged speech by about five years. "Skint," which began as a northern English dialect word, jumps from a handful of articles a year to several hundred around 1990, so Rhee concludes that it came into common use in the mid-1980s.\n\nText 2\nLinguist Mara Ortiz agrees that newspapers trail everyday speech, but she argues that the delay differs greatly from word to word: editors admit mild words quickly and rude or regional ones only after many years. In private letters, she finds some slang decades before it reaches print.`,
    "Based on the texts, how would Ortiz (Text 2) most likely respond to Rhee's conclusion about the word “skint”?",
    "She would argue that the lag measured for the mild word “naff” likely understates the delay for the regional “skint,” whose spoken use may have begun well before 1985.",
    "She would argue that the five-year lag is likely too long for “skint,” since a word that editors would see as mild probably reached print soon after people began using it.",
    "She would accept the five-year lag but argue that Rhee should count back from the handful of earlier articles about “skint” rather than from the jump in its use around 1990.",
    "She would accept his date for “skint,” but argue that the lag should be checked against private letters before Rhee applies the same correction to any other new words.",
    "Ortiz accepts the part of Rhee's method that treats print as trailing speech, but her finding that delays vary by kind of word undermines his transfer of the five-year lag from a mild word to a dialect word, which editors admit late. A shorter lag treats “skint” as mild, which Text 1's account of its origin contradicts; counting from the earliest articles changes his starting point but keeps the transferred lag she doubts; and accepting his date ignores that her objection applies to this very word.",
  ],
];

export const V27_A_ENGLISH: ExamQuestion[] = v8Items("a", rows, "v27");
