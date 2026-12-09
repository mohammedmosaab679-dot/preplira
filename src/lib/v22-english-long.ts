import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v22 English, "long" group (round 5): nine original reading rows of 110-150 words (and one
 * Words in Context row near 90, the house limit for that type), because
 * 45.8% of hard Module 2 passages were under 60 words and none reached 150. Each needs two or more
 * linked steps; every wrong choice uses a real detail of the passage in the wrong role, and hedging
 * is the same across a row's choices. No row turns on who chose a treatment or on groups that
 * already differed (the v22 design ideas). Difficulty labels are proposals for Codex to review.
 */
const WORDS = "Which choice completes the text with the most logical and precise word or phrase?";
const MAIN = "Which choice best states the main idea of the text?";
const INFER = "Which choice most logically completes the text?";
const OVERALL = "Which choice best describes the overall structure of the text?";
const PURPOSE = "Which choice best states the main purpose of the text?";

const rows: V8Row[] = [
  [
    "words",
    "a",
    "In the 1930s, botanist Ilse Marenko carefully catalogued the lichens on the gravestones of one Harz churchyard. For decades her notebooks were treated as a curiosity. When ecologist Tomas Rieder resurveyed the stones in 2019, he found that because every stone carried a carved date, Marenko had also recorded how long each species took to colonize bare rock, a span no new experiment could match. Her survey became ___ resource for measuring colonization rates: designed for another purpose, it now serves this one better than any study designed for it.",
    WORDS,
    "an unplanned",
    "an outdated",
    "a deliberate",
    "a redundant",
    "Marenko recorded the stones for another purpose, yet their carved dates now let Rieder measure colonization rates, so her survey became an unplanned resource. Outdated fits the decades her notebooks were a curiosity, but the text says they now serve better than any new study; deliberate fits her careful cataloguing, but she designed the survey for another purpose; and redundant fits the resurvey of the same stones, but no experiment today could replace her records.",
  ],
  [
    "central",
    "a",
    "For decades, the Ashwell Fen reserve cut its reed beds every winter, on the assumption that the bearded reedlings nesting there need young, dense reeds. When budget cuts ended the cutting in 2011, wardens expected the birds to decline. Instead, nest counts held steady for six years and then rose. Ecologist Farah Odum, comparing old survey maps, noticed that the cutting had always been done by tractor, which compacted the waterlogged soil along the reed margins, while the uncut margins had slowly turned into the shallow, flooded ground where reedlings find most of their insect prey. She now argues that the reserve's management had been helping the reeds the birds nest in while harming the ground where they feed, and that the cutting itself may have mattered less than how it was carried out.",
    MAIN,
    "Odum suggests that the winter cutting may have hurt the reedlings mainly by damaging their feeding ground, through how it was done.",
    "Odum's maps suggest that bearded reedlings may not need young, dense reeds and can nest equally well in older beds.",
    "Ending the winter cutting seems to have caused an immediate rise in reedling numbers, which surprised the reserve's wardens.",
    "Odum suggests that the reserve should probably resume its winter cutting of the reeds but carry it out by hand rather than by tractor.",
    "Odum keeps the idea that cutting helped the nesting reeds but finds that the tractors compacted the margins where reedlings feed, so the method of cutting may have mattered more than cutting itself. She never says the birds can do without young reeds; nest counts held steady for six years before rising, so the rise was not immediate; and she draws no recommendation about hand cutting.",
  ],
  [
    "inference",
    "a",
    "Mosaics in the villas of Roman North Africa often show fish in remarkable detail, and some historians have used them to reconstruct which fish were caught along the coast. Archaeologist Nadia Benhassi urges caution. Comparing the mosaics with fish bones excavated from the same villas, she found that the bones came overwhelmingly from small, cheap species such as sardines, while the mosaics mostly depict large, prized fish such as grouper and red mullet, which appear only rarely among the bones. Benhassi points out that the mosaics were commissioned to impress guests and that the workshops copied the same designs from villa to villa. If her reading is correct, a historian who relied on the mosaics alone to study the local catch would most likely ___",
    INFER,
    "overstate how often large, prized fish were caught and eaten along that coast.",
    "underestimate how many different kinds of fish lived along the coast in Roman times.",
    "identify the most common fish correctly but misjudge how they were prepared for guests.",
    "conclude that sardines were the fish that villa owners most liked to serve their guests.",
    "The bones show that villa households mostly ate small, cheap fish, while the mosaics show prized fish meant to impress, so the mosaics would make prized fish seem far more common in the catch than they were. The text says nothing about how many species lived there; the mosaics would not identify the most common fish correctly, since sardines dominate the bones but not the images; and sardines hardly appear in the mosaics, so the mosaics could not suggest they were favored.",
  ],
  [
    "inference",
    "a",
    "In the mountain villages of the Vallemaggia, older residents use two words for snow: one for snow that is falling and one for snow already lying on the ground. Linguist Corrado Fasel recorded speakers there in 1978 and again in 2016. In 1978, speakers of every age used both words. In 2016, speakers under forty used only the word for falling snow, applying it to both; yet when Fasel showed them photographs, they described lying snow with phrases such as “old snow” or “snow on the roofs.” Fasel notes that in the years between his visits, the small farms, where lying snow decided when animals could be moved, gave way to commuting jobs in the valley towns. Fasel's findings suggest that the younger speakers ___",
    INFER,
    "still notice lying snow but, without the farm work that depended on it, no longer keep a separate word for it.",
    "cannot see any difference at all between snow that is still falling and snow that is already lying on the ground.",
    "took up the word for falling snow from the commuters they work alongside in the valley towns.",
    "use the word for lying snow when speaking with older residents but not when speaking with one another.",
    "Younger speakers still describe lying snow when shown photographs, so they notice the difference, and the farm work that made lying snow important has gone, which explains why the separate word fell out of use. Their descriptions of the photographs show they can see the difference; nothing says the word came from valley commuters, who would have used it already; and Fasel recorded no change in usage depending on whom they spoke with.",
  ],
  [
    "structure",
    "a",
    "Glassblowers in eighteenth-century Murano guarded their methods, and historians long assumed that the period's famous red glass was colored with gold, as later recipes describe. Chemist Elena Varga analyzed fragments from a Murano workshop dump and found copper but no detectable gold. Rather than simply declaring the historians wrong, Varga melted test batches with each metal. The copper batches matched the fragments' color only when the furnace was starved of air, a condition the surviving workshop accounts describe as a fault to be avoided. Varga therefore proposes that the red came from copper under conditions the glassblowers produced on purpose but recorded as an accident, perhaps to mislead rivals who might read the accounts, and that the gold recipes belong to a later period.",
    OVERALL,
    "It gives an assumption about an old technique, reports evidence against it, describes a test that explains the evidence, and revises the account.",
    "It describes a disagreement between two chemists, presents the evidence that each relied on, and explains why neither position can yet be confirmed.",
    "It introduces a secret technique, explains how it was rediscovered from workshop accounts, and argues that those accounts are a reliable record.",
    "It reports a chemical analysis of glass fragments, questions the accuracy of that analysis, and calls for a new excavation of the workshop dump.",
    "The text gives the gold assumption, Varga's finding of copper without gold, her test batches showing how copper gives the color, and her revised account of the technique. Only one chemist appears, and her account is not left unresolved; she treats the workshop accounts as possibly misleading rather than reliable; and she builds on her analysis rather than questioning it.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nUrban planners have long held that adding a lane to a congested highway brings only brief relief: within a few years, traffic grows to fill the new space, as drivers who had avoided the road at peak hours return to it. Studies of dozens of metropolitan regions have found that miles driven rise roughly in proportion to lane miles added.\nText 2\nTransport economist Kofi Mensah agrees that new lanes fill up but disputes what follows. In his study of freight corridors, much of the added traffic consisted of trucks rerouted from slower parallel roads, where accidents and noise then declined. A widened highway can be as congested as before, he argues, while the region as a whole is better served, so a full lane is not by itself evidence that the project failed.",
    "Based on the texts, how would Mensah (Text 2) most likely respond to the planners' view in Text 1?",
    "He would accept that new lanes attract enough traffic to fill them but deny that this alone shows the lanes were not worthwhile.",
    "He would argue that new lanes attract less traffic than the planners claim, at least on corridors used mainly by freight trucks.",
    "He would agree that new lanes rarely benefit a region, since congestion on the widened highway soon returns to its earlier level.",
    "He would argue that the planners' studies counted trucks as passenger cars and so overstated the growth in the miles driven.",
    "Mensah grants that new lanes fill up, which is the planners' finding, but argues that rerouted trucks made parallel roads safer and quieter, so a full lane does not prove failure. He agrees the lanes fill, so he does not claim they attract less traffic; he says the region is better served, not rarely helped; and he never questions how the planners' studies counted vehicles.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nThe nineteenth-century poet Ada Linsey is usually read as a poet of solitude. Her best-known poems describe long walks alone on the moors, and critics have taken her refusal of literary society, recorded in letters declining invitations to London, as the key to her work.\nText 2\nRecently catalogued letters complicate that picture. For thirty years Linsey corresponded with a circle of women naturalists, exchanging specimens and drafts; several poems first appeared in those letters, with notes naming the plants mentioned in them. Scholar Meera Joshi argues that the “solitary” walks were collecting trips made for that circle. Joshi does not deny that Linsey avoided London; she argues that critics mistook a withdrawal from one kind of society for a withdrawal from society altogether.",
    "Based on the texts, how would Joshi (Text 2) most likely respond to the critics' view described in Text 1?",
    "She would agree that Linsey declined London's literary society but argue that critics wrongly took this as a rejection of all company.",
    "She would argue that the letters declining London invitations were misdated and actually belong to a much later period of Linsey's life.",
    "She would argue that Linsey wrote her poems about the moors mainly for publication in the literary journals of London.",
    "She would agree that solitude is the key to Linsey's work but argue that it came from her scientific rather than her literary interests.",
    "Joshi accepts that Linsey avoided London, as the critics say, but shows through the naturalists' letters that the walks served a circle of friends, so the critics mistook one withdrawal for total solitude. Joshi raises no doubt about the dates of the letters; the poems first appeared in letters to naturalists, not in London journals; and Joshi rejects solitude as the key rather than finding a new source for it.",
  ],
  [
    "evidence-text",
    "a",
    "Many songbirds sing more loudly in cities, and biologists have generally explained this as a response to traffic noise: a bird must raise its volume to be heard over the rumble of engines. Ornithologist Laila Fenner suspects that for great tits, pitch matters more than volume. Traffic noise is concentrated at low frequencies, and she notes that urban great tits sing notes that are both louder and higher than those of forest birds. If birds are mainly moving away from the frequencies that traffic occupies, Fenner reasons, then raising pitch alone should make a song audible, and the rise in volume may be a side effect, since higher notes are easier for a small bird to produce loudly.",
    "Which finding, if true, would most directly support Fenner's hypothesis?",
    "Urban great tits' high notes, played near roads at forest-bird volume, drew as many replies from other tits as their louder songs did.",
    "Urban great tits sang more loudly on weekdays, when traffic was heaviest, than they did on weekends, when the roads were much quieter.",
    "Forest great tits moved to a city park began singing more loudly than before within a few weeks of arriving there.",
    "Recordings showed that city traffic noise covers the same range of frequencies as the lowest notes of forest great tits.",
    "If high notes at ordinary volume are heard as well as loud ones near traffic, pitch alone makes songs audible and the extra volume adds little, which is Fenner's claim. Louder songs on busy weekdays fit the usual volume explanation; birds singing louder after a move shows only that volume changes; and the overlap of traffic with low notes is the background both explanations share, not a test between them.",
  ],
  [
    "evidence-text",
    "a",
    "Kelp forests off eastern Tasmania have shrunk by more than 90 percent since the 1950s. Marine ecologist Ravi Kumaran attributes most of the loss to warming water, which carries few nutrients, rather than to the sea urchins that graze on kelp, whose numbers have also risen. Urchins, he argues, are mainly a consequence of the decline: they flourish on bare rock once kelp has thinned, but they rarely clear a healthy forest. To test this view, his team followed 40 reef sites for ten years, recording water temperature, nutrient levels, urchin density, and kelp cover each spring at sites on the open coast and in sheltered bays that stay cooler, and compared the order in which changes appeared at each site.",
    "Which finding from the team's survey, if true, would most directly weaken Kumaran's argument?",
    "At sites where the water stayed cool and rich in nutrients, kelp cover still fell sharply in the years after urchin numbers rose.",
    "Kelp cover fell fastest at the sites where the water warmed most, and urchins became common there only after the cover had thinned.",
    "Urchin density was highest at the sites with the least kelp cover and lowest at the sites where the kelp forests remained dense.",
    "Nutrient levels fell at nearly all of the sites during the ten years, by different amounts at different sites.",
    "Kumaran says urchins rarely clear a healthy forest, so kelp collapsing after urchins arrived where water stayed cool and rich in nutrients would show urchins causing loss without warming. Fast loss where water warmed most, with urchins arriving afterward, supports him; more urchins where kelp is sparse fits either order of events; and falling nutrients everywhere is consistent with his view.",
  ],
  [
    "structure",
    "a",
    "In 1912 the city of Halvorsen ordered every new building on its harbor front to be faced in pale limestone, and visitors today often praise the district's unity of style. Architectural historian Sanne Okafor found that the ordinance had little to do with taste. Insurers of the period charged lower premiums for stone than for timber, and the harbor front had burned twice in twenty years; the limestone was simply the cheapest stone the city's quarries could supply. Okafor does not argue that the district is less beautiful for this. She argues that its uniformity records a decision about fire risk and cost, and that historians who read it as a statement of civic identity are explaining a choice that no one at the time described in those terms.",
    PURPOSE,
    "To present a historian's account tying a district's uniform look to fire risk and cost rather than taste or civic identity.",
    "To argue that the harbor district is less beautiful than visitors assume once the history of its building ordinance is known.",
    "To explain how the city's insurers came to require limestone rather than timber for every building on the harbor front.",
    "To describe how the stone from Halvorsen's quarries shaped the style of buildings throughout the city in the early 1900s.",
    "The text reports Okafor's finding that the limestone rule answered fire risk and quarry costs, and her objection to reading the district as a statement of civic identity. She explicitly does not call the district less beautiful; the city, not the insurers, required the stone, and insurers only charged less for it; and the text concerns the harbor front, not buildings throughout the city.",
  ],
];

export const V22_LONG_ENGLISH = v8Items("long", rows, "v22");

const TRANSITION = "Which choice completes the text with the most logical transition?";

/**
 * Round 6, "mid" group: six original rows for two skills whose hard Module 2 passages run short
 * and whose pools are small (Transitions 76% under 60 words, Words in Context 50%). Rewritten in
 * round 7 after Codex's review: rows 2, 3 and 5 had a distractor in the key slot, and the word
 * rows defined their answer after a colon. Now each transition sits after a sentence that opens
 * with a concession, so the tempting choice fits only that sentence's first clause; each word
 * needs facts from two or three sentences, and one distractor fits only the nearest sentence.
 * Passages run 60-90 words. Labels are proposals for Codex.
 */
const midRows: V8Row[] = [
  [
    "transition",
    "a",
    "Histories of Carrow credit an 1888 flood map by engineer Edwin Hale with persuading the council to build its river wall. Council minutes transcribed by historian Ruth Abara, however, record the vote for the wall in March 1887, more than a year before Hale's survey. Abara grants that the map was later hung in the council chamber and reprinted in town guides, but none of those reprints appeared before 1900. ___ the map cannot have shaped the council's decision; its role as the wall's cause was assigned only in hindsight.",
    TRANSITION,
    "Thus,",
    "Nevertheless,",
    "Similarly,",
    "For instance,",
    "The vote in 1887 came before Hale's 1888 survey, and the map's fame began only after 1900, so the last sentence is a conclusion drawn from both facts: “Thus.” Nevertheless answers only the granted point that the map was displayed and reprinted, but the sentence's main clause dates that fame after 1900, which supports the conclusion; similarly would add a parallel case rather than a result; and for instance would make the conclusion an example of the reprints.",
  ],
  [
    "transition",
    "a",
    "Most studies of the desert tortoise follow adults, because hatchlings are too small to carry radio tags. Biologist Imani Okoro instead dusted hatchlings with fluorescent powder and followed their glowing trails at night. The powder glowed clearly on open sand, but it wore off within three days and vanished under the shrubs where hatchlings shelter, so each trail was short and full of gaps. ___ those partial trails showed hatchlings traveling up to forty meters in a single night, far more than biologists expected of animals so small.",
    TRANSITION,
    "Even so,",
    "In fact,",
    "Consequently,",
    "Likewise,",
    "The sentence before the blank concedes that the powder worked on open sand, but its main point is a limit: the trails were short and full of gaps. The last sentence reports a striking finding despite that limit, so “Even so” fits. In fact would strengthen the point before it, but a finding of long travel does not strengthen the gaps; consequently would make the gaps the cause of the finding; and likewise would present the finding as another limit.",
  ],
  [
    "transition",
    "a",
    "Composer Lidia Varga wrote her first symphony for eighty players, but her town's only orchestra had twenty-six. She rewrote the work for the players she had, giving the horn lines to clarinets and dividing the strings into solo parts. Several players complained that the solo parts were exhausting; still, critics praised the reduced version's clarity, and the orchestra's director asked Varga for a new work every season. ___ every symphony she wrote afterward was planned for twenty-odd players from the start rather than cut down from a larger score.",
    TRANSITION,
    "Accordingly,",
    "Nonetheless,",
    "By comparison,",
    "Granted,",
    "Varga's only local orchestra had twenty-six players, and its director asked her for a new work every season after critics praised the reduced symphony, so writing for a small orchestra from the start follows from both facts: “Accordingly.” Nonetheless answers only the players' complaints, but the sentence turns on the praise and the request; by comparison would set her later symphonies against the first rather than present them as a result; and granted would concede a point, though this sentence is the text's main claim.",
  ],
  [
    "words",
    "a",
    "Surveyors once mapped the Hallam marsh by walking it at low tide each July, and their maps show channels that seemed fixed for decades. Drone images taken every month since 2018 tell a different story. The channels drift several meters through autumn and winter, then settle back into their July courses by early summer, so a surveyor working this July would draw much the same map. The older maps were not wrong, ecologist Pere Vidal argues, but they were ___.",
    WORDS,
    "incomplete",
    "outdated",
    "inaccurate",
    "careless",
    "The maps record only July, and the drone images show channels that move through the rest of the year, so the maps were right about what they showed but incomplete. Outdated fits the contrast between old maps and new drone images, but the channels return to their July courses and a survey today would match the old maps; inaccurate contradicts “not wrong”; and careless would fault the surveyors' work, which the text never criticizes.",
  ],
  [
    "words",
    "a",
    "When the Tessaly glassworks closed in 1924, its account books were sold as scrap paper, and historians assumed its records were lost. In 2021 a conservator restoring a village church found pages from the books lining the backs of its painted panels. Each page had been trimmed to fit a frame, so many entries break off mid-line, though the columns that remain are clear. The surviving record is thus ___, yet historian Ada Kemp has already used it to date the firm's shift from bottles to window glass.",
    WORDS,
    "fragmentary",
    "intact",
    "indecipherable",
    "decorative",
    "The trimmed pages leave entries broken off mid-line, yet the clear columns that remain let Kemp date the firm's shift, so the record is fragmentary: partial but usable. Intact contradicts the trimming; indecipherable fits the broken entries but not the clear columns Kemp has read; and decorative fits the pages' place behind painted panels, which describes how they survived rather than what they are as a record.",
  ],
  [
    "words",
    "a",
    "Archaeologists have read the narrow, southeast-facing doorways of the Kerrow ridge roundhouses as evidence of a sunrise ritual. Excavator Mona Sesay points to a second settlement in the sheltered valley below, built by the same community in the same century, where the doorways are just as narrow but face every direction. On the exposed ridge, she notes, southeast is the only direction shielded from the prevailing wind. In her view, the ridge doorways' shared orientation was essentially ___.",
    WORDS,
    "practical",
    "symbolic",
    "defensive",
    "accidental",
    "A ritual would have shaped the same community's valley doorways too, yet those face every direction; on the ridge, southeast is the one direction out of the wind, so the shared orientation answered a need: it was practical. Symbolic is the ritual reading that the valley settlement undercuts; defensive fits the narrow doorways, but narrowness is shared by both settlements and does not explain direction; and accidental fits the valley's varied doorways but not the uniform ridge.",
  ],
];

export const V22_MID_ENGLISH = v8Items("mid", midRows, "v22");
