import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 15 of realism v18: more hard English supply. Written to the round 13 and 14 reviews'
 * standing objection: every wrong choice keeps real facts from the passage and fails on one precise
 * comparison, scope, direction or causal point, rather than inventing an unrelated claim. The
 * operations: base rates, chance in an extreme year, a specific mechanism told from a general one,
 * a shared distinctive error, a benefit that depends on who delivers a program, the direction of a
 * correlation, a summary that keeps a residual and its caveat, and an average that hides a subgroup.
 * Labels are proposals for the difficulty review.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";

const rows: V8Row[] = [
  [
    "inference",
    "a",
    "A screening test for a rare blood condition correctly flags about 90 percent of people who have the condition. It also wrongly flags about 5 percent of people who do not have it. In one town, about 1 resident in 200 has the condition, and the town’s clinic has begun offering the test, which is cheap and takes only a few minutes, to every adult resident at routine checkups, regardless of symptoms. A doctor at the clinic warned colleagues that, given how uncommon the condition is in the town, they should be careful about what they tell residents whose results come back positive. The doctor’s warning suggests that, in this town, a positive result on its own ___",
    INFER,
    "is more likely to come from a resident without the condition than from a resident who has it.",
    "means that the resident probably has the condition, since the test flags 90 percent of all cases.",
    "would be just as likely to be correct in a town where the condition was far more common than it is.",
    "shows that the test misses too many cases of the condition to be worth offering to residents at all.",
    "Per 200 residents, about 0.9 true cases test positive but about 10 of the 199 without it do too, so most positives are false. The 90 percent figure ignores how rare the condition is; a more common condition would make positives more reliable; the test misses few cases.",
  ],
  [
    "inference",
    "s",
    "A state places public schools on a watch list when their average test scores fall into the lowest 5 percent in a given year, and listed schools must submit improvement plans. In the year after being listed, schools on the watch list raised their average scores by more than other schools did. A state analyst pointed out that a school’s average score varies somewhat from year to year for reasons unrelated to teaching, such as which students happen to be tested. She also noted that schools with unusually high scores in one year, which face no requirements at all, tended to score lower the following year. These observations suggest that ___",
    INFER,
    "some of the listed schools’ gains may reflect a return from an unusually poor year rather than the effect of being listed.",
    "the watch list caused the listed schools’ gains, since those schools improved by more than other schools did the next year.",
    "the listed schools’ scores will probably keep rising in later years by about as much as they rose in the first year.",
    "the high-scoring schools’ declines show that schools without improvement plans tend to lose ground from year to year.",
    "A school chosen for an extreme low year will often score higher next time by chance, as high-scoring schools fall back with no requirements. So part of the gain may not come from the list. Continued gains are not shown, and the high schools’ drop reflects chance, not missing plans.",
  ],
  [
    "inference",
    "s",
    "In trials across a farming region, a new fertilizer raised wheat yields by an average of only 2 percent, and an agricultural agency concluded that it offered the region’s farmers little benefit. A soil scientist then examined the trial results field by field. On fields whose soil was low in nitrogen, the fertilizer raised yields by about 15 percent; on fields already rich in nitrogen, it made no measurable difference. Nitrogen-rich fields made up most of the trial, as they make up most of the region’s farmland, though several hundred of the region’s farms work nitrogen-poor soil. These findings suggest that the trials’ small average effect ___",
    INFER,
    "may hide a substantial benefit for the farms in the region that work soil low in nitrogen.",
    "shows that the fertilizer offers little benefit to farmers anywhere in the region, whatever their soil.",
    "means that the region’s nitrogen-rich fields would benefit if farmers applied more of the fertilizer.",
    "suggests that most of the region’s farmland needs more nitrogen than it now receives from farmers.",
    "The average mixes a 15 percent gain on nitrogen-poor fields with no gain on the more common rich fields, so it understates the benefit for the poorer farms. Rich fields showed no effect at all, and most farmland is already rich in nitrogen.",
  ],
  [
    "evidence-text",
    "s",
    "Honeybee colonies near fields treated with a certain pesticide lose many of their foragers, the bees that fly out to collect nectar. Entomologist Rosa Delgado argues that the pesticide, in doses too small to kill, disrupts the bees’ ability to find their way home, so that foragers wander off and never return. Other researchers think the pesticide simply kills foragers outright in the fields, where their bodies are rarely noticed. Delgado’s team has begun fitting foragers from colonies near treated and untreated fields with tiny radio tags so that the bees can be tracked after they leave the hive.",
    "Which finding, if true, would most directly support Delgado’s argument?",
    "Tagged foragers from colonies near treated fields were found alive but scattered far from their hives and their usual routes.",
    "Colonies near treated fields lost a much larger share of their tagged foragers than colonies near untreated fields lost.",
    "In laboratory tests, bees given the pesticide in the doses found on treated fields died at higher rates than other bees did.",
    "Colonies near treated fields regained their numbers of foragers within a season after farmers stopped using the pesticide.",
    "Only living bees found far off course show that foragers lost their way rather than died. Heavier losses near treated fields, and recovery after the pesticide stopped, fit either account; deaths in the laboratory favor the killing account.",
  ],
  [
    "evidence-text",
    "s",
    "A map of a coastal region drawn by the cartographer Willem Brandt in 1670 contains many errors, including misplaced inlets and misspelled place names. Historian Lena Fischer argues that many of these errors came not from Brandt’s own surveying but from his copying of older maps in places he never visited. Brandt’s surviving notebooks record which stretches of the coast he surveyed in person over three summers. Several older maps of the region, made between 1600 and 1650, were sold in the shops of the city where Brandt kept his workshop. The map was widely admired in its day and was reprinted several times.",
    "Which finding, if true, would most directly support Fischer’s argument?",
    "Brandt’s map repeats an older map’s unusual misspellings along coast he never surveyed, but spells names correctly where he did.",
    "Brandt’s map places inlets most inaccurately along stretches of marshy coast that are difficult to survey even in good weather.",
    "Copies of several older maps of the region were available for sale in shops near Brandt’s workshop throughout his career.",
    "Brandt’s surveying instruments were less precise than those used by the mapmakers who surveyed the region a century later.",
    "Shared, distinctive misspellings only where Brandt did not survey tie those errors to copying, while correct names where he surveyed show his own work was sound. Errors on hard terrain or from poor instruments point to surveying; available maps show only that copying was possible.",
  ],
  [
    "evidence-text",
    "s",
    "Swallows spend the winter far to the south and return each spring to nest in the same barns. Volunteers in a northern region have recorded the date each spring on which they first see returning swallows, and the average first-sighting date has moved about nine days earlier since 1980. Ornithologist Kwame Asante attributes the change to warmer springs, which he argues lead the birds to return sooner. A colleague points out that the number of volunteers recording sightings has tripled over the same period, and that when more people are watching, the first birds to arrive are likely to be spotted sooner, even if the birds themselves arrive no earlier.",
    "Which finding, if true, would most directly weaken Asante’s explanation?",
    "At sites where the number of volunteers has stayed about the same since 1980, the first-sighting date has barely changed.",
    "At sites where the number of volunteers has grown the most since 1980, the first-sighting date has moved the most.",
    "Average spring temperatures in the region have risen since 1980, most of all in the weeks before the swallows return.",
    "Swallows that winter closer to the region have shifted their first-sighting dates about as much as those wintering farther away.",
    "Little date change where observer numbers stayed stable supports the observer-effort alternative. A larger shift where volunteers grew most also suggests that alternative, but does not separate effort from local warming as directly. Neither comparison controls all site differences; rising temperatures support Asante.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nIn a study at twenty urban elementary schools, students who received a new small-group reading program for one year gained far more on reading tests than similar students at other schools. The researchers recommend that the state adopt the program in all of its elementary schools.\n\nText 2\nEducation researcher Ana Lindqvist notes that in the urban study, the program was delivered by tutors whom its designers had trained and supervised themselves. In three districts that later adopted the program, regular classroom teachers delivered it after a two-day workshop, and students’ gains there were about half as large as those in the original study.",
    "Based on the texts, how would Lindqvist (Text 2) most likely respond to the recommendation in Text 1?",
    "She would say that statewide gains may be smaller than the study found if regular teachers, not the designers’ tutors, deliver it.",
    "She would say that the program brings no benefit to students when it is delivered by regular classroom teachers rather than by trained tutors.",
    "She would say that the program should be adopted only in urban schools, since the original study took place at twenty urban schools.",
    "She would say that the urban study’s students were probably stronger readers to begin with than the students in the three districts were.",
    "The later districts still saw gains, about half as large, when regular teachers delivered the program, so who delivers it matters. Gains did not vanish, the difference concerns the tutors rather than city schools, and nothing compares students’ starting skills.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nA survey of 5,000 adults found that dog owners walked an average of 22 more minutes a day than people without dogs. The survey’s authors conclude that owning a dog leads people to exercise considerably more than they otherwise would.\n\nText 2\nPublic health researcher Yusuf Adeyemi followed 600 adults for two years before and after they adopted a dog. Before adopting, these adults already walked about 15 minutes a day more than average. Most of them adopted their dogs from animal shelters. After adopting, their daily walking rose by about 7 minutes, an increase that persisted through the second year.",
    "Based on the texts, how would Adeyemi (Text 2) most likely respond to the conclusion in Text 1?",
    "He would say that much of the walking gap reflects which people choose to get dogs, though owning a dog may add some walking.",
    "He would say that owning a dog does not lead people to walk more, since adopters already walked more than average beforehand.",
    "He would say that the walking gap is real but temporary, since new dog owners tend to walk less once the first year has passed.",
    "He would say that the survey overstates owners’ walking, since people with dogs tend to exaggerate how far they walk each day.",
    "Adopters walked 15 more minutes before getting a dog and gained about 7 after, so selection explains much of the 22-minute gap while a smaller effect remains. The gain did not vanish or fade, and no exaggeration is reported.",
  ],
  [
    "central",
    "s",
    "Satellite photographs show that the total area covered by glaciers in a mountain range shrank by about 15 percent between 1990 and 2020. Area alone, however, does not reveal how much ice has been lost, because glaciers can grow thinner without shrinking much in outline. A research team that measured the thickness of three of the range’s glaciers on foot each summer during that period found that they lost roughly 30 percent of their volume. The team cautions that the three glaciers, chosen because they could be reached safely, may not represent the range’s many higher and steeper glaciers.",
    MAIN,
    "Thickness measurements reveal substantial volume loss in three glaciers, but their selection limits what can be inferred about the whole range.",
    "Measurements of thickness show that the range’s glaciers have lost about 30 percent of their ice, twice the loss shown in photographs.",
    "Measurements of thickness show that satellite photographs give an unreliable record of how much area the range’s glaciers cover in total.",
    "Measurements of thickness suggest that the three glaciers measured on foot are melting faster than the range’s higher, steeper glaciers.",
    "Area alone cannot capture thinning. The three measured glaciers lost 30 percent of their volume, but their selection for accessibility limits extrapolation to the range. Stating 30 percent for the whole range drops that caveat; the photographs measure area correctly; no comparison with other glaciers was made.",
  ],
  [
    "central",
    "s",
    "The printing press is often credited with rapidly spreading new ideas through fifteenth-century Europe. Historian Marta Ilić questions that picture. For the first several decades after printing arrived, she shows, most printed books were prayer books, sermons, and ancient texts that had long circulated as handwritten copies, chosen because printers knew such books would sell. New scientific works made up only a small share of printers’ output until well into the following century. Even so, Ilić grants that by making existing texts cheaper and identical from copy to copy, printing laid groundwork that later scholars would use to compare and check one another’s results.",
    MAIN,
    "Ilić argues that early printing mostly reproduced familiar texts rather than spreading new ideas, though its uniform copies later aided scholars.",
    "Ilić argues that printing’s main early effect was to let scholars compare and check one another’s results using identical copies of texts.",
    "Ilić argues that printers avoided new scientific works for decades because they believed that such works would contradict religious texts.",
    "Ilić argues that printing spread new ideas more slowly than handwritten copying had, since printers chose only books they knew would sell well.",
    "Early output was mainly familiar, salable texts, and new science came later; the scholarly benefit is a later effect she concedes. Making that concession the main early effect, inventing printers’ fear of contradiction, or claiming printing was slower than hand copying misstates her view.",
  ],
];

export const V18_SUPPLY2_ENGLISH = v8Items("supply2", rows, "v18");
