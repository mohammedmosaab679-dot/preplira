import type { Study } from "./dynamic-exam";

/**
 * Long passages for New Questions exams: five patterns of roughly 230–300 words, each with
 * full-sentence answer choices. Wrong choices are plausible readings that the text does not support.
 */
export type PassageDraft = {
  passage: string;
  prompt: string;
  answer: string;
  wrong: string[];
  explanation: string;
  skill: string;
};
type Pick = <T>(items: readonly T[]) => T;
export type PassageInputs = {
  s: Study;
  year: number;
  weeks: number;
  count: number;
  low: number;
  high: number;
  pick: Pick;
};

const SCHOLARS = [
  ["Nadia Ferreira", "Ferreira"],
  ["Tobias Engel", "Engel"],
  ["Leilani Kahale", "Kahale"],
  ["Samuel Adjei", "Adjei"],
  ["Mirela Popescu", "Popescu"],
  ["Hugo Laurent", "Laurent"],
  ["Rania Saleh", "Saleh"],
  ["Viktor Holm", "Holm"],
] as const;
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const extraClause = (s: Study) => s.extra.replace(/^it /, `the ${s.noun} also `);

/** Shared middle sentences that lengthen a passage without changing its first or last sentence. */
const context = (s: Study) =>
  `Interest in ${s.topic} has grown in recent years, partly because ${s.item} ${s.place} are easier to observe than they once were and partly because the cost of misreading them has risen.`;
const method = (s: Study) =>
  `To keep comparisons fair, the ${s.noun} recorded the date, time, and conditions of every visit, and two members checked each entry independently before it was added to the shared record.`;
const stakes = () =>
  `If the pattern holds, it could change how similar projects are planned elsewhere, since many still assume that a single well-chosen site can stand in for an entire region.`;

export function assumption(
  i: PassageInputs,
  kind: number,
  short: boolean,
  briefCount = 5,
): PassageDraft {
  const { s, year, weeks, count, low, high } = i;
  const [researcher, surname] = i.pick(SCHOLARS);
  const sentences = [
    `For years, accounts of ${s.topic} rested on scattered observations: a report here, an anecdote there, rarely enough to compare one season or one site with another.`,
    `Many observers assumed that conditions at ${s.a} and ${s.b} were essentially interchangeable, so that any difference between them would be too small to matter.`,
    `In ${year}, ${s.group} set out to test that assumption, and over ${weeks} weeks its members ${s.past} ${count} ${s.item} ${s.place}, recording each case with the same procedure at both locations.`,
    `The totals were not close: ${s.b} accounted for ${high} percent of the notable cases, while ${s.a} accounted for only ${low} percent.`,
    `More striking still, the work showed that ${s.finding}.`,
    context(s),
    method(s),
    `The pattern was not uniform, however; ${s.contrast}, a detail that ${researcher}, who led the analysis, regards as the most revealing part of the study.`,
    `${surname} cautions that a single study cannot show why conditions at the two sites differ, and that the team's records describe what happened rather than explain it.`,
    `Partly for that reason, ${s.next}, and ${extraClause(s)}.`,
  ];
  const passage = short ? sentences.slice(0, briefCount).join(" ") : sentences.join(" ");
  switch (kind % 8) {
    case 0:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: "Which choice best states the main idea of the text?",
        answer: `A carefully controlled study challenged the long-held assumption that ${s.a} and ${s.b} are interchangeable by finding a clear difference between them, although the researchers acknowledge that the cause of that difference has not yet been established.`,
        wrong: [
          `By documenting a difference between ${s.a} and ${s.b}, the research team identified a pattern that it now treats as typical of the region beyond those two locations.`,
          `The team found that the locations differed, and ${researcher} explains how the area's past records made it possible to separate the influence of each local condition.`,
          `The study's most important contribution is to confirm that earlier informal records had already established the size of the difference between the two places.`,
        ],
        explanation:
          "The text tests an assumption, finds a real difference, and notes that its cause is not yet known.",
      };
    case 1:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt:
          'Which choice best describes the function of the sentence beginning "The pattern was not uniform" in the text as a whole?',
        answer:
          "It introduces a complication to the study's main result, one that the researcher who led the analysis treats not as a weakness but as an especially informative part of the findings.",
        wrong: [
          "It restates the assumption that the study was designed to test, reminding the reader why many observers once believed the two sites were interchangeable.",
          "It describes the step-by-step procedure the team followed to record each case, explaining how the members checked one another's entries.",
          "It rejects the study's main result as unreliable and announces that the team will repeat the work using a completely different method.",
        ],
        explanation: `The sentence adds a qualification and notes that ${researcher} values it highly.`,
      };
    case 2:
      return {
        passage,
        skill: "Inferences",
        prompt: `Based on the text, ${surname} would most likely agree with which statement?`,
        answer:
          "The study establishes that the two sites differ in a meaningful way, but additional research will be needed before anyone can explain why that difference exists.",
        wrong: [
          `The difference between ${s.a} and ${s.b} is so small that it is unlikely to matter to anyone planning similar projects in other regions.`,
          "The study has already identified the single condition responsible for the difference, so further work on the question would add little of value.",
          `Work on ${s.topic} should be paused until the scattered anecdotes collected in earlier decades have been verified one by one.`,
        ],
        explanation: `${surname} accepts the difference but says the records do not explain it.`,
      };
    case 3:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: `According to the text, what assumption did ${s.group} set out to test?`,
        answer: `That conditions at ${s.a} and ${s.b} were essentially interchangeable, so that any difference in what was observed at the two locations would be too small to matter`,
        wrong: [
          `That ${s.next.replace(/^the \w+ /, "the group ")} would be necessary once the study's results were known`,
          `That ${weeks} weeks would provide enough time to record every case at both locations without any help from outside volunteers`,
          "That scattered observations collected over many years were more accurate than records produced with a single, consistent procedure",
        ],
        explanation:
          "The second and third sentences state the assumption and the decision to test it.",
      };
    case 4:
      return {
        passage,
        skill: "Command of Evidence",
        prompt:
          "Which choice best uses data from the text to challenge the assumption described in the text?",
        answer: `Over the same ${weeks}-week period and using the same procedure, ${s.b} accounted for ${high} percent of the notable cases, while ${s.a} accounted for only ${low} percent.`,
        wrong: [
          `The study ran for ${weeks} weeks beginning in ${year}, which gave ${s.group} more time than earlier observers had to collect information about ${s.topic}.`,
          `${cap(s.group)} ${s.past} ${count} ${s.item} in total, a larger number than had been examined in any single earlier report.`,
          `${cap(s.a)} accounted for ${low} percent of the notable cases, a figure that the team double-checked before adding it to the shared record.`,
        ],
        explanation: "Only this choice compares the two sites directly and shows a large gap.",
      };
    case 5:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: "Which choice best describes the overall structure of the text?",
        answer:
          "It describes a widely held assumption, reports a study designed to test it, presents results that challenge it, and then notes both a complication and the practical response that followed.",
        wrong: [
          "It describes a study in detail, criticizes the methods used by its researchers, and then proposes a replacement study that would avoid those flaws.",
          "It compares two competing theories about the same evidence, weighs the strengths of each, and ultimately declares one of them correct.",
          "It lists the history of research on a topic in chronological order, summarizing each contribution without evaluating its significance.",
        ],
        explanation:
          "The passage moves from assumption to study to results to complication to response.",
      };
    case 6:
      return {
        passage: `${sentences.slice(0, 5).join(" ")} ${sentences[7]} Taken together, these results suggest that ___`,
        skill: "Inferences",
        prompt: "Which choice most logically completes the text?",
        answer:
          "the difference between the two sites is real and substantial, even though the conditions responsible for it have not yet been identified.",
        wrong: [
          `${s.a} and ${s.b} are in fact interchangeable, just as observers had long believed before the ${s.noun} began its work.`,
          "every site that is studied in the future will show exactly the same percentages that the team recorded during this project.",
          `the ${s.noun} must have recorded its cases using a different procedure at each of the two locations it visited.`,
        ],
        explanation:
          "The large gap supports a real difference, while the complication leaves its cause open.",
      };
    default:
      return {
        passage,
        skill: "Words in Context",
        prompt: 'As used in the text, what does the phrase "rested on" most nearly mean?',
        answer:
          "depended on, in the sense that earlier accounts were built from scattered observations",
        wrong: [
          "paused at, in the sense that earlier observers stopped their work at certain sites",
          "slept beside, in the sense that observers camped near the locations they studied",
          "leaned against, in the sense that earlier reports were physically stored together",
        ],
        explanation: "Earlier accounts depended on scattered observations.",
      };
  }
}

function debate(i: PassageInputs, kind: number): PassageDraft {
  const { s, year, weeks, count, low, high } = i;
  const [first, firstName] = i.pick(SCHOLARS.slice(0, 4));
  const [second, secondName] = i.pick(SCHOLARS.slice(4));
  const passage = [
    `What explains the finding that ${s.finding}? After ${s.group} ${s.past} ${count} ${s.item} ${s.place} in ${year}, two researchers offered competing answers.`,
    context(s),
    `${first} argues that the explanation lies in long-standing conditions at ${s.b}, where the effect was strongest: ${s.b} accounted for ${high} percent of the notable cases, compared with ${low} percent at ${s.a}.`,
    `In ${firstName}'s view, the contrast with earlier records, in which ${s.contrast}, reflects a gradual change that built up over many years rather than a sudden one.`,
    method(s),
    `${second} is not persuaded. ${secondName} points out that the ${weeks}-week study covered only a single season and that, although ${extraClause(s)}, those records show no matching trend.`,
    `For ${secondName}, the difference between the sites may well be real, but its cause cannot be identified until the work is repeated over several years and in more than one kind of season.`,
    stakes(),
    `Both researchers agree on one point: ${s.next}, a step neither of them considers premature.`,
  ].join(" ");
  switch (kind % 6) {
    case 0:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: "Which choice best describes the main purpose of the text?",
        answer:
          "To present two researchers' competing explanations for the same finding, showing where they disagree about its cause and where they nonetheless agree about what should be done next",
        wrong: [
          "To weigh two accounts of the same finding and explain why the researchers eventually favor one account as the basis for planning future work",
          `To show how differing methods at ${s.a} and ${s.b} produced different findings and prompted both researchers to propose a common measurement procedure`,
          "To trace how one researcher accepted the other's interpretation while continuing to disagree about which practical response would be best",
        ],
        explanation:
          "The text sets out one explanation, then a competing view, and notes where they agree.",
      };
    case 1:
      return {
        passage,
        skill: "Cross-Text Connections",
        prompt: `Based on the text, how would ${secondName} most likely respond to ${firstName}'s explanation?`,
        answer: `By acknowledging that the difference between the sites may be real while arguing that a single season of data cannot establish that long-standing conditions at ${s.b} caused it`,
        wrong: [
          `By agreeing completely that conditions at ${s.b} caused the effect and urging the team to publish that conclusion immediately`,
          "By claiming that the difference between the two sites was imagined by the researchers and does not appear in the records at all",
          `By suggesting that the team should have studied ${s.a} more closely instead of ${s.b}, since ${s.a} showed the stronger effect`,
        ],
        explanation: `${secondName} accepts the difference but says its cause cannot yet be identified.`,
      };
    case 2:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt:
          "Which choice best describes the function of the final sentence in the text as a whole?",
        answer:
          "It identifies common ground between two researchers who otherwise disagree, showing that their dispute about causes does not prevent agreement on a practical step.",
        wrong: [
          "It resolves the disagreement in favor of the first researcher by revealing new evidence that the second researcher had overlooked.",
          "It introduces a third explanation for the finding that neither of the two researchers had considered in their earlier arguments.",
          "It questions whether the study should have been carried out at all, given how much the two researchers disagree about its meaning.",
        ],
        explanation: "The sentence names a point both researchers accept.",
      };
    case 3:
      return {
        passage,
        skill: "Command of Evidence",
        prompt: `Which choice best uses data from the text to support ${firstName}'s view that conditions at ${s.b} matter?`,
        answer: `During the same study, ${s.b} accounted for ${high} percent of the notable cases, while ${s.a} accounted for only ${low} percent, so the effect was concentrated where ${firstName} locates its cause.`,
        wrong: [
          `The study lasted ${weeks} weeks, which is long enough to show that the effect appeared in more than one season at both sites.`,
          `${cap(s.group)} ${s.past} ${count} ${s.item}, a sample large enough to rule out every alternative explanation for the finding.`,
          `The study took place in ${year}, the same year in which earlier records first noted that ${s.contrast}.`,
        ],
        explanation: "Only this choice shows the effect concentrated at that site.",
      };
    case 4:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: `According to the text, what is one reason ${secondName} doubts ${firstName}'s explanation?`,
        answer: `The study covered only a single season, and related records the ${s.noun} kept during that time show no matching trend.`,
        wrong: [
          `The study ignored ${s.b} entirely, so ${firstName} had no direct evidence about conditions there.`,
          "The researchers used noticeably different procedures at each site, which makes the totals impossible to compare.",
          `${firstName} relied only on informal records collected decades earlier rather than on the team's new data.`,
        ],
        explanation: `${secondName} notes the single season and the absence of a matching trend.`,
      };
    default:
      return {
        passage,
        skill: "Words in Context",
        prompt: 'As used in the text, what does the word "persuaded" most nearly mean?',
        answer: "convinced, in the sense of accepting an argument as correct",
        wrong: [
          "pressured, in the sense of being forced to act against one's will",
          "urged, in the sense of being encouraged to take some action",
          "flattered, in the sense of being praised in order to win favor",
        ],
        explanation: `${secondName} does not accept the first explanation.`,
      };
  }
}

function archive(i: PassageInputs, kind: number): PassageDraft {
  const { s, year, count, low, high } = i;
  const [archivist, surname] = i.pick(SCHOLARS);
  const passage = [
    `In ${year}, archivist ${archivist} opened a box of ${count} uncatalogued papers donated by a retired member of ${s.group}.`,
    `Most were routine (receipts, schedules, letters about equipment), but one notebook recorded, page after page, observations of ${s.item} ${s.place} made decades earlier.`,
    `Those entries were surprising. They suggested that even then, ${s.finding}, a pattern that later researchers had treated as recent.`,
    context(s),
    `${surname} compared the notebook with modern records and found that ${s.b} had accounted for ${high} percent of the notable cases and ${s.a} for ${low} percent, a gap close to the one measured today.`,
    `${surname} is careful not to overstate the discovery: the notebook's author followed no consistent method, several pages are missing, and some entries may have been written long after the events they describe.`,
    stakes(),
    `Even so, the find has changed how ${s.group} describes its work, and ${s.next}.`,
  ].join(" ");
  switch (kind % 6) {
    case 0:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: "Which choice best states the main idea of the text?",
        answer:
          "An archival discovery suggests that a pattern researchers had treated as recent may in fact be long-standing, although the notebook's weaknesses mean the evidence must be used with care.",
        wrong: [
          `By comparing the notebook with modern records, ${surname} establishes how long the pattern has persisted and shows that it appeared consistently throughout that period.`,
          "The gaps in the historical record suggest that the pattern was confined to unusually well-documented years, even though it is also visible in recent measurements.",
          `The notebook gives ${s.group} a starting point for new research, chiefly by clarifying which procedure the original observer used at both locations.`,
        ],
        explanation: "The notebook points to an older pattern, and the archivist notes its limits.",
      };
    case 1:
      return {
        passage,
        skill: "Inferences",
        prompt: `Based on the text, ${surname} would most likely agree with which statement?`,
        answer:
          "The notebook offers valuable evidence that the pattern is older than once believed, but its gaps and inconsistent method mean its conclusions should be treated cautiously.",
        wrong: [
          "The notebook should be ignored entirely, because a document with missing pages cannot tell historians anything useful.",
          "The notebook establishes the exact year in which the pattern began and settles the question of its origin for good.",
          "The notebook's informal entries are more accurate than modern records, which were collected using a single procedure.",
        ],
        explanation: `${surname} values the find but warns about its weaknesses.`,
      };
    case 2:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: `Which choice best describes the function of the sentence beginning "${surname} is careful" in the text as a whole?`,
        answer:
          "It qualifies the significance of the discovery by explaining several reasons the notebook cannot be treated as fully reliable evidence.",
        wrong: [
          "It describes how the box of papers came to be donated to the archive and why it remained uncatalogued for so long.",
          "It states the main finding recorded in the notebook and explains how that finding differs from modern measurements.",
          "It argues that the notebook's author was a more careful observer than the researchers who came later.",
        ],
        explanation: "The sentence limits how much weight the discovery can bear.",
      };
    case 3:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: "According to the text, what did the notebook suggest?",
        answer:
          "That the pattern later researchers treated as recent had already appeared decades earlier, at a time when few people were recording it",
        wrong: [
          `That ${s.a} once accounted for a far larger share of the notable cases than ${s.b} does today`,
          "That the donated receipts and schedules had been dated incorrectly by the person who collected them",
          `That ${s.group} had followed the same careful recording method for every decade of its existence`,
        ],
        explanation: "The entries showed the pattern decades earlier.",
      };
    case 4:
      return {
        passage,
        skill: "Words in Context",
        prompt: 'As used in the text, what does the word "routine" most nearly mean?',
        answer: "ordinary, in the sense of everyday records with no special importance",
        wrong: [
          "rehearsed, in the sense of practiced in advance for a performance",
          "scheduled, in the sense of planned to happen at a fixed time",
          "repetitive, in the sense of copied many times from one original",
        ],
        explanation: "Most of the papers were ordinary records.",
      };
    default:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: "Which choice best describes the overall structure of the text?",
        answer:
          "It recounts a discovery, explains why that discovery matters, acknowledges the limits of the evidence, and notes how the discovery has nonetheless changed later work.",
        wrong: [
          "It states a theory about a pattern, tests that theory with new measurements, and ultimately rejects it.",
          "It compares the holdings of two archives, ranks them by usefulness, and recommends one to future researchers.",
          "It describes a recurring problem, proposes several possible solutions, and selects the least expensive one.",
        ],
        explanation: "The passage moves from discovery to significance to limits to consequence.",
      };
  }
}

function tradeoff(i: PassageInputs, kind: number): PassageDraft {
  const { s, year, count, low, high } = i;
  const [designer, surname] = i.pick(SCHOLARS);
  const passage = [
    `Every year, ${s.group} faces the same difficulty: ${count} ${s.item} ${s.place} need to be checked, but its members can reach only some of them.`,
    context(s),
    `In ${year}, the ${s.noun} tried a new approach, sampling ${s.b} intensively while visiting ${s.a} only occasionally.`,
    `The approach paid off in one respect: it revealed that ${s.finding}, something the older, evenly spread schedule had missed.`,
    `It also had a cost. Because ${s.a} was visited less often, its share of the notable cases (${low} percent, compared with ${high} percent at ${s.b}) may be an underestimate.`,
    method(s),
    `${designer}, who designed the schedule, acknowledges the tradeoff but argues that concentrating effort is the only way a small staff can detect patterns at all.`,
    `${cap(s.next)}, and the ${s.noun} now plans to rotate its focus between the two sites in future years.`,
  ].join(" ");
  switch (kind % 6) {
    case 0:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: "Which choice best states the main idea of the text?",
        answer:
          "A new sampling approach allowed a small team to detect an important pattern, but by concentrating on one site it may have distorted the comparison between the two locations.",
        wrong: [
          `The team found that concentrating on one site gave a more reliable comparison, since making more visits there outweighed any data lost at the other site.`,
          "The team plans to rotate its attention because the new schedule confirmed a finding already visible in the older, evenly spaced records.",
          `The new schedule clarified the pattern at ${s.b}, and the team's repeated visits there gave it enough information to estimate the true gap between the two sites.`,
        ],
        explanation: "The text weighs the approach's benefit against its cost.",
      };
    case 1:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt:
          'Which choice best describes the function of the sentence beginning "It also had a cost"?',
        answer:
          "It identifies a drawback of the sampling approach whose benefit was described in the sentence before it, explaining why one figure may be too low.",
        wrong: [
          "It explains why the older, evenly spread schedule was originally adopted by the team many years earlier.",
          "It summarizes the main finding of the study and explains why that finding surprised the team's members.",
          "It introduces the researcher who designed the schedule and describes that researcher's previous projects.",
        ],
        explanation: "The sentence turns from the benefit to a cost.",
      };
    case 2:
      return {
        passage,
        skill: "Inferences",
        prompt: `Based on the text, why might the figure for ${s.a} be misleading?`,
        answer: `Because ${s.a} was visited much less often than ${s.b}, some notable cases there may simply have gone unrecorded.`,
        wrong: [
          `Because ${s.a} was never visited during the study, so its figure had to be estimated from older records.`,
          "Because the team accidentally counted many of the notable cases twice when it combined its records.",
          `Because ${s.b} was sampled only once, so its figure cannot be compared fairly with any other site.`,
        ],
        explanation: "Fewer visits could mean missed cases.",
      };
    case 3:
      return {
        passage,
        skill: "Inferences",
        prompt: `Based on the text, ${surname} would most likely agree with which statement?`,
        answer:
          "Accepting some loss of accuracy at one site is a reasonable price for being able to detect patterns that an evenly spread schedule would miss.",
        wrong: [
          "Every site should always be sampled with exactly the same frequency, even if doing so prevents any patterns from being detected.",
          "The new sampling approach has no meaningful drawbacks, so there is no reason to rotate the team's focus in future years.",
          "Small teams should not attempt fieldwork at all unless they have enough members to visit every site equally.",
        ],
        explanation: `${surname} accepts the tradeoff for the sake of detection.`,
      };
    case 4:
      return {
        passage,
        skill: "Words in Context",
        prompt: 'As used in the text, what does the phrase "paid off" most nearly mean?',
        answer: "proved worthwhile, in the sense of producing a useful result",
        wrong: [
          "settled a debt, in the sense of repaying money that was owed",
          "bribed someone, in the sense of offering money for a favor",
          "ended employment, in the sense of dismissing a worker with final wages",
        ],
        explanation: "The approach succeeded in revealing a pattern.",
      };
    default:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: "Which choice best describes the overall structure of the text?",
        answer:
          "It describes a recurring problem, explains a response to it, weighs that response's benefit against its cost, and closes with a plan to reduce the cost.",
        wrong: [
          "It narrates a personal story about one researcher and draws a general moral from that experience.",
          "It compares three competing theories, tests each against the evidence, and rejects two of them.",
          "It lists numerical results from several years of work without interpreting what those results mean.",
        ],
        explanation: "The text moves from problem to approach to tradeoff to plan.",
      };
  }
}

const SETTINGS = [
  ["lighthouse museum", "brass telescope", "its eyepiece worn smooth by decades of hands"],
  ["seed library", "oldest jar of beans", "its paper label faded to the color of tea"],
  ["town archive", "hand-cranked copier", "its handle polished pale where palms had gripped it"],
  ["ferry office", "wooden tide board", "its painted numbers cracked by salt and sun"],
  ["observatory", "star atlas", "its corners softened by a century of turning"],
  ["railway museum", "station clock", "its glass face clouded but its hands still true"],
  ["botany lab", "pressed-flower cabinet", "its drawers labeled in three different handwritings"],
  ["printing shop", "box of metal type", "its letters dark with old ink"],
] as const;
const NAMES = [
  "Odile",
  "Bram",
  "Ines",
  "Kwame",
  "Sorrel",
  "Matthias",
  "Yara",
  "Teodor",
  "Pilar",
  "Esko",
] as const;

function story(i: PassageInputs, kind: number): PassageDraft {
  const [place, object, detail] = i.pick(SETTINGS);
  const name = i.pick(NAMES);
  const years = 12 + (i.count % 30);
  const passage = [
    `For ${years} years, ${name} had opened the ${place} at dawn, and for ${years} years the first thing ${name} touched was the ${object}, ${detail}.`,
    `Visitors rarely noticed it. It sat in a corner beside newer displays that blinked, spoke, and played recorded music whenever someone walked past.`,
    `Children pressed the buttons on those displays and moved on; adults photographed them and moved on; almost no one stopped long enough to read the small card beside the ${object}.`,
    `${name} did not mind. There was a kind of privacy in being overlooked, and the quiet corner had become, without anyone deciding it, the part of the building that felt most like ${name}'s own.`,
    `So when the director announced in ${i.year} that the ${object} would be sent to storage to make room for an interactive screen, ${name} said only, "That seems sensible."`,
    `The director, relieved, thanked ${name} for being so reasonable and hurried off to tell the others that the change would be easier than expected.`,
    `That evening, long after the last visitor had gone, ${name} stayed behind, polished the ${object} until it caught the light, and wrote a careful label explaining where it had come from and who had used it first.`,
    `The next morning the label was propped against the ${object}, in plain view of the director's office door.`,
  ].join(" ");
  switch (kind % 6) {
    case 0:
      return {
        passage,
        skill: "Central Ideas and Details",
        prompt: "Which choice best states the main idea of the text?",
        answer: `A long-serving worker who outwardly accepts a decision to remove a cherished object quietly takes steps that may persuade others to keep it.`,
        wrong: [
          `An employee who values the ${object} accepts that it will be moved and writes a label to preserve its story for staff once it is out of public view.`,
          `A worker agrees to a change at the ${place} and later prepares a new label to help the director complete the removal more smoothly.`,
          `An employee rediscovers a neglected object and decides to draw visitors to the corner before making a recommendation about the new display.`,
        ],
        explanation: `${name} agrees aloud but acts to keep the ${object}.`,
      };
    case 1:
      return {
        passage,
        skill: "Inferences",
        prompt: `Based on the text, ${name}'s reply "That seems sensible" most likely`,
        answer: `conceals ${name}'s reluctance to see the ${object} removed, a reluctance that becomes clear through what ${name} does that evening.`,
        wrong: [
          `signals that ${name} is willing to let the ${object} go provided its history is documented before the move.`,
          `shows that ${name} shares the director's view of how to use the space, even though the decision brings back personal memories.`,
          `invites the director to reconsider right away by drawing attention to an objection that ${name} had already raised.`,
        ],
        explanation: `${name}'s later actions show that the calm reply hid real attachment.`,
      };
    case 2:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: "Which choice best describes the function of the final sentence in the text?",
        answer: `It suggests that ${name} hopes to change the director's mind by drawing attention to the ${object}'s history rather than by arguing openly.`,
        wrong: [
          `It shows that ${name} has fully accepted the director's decision and wants to help prepare the ${object} for storage.`,
          `It explains why visitors rarely noticed the ${object} during the years it stood in the corner.`,
          `It describes the interactive screen that will replace the ${object} and the visitors it is expected to attract.`,
        ],
        explanation: "The label is placed where the director will see it.",
      };
    case 3:
      return {
        passage,
        skill: "Words in Context",
        prompt: 'As used in the text, what does the word "reasonable" most nearly mean?',
        answer: "agreeable, in the sense of accepting a decision without objection",
        wrong: [
          "inexpensive, in the sense of costing a fair amount of money",
          "logical, in the sense of reasoning carefully from evidence",
          "moderate, in the sense of being neither too large nor too small",
        ],
        explanation: `The director thinks ${name} accepted the plan without objection.`,
      };
    case 4:
      return {
        passage,
        skill: "Inferences",
        prompt: "Based on the text, the director most likely",
        answer: `misunderstands ${name}'s true feelings about the ${object}, mistaking a polite reply for genuine agreement.`,
        wrong: [
          `asked ${name} to write the label so that visitors would learn about the ${object} before it was removed.`,
          `secretly plans to keep the ${object} on display even after the interactive screen arrives.`,
          `has worked at the ${place} even longer than ${name} and knows the ${object}'s full history.`,
        ],
        explanation: `The director is relieved by a reply that hides ${name}'s attachment.`,
      };
    default:
      return {
        passage,
        skill: "Text Structure and Purpose",
        prompt: "Which choice best describes the overall structure of the text?",
        answer:
          "It establishes a long-standing routine, introduces a decision that threatens it, and then shows a character's quiet but deliberate response.",
        wrong: [
          "It presents an argument about museums, considers an objection to it, and then refutes that objection.",
          "It compares two characters' childhoods to explain why they disagree about a decision.",
          "It describes a building and its objects in detail without presenting any events.",
        ],
        explanation: "The story moves from routine to decision to response.",
      };
  }
}

export const PASSAGE_FRAMES = [debate, archive, tradeoff, story];
