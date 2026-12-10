import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v22 English, "long2" group (round 7). Both v22 raters found hard Module 2 reading too
 * short: about 44% of passages under 60 words and none reaching 150. These original rows use the
 * top of each type's house range (reading types 135-150 words, the real test's ceiling; Words in
 * Context 75-90; notes 95-120). Each needs two or more linked steps, every wrong choice is a named
 * misreading of a real detail, and explanations name choices by content, never by position.
 * Labels are proposals for Codex's review.
 */
const WORDS = "Which choice completes the text with the most logical and precise word or phrase?";
const MAIN = "Which choice best states the main idea of the text?";
const INFER = "Which choice most logically completes the text?";
const OVERALL = "Which choice best describes the overall structure of the text?";
const PURPOSE = "Which choice best states the main purpose of the text?";
const NOTES = "While researching a topic, a student has taken the following notes:\n";
const GOAL =
  " Which choice most effectively uses relevant information from the notes to accomplish this goal?";

const rows: V8Row[] = [
  // ---------- Words in Context (75-90 words) ----------
  [
    "words",
    "a",
    "Historian Lena Ortiz's 2009 study praised the Valdera irrigation cooperative as a model of shared management. In a new edition, she keeps that judgment but adds records showing that the cooperative allotted water by the amount of land each member owned, so that smallholders often went short during droughts. Ortiz still regards the cooperative as an achievement. Her endorsement of it, however, is now ___, extended to the way it was organized but not to the way it divided water in dry years.",
    WORDS,
    "qualified",
    "retracted",
    "unreserved",
    "concealed",
    "Ortiz keeps her praise of the cooperative's organization but withholds it from how water was divided, so her endorsement is qualified: limited rather than withdrawn. Retracted fits the new records of unfair allotments, but she still regards the cooperative as an achievement; unreserved fits her original praise, which the new edition limits; and concealed suggests she hides her view, though she states the limit openly.",
  ],
  [
    "words",
    "a",
    "Critics in the 1950s called painter Ada Ruhl's late canvases unfinished, since wide areas of bare linen surround a few strokes of color. Conservator Imre Fodor examined the canvases under infrared light and found no abandoned drawing beneath the bare areas, only the few strokes, each laid down once and never corrected. To Fodor, the late works are not incomplete but ___, since Ruhl reached her effects with the fewest possible marks and planned the empty linen from the start.",
    WORDS,
    "economical",
    "hasty",
    "tentative",
    "improvised",
    "Fodor finds no abandoned drawing and no corrections, so Ruhl used the fewest marks by design: the works are economical. Hasty fits strokes laid down only once, but she planned the empty linen from the start; tentative fits the critics' sense of an unfinished canvas, which Fodor rejects; and improvised fits marks that were never corrected, but nothing about a plan made from the start is improvised.",
  ],
  [
    "words",
    "a",
    "When the town of Brenholm adopted a four-day school week in 2017, its council announced that the schedule would be reviewed after three years of test scores and attendance figures. Parents who opposed the change were told that nothing was settled, and the council set aside money for a return to five days if the figures proved disappointing. The four-day week, in other words, was adopted as a ___ arrangement, one the council expected to judge before committing to it.",
    WORDS,
    "provisional",
    "permanent",
    "controversial",
    "unprecedented",
    "The council planned a review, told parents nothing was settled and budgeted for a return to five days, so the schedule was provisional: in place until judged. Permanent contradicts the planned review; controversial fits the parents who opposed the change, but the sentence explains the council's plan to judge the schedule, not the public's reaction; and unprecedented is never suggested, since the text compares Brenholm with no other town.",
  ],
  [
    "words",
    "a",
    "In Mirela Dancu's novel The Salt Road, the narrator's aunt answers every question about her years abroad with a remark about the weather or the price of bread. When the narrator finds a packet of letters the aunt kept from that time, she sees that the aunt once wrote long, eager pages about the cities she lived in. The narrator concludes that her aunt's manner shows less a dull mind than a ___ one, which has learned to keep its past to itself.",
    WORDS,
    "guarded",
    "frivolous",
    "forgetful",
    "candid",
    "The letters show the aunt once wrote eagerly about her years abroad, so her talk of weather and bread is a way of keeping that past private: her mind is guarded. Frivolous fits remarks about the weather taken at face value, which the narrator looks past; forgetful is undercut by the letters she kept; and candid is the opposite of a mind that keeps its past to itself.",
  ],
  [
    "words",
    "a",
    "Harbor logs from the island of Serrat record a tsunami in January 1781 with no earthquake felt nearby, and seismologist Ken Arata suspected a distant source on the Corran coast. Tree rings from a drowned coastal forest there show that the trees died between the growing seasons of 1780 and 1781, a span consistent with his idea though too wide to fix a date on its own. The rings cannot date the event independently, Arata argues, but they can ___ the date the harbor logs suggest.",
    WORDS,
    "bolster",
    "supersede",
    "pinpoint",
    "contradict",
    "The rings fit the harbor logs' date but are too imprecise to fix it alone, so they can strengthen, or bolster, the logs. Supersede would let the rings replace the logs, which they cannot do independently; pinpoint fits the goal of dating the event, but the span is too wide to fix a date; and contradict is ruled out because the span is consistent with Arata's idea.",
  ],
  [
    "words",
    "a",
    "The 1820 charter of the Calder Valley Canal Company named the governor of the province as its president, and his name heads every annual report the company issued. Yet the company's minute books record him at only one meeting in twenty years, while the treasurer, Hugh Penrose, signed every contract and set every toll. Historians who credit the governor with the canal's success, Ines Corwin argues, have mistaken a ___ position for a real one.",
    WORDS,
    "nominal",
    "decisive",
    "secretive",
    "temporary",
    "The governor held the title of president, but the minute books show Penrose did the work, so his was a nominal position, one in name only. Decisive is the role those historians wrongly credit him with; secretive fits his absence from meetings, but nothing suggests he hid his role, since his name heads every report; and temporary is contradicted by twenty years as president.",
  ],
  [
    "words",
    "a",
    "Architects have long praised the curving glass front of the Odera Library as a bold expression of its designer's vision. Records of the commission, recently opened to researchers, tell a narrower story. The site's previous building had left foundations that could not be removed without disturbing a protected aquifer, and the glass front follows their curve because no other line was possible. Rather than a free expression of her vision, the library's most celebrated feature was largely ___.",
    WORDS,
    "constrained",
    "visionary",
    "accidental",
    "experimental",
    "The foundations could not be removed and the front follows their curve because no other line was possible, so its form was constrained. Visionary is the praise the records undercut; accidental fits a feature the designer did not freely choose, but she followed a known limit on purpose; and experimental fits the bold reputation of the glass front, which the records explain as necessity rather than trial.",
  ],

  // ---------- Rhetorical Synthesis (95-120 words) ----------
  [
    "synthesis",
    "a",
    `${NOTES}• Marine biologist Teodora Lis studied sea urchins in the kelp forests of the Varn Islands.\n• Urchins graze on kelp, and when their numbers rise sharply, a kelp forest can be reduced to bare rock.\n• Lis compared reefs where sea otters, which eat urchins, had returned with reefs where they had not.\n• On reefs with otters, urchins hid in crevices and fed mainly on drifting kelp fragments rather than living plants.\n• Urchin numbers on the two kinds of reef were similar, but kelp cover was three times higher where otters had returned.`,
    `The student wants to explain how otters protected the kelp without greatly reducing the number of urchins.${GOAL}`,
    "Where otters had returned, urchins hid in crevices and ate mostly drifting fragments, so kelp cover tripled though urchin numbers stayed similar.",
    "Otters eat sea urchins, and on reefs of the Varn Islands where otters had returned, kelp cover was three times higher than on reefs without them.",
    "Urchin numbers were similar on reefs with and without otters, which suggests that the returning otters had little effect on the urchins of the Varn Islands.",
    "When urchin numbers rise sharply, kelp forests can be reduced to bare rock, a change Lis studied on reefs of the Varn Islands with and without otters.",
    "The goal needs both the similar urchin numbers and what changed instead: urchins hid and ate drifting fragments, so living kelp was spared. The choice that otters eat urchins implies the kelp recovered because urchins were eaten, which the similar numbers rule out; the choice that otters had little effect ignores the tripled kelp cover and the urchins' hiding; and the bare-rock choice gives only background.",
  ],
  [
    "synthesis",
    "a",
    `${NOTES}• In 1883, surveyor Marta Kovač mapped the coast of the Ostra Gulf for a regional shipping board.\n• Earlier charts of the gulf, drawn by navigators from ships sailing offshore, showed its shoreline as one smooth curve.\n• Kovač surveyed on foot and by rowboat, recording dozens of small inlets the earlier charts had missed.\n• Several of those inlets were deep enough to shelter the local fishing boats during winter storms.\n• The shipping board adopted her chart in 1885, and it remained in use until 1931.`,
    `The student wants to emphasize why Kovač's chart was more useful than the earlier charts.${GOAL}`,
    "Unlike earlier charts drawn from offshore, Kovač's chart recorded small inlets, some deep enough to shelter fishing boats during storms.",
    "Kovač's 1883 chart of the Ostra Gulf was adopted by the regional shipping board in 1885 and remained in use for nearly fifty years, until 1931.",
    "In 1883, Kovač surveyed the Ostra Gulf on foot and by rowboat, whereas earlier mapmakers had charted its shoreline from ships offshore.",
    "Several inlets along the Ostra Gulf were deep enough to shelter fishing boats during storms, according to an 1883 survey.",
    "The goal asks why her chart was more useful, which needs both a comparison with the earlier charts and the practical value of what it added: inlets that could shelter boats. The adoption choice shows the chart lasted but not why; the method choice contrasts how the charts were made without saying what Kovač's showed; and the inlets choice gives their value without any comparison.",
  ],
  [
    "synthesis",
    "s",
    `${NOTES}• The Sondre String Quartet, based in Bergen, commissions one new work from a living composer every year.\n• In 2023, it commissioned Ilka Varis, a composer who writes mainly for electronic instruments and rarely for strings.\n• Varis's piece, Tidewater, asks the players to tune their lowest strings below standard pitch.\n• The lowered strings produce a low hum that Varis meant to resemble the drones in her electronic works.\n• Critics called Tidewater the most unusual piece in the quartet's commissioning series, which began in 1998.`,
    `The student wants to explain how Varis brought a feature of her usual work into Tidewater.${GOAL}`,
    "In Tidewater, Varis had the players lower their lowest strings to make a hum resembling the drones of her electronic works.",
    "Varis, who writes mainly for electronic instruments, was commissioned by the Sondre String Quartet to write Tidewater in 2023.",
    "Critics called Tidewater, in which players lower the pitch of their lowest strings, the most unusual piece in the quartet's series.",
    "The Sondre String Quartet, which commissions a new work every year, chose Varis, a composer of electronic music, in 2023.",
    "Only the choice about the lowered strings links a feature of Tidewater to the drones of Varis's electronic works. The choice about her commission names her usual medium but no feature of the piece; the critics' choice names the feature but not its source in her other work; and the choice about the quartet's yearly series gives background only.",
  ],
  [
    "synthesis",
    "a",
    `${NOTES}• Economists Dara Fenn and Ole Rask studied the city of Halvik's 2019 decision to make its buses free on weekends.\n• Weekend bus ridership rose 38 percent in the first year.\n• Weekday ridership, when fares were still charged, rose 9 percent over the same period.\n• Surveys found that many new weekend riders had begun taking the bus on weekdays as well.\n• Fenn and Rask concluded that free weekend service drew riders who then kept using the buses when fares applied.`,
    `The student wants to present the researchers' conclusion and a finding that supports it.${GOAL}`,
    "Fenn and Rask concluded that free weekend buses drew riders who kept riding when fares applied, as many new weekend riders also rode on weekdays.",
    "After Halvik made its weekend buses free in 2019, weekend ridership rose 38 percent, while weekday ridership, with fares, rose 9 percent.",
    "Fenn and Rask concluded that free weekend service in Halvik drew new riders who then kept using the buses, a view about its 2019 policy.",
    "Surveys found that many people who began riding Halvik's free weekend buses in 2019 also began taking the bus on weekdays, when fares still applied.",
    "The goal needs the conclusion and evidence for it, and only one choice joins the conclusion to the survey finding that new weekend riders also began riding on weekdays. The ridership figures give findings without the conclusion; the choice that restates the conclusion as a view about the policy offers no supporting finding; and the survey choice gives the finding without the conclusion.",
  ],

  // ---------- Text Structure and Purpose (135-150 words) ----------
  [
    "structure",
    "a",
    "For more than a century, the faint bands in the shells of the freshwater pearl mussel have been read like tree rings: one band per year, so that counting them gives a mussel's age. Biologist Hanne Solberg tested this assumption by marking mussels in a Norwegian river with a harmless dye and collecting them again five years later. In the cold upper reaches, each shell had added five bands, as expected. Downstream, below a hydroelectric plant that releases water whose temperature swings several times a year, some shells had added eight or nine. Solberg does not conclude that counting bands is useless, since it remains reliable in rivers with a single seasonal cycle, like the upper reaches she sampled. She warns, however, that ages estimated this way in regulated rivers may be greatly overstated, and that conservation plans built on them may misjudge how quickly populations renew themselves.",
    OVERALL,
    "It describes an accepted method, reports a test showing that the method fails under one set of conditions, and limits the method's use.",
    "It describes an accepted method, reports a test that confirms the method in most rivers, and proposes a replacement for use in regulated ones.",
    "It describes a conservation problem, explains how a hydroelectric plant caused it, and argues that the plant should change how it releases water.",
    "It describes an accepted method, presents a test whose results contradict it in every river, and concludes that the method should be abandoned.",
    "Solberg's dye test shows band counts match years in the cold upper river but run high below the plant, and she keeps the method for rivers with one seasonal cycle while warning about regulated ones. She proposes no replacement method; the plant is the condition that breaks the method, not a problem she asks it to fix; and the upper river confirms the method, so it is neither contradicted everywhere nor abandoned.",
  ],
  [
    "structure",
    "a",
    "The following text is from a novel. Ines has returned to her family's orchard after many years away.\nThe trees were smaller than she remembered, as everything from childhood is said to be, and she had prepared herself for that. What she had not prepared for was the gate. Her father had cursed it every autumn for sticking, but now it swung open at a touch, its hinges bright with new oil. Someone had been looking after the place. She stood a long moment with one hand on the latch and her suitcase in the other and found that she was disappointed, as though the gate's old stubbornness had been a promise that the orchard would wait for her exactly as she had left it. Behind her the taxi turned in the lane, and the sound of its engine faded slowly down the hill before she went in.",
    PURPOSE,
    "To show a character finding that an unexpected sign of care unsettles her more than the change she had anticipated",
    "To show a character realizing that most of her memories of the orchard where she grew up had been inaccurate all along",
    "To show a character's resentment toward the person who has been looking after her family's orchard while she was away",
    "To show a character hesitating at the orchard gate because it brings back painful memories of her father's anger",
    "Ines expected the smaller trees, but the oiled gate, a sign that someone has cared for the orchard, disappoints her because it breaks her sense that the place would wait unchanged. The smaller trees are a commonplace she had prepared for, not proof that her memories were inaccurate; her disappointment is about change, not resentment of any person; and her father's cursing is a fond detail, not a painful memory that stops her.",
  ],
  [
    "structure",
    "a",
    "Economic historians have often cited the rise of Danish dairy cooperatives in the 1880s as proof that small farmers can overcome the disadvantages of their size by pooling resources. The cooperatives let thousands of smallholders share a creamery and sell butter under a common brand. Historian Petra Lund points out, however, that the rise coincided with the arrival of the steam-driven cream separator, a machine so costly that only a creamery serving hundreds of farms could afford one. In her view, the separator did not merely help the cooperatives but made them necessary, because butter made without one no longer met the standard that British buyers demanded. Lund does not deny that pooling helped smallholders, but she suggests the cooperatives' rise says less about cooperation in general than about one technology that happened to reward it.",
    "Which choice best describes the function of the third sentence in the overall structure of the text?",
    "It introduces a circumstance that offers a narrower explanation for a development often treated as general evidence.",
    "It presents evidence that the cooperatives succeeded because of British buyers rather than because of their pooling of resources.",
    "It identifies a costly burden on the cooperatives that eventually brought their rapid rise in the 1880s to an end.",
    "It offers an example that confirms the historians' claim about the general advantages of pooling resources.",
    "The third sentence brings in the separator, which Lund uses to explain the cooperatives' rise by one technology rather than by cooperation in general. British buyers appear later, as the source of the quality standard, not as a rival cause; the separator's cost is what made pooling necessary, not something that ended the rise; and the sentence narrows the historians' claim rather than confirming it.",
  ],

  // ---------- Central Ideas and Details (135-150 words) ----------
  [
    "central",
    "a",
    "Astronomers estimate how many stars a galaxy forms each year partly by measuring its ultraviolet light, since young, massive stars shine brightly at those wavelengths. Dust, however, absorbs ultraviolet light and gives the energy off again as infrared, so a dusty galaxy can look quiet in ultraviolet while forming stars rapidly. For this reason, astronomers usually add the galaxy's infrared light to their estimates. Astrophysicist Amara Diop has found a complication. In several nearby galaxies, a large share of the infrared glow comes not from dust around young stars but from dust warmed by old, low-mass stars spread throughout the galaxy. Adding all of the infrared light, she argues, therefore credits such galaxies with more new stars than they are actually forming, and the size of the error depends on how many old stars a galaxy contains.",
    MAIN,
    "Diop finds that the usual correction for dust can itself overstate star formation, as some infrared light comes from dust warmed by old stars.",
    "Diop shows that ultraviolet light is a misleading guide to star formation in dusty galaxies and should be replaced entirely by infrared measurements.",
    "Diop finds that many nearby galaxies are forming far fewer stars than measurements of their ultraviolet light alone would suggest.",
    "Diop argues that old, low-mass stars produce more of a galaxy's ultraviolet light than astronomers have generally assumed.",
    "Astronomers add infrared light to correct for dust, and Diop finds that part of that infrared comes from dust warmed by old stars, so the correction overcounts new stars. Replacing ultraviolet with infrared is close to the practice she criticizes; ultraviolet alone tends to undercount stars in dusty galaxies, so her finding does not show fewer stars than ultraviolet suggests; and the old stars warm dust that glows in infrared, not ultraviolet.",
  ],
  [
    "central",
    "a",
    "Tapestries woven in the Van Dael workshop of Bruges are famous for their deep blues, and catalogues have long attributed that color to a secret dye recipe guarded by the family. Conservation scientist Lotte Meer analyzed threads from forty of the workshop's tapestries and found the same plant dye, woad, that nearly every workshop in the region used. What set the Van Dael blues apart was how the wool had been treated before dyeing: the workshop soaked it repeatedly in a mild alkaline bath, which let the dye reach deeper into the fibers. Meer notes that the workshop's account books list large purchases of wood ash, a common source of alkali, but no unusual dyestuffs, and that its wool came from the same merchants as its rivals'. The color, she concludes, came from an ordinary dye prepared with unusual care.",
    MAIN,
    "Meer argues that the Van Dael workshop's blues came from how it prepared its wool rather than from any special dye.",
    "Meer argues that the Van Dael workshop's blues came from woad, a dye that other workshops in the region could not obtain.",
    "Meer shows that the Van Dael account books reveal the secret recipe that catalogues have long attributed to the family.",
    "Meer argues that the Van Dael blues owe less to the workshop's dye than to the quality of the wool it bought.",
    "Meer finds the ordinary dye woad in the threads and traces the deep color to repeated alkaline soaking before dyeing. Nearly every regional workshop used woad, so it was not unavailable to rivals; the account books show wood ash and no unusual dyestuffs, which is evidence against a secret recipe; and the wool came from the same merchants as its rivals', so its quality does not explain the difference.",
  ],
  [
    "central",
    "a",
    "Studies of remote work have often reported that employees who work from home are more productive, measured by tasks completed per hour. Economist Rafael Ibarra examined a mid-sized software firm that moved all of its engineers home in 2020 and found the familiar result: output per hour rose about 8 percent, in line with earlier studies. But Ibarra also tracked something most studies leave out, the time senior engineers spent reviewing and teaching junior colleagues. That time fell by nearly half, and the firm's records show junior engineers needing noticeably more months to reach the point of working without supervision. Ibarra does not dispute the productivity gain. He argues instead that the standard measure captures work that shows results at once while missing the slower work of training, so that a firm judging remote work by output per hour alone may be trading future skill for present speed.",
    MAIN,
    "Ibarra accepts that output per hour rose but argues that the measure misses a slower cost to the training of less experienced engineers.",
    "Ibarra finds that remote work actually lowered the firm's productivity once the hours senior engineers spent teaching are taken into account.",
    "Ibarra argues that remote work suits senior engineers better than junior engineers, who should be asked to return to the office.",
    "Ibarra shows that earlier studies of remote work overstated its productivity gains by measuring only tasks completed per hour.",
    "Ibarra confirms the 8 percent gain but shows that teaching time fell and junior engineers took longer to work alone, a cost output per hour does not capture. He does not dispute the gain, so he never finds that productivity fell; he makes no recommendation about who should return to the office; and he finds the same gain earlier studies reported rather than saying they overstated it.",
  ],

  // ---------- Inferences (135-150 words) ----------
  [
    "inference",
    "a",
    "On many reefs, corals release their eggs on only a few nights each year, timed by the cycle of the moon. Marine biologist Keala Pono has documented that on reefs beside the Moana Bay resort, where floodlights shine on the water all night, corals have begun spawning on scattered nights over two months instead of together. Because a coral egg can be fertilized only within a few hours of its release, and only by sperm from a different colony of the same species, spawning together is what allows enough eggs to meet sperm. Pono has found no sign that the floodlit corals are producing fewer eggs than corals on dark reefs nearby, and the colonies themselves appear healthy. Even so, if her account of the floodlights' effect is correct, the floodlit reefs will most likely ___",
    INFER,
    "produce fewer young corals than the dark reefs do, even though their corals release just as many eggs.",
    "produce fewer eggs each year than the dark reefs as their corals slowly adjust to the constant light.",
    "begin spawning together again within a few years as their corals adjust to the floodlights' constant glow.",
    "gain coral species from the dark reefs that spawn on a single night regardless of how much light reaches them.",
    "Egg numbers are unchanged, but eggs survive only hours and need sperm from another colony, so scattered spawning means fewer eggs are fertilized and fewer young corals result. Fewer eggs contradicts Pono's finding about egg production; nothing suggests the corals will resume spawning together; and the text says nothing about species moving in from the dark reefs.",
  ],
  [
    "inference",
    "a",
    "Historians of medieval England have long estimated how many people were literate by counting how many signed their names on legal documents rather than making a mark. Historian Cecily Warne points out that reading and writing were taught separately in the period, and that many children learned to read from prayer books years before they were taught to write, if they were ever taught at all. She adds that writing required costly materials such as paper and ink, while reading could be practiced with a single borrowed book. Warne does not claim that signatures are worthless as evidence; people who could sign their names could almost always read. But she argues that the method records only one of the two skills directly. If Warne is correct, estimates of literacy based on signatures most likely ___",
    INFER,
    "understate the number of people in the period who were able to read.",
    "overstate the number of people in the period who were able to read.",
    "measure reading accurately but say nothing about the skill of writing.",
    "understate reading only among those able to afford paper and ink.",
    "Signers could almost always read, but many readers were never taught to write, so counting signatures misses those readers and understates reading. Overstating reading reverses this, since signers did read; the method records writing directly, not reading, so it cannot measure reading accurately; and the people it misses are those who could not afford writing materials, not those who could.",
  ],
  [
    "inference",
    "a",
    "Linguist Noor Haddad asked forty listeners to rate recordings of speakers of several languages the listeners did not know. They consistently judged Spanish and Japanese to be spoken faster than German or Mandarin, even when every speaker was reading the same short story aloud. Haddad then counted syllables per second and found that the languages judged fast did pack more syllables into each second, but that each of their syllables carried less information. Across all the languages she studied, the amount of meaning conveyed per second was roughly the same. Haddad notes that her listeners, knowing none of the languages, could hear every syllable but could follow none of the meaning, and that native speakers rarely describe their own language as fast. Haddad's findings suggest that when listeners call an unfamiliar language fast, they are most likely ___",
    INFER,
    "responding to how many syllables they hear rather than to how quickly its speakers convey ideas.",
    "correctly sensing that its speakers convey more information each second than speakers of other languages.",
    "judging its pace by the tone of its speakers' voices, since they cannot hear its separate syllables.",
    "comparing it with their own language, which native speakers in Haddad's study described as slow.",
    "The listeners heard syllables but not meaning, and the fast-seeming languages have more syllables per second though meaning per second is about equal, so the impression comes from syllable rate. Information per second is roughly the same across languages, so the impression is not correct; the listeners could hear every syllable; and Haddad reports only that native speakers rarely call their language fast, not that they call it slow.",
  ],

  // ---------- Cross-Text Connections (140-150 words in all) ----------
  [
    "cross-text",
    "a",
    "Text 1\nEcologists have long held that the loss of large grazing animals in Ice Age North America changed its vegetation: once mammoths and other grazers vanished, shrubs and trees spread into grasslands the animals had kept open. Support comes from lake sediments, where spores of the fungus Sporormiella, which grows only on the dung of plant-eating animals, drop sharply just before tree pollen rises.\nText 2\nPaleoecologist Mara Lindgren cautions that Sporormiella counts depend on more than how many grazers lived nearby. Spores reach lake sediments mainly when animals gather at the shore to drink, so a lake whose water level fell or whose shore turned to marsh would receive fewer spores even if grazers were as common as before. At two of the lakes most often cited for the theory, Lindgren found signs that the water level had dropped at about the time the spore counts fell.",
    "Based on the texts, how would Lindgren (Text 2) most likely respond to the evidence described in Text 1?",
    "She would say that at some lakes the fall in spores may reflect a change in the lake rather than a loss of grazers.",
    "She would say that the spores do show grazers declining but that the decline came after trees had already spread.",
    "She would say that Sporormiella grows on the dung of many animals besides grazers, so its spores cannot track grazers.",
    "She would say that the spore evidence disproves the idea that losing grazers changed Ice Age North America's vegetation.",
    "Lindgren shows that spore counts also fall when a lake's level drops, and she found such drops at two of the cited lakes, so the fall there may record a lake change. She never disputes the timing of the decline; she accepts that the fungus grows on grazers' dung; and she cautions about two lakes rather than disproving the theory.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nCritics have often described the late collections of the poet Rosa Ilves as a retreat from politics. Her early books named strikes, evictions and elections outright; her late poems describe gardens, kitchen tables and the weather. For many readers, the shift marks a poet who, disappointed by public life, turned inward and wrote for herself alone.\nText 2\nScholar Jonas Kiel reads the late poems differently. He notes that the gardens in them are allotment gardens on land the city had seized from evicted tenants, and that the kitchen tables are set for absent guests whose names match those of jailed union organizers. The politics has not vanished, Kiel argues; it has moved from the poems' statements into their details, where readers who knew the city in those years would have recognized it at once, even if later readers have not.",
    "Based on the texts, how would Kiel (Text 2) most likely respond to the critics' view described in Text 1?",
    "He would argue that the critics mistook a change in how Ilves treated politics for a turn away from it.",
    "He would agree that Ilves turned inward but argue that her late poems are finer than her early ones.",
    "He would argue that Ilves's early poems were in fact far less political than the critics have claimed.",
    "He would agree that the late poems avoid politics but argue that her first readers saw politics in them.",
    "Kiel finds seized land and jailed organizers in the late poems' details, so the politics changed form rather than disappearing, which the critics missed. He rejects the turn inward instead of granting it and says nothing about which poems are finer; he does not discuss the early poems; and he says the politics is in the poems themselves, not only read into them.",
  ],

  // ---------- Command of Evidence: textual (135-150 words) ----------
  [
    "evidence-text",
    "a",
    "In Talia Brandt's novel The Lamplighter's Daughter, Nell works as a seamstress in a small coastal town while caring for her widowed father. The early chapters present her as patient and accommodating: she sews late into the night, accepts whatever payment is offered, even when it comes late, and agrees to every change a customer asks for, however unreasonable. Brandt's narrator rarely comments on Nell's feelings directly, leaving readers to judge them from what she says and does. Midway through the novel, a wealthy client refuses to pay for a gown that Nell has already altered three times and demands yet another fitting. Critics have described Nell's response as the turning point of the book, the moment when she first values her own work for its quality, apart from whatever price others are willing to put on it.",
    "Which quotation from The Lamplighter's Daughter most effectively illustrates the claim?",
    "“Keep the gown, then,” Nell said, folding it into its paper, “but I will not unpick another stitch. The seams are good, paid for or not.”",
    "Nell bent over the gown until the lamp burned low, taking in the waist for a third time without a single word of complaint to anyone at all.",
    "“I am so sorry it does not please you,” Nell said quietly. “I will try again tomorrow, and you need not pay me a penny until it does.”",
    "When the client had gone, Nell sat a long while at the window, wondering how she would ever explain the lost money to her father.",
    "Nell refuses another alteration and insists the seams are good whether or not she is paid, so she values the work apart from its price. Sewing without complaint shows the patience of the early chapters; offering to try again without pay is the same accommodation; and worrying about the lost money measures the work by what it earns, the opposite of the claim.",
  ],
  [
    "evidence-text",
    "a",
    "Some night-flying moths have ears tuned to the calls of hunting bats, and many of them dive or swerve when they hear a bat approach. Maintaining those ears is not free: the sensory cells and nerves involved use energy even while a moth rests. Entomologist Rafael Duarte studies a moth species in which only some populations have fully working ears. He hypothesizes that because hearing is costly, moths that spend less energy on it are favored wherever bats are absent, so that working ears are gradually lost in such places. Duarte has identified several island populations of the species that have lived where no bats have been recorded for thousands of years, along with mainland populations that share their habitat with many bat species, and he is now examining the ears of moths from both.",
    "Which finding, if true, would most directly support Duarte's hypothesis?",
    "Island moths' ears have fewer working sensory cells than mainland moths', and the loss is greatest on islands that have lacked bats longest.",
    "Island moths and mainland moths have ears with equal numbers of working sensory cells, though island moths rarely react to recorded bat calls.",
    "Mainland moths whose ears were damaged in the laboratory were caught by hunting bats far more often than mainland moths whose ears were intact.",
    "Mainland moths dive or swerve when they hear recorded bat calls, while island moths dive or swerve when they hear the calls of island birds.",
    "The hypothesis predicts ears losing working parts where bats are absent, and gradually, so fewer working cells on islands, with the most loss where bats have been gone longest, supports both parts. Ears that are kept whole while reactions fade would suggest the costly organ persists; damaged-ear moths being caught shows ears are useful, not that they are lost without bats; and diving at bird calls says nothing about ears being lost.",
  ],

  // ---------- Command of Evidence: quantitative, in prose (135-150 words) ----------
  [
    "evidence-text",
    "a",
    "Urban planner Saskia Holm studied whether turning street parking into bicycle lanes harms local shops, as shop owners on three commercial streets in the city of Arnhall had feared. For the year after the change, she compared sales at the 64 shops on those streets with sales at 58 shops on three similar streets that kept their parking. The two sets of streets had much the same mix of shops, from bakeries to hardware stores. Sales on the converted streets rose 6 percent, while sales on the unchanged streets rose 5 percent. Holm also surveyed shoppers on the converted streets: the share arriving by bicycle rose from 9 percent to 21 percent, while the share arriving by car fell from 30 percent to 17 percent. Holm concludes that the shops lost few if any sales because of the new lanes.",
    "Which choice most effectively uses data from Holm's study to support her conclusion?",
    "Sales on the converted streets rose 6 percent, about as much as the 5 percent rise on similar streets that kept their parking.",
    "Sales at the 64 shops on the converted streets rose 6 percent in the year after the parking was replaced by bicycle lanes.",
    "The share of shoppers arriving on the converted streets by bicycle more than doubled, rising from 9 percent to 21 percent.",
    "The share of shoppers arriving on the converted streets by car fell from 30 percent to 17 percent after the parking was removed.",
    "The conclusion concerns sales the lanes cost, so it needs the converted streets compared with similar streets without the change; sales rose about as much on both. A 6 percent rise alone does not show what sales would have been without the lanes; more cyclists describes travel, not sales; and fewer drivers is the change the shop owners feared, which by itself points toward lost sales.",
  ],
  [
    "evidence-text",
    "a",
    "Agronomist Lea Moreau tested whether planting strips of wildflowers along wheat fields reduces damage from aphids by attracting the insects that prey on them. Over two seasons, she compared 12 fields bordered by wildflower strips with 12 fields bordered by ordinary grass. Each strip was about six meters wide and sown with a mix of native flowering plants. Predatory hoverflies and ladybirds were about three times as abundant in the wildflower strips as in the grass borders. In the crop itself, the picture was more mixed: within 10 meters of the border, aphid numbers were 40 percent lower in fields with wildflower strips, but 50 meters into the fields, aphid numbers in the two kinds of field were nearly the same. Moreau concludes that wildflower strips protect the wheat closest to them but do little for plants deeper in a field.",
    "Which choice most effectively uses data from Moreau's study to support her conclusion?",
    "Aphids were 40 percent fewer within 10 meters of wildflower borders, but 50 meters into the fields their numbers were about equal.",
    "Predatory hoverflies and ladybirds were about three times as abundant in the wildflower strips as in the ordinary grass borders.",
    "Within 10 meters of the border, aphid numbers were 40 percent lower in fields bordered by wildflower strips than in other fields.",
    "Over two full seasons, Moreau compared 12 wheat fields bordered by wildflower strips with 12 wheat fields bordered by ordinary grass.",
    "The conclusion has two parts, protection near the strips and little effect deeper in, and only the choice pairing the 10-meter and 50-meter figures supports both. Predator numbers in the strips describe the borders, not aphids in the crop; the 10-meter figure alone supports protection near the strips but not its limit; and the description of the fields compared reports the design, not a result.",
  ],
];

export const V22_LONG2_ENGLISH = v8Items("long2", rows, "v22");
