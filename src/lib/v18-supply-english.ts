import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 14 of realism v18: more hard supply, built on the operations the round 13 review kept
 * advanced. A state reachable from two causes (fossil feathers); two samples biased in opposite
 * directions (Dunmore letters); a specific effect told from a general one (the arrow task); the
 * comparison group that holds selection fixed (nurse calls); a second text that reinterprets the
 * first text's evidence (novels); and a qualified summary that keeps a remaining association and
 * its limit (the reef exemplar). Round 14 review retains five of these ten candidates as advanced.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";

const rows: V8Row[] = [
  [
    "inference",
    "s",
    "Researchers often use the width of tree rings to identify past droughts, since trees grow less, and so form narrower rings, in dry years. In a forest where oaks and pines grow side by side, rings from years recorded as dry in weather records are narrower than usual in both species, and by similar amounts. A species of moth that eats oak leaves but not pine needles also occasionally strips the oaks bare, and oaks form narrow rings in the years when that happens, because a tree without leaves cannot make the sugars it needs to grow. Outbreaks of the moth can last several years before the population collapses. In the oaks of this forest, the rings from one decade in the 1700s are unusually narrow, while the pines’ rings from that same decade are of normal width. These findings suggest that ___",
    INFER,
    "the narrow oak rings from that decade more likely reflect the moths’ feeding than a shortage of rain.",
    "that decade was probably wetter than usual in the forest, since the pines’ rings from it are of normal width.",
    "oak rings cannot be used to identify past droughts, since the moths can also make the oaks’ rings narrow.",
    "the moths were probably most common in the forest during decades when the weather was unusually dry.",
    "Drought narrows both species’ rings about equally; the moths narrow only the oaks’. Narrow oak rings beside normal pine rings fit the moths. Normal pine rings show the decade was not dry, not that it was wet, and oak rings stay usable when checked against pines.",
  ],
  [
    "inference",
    "s",
    "To estimate how many of a city’s residents caught a particular flu-like illness during one winter, health officials consulted two sources covering the same months. Hospital records showed that about 2 percent of residents were treated for the illness, but most people with mild cases never go to a hospital. An online survey found that about 15 percent of residents reported having had the illness’s symptoms that winter, but those symptoms closely resemble the symptoms of the common cold, which many residents also had, and few of the survey’s respondents had been tested for the illness. The survey reached a representative sample of residents, and nearly everyone with the illness recognized and reported its symptoms. The officials concluded that ___",
    INFER,
    "the share of residents who caught the illness was probably greater than 2 percent but less than 15 percent.",
    "the share of residents who caught the illness was probably close to 8 percent, about halfway between the figures.",
    "the survey gives a more accurate estimate than the hospital records do, since the records leave out mild cases.",
    "the illness probably became more common over the winter, since the survey found far more cases than hospitals did.",
    "Hospital counts miss mild cases, so the true share is likely above 2 percent; the representative survey misses few true cases but also counts colds, so it likely overestimates the share. Nothing places it at the midpoint, the survey has its own bias, and both sources cover the same months.",
  ],
  [
    "inference",
    "a",
    "In the year after an elementary school began teaching its first graders with a new phonics program, which teaches children to connect letters with the sounds they stand for, the first graders’ average score on the district’s reading test rose by 12 points. The principal credited the program, noting that teachers had received two weeks of training in it before the school year began and had followed its daily lessons closely. That same year, however, the first graders’ average score on the district’s math test, which is read aloud to students so that it does not depend on their reading, also rose by about 12 points. Second graders, who did not use the program, saw their reading scores change very little. These findings suggest that ___",
    INFER,
    "the rise in first graders’ reading scores may owe more to some change affecting first grade generally than to the program.",
    "the phonics program improved the first graders’ math scores as well as their reading scores during its first year of use.",
    "the phonics program would also have raised the second graders’ reading scores if the school had used it with them that year.",
    "the district’s reading test measures first graders’ math skills about as well as it measures their reading skills.",
    "A gain from phonics should show in reading, not in a math test read aloud; an equal math gain points to something affecting the whole grade. The program’s effect on math, or on second graders, is not shown.",
  ],
  [
    "inference",
    "s",
    "Many of the women’s dresses from the early 1800s that survive in a region’s museums are made of silk, and an early study concluded that silk dresses were common among the region’s farm families. Later historians noted that families tended to save silk dresses, which were often worn only on special occasions, and pass them down, while cotton dresses worn every day were usually worn out and then cut into pieces for quilts. Hundreds of quilts made by the region’s farm families during that period also survive, and most of their fabric is cotton printed in patterns that were popular for dresses. These points suggest that ___",
    INFER,
    "the surviving quilts may say more about the fabrics of the region’s everyday dresses than the surviving dresses do.",
    "the surviving dresses may understate how often the region’s farm families wore silk on ordinary working days.",
    "most farm families in the region owned no silk clothing at all, since their quilts contain so little silk fabric.",
    "quilts in the region were usually made from new cotton cloth bought for that purpose rather than from old dresses.",
    "Silk dresses survive because they were saved; everyday cotton dresses were cut up, and quilts preserve that cotton, so quilts better reflect daily wear. Saved silk overstates silk rather than understating it, and little silk in quilts does not prove families owned none.",
  ],
  [
    "central",
    "a",
    "A study of 300 hospitals, drawing on several years of records, found that patients in hospitals with more nurses per patient were less likely to die during their stay than patients in hospitals with fewer nurses per patient. Because hospitals with more nurses also tended to be larger and to treat less seriously ill patients, the researchers repeated the comparison after accounting for each hospital’s size and the severity of its patients’ illnesses. The difference in death rates shrank by about half but did not disappear. The researchers caution that hospitals able to hire more nurses may also differ in ways that they could not measure, such as the quality of their equipment or the experience of their doctors.",
    MAIN,
    "Adjusting for size and severity halved but did not erase the link between more nurses and fewer deaths, which may reflect other differences.",
    "Adjusting for size and illness severity showed that nurse staffing explains about half of the hospitals’ differences in their death rates.",
    "Adjusting for size and illness severity showed that the link between staffing and death rates was mostly due to those two factors.",
    "Hospitals hoping to reduce deaths should hire more nurses, since in the study more nurses per patient meant fewer deaths among patients.",
    "The adjusted difference is about half the original and still present, but unmeasured differences may explain it. A remaining association is not a measured causal share, was not mostly explained by the two factors, and does not show that hiring would help.",
  ],
  [
    "central",
    "s",
    "By 1900, a piano stood in the parlor of a great many working- and middle-class homes in Britain and the United States, where a generation earlier few such families had owned one. Historians have often explained this spread of pianos into ordinary homes as a result of rising incomes. Music historian Clara Voss disagrees. Between 1870 and 1900, she shows, the price of a new upright piano fell by more than half, far faster than wages rose, and makers began selling pianos in small monthly payments spread over several years. Voss grants that families’ wish to appear respectable influenced which pianos they chose, since many paid extra for elaborately carved cases, but she argues that it was cheaper pianos and new ways of paying for them that put pianos within reach in the first place.",
    MAIN,
    "Voss argues that lower prices and monthly payments, not rising incomes, mainly made pianos affordable, though status shaped families’ choices.",
    "Voss argues that families’ wish to appear respectable, rather than rising incomes, mainly explains why pianos spread into ordinary homes.",
    "Voss argues that pianos spread into ordinary homes only once incomes rose enough to make small monthly payments affordable for families.",
    "Voss argues that makers cut prices and offered monthly payments mainly in order to sell more of their costly, elaborately carved pianos.",
    "Falling prices and installment plans, not incomes, put pianos within reach; the wish for respectability is conceded only for which pianos families chose. Promoting that concession, crediting incomes, or inventing the makers’ motive each misstates the argument.",
  ],
  [
    "evidence-text",
    "a",
    "A coding school that admits only about a tenth of its applicants, based on a difficult entrance exam, reports that its graduates earn far more in the three years after finishing than the average worker of the same age does. The school cites this as evidence that its training raises students’ earnings. An economist has pointed out that people who pass the school’s exam may differ from other workers in ways that would raise their earnings whether or not they attended. Each year, a number of applicants who pass the exam decline their places for personal reasons, such as family obligations.",
    "Which finding, if true, would most directly weaken the school’s claim?",
    "Applicants who passed the exam but declined their places went on to earn about as much as the school’s graduates did.",
    "Applicants who failed the school’s exam went on to earn considerably less over the same period than the school’s graduates did.",
    "Graduates who found jobs as programmers earned more than graduates who took jobs in other fields after finishing the school.",
    "The school’s graduates earned more than workers of the same age who held the same type of college degree as the graduates.",
    "Passing the exam selects people who may earn more anyway; those who passed but did not attend share that selection without the training, so equal earnings point to selection. Failing applicants differ in both ways, and degree or job comparisons leave the selection in place.",
  ],
  [
    "evidence-text",
    "a",
    "In the last decade of her life, the poet Edith Marlowe’s poems came to use noticeably more one-syllable words than her earlier poems had. Scholar Tomás Reyna attributes the change to her failing eyesight, which forced her to compose by dictating her poems to a secretary rather than writing them herself; words spoken aloud, he argues, tend toward the short and plain. Other scholars suggest that Marlowe’s style simply grew plainer as she aged. During those years Marlowe continued to write some of her letters by hand, slowly and with great effort, while dictating others to the same secretary.",
    "Which finding, if true, would most directly support Reyna’s explanation?",
    "Marlowe’s dictated letters from those years use more one-syllable words than the letters she wrote by hand in the same years.",
    "Marlowe’s poems from her last decade use one-syllable words far more often than the poems that she wrote in her twenties do.",
    "Marlowe’s letters from her last decade, whether dictated or handwritten, use more one-syllable words than her earlier letters.",
    "Other poets who began dictating their work late in life did not use more one-syllable words after they began dictating.",
    "If dictation shortens words, dictated letters should differ from handwritten ones written at the same age; that contrast holds age constant. A rise in every letter fits aging, the poem comparison restates the change, and other poets’ unchanged style weakens Reyna.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nAt the site of an ancient village far inland, archaeologists found hundreds of shells of a sea snail that lives only along the coast, some two hundred kilometers away. The archaeologists argue that the shells show that the villagers traded regularly with coastal peoples.\n\nText 2\nGeologist Hana Ito notes that rock beds just a few kilometers from the village contain abundant fossils of the same snail, left by a sea that covered the region millions of years ago. When she examined the shells from the village under a microscope, she found that minerals had replaced much of their original material, as happens during fossilization.",
    "Based on the texts, how would Ito (Text 2) most likely respond to the archaeologists’ argument in Text 1?",
    "She would say that the villagers may have collected the shells from nearby rock beds rather than by trading with coastal peoples.",
    "She would say that the shells’ mineral content shows that they were already very old when traders carried them inland from the coast.",
    "She would say that the villagers probably traded with a people who lived near the rock beds containing the fossil snail shells.",
    "She would say that the sea snail must once have lived near the village, since its fossils are found in the nearby rock beds.",
    "Mineralized shells match the fossil beds nearby, so the shells need not have come from the coast at all. Old shells traded from the coast, or trade with a nearby people, go beyond Text 2, and the snail’s ancient presence does not answer the trade claim.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nIn the year after a city began taxing sugary drinks, sales of those drinks at stores within the city fell by about 30 percent. The tax added about one cent per ounce to the price of each drink, and the city council had debated it for several years before passing it. A team of economists concluded that the tax led the city’s residents to drink about 30 percent fewer sugary drinks.\n\nText 2\nResearcher Ama Boateng found that, during the same year, sales of sugary drinks at stores just outside the city limits rose sharply, especially at stores along the roads leading into the city. In a survey of city residents’ diets taken before and after the tax, the amount of sugary drinks that residents reported consuming fell by about 10 percent.",
    "Based on the texts, how would Boateng (Text 2) most likely respond to the economists’ conclusion in Text 1?",
    "She would say that the drop in sales within the city probably overstates how much residents cut back on sugary drinks.",
    "She would say that the tax did not lead residents to drink fewer sugary drinks, since sales outside the city rose sharply.",
    "She would say that the tax led residents to drink about 10 percent fewer sugary drinks, as the diet survey precisely shows.",
    "She would say that the tax led people living outside the city to drink more sugary drinks than they had before the tax.",
    "Rising sales just outside the city suggest residents bought elsewhere, and the survey shows a smaller drop, so city sales overstate the change. The survey does not show no change, is not exact, and the outside sales need not reflect outsiders’ drinking.",
  ],
];

/**
 * Literary structure candidates reviewed as standard: every choice follows the passage's
 * order, and they differ in how the ending stands to the beginning (revises, rejects, confirms,
 * or turns aside), which is where the round 13 review found the earlier supply too easy.
 */
const literary: V8Row[] = [
  [
    "structure",
    "s",
    "As a girl, Nadia believed that her grandfather’s garden was the most orderly place in the world: the tomatoes staked in perfect rows, the paths raked smooth each morning, not a weed in sight. Only years later, sorting through his papers, did she find the notebooks in which he had recorded every failure—the blight of 1961, the seedlings lost to a late frost, the beans that never came up at all—each entry followed by a careful note on what he would try the next season. The garden, she understood then, had never been orderly. It had been tended.",
    "Which choice best describes the overall structure of the text?",
    "It presents a childhood impression, then revises it by recasting the order she saw as the product of effort against repeated failure.",
    "It presents a childhood impression, then rejects it by revealing that the garden had in fact been poorly kept and often left neglected.",
    "It presents a childhood impression, then confirms it by describing the careful records that the grandfather kept of his garden’s rows.",
    "It describes a garden in close detail, then turns to the grandfather’s life outside the garden as it is recorded in his old papers.",
    "The girl’s sense of perfect order is recast, not rejected: the notebooks show failures met with steady effort, so the order was work. The garden was not neglected, the notes record failures rather than confirming order, and they concern the garden itself.",
  ],
  [
    "structure",
    "s",
    "The town’s guidebook calls the old ferry crossing “a relic of slower times,” and for most of the year that description fits: the flat-bottomed boat sits tied to its post, and the ferryman, Abel, spends his afternoons mending nets on the landing. But each spring, when the river floods and the bridge downstream is closed, the ferry becomes the only way across for anyone without a day to spare. Then Abel works from dawn until long after dark, and the line of cars waiting at the landing stretches up the hill past the church.",
    "Which choice best describes the overall structure of the text?",
    "It presents a common view of the ferry, then describes a recurring situation in which that view no longer holds.",
    "It presents a common view of the ferry, then argues that the view is mistaken because the ferry is busy all year.",
    "It describes the ferry’s long history, then explains why the town closes the bridge downstream every spring.",
    "It presents a common view of the ferry, then shows that the ferryman himself shares that view of his work.",
    "The guidebook’s description is granted for most of the year, then the spring floods make the ferry essential. The view is limited, not refuted for the whole year; the bridge closing is not explained; Abel’s view is never given.",
  ],
  [
    "structure",
    "s",
    "For his first week at the observatory, Sam logged every number the old telescope produced and trusted none of them. The readings drifted each night by a fraction of a degree, and he spent his afternoons recalibrating the mount, checking the gears, and comparing his figures against the star charts. On the eighth night the drift appeared again, exactly as before, and this time he did not touch the instrument. He wrote the error down beside each reading, as the observers who had used the telescope for fifty years had done before him, and went back to watching the sky.",
    "Which choice best describes the overall structure of the text?",
    "It traces a character’s efforts to remove a flaw, then shows him choosing instead to record it as earlier users had.",
    "It traces a character’s efforts to remove a flaw, then shows him finally succeeding by comparing his readings with charts.",
    "It traces a character’s growing distrust of an instrument, then shows him giving it up for other ways of observing.",
    "It describes an instrument’s long history, then explains how earlier observers had repaired its flaw over fifty years.",
    "Sam tries for a week to correct the drift; when it returns unchanged, he stops and notes it beside each reading, as earlier observers did. He does not fix it, does not abandon the telescope, and the earlier observers recorded the flaw rather than repairing it.",
  ],
  [
    "structure",
    "s",
    "Marta had always described her younger brother as the reckless one. He had climbed the town’s water tower at twelve, quit two jobs before he turned twenty, and driven across the country with forty dollars and a borrowed car. So when their mother fell ill, Marta assumed that she would have to manage everything herself. Instead it was her brother who moved home within a week, learned the name and dose of every medication, and sat up through the long nights, while Marta, at her desk two states away, made the calls she had always been good at making. Reckless, she began to think, might not have been the word.",
    "Which choice best describes the overall structure of the text?",
    "It establishes a character’s long-held view of her brother, then presents events that lead her to begin doubting that view.",
    "It establishes a character’s long-held view of her brother, then presents events showing that the view was correct all along.",
    "It contrasts two siblings’ ways of living, then explains why the character resents her brother for having moved back home.",
    "It establishes a character’s long-held view of her brother, then shows her concluding that she herself had been the reckless one.",
    "Marta’s settled view is followed by her brother’s steady care, and she only begins to question the label. The events do not confirm it, no resentment is shown, and she does not call herself reckless.",
  ],
  [
    "structure",
    "s",
    "The almanac on the kitchen shelf had predicted, as it did every year, a long and bitter winter, and the Kowalskis had prepared accordingly: extra wood stacked against the barn, the cellar filled with jars of beans and peaches, the windows sealed with strips of felt. December came in mild. So did January. By February, with the woodpile barely touched and the felt curling at the edges, Mr. Kowalski took the almanac down from its shelf, studied its cover for a long moment, and put it back exactly where it had been, ready for the following year.",
    "Which choice best describes the overall structure of the text?",
    "It describes careful preparations based on a prediction, then shows the prediction failing without ending the family’s reliance on it.",
    "It describes careful preparations based on a prediction, then shows the family deciding to stop relying on such predictions from now on.",
    "It describes a family’s preparations for winter, then explains how a mild winter left the family short of both food and firewood by spring.",
    "It describes careful preparations based on a prediction, then shows the prediction proving correct late in the winter after all.",
    "The family prepares for the predicted hard winter, the winter stays mild, and Mr. Kowalski returns the almanac to its place for next year. He does not give it up, nothing runs short, and the prediction never comes true.",
  ],
];

export const V18_SUPPLY_ENGLISH = v8Items("supply", rows, "v18");
export const V18_LITERARY_SUPPLY_ADVANCED = v8Items("literary-supply-hard", literary, "v18");
