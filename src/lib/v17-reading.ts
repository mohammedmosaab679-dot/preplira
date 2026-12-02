import type { ExamQuestion } from "./exam-bank";

/** Reviewed against each passage. Order is the three non-answer slots, after selection.
 * Keep the source answer and all source text intact, including v15's earlier review.
 */
export const V17_READING_DISTRACTORS: Record<string, readonly [string, string, string]> = {
  "v12-literary-structure-43": [
    "They explain why the bird expects the lost flowers of spring to return before autumn.",
    "They recommend that the bird stop singing when the season's remaining beauty disappears.",
    "They resolve the bird's concern by showing that seasonal decline need not involve loss.",
  ],
  "reviewed-rw-heat-sensor": [
    "The indoor sensors agreed because their network cables prevented the afternoon heat from affecting the readings they recorded.",
    "The platform survey showed that severe afternoon heat was less common where riders waited than the indoor readings had suggested.",
    "The later survey revealed that disagreement among the indoor sensors had concealed the severe heat experienced by waiting riders.",
  ],
  "reviewed-rw-reading-room-rule": [
    "The archive's trial showed that protecting fragile books required researchers to abandon full-page photographs in favor of partial images.",
    "Researchers persuaded the archive to replace its foam supports with an adjustable camera stand that supplied the same protection for books.",
    "The archive adopted foam supports after a trial revealed that researchers' adjustable camera stands were damaging the fragile books they used.",
  ],
  "v12-literary-structure-32": [
    "To rank pride and vanity by the strength of their influence on people's behavior",
    "To trace concern for others' opinions to an initially favorable opinion of oneself",
    "To show how vanity expresses the same concern for oneself that constitutes pride",
  ],
  "v12-literary-structure-33": [
    "It suggests that Lily's bracelet offers freedom from her society's demands.",
    "It suggests that rejecting luxuries has made Lily a victim of her society.",
    "It suggests that greater luxury could release Lily from her present fate.",
  ],
  "v10-language-synthesis-86": [
    "Because gamelan is played in Java and Bali, instruments from the two places cannot belong to the same set.",
    "A gamelan sounds out of tune until musicians mix its instruments with those belonging to another set.",
    "Musicians avoid mixing sets because separate tuning lets each instrument work equally well in other gamelans.",
  ],
  "reviewed-rw-host-plant": [
    "With flowers visible in moonlight and their scents circulating freely, moths approach R more often than S.",
    "With both species visible and scented, moths approach R sooner but spend equal amounts of time on either plant.",
    "With both flowers hidden and their scents mixed, moths approach the combined scent more often than scentless air.",
  ],
  "reviewed-rw-sand-dunes": [
    "Records show that before planting, the two dunes chosen for grass lost less sand than the unplanted dune during winters with similarly strong winds.",
    "Records show comparable sand loss at all three dunes during the winter after planting, with each losing less in calm weeks than during storms.",
    "Records show that grass on both planted dunes developed similar roots after winter, although no measurements of earlier sand loss were available.",
  ],
  "reviewed-rw-rail-survey-precision": [
    "The later map’s centimeters corrected the worn chain’s extra two meters, so its finer increments removed the error in the earlier survey.",
    "Because the chain was two meters too long, the earlier survey’s meter measurements were more accurate than the later map’s centimeters.",
    "Both used the same worn chain, so reporting centimeters instead of meters changed the distances measured without changing the chain’s length.",
  ],
  "reviewed-rw-orchard-time": [
    "Warmer trees visited by A produce more fruit than cooler trees visited by B, even within the same orchard.",
    "Equally warm trees visited by both A and B produce more fruit than trees from which both insects are excluded.",
    "Trees visited only by A produce more fruit in warm plots than in cool plots, with no trees exposed only to B.",
  ],
  "reviewed-rw-migration-notes": [
    "With no comparison bay, the higher counts after the lighting change establish that lighting alone altered the plovers’ flights.",
    "Because counts were higher only from midnight to 2 a.m., the study establishes that lighting had no effect at other times.",
    "The study counted flights before and after the lighting change, so other simultaneous changes were already controlled for.",
  ],
  "v14-language-synthesis-59": [
    "Pilar Danjuma designed the Wren Street library's shelves to stand no more than one meter high so that children could see the pond from indoors.",
    "The Wren Street library, opened in 1953, has a garden pond because its architect wanted children to reach every book without needing anyone's help.",
    "Children can reach every book at the Wren Street library because its architect placed the shelves beside the pond in the building's garden.",
  ],
  "reviewed-rw-insulation-evidence": [
    "Before any folding, a shelter lined with P retains heat longer than an otherwise identical shelter lined with Q.",
    "After repeated folding, Q recovers its thickness, but identical shelters lined with P and Q lose heat at the same rate.",
    "After repeated folding, a shelter lined with Q retains heat longer only when it has twice as much lining as one with P.",
  ],
  "reasoning-rw-v5-9": [
    "On journeys of equal length, merchants using newer vessels on improved roads report less spoilage than merchants using older vessels on unimproved roads.",
    "After the newer vessels appear, records document longer grain journeys and more exports, but they do not report how much grain spoiled on either journey.",
    "On journeys using the same roads and taking the same time, newer vessels carry more grain than older vessels, but neither group's spoilage is measured.",
  ],
  "reviewed-rw-granite-wear": [
    "Plans place openings at both ends of the old railing, and photographs show that visitors used the left side more even when both openings were accessible.",
    "Photographs show more wear on the left before the railing was installed, and records place the railing there for only the final year before its removal.",
    "Records show that the railing stood for most of the staircase's history, but plans place its only opening on the right, away from the most worn steps.",
  ],
  "v14-language-synthesis-58": [
    "The fennec fox's large ears collect dew in the Sahara, whereas the thorny devil's skin grooves release excess heat in Australia.",
    "Both the Sahara's fennec fox and Australia's thorny devil use the same adaptation, releasing heat through grooves in their skin.",
    "The fennec fox lives in the Sahara and has large ears, whereas the thorny devil lives in Australia, where rain is also rare.",
  ],
  "v10-language-synthesis-95": [
    "According to Itten, choosing two colors next to each other on his wheel produces the strongest contrast.",
    "Itten’s wheel has twelve colors because using all twelve in one painting is necessary to create strong contrast.",
    "Itten taught that colors opposite each other on his wheel must be avoided by artists who want strong contrast.",
  ],
  "reviewed-rw-poster-citation": [
    "Since the later edition used darker ink, photographs of that edition establish how dark the ink in the original poster must have been.",
    "Because most photographs show the later edition, the notes establish that no photograph of the pale original poster has survived.",
    "Because Designer L made the poster in 1909, photographs of either edition preserve the pale print color chosen for the original design.",
  ],
  "v10-language-synthesis-98": [
    "Each of Sequoyah’s 85 characters represents a complete Cherokee word rather than a syllable.",
    "The 85 characters in Sequoyah's Cherokee system each stand for a single sound within a syllable.",
    "Each character represents a syllable only when paired with another of the 85 Cherokee characters.",
  ],
  "v8-reading-cross-text-37": [
    "Death cancels the obligation created by a promise made to the person who died.",
    "A promise to the dead remains a debt that the recipient can still waive.",
    "A promise binds only while its recipient can be disappointed by its breach.",
  ],
  "reviewed-rw-book-catalog-notes": [
    "Publisher H released complete sets at once, whereas Publisher J ordered its prints in small batches.",
    "Publisher H used a single workshop because Publisher J's city lacked any competing print workshops.",
    "Publisher H sold landscapes to travelers, whereas Publisher J sold prints depicting different subjects.",
  ],
  "reviewed-rw-filter-claim": [
    "Over ten minutes, readings fall when the filter runs with ventilation on high but stay steady with the filter disconnected and ventilation off.",
    "Under identical ventilation, particle readings decline equally over ten minutes whether the filter is running or has been disconnected throughout.",
    "After ten minutes, fewer particles are detected outside the room than inside it, although the filter is disconnected in both measurements.",
  ],
  "v8-language-synthesis-85": [
    "Dogs and octopuses have similar neuron totals, with most neurons in each animal's brain.",
    "An octopus's arms contain about two-thirds of its roughly 500 million neurons.",
    "Most dog neurons are in the arms, whereas most octopus neurons are in the brain.",
  ],
  "extended-rw-theater-notes": [
    "The adaptation keeps the narrator's letter but adds scenes that resolve the doubts the narrator expresses about the ending.",
    "The adaptation removes the narrator's letter and reverses the sequence of events to make the ending appear less certain.",
    "The adaptation presents the ending directly in new scenes while preserving the doubts that the letter's narrator expressed.",
  ],
  "reviewed-rw-weaving-notes": [
    "Although one blue border was folded, both textiles were woven with blue thread, with the second textile colored again after weaving.",
    "One textile's border was woven with undyed thread, while the other's thread became blue only after the finished textile had been woven.",
    "The borders were colored by the same method because magnification reveals where the blue of the second textile stops at a fold.",
  ],
  "v8-reading-evidence-text-18": [
    "Crows drop more nuts on roads with heavy traffic than on quiet roads, but retrieve them at similar rates whether vehicles are moving or stopped.",
    "Crows return to roads where they previously found cracked nuts, even when cars are moving too quickly for the birds to retrieve the nuts safely.",
    "Crows drop nuts at equal rates on roads and other hard surfaces, and retrieve them whenever people approach, regardless of whether vehicles have stopped.",
  ],
  "rw-varied-notes-10": [
    "The researchers counted more seedlings downstream than upstream, establishing that the earlier fencing caused the lower upstream count by delaying planting.",
    "The researchers found five seedlings downstream and eighteen upstream, showing a decline along the river without establishing what caused the difference.",
    "Because earlier mature-plant counts were unavailable, the survey could establish why planting was delayed but could not compare seedling numbers among plots.",
  ],
  "rw-varied-notes-11": [
    "Rubbings record raised areas on paper, and Maya Rami's copies at the library show how paint restored the boundary stones' carvings to their earlier legibility.",
    "Rubbings transfer carvings to paper by filling the original grooves with paint, the method Maya Rami used to preserve the library's boundary-stone collection.",
    "Rubbings record carvings on paper, and the library arranges its copies northward because that order identifies when each stone's grooves became filled with paint.",
  ],
  "extended-rw-long-statistical-museum": [
    "Among visitors assigned the audio tour, those who finished every recording reported greater interest than those who stopped early, regardless of the written-guide group's results.",
    "Visitors assigned the written guide reported greater interest than those assigned the audio tour when all visitors, including nonfinishers, were kept in their assigned groups.",
    "Visitors who chose the original audio tour reported greater interest than visitors assigned the written guide, even when those who did not finish either resource were included.",
  ],
  "extended-rw-bridge-notes": [
    "Keeping one span open added four months to construction and required heavy trucks to use the existing ferry.",
    "Staging the work preserved the heavy-truck crossing and cut construction by four months rather than closing both spans.",
    "The revised plan closed both spans at once, preserving a heavy-truck route by changing the ferry’s weight limit.",
  ],
  "rw-varied-notes-4": [
    "Crews use tide windows because finishing preparations raises the water above the minimum clearance, allowing vessels to cross the harbor entrance at any point in the tide cycle.",
    "Crews schedule departures within tide windows because the sensor beside the channel marker stops recording depth once water falls below the clearance required by their vessels.",
    "Crews use tide windows because any vessel can cross once the window begins, even if water has fallen below its minimum clearance by the time preparations are complete.",
  ],
  "v8-language-synthesis-79": [
    "Price's Symphony in E Minor kept the usual European scherzo in its third movement and added juba, a dance developed by enslaved African Americans using body patting, as a fifth movement.",
    "Price replaced the European symphony's four-movement form with a single Juba Dance, drawing on a body-patting dance developed by enslaved African Americans for her 1932 composition.",
    "In her four-movement Symphony in E Minor, Price replaced the third movement's juba, a body-patting dance developed by enslaved African Americans, with the scherzo usual in European symphonies.",
  ],
  "reasoning-rw-v5-7": [
    "The broader training collection establishes that its program will interpret idioms and conversations more accurately, despite equal results on short instructions.",
    "Equivalent accuracy on short instructions shows that the two programs rely on the same contextual method when interpreting texts that depend on earlier sentences.",
    "The few idioms in the evaluation establish that the program trained on manuals performs worse on extended conversations than the program trained on broader documents.",
  ],
  "rw-varied-notes-8": [
    "The archive keeps the original scan because the filled-in sections establish how every missing part looked before the photograph’s stains and tears developed.",
    "The archive keeps the original scan for exhibitions, since the repaired file omits the illustrator’s additions and preserves the paper’s stains and tears.",
    "The archive keeps the original scan because its stains and tears show exactly what details to add, making the repaired version a complete original record.",
  ],
  "reasoning-rw-v5-2": [
    "Unchanged children’s attendance establishes that the relocated adult class accounts for every additional visit at the two extended-hours centers.",
    "Because adult attendance rose, the city can conclude that more individual residents used recreation services rather than making more visits.",
    "Moving the evening class into a center reduced children’s attendance there, although their recorded visits remained unchanged overall.",
  ],
  "reviewed-rw-focus-school-maps": [
    "The dated memo shows that the printed map replaced the internal map's exceptions, although clerks continued explaining those exceptions to visiting parents.",
    "The internal map's handwritten instructions show that parents were expected to determine atypical assignments themselves from the publicly printed map.",
    "The two maps' different boundaries establish that clerks used the internal map only before the printed map became available to the city's parents.",
  ],
  "extended-rw-long-paired-sand-dunes": [
    "The photographs establish that the ropes narrowed the trails because recovered vegetation makes later boundaries clearer, ruling out strong winds as an explanation for the change.",
    "The strong winds establish that ropes could not affect visitor behavior, so comparing roped and unroped paths in the same weather would add no useful evidence about barriers.",
    "The later recovery of vegetation proves that visitors stayed on designated trails, since plant recovery could occur only after ropes had eliminated wandering across the dunes.",
  ],
  "rw-varied-notes-5": [
    "Investigators placed sensors at equal heights in the two shaded locations and the open area, then took a single temperature reading after three hours had passed.",
    "Investigators measured temperatures every five minutes for three hours, placing the sensor beneath the cloth higher than the sensors beneath trees and in the open.",
    "Investigators compared cloth shade, tree shade, and an open area using readings every five minutes, including the rainy period to keep pavement conditions constant.",
  ],
  "reviewed-rw-focus-unseen-birdsong": [
    "At the forest edge, identical microphones detect both species’ recordings equally far away, but inside the forest they detect species A farther away than B at the same volume.",
    "At the forest edge, microphones detect A farther away only when it is played louder than B, while equal-volume recordings have equal ranges inside the forest in repeated trials.",
    "At the forest edge, visual surveys count more A birds than B birds, while microphones detect equal-volume recordings of both species at the same distances in both habitats.",
  ],
  "reasoning-rw-v5-0": [
    "The larger settlement’s use of imported fragments in walls establishes that it imported more jars per household than the smaller settlement.",
    "Dividing jar counts by households removes the effect of excluding building fragments, making the counts a direct comparison of trade.",
    "The fragments in the smaller settlement’s pits establish that its jars arrived later than those reused in the larger settlement’s walls.",
  ],
  "reviewed-rw-plaza-sketches": [
    "Shortcuts persisting after a redesign identify permanent missing journeys even when scaffolding remains in the plaza.",
    "A shortcut that disappears after scaffolding is removed should guide the permanent layout more than a lasting route.",
    "Temporary obstacles make every informal path unreliable, so planners should disregard even repeatedly used shortcuts.",
  ],
  "reviewed-rw-old-letter": [
    "Mei's handwriting shows that she copied her uncle's letter when he first sent it to her current apartment.",
    "The unfamiliar address shows that Mei’s uncle knew her apartment before she put the letter in a new envelope.",
    "Mei's uncle placed his old letter in the fresh envelope that she later used while packing for her move.",
  ],
  "reasoning-rw-v5-3": [
    "The matched trial establishes that the populations lack inherited differences affecting growth, including any that might appear under drought or in saltier soil.",
    "Equal growth in identical soil establishes that unequal soil salinity caused the original habitat difference, rather than differences in light or the watering schedule.",
    "Similar growth in the trial establishes that the inland population would tolerate drought as well as the coastal one, although their original growth differed.",
  ],
  "extended-rw-lamp-notes": [
    "Lamp B was brighter from the beginning, whereas Lamp A held a steadier output through six hours.",
    "Lamp A was brighter initially but stopped running before Lamp B was measured at the six-hour mark.",
    "Lamp B's greater brightness at six hours shows it produced more total light over the entire test.",
  ],
  "extended-rw-hill-notes": [
    "In plots with comparable soils and slopes, gaps increased sediment loss under light as well as heavy rain.",
    "The heavy-rain result shows that every grass species prevents the same sediment loss at any gap spacing.",
    "Plot B's greater sediment loss under heavy rain resulted from a steeper slope and a different grass species.",
  ],
  "rw-varied-notes-7": [
    "Leda Nassif, who designed the Bracken's removable fishing-boat equipment mounts, used her earlier planting-tray work to make the barge's rails individually replaceable.",
    "Leda Nassif's earlier fishing-boat mounts inspired the Bracken's planting trays, which crews must remove together before exchanging any single damaged tray on deck.",
    "The crew that designed the Bracken's replaceable trays demonstrated its barge to Leda Nassif, whose earlier work involved removable equipment mounts for fishing boats.",
  ],
  "reasoning-rw-v6-1": [
    "Visitors assigned an audio guide report greater satisfaction with their resource than visitors assigned a map, but both randomly assigned groups spend the same average time examining individual exhibits in the galleries.",
    "Before random assignment, visitors who say they intend to stay longer later examine exhibits longer, and that relationship is equally strong among those assigned an audio guide and those assigned a map.",
    "Visitors who borrowed a guide before the trial stayed longer than those who did not, and those same borrowers report longer planned visits even when their ages and previous museum visits are similar.",
  ],
  "rw-varied-notes-2": [
    "The investigators wanted to learn whether beginning writers trace words faster when they choose their own guide rather than being assigned a raised or flat one.",
    "The investigators wanted to determine whether children using a raised guide align fewer letters when given more time than children who use a printed flat guide.",
    "The investigators wanted to find out whether a second age group would choose different words to trace after seeing the first group's raised and flat guides.",
  ],
  "reviewed-rw-mural-layers": [
    "The green curtain originally extended behind the actor before the blue background covered it.",
    "The uninterrupted blue behind the actor shows that the curtain was originally painted green.",
    "The blue beneath the curtain must have been added after the actor and the green paint dried.",
  ],
  "reasoning-rw-v5-5": [
    "The notebook’s foreign passages establish that its owner encountered the term abroad before any local reader could use it in technical writing.",
    "The first dated local publication fixes the earliest possible date of the annotation, even though the annotation itself contains no date.",
    "The annotation’s position among foreign passages establishes that it was written when the notebook opened, regardless of dates on other entries.",
  ],
  "extended-rw-long-estuary": [
    "After the project, juvenile numbers increase by similar amounts in restored and unrestored estuaries, although neither survey identifies which juveniles entered sheltered pools.",
    "After the passages open, marked juveniles enter the pools more frequently, but their survival rates and predator exposure are not compared with those of creek juveniles.",
    "During the same period, adult fish become more numerous throughout the region, while juvenile survival in the newly connected pools remains equal to survival in the open creek.",
  ],
  "reviewed-rw-train-stop-notes": [
    "Removing the stop shortened the walk for its former riders but added six minutes to the train journey made by through passengers.",
    "The pilot cut six minutes from through journeys because the riders at the removed stop could now board without walking to another station.",
    "The unchanged total ridership shows that removing the stop improved travel for through riders without increasing any former rider's walk.",
  ],
  "reviewed-rw-bell-interval": [
    "To explain that longer pauses made the port's bell louder, enabling captains to hear it despite other nearby warning bells.",
    "To show that the engineer replaced the warning bell with a different kind of device that supplied a new landmark in fog.",
    "To suggest that the new sequence preserved the regular timing that had already distinguished the port's bell from nearby bells.",
  ],
  "extended-rw-long-library-sample": [
    "It removes the holiday’s influence because random assignment ensures that neither group experiences an increase in reading unrelated to receiving a device.",
    "It isolates actual device use because every immediate borrower uses the loaned device and no delayed borrower uses a personally owned device over the holiday.",
    "It shows that all original borrowers overstated their reading increases because both randomly assigned groups report reading more during the holiday than before it.",
  ],
  "reasoning-rw-v5-6": [
    "Unfilled paperback orders establish that equal distribution would have made paperback sales exceed hardcover sales.",
    "The missing stock proves that readers in every region preferred paperbacks to the available hardcover edition.",
    "The revised report shows that price could not affect sales once the regional shortages were identified.",
  ],
  "rw-varied-notes-12": [
    "Visitors avoiding puddles should choose the wooden route after any amount of rain, since its height establishes that it also provides the greatest traction.",
    "Visitors avoiding puddles after light rain should choose the packed dirt route, whose standing water shows that it drains more quickly than the gravel route.",
    "Visitors avoiding puddles should choose the gravel route immediately after light rain, since the observations show that it remained dry throughout the following hour.",
  ],
  "extended-rw-long-terraces": [
    "They establish that orientation causes earlier terrace construction, so deeper soils on older east-facing terraces confirm the explanation based on morning sunlight.",
    "They show that age accounts for all soil differences, excluding any effect of orientation even though sections of the same age still differed slightly in soil thickness.",
    "They show that older terraces develop deeper soils only when facing east, since comparisons within the same orientation excluded all west-facing sections of the hillside.",
  ],
  "reviewed-rw-v4-5": [
    "A's poorer humid-air performance establishes that it absorbs moisture more quickly than B, explaining its reversible loss of insulation.",
    "Once A has encountered humid air, B remains the better insulator even after both materials return to the identical dry conditions.",
    "A's substantial recovery after drying establishes that every later dry-air test will reproduce its original insulating performance exactly.",
  ],
  "reviewed-rw-v4-4": [
    "The earlier recordings establish that both terms were used equally often in all settings before the public interviews.",
    "Younger speakers' use of the newer term in public shows that they no longer know the older term used on fishing trips.",
    "The contrast with family fishing trips shows that the older term arose only after the public interviews were recorded.",
  ],
  "reasoning-rw-v6-6": [
    "The city expressions in the letters establish that the writers' regional language had been replaced completely, even though their diaries continued to use regional forms.",
    "The regional expressions in private diaries establish that the writers had not learned the city expressions that increasingly appeared in their letters to other people.",
    "The difference between letters and diaries shows that city expressions were used mainly by migrants, while people born in the port retained the writers' regional forms.",
  ],
};

export function readingDemandV17(q: ExamQuestion): ExamQuestion {
  if (q.section !== "rw" || q.input !== "choice") return q;
  const key = q.id.split("-pick-").at(-1)!;
  const wrong = V17_READING_DISTRACTORS[key];
  if (!wrong) return q;
  let index = 0;
  return {
    ...q,
    choices: q.choices.map((choice, i) => (i === Number(q.answer) ? choice : wrong[index++]!)),
  };
}
