import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";
/**
 * Realism v27 English, batch B: Command of Evidence and Cross-Text rows written to the rules Codex set in
 * the v27 pilot (reports/v27-pilot-codex.md). Two explanations each fit part of the data, and only the
 * key's pattern separates them; every wrong choice fits one rival account, both accounts, or neither.
 * Explanations say "supports" or "weakens", never "proves". Labels are proposals for Codex's review.
 * Never reorder these rows: ids come from their positions.
 */
const rows: V8Row[] = [
  // ---------- A wage rise and a tourism boom both fit steady jobs ----------
  [
    "evidence-text",
    "a",
    `When the city of Harlow raised its minimum wage by 15 percent in 2022, many economists expected restaurants, which employ many low-wage workers, to cut jobs. Instead, restaurant employment held steady. Economist Awa Ndiaye argues that restaurants kept their staff by passing the higher wage costs on to diners through higher menu prices. Economist Piotr Kowal offers another explanation: a tourism boom that year raised diners' spending so much that restaurants could absorb the higher costs without raising prices. Both accounts fit the employment figures, so a comparison with Easton, a nearby city that shared the boom but kept its old minimum wage, may help decide between them.`,
    "Which finding, if true, would most strongly support Ndiaye's explanation over Kowal's?",
    "Menu prices rose about 6 percent in Harlow's restaurants, even in neighborhoods tourists rarely visit, but barely changed in Easton's restaurants.",
    "Restaurant employment in Easton grew about as much as it did in Harlow, and in both cities the restaurants near hotels and the train station added the most jobs.",
    "Menu prices rose about 6 percent in the restaurants of both Harlow and Easton, with the largest increases in neighborhoods near hotels.",
    "Grocery stores in Harlow, which also had to pay the higher wage, cut a small number of jobs while the city's restaurants kept their staff.",
    "Both economists explain the steady jobs, so the evidence must separate a wage-driven price rise from boom-driven spending. Easton shared the boom but not the wage increase, so prices rising in Harlow alone, even where tourists seldom go, point to the wage. Similar job growth in both cities fits Kowal's boom, a price rise in both cities suggests that the boom rather than the wage pushed prices up, and grocery job cuts say nothing about how restaurants kept their staff.",
  ],
  // ---------- A higher pass rate, or a smaller group of test takers ----------
  [
    "evidence-text",
    "a",
    `In 2023 the Corwin school district adopted a new reading program, and the share of its eighth graders who passed the state reading exam rose from 60 percent that year to 75 percent the next. The district credited the program. A parent group noted, however, that a rule introduced in 2024 allowed students with a recent low grade in English to postpone the exam until ninth grade, and many did so. About 1,000 eighth graders had taken the exam in 2023. The group argues that the higher pass rate may reflect a change in who took the exam rather than any improvement in how well students read.`,
    "Which finding, if true, would most strongly support the parent group's argument?",
    "About 800 eighth graders took the exam in 2024 and about 600 of them passed, roughly the same number of students who had passed in 2023.",
    "Pass rates also rose from 60 to 75 percent among the district's seventh graders who took the exam early, a group the new rule did not affect.",
    "Students who postponed the exam in 2024 had lower English grades, on average, than the students who went ahead and took the exam that year.",
    "Most eighth-grade teachers in the district said that they preferred the new program to the one it replaced, citing its shorter daily lessons.",
    "If only the mix of test takers changed, the number of students passing should stay about the same while the number tested falls. That is the key's pattern: 600 of 1,000 passed in 2023 and about 600 of 800 in 2024, so the higher rate comes from fewer students testing, not more students passing. A matching rise in a group the rule did not affect supports the district, and the lower grades of students who postponed show that weaker students left the pool without showing that this explains the whole rise.",
  ],
  // ---------- A press or a school: who learned to sign ----------
  [
    "evidence-text",
    "a",
    `Historian Lena Marsh studies the town of Wexley, where the share of brides and grooms able to sign their names in the parish marriage register rose from about 20 percent in the 1480s to about 45 percent by the 1520s. Marsh credits a printing press set up in Wexley in 1490, which sold cheap primers and almanacs at the town market every week. Another historian credits the town's new grammar school, opened in 1495, which taught reading and writing to the sons of local families but admitted no girls. Both changes came early enough to have affected the couples who married in the 1520s.`,
    "Which finding, if true, would most strongly support Marsh's explanation over the other historian's?",
    "The share of brides able to sign the register rose by about as much as the share of grooms able to sign it between the 1480s and the 1520s.",
    "The share of grooms able to sign the register rose most sharply among the couples who married in the decade after the grammar school opened.",
    "The share of couples able to sign rose in Wexley but not in the nearby villages, which had neither a school nor a bookseller of their own.",
    "Most of the books printed in Wexley were religious primers and almanacs, which were sold at low prices at the town's market each week.",
    "The school taught only boys, so if it drove the change, grooms should have gained far more than brides, while books sold at the market could reach women too. A similar rise among brides therefore points to the press. A sharp rise among grooms after the school opened supports the other historian, a rise limited to the town fits either cause because both were in the town, and the kinds of books printed do not show whether anyone learned to write from them.",
  ],
  // ---------- Cover crops, or the farmers who choose them ----------
  [
    "evidence-text",
    "a",
    `Farms in the Ardel Valley that plant cover crops, such as clover, between corn seasons harvest about 8 percent more corn per acre than farms that do not. Agronomist Rafael Duarte argues that the cover crops cause the gain by adding organic matter that helps the soil hold water, and he points to soil samples showing more organic matter on cover-crop farms. Economist Hye-jin Park doubts this. Farmers who adopt cover crops, she notes, tend to be the ones who also test their soil, time their planting carefully, and buy better seed, so their farms might harvest more corn even without the cover crops.`,
    "Which finding, if true, would most directly weaken Duarte's argument?",
    "On farms where cover crops were planted on half of each field, with the half chosen by a coin toss, both halves yielded about the same amount of corn.",
    "Farms that had used cover crops for ten years or more had more organic matter in their soil than farms that had used them for only two or three years.",
    "Farmers who adopted cover crops were more likely than other farmers in the valley to have attended training courses on soil testing and planting.",
    "The yield advantage of cover-crop farms was largest in dry summers, when soil that holds water well matters most to the growth of the corn.",
    "Park's objection is that better managers both plant cover crops and get higher yields. Splitting each field by coin toss holds the farmer, the seed, and the timing constant, so equal yields on the two halves suggest that the crops themselves add little. More organic matter after longer use and a larger gain in dry summers both support Duarte's mechanism, and the training finding shows that adopters differ from other farmers without showing that those differences, rather than the crops, explain the gain.",
  ],
  // ---------- Higher songs: adjusted in the moment or inherited ----------
  [
    "evidence-text",
    "a",
    `Great tits living in cities sing at higher pitches than great tits in nearby forests. Biologist Clara Ferreira argues that each city bird raises its pitch from moment to moment to be heard over traffic, whose low rumble drowns out low notes. Biologist Kenji Ito argues instead that city populations have changed over many generations: birds whose songs happened to be higher were heard by more mates and left more young, so city birds now inherit higher songs. Both accounts predict that a city bird recorded on a busy street will sing higher than a forest bird, so recordings made under other conditions are needed to tell them apart.`,
    "Which finding, if true, would most strongly support Ferreira's account over Ito's?",
    "City birds recorded at dawn on Sundays, when traffic is light, sang at about the same pitch as forest birds, then sang higher as traffic built up.",
    "Young city birds raised in quiet aviaries, away from all traffic, sang at higher pitches as adults than young forest birds raised the same way did.",
    "City birds sang at higher pitches than forest birds in every one of the ten cities studied, whatever the size, climate, or layout of the city.",
    "Forest birds moved to a noisy city aviary sang no higher during their first month there than they had sung before, in the quiet of the forest.",
    "A bird adjusting in the moment should sing low when the street is quiet and higher as the noise returns, which the dawn recordings show; an inherited difference would persist without traffic. Aviary-raised city birds singing higher and forest birds that did not adjust both point to inheritance, as Ito proposes, and a pitch gap found in every city is what both accounts predict, so it cannot separate them.",
  ],
  // ---------- No fines and longer hours, introduced together ----------
  [
    "evidence-text",
    "a",
    `In 2022 the Dunmore public library stopped charging late fines and, in the same month, began staying open until 9 p.m. on weekdays instead of closing at 6 p.m. Over the next year, the number of books borrowed rose by about 20 percent. Librarian Mei Sato argues that dropping the fines caused most of the rise by bringing back cardholders whose accounts had been blocked for unpaid fines. The library's board credits the longer hours, noting that many residents work until 6 p.m. and could not visit before. The library's records show when each book was borrowed and by whom, so both claims can be checked.`,
    "Which finding from the library's records, if true, would most strongly support Sato's argument over the board's?",
    "Most of the added loans went to cardholders whose accounts had been blocked for unpaid fines, and most of those loans were made before 6 p.m.",
    "About a third of all loans in the year after the change were made between 6 p.m. and 9 p.m., hours when the library had previously been closed.",
    "Loans of children's books rose more than loans of any other kind of book, and most of those loans were made on weekday afternoons after school.",
    "Most of the added loans went to cardholders whose accounts had been blocked for unpaid fines, and most of those loans were made after 6 p.m.",
    "Each change predicts a different source of new loans: dropping fines brings back blocked cardholders, while longer hours bring visits after 6 p.m. Blocked cardholders borrowing during the old hours fits the fines alone. If those returning cardholders borrowed mainly in the evening, both changes may have mattered; a third of loans in the new hours supports the board; and a rise in children's books on weekday afternoons does not say which change caused it.",
  ],
  // ---------- Bigger toe pads, or bigger lizards ----------
  [
    "evidence-text",
    "a",
    `Two weeks after a hurricane struck the island of Cay Verde, biologist Tomas Reyes measured the anole lizards that had survived and compared them with measurements he had taken of the island's anoles a month before the storm. The survivors had larger toe pads, the sticky pads that let the lizards cling to branches. Reyes argues that the storm selected for clinging ability: lizards with larger pads held on while others were blown away. A colleague suggests a simpler explanation: the storm may have favored larger lizards, which have larger toe pads simply because the pads grow with the rest of the body.`,
    "Which finding, if true, would most strongly support Reyes's argument over his colleague's?",
    "Survivors had larger toe pads than lizards measured before the storm even when only lizards of the same body length were compared.",
    "Survivors were longer and heavier on average than the lizards that Reyes had measured on the whole island a month before the storm.",
    "Anoles on a nearby island that the hurricane missed had toe pads of about the same size as anoles there had a year earlier.",
    "Young anoles born to the survivors the next spring had larger toe pads than young anoles born on the island before the storm.",
    "The colleague's account says the survivors' pads are larger only because their bodies are. Comparing lizards of equal length removes body size, so a remaining pad difference points to selection on clinging, as Reyes argues. Longer, heavier survivors support the colleague, an unchanged island that the storm missed shows only that the storm mattered, and larger pads in the next generation could come from inherited body size as well as from inherited pad size.",
  ],
  // ---------- Cross-Text: a critique of a trial that its author already qualified ----------
  [
    "cross-text",
    "a",
    `Text 1\nEconomist Kwame Adeyemi studied a travel company that let employees volunteer to work from home and then chose by lottery which volunteers would do so for nine months. Because the lottery, not the workers, decided who stayed home, the two groups of volunteers started out alike, and those at home handled about 10 percent more calls per hour. Adeyemi concludes that working from home raises output for employees who want to work there, though not necessarily for anyone else.\n\nText 2\nSociologist Ilona Varga agrees that a lottery among volunteers rules out the worry that eager or able workers chose themselves. But she notes that in a trial, workers know the arrangement is temporary and may work harder to keep a privilege, a burst of effort that often fades once the arrangement becomes routine.`,
    "Based on the texts, how would Varga (Text 2) most likely respond to Adeyemi's conclusion?",
    "She would accept that his lottery made the two groups comparable but argue that the gain may partly reflect effort to keep a temporary privilege.",
    "She would argue that his finding cannot be applied to employees who never volunteered, since they might work less well at home than volunteers do.",
    "She would argue that his lottery cannot show whether the volunteers chosen to work from home were already more able than the other volunteers.",
    "She would accept his conclusion as stated, since he limits it to the employees who chose to work from home and were then picked by the lottery.",
    "Varga grants the part of Adeyemi's design that handles self-selection, so her objection targets something else: in a temporary trial, effort to keep the privilege can inflate the gain. Saying that his result does not extend to employees who never volunteered repeats a limit he already states, doubting the lottery contradicts what she grants, and simple agreement ignores her point that the trial's own conditions may have raised output.",
  ],
];

export const V27_B_ENGLISH: ExamQuestion[] = v8Items("b", rows, "v27");
