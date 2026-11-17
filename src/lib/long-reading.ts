import type { ExamQuestion } from "./exam-bank";

type Passage = [
  id: string,
  skill: string,
  text: string,
  prompt: string,
  correct: string,
  distractors: [string, string, string],
  explanation: string,
];
const evidence = "Information & Ideas";
const structure = "Craft & Structure";
const passages: Passage[] = [
  [
    "floodplain",
    evidence,
    "Floodplain restoration is often evaluated by measuring how long a river takes to reach peak flow after a storm. Researchers studying two restored sites initially reported that both delayed this peak by about the same amount. At one site, however, the delay resulted from water spreading across a broad, shallow meadow. At the other, water backed up behind an embankment and then passed through a narrow opening. The seemingly equivalent results changed when the researchers examined a sequence of storms rather than isolated events. Between storms, the meadow drained enough to store water again, whereas the area behind the embankment remained nearly full. During the second storm, only the meadow continued to delay the peak. The researchers caution that both strategies may still have value, depending on which pattern of rainfall a site experiences.",
    "Which statement best captures the implication of the study for evaluations of floodplain restoration?",
    "A project that delays peak flow during an isolated storm may provide limited protection during closely spaced storms if stored water drains too slowly to free capacity.",
    [
      "Sites that delay a peak by similar amounts are likely to use the same storage mechanism, even when their performance diverges during successive storms.",
      "Embankments should be judged primarily by how long they retain water, because retaining water between storms improves their capacity to delay later peaks.",
      "Evaluating multiple storms establishes that restored meadows consistently delay peaks more effectively than embankments under every rainfall pattern the region experiences.",
    ],
    "Both mechanisms worked for an isolated event, but recovery of storage capacity explained the difference when storms followed one another.",
  ],
  [
    "marionette",
    structure,
    "In an essay on a touring puppet company, a historian discusses a stage mechanic who kept a notebook listing small failures: a thread that stretched, a latch that stuck, a hinge that squeaked. The same notebook contains no descriptions of the actors' performances. An earlier historian treated the omission as proof that the mechanic was indifferent to the artistic work. The essay offers another interpretation. When the company reached a new theater, mechanics reused the notebook as a setup checklist. The entries needed to isolate actions a technician could take without knowing the particular staging. They were short enough to consult by lantern light. The essay compares the notebook with a separate collection of the mechanic's letters, in which he discusses the actors at length but seldom mentions equipment.",
    "Why does the essay introduce the mechanic's letters at the end of the passage?",
    "To show that the absence of artistic commentary in the notebook can be explained by its practical function without assuming the mechanic lacked interest in the performances.",
    [
      "To establish that the touring company began using a checklist only after the letters persuaded its technicians to standardize the equipment.",
      "To suggest that the letters are a more precise record of mechanical failures because the notebook was used in theaters with poor lighting.",
      "To argue that the mechanic concealed technical concerns in his letters because he expected actors to read them before rehearsals.",
    ],
    "The letters demonstrate that the mechanic did discuss performance in a different kind of document.",
  ],
  [
    "brine",
    evidence,
    "When researchers added a small quantity of brine to an experimental pond, the number of insects visible at the surface dropped. A nearby untreated pond showed little change. The field team initially interpreted this difference as evidence that the added salt reduced survival. They then repeated the experiment with transparent traps set at several depths. In the treated pond, surface counts fell as before, but deeper traps caught more insects than they had before the treatment. The total catch across depths changed little. A third observation showed that the insects returned to the surface after heavy rain diluted the brine. Although the traps do not capture every insect, the researchers argue that the original result said more about where the insects were found than how many remained.",
    "Which additional result would most directly reinforce the researchers' revised interpretation?",
    "Individuals marked before the treatment are later found alive in deeper water and reappear near the surface after the salt concentration is reduced.",
    [
      "Surface counts also decline in untreated ponds on overcast days, even though the field team has never deployed deeper traps on those days.",
      "The brine leaves a distinctive chemical trace in the sediment, allowing researchers to confirm which ponds received the first application.",
      "In a different species, repeated exposure to much higher salt concentrations reduces survival and changes the insects' behavior.",
    ],
    "Tracking the same living insects as they move between depths distinguishes redistribution from mortality.",
  ],
  [
    "copies",
    structure,
    "A librarian preparing a digital edition of a nineteenth-century field guide notices that the surviving copies disagree on several plant names. Some discrepancies appear to be obvious printing errors. Others occur in passages that the author revised deliberately as local names came into wider use. One proposal would present a single corrected text, with disagreements listed separately. The librarian instead displays the disagreements in place, in part because different printing workshops incorporated the author's changes at different speeds. A reader tracing the spread of a name can therefore learn from the very inconsistencies that complicate reading the guide straight through. The librarian retains a clean reading view for other visitors, since the value of seeing every disagreement depends on what the reader is trying to discover.",
    "Which choice best describes the relationship between the librarian's editorial decision and the competing proposal?",
    "The librarian preserves differences next to the relevant text so readers can study how changes spread, while also providing a simpler view for readers who mainly want the guide's content.",
    [
      "The librarian adopts a corrected text because workshops revised plant names simultaneously, making the order of changes irrelevant to the guide's history.",
      "The librarian rejects a separate disagreement list because the surviving copies contain errors but no evidence that the author revised the plant names.",
      "The librarian uses the inconsistent copies to identify a single definitive revision and withholds the other versions from ordinary readers.",
    ],
    "The in-place view serves research into change over time, while the clean view preserves readability.",
  ],
  [
    "boundary-layer",
    evidence,
    "To test a surface intended to make delivery vans more efficient, engineers first mounted textured panels on a stationary model in a wind tunnel. The panels reduced drag when air approached straight on, but the advantage diminished as the air approached at an angle. On a closed test track, the textured van used slightly more fuel than the smooth van despite traveling the same route at the same speed. One explanation was that the panels had deteriorated outdoors. Inspection after the trial found their texture intact. Wind records from the track suggest a different explanation: a persistent crosswind kept the air approaching the van at angles rarely used in the initial laboratory trial. The team now wants to know whether the test-track result would recur with a different distribution of wind directions.",
    "Which follow-up would best test the proposed explanation for the track result?",
    "Compare both vans in multiple otherwise comparable runs while varying the relative wind angle, and examine whether the fuel-use advantage changes with that angle.",
    [
      "Repeat the wind-tunnel test only with straight-on air using panels removed from the outdoor van, then treat unchanged drag as evidence that wind angle had no effect.",
      "Conduct a longer outdoor run in the same crosswind and measure overall fuel use without comparing the two van surfaces separately.",
      "Compare a new textured van with the original smooth van on a different route at a higher speed to see whether either uses less fuel.",
    ],
    "Changing the proposed cause while comparing both surfaces isolates whether the wind angle changes the relative advantage.",
  ],
  [
    "harbor-ledgers",
    evidence,
    "Port ledgers show that far fewer boats declared shipments of a certain timber after an import fee took effect. Historians initially assumed that builders had substituted cheaper materials. A recent study of building repair accounts found that builders continued paying for similar quantities of the same timber, but the accounts increasingly listed payments to merchants based in inland towns. The researchers note that the repair accounts cover only public buildings, whose material requirements may differ from those of private construction. They also point out that timber could have reached the inland merchants through a neighboring port outside the original fee's jurisdiction. The researchers therefore describe the ledger decline as evidence of change in the recorded route, while leaving the broader quantity imported into the region unresolved.",
    "Which finding would most directly close the evidentiary gap the researchers identify?",
    "Comparable records from public and private builders and from both ports show how much of the timber reached the region before and after the fee.",
    [
      "More detailed accounts from the same public buildings identify the inland merchants by name without specifying where those merchants obtained their inventory.",
      "The original port's declarations confirm that the number of shipments receiving the timber classification fell immediately after the fee took effect.",
      "The builders explain why the timber was preferred for public repairs but provide no record of its use in private construction.",
    ],
    "To estimate total regional imports, the study needs coverage beyond one port and one class of construction.",
  ],
  [
    "cello-context",
    structure,
    "A cellist teaching a master class plays two versions of a passage. In the first, she slows slightly before an isolated high note. In the second, she plays that same note at the original pace but slightly lengthens a quiet note several measures earlier. Several listeners report that the high note sounds more carefully prepared in the second performance. The teacher explains that listeners often hear a small timing change as significant because they connect it to later events, even when the performer does nothing unusual at the event itself. When a student repeats the early timing change in an unrelated passage, it has little effect. The teacher concludes that the demonstration concerns the relationships among gestures within a particular passage and cautions against turning it into a rule about which notes to lengthen.",
    "What function does the student's repetition serve in the passage?",
    "It marks a limit on the demonstration by showing that the effect depended on the musical context in which the timing change occurred.",
    [
      "It identifies the exact length of the early note that allowed the master class to reproduce the teacher's effect in another passage.",
      "It provides the teacher's evidence that the high note was actually slower in the second performance despite sounding unchanged.",
      "It undermines the listeners' observation by showing that they had confused the order in which the teacher played the two versions.",
    ],
    "The different result in an unrelated passage shows that context matters.",
  ],
  [
    "stairlight",
    evidence,
    "A city added lighting to several stairways connecting hill neighborhoods to a train station. The first evaluation found that each lighted stairway attracted more walkers, but population data and station counts suggested that the overall number of pedestrians had scarcely changed. Investigators then measured travel on nearby paths and found a reduction on unlit routes with similar walking distances. Interviews showed that some walkers considered the lighted paths easier to navigate, while others mentioned that they preferred walking where more people were already present. The researchers do not know which preference initiated the shift. They note that a later policy designed to encourage people to walk instead of drive would need a different measure of success from a policy intended to make existing walking routes feel more usable.",
    "Which choice best distinguishes the effect supported by the results from the effect the first evaluation might suggest?",
    "The data support a shift among routes used by existing pedestrians, while providing little evidence that the lighting increased the total number of walking trips.",
    [
      "The data show a broad shift from driving to walking because each lighted staircase attracted more people than it had before the change.",
      "The interviews establish that the improved lighting alone caused pedestrians to change their routes, regardless of how many other people were present.",
      "The counts indicate little change in route choice because overall station foot traffic hardly changed after the lighting was installed.",
    ],
    "More use of particular stairs together with declines elsewhere and stable total traffic indicates redistribution.",
  ],
  [
    "estuary",
    evidence,
    "A field study found that a restored estuary supported more juvenile fish than it had before restoration. The construction project opened narrow passages that linked formerly isolated pools to a tidal creek. Other fish populations in the region also grew that year, so researchers could not attribute the entire increase to construction. They tracked marked juveniles before and after the project and found that fish had begun to move into pools that were inaccessible during the earlier surveys. The newly accessible pools contained fewer large predators than the open creek. Although the study did not test individual survival directly, the researchers argue that access to shelter is a plausible mechanism through which the project improved local conditions, regardless of whether it caused the region's overall population increase.",
    "Which result would differentiate the proposed local mechanism from the broader regional trend?",
    "After the project, juveniles that use the connected pools survive at higher rates than comparable juveniles that remain in the open creek during the same period.",
    [
      "Fish populations increase in estuaries with and without construction, but the surveys do not identify where juveniles spent most of their time.",
      "Marked juveniles move between pools more frequently after the project, although the field team does not compare predators or track later survival.",
      "The restored estuary supports more adult fish than the researchers had expected, even though the original surveys focused on juveniles.",
    ],
    "A comparison within the same period links use of the shelter to survival while holding the broad regional trend constant.",
  ],
  [
    "quilt-grid",
    structure,
    "An exhibition pairs a nineteenth-century quilt with a diagram showing the locations of its motifs. A critic describes the diagram as unnecessary because the motifs are visible on the quilt itself. The curator agrees that it does not reveal an otherwise hidden image, but emphasizes a different purpose: the diagram suppresses color and texture to make the distribution of repeated shapes easier to compare. Its gaps draw attention to a strip that was probably replaced during a repair. In the quilt, the replacement's color closely matches the fabric around it, so the repair is easy to miss. The curator includes an enlarged photograph as well, because confirming that the strip was replaced requires details of stitching that the simplified diagram cannot convey.",
    "Why does the curator present both the diagram and the enlarged photograph?",
    "The diagram makes an unusual arrangement easier to spot, while the photograph preserves physical details needed to investigate the cause of that arrangement.",
    [
      "The diagram establishes which stitches belong to the replacement, while the photograph removes distracting details so that repetition is easier to compare.",
      "The two displays offer convincing evidence of a repair independently, so either one alone would make the other unnecessary for interpreting the quilt.",
      "The curator uses the simplified view to recreate a motif no longer visible on the quilt and the photograph to supply the colors the reconstruction omitted.",
    ],
    "The simplified representation helps locate a pattern, while the detailed image supplies different evidence about its origin.",
  ],
  [
    "terraces",
    evidence,
    "On a hillside farming site, some terraces face east and others face west. An initial survey found thicker soil on the east-facing terraces and attributed the difference to greater exposure to morning sunlight. A later historical reconstruction showed that the east-facing terraces were built much earlier. Researchers compared sections known to have been constructed in the same decade and found that the soil thickness difference was small. They also compared younger and older terraces with the same orientation and frequently found deeper soils in the older ones. The weather station used for the project cannot reconstruct sun exposure throughout the entire period of construction and use. The authors accordingly argue that construction age accounts for much of the observed difference while leaving a smaller orientation effect open.",
    "Which choice best describes how the later comparisons bear on the original explanation?",
    "They show why comparing all east-facing terraces with all west-facing ones exaggerates evidence for an orientation effect, because the groups differ systematically in age.",
    [
      "They replace orientation with a better measure of sunlight and establish that sunlight accounts for nearly all the difference in soil thickness.",
      "They establish that construction age matters only on east-facing terraces because orientation was held constant in every comparison.",
      "They show that orientation determines construction age, leaving the proposed effect of sunlight directly supported by the deeper soils.",
    ],
    "Within-age differences were small and within-orientation differences by age were often larger, suggesting that the original comparison mixed two effects.",
  ],
  [
    "noticeboard",
    evidence,
    "A language researcher examining photographs of a village noticeboard finds that official signs became shorter over the course of several decades. She initially suspects that literacy declined and that officials responded by using simpler messages. A complementary archive of printed notices indicates, however, that the shortest noticeboard signs appeared after the village introduced a circular distributed to every household. Most short signs announced a change and named the issue of the circular containing details. The circulars themselves include explanations longer than those on many older signs. The researcher notes that households sometimes lost copies, so the arrangement may have made information less accessible in some cases. She argues that the change in sign length still cannot by itself establish a change in reading ability.",
    "Which conclusion is most directly supported by the combined archives?",
    "Much of the explanatory material moved from the noticeboard to household circulars, so shorter signs alone provide weak evidence that residents became less able to read.",
    [
      "Access to information necessarily improved when the circulars were introduced, because every household retained the issue referenced by every sign.",
      "Officials simplified explanations in both media after discovering that residents could read notices only when they were unusually short.",
      "The steady decrease in sign length establishes declining literacy regardless of whether longer explanations were available in other formats.",
    ],
    "The long explanations continued in a new medium, making a reading-ability explanation unnecessary on this evidence.",
  ],
  [
    "shell-replicas",
    structure,
    "To explain differences among ancient shell ornaments, an archaeologist manufactures copies with stone tools like those identified at the site. Some copies show the same uneven edges as the originals. The archaeologist deliberately stops short of concluding that the ornaments were made with precisely the tools used in the reconstruction. In a demonstration for students, she produces a similar edge by changing the angle of a different tool. The purpose of the copies, she says, is to identify one process that could yield the observed result and then generate further predictions. For instance, the original method she reconstructed should leave a series of small marks on the interior surface. Inspection of the originals for those marks could help distinguish her proposed process from some of the alternatives.",
    "Which choice best describes the argument the passage makes about the replicas?",
    "They show that a proposed manufacturing method is plausible and guide further tests, although a matching edge alone cannot identify the actual ancient method.",
    [
      "They verify which tools made the ornaments because replicas reproduce one visible feature, even when the same feature can be made using a different tool.",
      "They reveal the actual manufacturing sequence through the process of making copies, making examination of the originals unnecessary.",
      "They fail as an archaeological method because learning multiple ways to make an ornament rules out meaningful conclusions about its manufacture.",
    ],
    "The author distinguishes establishing a possibility from proving a specific historical explanation.",
  ],
  [
    "library-sample",
    evidence,
    "A library lends electronic reading devices without cost. In a survey of borrowers, most respondents say they read more books during the lending period than they had in the previous month. Staff initially conclude that access to the device increased reading. A reviewer points out that many borrowers signed up shortly before a holiday, when they might have read more regardless. The staff repeat the study by assigning eligible applicants at random to receive a device immediately or after the holiday. Both groups report more reading during the holiday than before it. The increase is somewhat larger for the immediate group, although some participants with delayed loans use devices they already own. The staff conclude that the loan offer contributed to the additional increase, while acknowledging that the study estimates the effect of an offer under these conditions.",
    "Why does the delayed-loan comparison improve on the first survey?",
    "It compares groups with similar exposure to the holiday, making the extra increase among those offered an immediate loan more informative about the offer's effect.",
    [
      "It eliminates changes in reading caused by the holiday by ensuring that all participants have the same device for the entire period.",
      "It directly measures the effect of owning a device because members of the delayed group were prevented from using any device they already owned.",
      "It establishes that the first survey exaggerated every individual's change in reading because both groups in the second study read more books.",
    ],
    "Randomly timing the offer makes the holiday a shared factor while allowing any difference between groups to inform the offer's effect.",
  ],
  [
    "quarry",
    evidence,
    "A geological team compared vibrations at two locations near an old quarry. The nearer sensor recorded smaller peaks than a more distant sensor, surprising engineers who expected vibrations to weaken with distance. The engineers first checked whether one instrument was miscalibrated. Switching the sensors left the unusual result in place: readings were still larger at the more distant location. A survey then showed that the nearer site rested on exposed bedrock, whereas the other site sat above a deep layer of loose sediment. In a separate test using a controlled surface pulse, the sediment site amplified a narrow band of frequencies that occurred during quarry activity. The team argues that predicting local vibration requires considering the material beneath each sensor as well as its distance from the source.",
    "Which piece of evidence most directly supports the specific explanation involving sediment?",
    "In controlled testing, the sediment site amplified frequencies also present in quarry vibrations, offering a mechanism for the larger peaks at that location.",
    [
      "Switching the sensors preserved the pattern, which rules out every possible cause other than amplification by loose sediment.",
      "One sensor was farther from the quarry, implying that vibrations always increase in strength as they travel over long enough distances.",
      "Engineers expected higher readings nearer the quarry, suggesting that their initial predictions already accounted for the properties of both sites.",
    ],
    "The controlled test ties the local material to the same frequencies observed during quarry operation.",
  ],
  [
    "porcelain",
    structure,
    "In a short story, a restorer agrees to repair a chipped porcelain bowl. She tells its owner that the repaired edge will look smoother than the original because worn porcelain cannot be restored to an exact earlier shape. When the owner returns, he asks her to roughen the new edge again. She regards this as abandoning the repair, but he shows her a photograph taken before his family moved. Their bowl already looked uneven in the photograph, and the roughness is one reason he recognizes it. The story ends with the restorer setting aside a sample of the glaze so that a later repairer can distinguish the new material from the old. She changes the appearance to preserve a memory while recording which material changes she made.",
    "Which choice best explains the significance of the restorer's final action?",
    "It preserves a record of her intervention while allowing the repaired bowl to resemble the form that matters to its owner.",
    [
      "It establishes that the repaired edge remained smooth, even when the owner asked that it be altered to look like the earlier photograph.",
      "It demonstrates that the restorer could identify which repairer made the old edge uneven before the bowl came to her workshop.",
      "It suggests that placing a sample beside the bowl makes the new glaze chemically identical to the original porcelain.",
    ],
    "Keeping a sample documents the repair even though she adjusts the surface to match the owner's memory of its shape.",
  ],
];

export const LONG_READING_QUESTIONS: ExamQuestion[] = passages.map(
  ([id, skill, passage, prompt, correct, distractors, explanation], index) => {
    const correctIndex = (index * 3 + Math.floor(index / 4)) % 4;
    const choices = [...distractors];
    choices.splice(correctIndex, 0, correct);
    return {
      id: `extended-rw-long-${id}`,
      section: "rw",
      skill,
      passage,
      prompt,
      choices,
      answer: String(correctIndex),
      explanation,
      difficulty: "advanced",
      input: "choice",
    };
  },
);
