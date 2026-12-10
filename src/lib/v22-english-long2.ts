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
    "s",
    "The Harlow city council approved engineer Dalia Serrano's design for the Mill Street bridge in 1931 without amendment, after a meeting of barely ten minutes, and the minutes record warm praise from every member. Archivist Paul Renner, however, found the council's copy of Serrano's structural appendix with its pages still uncut, and at a later inquiry no member could say what material the bridge's arches were made of. Renner concludes that the council's approval, for all its warmth, was ___.",
    WORDS,
    "perfunctory",
    "wholehearted",
    "grudging",
    "conditional",
    'The uncut appendix and the members\' ignorance of what the arches were made of show that the design was approved without real examination, so the approval was perfunctory; "for all its warmth" marks a contrast with the praise. Wholehearted matches the warm praise, which is exactly what that contrast sets aside; grudging is ruled out by the praise from every member; and conditional is ruled out because the design passed without amendment.',
  ],
  [
    "words",
    "s",
    "Readers of essayist Marguerite Osei often describe her prose as casual: sentences trail off, digressions interrupt her arguments, and paragraphs end in the middle of a thought. Her drafts, recently given to the Kellner Library, complicate that impression. The earliest version of each essay is tidy and orderly; the broken sentences and digressions appear only in the final drafts, added one by one over months of revision. The looseness that readers admire in Osei's essays, it seems, is ___.",
    WORDS,
    "studied",
    "spontaneous",
    "unpolished",
    "belated",
    "The drafts show that the broken sentences and digressions were added one by one over months of revision, so the looseness is studied: deliberately cultivated rather than natural. Spontaneous and unpolished both fit the casual surface readers describe, but the tidy early drafts show the looseness was worked in rather than left in; belated fits the detail that these features appeared late, but the point is that they were chosen, not that they came too late.",
  ],
  [
    "words",
    "s",
    "For decades, salt carried by groundwater had flaked the paint from the fresco in San Teodoro's chapel when conservator Lucía Ruiz installed drainage beneath its wall in 2012. Critics suspected that the fresh lime wash she applied around the damaged areas merely made them harder to see, but raking-light photographs taken every year since show no new flaking anywhere on the wall. The areas already lost remain bare, and the blues are as faded as before. Ruiz's drainage system, the photographs suggest, has managed to ___ the fresco's decay.",
    WORDS,
    "arrest",
    "reverse",
    "disguise",
    "hasten",
    "Years of photographs with no new flaking show that the decay has stopped, while the bare areas and faded blues show that nothing was recovered, so the system has arrested the decay. Reverse is ruled out by the losses and faded colors that remain; disguise is the critics' suspicion about the lime wash, which the raking-light photographs answer; and hasten is contradicted by the absence of any new flaking.",
  ],
  [
    "words",
    "s",
    "In Hedda Lind's novel The Long Corridor, the pupils of the Arnholt school fear their headmistress, Mrs. Vogt, whose rules, each with a penalty listed beside it, hang on every classroom door. Years later, the narrator, once a school monitor, reads the punishment book. Mrs. Vogt recorded every broken rule in her own hand, yet beside each offense, without exception, she wrote only “spoken to,” never one of the posted penalties. Behind the rules on the doors, the narrator realizes, Mrs. Vogt had been ___.",
    WORDS,
    "indulgent",
    "severe",
    "negligent",
    "capricious",
    "Mrs. Vogt recorded every offense but never imposed a posted penalty, only speaking to each pupil, so she was indulgent: lenient toward them. Severe fits the posted rules and the pupils' fear, which the book shows to be misleading; negligent fits the penalties she never imposed, but she recorded every broken rule herself and spoke to each pupil; and capricious is ruled out because she treated every offense the same way, without exception.",
  ],
  [
    "words",
    "s",
    "Hundreds of carvings line the old pilgrim path across the Sarrat plateau, and for a century scholars read them as prayers left by travelers on their way to the shrine at its summit. Archaeologist Yusuf Demir has shown that most of the marks follow the same tally system that herders on the plateau still use to count goats and record rainfall, and today's herders read many of them at a glance. Though the carvings line a sacred route, their subjects, Demir argues, were mostly ___.",
    WORDS,
    "pedestrian",
    "devotional",
    "indecipherable",
    "itinerant",
    "The marks are tallies of goats and rainfall, the matter of everyday work, so their subjects were pedestrian: ordinary. Devotional is the century-old reading that Demir's evidence replaces, though the sacred route makes it tempting; indecipherable is ruled out because today's herders read many of the marks at a glance; and itinerant fits the travelers on the path, but it describes people who move from place to place, not what the carvings record.",
  ],
  [
    "words",
    "s",
    "The 1702 statutes of the Ledbury weavers' guild forbade members to sell cloth anywhere but the town's weekly market. Historians have long assumed that the trade members carried on at country fairs was illicit, a defiance of the guild. The guild's own account books suggest otherwise. They show its wardens issuing licenses to peddlers who carried members' cloth to the fairs and collecting a fee for each license. The guild, historian Ruth Oyelaran argues, in fact acted to ___ that trade.",
    WORDS,
    "sanction",
    "prohibit",
    "overlook",
    "conceal",
    "The wardens issued licenses and collected a fee for each, which is formal approval, so the guild acted to sanction the trade. Prohibit restates the 1702 statutes, which the account books show the guild did not enforce against the fairs; overlook is too passive for wardens who issued licenses and collected fees; and conceal does not fit a trade the guild recorded, license by license, in its own books.",
  ],
  [
    "words",
    "s",
    "In 1890, the counties of Ashby and Penhallow asked Judge Amos Feld to settle where the border between them should run. Feld owned no land in either county and had no relatives in either, yet his letters from that year show that he cared intensely about the outcome, writing to his wife nearly every night about the maps. Both counties accepted his ruling, historian Clare Abbott notes, not because Feld was famous, for he was little known outside his own district, but because he was ___.",
    WORDS,
    "disinterested",
    "indifferent",
    "self-interested",
    "eminent",
    "With no land or relatives in either county, Feld had nothing to gain from the ruling, so he was disinterested: impartial. Indifferent confuses that meaning with a lack of interest, which his nightly letters about the maps contradict; self-interested is ruled out because he had no land or family tie to either side; and eminent is ruled out because he was little known outside his own district.",
  ],

  // ---------- Rhetorical Synthesis (95-120 words) ----------
  [
    "synthesis",
    "a",
    `${NOTES}• Marine biologist Teodora Lis studied sea urchins in the kelp forests of the Varn Islands.\n• Urchins graze on kelp, and when their numbers rise sharply, a kelp forest can be reduced to bare rock.\n• Lis compared reefs where sea otters, which eat urchins, had returned with reefs where they had not.\n• On reefs with otters, urchins hid in crevices and fed mainly on drifting kelp fragments rather than living plants.\n• Urchin numbers on the two kinds of reef were similar, but kelp cover was three times higher where otters had returned.`,
    `The student wants to explain how otters protected the kelp without greatly reducing the number of urchins.${GOAL}`,
    "Where otters had returned, urchins hid and ate drifting fragments, so kelp cover was three times higher despite similar urchin numbers.",
    "Otters eat sea urchins, and on reefs of the Varn Islands where otters had returned, kelp cover was three times higher than on reefs without them.",
    "Urchin numbers were similar on reefs with and without otters, which suggests that the returning otters had little effect on the urchins of the Varn Islands.",
    "When urchin numbers rise sharply, kelp forests can be reduced to bare rock, a change Lis studied on reefs of the Varn Islands with and without otters.",
    "The goal needs both the similar urchin numbers and the behavior that differed: urchins hid and ate drifting fragments, sparing living kelp. The choice that otters eat urchins omits this behavioral mechanism; the choice that otters had little effect ignores the higher kelp cover and the urchins' hiding; and the bare-rock choice gives only background.",
  ],
  [
    "synthesis",
    "s",
    `${NOTES}• From 2010 to 2020, glaciologist Hana Ruud measured two neighboring glaciers in the Torvik range.\n• In each year of the study, Brenn Glacier and Sola Glacier lost about the same total amount of ice.\n• Brenn Glacier ends on dry land, while Sola Glacier ends in a deep glacial lake.\n• Over the full decade, Brenn's front retreated 40 meters and Sola's front retreated 600 meters.\n• Ruud found that lake water melting Sola's submerged front caused large blocks of ice to break away.`,
    `The student wants to explain why Sola's front retreated so much farther than Brenn's even though the two glaciers lost similar amounts of ice.${GOAL}`,
    "Lake water melting Sola's submerged front broke off big blocks, so Sola retreated 600 meters to Brenn's 40 despite similar ice loss.",
    "Sola Glacier retreated 600 meters from 2010 to 2020, far more than Brenn Glacier, though both lost about the same amount of ice each year.",
    "Ruud found that lake water melting the submerged front of Sola Glacier, in the Torvik range, caused large blocks of ice to break away.",
    "Brenn Glacier and Sola Glacier lost about the same amount of ice each year, so their fronts most likely retreated at similar rates.",
    "The goal needs the gap in retreat and its cause: lake water broke blocks from Sola's front, so it retreated 600 meters to Brenn's 40 although yearly ice loss was similar. The choice comparing 600 and 40 meters gives the gap with no cause; the choice about breaking blocks gives the cause with no comparison to Brenn; and the choice predicting similar retreat contradicts the measured fronts.",
  ],
  [
    "synthesis",
    "s",
    `${NOTES}• Composer Ilse Varga set the same six poems by her friend Otto Lenz to music twice, first in 1921 and again in 1938.\n• The 1921 cycle is for voice and full orchestra and lasts about forty minutes.\n• The 1938 cycle is for voice and piano and lasts about eighteen minutes.\n• Varga wrote the 1921 cycle for a festival premiere in a large concert hall.\n• She wrote the 1938 cycle for her own students to perform in small recitals at the music school where she taught.`,
    `The student wants to explain why Varga's two settings of the same poems differ in scale.${GOAL}`,
    "Varga used full orchestra in 1921 to fill a festival hall but piano in 1938 so that her students could perform the poems in recitals.",
    "Varga set the same six poems by Otto Lenz twice, once for voice and full orchestra and once, seventeen years later, for voice and piano.",
    "Varga's 1938 setting of Lenz's poems, written for voice and piano, lasts about eighteen minutes, less than half as long as her 1921 setting.",
    "Varga wrote her 1938 song cycle for her students to perform in small recitals at the school where she taught.",
    "To explain why the scale differs, the sentence must link each setting's forces to its occasion: orchestra for a festival hall, piano for students' small recitals. The choice naming both scorings gives the difference without a reason; the choice comparing eighteen and forty minutes describes scale but not its cause; and the choice about the students gives the purpose of only the later setting, with no comparison.",
  ],
  [
    "synthesis",
    "s",
    `${NOTES}• Entomologist Rui Matos studied two species of solitary bee in the apple orchards of the Ribeira district.\n• Both mason bees and leafcutter bees lay their eggs in hollow plant stems.\n• Mason bees are active in early spring; leafcutter bees are active in midsummer.\n• Before the study, Matos had predicted that the two species would compete for scarce nest sites.\n• He found that many single stems held both a spring mason bee nest and a later summer leafcutter nest in the same year.`,
    `The student wants to explain why the two species did not have to compete for nest sites.${GOAL}`,
    "Both species nest in hollow stems, but mason bees are active in spring and leafcutters in summer, so one stem could serve both.",
    "Matos predicted that mason bees and leafcutter bees would compete for nest sites, since both species lay their eggs in hollow plant stems.",
    "Mason bees are active in early spring, while leafcutter bees, the other species Matos studied in Ribeira, are active in midsummer.",
    "Matos found that many hollow stems in Ribeira's orchards held nests of both mason bees and leafcutter bees in the same year.",
    "The explanation needs the shared nest site and the different seasons together: both use hollow stems, but at different times, so a stem could serve each in turn. The prediction choice states the expected competition rather than why it did not occur; the timing choice never says the bees use the same stems; and the choice about stems holding both nests shows that sharing happened without explaining why it was possible.",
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
    "For decades, archaeologists dated the abandonment of the hilltop town of Castro Velho to about 400 CE, because the newest coins found in its houses were minted then. Archaeologist Beatriz Lameira doubted that coins could settle the question. In the region's later centuries, she notes, almost no new coins reached rural markets, so people went on using old ones for generations; the newest coin in a house therefore shows only the earliest date at which the house could have been abandoned. Lameira instead dated charred seeds from the uppermost floors of twelve houses. Nine gave dates near 400 CE, consistent with the old view, but three, all from houses on the town's eastern terrace, dated to about 550 CE. Beneath the latest seeds, the floors of those three houses show no layer of collapse or windblown soil, the sign archaeologists usually find when an abandoned house was later reoccupied.",
    MAIN,
    "Lameira's seed dates indicate that Castro Velho was emptied in stages, with part of it occupied well after the date the coins suggested.",
    "Lameira argues that the coins in Castro Velho's houses cannot show when the town was abandoned, since old coins stayed in use for generations.",
    "Lameira's findings show that the towns of the region were occupied far longer than coin evidence has led archaeologists to believe.",
    "Lameira's seed dates overturn the long-held view that most of Castro Velho was abandoned around 400 CE.",
    "Combining the seed dates with the unbroken floors shows that the town emptied in stages: most houses date near 400 CE, but three on the eastern terrace stayed in use until about 550 CE rather than being reoccupied. The choice about the coins covers only her objection to the old method, and it overstates that objection, since she says the coins give an earliest date; the choice about the region's towns generalizes from one town; and the choice saying the old view is overturned ignores the nine houses that confirm it.",
  ],
  [
    "central",
    "s",
    "City planners often plant street trees to cool neighborhoods, and studies measuring air temperature at midday have found tree-lined streets about 2°C cooler than treeless ones. Climatologist Tomasz Wiecek suspected that midday readings tell only part of the story. Using sensors left on 40 streets in the city of Lodvik for a full summer, he found the midday difference that earlier studies reported. After dark, however, the pattern changed: on narrow streets, dense canopies trapped heat rising from the pavement, and those streets stayed up to 1°C warmer than treeless ones until nearly dawn. On wide streets, where heat could escape between the crowns, trees cooled the air at every hour. Street width mattered more than tree species: oaks and lindens behaved alike on streets of the same width. Wiecek does not advise against planting trees.",
    MAIN,
    "Wiecek finds that street trees cool the air by day but that at night their effect depends on whether a street lets heat escape.",
    "Wiecek confirms earlier findings that tree-lined streets are about 2°C cooler than treeless streets when temperatures are measured at midday.",
    "Wiecek shows that street trees warm cities at night and therefore do little to make urban neighborhoods cooler over a full day.",
    "Wiecek argues that cities should plant street trees only on wide streets, where the trees cool the air at every hour.",
    "Wiecek's sensors confirm daytime cooling but show that at night narrow, canopied streets stay warmer while wide streets stay cooler, so the nighttime effect depends on street width. The choice confirming the midday difference covers only the first part of his findings; the choice saying trees warm cities at night overgeneralizes from narrow streets to all streets; and the choice recommending planting only on wide streets gives advice Wiecek does not give.",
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
    "Ornithologist Sunniva Holt studies when barn swallows arrive each spring at farms in the Elverum valley. Across the valley, the average arrival date has moved about nine days earlier since 1970, a change many researchers attribute to birds responding to warmer springs along their migration route. Holt's records, however, follow individual birds, identified by leg bands, over many years. She has found that a given bird arrives on nearly the same date in every year of its life; birds hatched in recent decades simply arrive earlier, from their first spring onward, than birds hatched decades ago did. Holt also found one group that departs from this pattern: birds nesting in heated cattle barns, whose arrival dates have shifted from year to year as barns were built or closed. Holt's findings suggest that, for most of the valley's swallows, the earlier average arrival reflects ___",
    INFER,
    "younger birds that arrive early all their lives replacing older ones, not individual birds changing their timing.",
    "individual birds arriving a little earlier each spring as conditions along their migration route grow warmer from one year to the next.",
    "the influence of heated barns, where the arrival dates of nesting birds have shifted as barns were built or closed.",
    "a change that has no connection to spring temperatures along the route that the valley's swallows take each year.",
    "Each banded bird keeps nearly the same date for life, while birds hatched recently arrive earlier from the start, so for most swallows the average moves as younger birds replace older ones. Individual birds arriving earlier each spring is the view Holt's banded birds contradict; the heated barns are the exception, not the explanation for most birds; and Holt never rules out that spring temperatures shaped the younger birds' timing.",
  ],
  [
    "inference",
    "a",
    "Art historians have dated undated prints from the Kessler print shop by the wear on its woodblocks: as a block was used, its fine lines broke, so prints showing more broken lines were taken to be later impressions. Conservator Mira Strand examined the shop's surviving blocks and found that several had been recut, with a carver repairing broken lines and sometimes adding detail the original block lacked. The shop's accounts show that such repairs were made only to blocks still in demand, and never after 1790, when the shop changed owners and stopped paying carvers. Strand notes that wear still accumulated steadily between repairs, at about the rate the older method assumed. If Strand is correct, then for a print made before 1790 from a popular block, a small number of broken lines would most likely ___",
    INFER,
    "not by itself show that the print is an early impression, since the block may have been recut before that print was made.",
    "show that the print was made soon after the block was first carved, before its fine lines had begun to break.",
    "show that the print was made after 1790, once the shop had stopped paying carvers to repair its blocks.",
    "make the print impossible to date at all, since wear did not accumulate on the shop's heavily used blocks in any regular way.",
    "Before 1790, popular blocks were repaired, so a print with few broken lines may come from a freshly recut block late in its use; few broken lines no longer prove an early impression. Made soon after carving is the old method's reading that Strand's repairs undercut; made after 1790 reverses the evidence, since unrepaired blocks would show more broken lines; and impossible to date overstates her point, because wear still accumulated steadily between repairs.",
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
    "s",
    "Text 1\nWhen the island of Kerr opened schools teaching in Kerrish in 1985, the number of children able to speak Kerrish rose from a few hundred to several thousand in twenty years. Linguist Agnes Morrow argues that the schools have therefore secured the language's future. A language survives, she reasons, as long as each generation of children learns it, and the schools now ensure that they do.\nText 2\nLinguist Rhian Talbot does not doubt that Kerr's schools have produced thousands of young speakers; her own surveys count them too. But when she recorded which language those speakers used outside class, at home, with friends, at work, she heard Kerrish in fewer than one conversation in twenty. A language that children can speak but do not use, Talbot argues, is not yet being passed on, since those children will have little reason to speak it to their own children.",
    "Based on the texts, how would Talbot (Text 2) most likely respond to Morrow's conclusion in Text 1?",
    "By accepting that the schools have greatly increased the number of young Kerrish speakers but disputing that this ensures the language is passed on",
    "By arguing that Morrow has overstated how many children on the island have actually learned to speak Kerrish since the schools began teaching in it",
    "By agreeing with Morrow that the schools have secured the language's future, since thousands of young people on the island can now speak it",
    "By noting that the rise in Kerrish speakers began before the schools opened and so should not be credited to the schools",
    "Talbot grants the premise, since her own surveys count thousands of young speakers, but rejects the conclusion, because speakers who rarely use Kerrish are unlikely to pass it on. The choice saying Morrow overstated the numbers contradicts Talbot's agreement about them; the choice agreeing the future is secure is Morrow's view, not Talbot's; and the choice crediting something other than the schools conflicts with Talbot's statement that the schools produced the speakers.",
  ],

  // ---------- Command of Evidence: textual (135-150 words) ----------
  [
    "evidence-text",
    "s",
    "In Oren Valdés's novel The Ferryman's Ledger, Teodor runs the river ferry that his family has kept for three generations, carrying farmers and their goods to the market town and back. As a young man he had planned to study in the city, but when his father's eyesight failed, the ferry passed to him, and he never left. Now in his forties, he keeps the ledger just as his father taught him. Valdés gives Teodor few speeches; much of what readers learn about him comes from the short notes he writes each evening in the ferry's ledger. Critics have argued that Teodor's feelings about the ferry are divided: he resents it as the work that kept him from the life he wanted, yet he takes a private pride in running it better than his father ever did.",
    "Which quotation from The Ferryman's Ledger most effectively illustrates the claim?",
    "“Another year chained to this river,” Teodor wrote in the ledger, and below it: “Not one crossing late this year. Father could never say that.”",
    "“The city will have forgotten my name by now,” Teodor wrote in the ledger, and then he sat a long time watching its lights downstream.",
    "Teodor ran a finger down the columns his grandfather had kept and felt proud that the family's name had stood on the ferry's bow for sixty years.",
    "The farmers said Teodor brought them across faster than his father ever had, and on the busiest market days he did not stop even to eat or rest.",
    "The claim has two parts, resentment of the ferry and private pride in outdoing his father, and only the ledger note calling the work a chain and then boasting that Father could never say the same shows both. The note about the city shows resentment alone; the grandfather's columns show pride in the family, not in Teodor's own skill; and the farmers' praise compares him with his father but records their judgment, not his pride or resentment.",
  ],
  [
    "evidence-text",
    "a",
    "Many flowering plants of the Ashen Basin, a hot desert, open their flowers only after dark. By sunrise most of these flowers have closed again, and many never reopen. The usual explanation is that night-opening flowers attract moths, the basin's main night pollinators. Botanist Ama Owusu has proposed a different explanation: that night opening mainly reduces the water a plant loses through its open flowers, a loss far greater in the heat of the day. Testing the idea is difficult, Owusu notes, because in the basin the two possible causes go together. The coolest nights are also the nights when moths are most active, and the night-opening species that lose the least water are also the ones moths visit most. Owusu has therefore looked for nearby places where the two causes can be separated from each other.",
    "Which finding, if true, would most directly support Owusu's hypothesis?",
    "In a cooler valley beside the basin, where moths are as common as in the basin, the same species open their flowers by day.",
    "Night-opening species in the basin lose much less water through their flowers than day-opening species in the basin do.",
    "Moths in the basin visit night-opening flowers far more often than they visit flowers that open during the day.",
    "On the coolest nights of the year, night-opening flowers in the basin receive the most moth visits and lose the least water.",
    "Only the cooler valley separates the two causes: moths are just as common there, yet where daytime water loss is lower the same species open by day, which points to water rather than pollinators. Lower water loss in night-opening species is confounded, since those species are also the ones moths visit most; more moth visits to night flowers supports the usual explanation; and the coolest-nights finding joins the two causes the text says must be separated.",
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
    "After Cyclone Ira struck the Lotu coast in 2019, ecologist Pita Havili studied whether the mangrove forests along the shore had protected the coast's villages. Comparing the share of damaged houses across the coast's 46 villages, however, was not simple. Villages with wide mangrove belts in front of them tend to sit on higher ground than other villages, because mangroves grow best where the coast rises gently, and higher villages are less exposed to storm surges whether or not mangroves stand in front of them. A plain comparison of villages with and without mangroves could therefore credit the mangroves with protection that elevation actually provided. Havili therefore sorted the villages into groups by both elevation and mangrove width and concluded that the mangroves themselves reduced storm damage, apart from any effect of the higher ground such villages tend to occupy.",
    "Which choice most effectively uses data from Havili's study to support her conclusion?",
    "Among villages at the same elevation, those behind mangrove belts wider than 500 meters had 30 percent of houses damaged, versus 68 percent for those without mangroves.",
    "Villages behind mangrove belts wider than 500 meters had 22 percent of their houses damaged, compared with 74 percent for villages with no mangroves in front of them.",
    "Among villages behind mangrove belts, those on higher ground had 18 percent of their houses damaged, compared with 41 percent for those on lower ground nearby.",
    "Among villages at the same elevation, those closest to the cyclone's path had more damaged houses than those farther away, whether or not mangroves stood in front of them.",
    "Havili's conclusion is that mangroves helped apart from elevation, so the support must compare mangrove and no-mangrove villages at the same elevation, as the 30 versus 68 percent figures do. The 22 versus 74 percent comparison ignores elevation, the very confound the text warns about; the comparison of higher and lower villages behind mangroves shows an effect of elevation, not of mangroves; and the distance from the cyclone's path is a different variable.",
  ],
];

export const V22_LONG2_ENGLISH = v8Items("long2", rows, "v22");
