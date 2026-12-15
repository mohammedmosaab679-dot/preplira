import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v26 English, batch B: more Command of Evidence, Cross-Text and multi-step Inference rows, on
 * new topics. Same rules as batch A. Labels are proposals for Codex's review.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  // ---------- Command of Evidence ----------
  [
    "evidence-text",
    "s",
    `Archaeologist Dr. Rosa Imai argues that the large granary excavated at Dunmore, a village occupied about 3,000 years ago, was a communal store shared by the whole settlement rather than the private property of its richest household. The granary, a long building with forty-two lined storage pits, stands at the center of the village, but Imai notes that location alone does not show who used it, since a wealthy family might also have built at the center. She therefore examined the charred grain left in the pits. If the store was communal, she reasons, the grain in its pits should include crops from many households' fields; if it was private, the grain should come from a single set of fields. Imai also examined the pits' linings and found that they were all built in the same way.`,
    "Which finding, if true, would most directly support Imai's argument?",
    "The grain in the pits came from at least nine different fields, whose soils differed in ways that matched the land farmed by nine different households.",
    "The pits nearest the largest house held more grain than the pits farthest from it, and the largest house was the one that stood closest to the granary.",
    "The grain in the pits was the same crop in every pit, a variety of barley that was grown throughout the region during that period.",
    "The granary's walls were built of stone brought from a quarry several kilometers away, a task that would have required the labor of many people.",
    "Imai's test is whether the grain came from many households' fields or one set, so grain from nine different fields matching nine households' land is exactly the support she needs. The finding about the largest house points toward a single owner; the same barley in every pit says only what the crop was; and the long-distance stone shows who built the walls, not whose grain was stored there.",
  ],
  [
    "evidence-text",
    "a",
    `Psychologist Dr. Femi Adeyemi reports that people who type while listening to instrumental music make fewer errors than people who type in silence, and she concludes that background music improves typing accuracy. In her study, 120 volunteers were asked to type the same passage for ten minutes, and each volunteer chose whether to type with music playing or in silence. Of the 120, 70 chose music and 50 chose silence. The music group made an average of 4 errors, and the silence group made an average of 7. Adeyemi notes that the volunteers recorded their typing experience before the test, but her report does not compare the two groups on that measure. She believes the music relaxes typists and helps them keep a steady rhythm.`,
    "Which finding, if true, would most directly weaken Adeyemi's conclusion?",
    "The volunteers who chose music had on average twice as many years of typing experience as the volunteers who chose silence.",
    "The volunteers who chose music said afterward that they had found the typing task more enjoyable than the volunteers who chose silence had.",
    "The volunteers who chose music typed their passage about one minute faster on average than the volunteers who chose silence did.",
    "The volunteers who chose silence said that they usually type with music playing at home and had found the quiet unusual during the test.",
    "Adeyemi lets volunteers pick their condition, so a difference in experience between the groups gives a rival explanation: the music group may simply have been better typists to begin with. The enjoyment finding and the speed finding are consistent with her view that music helps, and the finding about silence being unusual would, if anything, favor an effect of the setting on the silence group.",
  ],
  [
    "evidence-text",
    "s",
    `Many trees turn red in autumn, and botanist Dr. Yuki Tanaka hypothesizes that the red pigment acts as a sunscreen: as leaves break down their green chlorophyll and pull nutrients back into the branch, the red pigment shields the leaves' cells from strong light that could otherwise damage them before the nutrients are recovered. If this is right, Tanaka reasons, red coloring should be strongest in the leaves that receive the most light. She planned a test on individual sugar maples in an open field, where each tree has branches on its sunny south side and branches on its shaded north side, so that the sunny and shaded leaves share the same genes, soil, and weather. Tanaka plans to photograph each branch weekly and measure how much red each leaf shows.`,
    "Which finding, if true, would most directly support Tanaka's hypothesis?",
    "Leaves on the sunny south-side branches of the maples turned redder than leaves on the shaded north-side branches of the same trees.",
    "Maples growing in the open field turned redder in autumn than maples growing in the dense woods beside the field.",
    "Leaves on the maples' shaded branches lost their green chlorophyll earlier in the autumn than leaves on the maples' sunny branches did.",
    "Sugar maples produce red pigment in autumn at a higher rate than most other tree species that grow in the same region of the country.",
    "Because the sunny and shaded leaves on one tree share genes, soil, and weather, redder sunny leaves point to light as the cause, as the sunscreen idea predicts. A comparison between field and woods trees mixes in other differences between the sites; the timing of chlorophyll loss says nothing about red pigment; and the comparison with other species does not involve light at all.",
  ],
  [
    "evidence-text",
    "s",
    `In Teodor Valk's novel The Glassblower's Winter, Corin, the master of a failing glassworks, insists to his apprentices that pride has never mattered to him, that he would sell the furnace tomorrow for a fair price and be glad. A critic argues that Corin's talk of indifference is a mask: the novel shows his pride in what he does when a buyer actually appears, and in the care he continues to give to work that no one will pay for. The critic observes that Valk seldom lets Corin say what he feels, so that the reader must weigh Corin's claims against his conduct, and that the force of the novel comes from the gap between the two.`,
    "Which quotation from The Glassblower's Winter most effectively illustrates the critic's claim?",
    `When the buyer named his price, Corin said it was fair and shook his hand, then spent the night alone at the furnace, reshaping a single bowl until the rim was perfect.`,
    `When the buyer named his price, Corin said it was fair and shook his hand, and he told his apprentices to pack the tools by Friday, saying that the furnace would be cold by the end of the month.`,
    `Corin spent the night alone at the furnace, reshaping a single bowl until the rim was perfect, because he had always trained his apprentices to do the same.`,
    `The buyer said that the glassworks was the finest in the valley, and Corin thanked him for the compliment but asked that the offer be made in writing.`,
    "The critic's claim has two parts: Corin says he does not care, and his conduct shows that he does. Only the quotation in which he accepts the price and then spends the night perfecting a bowl shows both. One alternative shows only his indifference; one shows craft with no stated indifference, since it ties his care to his teaching; and one shows only a polite business response.",
  ],
  // ---------- Cross-Text Connections ----------
  [
    "cross-text",
    "s",
    `Text 1\nEconomist Dr. Vera Lindgren argues that firms should adopt a four-day work week. In a study of thirty-one firms that tried it for a year, average output per employee held steady or rose at twenty-six of them, and employees reported lower stress and fewer sick days. Lindgren concludes that a four-day week can be introduced at most firms without loss of output.\n\nText 2\nLabor economist Dr. Marcus Bell has read Lindgren's study and agrees that its measurements are careful. He points out, however, that the thirty-one firms all volunteered for the trial, and that firms that volunteer to shorten the work week are likely to be ones whose managers already believed it would work and whose work is easy to organize into fewer days. Bell argues that the results may not hold for firms that would not have volunteered.`,
    "Based on the texts, how would Bell (Text 2) most likely respond to Lindgren's conclusion that a four-day week can be introduced at most firms without loss of output?",
    "He would say that the firms in her study may differ from most firms in ways that favor success, so the results may not apply to firms in general.",
    "He would say that her measurements of output are unreliable, since managers who volunteered would have reported higher output than they achieved.",
    "He would say that a four-day week should not be tried at any firm, since the volunteers' success shows only that managers favored the change.",
    "He would say that her conclusion is sound for most firms, since firms that volunteered were typically larger than firms that did not.",
    "Bell grants her measurements but raises the volunteering problem: the firms chose themselves, so they may be unusually well suited to a short week, and the result may not carry over to others. He does not call her data unreliable, he does not say the change should never be tried, and he never mentions firm size.",
  ],
  [
    "cross-text",
    "s",
    `Text 1\nOrnithologist Dr. Carla Reyes argues that warming temperatures have led migratory songbirds to reach the Hollis Marsh earlier each spring. Using volunteers' records from 1960 on, she shows that each species is now first seen at the marsh about nine days earlier, and she concludes that the birds are arriving nine days sooner than they once did.\n\nText 2\nStatistician Dr. Paul Nakamura reviewed the same records and noted that the number of volunteers watching the marsh has grown from a handful to over two hundred. The more observers there are, he explains, the more likely it is that someone will spot the very first bird of a species, which makes first-sighting dates earlier even if the birds' arrival has not changed. When Nakamura used the dates on which half of each species' total sightings had occurred, a measure that does not depend on the number of observers, he found a shift of about three days.`,
    "Based on the texts, how would Nakamura (Text 2) most likely respond to Reyes's conclusion that the birds are arriving nine days sooner than they once did?",
    "He would say that the nine-day figure probably overstates the change, since the growth in the number of observers makes first sightings earlier by itself.",
    "He would say that the birds have not arrived any sooner at all, since a measure that does not depend on observers shows no change in their timing.",
    "He would say that Reyes's figure is correct, since volunteers who watch the marsh closely are more likely to see each species on the very day it arrives.",
    "He would say that the birds now arrive about twelve days sooner than they once did, since the half-of-sightings measure adds three days to the first-sighting shift.",
    "Nakamura's own measure shows a three-day shift, smaller than Reyes's nine days, and he explains that more observers move first-sighting dates earlier on their own. So he would say that the nine-day figure probably overstates the change. He does not say there is no change, he does not endorse the nine-day figure, and he does not add the two numbers together.",
  ],
  [
    "cross-text",
    "s",
    `Text 1\nLiterary scholar Dr. Ingrid Saar reads the poem "Low Tide at Veldt Bay" as an elegy for the poet Anselm Ruhl's brother, Karl, who died at sea. She points to the poem's closing image of an empty boat drifting out with the tide, and she argues that the boat stands for the brother and that the whole poem grieves his loss.\n\nText 2\nLiterary historian Dr. Owen Harlow has examined Ruhl's manuscripts and found that "Low Tide at Veldt Bay" is dated 1912 in the poet's own hand, two years before Karl's death in 1914. Harlow does not deny that the empty boat is a powerful image of loss, and he notes that Ruhl's letters of 1912 are full of anxiety about his brother's dangerous work as a sailor. He suggests that the poem expresses dread of a loss, not grief for one that had happened.`,
    "Based on the texts, how would Harlow (Text 2) most likely respond to Saar's reading of the poem as an elegy for Karl?",
    "He would say that the poem's date makes an elegy for Karl impossible, though it may express fear of losing him that was already present.",
    "He would say that the poem has nothing to do with Karl, since Ruhl's letters of 1912 describe his brother's work and not his own feelings.",
    "He would say that the empty boat is not a powerful image, since it appears in a poem written two years before Karl died.",
    "He would say that Saar is right that the poem mourns Karl, since Ruhl's letters show that he was anxious about his brother in 1912.",
    "Harlow notes that the poem was written two years before Karl died, so it cannot mourn a death that had not happened, but he reads it as dread of that loss, supported by the 1912 letters. He does not say the poem is unrelated to Karl, he calls the boat powerful, and he does not accept Saar's reading.",
  ],
  // ---------- Inferences (second step needed) ----------
  [
    "inference",
    "s",
    `Builders can mix fly ash, a powdery waste from coal plants, into concrete in place of some of the cement. Engineer Dr. Aiyana Cruz tested two mixes: a standard mix and one in which fly ash replaced a third of the cement. After seven days, the standard mix had reached a strength of 30 megapascals and the fly ash mix only 22. After ninety days, however, the fly ash mix had overtaken the standard mix, reaching 52 megapascals to the standard mix's 45, and its materials cost about 12 percent less. Cruz notes that a slab that must carry heavy equipment within a week has no choice but to use the standard mix. For a builder pouring a slab that will carry no load for four months, Cruz's results suggest that the fly ash mix would most likely ___`,
    INFER,
    "be the better choice, since it will be stronger by the time the slab is loaded and it costs less to make.",
    "be the worse choice, since it is weaker than the standard mix at seven days and would therefore fail under load.",
    "be the better choice only for slabs poured in the coldest months, since fly ash concrete gains strength more slowly in cool weather.",
    "perform the same as the standard mix after four months, since both mixes continue to gain strength at the same steady rate.",
    "The slab carries nothing for four months, so the weak seven-day figure does not matter, and by ninety days the fly ash mix is stronger and cheaper. The worse-choice answer applies the seven-day weakness to a slab that is not loaded early. The coldest-months answer brings in weather that the text never mentions. The same-performance answer ignores that the two mixes' strengths differ at ninety days.",
  ],
  [
    "inference",
    "s",
    `Cognitive scientist Dr. Hana Lund compared two ways of studying the same vocabulary list. One group of students studied the whole list in a single long session, while the other group studied the same words in four shorter sessions spread across two weeks. When tested one hour after the last session, the students who studied in a single long session did better, recalling 82 percent of the words to the other group's 74 percent. When tested six weeks later, however, the students who spread out their studying recalled 61 percent of the words, while the students who studied in a single session recalled only 35 percent. Lund concluded that the effect of the way a student studies depends on how long the student must remember the material. A student who must remember the vocabulary for an examination six weeks away would therefore most likely ___`,
    INFER,
    "benefit more from spreading study across several sessions than from a single long session.",
    "benefit more from a single long session, since students who study that way recall the most words when tested within an hour of the last session.",
    "benefit equally from either method, since students in both groups recalled a majority of the words when they were tested at the first test.",
    "benefit from neither method in particular, since recall of the vocabulary fell below two-thirds for both groups when tested six weeks later.",
    "The examination is six weeks away, which matches the late test, where the spread-out group recalled far more, 61 percent against 35. The single-session choice applies the early result to a late test. The equal-benefit choice overlooks the large gap at six weeks, and the neither-method choice treats a fall in recall as proof that the methods are equally useless, though one clearly retains much more.",
  ],
  [
    "inference",
    "a",
    `Astronomers detect planets around other stars by watching for the small dip in a star's light when a planet passes in front of it. The size of the dip depends on how much of the star's disk the planet covers, which is the planet's cross-sectional area divided by the star's, so a planet that is twice as wide as another covers four times as much of the same star. Dr. Mei-Lin Zhao has observed two stars of the same brightness type, one with twice the radius of the other. In each case, a single passing planet dimmed the star's light by exactly one percent, as measured by the same telescope. Because the two dips are the same size, but the two stars' disks are not, Zhao concluded that the planet passing in front of the larger star is most likely ___`,
    INFER,
    "about twice as wide as the planet passing in front of the smaller star, since covering the same fraction of a disk four times as large takes four times the area.",
    "about the same width as the planet passing in front of the smaller star, since both planets dimmed their star's light by the same percentage, which suggests that both planets cover the same area.",
    "about four times as wide as the planet passing in front of the smaller star, since its star's disk is four times as large in area.",
    "about half as wide as the planet passing in front of the smaller star, since a larger star's disk makes any planet's dip appear smaller.",
    "A star twice as wide has a disk with four times the area, so covering the same one percent takes four times the planet's area, which means a planet twice as wide. The same-width choice ignores the stars' sizes, the four-times choice confuses area with width, and the half-as-wide choice reverses the effect of star size on the dip.",
  ],
];

export const V26_B_ENGLISH: ExamQuestion[] = v8Items("b", rows, "v26");
