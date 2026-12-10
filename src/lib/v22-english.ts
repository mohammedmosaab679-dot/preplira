import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";
import { V22_SEC_ENGLISH } from "./v22-english-sec";
import { V22_SEC2_ENGLISH } from "./v22-english-sec2";
import { V22_READING2_ENGLISH } from "./v22-english-reading2";
import { V22_HARD_ENGLISH } from "./v22-english-hard";
import { V22_HARD2_ENGLISH } from "./v22-english-hard2";
import { V22_LITERARY_ENGLISH } from "./v22-literary";
import { V22_LONG_ENGLISH, V22_MID_ENGLISH } from "./v22-english-long";
import { V22_LONG2_ENGLISH } from "./v22-english-long2";

/**
 * Realism v22 English. New hard supply for the types that repeated most in v21 (structure 25%,
 * evidence 15%, cross-text 12.5%, inference 11% of hard-route items within twelve tests), with
 * passages of 100-150 words. Every choice describes a real move of the passage; only one assigns it
 * the right role. Labels are proposals for Codex's review. Grammar and synthesis rows live in
 * v22-english-sec.ts.
 */
const INFER = "Which choice most logically completes the text?";
const OVERALL = "Which choice best describes the overall structure of the text?";
const PURPOSE = "Which choice best states the main purpose of the text?";

const rows: V8Row[] = [
  // ---------- Text structure and purpose ----------
  [
    "structure",
    "a",
    "For decades, historians assumed that the medieval town of Vellmar declined after its river shifted course in 1340, cutting the town off from barge traffic. Tax rolls seemed to confirm the story: assessed wealth fell by a third within a generation. Historian Ada Kesseler noticed, however, that the rolls changed format in 1352, when assessors stopped counting goods held in warehouses outside the town walls. Recalculating the earlier rolls without those goods, she found that wealth inside the walls had barely changed. Kesseler does not deny that the river moved or that barge traffic dropped; she argues only that the tax rolls cannot show the decline historians have attributed to it, and that evidence of the town's fortunes will have to come from other records.",
    OVERALL,
    "It presents a long-held explanation and its evidence, shows that the evidence reflects a change in record keeping, and limits what can be concluded.",
    "It presents a long-held explanation and its evidence, then uses recalculated rolls to show that the river's shift had no effect on the town's trade.",
    "It describes a change in how tax rolls were kept, explains why historians overlooked it, and argues that the town declined for other reasons.",
    "It presents an objection to a long-held explanation, then shows that the original evidence, once corrected, confirms that explanation after all.",
    "Kesseler shows the fall in wealth is an artifact of the 1352 format change and limits her claim to what the rolls can show. She never says trade was unaffected, offers no other cause of decline, and her correction removes rather than confirms the support for the old story.",
  ],
  [
    "structure",
    "a",
    "Ecologist Tomás Rivera studies why songbirds in a mountain valley sing at a higher pitch than birds of the same species in the lowlands. One obvious explanation is noise: the valley's rushing streams produce a low roar that could mask low notes. Yet Rivera found that birds nesting far from any stream sing just as high as those nesting beside one. He then recorded sound in the valley's dense conifer forest and found that it absorbs low-frequency sounds more than the open lowland woodland does, so that high notes carry farther there wherever a bird nests. Rivera suspects that young birds learn the notes that reach them most clearly, which would explain why the higher pitch is shared even by birds that live in quiet places.",
    "Which choice best describes the function of the third sentence in the overall structure of the text?",
    "It presents an observation that the stream-noise explanation does not account for, prompting a search for a factor affecting the whole valley.",
    "It presents evidence that streams have no effect on birdsong anywhere in the valley, which leads Rivera to abandon the study of noise.",
    "It confirms that birds nesting near streams raise their pitch to be heard, a finding Rivera then extends to the rest of the valley.",
    "It identifies the factor that Rivera ultimately concludes is responsible for the higher pitch shared by birds across the valley.",
    "Birds far from streams sing just as high, which the noise explanation cannot explain and which leads to the forest acoustics. The sentence does not show streams have no effect anywhere, does not confirm the noise account, and the forest, not this observation, is the factor Rivera favors.",
  ],
  [
    "structure",
    "a",
    "In 1911 the painter Ilse Marrow exhibited a series of harbor scenes that critics dismissed as unfinished: boats appear as a few strokes of color, and the water is often bare canvas. Marrow's letters show that she painted each scene in a single morning from a rowboat, racing the changing tide. Some admirers have since treated the bare canvas as a deliberate statement about the limits of painting. A conservator who examined the works with infrared light offers a more modest account. Beneath several of the bare patches are pencil sketches of boats and pilings that were never painted, suggesting that Marrow simply ran out of time. The conservator adds that this does not make the paintings lesser works; their speed is what gives them their vividness.",
    PURPOSE,
    "To present evidence that features once read as deliberate in a painter's work resulted from how she worked, without treating that as a criticism.",
    "To argue that critics in 1911 were right to dismiss a painter's harbor scenes as unfinished and therefore less accomplished than her other work.",
    "To explain how infrared examination revealed that a painter planned her harbor scenes as statements about the limits of painting.",
    "To describe how a painter's letters led her admirers to conclude that she left parts of her canvases bare on purpose.",
    "The pencil sketches show the bare patches came from lack of time, and the conservator insists this does not lessen the works. The text does not side with the 1911 critics, the infrared evidence undercuts the planned-statement reading, and the letters are not what led admirers to their view.",
  ],
  [
    "structure",
    "a",
    "Linguists have long noted that in many languages, words for 'mother' and 'father' are among the first words children use. The usual explanation is that sounds such as 'ma' and 'pa' are among the easiest for infants to produce, so parents attach meanings to them. Linguist Priya Venkat accepts this account but notes a puzzle it leaves open: in some languages the easy sound 'ma' means father, and a harder sound means mother. If ease of production alone fixed the meanings, such reversals should not occur. Venkat proposes that ease explains why simple sounds become parent words at all, while which parent receives which sound depends on cultural patterns of who cares for an infant in its first months.",
    OVERALL,
    "It describes a common explanation, identifies cases that explanation cannot fully account for, and proposes combining it with an additional factor.",
    "It describes a common explanation, presents cases showing that explanation to be mistaken, and replaces it with an account based on culture alone.",
    "It presents a puzzle about parent words, describes the explanation linguists first offered for it, and shows later research confirming that explanation.",
    "It compares two explanations of how infants learn parent words and argues that the available evidence cannot yet decide between them.",
    "Venkat keeps the ease account for why simple sounds become parent words and adds culture to explain which parent gets which sound. She does not reject the ease account, no later research confirms it, and she proposes a combined answer rather than declaring the question undecided.",
  ],
  [
    "structure",
    "a",
    "Critics often describe the novelist Henry Okafor as a writer of crowded scenes: market days, weddings and funerals at which dozens of characters speak. Yet his most admired chapter contains only two people, a ferryman and a passenger who never learn each other's names. Okafor's notebooks show that he drafted the chapter as another crowded scene, with the ferry full of traders, and then removed every passenger but one. The deletion, one critic argues, is less a departure from his usual method than an extension of it. In the crowded scenes, characters are defined by whom they choose to address; on the nearly empty ferry, the passenger's choice to speak at all becomes the event.",
    "Which choice best describes the function of the third sentence in the overall structure of the text?",
    "It shows that a scene seeming to depart from the author's usual practice began in that practice, setting up the critic's claim of continuity.",
    "It explains that the author gave up crowded scenes after his notebooks showed him that they were less effective than scenes with two people.",
    "It presents the evidence that critics use to describe the author as a writer of crowded scenes, evidence the critic then rejects.",
    "It provides the evidence for the critic's view that the admired chapter departs sharply from the author's usual method.",
    "The notebooks show the two-person chapter began as another crowded scene, which sets up the critic's claim that it extends, rather than departs from, his method. Nothing says the author gave up crowded scenes; the sentence is not the critics' evidence for calling him a writer of crowds; and the critic argues for continuity, not a sharp departure.",
  ],
  [
    "structure",
    "a",
    "When a hospital in the city of Arden began posting expected emergency-room wait times online, administrators hoped that patients with minor injuries would choose urgent-care clinics instead. A year later, emergency visits for minor injuries had fallen by only 3 percent, and some board members concluded that the postings had failed. Economist Mira Castell disagreed with their reasoning. She pointed out that visits fell mostly at the hours when posted waits were longest, and that on those evenings clinic visits rose by nearly the same number. A small change overall, she argued, can hide a large change at the moments that matter most to a crowded emergency room, and the board's figure averaged those moments together with the many hours when waits were short.",
    OVERALL,
    "It describes a policy and a conclusion drawn from its overall result, then offers a closer analysis suggesting that result understates the policy's effect when it matters.",
    "It describes a policy and its overall result, then presents evidence that the policy lengthened waits at urgent-care clinics during the busiest evening hours.",
    "It describes a policy, presents a board's claim that it succeeded, and offers an economist's objection that the decline in visits was too small to measure.",
    "It describes a policy that failed overall and explains the failure by showing that patients ignored posted waits during the hours when waits were longest.",
    "Castell's hour-by-hour analysis shows the policy shifted patients at peak times, which the 3 percent average hides. Clinic waits are never measured, the board said the postings failed rather than succeeded, and patients responded to long posted waits instead of ignoring them.",
  ],
  [
    "structure",
    "a",
    "Many deep-sea fish produce light, and biologists usually assume that the light serves to attract prey or mates. Marine biologist Hana Ito questioned that assumption for the lanternfish, whose belly is lined with glowing organs. Viewed from below, she noted, a fish is a dark shape against the faint light filtering down from the surface. If the belly organs matched that light, they would erase the fish's silhouette. Ito measured the organs' output in fish brought up from different depths and found that it closely tracked the brightness of the water above each fish. She does not claim that the organs serve no other purpose, but she argues that their arrangement is best explained as camouflage.",
    "Which choice best describes the function of the fourth sentence in the overall structure of the text?",
    "It states the prediction that Ito's measurements of the organs were designed to test.",
    "It reports the finding that first led Ito to doubt that the organs attract prey or mates.",
    "It describes the result of Ito's measurements of fish brought up from different depths.",
    "It presents the assumption about deep-sea light that biologists held before Ito's work.",
    "If the organs matched the light above, they would hide the silhouette; Ito then tests whether output tracks that light. The sentence is a hypothesis rather than a finding, the measurement result comes in the next sentence, and the prey-or-mates assumption appears in the first sentence.",
  ],
  [
    "structure",
    "a",
    "Archivists cataloging a merchant family's papers found that the family's letters from the 1790s rarely mention prices, although the family traded in grain when prices swung wildly. A historian first took the silence as a sign that the merchants paid little attention to the market. A closer look at the papers changed her view. Bound with the letters were dozens of small printed sheets listing current prices in several ports, each marked with the date it arrived. Because every correspondent received the same sheets, she now reasons, writing out prices in a letter would have told the recipient nothing new. The silence, in her revised account, reflects how well informed the merchants were rather than how little they cared.",
    PURPOSE,
    "To show how a feature of some documents, first read as a sign of indifference, came to be explained by information their writers shared.",
    "To argue that printed price lists made letters between merchants unnecessary by the end of the 1790s.",
    "To explain why historians cannot use merchants' letters to learn how grain prices changed in the 1790s.",
    "To describe how archivists discovered that a merchant family traded grain despite rarely mentioning prices.",
    "The historian reinterprets the letters' silence about prices once she finds the shared printed price sheets. The text never says letters became unnecessary, is not about measuring price changes, and the family's grain trade is a premise rather than a discovery.",
  ],
  [
    "structure",
    "a",
    "Engineers designing the Halvard Bridge expected its steel cables to be the first part to need replacement, since cables on similar bridges had corroded within forty years. Inspections after fifty years, however, found the cables nearly intact. The engineers' first guess was that a new coating had protected them, but sections of cable left uncoated in a test chamber held up just as well. Attention then turned to the bridge's location. Unlike the older bridges, which spanned salty estuaries, the Halvard crosses a freshwater lake, and its cables are exposed to far less salt spray. The engineers now advise that predictions of cable life be based on a bridge's surroundings as much as on its materials.",
    OVERALL,
    "It reports an unexpected result, rules out one explanation with a test, identifies a different explanation, and draws a lesson for future predictions.",
    "It reports an unexpected result, credits it to a new coating, and recommends that the coating be applied to the cables of older bridges.",
    "It compares two bridges' cables, shows that both corroded at the expected rate, and attributes the difference in their age to their materials.",
    "It reports an unexpected result, rules out one explanation with a test, and concludes that a bridge's materials matter little to how long its cables last.",
    "The cables lasted unexpectedly, an uncoated-cable test ruled out the coating, the freshwater location explains the result, and the engineers draw a lesson for future predictions. The coating was ruled out, not credited; the cables did not corrode at the expected rate; and the engineers say surroundings matter as much as materials, not that materials matter little.",
  ],
  [
    "structure",
    "a",
    "Surveys in the town of Brennick found that residents who used the new public library app read more books per year than residents who did not. The library cited the result as proof that the app encourages reading. Sociologist Leo Amsel was not persuaded. The app's earliest users, he noted, were mostly people who already held library cards and visited the library often, and such residents might read more whether or not they used the app. Amsel does not argue that the app has no effect. Instead, he suggests comparing the same residents' reading before and after they began using it, which would separate any effect of the app from differences that existed beforehand.",
    "Which choice best describes the function of the fourth sentence in the overall structure of the text?",
    "It offers an alternative explanation for the survey result that the library's interpretation does not rule out.",
    "It presents evidence that the app has had no effect on how much the town's residents read.",
    "It explains why the library introduced the app first to residents who already held library cards.",
    "It describes the comparison that Amsel proposes for measuring the effect of the app on reading.",
    "Amsel notes that early users were already frequent library visitors, a rival explanation for their higher reading. He explicitly does not claim the app has no effect, the library's rollout plan is not discussed, and the proposed comparison comes two sentences later.",
  ],
  // ---------- Command of evidence (textual) ----------
  [
    "evidence-text",
    "a",
    "Botanist Sara Lindqvist has observed that dandelions growing along busy roads flower about two weeks earlier in spring than dandelions in nearby fields. Roads absorb sunlight and stay warmer than fields, and warmth is known to speed flowering in many plants. But roadside soils also contain more nitrogen from vehicle exhaust, and nitrogen can hasten flowering as well. To tell the two causes apart, Lindqvist planted dandelions grown from the same seed source in four plots: warmed and fertilized, warmed only, fertilized only, and neither. She hypothesizes that warmth, not nitrogen, is chiefly responsible for the early flowering along roads.",
    "Which finding from the experiment, if true, would most directly support Lindqvist's hypothesis?",
    "Plants in the warmed-only plot flowered nearly as early as warmed and fertilized plants, while fertilized-only plants flowered about as late as untreated ones.",
    "Plants in the warmed and fertilized plot flowered earlier than plants in any of the other three plots, and plants that received neither treatment flowered latest.",
    "Plants in the fertilized-only plot flowered nearly as early as warmed and fertilized plants, while warmed-only plants flowered about as late as untreated ones.",
    "Plants in all four plots flowered later than roadside dandelions, though plants in the two warmed plots flowered somewhat earlier than the others.",
    "Warmth alone reproduces nearly all the effect and nitrogen alone adds little, which isolates warmth. Earliest flowering with both treatments does not separate the causes, the reversed pattern would support nitrogen, and a modest warming effect next to roadside plants says little about nitrogen.",
  ],
  [
    "evidence-text",
    "a",
    "Historian Kofi Mensah argues that a nineteenth-century textile mill in the town of Aldbury was run by the owner's daughter, Clara Hale, for nearly a decade after her father's death, even though company records list her brother as manager. Mensah notes that the brother spent most of those years abroad, according to ship passenger lists, and that the mill's letters to suppliers from that period are written in a single hand. Skeptics reply that a clerk might have written the letters on the brother's instructions, sent by mail from abroad. Mensah agrees that the handwriting alone cannot settle the matter.",
    "Which finding, if true, would most directly weaken the skeptics' reply?",
    "Several letters to suppliers answer questions within a day of receiving them, during months when mail from abroad took weeks to arrive.",
    "Ship passenger lists show that the brother returned to Aldbury for several weeks during most of the years he spent abroad.",
    "Company records from the years before her father's death list Clara Hale as a clerk employed at the mill.",
    "Other mills in the region were also run by family members whose names do not appear in company records.",
    "Replies sent within a day could not have waited for instructions by mail from abroad, so someone at the mill was deciding. The brother's visits make the skeptics' account easier, Clara as a former clerk fits the clerk scenario, and other mills say nothing about this one.",
  ],
  [
    "evidence-text",
    "a",
    "Psychologist Elena Varga studied why newcomers to a city remember some street names better than others. Participants who had just moved to the city studied a map and were later asked to recall the street names. Names that were also common words, such as Mill Street, were recalled better than unfamiliar names. Varga suspects that the advantage comes not from familiarity with the words themselves but from the images they bring to mind, since a word like 'mill' suggests a picture while a familiar but abstract word like 'liberty' does not. She plans to compare the recall of familiar names that suggest images with that of familiar names that do not.",
    "Which result from the planned comparison, if true, would most directly support Varga's suspicion?",
    "Familiar names that suggest images, such as Mill Street, are recalled better than familiar names that do not, such as Liberty Street.",
    "Familiar names, whether or not they suggest images, are recalled better than unfamiliar names, which suggest no images at all.",
    "Familiar names that suggest images and familiar names that do not are recalled about equally well, and both better than unfamiliar names.",
    "Unfamiliar names whose meanings are explained to participants are recalled better than unfamiliar names that are left unexplained.",
    "Holding familiarity constant, image-evoking names win, which isolates imagery. Familiar versus unfamiliar repeats the original confound, equal recall of the two familiar kinds would favor familiarity, and explained versus unexplained names is not the planned comparison.",
  ],
  [
    "evidence-text",
    "a",
    "Astronomers have found that a star called Kepler-K dims briefly every 23 days. The usual cause of such regular dimming is a planet passing in front of the star. Astronomer Nadia Fonseca notes, however, that each dimming lasts longer than a planet of any plausible size would cause, and she proposes that the star is orbited by a planet surrounded by a large ring of dust, which would block light for a longer time. Her colleagues suggest instead that the star has a dark spot on its surface that comes into view each time the star completes one rotation, once every 23 days.",
    "Which finding, if true, would most directly support Fonseca's proposal over her colleagues' suggestion?",
    "Measurements of the star's rotation show that it turns once every 31 days rather than once every 23 days.",
    "Other stars of the same type as Kepler-K are known to have large dark spots on their surfaces.",
    "The star dims by the same amount each time, and each dimming lasts about the same length of time.",
    "Planets surrounded by large rings of dust have been observed orbiting several stars much younger than Kepler-K.",
    "A spot would recur with the rotation period, so a 31-day rotation rules out the spot and leaves the ringed planet. Spots on similar stars favor the colleagues, identical dimmings fit both ideas, and ringed planets elsewhere do not distinguish the two explanations for this star.",
  ],
  [
    "evidence-text",
    "a",
    "In the 1960s, the town of Merrow replaced the gravel under its playgrounds with rubber mats, and the number of children treated for playground injuries fell by half over the next decade. A council member cited the decline as evidence that rubber mats prevent injuries. Public-health researcher Joon Park pointed out that during the same decade the town also lowered the height of its climbing structures and began requiring adults to supervise playgrounds. Park argues that the mats may account for only part of the decline, if any. Records survive for a nearby town that installed the same mats in the same years but made no other changes.",
    "Which finding about the nearby town, if true, would most directly support Park's argument?",
    "Playground injuries treated in the nearby town fell by only about a tenth during the decade after its mats were installed.",
    "Playground injuries treated in the nearby town fell by about half during the decade after its mats were installed.",
    "Children in the nearby town visited playgrounds about as often as children in Merrow did during that decade.",
    "The nearby town's mats were made of the same rubber as Merrow's and were installed by the same company.",
    "With mats as the only change, a small decline shows mats explain little of Merrow's halving. A matching halving would credit the mats, similar playground use only makes the towns comparable, and identical mats are already given; none of these shows the size of the mats' effect.",
  ],
  [
    "evidence-text",
    "a",
    "Biologists know that honeybees returning to the hive perform a 'waggle dance' that indicates the direction of a food source. Entomologist Aiko Mori wondered whether bees also learn from scents carried on returning foragers' bodies. She trained a group of foragers to visit a feeder scented with lavender and then let them return to a hive containing bees that had never left it. Mori hypothesizes that the inexperienced bees use the scent, and not only the dance, when they later search for food. In a later test, she offered these bees scented and unscented feeders placed in directions other than the one the dance had indicated.",
    "Which result of the later test, if true, would most directly support Mori's hypothesis?",
    "The previously inexperienced bees visited the lavender-scented feeder more often than unscented feeders, even though it lay in a direction the dance had not indicated.",
    "The previously inexperienced bees visited feeders in the direction the dance had indicated more often than feeders placed in other directions.",
    "The foragers that had been trained on the lavender feeder visited it more often than they visited feeders scented with other flowers.",
    "The previously inexperienced bees visited scented and unscented feeders about equally often when the feeders were placed in other directions.",
    "Choosing lavender away from the danced direction shows the scent guided the new bees. Following the dance shows nothing about scent, the trained foragers are not the bees in question, and equal visits would count against the hypothesis.",
  ],
  [
    "evidence-text",
    "a",
    "Economist Rafael Duarte studied a city that dropped a rule requiring new apartment buildings to include one parking space per unit. Duarte claims that the rule had been forcing developers to build more parking than tenants wanted. Critics respond that developers may simply have cut parking to reduce costs, leaving tenants with too few spaces. In the city, spaces are rented separately from apartments, so tenants without cars need not pay for them. To test the two claims, Duarte compared buildings completed before and after the change, recording how many spaces each building had and how many of those spaces tenants actually rented.",
    "Which finding, if true, would most directly support Duarte's claim rather than the critics' response?",
    "About a third of the spaces in buildings completed before the change went unrented, while later buildings had fewer spaces and few tenants reported a shortage.",
    "Buildings completed after the change included fewer parking spaces per unit than buildings completed before the change did.",
    "Tenants of buildings completed after the change owned more cars, on average, than tenants of buildings completed before it.",
    "In buildings completed after the change, every space was rented, and many tenants reported waiting months for one.",
    "Unused required spaces show the rule forced excess parking, and no shortage afterward rebuts the critics. Fewer spaces fits both claims, more cars per tenant does not address excess, and long waits would support the critics.",
  ],
  [
    "evidence-text",
    "a",
    "Literary scholar Grace Whitfield claims that the poet Anna Leeds revised her early poems late in life chiefly to remove references to people with whom she had quarreled, rather than to improve them as poems. Whitfield compared the first and final versions of twenty poems written in the 1920s. In nine of them, a dedication or a named person disappears in revision, sometimes along with an entire stanza. In the other eleven, the changes are confined to rhythm and word choice, and Whitfield describes most of them as slight. She concludes that the removal of names was the purpose that drove the revisions.",
    "Which finding, if true, would most directly weaken Whitfield's claim?",
    "Most of the people whose names disappear from the nine poems were friends with whom Leeds remained close until her death.",
    "Leeds's late letters mention quarrels with several of the people whose names disappear from the poems.",
    "Leeds also revised several of her later poems, often within a few months of first publishing them.",
    "In the eleven poems revised for rhythm and word choice, the changes rarely exceed a word or two per stanza.",
    "If the removed names belonged to lifelong friends, quarrels cannot explain the deletions. Letters about quarrels support Whitfield, revisions of later poems do not bear on her motive for the early ones, and slight rhythmic changes support her view that improvement was secondary.",
  ],
  // ---------- Cross-text connections ----------
  [
    "cross-text",
    "a",
    "Text 1\nMany ecologists have assumed that wolves reintroduced to a park benefit streamside willows by frightening elk away from rivers, where elk browse young willow shoots. In this view, fear alone changes where elk feed, and willows recover even if wolves kill few elk.\nText 2\nEcologist Dana Whitcomb tracked elk with GPS collars in a park where wolves had been reintroduced. She found that elk continued to feed near rivers, even in areas where wolves hunted most often. Willow recovery, she reports, occurred mainly where the elk population had declined, which suggests that the number of elk, not their fear of wolves, was what mattered.",
    "Based on the texts, how would Whitcomb (Text 2) most likely respond to the view described in Text 1?",
    "She would argue that willows recovered because there were fewer elk, not because elk avoided rivers out of fear.",
    "She would agree that elk avoided rivers where wolves hunted but argue that willows recovered for unrelated reasons.",
    "She would argue that wolves have little effect on willows because they kill too few elk to change the elk population.",
    "She would agree that fear changes where elk feed but argue that the effect is too small to detect with collars.",
    "Her collars show elk still fed by rivers, and recovery tracked elk numbers. She found elk did not avoid rivers, she ties recovery to fewer elk rather than denying wolves any effect, and her data contradict rather than merely fail to detect a fear effect.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nSome historians argue that the spread of printed almanacs in the seventeenth century made ordinary farmers more independent of local authorities. With a calendar of planting dates and weather lore in hand, a farmer no longer needed to consult the parish priest or the manor steward.\nText 2\nAlmanacs did spread widely, but historian Ruth Abernathy points out that many surviving copies are annotated in the margins with the dates of local saints' days and market fairs. Farmers, she suggests, used almanacs alongside the local calendar, combining printed advice with the customs of their own parish rather than replacing one with the other.",
    "Based on the texts, how would Abernathy (Text 2) most likely respond to the argument in Text 1?",
    "She would say that it overstates how far almanacs replaced local guidance, since farmers appear to have used both.",
    "She would say that almanacs were less widely owned by farmers than the argument in Text 1 assumes.",
    "She would say that farmers used almanacs mainly to record saints' days and market fairs rather than to plan their planting.",
    "She would say that the annotated margins show farmers rejecting the advice that almanacs printed.",
    "Abernathy accepts that almanacs spread but finds local dates written in their margins, so farmers combined printed advice with local custom instead of replacing it. She agrees almanacs spread widely; the notes show local dates added to the almanacs, not that farmers ignored the printed planting advice; and nothing shows farmers rejecting that advice.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nArchitect Jonas Ekberg argues that office buildings should have windows that open. Workers who can control their own ventilation, he notes, report greater comfort even when the air temperature is the same as in sealed buildings.\nText 2\nSealed buildings let engineers control airflow precisely, and in a study of twelve offices, engineer Lila Moreau found that buildings with operable windows used about 20 percent more energy for heating and cooling. Moreau does not dispute that workers prefer to control their surroundings, but she argues that the same sense of control could be provided by adjustable vents at each desk, without the energy cost.",
    "Based on the texts, how would Moreau (Text 2) most likely respond to Ekberg's argument (Text 1)?",
    "She would accept his point about workers' comfort but argue that it does not require windows that open.",
    "She would argue that workers in sealed buildings report the same comfort as workers who can open windows.",
    "She would agree that offices should have operable windows if their energy cost could be reduced by a fifth.",
    "She would argue that ventilation affects workers' comfort less than air temperature does.",
    "Moreau grants the preference for control and offers desk vents as another way to provide it. She does not dispute the comfort finding, she proposes vents rather than cheaper windows, and she makes no comparison of ventilation with temperature.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nResearchers studying the decline of a coastal seagrass meadow first blamed rising water temperatures. Yet the meadow shrank most in the years when runoff from nearby farms clouded the water, blocking the sunlight that seagrass needs. Reducing runoff, these researchers argue, is the most direct way to help the meadow recover.\nText 2\nMarine biologist Ines Carvalho agrees that cloudy water has harmed the meadow, but her experiments show that warm water also weakens seagrass, making it less able to survive periods of low light. In her view, the two problems compound each other, and reducing runoff alone may not restore the meadow if temperatures keep rising.",
    "Based on the texts, the researchers in Text 1 and Carvalho (Text 2) would most likely agree with which statement?",
    "Runoff that clouds the water has contributed to the meadow's decline.",
    "Rising water temperatures are the main cause of the meadow's decline.",
    "Reducing runoff will be enough to allow the meadow to recover.",
    "Seagrass weakened by warm water recovers quickly once light improves.",
    "Both texts hold that cloudy runoff harmed the meadow. Text 1 moved away from temperature as the main cause, Carvalho doubts that reducing runoff is enough, and neither text says weakened seagrass recovers quickly.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nMany teachers tell students to reread a chapter before a test, believing that a second reading fixes the material in memory. Students tend to agree: in surveys, rereading is the study method they use most and rate as most effective, often because the second pass through a chapter goes so much more smoothly than the first.\nText 2\nPsychologist Omar Haddad compared students who reread a chapter with students who spent the same time answering questions about it without looking at the text. A week later, the second group recalled far more. Haddad suggests that rereading feels effective because the material seems familiar, but familiarity is not the same as being able to retrieve information when it is needed.",
    "Based on the texts, how would Haddad (Text 2) most likely explain the students' ratings described in Text 1?",
    "The smoothness of a second reading makes the material feel learned, though that feeling does not show how much will be recalled.",
    "Students rate rereading highly because familiar material is in fact easier to retrieve a week after studying it.",
    "Students who reread a chapter recall more of it a week later than they expect to.",
    "Students rate rereading highly because teachers assign it more often than other study methods.",
    "Haddad says rereading feels effective because the material seems familiar, and Text 1 says the second pass goes smoothly, but familiarity is not the ability to retrieve. Haddad's point is that familiarity does not mean easy retrieval; the passage reports recall, not what students expected; and Haddad explains the rating by familiarity, not by teachers' assignments.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nThe Bronze Age shipwreck found off Cape Arran carried copper ingots from at least three different mines. Some archaeologists take the mixed cargo as evidence that the ship sailed a long route, stopping at several ports to take on metal.\nText 2\nArchaeologist Selin Aydın notes that large trading ports of the period gathered metal from many mines for sale to passing ships. A single port, she argues, could have supplied ingots from all three sources, so the mixed cargo is just as consistent with a short voyage from one such port. Aydın suggests that the ship's ballast stones, which can often be traced to the shore where they were loaded, could help decide between the two routes.",
    "Based on the texts, how would Aydın (Text 2) most likely respond to the reasoning of the archaeologists in Text 1?",
    "She would say that the mixed origins of the ingots do not by themselves show that the ship stopped at several ports.",
    "She would say that the ingots probably came from a single mine whose ore varied in its composition.",
    "She would say that the ballast stones show that the ship sailed a short route from one large port.",
    "She would say that Bronze Age ships rarely carried copper from more than one mine at a time.",
    "Aydın shows that one port could explain the mixed cargo, so it does not prove a long route. She accepts that the ingots came from three mines, proposes the ballast as a future test rather than a result, and her point depends on ports selling metal from many mines.",
  ],
  // ---------- Inferences ----------
  [
    "inference",
    "a",
    "Seeds of some arctic plants can sprout after centuries in frozen ground. A team studying an arctic poppy found that the oldest seeds still able to sprout all came from the burrows of ground squirrels, which store seeds deep underground. Seeds found at the same depth outside burrows had all failed to sprout. Analysis showed that the burrow chambers stayed drier than the surrounding soil, which matters because ice crystals forming in damp seeds can rupture their cells. The squirrels lined their chambers with grass and sealed the entrances with soil. Taken together, these findings suggest that ___",
    INFER,
    "the conditions inside the burrows, rather than freezing alone, helped the stored seeds survive.",
    "the squirrels selected only those seeds that were most likely to survive centuries of freezing.",
    "the grass lining the burrow chambers, rather than their dryness, kept the stored seeds from freezing.",
    "freezing protects seeds from damage as long as they are buried deep enough underground.",
    "Only seeds stored in the drier burrow chambers still sprouted, and dryness matters because ice crystals in damp seeds rupture cells, so burrow conditions, not freezing alone, preserved them. Nothing shows squirrels choosing hardier seeds; the passage stresses dryness, not the grass lining, and the seeds did freeze; and seeds at the same depth outside burrows failed, so depth alone was not protection.",
  ],
  [
    "inference",
    "a",
    "In the 1880s, the town of Holloway built a reservoir to supply its growing population with water. Engineers sized it using rainfall records from the preceding twenty years, which happened to be unusually wet. Tree-ring studies now show that the region's rainfall in those decades was the highest in three centuries, and that the decades since have been closer to the long-term average. The reservoir has run low in most dry summers, even though the town's population is smaller today than its builders expected. A planner sizing a new reservoir for the region should therefore conclude that ___",
    INFER,
    "rainfall records covering only a few recent decades may not reflect the conditions a reservoir will face.",
    "a new reservoir should be sized using the town's present population rather than the population its builders expected.",
    "the region's rainfall is likely to return soon to the levels recorded in the decades before the 1880s.",
    "the reservoir ran low because the town used more water per person than its engineers had assumed.",
    "The reservoir was sized on two unusually wet decades, and the decades since have been drier, so short recent records may mislead. The town is smaller than expected and still runs low, so population is not the lesson; nothing predicts a return to earlier rainfall; and nothing describes water use per person.",
  ],
  [
    "inference",
    "a",
    "When the city of Talvik added protected bicycle lanes to three main roads, the number of cyclists counted on those roads tripled within two years. City officials cited the increase as evidence that the lanes had persuaded residents to begin cycling. A survey of the cyclists, however, found that most had cycled before the lanes were built, using quieter side streets where the city also counted riders. On those side streets, counts of cyclists fell by about as much as counts on the main roads rose. These findings suggest that the lanes ___",
    INFER,
    "mainly changed which roads existing cyclists used, rather than greatly increasing the number of people who cycle.",
    "failed to attract any cyclists, since most of the people using them had already cycled before the lanes were built.",
    "drew new cyclists onto the main roads while long-time cyclists continued to ride mostly on the quieter side streets.",
    "tripled the number of residents who cycle, although some of those residents now avoid the side streets.",
    "Most lane users had cycled before, and side-street counts fell by about as much as main-road counts rose, so riders mostly shifted routes. Some users may be new, so 'failed to attract any' goes too far; side-street counts fell, showing long-time cyclists left them; and the evidence does not show the number of cyclists tripling.",
  ],
  [
    "inference",
    "a",
    "Paleontologists have found that the teeth of a small Ice Age horse species grew longer over a span of about 200,000 years. Longer teeth wear down more slowly, so they are often associated with grazing on tough grasses, which contain gritty particles. Pollen preserved in the same deposits, however, shows that grasslands in the region did not expand during that period. Instead, the deposits contain increasing amounts of windblown dust, which settles on plants of every kind. The paleontologists therefore suggest that the horses' longer teeth were most likely a response to ___",
    INFER,
    "the grit that dust deposited on the plants the horses ate, whatever kinds of plants those were.",
    "a shift in the horses' diet from shrubs to tough grasses as grasslands spread across the region.",
    "a decline in the amount of food available to the horses as the region's grasslands shrank.",
    "the wear caused by grazing on tough grasses, the only plants able to grow in dusty conditions.",
    "Grasslands did not expand while dust that coats every plant increased, so dust grit explains the tooth wear. Grasslands did not spread or shrink, and nothing says only grasses grew in dust.",
  ],
  [
    "inference",
    "a",
    "A software company tested two versions of its sign-up page. Version A asked new users for their name, email address, and phone number; version B asked only for an email address. Version B led to 30 percent more sign-ups. Yet six months later, roughly the same number of users from each version were still paying for the company's service, and users who had given a phone number proved much more likely to keep their subscriptions. If the company's goal is to increase the number of long-term paying users, these results suggest that ___",
    INFER,
    "simplifying the sign-up page may not serve that goal, since the extra sign-ups it brings mostly do not stay.",
    "version B should be adopted, since it produced 30 percent more sign-ups than version A did.",
    "asking users for a phone number causes them to keep their subscriptions longer than they would otherwise.",
    "version A should be adopted, since it led to more long-term paying users than version B did.",
    "Version B brought more sign-ups, yet roughly the same number from each version were still paying six months later, so the simpler page does not advance the long-term goal. More sign-ups do not mean more paying users; giving a phone number is linked to staying, which does not show it causes staying; and version A did not produce more paying users, only about the same number.",
  ],
  [
    "inference",
    "a",
    "Medieval builders in the region of Castellane often reused stone from older Roman buildings. Historians have generally assumed that they did so to save labor, since cutting new stone was slow and expensive. Yet in the town's cathedral, Roman blocks bearing carved inscriptions were set at eye level near the main door with the inscriptions facing outward, while uncarved Roman blocks were hidden inside the walls. Plain blocks would have saved the builders just as much labor as carved ones. This arrangement suggests that, at least in the cathedral, the builders ___",
    INFER,
    "valued some Roman stones for what they displayed, not only for the labor they saved.",
    "could not read the Roman inscriptions and so treated carved and plain blocks alike.",
    "used Roman stone only where cutting new stone would have been too expensive.",
    "placed the carved blocks near the door because they were stronger than plain ones.",
    "Displaying inscribed blocks while hiding plain ones, which saved equal labor, implies a purpose beyond saving work. The blocks were not treated alike, the text never limits reuse to costly places, and strength is not mentioned.",
  ],
];

/**
 * House style puts the blank where the word before the punctuation was, and every choice repeats
 * that word ("covered in ___" / "rust;"). Rows that kept the word in the passage would show it twice.
 */
function blankReplacesWord(q: ExamQuestion): ExamQuestion {
  const m = /(\S+) ___/.exec(q.passage);
  if (!m) return q;
  const word = m[1]!.replace(/[’'".,;:—]+$/, "");
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const starts = new RegExp(`^${escaped}(?![A-Za-z])`);
  if (!word || word !== m[1] || !q.choices.every((c) => starts.test(c))) return q;
  return { ...q, passage: q.passage.replace(`${m[1]} ___`, "___") };
}

export const V22_ENGLISH: ExamQuestion[] = [
  ...v8Items("supply", rows, "v22"),
  ...V22_SEC_ENGLISH,
  ...V22_SEC2_ENGLISH,
  ...V22_READING2_ENGLISH,
  ...V22_HARD_ENGLISH,
  ...V22_HARD2_ENGLISH,
  ...V22_LITERARY_ENGLISH,
  ...V22_LONG_ENGLISH,
  ...V22_MID_ENGLISH,
  ...V22_LONG2_ENGLISH,
].map(blankReplacesWord);

function swapChoices(map: Record<string, string>, explanation: string) {
  return (q: ExamQuestion): ExamQuestion => {
    if (!Object.keys(map).every((c) => q.choices.includes(c))) return q;
    return { ...q, choices: q.choices.map((c) => map[c] ?? c), explanation };
  };
}

/**
 * Replaces whole fields of a shared item in v22 only. It applies only when the item still reads
 * as expected (a phrase of its passage and its keyed choice), and the key keeps its position.
 * Selection has already moved the key to a seeded position, so new choices are written in any
 * order and `newKey` is placed where the old key was (a fixed order put a wrong choice there in
 * 46 of 78 deliveries outside the first sitting).
 */
function rewrite(marker: string, key: string, patch: Partial<ExamQuestion>, newKey = key) {
  return (q: ExamQuestion): ExamQuestion => {
    if (!q.passage.includes(marker) || q.choices[Number(q.answer)] !== key) return q;
    if (!patch.choices) return { ...q, ...patch };
    const others = patch.choices.filter((c) => c !== newKey);
    if (others.length !== 3) return q;
    others.splice(Number(q.answer), 0, newKey);
    return { ...q, ...patch, choices: others };
  };
}

/** v22-only replacements, keyed by the shared item's id; the shared items stay as they are. */
const FIXES: Record<string, (q: ExamQuestion) => ExamQuestion> = {
  // v21 rating: the mammal-bone choice also weakened the population claim (more people would
  // leave more of everything, and mammal bones fell), so D was not the only defensible answer.
  "v10-data-evidence-data-5": (q) => {
    const old =
      "The number of mammal bones in the deepest layer was 260, the largest number found at any depth.";
    const i = q.choices.indexOf(old);
    if (i < 0) return q;
    const choices = [...q.choices];
    choices[i] =
      "The layer nearest the surface held more bones in all (335) than the deepest layer did (282).";
    return {
      ...q,
      choices,
      explanation:
        "Stone tools stayed nearly constant (13 to 15), so a growing population, which would leave more of everything, is unlikely. The rise in total bones fits the first member's suggestion rather than weakening it, and the fish-bone figures describe the change in diet, which a larger population could also produce.",
    };
  },
  // v22 rating: "contrived" also suggests "forced"; "plotted" says only "planned in advance".
  "v8-language-words-6": (q) => {
    const i = q.choices.indexOf("contrived");
    if (i < 0) return q;
    const choices = [...q.choices];
    choices[i] = "plotted";
    return {
      ...q,
      choices,
      explanation:
        "The notebooks show the coincidences were prepared in advance by planted details, so they were plotted, not spontaneous. Deferred means postponed, recounted means retold, and condoned means excused; none describes planning a chance meeting ahead of time.",
    };
  },
  // v22 rating: wrong choices nobody would pick; each now fits one half of the passage.
  "v10-language-words-74": swapChoices(
    { angry: "lengthy", popular: "rehearsed", formal: "solemn" },
    "The audience expected an hour but she finished in under five minutes, so the speech was brief. Lengthy is what the audience expected, not what happened; rehearsed and solemn describe a speech's manner, which the passage never mentions.",
  ),
  // v22 round 5: each wrong choice now fits one half of the sentence.
  "v14-language-words-52": swapChoices(
    { sleepy: "weary", fearful: "timid", quiet: "tiny" },
    "Exploring every box, shelf, and drawer on its first afternoon shows a curious kitten. Timid fits a kitten's first afternoon in a new house but not the exploring; weary might describe the kitten after a long afternoon of exploring, not the cause of it; and tiny fits squeezing into boxes and drawers but does not explain why it explored them.",
  ),
  // v22 rating: the three wrong choices overreached so plainly that the key needed no reasoning;
  // each now restates the notes accurately or one step beyond them without naming the limitation.
  "reviewed-rw-migration-notes": swapChoices(
    {
      "With no comparison bay, the higher counts after the lighting change establish that lighting alone altered the plovers’ flights.":
        "The study logged flights over Bay A before and after the shoreline lighting changed, and the gray plover feeds in shallow coastal water.",
      "Because counts were higher only from midnight to 2 a.m., the study establishes that lighting had no effect at other times.":
        "Because flights were logged only after the lighting changed, the study had no earlier counts against which to compare the later ones.",
      "The study counted flights before and after the lighting change, so other simultaneous changes were already controlled for.":
        "By comparing Bay A with other bays under different lighting, the study let differences between the bays explain the higher counts.",
    },
    "The student wants the study’s main limitation, and only the notes’ last point supplies one: with no comparison bay, other changes at the same time could not be separated from the lighting. The choice pairing Bay A with the plover’s feeding restates the notes accurately but names no limitation. The choice saying flights were logged only after the change misreads the notes, which say they were logged before and after it. The choice about other bays misreads them too, since no comparison bay was included.",
  ),
  // v22 rating: "at dusk" led nowhere, so the shared schedule behind the objections was thin.
  "reviewed-rw-old-clock": (q) => ({
    ...q,
    passage: q.passage.replace(
      "For decades its keeper made his adjustments at dusk.",
      "For decades, trains, work shifts, and lessons had all run by its reading.",
    ),
  }),

  // ---- v22 rating round 2 ----
  // Same idea twice in one sitting: the hospital trial (v18-exemplar-evidence-text-0) already tests
  // analysis by lottery group, so the museum item now tests a comparison at equal starting interest.
  "extended-rw-long-statistical-museum": rewrite(
    "An art museum introduced an audio tour",
    "Visitors assigned the audio tour reported greater interest on average than visitors assigned the written guide, even when visitors who did not finish were included.",
    {
      passage:
        "An art museum introduced an audio tour using short recordings from people who had helped restore the objects on display. Visitors who selected the audio tour reported being more interested in restoration than the museum's other visitors. The museum wanted to know whether playing the recordings increased interest or whether people who were already interested were more likely to select them. During the next month, it let visitors select either the tour or a written guide with the same factual information, but first asked each of them, as they entered, to rate their interest in restoration. Both groups then completed the same brief questionnaire about their interest as they left.",
      prompt:
        "Which result from the second month, if true, would most directly support the idea that the audio tour increased interest in restoration?",
      choices: [
        "Visitors who selected the audio tour reported more interest on the questionnaire than visitors who selected the written guide, as they had in the first month.",
        "Visitors who selected the audio tour rated their interest higher as they entered than those who selected the guide, by about the same margin as on the questionnaire.",
        "Most visitors who selected the audio tour said on the questionnaire that the recordings of the restorers were the most memorable part of their visit.",
        "Among visitors who gave the same rating as they entered, those who selected the audio tour reported more interest on the questionnaire than those who selected the guide.",
      ],
      explanation:
        "The museum must separate the tour's effect from the fact that interested visitors may select it. Comparing visitors who started with the same rating removes that difference, so more interest at the end for the tour group points to the tour. More interest at the end alone repeats the first month's ambiguous result; an equal gap already present at the entrance suggests the tour only attracted interested visitors; and calling the recordings memorable says nothing about interest in restoration.",
    },
    "Among visitors who gave the same rating as they entered, those who selected the audio tour reported more interest on the questionnaire than those who selected the guide.",
  ),
  // Town clock twice in one sitting (with reviewed-rw-old-clock): same rule, new subject. Rewritten
  // passages keep most of their words, because Module 2 selection compares against the delivered
  // Module 1 text; a passage changed beyond recognition could be picked again in Module 2.
  "v8-grammar-boundaries-25": rewrite("The town's clock has been wrong since 1962", "it", {
    passage:
      "The town's weather vane has been wrong since 1962, when a flood damaged its pivot. Residents who set their forecasts by ___ do so out of affection.",
    explanation:
      "“Residents who set their forecasts by it” is the subject of the sentence, and its verb is “do,” so no punctuation may come between them. Any mark after “it” would cut the subject off from its verb.",
  }),

  // Central Ideas stems in College Board wording; keys unchanged.
  "extended-rw-map": (q) =>
    q.prompt === "Which explanation accounts for the complete pattern?"
      ? {
          ...q,
          prompt:
            "Based on the text, which choice best describes the scholar's current view of how the two maps were made?",
        }
      : q,
  // Stem in College Board wording, and the wrong choices are now as qualified as the key.
  "extended-rw-long-terraces": rewrite(
    "On a hillside farming site",
    "They show why comparing all east-facing terraces with all west-facing ones exaggerates evidence for an orientation effect, because the groups differ systematically in age.",
    {
      prompt: "Which choice best states the main idea of the text?",
      // v22 round 5: shorter choices about the terraces themselves rather than abstract hedges.
      choices: [
        "The thicker soil on the east-facing terraces probably comes mainly from their greater exposure to morning sunlight.",
        "Construction age appears to account for the entire soil difference between east- and west-facing terraces.",
        "Older terraces seem to build deeper soil mainly when they face east rather than west.",
        "The east-facing terraces' greater age likely explains much of the soil difference, though orientation may still matter.",
      ],
      explanation:
        "Sections built in the same decade differed only slightly, and older terraces had deeper soil whatever their orientation, so age explains much of the difference while a small orientation effect stays open. Sunlight is the survey's first explanation, which the later comparisons undercut; the authors leave an orientation effect open rather than crediting age with all of it; and the text finds deeper soil in older terraces of the same orientation without limiting that to east-facing ones.",
    },
    "The east-facing terraces' greater age likely explains much of the soil difference, though orientation may still matter.",
  ),
  // The key was the only qualified choice; each wrong choice is now qualified too.
  "extended-rw-long-shell-replicas": rewrite(
    "an archaeologist manufactures copies",
    "They show that a proposed manufacturing method is plausible and guide further tests, although a matching edge alone cannot identify the actual ancient method.",
    {
      // v22 round 5: shorter choices about the copies themselves rather than abstract hedges.
      choices: [
        "They probably identify the stone tools used at the site, since some copies match the originals' uneven edges.",
        "They are likely of little use, since a different tool produced the same uneven edge in her demonstration.",
        "They probably matter mainly as teaching aids that let students watch how an uneven edge forms.",
        "They likely show one way the ornaments could have been made and point to interior marks worth checking.",
      ],
      explanation:
        "The archaeologist uses the copies to find one process that could give the observed edge and to predict marks to look for inside the originals, while she stops short of naming the tools. Matching edges do not identify the tools, as she says herself; the different tool shows a limit of the copies, not that they are useless; and the classroom demonstration is an aside, not the purpose she gives for the copies.",
    },
    "They likely show one way the ornaments could have been made and point to interior marks worth checking.",
  ),
  "extended-rw-long-copies": rewrite(
    "A librarian preparing a digital edition",
    "The librarian preserves differences next to the relevant text so readers can study how changes spread, while also providing a simpler view for readers who mainly want the guide's content.",
    {
      // v22 round 5: shorter choices about the field guide rather than abstract hedges.
      choices: [
        "Like the proposal, the librarian likely aims at one corrected text, but she adds the disagreements as footnotes.",
        "The librarian likely rejects the proposal because most disagreements are printing errors that readers ought to see.",
        "Unlike the proposal, the librarian likely shows disagreements in place so readers can trace how names spread, keeping a clean view too.",
        "The librarian likely rejects the proposal entirely, offering no clean text because every reader needs the disagreements.",
      ],
      explanation:
        "The proposal lists disagreements separately; the librarian shows them in place because they let a reader trace how plant names spread through the workshops, and keeps a clean view for other visitors. She does not move them into footnotes under one corrected text, her reason is tracing names rather than exposing printing errors, and she does keep a clean reading view.",
    },
    "Unlike the proposal, the librarian likely shows disagreements in place so readers can trace how names spread, keeping a clean view too.",
  ),
  // Foundation words: each wrong choice now fits one half of the sentence.
  "v10-language-words-67": swapChoices(
    { generous: "outgoing", healthy: "lonely", curious: "unfriendly" },
    "Unlike her brother, who talks to everyone, Noor rarely speaks to strangers, so she is shy. Outgoing describes her brother, not Noor; unfriendly reads her silence as dislike, which the text never suggests; and lonely is about wanting company, not about avoiding people she does not know.",
  ),
  "v10-language-words-66": swapChoices(
    { expanded: "lasted", improved: "hardened", arrived: "been restored" },
    "Paint that has faded has lost its color, which is why the name could barely be read. Lasted fits a sign ninety years old, but paint that had lasted would still be readable; hardened fits old paint without explaining why the letters are hard to see; and paint that had been restored would make the name easier to read.",
  ),

  // One-step items labelled advanced: the same rule, but the row now needs more reasoning.
  "reviewed-rw-telescope-time": rewrite("enough telescope time", "feasible", {
    passage:
      "The group had enough telescope time to look for three faint objects, each chosen to test the same prediction. Only one observation was ___: the first target could be imaged before the approaching storm, but once clouds arrived, they would hide the other two targets.",
    choices: ["relevant", "feasible", "affordable", "unprecedented"],
    explanation:
      "The colon explains that only the first target could be imaged before the clouds, so only that observation was feasible, or possible to carry out. Each object was chosen to test the prediction, so all three were relevant; the group had enough telescope time for all three, so cost was not what limited them; and nothing suggests the observation had never been made before.",
  }),
  "v8-grammar-boundaries-19": rewrite("The fossil was too delicate", "engines,", {
    passage:
      "The fossil was too delicate to be removed from the rock that enclosed it. Using a scanner that engineers had designed, at considerable expense, to find hairline cracks in the turbine blades of jet ___ the team produced a model of every bone without disturbing a grain of the surrounding rock.",
    choices: ["engines;", "engines", "engines—", "engines,"],
    explanation:
      "Everything from “Using” to “engines” is a long introductory phrase, with “at considerable expense” already closed off inside it, so a comma must separate the whole phrase from the main clause, “the team produced.” Without punctuation the phrase runs into the clause, and the other two marks either need a complete clause before them or a matching mark earlier in the sentence.",
  }),
  "v8-grammar-boundaries-4": rewrite(
    "three kinds of clay",
    "white,",
    {
      passage:
        "The island's potters use three kinds of clay: red, which is dug from the ___ gray, which is traded, in small amounts, from the mainland; and white, which is found only beneath the roots of fallen trees.",
      choices: ["riverbank", "riverbank:", "riverbank;", "riverbank,"],
      explanation:
        "The items in this list contain commas of their own, and the second and third items are separated by a semicolon, so a semicolon must also separate the first item from the second. A comma would blur where one item ends, a colon would introduce rather than separate, and no punctuation runs two items together.",
    },
    "riverbank;",
  ),
  "extended-rw-butterflies": rewrite("To investigate why butterflies", "had counted", {
    passage:
      "To investigate why butterflies were rarely seen near one road, researchers established two observation areas with almost identical plants. They screened the first from the road and left the second open. By the time the research team dismantled the screens, its volunteers, who had rotated between the plots each morning, ___ dozens of visits to each plot. A difference became apparent only days later, when the researchers compared how much time butterflies spent feeding at flowers in the two areas, rather than comparing just the number of visits recorded.",
    choices: ["were counting", "had counted", "has counted", "would count"],
    explanation:
      "The subject is the plural “volunteers,” and the counting was finished before a past event, the dismantling of the screens, so the past perfect “had counted” is needed. “Were counting” describes counting still in progress rather than a finished total, “has counted” is present tense and singular, as if it agreed with “the team,” and “would count” places the counting after the screens came down.",
  }),
  "rw-q-0c92713a": rewrite("Early balloons could drift for hours", "However,", {
    passage:
      "Early balloons could drift for hours but could not be steered; pilots were entirely at the mercy of the wind. Inventors fitted some with oars and sails, but these made no headway. ___ by 1852 Henri Giffard had flown the first steam-powered airship, which could be directed against a light breeze.",
    explanation:
      "Giffard's airship succeeded where the earlier devices had failed, so the sentence contrasts with what comes before it, and “However” signals that contrast. Giffard is not another example of a failed device, so “For instance” and “Similarly” do not fit, and the earlier failures did not cause his success, so “Consequently” does not fit.",
  }),

  // ---- v22 rating round 6 ----
  // The passage called the diplomat "Count Orsay" and "he", then switched to "her" and "she".
  "v12-reading-words-1": rewrite("negotiated with Count Orsay", "expedience", {
    passage:
      "Few people who negotiated with Count Orsay came away without feeling that he had agreed with them. Admirers of the diplomat speak of his tact, but his letters suggest something closer to ___. He rarely expressed an opinion at all until he had learned which opinion would be welcome.",
    explanation:
      "Admirers call it tact, but the letters show that Orsay withheld his opinion until he knew which one would please, and adopting whatever view is welcome is expedience. Indecision would mean he could not choose, yet he chose readily once he knew the welcome answer; diffidence is shyness rather than calculation; and impartiality would mean favoring no side, whereas he took whichever side pleased.",
  }),
  // The first sentence stated the germination contrast so plainly that "differentiate" needed no
  // reading; now a shared label and a plan to merge the batches make "consolidate" tempting.
  "reviewed-rw-seed-vault": rewrite("looked identical under a microscope", "differentiate", {
    passage:
      "Two batches of seed recovered from a flooded vault carried the same faded label, and the botanist had planned to store them as a single collection. Under a microscope the seeds looked identical. Yet in trial sowings one batch germinated after a single cool night, whereas the other sprouted only after several weeks of cold. That requirement led the botanist to ___ the two batches, even though they shared a label and looked alike.",
    explanation:
      "The batches looked alike and shared a label, but one needed weeks of cold to sprout, and “even though” signals that the botanist acted against those likenesses, so she came to differentiate, or tell apart, the batches. Consolidate fits her original plan and the shared label, but the cold requirement is a reason not to merge them; propagate fits the trial sowings, not a response to the batches differing; and reconstruct fits the flooded vault and faded label, not a germination difference.",
  }),
  // Two sittings of the same number (a fresh test and an adaptive test) both delivered the
  // Curitiba sentence, once in Module 1 and once in Module 2. Module 2 now gets a different
  // sentence that tests the same rule, so the passage text never repeats across that pair.
  "sat-style-rw-boundaries-10-0-foundation": (q) =>
    q.id.startsWith("realism-v22-1-")
      ? rewrite(
          "Curitiba",
          "1970s,",
          {
            passage:
              "Because the village of Marsh End stood on soft clay that flooded every ___ its residents raised their houses on timber posts and kept their grain in lofts above the waterline.",
            choices: ["spring;", "spring,", "spring.", "spring:"],
            explanation:
              "The sentence opens with a dependent clause, “Because the village… flooded every spring,” and an introductory clause like this is joined to the main clause, “its residents raised their houses,” with a comma. Each of the other three marks would cut the “Because” clause off from the main clause it depends on, leaving it standing alone as a fragment.",
          },
          "spring,",
        )(q)
      : q,
  "v8-grammar-transition-56": rewrite("Photographs of the ruined abbey", "Ironically,", {
    passage:
      "Photographers in the 1890s documented the ruined abbey so that a record of its carvings would survive the weather that was slowly wearing them away. The photographs made the abbey famous, and its fame brought visitors in numbers that the soft stone floors could not bear. ___ the images that had been meant to preserve the building hastened its decay.",
    choices: ["Ironically,", "Nevertheless,", "For example,", "In addition,"],
    explanation:
      "The photographs were taken to preserve the abbey, yet the visitors they attracted wore it down, an outcome opposite to their purpose, so “Ironically” fits. The last sentence follows from the one before it rather than happening in spite of it, so “Nevertheless” does not fit; it sums up the earlier sentences rather than giving an example of them or adding a separate point.",
  }),
};

export function englishFixV22(q: ExamQuestion): ExamQuestion {
  const id = q.id.split("-pick-").at(-1)!;
  const fix = FIXES[id];
  return fix ? fix(q) : q;
}
