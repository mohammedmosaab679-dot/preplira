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
 * Round 6, "mid" group: six original rows of 60-90 words for two skills whose hard Module 2
 * passages run short and whose pools are small (Transitions 76% under 60 words, Words in Context
 * 50%). Each needs two linked steps, and every wrong choice fits one detail of the passage. A
 * Form row and a fourth transition row were tried and dropped: either one reshuffled selection
 * enough to take the English Module 2 advanced lock below 90%. Labels are proposals for Codex.
 */
const midRows: V8Row[] = [
  [
    "transition",
    "a",
    "Archivists at the Leland Museum assumed that its whaling logs had been donated by a single captain's family, since every volume bore the same bookplate. A conservator examining the bindings, however, found three styles of stitching, each typical of a different decade. The bookplate, she realized, had been added when the museum rebound the logs in 1931. ___ the logs may have come from several families, and the single donor in the catalog reflects the rebinding rather than the gift.",
    TRANSITION,
    "Thus,",
    "Nevertheless,",
    "Similarly,",
    "In contrast,",
    "Once the bookplate is dated to the 1931 rebinding, it no longer shows who gave the logs, and the three stitching styles point to several sources, so the last sentence is a conclusion drawn from the one before it: “Thus.” Nevertheless would set the conclusion against the rebinding that supports it; similarly would add a parallel case rather than a result; and in contrast would oppose the last sentence to the conservator's finding, though it follows from that finding.",
  ],
  [
    "transition",
    "a",
    "Most studies of the desert tortoise follow adults, because hatchlings are too small to carry radio tags. Biologist Imani Okoro tried another method: she dusted hatchlings with a harmless fluorescent powder and followed their trails at night with ultraviolet lamps. The powder wore off within three days, so she could follow each hatchling only briefly. ___ those three days revealed something no study of adults could: hatchlings traveled up to forty meters a night, much farther than biologists had thought animals so small could go.",
    TRANSITION,
    "Even so,",
    "For this reason,",
    "Likewise,",
    "In short,",
    "The sentence before the blank names a limit of Okoro's method, three days of tracking, and the next sentence reports what the method found despite that limit, so “Even so” fits. For this reason would make the short tracking period the cause of the finding; likewise would present the finding as another limit like the first; and in short would sum up the earlier sentences, though the finding is new information.",
  ],
  [
    "transition",
    "a",
    "Composer Lidia Varga wrote her first symphony for an orchestra of eighty players, but the only orchestra in her town had twenty-six. Rather than wait for a larger ensemble, she rewrote the work for the players she had, giving the horn lines to clarinets and dividing the strings into solo parts. Critics who heard the reduced version praised its clarity above all. ___ Varga never returned to the original score, and every symphony she wrote afterward was planned for a small orchestra from the start.",
    TRANSITION,
    "Nonetheless,",
    "Accordingly,",
    "By comparison,",
    "For example,",
    "Critics praised the clarity of the small version, and Varga then kept to small orchestras for good, a choice that follows from that praise, so “Accordingly” fits. Nonetheless would mean she abandoned the original despite the praise, though the praise was for the version she kept; by comparison would set her later symphonies against the critics' response rather than present them as a result; and for example would treat her later practice as an instance of the critics' praise.",
  ],
  [
    "words",
    "a",
    "Surveyors once mapped the Hallam marsh by walking it at low tide each summer, and their maps show channels that seemed fixed for decades. Drone images taken every month since 2018 tell a different story: the channels shift by several meters between seasons and return to their old courses each spring. The older maps were not wrong, ecologist Pere Vidal argues, but they were ___: each recorded a single summer moment of a pattern that changes all year.",
    WORDS,
    "outdated",
    "incomplete",
    "inaccurate",
    "careless",
    "Vidal says the maps were right about what they showed but captured only one summer moment of a year-round pattern, so they were incomplete. Outdated fits the contrast between old maps and new drone images, but the channels return to their old courses each spring, so the maps still show the summer pattern; inaccurate contradicts “not wrong”; and careless would fault how the surveyors worked, which the text never criticizes.",
  ],
  [
    "words",
    "a",
    "When the Tessaly glassworks closed in 1924, its account books were sold as scrap paper, and historians assumed its records were lost. In 2021 a conservator restoring a village church found that pages from the books had been used to line the backs of its painted panels. The pages are stained and trimmed to fit the frames, but their columns of sales can still be read. What survives of the glassworks' records is therefore ___: too trimmed to show every sale, yet far more than historians believed remained.",
    WORDS,
    "fragmentary",
    "intact",
    "inconsequential",
    "decorative",
    "The pages are trimmed and cannot show every sale, yet their sales columns can still be read, so the surviving records are fragmentary. Intact fits “far more than historians believed” but not pages trimmed to fit frames; inconsequential fits the stains and the sale as scrap but not readable columns of sales; and decorative fits their use behind painted panels, which describes how the pages survived rather than what they now are as records.",
  ],
  [
    "words",
    "a",
    "Archaeologists long read the narrow doorways of the Kerrow roundhouses as a defense, since a single guard could block each one. But every doorway faces southeast, away from the prevailing wind, and hearth ash is thickest just inside them, where light and fresh air would have been best. The doorways, excavator Mona Sesay concludes, were ___: shaped by the needs of daily work and weather rather than by fear of attack.",
    WORDS,
    "defensive",
    "practical",
    "ceremonial",
    "improvised",
    "Sesay ties the doorways to wind, light and the work done at the hearth, and says they answered daily needs rather than fear, so they were practical. Defensive is the older reading she rejects; ceremonial fits the shared southeast direction, but she explains that direction by the wind, not by ritual; and improvised fits nothing in the text, since every doorway follows the same deliberate plan.",
  ],
];

export const V22_MID_ENGLISH = v8Items("mid", midRows, "v22");
