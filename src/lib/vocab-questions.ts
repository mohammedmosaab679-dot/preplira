import type { ExamQuestion } from "./exam-bank";

type Word = {
  term: string;
  meaning: string;
  context: string;
  theme: 0 | 1 | 2 | 3;
  part: "verb" | "adjective";
  advanced: boolean;
};

// Each context was written for one specific sense of its target word.
const groups = [
  {
    part: "verb",
    advanced: false,
    rows: [
      [
        [
          "verify",
          "check that something is true or accurate",
          "Before sending the catalog to print, the curator needed to ___ each date by comparing it with the original inventory.",
        ],
        [
          "infer",
          "reach a conclusion from evidence",
          "No letters identify the patron, but the repeated family emblem lets historians ___ who paid for the chapel.",
        ],
        [
          "contest",
          "challenge the truth or validity of something",
          "The tenants intend to ___ the eviction order in court, arguing that the landlord never sent the notice required by law.",
        ],
        [
          "illustrate",
          "make an idea clear with an example",
          "To ___ the difference between area and volume, the teacher compared the surface of a cardboard box with the space inside it.",
        ],
        [
          "assess",
          "judge the quality or extent of something",
          "To ___ the effect of the new bus lane, researchers compared travel times before and after it opened.",
        ],
        [
          "trace",
          "follow something back to its source",
          "The workshop was able to ___ the recurring stain to one batch of paper that had absorbed moisture during shipping.",
        ],
        [
          "document",
          "record with evidence or detail",
          "To ___ each stage of restoration, the conservator took dated photographs and logged every material she removed.",
        ],
        [
          "establish",
          "demonstrate something with sufficient evidence",
          "The lab needed two independent measurements to ___ that the drop in pressure was real.",
        ],
        [
          "distinguish",
          "recognize or show the difference between things",
          "The software can ___ a genuine pause from a brief loss of signal by checking whether the background noise continues.",
        ],
        [
          "replicate",
          "repeat something in the same way",
          "A second team tried to ___ the experiment, following the same steps with the same materials at a different university.",
        ],
      ],
      [
        [
          "anticipate",
          "expect something and prepare for it",
          "To ___ the sudden increase in riders on match day, the station added extra trains before the stadium gates opened.",
        ],
        [
          "qualify",
          "limit the scope of a statement",
          "The author had to ___ her generalization by specifying that it applied only to ponds less than a meter deep.",
        ],
        [
          "overlook",
          "fail to notice or consider",
          "By concentrating on the large holes in the roof, the inspector might ___ a tiny crack where rain could also enter.",
        ],
        [
          "assume",
          "accept as true without proof",
          "Because the receipt is missing, the accountant cannot ___ that the shipment arrived simply because it was scheduled.",
        ],
        [
          "hesitate",
          "pause because of uncertainty or reluctance",
          "Even with the answer in view, the witness began to ___, stopping mid-sentence to reconsider what she remembered.",
        ],
        [
          "confirm",
          "show that a previous finding is correct",
          "A repeat scan was necessary to ___ the first image, which suggested the pipe contained a narrow obstruction.",
        ],
        [
          "speculate",
          "form an idea without firm evidence",
          "With no record of the maker's intentions, the curator could only ___ about why the sculpture's base was left unfinished.",
        ],
        [
          "clarify",
          "make something easier to understand",
          "To ___ the confusing timetable, the dispatcher added the departure time and the final arrival time to every row.",
        ],
        [
          "resolve",
          "settle a problem or disagreement",
          "The matched signatures finally helped archivists ___ a decades-long dispute about the painting's ownership.",
        ],
        [
          "question",
          "express doubt about the accuracy of something",
          "The duplicated entries led reviewers to ___ whether the reported total could be trusted.",
        ],
      ],
      [
        [
          "restrain",
          "hold back or limit",
          "A low retaining wall was installed to ___ loose soil from sliding onto the footpath after heavy rain.",
        ],
        [
          "sustain",
          "keep going over time",
          "The reservoir was designed to ___ irrigation through the long dry season, providing water until the rains returned.",
        ],
        [
          "accelerate",
          "make a process happen faster",
          "The seedlings received more light each day to ___ growth so their leaves would develop before the frost.",
        ],
        [
          "counteract",
          "oppose the effect of something",
          "The engineer added weights to ___ the upward pull of the springs and keep the platform level.",
        ],
        [
          "curtail",
          "reduce the extent or duration of something",
          "The venue decided to ___ evening rehearsals so they would last one hour instead of three.",
        ],
        [
          "preserve",
          "protect from loss or damage",
          "The museum moved the notebooks into a dry cabinet to ___ their pages for future researchers.",
        ],
        [
          "enrich",
          "improve by adding something valuable",
          "Gardeners added compost to ___ soil that had lost much of its organic matter.",
        ],
        [
          "impede",
          "slow or obstruct progress",
          "A buildup of fine sediment can ___ the flow of water even before it fully blocks the channel.",
        ],
        [
          "displace",
          "force something out of its usual place",
          "When water seeped into the soil, it began to ___ the air trapped between the grains.",
        ],
        [
          "restore",
          "return something to an earlier condition",
          "The technician adjusted the damaged keys to ___ the instrument's range to what it had been before the accident.",
        ],
      ],
      [
        [
          "portray",
          "represent or depict",
          "Rather than describe the market in a travel guide, the artist chose to ___ it in a series of watercolors.",
        ],
        [
          "adapt",
          "modify for a different use or audience",
          "The broadcaster wanted to ___ the long stage play for a half-hour radio program, so several scenes were rewritten.",
        ],
        [
          "depict",
          "show in words or images",
          "The two murals ___ the same fishing village, with one showing the harbor at noon and the other showing it after dark.",
        ],
        [
          "invoke",
          "call on an idea or authority as support",
          "To defend the ruling, the judge chose to ___ a precedent from a similar case decided years earlier.",
        ],
        [
          "evoke",
          "bring a feeling or memory to mind",
          "The opening notes were intended to ___ childhood summers, using the melody of a familiar playground song.",
        ],
        [
          "embody",
          "give concrete expression to an idea or quality",
          "The architect wanted the new community center to ___ cooperation, so every room was designed around shared workspaces.",
        ],
        [
          "juxtapose",
          "place side by side so a relationship becomes visible",
          "The editor chose to ___ two photographs of the same coastline, putting them side by side so readers could see what had changed.",
        ],
        [
          "stylize",
          "represent using a deliberately simplified or exaggerated style",
          "The sculptor chose to ___ the birds, reducing feathers and wings to a few geometric shapes rather than copying every detail.",
        ],
        [
          "reinterpret",
          "give a new reading or meaning to something",
          "The director chose to ___ the last scene as a reconciliation, staging the silence as a sign of trust instead of resentment.",
        ],
        [
          "transform",
          "change the form or character of something",
          "By removing the seats and adding movable workbenches, the designers were able to ___ the old cinema into a teaching studio.",
        ],
      ],
    ],
  },
  {
    part: "adjective",
    advanced: false,
    rows: [
      [
        [
          "credible",
          "worthy of belief",
          "The account was considered ___ because several independent records confirmed its main details.",
        ],
        [
          "relevant",
          "directly connected to the matter under discussion",
          "The chair asked whether the comment was ___ to the proposed budget, since the discussion concerned spending rather than hiring.",
        ],
        [
          "consistent",
          "in agreement across instances",
          "The results remained ___ across all five trials: each sensor registered nearly the same temperature.",
        ],
        [
          "precise",
          "exact and clearly defined",
          "Her description was so ___ that the reader could identify the specimen by its exact length and position alone.",
        ],
        [
          "representative",
          "typical of a larger group",
          "A single unusually tall tree is hardly ___ of the forest, where most trees are much shorter.",
        ],
        [
          "valid",
          "well founded or supported by sound reasoning",
          "The objection was ___ because it identified a genuine flaw in the calculation.",
        ],
        [
          "explicit",
          "stated directly and clearly",
          "The rules were ___ about where visitors could stand: a sign read, ‘Remain behind the green line.’",
        ],
        [
          "objective",
          "based on observable facts",
          "To make the ratings ___, all judges used the same measurements in place of personal impressions.",
        ],
        [
          "conclusive",
          "decisive enough to settle a question",
          "The evidence became ___ when the damaged mechanism was filmed failing in exactly the way the team predicted.",
        ],
        [
          "coherent",
          "logically connected and easy to follow",
          "In the revised argument, each claim followed from the previous one, making the overall explanation ___.",
        ],
      ],
      [
        [
          "ambiguous",
          "open to more than one interpretation",
          "The note was ___: ‘Meet after seven’ could refer to seven o'clock or to the seventh lecture.",
        ],
        [
          "qualified",
          "limited by a condition or exception",
          "The approval was ___, applying only if the applicant submitted the missing drawings by Friday.",
        ],
        [
          "uncertain",
          "not known or decided",
          "The date remained ___ because neither of the two surviving copies had been marked with a year.",
        ],
        [
          "probable",
          "likely to happen or be true",
          "Given the rising water and forecast of more rain, a flood was ___, although officials could not be sure.",
        ],
        [
          "apparent",
          "seeming to be the case",
          "The ___ decline disappeared when analysts realized that one neighborhood had been left out of the second count.",
        ],
        [
          "subtle",
          "slight enough to require close attention",
          "The difference in color was ___, visible only when the two samples were examined together in bright light.",
        ],
        [
          "provisional",
          "temporary until something is finalized",
          "The schedule was ___ and would be revised as soon as organizers confirmed the venues.",
        ],
        [
          "supposed",
          "claimed or assumed to be true",
          "The ___ link between the storms was widely discussed, though no observations showed that one had caused the other.",
        ],
        [
          "imprecise",
          "lacking exactness",
          "Calling the slope ‘fairly steep’ was too ___ for the crew, who needed an angle to build the ramp.",
        ],
        [
          "partial",
          "covering only part of a whole",
          "The translation was ___, with the first chapter complete but the remaining chapters still unavailable.",
        ],
      ],
      [
        [
          "gradual",
          "happening slowly in stages",
          "The color change was ___, becoming slightly darker each week rather than shifting overnight.",
        ],
        [
          "abrupt",
          "sudden and unexpected",
          "The ___ change in direction startled the crew because the current had been steady only moments earlier.",
        ],
        [
          "temporary",
          "lasting for only a limited time",
          "The bridge closure was ___, with the route scheduled to reopen once the weekend repairs were complete.",
        ],
        [
          "resilient",
          "able to recover after difficulty or damage",
          "The grass proved ___, growing back quickly after being crushed during weeks of construction.",
        ],
        [
          "scarce",
          "in short supply",
          "Clean water became ___ during the drought; some neighborhoods received only a few liters per household.",
        ],
        [
          "cumulative",
          "increasing through successive additions",
          "The damage was ___: every small vibration added another hairline crack until the wall had to be repaired.",
        ],
        [
          "stable",
          "remaining steady or unchanged",
          "Despite the cold nights, the air temperature inside the sealed container remained ___.",
        ],
        [
          "flexible",
          "able to adapt to changed circumstances",
          "The timetable was ___, allowing the group to switch days if the river became unsafe.",
        ],
        [
          "disruptive",
          "likely to interrupt normal activity",
          "The midday power outage was especially ___ because it brought all work on the production line to a halt.",
        ],
        [
          "durable",
          "able to withstand wear over time",
          "The fabric was ___ enough to endure years of repeated washing without tearing.",
        ],
      ],
      [
        [
          "concise",
          "expressing much in few words",
          "The memo was ___, conveying the entire two-page policy change in just three clear sentences.",
        ],
        [
          "ornate",
          "elaborately decorated",
          "The frame was ___, covered in overlapping patterns of carved leaves and gilded birds.",
        ],
        [
          "candid",
          "open and honest about something difficult",
          "In a surprisingly ___ interview, the director admitted that her original plan had failed.",
        ],
        [
          "conventional",
          "following established practice",
          "The arrangement was entirely ___: the chairs faced the stage in the same straight rows used every year.",
        ],
        [
          "inventive",
          "showing originality or imagination",
          "The play's ___ staging turned a stack of ladders into a city skyline, a boat, and a changing room.",
        ],
        [
          "restrained",
          "deliberately moderate or understated",
          "The performance was ___; the actor suggested considerable anger with a small gesture and a quiet voice.",
        ],
        [
          "accessible",
          "easy to understand or approach",
          "The guide made technical material ___ by defining unfamiliar terms and using ordinary examples.",
        ],
        [
          "vivid",
          "producing a strong, clear impression",
          "The description was so ___ that readers could easily picture the lanterns swinging above the wet pavement.",
        ],
        [
          "formal",
          "following an official or ceremonial style",
          "The opening was ___, complete with prescribed speeches and a carefully ordered procession.",
        ],
        [
          "detached",
          "emotionally uninvolved",
          "Although the events were personal, the narrator sounded ___, describing them as calmly as an outside observer would.",
        ],
      ],
    ],
  },

  {
    part: "verb",
    advanced: true,
    rows: [
      [
        [
          "adduce",
          "bring forward as evidence",
          "The surviving copy carries no date. Three libraries acquired portions of the same collection decades apart, so the records of those acquisitions establish only when the book arrived at each institution. A document from the workshop that assembled the book would be considerably more useful. In support of her dating of the manuscript, the historian could ___ a shipping ledger that recorded the purchase of its paper. The dealer's receipt does not name the writer.",
        ],
        [
          "attest",
          "serve as evidence for something",
          "When the city commissioned a new plaza, the contractor removed the shelter, the tracks, and most of the paving. The planner suggested that the reconstructed street would contain no visible reminders of the old route. A local field survey, however, identified subtle traces near the original boarding area. Though the station has been demolished, faint grooves worn into the pavement still ___ to the decades of foot traffic it once received.",
        ],
        [
          "confound",
          "make an effect difficult to interpret by introducing another factor",
          "At the start of the trial, each room contained seedlings of the same species and age. The team intended to vary the lamps alone, but the brighter room was also warmer throughout the day. A difference in plant growth would therefore have at least two explanations. Because the rooms differed in both lighting and temperature, the temperature difference could ___ the attempt to isolate the effect of lighting. The two variables cannot be separated statistically in this trial.",
        ],
        [
          "invalidate",
          "make an argument or result no longer valid",
          "To estimate uncertainty, the analysts treated each response as a separate observation. The estimate was used when deciding whether a difference between neighborhoods justified a larger study. An auditor then found that both survey firms might have purchased contact records from the same source. If the two survey groups were made up of the same people, their overlap would ___ the calculation that assumed independent samples. The records would have to be checked before publication.",
        ],
        [
          "extrapolate",
          "project beyond the range of the known data",
          "The protective surface was inspected at the end of every winter. Layers disappeared at a fairly steady pace across the first five inspections, although no team had yet measured a decade of exposure. The manufacturer needed a replacement schedule before the longer record could be collected. With measurements through year five, the engineers attempted to ___ to year ten, assuming the observed rate of wear would persist. Further measurements were planned for winters six and seven.",
        ],
        [
          "deduce",
          "derive a conclusion by reasoning from premises",
          "The case had neither a keyhole nor an opening large enough to admit a tool. A duplicate case showed that its lid, once shut, held the contents at a relatively steady temperature. The wax thus offered a clue to the sequence of events leading up to the closure. Given that the chamber sealed at dusk and the wax inside was still soft at midnight, the investigator could ___ that the wax had been heated before dusk.",
        ],
        [
          "ascribe",
          "attribute something to a cause or author",
          "The painted image resembles several works made by neighboring studios, which routinely borrowed designs from one another. A note naming an owner was added long after the work's completion. Neither the familiar design nor the later inscription indicates which person originally held the brush. Early catalogers were quick to ___ the miniature to a famous painter, although no signed work from that painter uses the same pigment. The materials could eventually provide a firmer basis for attribution.",
        ],
        [
          "delineate",
          "describe an outline or boundary precisely",
          "The city applies a new rule to only part of a district with no sharply defined border in everyday speech. One street may contain buildings on both sides of the administrative boundary. A general description of the neighborhood would make the rule hard to apply consistently. The report uses a street-by-street map to ___ the area subject to the new rule, leaving no ambiguity about which addresses are included. Each boundary point is marked with a numbered dot.",
        ],
      ],
      [
        [
          "hedge",
          "qualify an assertion to avoid committing to it fully",
          "The latest prototype worked twice in the lab but failed during the demonstration outdoors. Its design team had not decided whether to repair the existing housing or replace it. Under either option, the project schedule depended on a supplier whose next delivery had yet to be confirmed. Asked for a firm date, the researcher chose to ___, saying only that the instrument would probably be ready before winter. No one at the briefing had spoken to the supplier.",
        ],
        [
          "postulate",
          "propose an idea as a starting assumption",
          "The team can predict how much heat will escape if every location on the surface is treated in the same way. A precise model of all the localized differences would require measurements that are impractical at this stage. The authors make a simplifying assumption explicit before beginning. To make the model solvable, the physicists ___ that the coating has uniform thickness, then ask how much their prediction changes if this assumption is relaxed.",
        ],
        [
          "stipulate",
          "specify a requirement as a condition",
          "The receiving gallery has previously borrowed work on paper, but this is its first loan of a picture painted on wood. Changes in humidity could cause the wooden support to swell or contract. The two institutions are negotiating the transport terms before either signs the paperwork. The lenders may ___ that the painting travel in a climate-controlled case, making that precaution part of the agreement. They can also specify the temperature range during shipment.",
        ],
        [
          "presuppose",
          "assume in advance as a necessary condition",
          "Two accounts explain how the traders reached the far bank. One claims they paid a collector on the near side, while the other places the collector at the entrance on the far side. The researchers point out that both accounts take the same feature of the landscape for granted. Both explanations ___ the existence of a bridge at the site; neither would make sense if travelers had always crossed by boat.",
        ],
        [
          "equivocate",
          "use ambiguous language to avoid taking a clear position",
          "The company belongs to a trade group that had endorsed the measure. Its largest customers, however, had written in opposition. The press conference gave the firm a chance to announce a clear position, but the spokesperson left listeners unable to tell which side the company favored. When reporters asked whether the company backed the proposal, its spokesperson continued to ___, calling it both worth considering and unlikely to be adopted.",
        ],
        [
          "misconstrue",
          "interpret incorrectly",
          "The artist rarely comments while the performers are still rehearsing because any early correction might interfere with their experimentation. The audience invited to the open rehearsal did not know this habit. Several people came away assuming that the artist had seen something she disliked. Readers initially ___ the artist's silence as disapproval, misunderstanding her stated custom of waiting until the final rehearsal to comment. No one heard her express a judgment about the performance.",
        ],
        [
          "preclude",
          "make impossible in advance",
          "The investigators had to determine whether each participant had access to the local services under study. The enrollment form therefore required a documented address covering a specified period. The reviewers wondered whether older students spending only their summer break in the city would be eligible. The protocol's six-month residency requirement would ___ participation by short-term visitors, regardless of how otherwise suitable they were. Those students could not document their local address for six months.",
        ],
        [
          "circumscribe",
          "set narrow bounds on something",
          "The museum received copies of family letters from several generations. For the exhibition's opening panel, the team mainly needed records that could clarify a proposed journey. Searching every item would have taken the librarians well beyond the time available before the printer's deadline. To make the inquiry manageable, the librarians ___ its scope to correspondence dated within six months of the planned expedition. They could return to the earlier material after the exhibition opened.",
        ],
      ],
      [
        [
          "attenuate",
          "reduce the strength or intensity of something",
          "When trains passed beneath the building, their movement sent vibrations through the supports and into the reading room. Replacing the supports was beyond the renovation budget. The designers proposed inserting an elastic layer at the point where the machinery met the building's most rigid components. The added rubber lining can ___ the vibration reaching the wall, turning a sharp jolt into a much weaker tremor. It absorbs energy that would otherwise travel through the building.",
        ],
        [
          "forestall",
          "prevent by acting ahead of time",
          "In an earlier project, the city announced a street closure before showing anyone an alternative route. Angry submissions then delayed work for weeks. This time the team decided to present the changes in person while the schedule could still be altered to address residents' concerns. The team met with neighbors two months before work began to ___ objections to the road closure by agreeing on a detour in advance. Several residents suggested changes to improve pedestrian access around the construction site.",
        ],
        [
          "catalyze",
          "trigger or speed up a change",
          "Local councils had long discussed requirements for buildings near the river. Their maps, however, disagreed about which blocks were exposed during a storm, and officials were reluctant to act on inconsistent information. A new survey resolved those disagreements and made the cost of delaying much clearer. The release of detailed flood maps helped ___ reforms that had stalled for years; within a month, several districts rewrote their construction rules. Until then, few of the councils had scheduled a vote.",
        ],
        [
          "proliferate",
          "increase rapidly in number",
          "The shortest path between the market and the station previously ran through a narrow alley with little foot traffic. After the city widened and resurfaced it, the path quickly became a major part of the morning commute. Small vendors adapted to the concentration of potential customers. Once the pedestrian route opened, food stalls began to ___ along it, growing from two vendors to more than twenty in one season. Those who had worked there earlier found the same space far busier.",
        ],
        [
          "precipitate",
          "cause something to happen suddenly",
          "Workers had noticed surface cracks along the cable but decided that it would hold until a new one arrived. In the inspection report, they emphasized that it was unusually vulnerable when cold. The weather forecast suggests a brief but especially severe freeze before the replacement date. A final overnight drop in temperature could ___ a sudden failure of the already brittle cable. A break would put the crossing out of service immediately.",
        ],
        [
          "redress",
          "correct or compensate for a wrong",
          "The utility had applied a business rate to homes that were mistakenly listed as workshops. Changing the records prevented incorrect charges on future bills, but it did nothing for households that had already paid the higher amount. Officials agreed the company owed those households a separate remedy. The compensation program was created to ___ the harm caused when families were wrongly charged for years of water service. The refunds would be based on each household's account records.",
        ],
        [
          "engender",
          "give rise to a feeling or situation",
          "Residents initially suspected that the route had already been chosen before anyone asked for their opinions. When the planning office began showing successive drafts, community members could see their feedback reflected in a shorter crossing and better access to the market. The planners hoped this would change how the process was viewed. The public meetings were intended to ___ trust by giving residents an active role in choosing how their neighborhood would change.",
        ],
        [
          "ameliorate",
          "improve a difficult or unpleasant condition",
          "The river rose so quickly that many families escaped without supplies. Repair crews estimated that it would take weeks before the streets reopened and longer before the buildings could be occupied. In the interim, the relief workers concentrated on making the displaced residents' immediate circumstances more manageable. The shelters could ___ the hardship facing people displaced by the flood by providing warm meals and a dry place to sleep. The shelters would remain open after dark for several weeks.",
        ],
      ],
      [
        [
          "encapsulate",
          "express the essential features in a compact form",
          "The poem repeatedly returns to the difference between an obligation freely chosen and one imposed from outside. In the final lines, an open gate becomes a barrier when someone standing beside it decides to forbid departure. This single image gathers together concerns developed throughout the preceding stanzas. The closing stanza uses a single image of a gate to ___ the whole poem's argument about freedom and constraint. Readers have noted how often thresholds appear in the poem.",
        ],
        [
          "satirize",
          "criticize a target through humor or exaggeration",
          "A few members of the council defended its long deliberations as a sign of care. Residents who had spent several years waiting for a permit saw the same procedure as an obstacle. The cartoon exaggerates the council's habits until its preference for procedure over action becomes absurd. The cartoonist chose to ___ the town's endless committee meetings by showing an entire session devoted to picking a date for the next meeting.",
        ],
        [
          "subvert",
          "undermine or overturn an established expectation",
          "For much of the performance, the audience is encouraged to collect clues and expect a final solution. In the closing scene, the detective acknowledges that the clues support two incompatible accounts. The detective's authority, normally a source of certainty in this genre, becomes the source of the unresolved ending. The play begins like a familiar mystery, then uses its final scene to ___ the convention that the detective always explains what happened.",
        ],
        [
          "interweave",
          "combine strands into a connected whole",
          "Some letters describe homes by name but say little about where they stood. Maps locate those homes precisely but record almost nothing of daily life within them. Displaying the materials alternately allows visitors to connect a personal memory to a location and a location to a lived experience. In the new exhibition, the designers ___ personal letters with maps, alternating the two so that each clarifies what the other leaves unexplained.",
        ],
        [
          "emulate",
          "try to equal or reproduce a model's achievement",
          "The young composer had listened to all the older musician's recordings. She retained the feeling of rhythmic unpredictability that drew her to them, but wrote for a different instrument and avoided reusing any melodies. The qualities she admired mattered more to her than any particular notes. The younger composer hoped to ___ her mentor's ability to make a familiar dance rhythm sound surprising. Reviewers later noticed this influence without finding a copied passage.",
        ],
        [
          "epitomize",
          "serve as a particularly clear example of",
          "Other examples of the design movement occasionally depart from its stated principles. Some have decorative fronts, while others leave little room for changes in how people use them. The community hall, built for several different functions with scarcely any decoration, exemplifies both priorities especially clearly. For reviewers, the building's plain exterior and flexible interior ___ the movement's preference for usefulness over visible ornament. Later designers explicitly cited the hall when writing the movement's history.",
        ],
        [
          "mischaracterize",
          "describe the nature of something inaccurately",
          "The current ordinance permits vendors to use any sidewalk wide enough for a stall and clear pedestrian passage. The revision removes a handful of locations where queues regularly block exits. The organizers disagree over how to describe this change, since access is narrowed but still available. To call the project a ban would ___ it: the new rules restrict where vending can occur while leaving most streets open to it.",
        ],
        [
          "recontextualize",
          "place in a new setting that alters interpretation",
          "The museum had previously grouped baskets and tools by what they were made of. The new curator found that several of the same objects appeared in interviews about schedules, orders, and household income. Those recordings encourage visitors to reconsider what familiar objects can reveal about economic activity. The exhibit uses recorded interviews to ___ the household objects, so a sewing basket appears as evidence of paid work rather than simply a domestic accessory.",
        ],
      ],
    ],
  },
  {
    part: "adjective",
    advanced: true,
    rows: [
      [
        [
          "cogent",
          "clear, logical, and convincing",
          "The previous objections had been technical but difficult to evaluate because they did not identify a specific error. This review includes the original figures, traces the contested result from the starting assumptions, and shows why one step does not follow. Even supporters of the study accept the objection's logic. The critique was ___ because it followed the calculations line by line and showed exactly where an unjustified assumption entered. The study's principal author issued a correction the following week.",
        ],
        [
          "empirical",
          "based on observation or experiment",
          "A long-standing account of the birds' behavior rested mainly on the assumption that all of them hunted at dawn. The new study places cameras at different sites and compares what the birds actually do in each setting. Its conclusions extend only as far as those repeated observations support. The paper's account is ___: each claim about feeding behavior rests on timed observations of birds in the field. The team also reports how long each observation session lasted.",
        ],
        [
          "purported",
          "presented as true without being established as true",
          "The frame was built decades after the scientist died and the back of the canvas contains no name. The resemblance to other portraits is debatable, yet collectors have long associated the picture with the scientist. The museum label now treats that identification as a claim requiring further evidence. The museum kept the ___ portrait of the inventor in storage because no surviving record confirmed the identity of the sitter. The sitter's name is absent from the museum's printed catalog.",
        ],
        [
          "fallacious",
          "based on mistaken reasoning",
          "The report lists the date the gate opened and shows that collisions declined afterward. It omits two other changes during the same period: reduced traffic and lower speed limits. The figures themselves are accurate, but the report draws a causal conclusion that the sequence alone cannot establish. The argument was ___: it concluded that opening the park caused the drop in accidents merely because the two events happened in the same month.",
        ],
        [
          "discernible",
          "able to be detected or recognized",
          "Conservators suspected that a later painter had covered part of the original design. Inspection under the museum's usual overhead lamps yielded almost nothing, but a lamp placed to the side exposed variations in the surface. The team recorded the stripe only once it could be detected reliably in those conditions. A faint stripe became ___ when the conservator tilted the canvas, though it had been invisible under the direct light.",
        ],
        [
          "defensible",
          "capable of being supported by argument or evidence",
          "The team could not name the exact year of manufacture because one crucial workshop ledger was lost. Similar objects from the same area, however, had been independently dated to a narrow range. A reviewer concluded that the estimate was reasonable on the information then available, even if new records might change it. Although the estimated date might later change, it was ___ because the currently available samples all placed the object in the same period.",
        ],
        [
          "systematic",
          "carried out according to an organized method",
          "Several previous investigators had sampled only the files most likely to confirm their own hypotheses. This researcher examined every folder and applied the same coding rules even when the letters seemed irrelevant. A second reader could therefore reproduce the procedure and compare the findings against her own. Her search was ___: she checked the folders in date order and recorded the same three details for every letter. All unrecorded dates were coded using the same notation.",
        ],
        [
          "verifiable",
          "capable of being checked against evidence",
          "Earlier editions offered only summary figures and an appendix of incomplete notes. The latest edition allows readers to open the underpinning records and redo the arithmetic. A correction need no longer depend on asking the authors to find the original material on a private computer. The revised report makes its claims ___ by linking each total to the original tables used to calculate it. The data tables may be downloaded separately from the report.",
        ],
      ],
      [
        [
          "indeterminate",
          "not fixed or not possible to determine",
          "The style of the carving changed very slowly in villages along the coast. A narrow crack indicates that the piece was exposed to water, but flooding was recorded in two different decades. No inscription or surviving record ties the damage or the work to only one of those occasions. Since both decades fit the physical evidence equally well, the date of the carving remained ___. A date range, rather than a year, appears in the catalog.",
        ],
        [
          "ostensible",
          "stated or apparent, with a possibly different underlying reality",
          "The company biography describes the founder's journey as an ordinary inspection. Her letters mention the equipment briefly, but they include long discussions of the designer's willingness to move. The public explanation for the visit may have concealed the negotiation that gave the trip its urgency. The ___ reason for the visit was to inspect a machine, but the correspondence suggests the trip was arranged to recruit its designer. The designer subsequently joined the traveler as a business partner.",
        ],
        [
          "tacit",
          "understood or implied without being stated",
          "A new member of the board searched the guide for a rule about the order of speakers. The guide addressed time limits and voting, but said nothing about who opened a discussion. She learned the practice by watching the others wait without anybody needing to explain it. There was ___ agreement about who should speak first; no one announced the decision, but every member waited for the chair. The order of speakers soon became familiar to the newcomer.",
        ],
        [
          "contingent",
          "dependent on something else happening first",
          "The town has accepted the design drawings and reserved the site. Its remaining obligation is to confirm that the structure can bear the expected load. The applicant may order materials now, but cannot rely on permission to install them until the final safety check takes place. The permit is ___ on a passing safety inspection; even a minor failure would prevent it from taking effect. The permit must be displayed before work can legally begin.",
        ],
        [
          "specious",
          "apparently convincing but actually misleading",
          "On first reading, the two large totals seemed to show a dramatic difference in turnout. A footnote revealed that the first city reported registered accounts while the second counted people, including those sharing accounts. The apparent precision of the comparison concealed its reliance on incompatible units. The comparison sounded precise but was ___: one figure counted households while the other counted individuals. No straightforward ratio could be calculated from those two totals.",
        ],
        [
          "nebulous",
          "vague or difficult to define",
          "The revised standard used phrases such as ‘a substantial alteration’ without identifying a threshold. Officials handling comparable applications therefore sent some to a formal hearing and approved others immediately. A working group was created to replace these vague directions with measurable criteria. The guidelines were so ___ about what qualified as a major repair that two inspectors applied completely different thresholds. Until that update, each office followed its own interpretation of the phrase.",
        ],
        [
          "nominal",
          "existing in name only",
          "The oversight office originally hired managers and approved their spending. The reform reassigned both tasks to an independent panel, while leaving the office's name on the letterhead. An outside reader could still assume the office ran the department, although it could no longer direct the work. The council kept ___ control of the office, but all actual decisions were made by a committee it could neither direct nor dismiss. The reform kept the previous reporting structure on paper.",
        ],
        [
          "unequivocal",
          "leaving no doubt about what is meant",
          "The first notice asked applicants to send entries ‘around midday,’ leading to disputes over late submissions. The new notice states an exact cutoff and explicitly rules out exceptions. Every applicant can now determine from the same sentence whether an entry sent after that time qualifies. The letter was ___ about the deadline: ‘No entry received after noon will be accepted.’ Staff members could apply the new rule without consulting the earlier notice.",
        ],
      ],
      [
        [
          "deleterious",
          "causing damage or harm",
          "During the first storm, only the seedlings closest to the drainage channel were lost. The investigators had thought plants on slightly higher ground would continue to grow. A second flush of polluted water reached those plots and reversed all the gains made in the first two weeks. The second runoff event was ___ to the young plants, killing even those that had survived the initial flooding. The loss occurred even in plots that had received no fertilizer.",
        ],
        [
          "salutary",
          "having a beneficial effect",
          "The representatives had spent several hours repeating their original demands. A power failure unexpectedly put the meeting on hold, and both groups discussed the costs of leaving without an agreement. When they returned, they were prepared to consider proposals that they had dismissed earlier. The enforced pause had a ___ effect on negotiations, giving both parties time to find a solution that protected their most important interests. Before the interruption, neither side had changed its initial position.",
        ],
        [
          "inexorable",
          "impossible to stop or prevent",
          "Crews tried coatings that had stopped similar leaks at lower pressure. Here the increasing depth forced water through the split faster than any coating could set. The site manager concluded that the flow would continue unless engineers lowered the water level or replaced the entire damaged section. Once the reservoir reached the cracked stone, the seepage was ___; every repair applied from the inside was washed away. The flow rate increased each hour until the reservoir was drained.",
        ],
        [
          "inherent",
          "existing as a natural or essential part of something",
          "The designers added a more sensitive sensor and moved the device to a less crowded room. Those improvements removed some sources of error but left others unchanged. The act of sampling itself required contact with a surface that vibrated in normal operation, so some variation was inseparable from the procedure. Measurement error is ___ in the procedure, since unavoidable vibrations affect even a perfectly calibrated instrument. Repeating the procedure can reduce this effect but cannot eliminate it.",
        ],
        [
          "transient",
          "lasting for a short time",
          "A bright patch first appeared at the edge of the monitor, leading the engineer to suspect permanent damage. A second reading taken moments later showed no visible patch. The device also behaved normally afterward, suggesting that the event had produced only a short-lived effect. The burst of light was ___, disappearing within seconds and leaving no permanent change in the detector. A permanent fault would have appeared during the next calibration as well.",
        ],
        [
          "intractable",
          "especially difficult to resolve or control",
          "One faction insisted on keeping every village inside its current district. The other would accept only a map that transferred at least one village. A series of mediators tried adjusting the terms, but neither side would consider a solution that compromised its central demand. The disagreement had become ___ after years of talks yielded no proposal that either side would even consider. After four unsuccessful meetings, the parties put the issue aside indefinitely.",
        ],
        [
          "incremental",
          "occurring through small additions or stages",
          "None of the first revisions produced a dramatic reduction in operating time. One eliminated an unnecessary step, another shortened an interval, and a later change reduced delays at startup. The designers attributed the final improvement to the combined effect of many modest adjustments. The improvements were ___: each new version saved only a few seconds, but the total gain over ten versions was substantial. The designers tracked each individual change in a public log.",
        ],
        [
          "disparate",
          "fundamentally different in kind",
          "To reconstruct the occupants' habits, the researchers needed records that captured different parts of the day. Receipts showed what the household bought, notes listed visitors, and floor plans indicated where people worked. Each source told a distinct kind of story, but together they formed a detailed account. The archive brings together seemingly ___ sources, from tax records to handwritten recipes, to reconstruct the daily life of one household. The sources were collected from several independently maintained archives.",
        ],
      ],
      [
        [
          "laconic",
          "using very few words",
          "Other witnesses supplied lengthy narratives of the rescue, complete with detailed estimates of time and distance. The captain rarely used more than one sentence when asked about the operation. Her replies frustrated an interviewer who hoped to build an entire program around her account. Where others gave long speeches, the captain was typically ___, replying to the question about a difficult crossing with only ‘We managed.’ This brevity is particularly apparent in the original, unedited recording.",
        ],
        [
          "didactic",
          "intended to teach a lesson",
          "Many public artworks leave visitors to decide what a scene means. This painting, by design, indicates what to look for first, where to proceed next, and how the process ends. The accompanying booklet even asks pupils to explain the stage represented by each labeled arrow. The mural is deliberately ___, using labels and arrows to guide viewers through each step of the water cycle. Teachers often ask students to compare the sequence with their textbook diagrams.",
        ],
        [
          "eclectic",
          "drawing from a variety of sources or styles",
          "In previous years, the festival's organizers booked variations on the same musical tradition. The new committee invited participants from institutions with very different approaches. Visitors now encounter performances shaped by sources and conventions that would seldom have shared a program before. The festival's ___ lineup combines chamber music, experimental dance, historical drama, and films made by local students. One writer noted that a single ticket could cover four genres in one afternoon.",
        ],
        [
          "esoteric",
          "understood mainly by a small group with specialized knowledge",
          "The catalog's earlier entries were written for a broad audience, so they explained how each object was used. Later annotations assumed detailed familiarity with a particular dating technique. Even trained researchers in related fields could understand the notes only after studying that method. The annotations grew so ___ that even historians outside the writer's subfield needed a glossary to read them. The editors provided no general introduction for readers new to the technique.",
        ],
        [
          "evocative",
          "likely to bring particular images or feelings to mind",
          "The installation removes familiar landmarks and uses an almost empty room. Its central sound imitates a signal that once marked the end of lessons in many schools. Several visitors said they began recalling particular winter afternoons from their childhoods within moments of hearing it. The ___ sound of the bell reminded listeners of empty school corridors at the end of a winter afternoon. Some recalled the light through classroom windows or the feel of their coats.",
        ],
        [
          "incongruous",
          "out of place among surrounding things",
          "The room was carefully decorated with wood, cloth, and metal selected to match a surviving inventory. The curator had even replaced an electrical switch with a historically appropriate fitting. A bright plastic chair brought in for the opening disrupted the otherwise consistent impression of the restored interior. The bright plastic chair looked ___ in the carefully restored eighteenth-century room. Its shape, material, and color all conflicted with the furnishings listed in the inventory.",
        ],
        [
          "idiosyncratic",
          "distinctive to a particular individual or group",
          "The research team used a shared convention for marking revisions. One writer, however, drew from a private system that he had developed for earlier notebooks. A colleague could interpret the ordinary editing marks at a glance but needed an explanation for his unusual symbols. Her ___ way of numbering pages, using circles on some and stars on others, appears in none of her colleagues' notebooks. Other members of the team did not start using those symbols.",
        ],
        [
          "dispassionate",
          "free of strong emotion or personal bias",
          "The dispute had divided the institution for years, and most of the published accounts had been written by people involved in it. The new reviewer quotes both records of events, identifies what each can establish, and leaves readers to judge which conclusions the documents support. The reviewer took a ___ approach to a bitter dispute, laying out each side's evidence without anger or sympathy. She applies the same standard to both parties' claims about motive.",
        ],
      ],
    ],
  },
] as const;

const words: Word[] = groups.flatMap(({ part, advanced, rows }) =>
  rows.flatMap((row, theme) =>
    row.map(([term, meaning, context]) => ({
      term,
      meaning,
      context,
      theme: theme as Word["theme"],
      part,
      advanced,
    })),
  ),
);

export const AUTHORED_WORDS = words.map((word, index) => {
  // Same part of speech and difficulty, different meaning families.
  const distractors = [1, 2, 3].map((offset) => {
    const pool = words.filter(
      (other) =>
        other.part === word.part &&
        other.advanced === word.advanced &&
        other.theme === (word.theme + offset) % 4 &&
        !word.context.toLowerCase().includes(other.term),
    );
    return pool[(index * (offset + 2) + offset) % pool.length]!;
  });
  const answer = (index * 3 + 1) % 4;
  return { ...word, answer, distractors };
});

export const VOCAB_QUESTIONS: ExamQuestion[] = AUTHORED_WORDS.map((word) => {
  const choices = word.distractors.map((other) => other.term);
  choices.splice(word.answer, 0, word.term);
  return {
    id: `rw-vocabulary-${word.term}`,
    skill: "Words in Context",
    section: "rw",
    input: "choice",
    difficulty: word.advanced ? "advanced" : "standard",
    passage: word.context,
    prompt: "Which choice completes the text with the most logical and precise word?",
    choices,
    answer: String(word.answer),
    explanation: `${word.term} means “${word.meaning}.” The completed sentence reads: ${word.context.replace("___", word.term)}`,
  };
});
