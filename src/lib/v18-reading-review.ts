import type { ExamQuestion } from "./exam-bank";

/** V18-only, after selection. Each triple follows the non-answer slots, never the answer slot.
 * Errors concern scope, causal identification, chronology, or the requested rhetorical goal.
 * Source passages, prompts and answers remain the grading authority.
 */
export const V18_READING_DISTRACTORS: Record<string, readonly [string, string, string]> = {
  "v12-literary-central-5": [
    "Women need activity to develop abilities that differ fundamentally from those possessed by men.",
    "Women's dissatisfaction arises from a preference for intellectual work over practical domestic work.",
    "Women's opportunities should expand because activity will make them as calm as society expects.",
  ],
  "v12-literary-inference-6": [
    "He treats fashionable customs as rules whose worth he assesses before deciding to follow them.",
    "He observes fashionable customs chiefly to distinguish himself from his superstitious ancestors.",
    "He considers fashionable customs valid only when they agree with his own personal preferences.",
  ],
  "reviewed-rw-catalog-omission": [
    "It explains why the catalog recommended varieties that the gardeners had already tried unsuccessfully.",
    "It identifies a practical reason the gardeners revised the catalog before the growing season began.",
    "It suggests that the ledger's extra varieties were recommendations supplied by alternative merchants.",
  ],
  "reviewed-rw-piano-restoration": [
    "A recording of an instrument's early sound can establish which replacement parts its technician should use.",
    "Replacing worn parts can recover an instrument's original sound even when musicians perceive a brighter tone.",
    "The brighter sound produced by replacement parts shows that earlier recordings misrepresent the instrument.",
  ],
  "reviewed-rw-architect-drafts": [
    "Drafts can show what was proposed, so the sequence of omissions alone establishes which costs proved excessive.",
    "Technical feedback explains changes between drafts, whereas aesthetic preferences explain only the final design.",
    "Unbuilt designs reveal rejected proposals, but only a completed building can show what an architect considered.",
  ],
  "reviewed-rw-drainage-map": [
    "It describes a visual change and then traces the decision that caused the town to remove a stream from its streets.",
    "It introduces a discrepancy between town maps and then explains how a survey corrected an earlier mapping error.",
    "It contrasts a historian's interpretation with a surveyor's and leaves their competing accounts of the stream unresolved.",
  ],
  "reviewed-rw-reed-flute": [
    "She regards the apprentice's results as evidence that her established design should use a wider range of reeds.",
    "She accepts the apprentice's different sound as an improvement that should replace the shop's usual sound.",
    "She reserves the rejected reeds for further trials before deciding whether they can produce usable instruments.",
  ],
  "reviewed-rw-microfilm-index": [
    "It explains why the historian considers the index a more dependable record of the election than the newspaper reports.",
    "It suggests that information absent from an index can be recovered only by consulting a second, more detailed index.",
    "It identifies the index's lack of geographical detail as the main reason the election reports were difficult to locate.",
  ],
  "reviewed-rw-maintaining-distance": [
    "Directions should bring visitors close to nests so that their interest in observing wildlife can continue to grow.",
    "Directions should identify overlooks chiefly when animals have already left their nesting sites for the season.",
    "Directions should prioritize the easiest route to an animal over the likelihood of seeing it from that route.",
  ],
  "reviewed-rw-focus-grain-salinity": [
    "Testing at six farms allowed breeders to identify a generally superior barley variety, although drainage differences prevented them from predicting the size of its advantage.",
    "Breeders replaced an initial ranking with ranges of yields because differences in drainage made the separate effects of salinity impossible to detect in their later farm trials.",
    "The broader trials showed that drainage determines the preferable barley variety independently of salinity, allowing breeders to replace soil-specific advice with a single drainage rule.",
  ],
  "reviewed-rw-focus-gate-route": [
    "She believes that a second entrance would make the garden path unnecessary for members of the public.",
    "She expects delivery carts to need a new route only on the market days when the gate is unlocked.",
    "She wants the council to divert pedestrians to a new entrance while carts continue using the short path.",
  ],
  "reviewed-rw-focus-draft-markings": [
    "It suggests that the printed edition was revised to incorporate pauses heard in an earlier performance.",
    "It provides evidence that the composer's breathing directions originated in the recorded performance.",
    "It establishes that omissions from the printed score caused performers to place pauses inconsistently.",
  ],
  "reviewed-rw-focus-observatory-visitor": [
    "The older telescope remains valuable chiefly because its measurements establish that the newer telescope produces less dependable observations.",
    "The older telescope's long history indicates that astronomers use the newer instrument mainly to demonstrate recent advances to visitors.",
    "The newer telescope can replace the older record because improved instruments remove the need to compare measurements across decades.",
  ],
  "reviewed-rw-focus-public-clock-report": [
    "It suggests that the chronicle establishes the precise duration of the repair more reliably than the report of the repair itself.",
    "It explains why descriptions of late meals cast doubt on the repair report's claim that the clock was operating again by Saturday.",
    "It argues that records of ordinary routines are reliable only when their writers connect those routines to a public event.",
  ],
  "reasoning-rw-v5-8": [
    "Birds leave earlier in unusually warm years when coastal food declines, regardless of when insects first emerge inland.",
    "Birds arriving inland early find more insects than later arrivals, but coastal food availability declines before departure.",
    "Inland insects emerge earlier in unusually warm years, but birds depart at the same time regardless of emergence dates.",
  ],
  "reasoning-rw-v5-10": [
    "Seeds from large colonies below river crossings remain buoyant in laboratory water, while seeds from smaller upstream colonies float for a shorter period under the same conditions.",
    "On rivers regularly visited by the same maintenance vehicles, new colonies appear downstream of established colonies, while comparable upstream sites remain free of the plant.",
    "Vehicles visit several rivers with established plant colonies, but new colonies occur at similar rates at crossings visited by those vehicles and at crossings the vehicles never visit.",
  ],
  "reasoning-rw-v5-13": [
    "An initial judgment about a character's confidence is confirmed by showing that reported conversations support her explanations of others.",
    "An apparent contradiction is resolved by distinguishing a character's private uncertainty from the confidence she displays to her neighbors.",
    "A critic's initial assessment is qualified by showing that the narrator becomes less certain as she learns more about her neighbors' motives.",
  ],
  "reasoning-rw-v6-16": [
    "During the festival, attendance increases most among visitors from neighborhoods served by the new route, but no records distinguish operating days from days with suspended service.",
    "After the festival, market attendance remains above its earlier level, with similar increases on days the route operates and comparable days it is suspended for scheduled maintenance.",
    "On days the route operates after the festival, surveyed visitors report shorter travel times, but attendance is similar to that at a comparable market receiving no new transport service.",
  ],
  "reviewed-rw-v4-9": [
    "A discrepancy between memory and a recording raises a question that a comparison of dated scores leaves the composer unable to resolve.",
    "An initial explanation is confirmed when written records show that performances had departed from the composer's original tempo markings.",
    "A comparison of records prompts a composer to reinterpret early recordings as evidence that her memories of performances were inaccurate.",
  ],
  "extended-rw-peat": [
    "The common spike identifies rail traffic as a regional source despite differences in local drainage.",
    "The cores establish that the metalworks changed its fuel in the exact year that rail traffic increased.",
    "The sites' different drainage systems make separate local sources more likely than a shared airborne one.",
  ],
  "extended-rw-moths": [
    "Some moths reached each entrance during the initial, shorter observation interval.",
    "Observers counted moth arrivals at both lighted and dark entrances in the first trial.",
    "The second trial recorded approaches as well as arrivals at both entrance types.",
  ],
  "extended-rw-sketches": [
    "To explain why a revised chronology required a curator to reverse the sequence of works in a display.",
    "To show how a curator used loose contours to confirm an earlier judgment about the order of production.",
    "To argue that visitors' first impressions provide a more reliable chronology than examination of the works.",
  ],
  "extended-rw-seeds": [
    "The cold-water treatment improved all stored seeds equally, regardless of the conditions where they were collected.",
    "The older seeds from wet fields needed longer storage than the other seeds before their viability could be assessed.",
    "Collecting seeds in wet fields caused a permanent decline in viability that the treatment could not reverse.",
  ],
  "extended-rw-trains": [
    "The second district's similar gains establish that festivals account for the increase at station businesses even on evenings with no festival.",
    "The greater nonfestival gains at station businesses show that the late-night service accounts for the entire sales increase in both districts.",
    "The shared festival schedule makes the second district unsuitable for assessing whether station businesses benefited from late-night trains.",
  ],
  "extended-rw-copper": [
    "Elaborate pins made with the rare alloy were especially common among casts from a particular mold.",
    "The rare alloy occurred in the elaborate designs more frequently than it occurred in simpler designs.",
    "The surviving records do not establish how workshops received the copper alloys used in their pins.",
  ],
  "extended-rw-tide": [
    "Offspring from the two groups close their shells at similar speeds after being reared under identical wave conditions.",
    "After a longer period in identical calm tanks, both groups continue to close their shells at similar speeds in repeated tests.",
    "A repeat trial finds small inherited differences between groups alongside large behavioral changes after wave exposure.",
  ],
  "extended-rw-survey": [
    "Online tours changed how visitors allocated their time, establishing that digital access can redirect engagement without reducing the total visit.",
    "Similar total time in the building indicates that the online tour had no effect on engagement, despite differences in the locations visitors chose.",
    "The participants' reduced use of the famous display shows that the online tour displaced engagement overall, despite their longer reading-room visits.",
  ],
  "extended-rw-falcon": [
    "To establish how nesting preferences of past falcon populations differed from those of falcons now occupying bridges and cliffs.",
    "To determine whether cameras installed near bridges have caused falcons to choose those structures more frequently than cliffs.",
    "To compare historical hikers' lists with modern camera records by reconstructing nests occupied before cameras were installed.",
  ],
  "extended-rw-grain": [
    "Newly dated pits at neighboring settlements were dug during the same dry period, and their capacity was smaller than that of pits in these villages.",
    "Grain from these villages appears at distant settlements only in deposits formed well after local weather improved and the large pits were abandoned.",
    "Residues show that the large pits stored locally grown grain, with enough grain in each pit to cover several years of one household's estimated needs.",
  ],
  "extended-rw-map": [
    "One mapmaker copied the other, adding the indentation after consulting the lost chart independently.",
    "Both mapmakers copied the lost chart completely, including all the smaller errors on their own maps.",
    "Both mapmakers observed the same coast independently, and the lost chart copied their shared error.",
  ],
  "extended-rw-reef": [
    "The apparent increase disappeared within depth bands, showing that greater sampling of deep sites accounts for the entire change.",
    "The initial estimate understated the increase because greater sampling of deep sites concealed gains within the shallower bands.",
    "The within-depth gains establish that fishing restrictions caused the increase, while the change in sampling affected only its size.",
  ],
  "extended-rw-orchard": [
    "It confirms her memory of the boundary by identifying where her grandfather originally planted trees.",
    "It challenges her practical knowledge by showing that the orchard changed before her grandfather arrived.",
    "It explains her mistaken recollection as a result of the family's having sold the orchard decades earlier.",
  ],
  "extended-rw-glass": [
    "To show how a temperature-controlled follow-up confirmed an initial explanation of sunlight's effect on glass.",
    "To explain why a laboratory replaced its original measurements with results from a more uniform chamber.",
    "To argue that measuring incidental features can establish which coating offers the greatest glass strength.",
  ],
  "extended-rw-wind": [
    "An advantage under common conditions establishes that an algorithm will outperform competitors in other wind distributions.",
    "Performance losses in rare conditions can be excluded from total output because their contribution to the average is zero.",
    "The overall advantage indicates that the trial algorithm must also outperform its competitor at the highest wind speeds.",
  ],
  "extended-rw-pottery": [
    "Potters on both islands use similar decorative tools, but vessels bearing the motif are made predominantly from one island's clay.",
    "The motif appears on local clay at both sites, but its earliest examples predate any evidence that their vessel shapes grew similar.",
    "The same decorative technique appears on local vessels at both sites only after sustained shipping of finished pots is established.",
  ],
  "extended-rw-ice": [
    "The coating reduced the force needed to detach ice before samples were exposed to airborne dust.",
    "Dust exposure reduced the advantage while measurements detected no change in coating thickness.",
    "Repeated dust exposure diminished the initial benefit under the laboratory's testing conditions.",
  ],
  "extended-rw-clay-notes": [
    "The trial compared dry storage, the method formerly used for local clay, with storage of a second set of samples kept damp.",
    "Flexibility was the team's main measure of reuse, and storage temperatures varied over the course of the entire year.",
    "Dry samples lost substantial flexibility at high temperatures, a result recorded during the clay storage experiment.",
  ],
  "extended-rw-long-marionette": [
    "To establish that the mechanic's interest in performances developed after the notebook was compiled, explaining why its entries focus on equipment rather than the actors' artistic work.",
    "To show that the notebook and the letters served the same purpose, with their different subjects reflecting changes in which problems the mechanic encountered during the company's tours.",
    "To suggest that the notebook omitted commentary about actors because the mechanic expected performers to consult it, whereas his private letters could express less favorable judgments.",
  ],
  "extended-rw-long-copies": [
    "The librarian retains disagreements within the text to reconstruct the author's preferred version, treating differences among workshops as printing errors that a clean view can subsequently eliminate.",
    "The librarian treats the disagreements as evidence of changing plant names but confines them to a separate list so readers can consult a single corrected text without encountering variant readings.",
    "The librarian places every disagreement in the text because all readers need the history of the workshops' revisions, replacing the proposed clean reading text with a single historical display.",
  ],
  "extended-rw-long-noticeboard": [
    "The circulars' longer explanations indicate that officials increased reading demands, establishing that literacy improved when the noticeboard signs became shorter.",
    "Since some circulars were lost, shorter noticeboard signs indicate that declining literacy reduced access to information despite longer explanations being available elsewhere.",
    "References to circulars show that shorter signs served residents unable to read full explanations, while households with stronger reading skills used the longer printed notices.",
  ],
  "v12-reading-inference-34": [
    "drawn most of its new users from people who previously avoided visiting the park.",
    "increased total attendance as much as it increased attendance at the paved path.",
    "reduced use of other paths by making the park less attractive to their visitors.",
  ],
  "v12-reading-inference-39": [
    "birds can distinguish the spots clearly from the wings.",
    "birds locate the moths mainly by their wing shape.",
    "there is enough light for birds to inspect the details.",
  ],
  "v12-structure-structure-1": [
    "To show how a builder concealed practical difficulties beneath a deliberately unified visual design",
    "To explain why later admiration for a bridge obscured its builder's failure to realize his original plan",
    "To contrast a bridge's accidental beauty with its engineer's preference for purely practical solutions",
  ],
  "v12-structure-structure-3": [
    "It explains why the curator considers the ledger more accurate than the museum's account of mining.",
    "It reveals that the visitors' interest in machinery reflects their ignorance of how miners worked.",
    "It shifts attention from the ledger's contents to the conditions in which it was preserved.",
  ],
  "v12-structure-structure-9": [
    "It shows that his comments concerned the quality of apples rather than memories of his former orchard.",
    "It suggests that the strange town offered an opportunity to replace the orchard he had previously lost.",
    "It indicates that his criticism of the apples softened as his memories of the orchard gradually faded.",
  ],
  "v12-structure-structure-10": [
    "It presents a complaint about a machine and then shows how a writer solved its technical flaws.",
    "It contrasts two predictions about a technology and then leaves their relative merits unresolved.",
    "It describes an expected benefit of a technology and then shows why a user's experience qualified it.",
  ],
  "v14-language-synthesis-59": [
    "Designed by Pilar Danjuma, the Wren Street library opened in 1953 and has shelves no higher than one meter, as well as a garden with a pond.",
    "The Wren Street library has a garden with a pond, and its architect, Pilar Danjuma, wanted children to be able to reach every book without help.",
    "At the Wren Street library, which opened in 1953, Pilar Danjuma's design includes both a garden pond and bookshelves no more than one meter high.",
  ],
  "v8-language-synthesis-74": [
    "Tidal mills used water collected behind a gate at high tide, releasing it through a wheel at low tide, while river mills used the flow of water in rivers to turn their wheels.",
    "Unlike river mills, which could work whenever their rivers flowed, tidal mills could work for only several hours around low tide, when pond water was released through a wheel.",
    "At high tide, a pond behind a gate supplied a tidal mill with water that would later turn its wheel; river mills instead depended on water flowing along the course of a river.",
  ],
  "v8-language-synthesis-75": [
    "Founded in 1977 by Kenyan biologist Wangari Maathai, the Green Belt Movement planted trees that reduced erosion and supplied firewood.",
    "The Green Belt Movement's founder, Kenyan biologist Wangari Maathai, received the Nobel Peace Prize in 2004, years after founding it.",
    "Founded by a Kenyan biologist in 1977, the Green Belt Movement paid rural women small sums as part of its tree-planting work.",
  ],
  "v8-language-synthesis-76": [
    "Researchers investigating nest moves shaded half the nests in a field, leaving the other nests exposed to sunlight throughout the trial.",
    "Within a month, shaded colonies moved to new nests, whereas most colonies in nests left exposed to sunlight remained where they were.",
    "The lamp used beneath some of the shades produced warmth and very little light during the researchers' investigation of ant colonies.",
  ],
  "v8-language-synthesis-77": [
    "Produced in Mexico City around 1541, the Codex Mendoza contains Indigenous artists' images recording tribute paid by towns to Aztec rulers.",
    "Indigenous artists painted images for the Codex Mendoza, and a Spanish priest added commentary to the images in this work from around 1541.",
    "The images in the Codex Mendoza record towns' tribute payments to Aztec rulers; the codex itself was produced in Mexico City around 1541.",
  ],
  "v8-language-synthesis-78": [
    "Many migrating songbirds fly at night, and lit buildings can attract and disorient them, increasing the risk of collisions with buildings.",
    "A convention center turned off half its lights on selected nights, and collisions at the building fell by about 60 percent on those nights.",
    "Managers concerned about migrating songbirds should recognize that the birds often travel at night, when lit buildings attract and disorient them.",
  ],
  "v8-language-synthesis-79": [
    "In her Symphony in E Minor, written in 1932, Florence Price retained the four-movement European form and gave the title Juba Dance to the symphony's third movement.",
    "Juba, a dance developed by enslaved African Americans and accompanied by patting the body, provides the title of the third movement of Florence Price's 1932 Symphony in E Minor.",
    "European symphonies of the time often had a scherzo as the third of four movements, and Florence Price wrote her own four-movement Symphony in E Minor during that period, in 1932.",
  ],
  "v8-language-synthesis-80": [
    "Researchers compared sourdough starters kept by bakers in many different countries, examining starters that contained both wild yeast and bacteria.",
    "The starters in the study contained wild yeast and bacteria, and differences among them were more closely associated with feeding frequency than with geography.",
    "Researchers expected starters from the same region to resemble each other when they began comparing sourdough starters kept by bakers in many countries.",
  ],
  "v8-language-synthesis-81": [
    "Salma Idris studies a Cairo spice merchant's account books, which list gifts as well as the merchant's purchases and sales to other people.",
    "Most scholars have treated the gifts listed in the Cairo spice merchant's account books as personal expenses and have largely ignored them.",
    "Historian Salma Idris argues that gifts listed alongside purchases and sales in the Cairo merchant's account books were part of his business.",
  ],
  "v8-language-synthesis-83": [
    "Urban trees provide cooling by casting shade and releasing water vapor, and their cooling through water vapor declines when the trees do not have enough water.",
    "The city in a dry region must select trees for its streets, where broad and dense crowns can cast more shade than crowns that are less broad and dense.",
    "The city should consider that cooling from water vapor declines when trees lack water, although the amount of shade does not depend on the water a tree has.",
  ],
  "v8-language-synthesis-84": [
    "Daphne Orr compared the installments of Cora Lindgren's The Long Tide, published in 1902–1903, with the author's draft to examine where chapter breaks occurred.",
    "Serial novels often ended installments at suspenseful moments, and The Long Tide by Cora Lindgren was published in serial form over the years 1902 and 1903.",
    "In Cora Lindgren's draft of The Long Tide, chapter breaks occur at calm moments; Daphne Orr examined that draft while studying the novel's serial installments.",
  ],
  "v8-language-synthesis-86": [
    "Researchers recorded a booming dune in two seasons, noting that its sand grains remained unchanged while the dry layer was thicker and the pitch lower during summer.",
    "One proposed explanation links the pitch of booming dunes to sand-grain size; a competing explanation links it to the thickness of a dune's dry surface layer.",
    "Booming is a low hum produced by some sand dunes, and researchers studying its pitch recorded a dune whose dry layer became thicker during the summer season.",
  ],
  "v8-language-synthesis-87": [
    "Khipus are knotted cords used by the Inca to record information, and anthropologists can read numbers represented by many of the knots found on these cords.",
    "Anthropologists can interpret numbers in many khipu knots, although some knots on the Inca's information-recording cords do not fit the known numerical system.",
    "The knots on the two Peruvian village khipus are not their only varying features: the cords also differ in the fiber and color used to make them.",
  ],
  "v14-language-synthesis-54": [
    "The sea clock H4, finished in 1759, used a fast-beating balance wheel rather than a pendulum and lost only about five seconds on a voyage lasting 81 days.",
    "Navigators needed accurate time to calculate longitude at sea, and H4, a sea clock completed in 1759, lost about five seconds during an 81-day voyage.",
    "Pendulum clocks were the most accurate clocks of the seventeenth century, while the sea clock called H4 was finished in 1759 and used a balance wheel.",
  ],
  "v14-language-synthesis-56": [
    "In 2006, a researcher wearing a rubber mask trapped crows on a campus to study their memory of people who had threatened them.",
    "For years after a researcher in a rubber mask trapped campus crows, people wearing that same mask were scolded by crows.",
    "People in a different mask, which had not been worn during trapping, were ignored in the study of wild crows' responses to people.",
  ],
  "v14-language-synthesis-57": [
    "Ada Renwick designed public schools in three cold northern cities, and winter attendance rose in all three after warm-water pipes were installed beneath benches along the walls.",
    "Renwick's schools used warm-water pipes beneath benches along every wall, and winter attendance in the three northern cities rose after the schools received that heating design.",
    "In schools of the time, a large stove at the front made students near it too hot and students at the back too cold; Renwick designed schools in three northern cities.",
  ],
  "extended-rw-bridge-notes": [
    "The ferry could carry cars but not heavy trucks, and the engineer prioritized keeping the heavy-truck route available.",
    "The original project plan called for both spans to close at once, whereas the revision kept one span open for traffic.",
    "The engineer's revised plan prolonged construction by four months by staging work on the bridge's two spans.",
  ],
  "extended-rw-theater-notes": [
    "The original story reveals its ending in a narrator's letter, and details in that letter express doubts about the events.",
    "The adaptation presents the ending in scenes written for the stage production, with the events kept in the story's sequence.",
    "The stage adaptation presents the events in the same sequence as the original story, including the events of the ending.",
  ],
  "extended-rw-hill-notes": [
    "The plots had comparable slopes and soils, and both used the same grass species at the same planting density.",
    "Plot A had uninterrupted grass cover, whereas Plot B had strips of that grass separated by unplanted gaps.",
    "The experiment was limited to the specified grass species and gap spacing rather than testing other designs.",
  ],
  "extended-rw-lamp-notes": [
    "Each lamp model used its own set of fully charged batteries, and brightness was measured at intervals.",
    "The trial measured brightness at intervals but did not calculate either lamp's cumulative light output.",
    "Both portable lamps were still operating after six hours, and neither was assessed in outdoor settings.",
  ],
  "reviewed-rw-train-stop-notes": [
    "The pilot schedule removed one low-traffic stop, and total ridership showed little change during its first month of operation.",
    "Through riders' train journey became six minutes shorter after a low-traffic stop was removed from the pilot rail schedule.",
    "Riders who had boarded at the removed stop walked farther to reach another station during the trial of the revised schedule.",
  ],
  "reviewed-rw-v4-10": [
    "Residents requested evening visits from the mobile library because many of them worked during its earlier daytime visiting hours.",
    "The mobile library began visiting three rural villages in the evening, and borrowing increased in two while remaining stable in one.",
    "The library's evening visits followed residents' requests, and the village with stable borrowing had bus service that ended early.",
  ],
  "reviewed-rw-v4-11": [
    "The atlas reproduces two surveys of the same coast at the same scale, one showing a wider exposed shore than the other.",
    "The second survey marked the boundary at low tide and showed a wider exposed shore in the historical atlas of coastal surveys.",
    "The first survey marked the land-water boundary at high tide, and the atlas reproduces that survey at the scale of the second.",
  ],
  "rw-varied-notes-1": [
    "The city installed its first demonstration basin along a pedestrian path, where volunteers regularly took measurements of its water level.",
    "Sedges in the basin tolerate occasional flooding, and collected water gradually drains through the soil after being held there temporarily.",
    "Volunteers measured water at the demonstration basin, whose pale edge tiles made the waterline visible when the surrounding ground was dark.",
  ],
  "rw-varied-notes-2": [
    "Children traced the same words using one assigned guide each, and both groups received equal time before a planned trial with another age group.",
    "The investigators recorded the number of letters resting on the baseline and planned to repeat the handwriting test with a second group of children.",
    "The experiment compared a guide with a raised line and a guide printed flat on the page, with every child using only one guide during the trial.",
  ],
  "rw-varied-notes-3": [
    "River Thread appeared at Palmer House when Paths in Cloth first opened in 2021, before moving to Stoneworks Gallery for conservation in 2023.",
    "Stoneworks Gallery received River Thread for conservation in 2023, during a period when visitors could not see the exhibition's woven panel.",
    "An unfinished border sample in Bell Museum's East Room shows how a woven panel's border was constructed for the exhibition Paths in Cloth.",
  ],
  "rw-varied-notes-4": [
    "The harbor report describes a sensor beside the channel marker that recorded water depth at the entrance used by vessels preparing to depart on their scheduled journeys.",
    "A tide window is a time interval based on harbor-entrance depth, and it ends when the water falls below the minimum even if a crew has finished its preparations.",
    "The sensor beside the channel marker supplied the harbor with water-depth records, and the report describes some vessels' requirements for crossing that harbor's entrance.",
  ],
  "rw-varied-notes-5": [
    "The study sought to compare shade provided by cloth shelters with shade from nearby trees, with an open area providing a further point of comparison.",
    "Investigators omitted readings during an unexpected period of rain because the pavement conditions had changed during the three-hour measurement session.",
    "The team compared tree shade and cloth shade, excluding measurements recorded during an unexpected spell of rain when sidewalk conditions had changed.",
  ],
  "rw-varied-notes-6": [
    "The archive retained its original reels and cassette copies after volunteers began converting selected recordings into digital files for a searchable catalog in 2008.",
    "Volunteers began digitizing selected recordings for a searchable catalog in 2008, while the municipal office continued to retain the collection's physical reels and cassettes.",
    "The municipal office began storing original recordings on reels in 1974; those reels remained in the collection after the archive began work on a searchable digital catalog.",
  ],
  "rw-varied-notes-7": [
    "The Bracken carried twelve modular planting trays to a demonstration event, where visitors watched the crew replace a damaged tray without moving the other trays.",
    "Leda Nassif designed the Bracken barge to carry modular planting trays to waterfront sites, and its prototype carried a dozen trays to a public demonstration.",
    "A deck rail on the Bracken allows the crew to exchange individual planting trays without moving the others, as demonstrated when a damaged tray was replaced.",
  ],
  "rw-varied-notes-8": [
    "An illustrator filled in missing sections of the photograph for a repaired image useful in exhibitions that focus on the scene depicted rather than on the paper's condition.",
    "The two files depict the same photographed scene, with one showing stains and tears on the original paper and the other including sections filled in by an illustrator.",
    "The archive's repaired file shows the photographed scene with missing portions supplied by an illustrator, and this version is useful in exhibitions about the depicted scene.",
  ],
  "rw-varied-notes-9": [
    "Investigators observed two trail junctions with similar visitor totals before the new signs were installed, retaining both sign versions during the same two-week study period.",
    "The study tested whether estimated walking times helped visitors select a route, with investigators using two trail junctions and keeping both new signs in place for two weeks.",
    "Before replacing the roadside signs, investigators compared visitor totals at two trail junctions; they then studied the new signs at both locations over the same two-week period.",
  ],
  "rw-varied-notes-10": [
    "Fences delayed planting near the upstream plot the previous year, and researchers lacked independent counts of mature plants previously growing there.",
    "The team counted five seedlings at the upstream plot and had no independent data about the mature plants that had previously grown near that plot.",
    "The researchers surveyed three plots beside an urban river after fencing had delayed planting near one plot during the preceding year's planting period.",
  ],
  "rw-varied-notes-11": [
    "Maya Rami brought rubbings from boundary stones to the municipal library in 2017, and the library labels them in the stones' order along the old boundary.",
    "Rubbings are made by shading paper laid on carved surfaces to record raised areas, and Maya Rami brought a set of boundary-stone rubbings to the library in 2017.",
    "The library orders its boundary-stone rubbings as walkers encounter the stones going north, while paint later made some of the original carvings difficult to read.",
  ],
  "rw-varied-notes-12": [
    "The packed dirt route held standing water after light rain, and the service observed three routes under comparable conditions without measuring surface traction.",
    "The trail service observed a gravel route, a packed dirt route, and an elevated wooden route after comparable periods of light rain, without testing surface traction.",
    "The guide is intended for visitors who want to avoid puddles after light rain, and the trail service's observations concerned standing water rather than traction.",
  ],
  "rw-q-b789f8b0": [
    "By favoring rain gardens over wetlands for handling the largest storms",
    "By treating wetlands as a way to replace water absorption with storage",
    "By saying wetlands work best in places where rain gardens absorb no runoff",
  ],
  "v18-reading-evidence-text-9": [
    "Children with early interest in letters sought more reading aloud even when parents had agreed to a fixed reading time.",
    "Children read to nightly learned earlier than children with similar initial letter interest who were not read to nightly.",
    "Children whose parents read to them for the fixed time enjoyed the sessions more than children who were not read to nightly.",
  ],
  "v18-reading-cross-text-10": [
    "He would accept the shade explanation but argue that trees attract shoppers only after the trees have grown large enough to cool the street.",
    "He would question the reported sales effect because the planting study compared streets with different initial levels of commercial activity.",
    "He would favor the shade explanation because delayed planting provided a comparison that separated cooling from other effects of trees.",
  ],
  "v8-reading-evidence-text-18": [
    "Crows drop more nuts on roads than on nearby paving and retrieve cracked nuts more often than intact nuts, without changing retrieval times with traffic.",
    "Crows avoid dropping nuts on roads when vehicles stop for pedestrians but drop more nuts once traffic resumes, leaving most cracked nuts unretrieved.",
    "Crows return more often to busy roads where nuts cracked previously, but retrieve nuts at similar rates during moving traffic and pedestrian stops.",
  ],
  "v8-reading-cross-text-37": [
    "Keeping a promise to the dead fulfills a debt still owed to its recipient.",
    "The recipient's ability to release a promisor determines the duty's force.",
    "A promise's moral force rests on whether its breach can disappoint someone.",
  ],
  "v12-literary-structure-32": [
    "To explain how two related qualities develop from differing degrees of self-approval",
    "To argue that concern for one's public reputation is an indirect form of self-esteem",
    "To show why a favorable view of oneself encourages a favorable impression on others",
  ],
  "v12-literary-structure-33": [
    "It suggests that Lily mistakes symbols of social belonging for personal power.",
    "It suggests that Lily's attachment to luxury causes her to resist social duties.",
    "It suggests that Lily's social position hides the loss of wealth she fears.",
  ],
  "v12-literary-structure-43": [
    "They turn the bird's seasonal observations into a warning against dwelling on former beauty.",
    "They identify the fading season as the reason the bird has lost the ability to sing.",
    "They suggest that the bird's song compensates for the beauty that the season has already lost.",
  ],
  "reviewed-rw-focus-school-maps": [
    "The clerk's note suggests that the printed map was a simplified version prepared before the city had settled the exceptions shown on its internal map.",
    "The memo suggests that clerks used the two maps for different years' assignments, retaining an older division for parents whose children were enrolled.",
    "The handwritten instructions suggest that the internal map recorded parents' requests for exceptions rather than assignments already decided by the city.",
  ],
  "reviewed-rw-focus-unseen-birdsong": [
    "At the forest edge, A recordings are detected farther away only at a higher playback volume, while equal-volume A and B recordings have similar detectable ranges in both habitats.",
    "At equal playback volume, A recordings are detected farther away than B recordings both at the forest edge and inside the forest, with an equally large distance advantage in both habitats.",
    "At the forest edge, microphones record more naturally singing A birds than B birds, while equal-volume playback trials give both species similar detectable ranges in both forest habitats.",
  ],
  "reasoning-rw-v5-0": [
    "The uncounted wall fragments make the larger settlement's jar imports uncertain, but its lower imports per household still establish lower trade.",
    "Wall reuse affected how many imported fragments survived, so the lower count chiefly reflects differences in how long pottery remained usable.",
    "Counting only intact imported jars at both settlements would resolve the comparison because reuse as building material affected fragments alone.",
  ],
  "reasoning-rw-v5-2": [
    "The adult-visit increase indicates that existing users attended more often, even if the relocated class explains part of the change.",
    "The similar children's totals make the adult class the most likely source of the increase, though the city cannot identify which visits came from it.",
    "The records support a rise in the number of adult users, but not in the number of children using the centers, since children's visits barely changed.",
  ],
  "reasoning-rw-v5-3": [
    "Equal growth rates in the controlled trial suggest that soil rather than inherited traits explains the original difference, although the role of salinity remains unknown.",
    "The matched trial shows that both populations respond similarly to changes in growing conditions, even though salt exposure and drought could affect their rates differently.",
    "The original habitats reveal different growth, but the identical rates in the trial indicate that neither population has a growth advantage under environmental stress.",
  ],
  "reasoning-rw-v5-7": [
    "Because the training collections differ, similar instruction scores suggest that the broader-trained program has an advantage on longer texts not evaluated in the study.",
    "The similar scores suggest that contextual interpretation is unimportant to translation accuracy, although conversations may include more idioms than the tested texts.",
    "The evaluation supports choosing the program trained on technical manuals for short instructions, while leaving performance on conversations unresolved for both programs.",
  ],
  "reviewed-rw-v4-5": [
    "A's recovery after drying indicates that absorbed moisture explains the change, while B's steadier results reflect slower moisture uptake.",
    "B's unchanged humid-air performance makes it preferable for variable conditions, even though A was initially more effective when dry.",
    "A's return to near its earlier performance shows that humidity alters its rate of heat loss only while the material remains in humid air.",
  ],
  "extended-rw-long-paired-sand-dunes": [
    "The later photographs are more reliable measures of path width, so they support the claim that ropes narrowed paths despite differences in weather between the photographs.",
    "Ropes may influence visitors, but the recovery of vegetation establishes that weather, rather than changed behavior, accounts for the narrower paths in the later photographs.",
    "Comparing roped and unroped paths in the same weather would establish whether the ropes improved plant recovery, which must occur before paths can become narrower.",
  ],
  "extended-rw-long-statistical-museum": [
    "Among visitors offered the audio tour, those who completed every recording reported more interest than those who stopped early, including visitors with the same initial interest.",
    "Visitors offered either resource reported more interest after using it, but the increase was similar for the two groups when nonfinishers were included in their assigned groups.",
    "Visitors who finished the audio tour reported more interest than those who finished the written guide, after nonfinishers in both lottery groups were excluded from the comparison.",
  ],
  "v18-reading-structure-3": [
    "To use a reporter's tally to suggest that early drivers consciously resisted the authority represented by new traffic signals",
    "To explain how early traffic signals became effective once drivers learned to interpret red lights as requests rather than rules",
    "To question whether a reporter's count of stops can reveal drivers' care, since slowing at red lights could serve a similar purpose",
  ],
  "v18-reading-inference-7": [
    "the fare reduction may have helped riders on all routes by shifting demand beyond the trial routes.",
    "the unchanged fares mattered little because riders on those routes chiefly used the evening hours.",
    "the city can attribute the shared ridership increase to longer hours independently of other changes.",
  ],
};

/** Routine inherited items: verdicts apply only after v18 selection. */
export const V18_READING_STANDARD = [
  "v8-language-form-43",
  "rw-q-843cd1f9",
  "v8-grammar-form-41",
  "sat-style-rw-transition-9-0-advanced",
  "reasoning-rw-v5-14",
  "v8-grammar-form-46",
  "v8-grammar-transition-57",
] as const;

export function readingDemandV18(q: ExamQuestion): ExamQuestion {
  if (q.section !== "rw" || q.input !== "choice") return q;
  const sourceId = q.id.split("-pick-").at(-1)!;
  if ((V18_READING_STANDARD as readonly string[]).includes(sourceId))
    q = { ...q, difficulty: "standard" };
  const wrong = V18_READING_DISTRACTORS[sourceId];
  if (!wrong) return q;
  let index = 0;
  return {
    ...q,
    choices: q.choices.map((choice, i) => (i === Number(q.answer) ? choice : wrong[index++]!)),
  };
}
