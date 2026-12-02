import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 13 of realism v18, written to the exemplars review: twelve candidates modeled on the four
 * items the difficulty review accepts as advanced (the museum and birdsong evidence items, the
 * copies structure item and the reef summary). The difficulty sits in an operation, not in length:
 * choosing the analysis that preserves a comparison, telling a measurement from the behavior it is
 * meant to capture, keeping the direction of a bias, separating a purpose from an effect, and
 * telling an author's design from a narrator's. Each closest wrong choice keeps a real part of the
 * evidence and fails on one specific comparison, scope, purpose or causal distinction; caution is
 * not reserved for the key. Reviewed labels distinguish advanced comparisons and evidence
 * reinterpretation from more direct standard applications.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";

const rows: V8Row[] = [
  [
    "evidence-text",
    "a",
    "A regional hospital tested whether a phone call from a nurse during the week after patients went home would reduce the share of patients who had to return to the hospital within a month. As patients left, a lottery assigned each one either to receive a call or not, and the two groups were similar in age and in the illnesses for which they had been treated. Nurses could not reach about a third of the patients assigned to receive a call, often because those patients had already become ill again or had no working phone. When comparing how often patients in the two groups returned, the hospital’s analysts kept every patient in the group to which the lottery had assigned them, whether or not a nurse had reached the patient.",
    "Which finding, if true, would most directly support the claim that the calls reduced returns to the hospital?",
    "The assigned-call group had a lower return rate than the no-call group, counting all patients in their lottery groups.",
    "Patients whom nurses reached returned less often than patients assigned to no call, once patients who could not be reached were set aside.",
    "Patients whom nurses reached returned less often than patients in the same group whom the nurses had tried but failed to reach by phone.",
    "Most patients whom nurses reached said that the call had answered questions they had about taking their medicines once they were home.",
    "Only the comparison by assigned group keeps the balance the lottery created. The patients nurses could not reach were often already sicker, so setting them aside, or comparing against them, favors the calls whether or not the calls helped. Patients’ praise is not a return rate.",
  ],
  [
    "evidence-text",
    "s",
    "After a city began letting drivers pay for downtown parking through a phone app that sends a text message shortly before the paid time runs out, the number of parking tickets written downtown fell by 30 percent over the following year. Parking rates and the hours during which payment was required did not change. Transportation officials concluded that drivers were overstaying their paid time less often. A council member pointed out that during the same year the city moved nearly half of its downtown parking officers to other neighborhoods, leaving fewer officers to notice cars that had overstayed. Tickets, she noted, record only the violations that an officer happens to see.",
    "Which finding, if true, would most directly support the officials’ conclusion?",
    "Sensors in downtown spaces, which record how long each car stays whether or not an officer passes by, showed fewer cars overstaying.",
    "Most drivers who used the app said that its text messages had often reminded them to return to their cars before their time ran out.",
    "The number of tickets written downtown fell the most on the blocks from which the largest numbers of parking officers had been moved.",
    "The number of parking payments made through the app rose steadily throughout the year after the app was first introduced downtown.",
    "Ticket counts depend on how many officers are looking, so only a record of overstaying that does not depend on officers separates fewer violations from fewer tickets. Drivers’ reports are not a record of what they did, and the block pattern points to enforcement.",
  ],
  [
    "evidence-text",
    "a",
    "In a widely cited study, bilingual children responded faster than children who spoke one language on a computer task. On each trial, the children pressed a key matching the direction of a central arrow while ignoring arrows on either side of it, which sometimes pointed the same way and sometimes the opposite way. The study included about two hundred children between the ages of eight and ten. Both groups made very few errors, so the researchers compared their speeds. They concluded that managing two languages strengthens attention control, the ability to ignore distracting information. Other researchers have noted that the bilingual children in the study also came from families with higher average incomes.",
    "Which finding, if true, would most directly weaken the researchers’ interpretation of their results?",
    "The bilingual children were faster by about the same margin on trials in which the side arrows pointed the same way as the central one.",
    "Bilingual children from families with lower incomes responded about as quickly on the task as bilingual children from wealthier families.",
    "Children who spoke one language and then learned a second one at school became faster on the task over the following two years.",
    "Bilingual children reported finding the task easier and more enjoyable than the children who spoke only one language reported finding it.",
    "Opposing side arrows provide the stronger test of ignoring conflicting information. An equal lead when the arrows agree suggests a general speed advantage rather than a specific advantage in attention control. The income finding weakens the proposed income confound; improvement after language learning is compatible with the claim but does not isolate it from development or practice.",
  ],
  [
    "evidence-text",
    "s",
    "Archaeologists have long debated why the residents of an ancient hilltop town built a massive stone wall around it. Both sides agree that it was built within a single generation. Some argue that the wall was meant to impress merchants arriving on the trade road that approached the town from the east. Others argue that it was meant to keep out raiders, who, records from neighboring towns suggest, usually traveled by river and came ashore at a landing west of the hill, out of sight of the road.",
    "Which finding, if true, would most directly support the second group’s argument?",
    "The wall was built thickest and highest along the western side of the hill, facing the river landing rather than the road.",
    "The stones on the eastern side of the wall were cut and fitted more carefully than those on any of the hill’s other sides.",
    "Building the wall would have required many thousands of days of labor, far more than any other project in the town did.",
    "Merchants’ accounts describe the wall as the first part of the town that travelers saw as they approached it on the road.",
    "A wall meant to impress would be grandest where visitors on the eastern road saw it; one meant for defense, strongest where raiders came ashore. Strength facing the hidden western landing fits only defense. The labor required fits either purpose.",
  ],
  [
    "inference",
    "a",
    "For years historians held that merchants in the port of Dunmore seldom wrote about their families during the 1700s, since few of the town’s surviving merchant letters mention spouses, children, or illness. Nearly all of those letters, however, survive only because they were filed as evidence in lawsuits over unpaid debts or lost cargo, and they were written by dozens of merchants over nearly a century. A recently catalogued collection of about two hundred letters kept by the Arden family mentions family matters in most of its letters. But the Ardens were unusual: Hester Arden ran the family’s business in Dunmore for decades while her husband was at sea, so the couple’s letters had to settle household and business questions together. Taken together, these points suggest that ___",
    INFER,
    "neither group of letters reliably shows how often a typical merchant in Dunmore wrote about family matters.",
    "the Arden letters show more accurately than the lawsuit letters how often Dunmore’s merchants wrote about family.",
    "Dunmore’s merchants wrote about family matters mostly when, like the Ardens, they ran businesses with their spouses.",
    "the courts probably chose to keep the lawsuit letters because those letters said little about family matters.",
    "Lawsuit letters were kept for their business content, so they may understate family talk; the Ardens’ arrangement made their letters unusually domestic. Neither collection represents a typical merchant, so neither settles the question.",
  ],
  [
    "inference",
    "s",
    "In 2010, divers surveying a river counted an average of 14 freshwater mussels per square meter of riverbed. When the survey was repeated in 2023 at the same sites, they counted an average of 9. Both surveys were carried out in late summer, when the river is at its lowest. The two surveys did not use quite the same method, however. In 2010, divers searched each square meter for five minutes; in 2023, they searched each one for ten minutes, and longer searches are known to turn up more of the small mussels that bury themselves in sand. No other differences between the two surveys’ methods have been identified. These points suggest that the number of mussels at the sites ___",
    INFER,
    "probably declined at least as much as the two surveys’ averages indicate, and perhaps by even more than that.",
    "probably declined less than the two surveys’ averages indicate, since the 2023 divers searched for longer.",
    "cannot be compared from 2010 to 2023, since the divers in the two surveys searched for different lengths of time.",
    "probably fell mainly among the small mussels that bury themselves in sand, which the 2010 divers were less likely to find.",
    "The longer 2023 search finds at least as many mussels as a five-minute search would, so a 2010-style count in 2023 would be 9 or fewer: the true decline is at least as large. A method difference whose direction is known does not make the counts useless.",
  ],
  [
    "inference",
    "s",
    "In 1901 a city passed a law requiring that every room in newly built apartment buildings have a window opening to the outside air. Reformers who campaigned for the law hoped it would reduce disease among the city’s poorest families. Builders complied with the law, and inspectors found few violations. In the years that followed, rents in the new buildings rose well above what most of those families could pay, and many of them moved instead into the cellars of older buildings, which the law did not cover. These developments suggest that ___",
    INFER,
    "the law may have improved new apartments without improving the housing of many of the families it was meant to help.",
    "the reformers intended the law to raise rents in new buildings so that fewer poor families would live in crowded rooms.",
    "the windows that the law required did little to improve the health of the people who lived in the new apartment buildings.",
    "the cellars of older buildings were healthier places to live than the new apartment buildings were, despite lacking windows.",
    "The new buildings met the standard, but rising rents pushed many poor families into cellars outside the law, so those families may not have gained. Nothing shows that the reformers wanted higher rents, that the windows failed, or that cellars were healthier.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nScholar Nadia Fenwick argues that late-nineteenth-century British readers had grown tired of very long novels. Her evidence comes from the lending records of circulating libraries, which show that subscribers borrowed one-volume novels far more often in the late 1890s than in earlier decades, when most new novels were published in three volumes.\n\nText 2\nLibraries of that era typically charged subscribers according to how many volumes they could borrow at once, so a three-volume novel used up as much of a subscription as three separate books. In 1894 the largest libraries stopped buying three-volume editions altogether, and publishers soon issued nearly all new novels in a single volume, often with no reduction in the number of pages.",
    "Based on the texts, how would the author of Text 2 most likely respond to Fenwick’s use of the lending records?",
    "The records may reflect how libraries charged for and bought novels more than any change in how long readers wanted novels to be.",
    "The records show that readers preferred one-volume novels, but mainly because those novels were shorter than three-volume ones.",
    "The records are unreliable, since libraries did not record whether subscribers actually finished the novels that they borrowed.",
    "The records support Fenwick, since readers chose one-volume novels as soon as libraries began charging subscribers by the volume.",
    "Per-volume charges made three-volume novels costly to borrow, and after 1894 libraries stopped buying them while novels came out in one volume without getting shorter. The shift in borrowing may reflect cost and supply rather than a taste for shorter books.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nPaleontologists studying a fossilized feather from a small dinosaur found microscopic structures called melanosomes, which in living birds contain pigment, and examined several hundred of them from different parts of the feather. In living birds, long, narrow melanosomes produce black feathers, while round ones produce reddish-brown feathers. Because the fossil’s melanosomes are long and narrow, the team concluded that the feather was black.\n\nText 2\nBiologist Inés Calvo heated modern feathers under high pressure to imitate the conditions of fossilization. All the melanosomes shrank, but round ones shrank more in width than in length, so that they became longer and narrower relative to their width. Melanosomes that started out long and narrow kept roughly the same shape.",
    "Based on the texts, how would Calvo (Text 2) most likely respond to the team’s conclusion in Text 1?",
    "She would say that the fossil’s long, narrow melanosomes could have come from a feather that was originally reddish-brown.",
    "She would say that the team’s conclusion is supported, since long, narrow melanosomes keep their shape when they fossilize.",
    "She would say that heat and pressure destroy the pigment in melanosomes, so the feather’s original color cannot be known.",
    "She would say that the fossil’s melanosomes are too small to have come from a living feather of either black or brown.",
    "Round melanosomes, which make reddish-brown feathers, become relatively longer and narrower under heat and pressure, so narrow fossil melanosomes need not have started narrow. That narrow ones keep their shape does not rule this out.",
  ],
  [
    "central",
    "s",
    "Many nineteenth-century engineers believed that diseases such as cholera spread through foul-smelling air rising from waste. That belief was wrong: cholera spreads mainly through drinking water contaminated by waste. Yet the sewer systems these engineers built to carry waste, and its smell, away from city streets also kept waste out of the wells and rivers from which residents drew water. Over the following decades, cities across Europe and North America built similar systems. Historian Lucia Ferrante argues that the steep fall in cholera deaths that followed owed a great deal to these sewers.",
    MAIN,
    "Ferrante holds that sewers built for a mistaken reason still helped reduce cholera by keeping waste out of drinking water.",
    "Ferrante holds that the engineers’ theory about foul air was partly correct, since the sewers they built did reduce cholera.",
    "Ferrante holds that engineers built sewers mainly to protect the wells and rivers from which city residents drew their water.",
    "Ferrante holds that cholera deaths fell mainly because cities cleaned their water supplies, not because they built sewers.",
    "The engineers’ theory was wrong, but the sewers kept waste out of drinking water, so they helped anyway. A good result does not make the theory right, and protecting water was an effect, not the purpose.",
  ],
];

const literary: V8Row[] = [
  [
    "inference",
    "s",
    "In Mara Okafor’s novel The Salt Year, the narrator insists that she remembers the summer of her father’s illness exactly; she was twelve that year, and the novel, which critics have praised for its vivid sense of place, covers only those few months. Yet she reports, word for word, conversations held in rooms that she says she never entered. Okafor’s surviving drafts show that she revised the novel for six years and corrected even small errors in dates and place names, but she left these passages unchanged in every draft. These details suggest that ___",
    INFER,
    "Okafor meant for readers to question how reliable the narrator’s account of that summer is.",
    "the narrator meant for readers to see that her account of that summer was largely invented.",
    "Okafor did not notice that the narrator could not have heard some of the conversations.",
    "Okafor based the narrator’s account of that summer on her own memories of her own father.",
    "Okafor fixed small errors yet kept conversations the narrator could not have heard, so the gaps are deliberate on the author’s part. Nothing shows the narrator herself intends readers to doubt her, or that the story is Okafor’s own.",
  ],
  [
    "central",
    "s",
    "Years after leaving, Ines returns to the town where she grew up. She had braced herself for the river to seem smaller; everyone said that the places of childhood shrink. Standing on the bridge, she found that it did. The water she remembered as wide and loud now slid past quietly, a stone’s throw across. She smiled at her own memory, which had made a giant of an ordinary stream. Then she noticed the new concrete wall along the far bank, and the strip of lawn and benches behind it, where the shallows and reed beds used to be.",
    MAIN,
    "Ines assumes her memory has exaggerated the river until she sees evidence that the river itself has been narrowed.",
    "Ines realizes that her childhood memory of the river was inaccurate, just as she had been warned that it would be.",
    "Ines regrets that the town has replaced the river’s shallows and reed beds with a concrete wall and a strip of lawn.",
    "Ines finds that the town has changed so much since her childhood that she no longer recognizes the river she knew.",
    "Ines first credits the shrinking to memory, as she was warned; the wall and lawn where the shallows were show that the river was in fact narrowed. Her feelings about the change and any wider change in the town are not stated.",
  ],
];

/**
 * Variety supply: the literary structure slot exhausts its pool late in a 24-test group, which
 * accounted for a quarter of the test-12 repeats. Six original passages widen it.
 */
const supply: V8Row[] = [
  [
    "structure",
    "s",
    "Every morning for forty years, Tomas had unlocked the bakery at four, lit the ovens, and set out the same six trays in the same order. His daughter, who would take over the shop in the spring, kept suggesting changes: a new oven, a later opening, a menu of pastries he could not pronounce. He listened, nodded, and changed nothing; his customers, most of whom had known him for decades, never asked for anything new. On his last morning, though, he arrived at four as usual and lit the ovens, and then he sat down at the small table by the window and waited, the trays still stacked and empty, for her to come in and decide what they should hold.",
    "Which choice best describes the overall structure of the text?",
    "It presents a long-held routine and a refusal to alter it, then shows the character leaving part of it for another to finish.",
    "It presents a long-held routine, then explains why the character believes his daughter’s proposed changes are mistaken.",
    "It contrasts a father’s and a daughter’s working habits, then shows the daughter coming to adopt her father’s methods.",
    "It presents a long-held routine, then shows the character giving it up entirely because he can no longer keep it up.",
    "Tomas keeps every step for forty years and rejects each suggestion; on the last morning he does the first steps, then leaves the empty trays for his daughter to fill. No reasons are given, the daughter does not adopt his ways, and he does not abandon the routine entirely.",
  ],
  [
    "structure",
    "s",
    "Rain had been falling on the village for nine days. On the first day, the children ran out to splash in the lanes; on the third, the farmers gathered at the inn to complain about their fields; by the sixth, even the inn was quiet, and people spoke of the river in low voices. On the ninth morning, Ada’s grandmother opened the shutters, looked at the gray sky for a long while, and began, without a word, to carry the family’s chairs and blankets up to the attic.",
    "Which choice best describes the overall structure of the text?",
    "It traces how the villagers’ response to the rain changes over several days, then focuses on one character’s silent preparations.",
    "It describes the rain’s effects on the village’s fields, then explains why the river is expected to flood on the following day.",
    "It contrasts the children’s and the farmers’ views of the rain, then reveals which of those views Ada’s grandmother shares.",
    "It describes a celebration held during the rain, then shows how one character’s growing fears bring the celebration to an end.",
    "The days move from play to complaint to quiet worry, and the last sentence turns to the grandmother carrying belongings upstairs without speaking. No flood forecast, shared view or celebration appears.",
  ],
  [
    "structure",
    "s",
    "The letter arrived on a Tuesday, addressed in her brother’s careful handwriting, and Mira did not open it. Her brother had not written to her in nine years. She propped it against the sugar bowl, where it stayed, untouched, through breakfast and supper and the long evening after. On Wednesday she moved it to the windowsill so that she could read the address in better light. On Thursday she dusted it and set a small vase of garden flowers beside it. On Friday, when a neighbor asked whether there had been any news from the city, Mira said that there had been, that it was good news, and that she would tell her all about it soon.",
    "Which choice best describes the overall structure of the text?",
    "It follows a character’s daily handling of an unopened letter, then shows her claiming that it contains good news.",
    "It describes a letter’s arrival, then explains why the character is afraid of the news that her brother has sent.",
    "It contrasts a character’s patience with a neighbor’s curiosity, then reveals what the letter actually contained.",
    "It describes a character’s repeated attempts to read a letter, then shows her sharing its good news with a neighbor.",
    "Each day Mira moves or tends the sealed letter without opening it, and at the end she claims its news is good without knowing its contents. Her fear is never explained, the contents are never revealed, and she never tries to read it.",
  ],
  [
    "structure",
    "s",
    "For most of the concert, from her seat in the tenth row, Ruth watched the conductor rather than the players: the lift of his left hand before the horns came in, the slight bow of his head when the strings grew quiet. She had played under him for eleven years, until she retired in the spring, and knew each gesture before he made it. The program was one she could have hummed from memory, but she did not try to follow the music; she followed him. In the last movement, though, he lowered both hands and simply listened, and the orchestra, with no one to follow, played on exactly as he had taught them. Ruth, seated that night among the audience, found that she had stopped watching him at all.",
    "Which choice best describes the overall structure of the text?",
    "It details a character’s habit of watching a conductor’s gestures, then shows the habit lapsing once the orchestra plays on without them.",
    "It details a character’s years of playing under a conductor, then explains why she has now decided to leave the orchestra for good.",
    "It contrasts a conductor’s gestures with the orchestra’s playing, then shows the orchestra losing its way once he stops conducting.",
    "It details a character’s habit of watching a conductor’s gestures, then shows her growing anxious once he stops making them at all.",
    "Ruth follows every familiar gesture until the conductor stops and the orchestra plays on as taught; then she stops watching him. No reason for leaving, no mistake and no anxiety appears.",
  ],
  [
    "structure",
    "s",
    "The map of the county that hung in Professor Lindqvist’s office was a century old, and visitors often pointed out its errors: a lake drawn twice its true size, a road that had never been built, a village placed on the wrong side of the river. Lindqvist would agree with each correction and then ask the visitor to look again. She had bought the map at an estate sale as a student, and for years she, too, had thought of it as a curiosity. The oversized lake, she explained, showed where the mapmaker’s employer owned land; the road, a plan that the county had later abandoned; the misplaced village, the side of the river on which its people had once paid their taxes.",
    "Which choice best describes the overall structure of the text?",
    "It lists apparent errors in an old map, then reinterprets each one as a record of something other than the shape of the land.",
    "It lists errors in an old map, then explains how the professor and her visitors worked together to correct each one of them.",
    "It describes an old map’s errors, then argues that maps made a century ago were generally less accurate than modern maps.",
    "It describes an old map’s errors, then explains why the mapmaker set out to mislead the people of the county about their land.",
    "The visitors’ corrections are granted, then each error is reread as evidence of ownership, plans or taxes. No correcting, general comparison or intent to mislead everyone appears; only the lake hints at the employer’s interest.",
  ],
  [
    "structure",
    "s",
    "At the auction, the bidding for the painted chest began slowly. A dealer offered a modest sum; a collector raised it; the room settled into the polite rhythm of a sale that would soon be over. Then an elderly man near the back, who had not bid on anything all morning, raised his card and kept it raised, without looking at the auctioneer, while the price climbed past anything the chest could be worth. When the hammer fell, he lowered the card, folded his hands, and asked one of the attendants whether the initials carved inside the lid were still there.",
    "Which choice best describes the overall structure of the text?",
    "It shows an ordinary sale interrupted by one bidder’s persistence, then hints at a personal reason for his interest in the chest.",
    "It shows a sale interrupted by one bidder’s persistence, then explains that he had carved the initials inside the chest himself.",
    "It contrasts a dealer’s and a collector’s ways of bidding, then shows both of them losing the chest to a stranger at the back.",
    "It shows an ordinary sale, then reveals that the chest was worth far more than anyone in the room had realized at the start.",
    "A routine sale is broken by the man’s unwavering bid, and his question about the initials suggests a personal tie without stating it. The text never says he carved them, and the price exceeds the chest’s worth.",
  ],
];

export const V18_LITERARY_SUPPLY = v8Items("literary-supply", supply, "v18");

export const V18_EXEMPLAR_ENGLISH = [
  ...v8Items("exemplar", rows, "v18"),
  ...v8Items("literary-exemplar", literary, "v18"),
];
