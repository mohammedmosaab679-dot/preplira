import type { ExamQuestion } from "./exam-bank";

/**
 * Practice-only wording fixes. The shared subject–verb agreement questions end every sentence with a
 * fixed phrase ("reveals during the exhibition"), which leaves some keyed sentences incomplete. Exam
 * versions must regenerate exactly as students saw them, so those rows stay as they are and daily
 * training and the practice bank use a complete ending for each verb instead.
 */
const AGREEMENT_ENDINGS = [
  "on display in the museum",
  "published its findings in the latest report",
  "displayed in the museum",
  "a practical approach to the problem",
  "at the annual conference",
  "listed in the latest report",
  "where the caravans once stopped",
  "years of clinical testing",
  "to the museum’s permanent collection",
  "unchanged from year to year",
  "three species found only on the island",
  "widely from region to region",
  "across the valley at dusk",
  "how trading towns shifted over time",
  "from the eighteenth century",
  "in the latest report",
];

/** The noun that controls the verb, the nearby noun that does not, and the rule, one per row. */
const AGREEMENT_NOTES: [string, string, string][] = [
  ["collection", "manuscripts", "A collection is one group, so it takes a singular verb."],
  ["committee", "researchers", "A committee acting as one body takes a singular verb."],
  [
    "painting",
    "sketches",
    "With “neither … nor”, the verb agrees with the subject nearest to it, and that is “painting”.",
  ],
  ["Each", "solutions", "“Each” means one at a time, so it takes a singular verb."],
  ["series", "lectures", "A series is one set, so it takes a singular verb."],
  [
    "number",
    "internships",
    "“The number of” points to a single count, so it takes a singular verb.",
  ],
  ["map", "routes", "One map is the thing being described, so the verb is singular."],
  ["One", "treatments", "“One of the …” is about a single item, so the verb is singular."],
  ["book and article", "archive", "“Every” makes each item singular, so the verb is singular."],
  ["purpose", "discussions", "A single purpose takes a singular verb."],
  ["list", "species", "One list is the subject, so the verb is singular."],
  ["pattern", "rainfall", "One pattern is the subject, so the verb is singular."],
  ["sound", "whistles", "One sound is the subject, so the verb is singular."],
  ["analysis", "maps", "One analysis is the subject, so the verb is singular."],
  ["collection", "bowls", "One collection is the subject, so the verb is singular."],
  ["result", "tests", "One result is the subject, so the verb is singular."],
];

function agreementExplanation(question: ExamQuestion, index: number, ending: string) {
  const note = AGREEMENT_NOTES[index];
  if (!note) return question.explanation;
  const [head, nearby, rule] = note;
  const [wrong, correct] = [question.choices[0], question.choices[1]];
  return (
    `The word that controls the verb is “${head}”, not “${nearby}”, which only belongs to the phrase that describes it. ${rule} ` +
    `So “${correct}” is correct and “${wrong}” would need a plural subject. ` +
    `The versions with a comma are wrong because the comma comes right after the verb and cuts it off from “${ending}”, the words that complete it.`
  );
}

/**
 * Short literary inference questions came with one generic explanation ("The details of the text
 * support this reading."). Each scene now names its evidence. Keyed by the end of the correct
 * answer; "{n}" is the character's name.
 */
const GENERIC_INFERENCE = "The details of the text support this reading.";
const SCENE_EVIDENCE: [string, string][] = [
  [
    "is struggling to accept what the letter says.",
    "{n} unfolds the letter “for the third time, as though its words might have rearranged themselves overnight.” Rereading it in hope that it changed shows {n} cannot yet accept it. Nothing suggests happy news, and the letter has plainly been read already.",
  ],
  [
    "regards the duty as lasting regardless of conditions.",
    "The storm is over and the lantern is “no longer needed,” yet {n} polishes the lens anyway, “for a promise to the sea did not end with fair weather.” The duty continues whatever the weather. The text never says the storm will return or that {n} resents the work.",
  ],
  [
    "is careful about small costs yet generous to others.",
    "{n} “would haggle over a single pear” (careful about small costs), “then leave a coin on the counter for the child” (generous). Both halves of the answer come from that one sentence; “refuses to spend money on anything” ignores the coin.",
  ],
  [
    "became absorbed in the garden rather than finishing the work.",
    "{n} planned to clear the garden “in a single afternoon,” but “the hours went to a patch of wild mint” and the shovel lay “forgotten in the grass.” The plan gave way to absorption, so the work was not finished, let alone early.",
  ],
  [
    "hesitates to show feeling openly.",
    "{n} “lifted one hand, then lowered it before anyone on the departing train could notice.” Starting a wave and stopping it so no one sees shows hesitation about showing feeling. {n} stays on the platform, so {n} is not boarding the train.",
  ],
  [
    "holds the work to an exacting personal standard.",
    "{n} frowns at “a flaw no customer would ever find” and keeps working by lamplight. The standard is {n}’s own, not a customer’s, and {n} is improving the chair, not discarding it.",
  ],
  [
    "feels unsure about remaining in the classroom.",
    "{n} chooses a desk “close enough to the door to leave unnoticed.” Planning a quiet exit shows doubt about staying. The teacher is “new,” so {n} has not attended this class for years.",
  ],
  [
    "feels lasting affection for this stretch of river.",
    "{n} has rowed this bend “for forty years” and still slows at the willows “the way one slows when passing an old friend’s house.” The comparison to an old friend shows affection, not fear, and forty years rules out a first trip.",
  ],
  [
    "meets the disappointing result with good humor.",
    "The bread is “as dense as a doorstop,” a disappointing result, “yet {n} cut the first slice with great ceremony.” Treating a failed loaf with mock ceremony is good humor, not anger, and {n} lacked patience, so the recipe was not followed with care.",
  ],
  [
    "knows the route from long familiarity.",
    "The snow has erased the path, yet {n} walks it “each step placed from memory rather than sight.” Walking a hidden path from memory means {n} knows it well; {n} is not lost and is not seeing the barn for the first time.",
  ],
  [
    "is reluctant to let the performance end.",
    "“Long after the audience had gone,” {n} speaks the last line “once more, softly, to the rows of folded seats.” Repeating the ending to an empty theater shows reluctance to let it end. The audience has left, not arrived, and {n} clearly remembers the line.",
  ],
  [
    "imagines journeys beyond the attic.",
    "{n} names “harbors never visited,” and the attic “seemed to tilt like the deck of a ship.” The journeys happen in imagination: {n} has not sailed to those harbors, and the tilting is a feeling, not a collapse.",
  ],
  [
    "remains attached to the home despite an earlier vow.",
    "The speaker “swore I’d leave this house by June” but is “counting cups again, and setting two.” Still setting the table in the same house shows the speaker has stayed attached in spite of the vow.",
  ],
  [
    "treats what the tide leaves behind as a kind of record.",
    "The speaker calls the debris a “ledger” and says “I read the debts the ocean could not pay.” A ledger is a written record, so the speaker reads the shells, rope and bottle as a record.",
  ],
  [
    "sees the first bud as ending a long stillness.",
    "“All winter the orchard kept its counsel” (stayed silent and still), and “Now one bud breaks the long agreement.” The bud breaks that long quiet, so it marks the end of the stillness.",
  ],
  [
    "feels unsure about stepping into a father's place.",
    "The speaker wears the father’s coat “to the gate and no farther, / as if the road might ask me who I am.” Stopping at the gate and fearing the question “who I am” shows doubt about taking the father’s place.",
  ],
  [
    "withheld the news out of a wish to spare Hale.",
    "Asked why she did not mention the dry well, Orsa answers, “And spoil the one hopeful morning you’ve had all year?” She kept quiet to protect Hale’s hopeful morning, so she knew the news and does not blame him.",
  ],
  [
    "values a last moment before being seen by the public.",
    "With the curtain five minutes away, Corin says, “Then I have five minutes in which I am still nobody.” Corin treats those minutes before being seen as worth having, not as a wait to cut short.",
  ],
];

function sceneExplanation(question: ExamQuestion): ExamQuestion {
  if (question.explanation !== GENERIC_INFERENCE) return question;
  const correct = question.choices[Number(question.answer)] ?? "";
  const match = SCENE_EVIDENCE.find(([end]) => correct.endsWith(end));
  if (!match) return question;
  const name = correct.slice(0, correct.length - match[0].length).trim() || "The speaker";
  return { ...question, explanation: match[1].split("{n}").join(name) };
}

const fixed = new WeakMap<ExamQuestion, ExamQuestion>();

/** The same input always gives the same object, so ids resolve to the question the bank holds. */
export function practiceWording(question: ExamQuestion): ExamQuestion {
  const known = fixed.get(question);
  if (known) return known;
  const result = reword(question);
  fixed.set(question, result);
  fixed.set(result, result);
  return result;
}

/** Practice-only alternatives: each distractor retains a detail but misreads its role or scope. */
export const DISTRACTOR_FIXES: Record<string, { choices: Partial<Record<0 | 1 | 2 | 3, string>> }> =
  {
    // "and Oaxaca, Mexico, with its slow-roasted moles." was a defensible second answer.
    "rw-q-f195dfce": {
      choices: {
        0: "and Oaxaca, Mexico, are the slow-roasted moles.",
        2: "and the slow-roasted moles, of Oaxaca, Mexico.",
        3: "and the slow-roasted moles of Oaxaca; Mexico.",
      },
    },
    // The register distracts him from money; it supplies neither financial advice nor a family duty.
    "reviewed-rw-baronetage": {
      choices: {
        0: "He studies the fortunes of other titled families to judge whether his household's financial troubles are unusual among his peers.",
        2: "He turns to the older entries chiefly to measure how his family's history compares with the achievements of earlier titled families.",
        3: "He returns to his family's entry because recording his daughters' histories offers a welcome sense of fulfilling his responsibilities toward them.",
      },
    },
    // Mistake simultaneous use for an unfinished replacement, or audience differences for policy changes.
    "reviewed-rw-focus-school-maps": {
      choices: {
        0: "The clerks' continued use of the divided map suggests that the printed map announced a new policy that had not yet taken effect.",
        1: "The note about explaining unusual assignments suggests that parents could choose between the two attendance zones shown on the internal map.",
        3: "The historian's comparison indicates that the printed map corrected the divided map's assignments, although clerks continued consulting the older document for background.",
      },
    },
    // Confuse the controlled conditions or measured outcomes with the method being contrasted.
    "rw-study-notes-3-2": {
      choices: {
        0: "Tray B's white light was tested with more seeds than Tray A's blue light.",
        1: "Tray B and Tray A followed the same watering schedule and used the same soil.",
        2: "Tray B germinated thirty-three seeds, compared with twenty-nine seeds germinated in Tray A.",
      },
    },
    "rw-study-notes-22-2": {
      choices: {
        0: "Map B marked busy stations with bars after readers had already seen Map A's circles.",
        1: "Map B and Map A displayed the same commuter-count data from the same week.",
        3: "Map B led twenty-nine readers to the busiest station, compared with thirty-six for Map A.",
      },
    },
    // Replace an absolute claim and a reversed ranking with subtler causal and sampling overreach.
    "rw-study-notes-12-4": {
      choices: {
        0: "With the sensors at the same height, the tiled roof caused the North station's wind reading of 8 to exceed the South station's reading of 5.",
        1: "The North station's reading of 8 and the South station's reading of 5 indicate that afternoon winds are generally stronger above tiled roofs than above metal roofs.",
        3: "The North station recorded wind above a tiled roof and the South station above a metal roof, with sensors at the same height during the same afternoon.",
      },
    },
    "rw-study-notes-31-4": {
      choices: {
        0: "Because both signs showed the same routes, pairing colors with shapes caused Sign A's total of 49 correct identifications to exceed Sign B's total of 42.",
        2: "Sign A's total of 49 correct identifications, compared with Sign B's 42, indicates that riders generally recognize shapes more readily than written route names.",
        3: "Sign A paired colors with shapes and Sign B with route names; both showed three routes, and riders answered before they saw the other sign.",
      },
    },
    // Both texts allow cheaper shipping; they differ over what the entry count can establish.
    "extended-rw-long-paired-market-ledgers": {
      choices: {
        0: "The first author treats cheaper shipping as the result of more dealers entering the market, while the second sees it as the cause of their arrival.",
        2: "The first author sees the road as sufficient to explain the extra entries, while the second treats the revised columns as proof that trade remained unchanged.",
        3: "The first author regards dealer counts as a measure of trade volume, while the second considers traders' origins sufficient to measure how much they shipped.",
      },
    },
    // Related conceptual operations, but none expresses complementary alternation.
    "rw-vocabulary-interweave": { choices: { 0: "conflate", 1: "equate", 3: "subordinate" } },
    "fresh-rw-rev-m2-0-f5001-1": {
      choices: { 0: "provisional", 1: "controversial", 2: "unprecedented" },
    },
    "dyn-rw-0-f466-m2-3-r12": {
      choices: { 0: "preliminary", 1: "derivative", 3: "comprehensive" },
    },
    // Recognizing overlap does not confirm Wickham or make Elizabeth's denial an established finding.
    "dyn-rw-1-f450-m2-4-r12-literary-reviewed": {
      choices: {
        0: "Darcy's account shares enough details with Wickham's to convince Elizabeth that Darcy has borrowed his story, so she regards the resemblance itself as proof of deception.",
        2: "Darcy's account recalls parts of Wickham's story that Elizabeth already trusts, making her fear that her immediate rejection of the letter has been unfair to Wickham.",
        3: "Elizabeth recognizes the events in Darcy's account but believes that the letter's final pages provide the strongest grounds for rejecting his interpretation of Wickham's conduct.",
      },
    },
    // Both sites are mentioned, but the alternatives substitute context, a combined total, or a ratio.
    "fresh-rw-rev-m2-4-f5023-26": {
      choices: {
        0: "Salt levels peaked in early spring at the highways studied by the Roadway Research group, which recorded 48 cases across the two shoulders using the same method.",
        1: "Using the same method at both shoulders, the Roadway Research group recorded 48 cases in total while studying roadside soils beside two highways in 2005.",
        3: "Using the same method, the Roadway Research group recorded 30 cases at the westbound shoulder, 12 percent more than the 18 recorded at the eastbound shoulder.",
      },
    },
    "dyn-rw-4-f380-m2-24-r12": {
      choices: {
        0: "The Reef Watch crew logged 47 observations in total at the inner and outer reefs around three atolls in 2021.",
        1: "At the inner and outer reefs, the Reef Watch crew studied coral colonies and found that shaded colonies were the first to recover.",
        3: "The outer reef's 27 observations represented 7 percent more than the inner reef's 20 observations in the Reef Watch crew's study of coral colonies.",
      },
    },
    // Accepting a ranking is different from identifying a cause or endorsing a practical response.
    "fresh-rw-long-rev-f5045-8": {
      choices: {
        0: "By accepting Engel's account of gradual change but arguing that the absence of a matching temperature trend prevents the team from prioritizing shaded sites for replanting",
        1: "By treating the larger share of cases at the outer reef as evidence that the difference developed during the study season rather than over many years",
        2: "By arguing that the absence of a matching temperature trend undermines the recorded difference between sites as well as Engel's proposed explanation for that difference",
      },
    },
    "fresh-rw-long-rev-f5191-12": {
      choices: {
        0: "It turns Teodor's private attachment to the telescope into an effort to attract visitors, implying that renewed public interest has already secured its place in the museum.",
        1: "It presents the label as an explanation of the telescope's replacement, allowing Teodor to help the director justify a change that visitors are likely to welcome.",
        2: "It makes Teodor's concern for the telescope's history visible to the director, suggesting that documenting its past is his way of preparing to accept its removal.",
      },
    },
    "fresh-rw-rev-m2-4-f5029-24": {
      choices: {
        0: "Using the same method at the inner and outer reefs, the Reef Watch crew recorded 76 cases in its 2009 study of coral recovery.",
        2: "Using the same method, the Reef Watch crew recorded 42 cases at the outer reef, 8 percent more than the 34 recorded at the inner reef.",
        3: "The Reef Watch crew studied coral colonies around three atolls in 2009; across the two sites, the overall finding was that shaded colonies recovered first.",
      },
    },
    "dyn-rw-4-f440-m2-24-r12": {
      choices: {
        0: "The Orchard Archive group logged 75 observations across the hill and creek orchards while studying abandoned apple trees in 2009.",
        1: "The Orchard Archive group studied abandoned apple orchards in 2009 and found that several varieties at the locations resisted a common blight.",
        2: "The creek orchard's 42 observations represented 9 percent more than the hill orchard's 33 observations in the Orchard Archive group's study of abandoned apple trees.",
      },
    },
    // Preserve the sequence's real components but misstate the conclusion or the role of the caveats.
    "fresh-rw-long-rev-f5105-10": {
      choices: {
        1: "It introduces an old notebook, compares its observations with modern records, treats the agreement as resolving doubts about its reliability, and recommends a change in practice.",
        2: "It presents a recent explanation of a pattern, uses an earlier observer's notes to confirm that explanation, and proposes collecting missing records to establish the pattern's cause.",
        3: "It describes an archival discovery, outlines problems with the record, concludes that those problems outweigh its value, and calls for a replacement study using consistent methods.",
      },
    },
    "fresh-rw-long-rev-f5051-14": {
      choices: {
        1: "Across the same 40-week period, the two sites together accounted for 49 percent of the notable cases, with the remaining cases falling outside those two recorded shares.",
        2: "Using a consistent procedure, the team tracked 130 migrating flocks over 40 weeks and found that flights were lower on windy nights than on calm nights.",
        3: "The ridge crest accounted for 14 percent of the notable cases during the 40-week study, and two members independently checked each entry before adding it to the record.",
      },
    },
    "fresh-rw-rev-m2-4-f5089-26": {
      choices: {
        0: "The Coastal Aquaculture lab studied juvenile fish around kelp farm lines in 2001, finding that young fish gathered near kelp across the sites it investigated.",
        1: "Using the same method, the Coastal Aquaculture lab recorded 22 cases at the offshore farm, 6 percent more than the 16 recorded at the inshore farm.",
        2: "Using the same method at the inshore and offshore farms, the Coastal Aquaculture lab recorded 38 cases in total while studying kelp farm habitats in 2001.",
      },
    },
    "fresh-rw-long-rev-f5073-4": {
      choices: {
        1: "It explains why the close agreement between the old and modern site percentages resolves the methodological concerns raised by the notebook.",
        2: "It attributes the notebook's apparent disagreement with modern measurements to the missing pages and the uncertain timing of some entries.",
        3: "It presents the notebook's inconsistent methods as a reason for postponing changes in the group's work until a more systematic record is found.",
      },
    },
    "fresh-rw-long-rev-f5019-8": {
      choices: {
        0: "the harbor station's larger share of cases establishes that its seating caused the difference in performance totals recorded during the study.",
        2: "the longer visits at stations with benches indicate that the difference in the sites' recorded shares mainly reflects performance duration rather than frequency.",
        3: "the consistent recording procedure makes the contrast between the sites sufficient to predict that the same relative shares will recur in other seasons.",
      },
    },
    "fresh-rw-long-rev-f5165-12": {
      choices: {
        0: "It introduces a staffing problem, compares two sampling schedules, establishes the newer schedule as a fairer basis for site comparisons, and recommends extending its use.",
        1: "It describes a monitoring problem, reports a newly detected pattern, attributes the difference between sites to weather conditions, and proposes rotating visits to test that explanation.",
        3: "It outlines a recurring problem, describes a focused study, uses independent checks to dismiss concerns about unequal coverage, and ends with plans to repeat the successful method.",
      },
    },
    "fresh-rw-rev-m2-4-f5003-24": {
      choices: {
        1: "Using the same method, the Street Music collective recorded 45 cases at the harbor station, 9 percent more than the 36 recorded at the central station.",
        2: "The Street Music collective found that stations with benches drew longer visits during its 2018 study of impromptu performances at the central and harbor stations.",
        3: "Using the same method at the central and harbor stations, the Street Music collective recorded 81 cases in total during its 2018 study of public piano use.",
      },
    },
    "dyn-rw-4-f414-m2-24-r12": {
      choices: {
        0: "The Coastal Aquaculture lab logged 120 observations across the inshore and offshore farms while studying juvenile fish near kelp farm lines in 2007.",
        1: "The offshore farm's 66 observations represented 12 percent more than the inshore farm's 54 observations in the Coastal Aquaculture lab's study of juvenile fish near kelp.",
        3: "At the inshore and offshore farms, the Coastal Aquaculture lab studied juvenile fish in 2007 and found that young fish gathered near the kelp.",
      },
    },
    "fresh-rw-long-rev-f5133-6": {
      choices: {
        1: "It qualifies the newly detected pattern by suggesting that the finding about longer visits at stations with benches may itself be a result of unequal sampling.",
        2: "It explains how visits to the central station uncovered a limitation of the older schedule, providing the initial reason for concentrating on the harbor station.",
        3: "It contrasts the sites' recorded shares in order to show that concentrating on the harbor station made the comparison more accurate despite the reduced coverage elsewhere.",
      },
    },
  };

/**
 * Some generated punctuation questions put the next word inside every choice ("weather. Measuring")
 * but also leave it after the blank, so the finished sentence reads "Measuring measuring". When every
 * choice ends with the word that follows the blank, that word is dropped from the passage.
 */
function dropRepeatedWord(question: ExamQuestion): ExamQuestion {
  const after = /___\s+([A-Za-z’'-]+)/.exec(question.passage)?.[1];
  if (!after || question.choices.length !== 4) return question;
  const last = (choice: string) => /([A-Za-z’'-]+)\W*$/.exec(choice)?.[1]?.toLowerCase();
  if (!question.choices.every((choice) => last(choice) === after.toLowerCase())) return question;
  return { ...question, passage: question.passage.replace(/___\s+[A-Za-z’'-]+/, "___") };
}

function reword(original: ExamQuestion): ExamQuestion {
  const scene = sceneExplanation(original);
  if (scene !== original) return scene;
  const question = dropRepeatedWord(original);
  if (question !== original) return question;
  const fix = DISTRACTOR_FIXES[question.id.replace(/^bank-v1-rw-/, "")];
  if (fix) {
    const choices = question.choices.map((choice, i) => fix.choices[i as 0 | 1 | 2 | 3] ?? choice);
    return { ...question, choices };
  }
  const index = /^rw-agreement-(\d+)$/.exec(question.id)?.[1];
  const ending = index === undefined ? undefined : AGREEMENT_ENDINGS[Number(index)];
  if (!ending) return question;
  const passage = question.passage.replace(/___ [^_]*\.$/, `___ ${ending}.`);
  if (passage === question.passage) return question;
  return {
    ...question,
    passage,
    explanation: agreementExplanation(question, Number(index), ending),
  };
}
