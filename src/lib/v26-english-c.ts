import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v26 English, batch C: the last ten Command of Evidence, Cross-Text and multi-step Inference
 * rows, on topics not used in batches A and B. Same rules. Labels are proposals for Codex's review.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  // ---------- Command of Evidence ----------
  [
    "evidence-text",
    "a",
    `Biologist Dr. Pia Santos hypothesizes that the fruit bats of the Orlo caves find ripe figs by smell rather than by sight or by echolocation. Ripe figs give off a sweet odor that unripe figs lack, and Santos notes that a bat hunting at night in thick forest could not easily judge a fig's ripeness by its appearance, since ripe and unripe figs look nearly the same in the dark. She therefore designed a test in which the cues could be separated: in a flight cage kept in total darkness, she hung figs inside cloth bags that hid their shape and color, together with wax models of figs, which look and feel like real figs but have no odor, and she recorded which objects the bats approached and bit.`,
    "Which finding, if true, would most directly support Santos's hypothesis?",
    "The bats repeatedly approached and bit the cloth bags that held ripe figs, but they almost never approached the wax models of figs.",
    "The bats approached the wax models of figs about as often as they approached the cloth bags that held ripe figs.",
    "In the wild, the bats fed more often on moonlit nights, when the figs on the trees were easier to see from the air.",
    "Ripe figs of the species the bats prefer give off more of the sweet odor than ripe figs of the other species in the caves, according to Santos's own measurements.",
    "Santos's test separates smell from shape and appearance, so bats that go for the bagged ripe figs and ignore the odorless models are using smell. Equal interest in the models would point to shape or echoes, feeding more on moonlit nights points to sight, and a difference in odor between fig species says nothing about what the bats rely on.",
  ],
  [
    "evidence-text",
    "a",
    `The city of Marlow installed signs along its busiest streets in 2019 asking drivers to switch off their engines while waiting, and the city's air-quality office later reported that the average level of fine particles in the downtown air fell by 18 percent between 2018 and 2021. City officials concluded that the anti-idling signs were responsible for cleaner air, and they plan to spend further public funds on more signs and on a campaign to publicize them. The air-quality office measured particle levels at the same twelve stations in every year, and the stations' readings were consistent with one another. The report does not say what else changed in or around the city during those years, and it did not examine whether drivers' idling times actually changed.`,
    "Which finding, if true, would most directly weaken the officials' conclusion?",
    "A large coal-fired power plant three kilometers upwind of downtown closed permanently in early 2019, and the plant had been the area's biggest source of fine particles.",
    "Surveys showed that most drivers who passed the signs said they had seen them, and many said that they had switched off their engines at least once, and several told other drivers about the signs.",
    "Particle levels at the twelve stations fell more at the stations beside the busiest streets than at the stations in quiet residential areas.",
    "Marlow's downtown air contained more fine particles in 2018 than the air of most other cities of the same size in the surrounding region.",
    "The officials credit the signs, so the closing of a major upwind source of the same particles is a rival explanation that could account for the whole drop. Drivers who say they switched off engines, and bigger falls beside busy streets, both fit the officials' view, and a comparison with other cities' 2018 levels says nothing about why levels fell afterward.",
  ],
  [
    "evidence-text",
    "a",
    `Historian Dr. Anselm Roche argues that the drop in the population of the town of Aldric after 1315 was caused by famine and not, as earlier historians have said, by plague. Famine, Roche reasons, would have killed most heavily among the poor, who could not afford grain when its price rose, and would have eased once the next harvest arrived and prices fell. A plague, by contrast, spreads by contact and fleas and would have struck rich and poor streets alike, and it would not have ended with a harvest. Roche is working from the town's burial records, which note the parish and the month of each burial, and from the town's grain-price records, which give the price of wheat in each month. He does not claim that his evidence rules out every other cause.`,
    "Which finding, if true, would most directly support Roche's argument?",
    "Burials were concentrated in the two poorest parishes, where grain prices were felt most, and the number of burials per month fell sharply after the harvest of 1316.",
    "Burials were spread evenly across all of the town's parishes, and the number of burials per month stayed high in every month for two years after the harvest of 1316.",
    "The number of burials per month rose in the summer months of 1315, when the price of wheat was higher than in any other month of that year.",
    "The town's records show that wealthy families left Aldric in large numbers during 1315, and the town's population fell for several years afterward.",
    "Roche's argument predicts deaths concentrated among the poor and easing after the harvest, and the first finding gives both. Even spread and high burials after the harvest fit plague instead; a summer rise tied to the grain price shows only a pattern in one season, not who died or whether it eased; and the departure of wealthy families would lower the population without any deaths from famine.",
  ],
  [
    "evidence-text",
    "a",
    `Pharmacologist Dr. Imelda Torres reports that a new medicine, Veltrin, lowers blood pressure. In her trial, 200 patients with high blood pressure took Veltrin daily for twelve weeks, and their blood pressure fell by an average of 8 points. Torres concludes that Veltrin was responsible for the drop. The patients were told at the start that they were receiving a promising new medicine, and each patient also met a nurse every two weeks, who measured blood pressure and gave advice on diet and exercise. Torres did not recruit a second group of patients to compare with the first, because she believed it would be unfair to withhold a promising treatment from anyone who might benefit, and she hopes that the results will encourage other doctors to prescribe Veltrin.`,
    "Which finding, if true, would most directly weaken Torres's conclusion?",
    "In a separate trial of a similar group of patients, those who took an inactive pill and met a nurse every two weeks also saw their blood pressure fall by about 8 points.",
    "In a separate trial of a similar group of patients, those who took Veltrin saw their blood pressure fall by more than those who took an older medicine over the same twelve weeks of treatment.",
    "Among Torres's 200 patients, those who took Veltrin more regularly saw their blood pressure fall by more than those who skipped many doses.",
    "Torres's patients reported fewer side effects with Veltrin than patients in earlier trials reported with other medicines used to treat high blood pressure.",
    "Torres had no comparison group, so a similar group that took an inactive pill, met a nurse, and still dropped about 8 points suggests that the nurse visits, the advice, or expectation, not Veltrin, produced her result. Doing better than an older medicine and a dose-response pattern both support Veltrin, and fewer side effects say nothing about blood pressure.",
  ],
  // ---------- Cross-Text Connections ----------
  [
    "cross-text",
    "a",
    `Text 1\nEducation researcher Dr. Nadia Karim argues that more homework leads to higher achievement. Surveying 3,000 students at forty middle schools in one state, she finds that students who report spending more hours on homework each week earn higher grades, and she concludes that assigning more homework would raise those students' grades.\n\nText 2\nEconomist Dr. Peter Hallman agrees that Karim's survey shows a pattern, but he points out that the pattern could run in either direction, as correlations often do: strong students, who find schoolwork easier and care about their grades, may choose to spend more time on homework, so that high grades might produce long hours rather than the reverse. In an experiment in which a school district assigned some classes extra homework at random, Hallman found only a small difference in grades between those classes and the others.`,
    "Based on the texts, how would Hallman (Text 2) most likely respond to Karim's conclusion that assigning more homework would raise students' grades?",
    "He would say that her survey shows only that homework time and grades go together, and that experimental evidence suggests the effect of assigned homework is small.",
    "He would say that more homework lowers students' grades, since strong students who spend long hours on homework earn lower grades than their classmates.",
    "He would say that her survey was too small to show any pattern, since three thousand students at forty schools cannot represent middle schools in general or in any other country.",
    "He would say that her conclusion is correct, since the classes that were given extra homework in his experiment earned somewhat higher grades.",
    "Hallman accepts her pattern but argues that it may reflect strong students choosing to do more homework, and his random assignment shows only a small difference, so he doubts the size of the effect. He does not say homework lowers grades, he does not dispute that a pattern exists, and a small difference does not make her conclusion correct as stated.",
  ],
  [
    "cross-text",
    "a",
    `Text 1\nHistorian Dr. Lucia Fontana argues that the great library of the city of Karem was destroyed on purpose by an invading army in 612. She notes that excavators found a thick layer of ash and charred scrolls across the whole site, and she reasons that a fire that burned every room at once must have been set deliberately, since an accidental fire would have spread from a single point.\n\nText 2\nArchaeologist Dr. Ravi Menon agrees that the library burned and that the burning was extensive. But he notes that the library stood beside a row of potters' kilns and that its roof was made of dry cedar beams, which would let a fire from a kiln race across the whole building in minutes. Menon argues that the ash layer alone cannot show whether the fire was set or accidental, and he points out that no weapons or other signs of a battle were found at the site.`,
    "Based on the texts, how would Menon (Text 2) most likely respond to Fontana's reasoning that the fire must have been set deliberately?",
    "He would say that a fire spreading through every room is also consistent with an accident, so the extent of the burning does not show who set it.",
    "He would say that the library did not burn at all, since no weapons or other signs of battle were found by the excavators at the site.",
    "He would say that the invading army must have set the fire, since the kilns beside the library would have been too cool to ignite its roof.",
    "He would say that Fontana is right that accidental fires start from a single point, and that the cedar roof therefore proves the fire was deliberate.",
    "Menon accepts that the library burned extensively but argues that dry cedar beams and nearby kilns could produce the same total burning from an accident, so extent cannot settle intent. He does not deny the fire, he does not claim the army set it, and he disputes the claim that an accident could not burn every room.",
  ],
  [
    "cross-text",
    "a",
    `Text 1\nTechnology analyst Dr. Gwen Alder argues that software that automatically summarizes long reports saves professionals many hours. In her study, ten analysts each read twenty reports and then used the software, and she found that producing a summary with the software took on average four minutes, compared with thirty-five minutes to write one by hand. Alder concludes that the software cuts the time spent on summaries by about ninety percent.\n\nText 2\nProductivity researcher Dr. Samir Joshi has reviewed Alder's timings and finds them accurate. But he notes that the summaries produced by the software contained errors in about a third of cases, and that analysts who sent summaries to clients without checking them had to apologize for mistakes. When Joshi timed the analysts checking and correcting the software's summaries against the original reports, the checking took about twenty minutes on average.`,
    "Based on the texts, how would Joshi (Text 2) most likely respond to Alder's conclusion that the software cuts the time spent on summaries by about ninety percent?",
    "He would say that her timings are accurate but leave out the time needed to check the software's summaries, so the real saving is much smaller.",
    "He would say that the software saves no time at all, since analysts who send summaries without checking them must later correct their mistakes.",
    "He would say that her timings are inaccurate, since the software takes more than four minutes to produce a summary when it contains errors.",
    "He would say that the software saves even more time than she reports, since analysts who check its summaries still finish before writing by hand.",
    "Joshi accepts her four-minute and thirty-five-minute figures, but adds that a careful analyst must check the summaries, which takes about twenty minutes, so the net saving is far less than ninety percent. He does not claim it saves nothing, he does not dispute her timings, and he does not say the savings are larger.",
  ],
  // ---------- Inferences (second step needed) ----------
  [
    "inference",
    "a",
    `Water boils at a lower temperature at high altitude because the air pressure is lower. At sea level it boils at 100 degrees Celsius, while at a camp 3,000 meters up in the mountains it boils at about 90. Food cooks in boiling water at a rate that depends on the water's temperature, and food scientist Dr. Rina Obi has found that for dried beans, each drop of 10 degrees in the temperature of the boiling water doubles the time the beans take to soften. A recipe written at sea level says that dried beans soften after thirty minutes of boiling. Obi's camp cook, who checks the temperature of the boiling water with a thermometer and is working in an open pot with no lid that seals, would therefore most likely find that, at the 3,000-meter camp, the same beans take about ___`,
    INFER,
    "sixty minutes to soften, since the water there is ten degrees cooler and each ten-degree drop doubles the time.",
    "thirty minutes to soften, since water still boils at the camp and boiling water cooks beans at the same rate everywhere.",
    "fifteen minutes to soften, since the lower pressure at the camp lets the water boil sooner than at sea level.",
    "ninety minutes to soften, since the water is ten degrees cooler and each ten-degree drop triples the time.",
    "At 3,000 meters the boiling water is about ten degrees cooler, and each ten-degree drop doubles the softening time, so thirty minutes becomes sixty. The thirty-minute choice ignores the lower boiling point, the fifteen-minute choice reverses the effect of cooler water, and the ninety-minute choice replaces doubling with tripling.",
  ],
  [
    "inference",
    "a",
    `On the island of Kest, barn owls feed almost entirely on one small rodent, the island vole. Ecologist Dr. Tomas Varga has counted both animals every autumn for twenty years and found a regular pattern, counting on the same nights each year with the same team so that the figures can be compared directly: when voles are numerous, the owls raise many chicks the following spring, and when voles are scarce, few owl chicks survive. Varga also found that owl numbers change about a year after vole numbers do, because owls take time to breed. In the autumn of 2022 a disease reduced the island's vole population by more than half, and Varga counted the owls that autumn and found their number unchanged from the previous year. If the pattern of the past twenty years holds, then in autumn 2023 the number of owls will most likely have ___`,
    INFER,
    "fallen, since few owl chicks would have survived the spring after the voles became scarce.",
    "stayed the same, since the owls' number was unchanged in autumn 2022 when the voles had already declined.",
    "risen, since the owls would have moved to the island from elsewhere to hunt the voles that survived.",
    "fallen sharply in autumn 2022, since the owls would have starved as soon as the vole population dropped.",
    "Owl numbers follow vole numbers with about a year's delay, so the spring after the vole crash should bring few surviving chicks and a lower count in 2023. The unchanged-count choice treats the unchanged 2022 figure as proof of no effect, though the delay explains why it had not yet changed. The risen choice invents immigration, and the fell-in-2022 choice contradicts the unchanged count that Varga recorded that autumn.",
  ],
  [
    "inference",
    "a",
    `Layers of rock on a cliff usually form one on top of another over time, so in an undisturbed cliff the deepest layers are the oldest. Geologist Dr. Hana Mizrahi studied two cliffs five kilometers apart. In the first, a layer containing fossils of species A lies below a layer containing fossils of species B. In the second, the layer with species B lies below the layer with species A. Independent dating of volcanic ash found in other rocks in the region shows that species A lived about two million years before species B. Mizrahi also noticed that the rock layers in the second cliff, unlike those in the first, are tilted steeply and cut across by a large crack, called a fault, along which blocks of rock have moved. She concluded that the layers of the second cliff had most likely ___`,
    INFER,
    "been folded and displaced by movement of the rock, so that older layers now lie above younger ones.",
    "formed in the opposite order from the layers of the first cliff, so that species B lived before species A there.",
    "been laid down in the same order as the layers of the first cliff, so that their present order shows no sign of disturbance.",
    "formed more slowly than the layers of the first cliff, so that the fossils in them are younger than the fossils in the first cliff.",
    "Species A is older, so in an undisturbed cliff its layer should lie below B's; seeing B below A together with tilted layers and a fault suggests the layers were moved after they formed. The opposite-order choice contradicts the independent dating, the undisturbed choice ignores the tilting and fault, and the slower-formation choice would not reverse the order of layers.",
  ],
];

export const V26_C_ENGLISH: ExamQuestion[] = v8Items("c", rows, "v26");
