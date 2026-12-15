import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v25 English, long reading rows (batch 1). Both v22 raters found hard Module 2 reading too
 * short: median 65 words, 44.6% under 60, none at 150 or more. These original rows run 140-155 words
 * (the real test's ceiling for long passages). Each needs two or more linked steps, every wrong choice
 * is a named misreading of a real detail, and explanations name choices by content, never by position.
 * Labels are proposals for Codex's review.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";
const OVERALL = "Which choice best describes the overall structure of the text?";
const NOTES = "While researching a topic, a student has taken the following notes:\n";
const GOAL =
  " Which choice most effectively uses relevant information from the notes to accomplish this goal?";

const rows: V8Row[] = [
  // ---------- Text Structure and Purpose ----------
  [
    "structure",
    "a",
    `Historians of the whaling trade have long cited the logbook of the bark Marguerite as proof that her captain, Elias Thorne, sailed into the Bering Strait in 1858, years before any other American whaler is known to have done so. The claim rests on a single entry, dated 14 August, that records ice "close astern" and "the Asian shore in plain sight." Archivist Noor Haddad recently examined the page under ultraviolet light and found that the entry is written in a darker ink than the entries around it and in a hand whose letter forms match the ship's second mate, not the captain. The surrounding entries, which give the ship's position each day, place the Marguerite more than three hundred miles south of the strait on that date. Haddad does not claim that no whaler reached the strait early; she argues only that this logbook should no longer be counted among the evidence.`,
    OVERALL,
    "It presents a record that historians have cited for a claim, reports an examination that undercuts the record, and limits what the examination shows.",
    "It presents a record that historians have cited for a claim, reports an examination that confirms the record, and uses the confirmation to date other voyages.",
    "It describes a dispute between a captain and his second mate, explains why the mate altered the log, and argues that the captain deserves credit.",
    "It presents a record that historians have cited for a claim, reports an examination that undercuts the record, and concludes that no whaler reached the strait early.",
    "The text names a record cited for early passage through the strait, reports Haddad's finding that the key entry was written later by another hand, and closes by narrowing her conclusion to this one logbook. The confirming choice reverses her finding; the dispute choice invents a quarrel the text never mentions; and the choice ending with no early whaler overstates her argument, which she explicitly declines to make.",
  ],
  [
    "structure",
    "a",
    `Linguists have long classed Kallari, a language spoken by about four thousand people in the Andean foothills, as an isolate, a language with no known relatives. In 2019, Ines Moreau argued that Kallari belongs to the Tupi family, pointing to about sixty words shared between the two, including words for "hand," "mother," and "two." Critics replied that the shared words might be loans rather than inheritance, since Kallari speakers traded for centuries with Tupi-speaking villages. Moreau then tested the loan explanation directly. Words borrowed in trade tend to name traded goods such as salt, cotton, and tools, but the shared words name body parts, numbers, and kin, which speakers rarely borrow. She also showed that the regular sound changes separating Kallari from Tupi apply across the shared words, a pattern that inheritance predicts and borrowing does not. Most linguists now treat the Tupi link as probable rather than certain.`,
    OVERALL,
    "It presents a classification, describes a proposal that challenges it, reports an objection to the proposal, and explains how the proposer answered the objection.",
    "It presents a classification, describes a proposal that challenges it, reports an objection to the proposal, and explains why the proposer withdrew it in the face of that objection.",
    "It presents a classification, reports a trading relationship that explains the shared words, and concludes that Kallari remains an isolate despite the words it shares.",
    "It describes a language's history, explains how trade spread Tupi words across the foothills, and argues that borrowing is the usual source of shared vocabulary.",
    "The text begins with Kallari's standing as an isolate, gives Moreau's proposal of a Tupi link, relays the critics' loan objection, and then details her two answers: the kind of words shared and the regular sound changes. She did not withdraw the proposal; the trade relationship is the critics' explanation, which she tests and finds lacking; and the text does not argue that borrowing is common in general.",
  ],
  // ---------- Central Ideas and Details ----------
  [
    "central",
    "a",
    `When the only bakery in the town of Ferrol closed in 2015, residents formed a cooperative to reopen it, each household buying a share for forty dollars. Economist Ana Quiroga, who studied the cooperative for six years, found that it never earned a large profit; in most years it took in about enough to pay its three bakers and replace worn equipment. Yet she found that the bakery still reshaped how the town's money moved. Because it bought flour from a mill twenty miles away rather than from a distributor in the capital, money that would once have left the region stayed in it, and two neighboring farms began growing wheat to supply the mill. Quiroga concludes that judging the bakery by its profits misses what it does: its main effect lies in where the town's money goes after customers spend it, not in how much the bakery itself keeps.`,
    MAIN,
    "A small cooperative's value can lie less in its own earnings than in how it redirects spending within a region.",
    "A cooperative bakery succeeded in Ferrol because residents each owned a share and so chose to buy from it.",
    "A business that earns little profit cannot support other local businesses unless it first reaches a larger scale.",
    "Farms that supply a local mill earn more than farms that sell to a distributor in the capital.",
    "Quiroga sets the bakery's modest profit against its effect on regional spending and concludes that the effect is the point. The share-ownership choice gives a cause the text never offers; the choice about small profits and larger scale contradicts the farms that began growing wheat; and the comparison of farm earnings is a claim about income that the text never makes.",
  ],
  [
    "central",
    "a",
    `Cracks let water into concrete and rust its steel reinforcing bars, so engineers have tried mixing dormant bacterial spores and a food source into the concrete: when water enters a crack, the spores wake and produce limestone that seals it. In laboratory tests, such concrete closed cracks up to 0.8 millimeters wide. Materials scientist Sipho Dlamini cautions, however, that real structures behave differently. In a three-year trial on a footbridge, the treated concrete sealed fine cracks, but cracks wider than 0.3 millimeters, the kind that form when a bridge flexes under heavy loads, stayed open because the spores could not make limestone fast enough to bridge them. Dlamini does not dismiss the technique, noting that fine cracks are the ones that let water in first. He argues that it should be judged as a way to slow early damage rather than as a substitute for repairing larger cracks.`,
    MAIN,
    "Bacterial self-healing concrete sealed fine cracks in a real bridge but not wide ones, so it is best seen as protection against early damage.",
    "Bacterial self-healing concrete performed worse on the footbridge than in the laboratory, so engineers should stop using it in bridges and in other structures that flex.",
    "Cracks wider than 0.3 millimeters let in water faster than fine cracks, which is why they are the ones that rust reinforcing bars first, according to Dlamini.",
    "Bridges that flex under heavy loads form fewer fine cracks when they are built with bacterial spores mixed into the concrete.",
    "Dlamini reports that the technique worked on fine cracks but not wide ones in a real structure, and concludes that it should be valued for slowing early damage. The stop-using choice goes beyond his view, since he does not dismiss the technique; the choice about wide cracks reverses the text, which says fine cracks let water in first; and the choice about fewer fine cracks has no support.",
  ],
  // ---------- Inferences ----------
  [
    "inference",
    "a",
    `Astronomers estimate the distance to some stars by timing how long their brightness takes to rise and fall. For a type of star called a Cepheid, a longer cycle means a brighter star, so a Cepheid with a long cycle that nonetheless looks dim must be very far away. In 2021, astronomer Lucia Ferrante found that Cepheids in a dusty galaxy looked dimmer than the rule predicts for their cycle lengths. Dust dims starlight, and the astronomers who first calibrated the rule had studied stars in nearby galaxies with little dust. Ferrante has no evidence that the stars' cycles themselves differ from those of Cepheids elsewhere, and her timings of those cycles are as precise as any made before. If the dimness she observed comes from dust rather than from a flaw in the rule, then distances calculated for the dusty galaxy without any correction for dust will most likely ___`,
    INFER,
    "overestimate how far away the galaxy is, because dust makes its stars look dimmer than they would otherwise appear.",
    "underestimate how far away the galaxy is, because dust makes its stars look brighter than the rule predicts.",
    "match the galaxy's true distance, because the length of a Cepheid's cycle is not changed by dust in its path, so the rule still applies.",
    "overestimate how bright the galaxy's stars are, because dust lengthens the cycles on which brightness is judged.",
    "The rule fixes a star's true brightness from its cycle, and distance follows from how dim it looks; dust adds dimness, so the stars seem farther than they are. The underestimate choice reverses what dust does; the matching-distance choice notes that cycles are unaffected but ignores that the apparent dimness is what dust changes; and the cycle-lengthening choice claims dust changes the cycles, which the text rules out.",
  ],
  [
    "inference",
    "a",
    `Concert halls are tuned so that sound lingers for about two seconds after an orchestra stops, a reverberation time that blends notes without blurring them. When acoustician Ravi Menon measured Linden Hall after its seats were replaced, he found that the reverberation time had fallen from 2.0 seconds to 1.6 seconds. The old seats were wooden benches that reflected sound back into the room; the new ones are thickly padded, and padding absorbs sound instead of reflecting it. Menon found no other change to the hall: the walls, ceiling, and stage were as they had been, and the hall holds the same audience as before. Menon repeated the measurement on three different days and got the same result each time. If Menon's account of why the reverberation time fell is correct, conductors who rehearsed in the hall before and after the new seats were installed would most likely ___`,
    INFER,
    "describe the hall as sounding drier after the change, since the new seats take in sound that the old benches sent back into the room.",
    "describe the hall as sounding more resonant after the change, since the new seats are bulkier than the old benches and so fill more of the room.",
    "notice no difference in the hall's sound, since the walls, ceiling, and stage that shape the room were left as they had been.",
    "ask for the stage to be rebuilt, since the stage is the part of the hall that determines how long sound lingers.",
    "A shorter reverberation time means sound dies away sooner, which listeners hear as a drier, less resonant hall, and Menon traces the change to the absorbent seats. The resonant choice reverses the direction of the change; the no-difference choice treats unchanged walls as proof of unchanged sound, though the seats changed; and the stage choice contradicts Menon's finding that the stage was unaltered and unrelated.",
  ],
  [
    "inference",
    "a",
    `City planners often worry that replacing street parking with a bike lane will hurt nearby shops. Economist Ji-woo Han collected the sales receipts of forty shops on Alder Street for a year before and a year after a bike lane replaced its parking. Sales fell 4 percent at the five shops whose customers mostly drove in from outside the neighborhood, and rose 9 percent at the other thirty-five, whose customers mostly lived within a mile. Han also found that customers of the thirty-five shops visited more often after the change, though each visit was smaller. Han's results come from one street and one year, so she does not claim they settle the question. Still, if they hold on other streets like Alder Street, planners considering a bike lane on a street where most shops depend on nearby residents will most likely ___`,
    INFER,
    "find that most of the shops gain customers, though a few that depend on drivers from outside the neighborhood may lose some.",
    "find that sales fall at nearly every shop, since parking is the main reason customers choose one street over another and the lane removes it.",
    "find that sales rise at every shop, including those whose customers drive in from outside the neighborhood.",
    "find that customers visit less often but spend more on each visit, since the lane makes each trip longer.",
    "On Alder Street, the shops serving nearby residents did well and the few serving drivers did worse, so a street dominated by resident-serving shops should mostly gain, with a few exceptions. The sales-fall choice contradicts the thirty-five shops that gained; the every-shop-rises choice ignores the five that lost sales; and the visits choice reverses Han's finding of more frequent, smaller visits.",
  ],
  // ---------- Command of Evidence ----------
  [
    "evidence-text",
    "a",
    `Ornithologist Priya Raman has noticed that sparrows in the city of Calvera sing at a higher pitch than sparrows in the countryside around it. She hypothesizes that the difference is learned rather than inherited: young sparrows learn their songs by imitating the adults they hear, and in the city, adults sing higher so that their songs carry above the low rumble of traffic. If this is right, a young sparrow's pitch should depend on the adults who tutor it, not on the pitch its parents or its ancestors sang. Sparrows of both habitats belong to the same species and breed freely where the city meets the countryside. Raman's survey of 200 wild birds confirmed the difference in pitch, which averaged 1.2 kilohertz higher in the city, but she recognizes that a survey alone cannot show how the difference arises.`,
    "Which finding, if true, would most directly support Raman's hypothesis?",
    "Young sparrows from city nests, raised in a quiet laboratory by country-born adults, sang at the lower pitch of their tutors.",
    "City sparrows' songs were 1.2 kilohertz higher than country sparrows' songs in a second survey of 200 birds, matching the first survey.",
    "Sparrows in the quietest parks of the city sang at nearly the same pitch as sparrows beside its busiest roads.",
    "City sparrows were larger on average than country sparrows, and in many bird species larger birds sing at a lower pitch.",
    "The hypothesis says pitch is learned from tutors, so the strongest support is a test that separates the tutors from the birds' ancestry: city-born chicks taking on the lower pitch of country tutors. A second survey repeats the pattern the text already reports; similar pitch across noisy and quiet city sites would weaken the traffic explanation; and body size offers a rival explanation, not support.",
  ],
  [
    "evidence-text",
    "a",
    `A school district in the Haldane Valley reported that students who took part in its after-school tutoring program raised their reading scores by an average of 12 points between the fall and spring tests. District officials concluded that the tutoring program caused the improvement. The program was open to every student, and 480 of the district's 2,900 students chose to enroll. Sessions were held twice a week at each school and were led by teachers and trained volunteers. In the same year, the district's students who did not enroll in tutoring raised their scores by an average of 4 points. Evaluators note that students and families decided for themselves whether to enroll, and the district did not assign students to tutoring at random. The district has said it will use its evaluation to decide whether to expand the program to every school next year.`,
    "Which finding, if true, would most directly weaken the officials' conclusion?",
    "Before the tutoring program began, the students who later enrolled had been raising their scores about 11 points a year, far faster than their classmates.",
    "Among the 480 students who enrolled, those who attended more sessions raised their scores by more than those who attended fewer sessions, by about 2 points for every five sessions.",
    "Of the 480 students who enrolled, more than 90 percent said in a survey that they liked their tutors and would recommend the program.",
    "The tutoring program cost the district about 340 dollars for each enrolled student over the course of the year.",
    "The officials credit tutoring for a gain that families who chose the program might have seen anyway; the finding that enrollees were already improving at about the same pace before tutoring supplies exactly that rival explanation. The finding that more sessions brought bigger gains supports the conclusion; the survey about liking tutors and the cost per student say nothing about why scores rose.",
  ],
  [
    "evidence-text",
    "a",
    `In Elodie Marchand's novel The Lamplighter's Daughter, Wren has spent her childhood trimming the harbor lamps beside her father, and when the town announces that electric lights will replace them, she tells everyone she is relieved. Early in the novel she lights the lamps with her father each dusk, a task she carries out without a word. Her father, who treats the lamps as his life's work, says little, and Marchand's narration seldom states what Wren feels; readers must infer it from what she says aloud and from what she notices when she thinks no one is watching. One critic argues that Wren is more attached to her father's world than she admits, even as she insists that she is glad to leave it behind.`,
    "Which quotation from The Lamplighter's Daughter most effectively illustrates the claim?",
    "“It's only brass and oil,” Wren told her father, and then she stayed on the quay until dark, winding the last of the old wicks around her wrist.",
    "“Good riddance to the whole lot,” Wren said, and she walked home without once looking back at the lamps along the harbor wall.",
    "Her father spent the evening polishing each lamp in turn, and when he finished he hung his rag on its nail as carefully as he had every night since she could remember.",
    "Wren could trim a wick in half the time it took the older lamplighters, and the harbormaster had once said that her lamps burned the cleanest on the whole coast.",
    "The claim has two sides: Wren's insistence that she is glad, and her unadmitted attachment. Only the quotation in which she dismisses the lamps as brass and oil and then lingers to wind the last wicks around her wrist shows both. The good-riddance choice shows only her stated gladness; the polishing choice describes her father's attachment, not hers; and the praise for her skill reflects others' judgment, not her feelings.",
  ],
  // ---------- Cross-Text Connections ----------
  [
    "cross-text",
    "a",
    `Text 1\nArchaeologist Tane Walker argues that the oral history of Ravu preserves a real event. Islanders tell of "the year the mountain spoke," when ash fell for three days and the reef turned white. Radiocarbon dating of an ash layer in a swamp on Ravu places an eruption at about 1450, and Walker contends that the oral tradition and the ash layer describe the same eruption, so that oral history can supply dates the written record cannot.\nText 2\nVolcanologist Isla Ferreira notes that the swamp on Ravu holds two ash layers, one dated to about 1280 and one to about 1450. The upper layer is thin, the kind that would fall in a few hours, while the lower is thick enough to have buried the swamp's plants, as three days of ashfall would. Ferreira does not question that the islanders preserve memory of a real eruption; she questions which of the two eruptions that memory describes.`,
    "Based on the texts, how would Ferreira (Text 2) most likely respond to Walker's conclusion about the date of the eruption in the oral tradition?",
    "She would say that the details in the oral tradition fit the older eruption better than the one Walker dated, so the tradition may point to a different year.",
    "She would say that no ash layer on Ravu can be dated closely enough to test whether the islanders' account describes a real event, so oral history cannot be checked.",
    "She would say that the account of an eruption must be a later invention, since the written record of Ravu begins centuries after either eruption.",
    "She would say that Walker is right about the year, since the islanders' memory and the ash layer of about 1450 agree about when the mountain spoke.",
    "Ferreira finds two layers and notes that only the thick, older one is consistent with ashfall lasting three days, so she questions which eruption the tradition records; the thick layer dates to about 1280, not 1450. She accepts that the memory is real, so the invention choice fails; she gives dates for both layers, so the cannot-be-dated choice fails; and she does not endorse Walker's year.",
  ],
  // ---------- Rhetorical Synthesis ----------
  [
    "synthesis",
    "s",
    `${NOTES}• Ceramist Lila Brandt studies crackle glaze, a surface covered in a fine web of cracks that artists often treat as a flaw.\n• In one method, potters let the glaze cool slowly in the kiln, and the cracks stay faint and hard to see.\n• In another, potters pull the pot from the kiln while it is still hot, and the sudden cooling creates wide, deep cracks.\n• Brandt then rubs ink into the cracks of each pot, which makes the pattern visible against the pale glaze.\n• She finds that pots from the second method hold the ink in a bold network of dark lines.`,
    `The student wants to explain how two kiln methods lead to different crackle patterns.${GOAL}`,
    "Slow cooling in the kiln leaves Brandt's crackle faint, but pulling a pot out hot cools it suddenly, and the wide cracks that result hold ink in bold dark lines.",
    "Brandt rubs ink into the cracks of each pot, which makes the web of crackle visible against the pale glaze that covers its surface, whichever kiln method the potter used.",
    "Crackle glaze is a surface covered in a fine web of cracks, and some artists treat the cracks as a flaw in the finished pot.",
    "Brandt found that pots pulled hot from the kiln hold ink in a bold network of dark lines, while potters differ over whether crackle is a flaw.",
    "The goal asks for how each method leads to a different pattern: slow cooling leaves faint cracks, sudden cooling makes wide cracks that hold ink boldly. The ink-rubbing choice describes a step common to both pots; the definition choice is background; and the final-result choice gives the bold result without either method's cooling or the faint contrast.",
  ],
];

export const V25_LONG_ENGLISH: ExamQuestion[] = v8Items("long", rows, "v25");
