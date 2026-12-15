import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v25 English, long reading rows (batch 2). Same purpose and rules as batch 1: original
 * passages of 100-160 words, every wrong choice a named misreading of a real detail, explanations that
 * name choices by content. Labels are proposals for Codex's review.
 */
const WORDS = "Which choice completes the text with the most logical and precise word or phrase?";
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";
const OVERALL = "Which choice best describes the overall structure of the text?";
const NOTES = "While researching a topic, a student has taken the following notes:\n";
const GOAL =
  " Which choice most effectively uses relevant information from the notes to accomplish this goal?";

const rows: V8Row[] = [
  // ---------- Inferences ----------
  [
    "inference",
    "a",
    `Mangrove seedlings planted along the Tavoy estuary were divided into two groups in 2021. Ecologist Lucia Pardo's team watered one group with river water and the other with water whose salt content matched the estuary at high tide. After two years, the seedlings in salty water were 30 percent shorter, yet their leaves held less sodium than the leaves of the river-water group. Pardo suspected that the plants were not simply absorbing salt more slowly but were sending it back out through their roots, and a chemical analysis supported her: the soil around the salty-water seedlings contained far more sodium than the soil around the river-water group. Because the seedlings that stayed shorter were also the ones that kept their leaves low in sodium, Pardo concluded that these mangroves pay for their tolerance of salt in growth, most likely because ___`,
    INFER,
    "the energy spent expelling sodium through the roots is energy the seedlings cannot spend on building new tissue.",
    "the sodium in the soil around the seedlings blocks the roots from taking in any water, so the plants cannot grow.",
    "the river water the other group received lacked the nutrients that the seedlings in salty water drew from the estuary.",
    "the leaves of the shorter seedlings absorbed so little sodium that they could not carry out photosynthesis.",
    "The text links three facts: shorter seedlings, low leaf sodium, and high soil sodium around the roots. Together they suggest that expelling salt is an active process that costs the plant resources otherwise used for growth. The water-blocking choice contradicts the seedlings' survival, the nutrient choice gives a cause the experiment never tests, and the photosynthesis choice treats low sodium as harmful, when the text presents it as the benefit of tolerance.",
  ],
  [
    "inference",
    "s",
    `When the Wexford Public Library added Sunday hours in 2022, council members predicted that the change would mostly serve retirees, who already had free weekday afternoons. Researchers Dalia Foster and Min-jun Cho surveyed visitors on twelve Sundays and reached a different picture: most Sunday visitors were under thirty, and nearly half were holding a library card for the first time. The library's staff, who had expected a quiet first month, instead reported crowded reading rooms on most Sundays. Foster and Cho also compared the library's weekday visit counts for the six months before and after Sunday opening and found no meaningful change in either direction. If Sunday visitors had simply moved over from weekday afternoons, weekday counts would have dropped when Sunday opened; since the weekday counts held steady while Sunday visitors, many of them new, kept arriving, the researchers concluded that adding Sunday hours most likely ___`,
    INFER,
    "increased the library's total use by drawing in people who had not been using it on any other day.",
    "reduced the library's total use by pulling retirees away from the weekday afternoons they had always preferred.",
    "left the library's total use unchanged by moving the same visitors from weekdays to the weekend.",
    "increased the number of cardholders but did little to change how often any visitor came to the library.",
    "Weekday counts did not fall, so Sunday visitors were not drawn from weekday visits, and many of them were new cardholders, so they were additional users. The retiree choice repeats the council's prediction that the survey contradicts; the same-visitors choice is exactly what steady weekday counts rule out; and the cardholder choice misses that Sunday visits themselves are added use.",
  ],
  [
    "inference",
    "s",
    `Mirela Costa's 1931 poem "The Salt Road" has appeared in English in two translations. The 1950 version ends with the line "and we walked home," while the 1994 version ends "and we walked on," two endings that point readers toward very different moods, one of arrival and one of unresolved travel. Literary scholar Dev Anand, who spent two years in the regional archive working from Costa's notebooks, found that she wrote in a regional dialect whose verb for the walkers' final action carries two meanings at once: to go home and to carry on. Anand argues that earlier critics, who blamed one translator or the other for the difference, had misunderstood the problem, which lies in the language and not in the translators' skill. Because English has no single verb that holds both senses, Anand suggests, the gap between the two endings most likely reflects ___`,
    INFER,
    "each translator's decision about which of two meanings in the original verb to keep.",
    "the 1994 translator's correction of an error that the 1950 translator made in reading Costa's regional dialect.",
    "Costa's own revisions of the poem between 1931 and 1994, which changed the ending in later editions of the original text.",
    "a disagreement between the two translators about whether the poem should be read as a poem of arrival or of travel, and which mood Costa meant.",
    "Anand's point is that the original verb means both things and English cannot say both, so each translator had to choose one sense and neither made an error. The error choice is what Anand says earlier critics wrongly assumed; the revision choice invents later changes to a 1931 poem the text never mentions; and the disagreement choice makes the difference a matter of the translators' views rather than of the language.",
  ],
  // ---------- Central ideas ----------
  [
    "central",
    "s",
    `When railways reached the Saltmarsh district in the 1850s, historians once assumed that its canal quickly lost its purpose. Tomas Reyes, who read the canal company's toll ledgers from 1840 to 1900, found that the assumption does not fit the records. Total tonnage did fall after the railway opened, but the ledgers show that the canal's cargo changed rather than vanished: coal, which the railway carried faster and at lower cost, dropped from half of all tonnage to a tenth, while bricks and building stone, heavy goods of low value per ton that the railway charged high rates to carry, rose to more than half. The canal company lowered its tolls on these goods and kept running until 1900. Reyes concludes that the canal survived by moving to the heavy, cheap cargo the railway was poorly suited to carry.`,
    MAIN,
    "The Saltmarsh canal remained in use after the railway arrived because it shifted to cargo that the railway carried poorly.",
    "The Saltmarsh canal lost nearly all of its traffic to the railway within a decade, and the company closed it soon after.",
    "The railway charged lower rates than the canal for every kind of cargo, which is why coal moved off the canal first.",
    "Historians who studied the canal's toll ledgers concluded that bricks and building stone were the most valuable goods shipped in the district.",
    "Reyes's ledgers show falling coal, rising bricks and stone, lowered tolls, and operation until 1900, all supporting a story of adaptation. The choice about nearly all traffic leaving contradicts the canal's operation until 1900; the choice about every kind of cargo fails because the railway's rates on heavy goods were high; and the choice about value reverses the text, which calls bricks and stone low in value per ton.",
  ],
  [
    "central",
    "s",
    `Cuttlefish match the look of the seabed so closely that predators often fail to see them, and because their eyes contain only one type of light receptor, most biologists believe they cannot distinguish colors. How, then, do they match backgrounds so well? Biologist Hana Okafor placed cuttlefish on checkerboards made of red and blue squares that had been adjusted to reflect the same amount of light, so that an animal blind to color would see only a uniform gray surface. If the animals responded to hue, they would have shown little pattern on such a board. Instead, they produced a mottled skin pattern whose blotches were close in size to the checkerboard's squares, and the blotches grew or shrank when Okafor changed the square size. Okafor concludes that cuttlefish camouflage depends less on the colors of the background than on the size and contrast of its patterns, which the animals can detect without seeing hue.`,
    MAIN,
    "Cuttlefish appear to camouflage themselves by matching the pattern of their surroundings, not their colors.",
    "Cuttlefish can see far more colors than biologists have believed, as the checkerboard experiment has now shown.",
    "Cuttlefish produce blotchy skin patterns only when they are placed on a surface made of red and blue squares.",
    "Cuttlefish camouflage works poorly on uniform gray surfaces, which is why predators can easily see them there.",
    "The experiment removed brightness differences between the squares and still found the animals' skin patterns tracked square size, which fits a view that pattern, not hue, drives camouflage. The color-vision choice contradicts the single receptor type the text reports; the red-and-blue choice mistakes the test surface for the only trigger; and the gray-surface choice misreads the board, which only looked uniformly gray to an animal blind to color.",
  ],
  // ---------- Text structure ----------
  [
    "structure",
    "s",
    `For decades, archaeologists dated the rise of copper smelting in the Merrow Valley to about 2800 B.C.E., because the oldest furnaces found anywhere in the valley, at the site of Cahir, produced copper dated to that period. In 2021, however, Esra Dogan's team excavated a hearth at the nearby site of Ballin that contained slag, the glassy waste of smelting, in a layer dated to about 3300 B.C.E. Dogan does not claim that Ballin was a production center; the hearth is small, and no ore or tools were found near it. She suggests instead that it records early experiments, in which smelters worked a few kilograms at a time and left little trace. If she is right, the Cahir furnaces mark not the start of smelting in the valley but the moment when it became an organized industry.`,
    OVERALL,
    "It presents an accepted dating, describes a find that complicates it, notes the find's limits, and offers an interpretation that reconciles the two.",
    "It presents an accepted dating, describes a find that disproves it, and explains why the original excavators of the earlier site were mistaken.",
    "It describes two excavations, argues that the earlier site was a production center, and concludes that the later site was only a center of early experiment.",
    "It presents an accepted dating, describes a find that confirms it, and then proposes further new excavations to test the confirmation.",
    "The text states the long-held date from Cahir, reports Dogan's older slag at Ballin, admits the hearth is small and without ore or tools, and then proposes that Cahir marks an industry rather than a beginning. It never says the original dating was disproved or that the excavators erred; it does not argue that Ballin was a production center, since Dogan says the opposite; and the new find does not confirm the old date.",
  ],
  [
    "structure",
    "s",
    `Every morning before the cannery whistle, Odile climbed the iron stairs to the roof and counted the boats coming in past the breakwater. It was a habit she had never explained to anyone, least of all to her mother, who thought the climb a waste of an hour's sleep. On the morning the count came up one short, Odile stood a long while without moving, then went down and said nothing, even when the foreman asked why she was late. That night she took out the ledger in which her father had once recorded every boat by name and found his handwriting at the bottom of the last page: the name of the boat she had not seen, and beside it a line of numbers she did not understand. She copied the numbers onto her hand before she slept, as if they might be gone by morning.`,
    OVERALL,
    "It establishes a character's private routine, shows a disruption of it, and ends with a gesture suggesting the disruption matters to her.",
    "It describes a character's relationship with her mother, shows a bitter argument over the routine, and ends with a full reconciliation between them.",
    "It establishes a character's private routine, explains the long history of the cannery, and ends by revealing the meaning of her father's numbers.",
    "It introduces a mystery about a missing boat, shows a character solving it with her father's ledger, and ends with her calm return to her routine.",
    "The passage opens with Odile's morning count, breaks it with the missing boat, and ends with her copying numbers from her father's ledger onto her hand, a sign the loss has taken hold. Her mother appears only briefly and there is no argument; the numbers are described as not understood, so nothing is revealed; and the missing boat is never solved.",
  ],
  // ---------- Command of evidence ----------
  [
    "evidence-text",
    "a",
    `Farmers in the Aranda region report that wheat fields planted with clover between crops yield about 15 percent more grain than fields left bare. Agronomist Leila Varga hypothesizes that the gain comes from nitrogen: clover roots host bacteria that convert nitrogen from the air into a form that the next wheat crop can use, and wheat is a crop that responds strongly to extra nitrogen when little is already in the soil. The region's soils, tested in 2020, were low in nitrogen almost everywhere. To test the idea, Varga's team planted some fields with clover and others with ryegrass, a cover crop that does not host nitrogen-fixing bacteria, then measured the wheat that followed.`,
    "Which finding, if true, would most directly weaken Varga's hypothesis?",
    "The wheat that followed ryegrass yielded about as much as the wheat that followed clover, and both outyielded wheat that followed bare ground.",
    "The soil in the clover fields held more nitrogen at planting than the soil in the bare fields, whose nitrogen readings were similar to those of the ryegrass fields.",
    "Wheat yields in the clover fields varied more from year to year than yields in the other fields, though the average yield was always higher.",
    "The clover fields were on average slightly smaller than the ryegrass fields and the bare fields, and wheat in smaller fields is easier to tend.",
    "Varga says clover raises yield by supplying nitrogen, while ryegrass supplies none; if ryegrass raised yields just as much, nitrogen could not be the reason. Higher nitrogen after clover supports the hypothesis, year-to-year variation says nothing about its cause, and the field-size claim describes a difference unrelated to the cover crops' chemistry.",
  ],
  [
    "evidence-text",
    "s",
    `The Cartographer's Winter, a 2009 novel by Joaquin Ferrer, follows a harbor town's chart-maker, Ines, in the months after her younger brother Teo leaves on a trading ship and does not write. Critic Samira Lindqvist argues that in the novel, Ines insists she has stopped thinking about her brother Teo, but that her actions show how much she misses him. Lindqvist notes that Ferrer rarely lets his characters state their feelings directly. In her reading, the novel lets Ines's behavior contradict her words: she claims indifference to Teo's departure, and yet she is drawn back, again and again, to the places and objects he left behind.`,
    "Which quotation from The Cartographer's Winter most effectively illustrates the claim?",
    `"Ines told the ferryman she had not thought of Teo in weeks, then spent the evening redrawing the harbor chart, adding the pier where his boat had last moored."`,
    `"Ines told the ferryman she had not thought of Teo in weeks, and he nodded, since the harbor was quiet that morning and nobody else on the quay had asked him about the boy."`,
    `"Ines spent the evening redrawing the harbor chart, a task she had put off since the autumn because the old one still served the incoming boats well enough, and she had other work."`,
    `"Ines wrote to Teo twice a week and asked every ferryman whether a boat from the northern ports had come in, though she would not say why."`,
    "The claim needs two things at once: a stated indifference and a contradicting action tied to Teo. Only the winning quotation has her deny thinking of him and then add the pier where his boat last moored. One alternative gives the denial without any contradicting action, one gives an action without any denial or link to Teo, and one shows open longing with no claim of indifference at all.",
  ],
  // ---------- Cross-text ----------
  [
    "cross-text",
    "a",
    `Text 1\nUrban planner Rodrigo Alvarez argues that cities should subsidize green roofs, rooftop gardens that cool the buildings beneath them. In his survey of 40 buildings in a hot, dry city, roofs planted with vegetation were on average 3 degrees Celsius cooler inside during summer afternoons than comparable bare roofs. Alvarez notes that cooler buildings need less air conditioning and so use less electricity at the hours when the city's power grid is most strained, a benefit that he says justifies public money.\n\nText 2\nBuilding scientist Joon Kim has reviewed studies like Alvarez's and finds their measurements sound but their implications unclear. In older buildings with little insulation, a planted roof can lower indoor temperatures noticeably. In buildings with modern insulation, however, the roof is already a poor path for heat to travel, so a planted roof adds little. Kim notes that many recent buildings in hot cities are well insulated.`,
    "Based on the texts, how would Kim (Text 2) most likely respond to Alvarez's recommendation in Text 1?",
    "By agreeing that green roofs cool buildings but suggesting that subsidies would do more good if aimed at poorly insulated buildings.",
    "By arguing that Alvarez's temperature measurements are unreliable because they were taken only on summer afternoons in one city.",
    "By claiming that green roofs raise indoor temperatures in modern buildings and should therefore be discouraged by the city government.",
    "By agreeing with Alvarez that green roofs reduce strain on the power grid and adding that the benefit holds for every kind of building in a city.",
    "Kim calls the measurements sound, so a challenge to the data is not Kim's line; the objection is that benefit depends on insulation, which points subsidies toward older buildings. The reliability choice contradicts Kim's description of the measurements as sound, the raises-temperatures choice claims more than Kim does, and the every-building choice is the opposite of what Kim says about insulated roofs.",
  ],
  [
    "cross-text",
    "s",
    `Text 1\nEconomist Chidi Okonkwo argues that remote work raises worker productivity. He surveyed 1,200 employees at technology firms and found that 68 percent reported getting more done on days they worked from home, which he attributes to fewer interruptions and no commute. Okonkwo concludes that firms that require office attendance are giving up a large and easily obtained gain.\n\nText 2\nLabor researcher Elena Ruiz notes that Okonkwo's evidence consists of what workers say about themselves. In a separate study, she compared workers' own estimates of their output with measured output, such as tickets resolved and code reviewed. Estimates and measurements agreed for routine tasks, but for tasks that required collaboration, workers who worked from home reported getting more done than the measurements showed. Ruiz does not deny that remote work can raise productivity; she argues that the size of the gain is uncertain.`,
    "Based on the texts, how would Ruiz (Text 2) most likely respond to Okonkwo's conclusion about firms that require office attendance?",
    "By pointing out that workers' own reports can overstate their output, so the gain Okonkwo calls large and easy may be smaller than his survey suggests.",
    "By arguing that remote work lowers productivity on every task that requires close collaboration among employees in a firm.",
    "By proposing that firms ask workers to estimate their own output more often so that the survey results become more reliable.",
    "By agreeing that firms requiring office attendance forgo a large gain, since routine tasks showed no difference between workers' estimates and measured output.",
    "Ruiz accepts that remote work can help but doubts the size of the gain because self-reports diverged from measured output on collaborative tasks. The every-task choice goes beyond her finding that reports overstated, not that productivity fell; the more-estimates choice recommends the very kind of data she distrusts; and the agreement choice turns her routine-task finding into support for a conclusion she calls uncertain.",
  ],
  // ---------- Words in context ----------
  [
    "words",
    "s",
    `The architect's design for the new museum won praise for its _______: rather than imposing a grand facade on the narrow street, it matched the heights, materials, and rhythms of the older buildings beside it so closely that many visitors, looking for the entrance on the busy street, walked straight past it without noticing it. Some critics wished for a bolder statement, but residents, who had feared a building that would overwhelm their neighborhood and block the afternoon light from the street, were relieved.`,
    WORDS,
    "restraint",
    "ambition",
    "extravagance",
    "novelty",
    "The passage describes a building that blends in with its neighbors, avoids a grand facade, and relieves residents who feared being overwhelmed, so restraint fits. Ambition, extravagance, and novelty would each describe a building that stands out, which is just what the passage says this design avoids.",
  ],
  // ---------- Synthesis ----------
  [
    "synthesis",
    "s",
    `${NOTES}• Marisol Ibarra is a glaciologist at a university in Santiago, Chile, who has returned to the Tolhuin glacier every year since 2018.\n• In 2018, she first used ground-penetrating radar to measure the thickness of the Tolhuin glacier.\n• Radar can see through ice and snow to depths of about 600 meters, and her students help with the fieldwork each summer.\n• Her measurements show that the glacier lost 40 meters of thickness between 1990 and 2018.\n• The rate of loss was faster after 2005 than before.`,
    `The student wants to emphasize how quickly the Tolhuin glacier has been changing.${GOAL}`,
    "Ibarra's radar measurements show that the Tolhuin glacier lost 40 meters of thickness between 1990 and 2018, with the loss faster after 2005.",
    "Ibarra, a glaciologist at a university in Santiago, Chile, used ground-penetrating radar in 2018 to measure the thickness of the Tolhuin glacier and has returned to it every year since.",
    "Radar can see through ice and snow to depths of about 600 meters, which allowed Ibarra and her students to measure the thickness of the Tolhuin glacier each year.",
    "Ibarra measured the Tolhuin glacier in 2018 and found that its thickness had changed over time, though her study did not say by how much.",
    "The goal is the speed of change, so the choice that gives the total loss over the period and the faster loss after 2005 does the job. The researcher-and-method choice and the radar-depth choice describe the tools, and the vague choice leaves out the amount of change and contradicts the notes, which give the 40-meter figure.",
  ],
];

export const V25_LONG2_ENGLISH: ExamQuestion[] = v8Items("long2", rows, "v25");
