import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";
/**
 * Realism v27 English, batch A: the pilot rows Codex rates before the rest of v27 is written. Each row
 * needs a second step that a single detail cannot supply: a finding that keeps the effect but removes
 * the proposed cause, a proportion that has to be corrected, two dated records that bound one date,
 * or a critique of a method applied to a specific conclusion. Every wrong choice is one named flaw.
 * Labels are proposals for Codex's review. Never reorder these rows: ids come from their positions.
 */
const INFER = "Which choice most logically completes the text?";
const rows: V8Row[] = [
  // ---------- Command of Evidence: keep the effect, remove the cause ----------
  [
    "evidence-text",
    "a",
    `Psychologist Hana Ruiz studied 400 university students who took notes in the same lecture course, some by hand and some on laptops. On the final exam, the students who wrote by hand scored about 9 points higher on average. Ruiz argues that the advantage comes from summarizing: because handwriting is slower than typing, students who write by hand cannot copy a lecture word for word, so they must put its ideas into their own words, and that rephrasing helps them understand the material. She plans to recommend that the university ask instructors to discourage laptop note-taking in large lecture courses.`,
    "Which finding, if true, would most directly weaken Ruiz's explanation of the handwriting advantage?",
    "When the students' notes were compared with recordings of the lectures, the handwritten notes matched the lecturers' wording as closely as the typed notes did, yet the handwriting group still scored higher.",
    "Students who typed their notes recorded nearly twice as many words per lecture as students who wrote by hand, and much of what they typed repeated the lecturers' exact sentences.",
    "Students in both groups reported spending about the same number of hours reviewing their notes before the final exam, and neither group was more likely than the other to use outside study guides or tutoring.",
    "Most students in both groups said in a survey at the end of the course that they preferred their own note-taking method and would use it again in their other lecture courses.",
    "Ruiz's explanation depends on a specific cause: handwriting forces students to rephrase rather than copy. If handwritten notes were just as close to word-for-word copies as typed notes, that cause is absent, yet the advantage remains, so something else must produce it. The finding that typists recorded more of the exact wording fits her explanation, the equal review time rules out a rival cause and so supports her, and the students' preferences say nothing about why one group scored higher.",
  ],
  // ---------- Command of Evidence: a detection change, not a decline ----------
  [
    "evidence-text",
    "a",
    `Ornithologist Teo Barros reports that the number of wood thrushes counted in Velan Forest fell by about 40 percent between 2015 and 2023, and he attributes the decline to logging that began in the forest's eastern half in 2018. His data come from an annual survey in which trained volunteers walk the same twenty routes each June and record every thrush they hear singing along the way. Barros notes that thrushes nest in tall, shaded trees of the kind the loggers removed, and he argues that the forest's remaining unlogged areas cannot hold all of the birds that lost their nesting sites there.`,
    "Which finding, if true, would most directly weaken Barros's conclusion that logging caused the decline in the count?",
    "In 2019 the survey moved its walks from dawn to late morning, when thrushes sing less, and counts in the unlogged west fell about as much as counts in the east did.",
    "Since 2018 the loggers have removed about a third of the tall oaks in the eastern half of the forest, and many of the removed trees had held thrush nests in earlier surveys.",
    "Wood thrush numbers in two forests across the border, where no logging has taken place, rose slightly over the same period, according to surveys run in the same way.",
    "The volunteers recorded more bird species in total in 2023 than they did in 2015, including several species that prefer the open ground left behind after logging.",
    "Barros treats the smaller count as a smaller population caused by logging. A switch to late-morning walks, when thrushes sing less, would lower counts everywhere, and the equal fall in the unlogged west shows the drop does not follow the logging at all. The loss of nesting oaks supports his account, rising numbers in unlogged forests elsewhere fit it as well, and the larger species total shows only that volunteers were still detecting birds, not why thrush counts fell.",
  ],
  // ---------- Command of Evidence: a good that crop yields cannot explain ----------
  [
    "evidence-text",
    "a",
    `In the 1870s, the price of wheat in the inland town of Marrow fell from about 40 percent above the price at the coastal port of Selby to about 10 percent above it. Economic historian Ama Owusu argues that the canal opened between the two towns in 1872 caused the change by cutting the cost of carrying heavy goods between them. Another historian, Piet Lang, argues instead that Marrow's own farms grew more wheat in that decade, so that the town needed to bring in less from the coast. Owusu has gathered price records for several goods sold in both towns during the 1860s and 1870s.`,
    "Which finding from Owusu's records, if true, would most strongly support her explanation over Lang's?",
    "The gap between Marrow's price and Selby's price narrowed by about as much for coal, which Marrow never produced and always shipped in, as it did for wheat.",
    "The gap between Marrow's price and Selby's price for wheat narrowed most in the years right after harvests that Marrow's farmers described as unusually large.",
    "The price of wheat at Selby itself changed very little during the 1870s, so almost all of the narrowing came from a fall in the price at Marrow.",
    "The canal charged its boat owners a higher toll for each ton of goods than the main road charged its carters for each ton of goods carried the same distance.",
    "Lang's explanation can account for wheat, because more local wheat lowers the town's need for coastal wheat, but it cannot account for coal, which Marrow never grew or mined. If the coal gap shrank as much as the wheat gap, a cause that affects all heavy goods carried between the towns, such as the canal, is the better fit. Narrowing after big harvests supports Lang, the steady Selby price fits both accounts, and higher tolls per ton would count against the canal.",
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
  // ---------- Inference: two records bound one date ----------
  [
    "inference",
    "a",
    `Archaeologist Ilse Brandt is dating a hearth found at Corran, a site beside a small lake in northern Scotland. Mud at the bottom of the lake preserves pollen from the trees that grew around it, layer by layer. In the mud, hazel pollen first appears in the layer laid down around 6200 BCE, and pine pollen, abundant in every earlier layer, drops to almost nothing in the layer from around 5800 BCE and stays scarce afterward. Brandt assumes that the people at Corran burned wood from the trees growing near the lake. The hearth's charcoal includes many pieces of pine and several pieces of hazel. Based on these findings, Brandt would most likely conclude that the hearth was used ___`,
    INFER,
    "between about 6200 and 5800 BCE, after hazel trees had arrived around the lake but before pine trees had become scarce there.",
    "after about 5800 BCE, since the hazel pieces show that the hearth must be later than every layer in which pine pollen was abundant.",
    "before about 6200 BCE, since pine charcoal is plentiful in the hearth and pine pollen is abundant in all of the lake's earliest layers.",
    "at some unknown time, since wood carried from farther away could have reached the hearth without leaving any pollen in the lake's mud.",
    "Hazel charcoal means hazel already grew nearby, which the pollen places after about 6200 BCE. Plentiful pine charcoal means pine was still common, which the pollen places before about 5800 BCE. Together the two records bound the hearth's use to the four centuries between. The later date ignores the pine evidence, the earlier date ignores the hazel evidence, and the claim that no date is possible sets aside the assumption Brandt has stated about local wood.",
  ],
  // ---------- Cross-Text: apply a critique of method to one conclusion ----------
  [
    "cross-text",
    "a",
    `Text 1\nLinguist Joon Rhee dates the spread of new words by counting how often they appear in newspapers. In a study of British slang, he found that "skint," meaning having no money, appears in fewer than ten articles a year until 1990 and in several hundred a year by 1999. Rhee concludes that the word came into common use in the 1990s.\n\nText 2\nLinguist Mara Ortiz argues that newspaper counts measure something narrower than everyday use. Editors, she notes, keep informal words out of print until readers are likely to find them acceptable, which can be decades after people begin saying them. Ortiz studies private letters and diaries instead, which record how people actually wrote to friends and family. In such sources, she has found, many slang words appear long before newspapers print them.`,
    "Based on the texts, how would Ortiz (Text 2) most likely respond to Rhee's conclusion about the word “skint”?",
    "She would argue that the 1990s rise may mark when editors began to accept the word, and that people were probably using it well before then.",
    "She would agree that the word became common in the 1990s, since a rise from fewer than ten articles to several hundred is too large to be explained by editors' choices.",
    "She would argue that the word probably came into use after the 1990s, since private letters tend to record new words later than newspapers record them.",
    "She would argue that newspapers overstate how often slang is used, since editors print informal words to attract readers before people actually say them.",
    "Ortiz holds that newspapers admit informal words only once editors judge them acceptable, often long after people start saying them, and that letters show slang appearing before print. Applied to Rhee's count, the 1990s jump dates acceptance in print, not the start of common use, which was probably earlier. Agreement with Rhee ignores her objection, the later date reverses what she found in letters, and the claim that editors print slang early contradicts her account of how editors behave.",
  ],
];

export const V27_A_ENGLISH: ExamQuestion[] = v8Items("a", rows, "v27");
