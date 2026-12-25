import type { ActWrittenSet } from "./act-forms";

/*
 * ACT English, part A: history and biography passages. All people, places and events are invented
 * or follow public-domain history; every sentence is original Preplira writing.
 * Question order follows the underline numbers. A question without a ref is a "keep or delete" or
 * "would this accomplish the goal" item and carries no NO CHANGE choice.
 */

type Item = {
  skill: string;
  prompt?: string;
  choices: string[];
  answer: number;
  explanation: string;
  /** Set to false for items that do not replace an underline. */
  ref?: false;
};

/** Rotates the answer choices so the keys spread over all positions; NO CHANGE always stays first. */
function shuffle(item: Item, i: number, salt: number) {
  const fixed = item.ref === false ? 0 : 1;
  const rest = item.choices.slice(fixed);
  const n = rest.length;
  const k = (i * 2 + salt + (i > 4 ? 1 : 0)) % n;
  const moved = rest.map((_, j) => rest[(j - k + n) % n]!);
  const choices = [...item.choices.slice(0, fixed), ...moved];
  const answer = item.answer < fixed ? item.answer : fixed + ((item.answer - fixed + k) % n);
  return { choices, answer };
}

function build(slug: string, title: string, paragraphs: string[], items: Item[]): ActWrittenSet {
  const id = `ea-${slug}`;
  return {
    id,
    passage: { id, title, paragraphs },
    questions: items.map((item, i) => {
      const { choices, answer } = shuffle(item, i, slug.length);
      return {
        id: `${id}-${i + 1}`,
        skill: item.skill,
        prompt: item.prompt ?? "",
        choices,
        answer,
        explanation: item.explanation,
        ...(item.ref === false ? {} : { ref: i + 1 }),
      };
    }),
  };
}

const NC = "NO CHANGE";

const PELL: ActWrittenSet = build(
  "pell-island",
  "The Lighthouse Keepers of Pell Island",
  [
    "Before the lighthouse on Pell Island was built in 1858, [[1|sailors, approaching the harbor, at night]] relied on luck as much as skill. The rocks off the island’s northern point [[2|has sunk]] at least forty vessels, according to the harbor records, and the town council petitioned the government for a light for nearly ten years before it was finally granted. The council’s letters, which survive in the town hall, grew steadily more desperate, and one of them describes a winter in which three schooners were lost within a single week.",
    "Thomas Aldergrove, the first keeper, arrived in October with his wife, Margaret, and [[3|there two young sons]]. The family lived in a stone cottage at the foot of the tower, where winter gales rattled the windows. Each evening Thomas [[4|climbed]] the ninety-two steps to light the lamp, and each dawn he climbed them again to put it out. Storms sometimes kept the family from the village for weeks, so every autumn they stored flour and coal in the cellar.",
    "The work was demanding. The lamp burned whale oil, [[5|that had to be filtered]] every few hours, and the brass reflectors needed polishing daily. The pay was small. [[6|Even so,]] the keepers took pride in their duty, knowing that a single dark night could cost many lives.",
    "Margaret Aldergrove kept a daily journal, and her entries, [[7|which she wrote every single day without missing a day,]] record the weather, the passing ships, and the children’s lessons. [[8|Her handwriting was small and neat, and she favored blue ink.]] Her notes on fog and wind, taken at the same hours for twenty-two years, have proved useful to modern scientists studying the coast’s climate.",
    "Today the journal rests in the county archive, [[9|and it’s pages, brittle with age,]] are handled only with gloves. The lighthouse itself was automated in 1936, but visitors who climb its ninety-two steps can still stand where the Aldergroves once stood.",
  ],
  [
    {
      skill: "Punctuation",
      choices: [NC, "sailors approaching the harbor at night", "sailors approaching the harbor, at night", "sailors, approaching the harbor at night"],
      answer: 1,
      explanation:
        "The phrase “approaching the harbor at night” tells which sailors and is not extra information, so it takes no commas. The other versions separate the subject from its modifiers with needless commas.",
    },
    {
      skill: "Subject–verb agreement",
      choices: [NC, "have sunk", "sinking", "had been sinking"],
      answer: 1,
      explanation:
        "The subject is the plural “rocks,” not the nearby singular “point,” so the plural verb “have sunk” is needed. “Sinking” leaves the sentence without a verb, and “had been sinking” is the wrong tense.",
    },
    {
      skill: "Pronoun usage",
      choices: [NC, "their two young sons", "they’re two young sons", "there’s two young sons"],
      answer: 1,
      explanation:
        "The sons belong to Thomas and Margaret, so the possessive “their” is required. “There” is an adverb, “they’re” means “they are,” and “there’s” means “there is.”",
    },
    {
      skill: "Verb tense",
      choices: [NC, "had climbed", "climbs", "was climbing"],
      answer: 0,
      explanation:
        "The simple past “climbed” matches the past-tense narration and the later “climbed them again.” “Had climbed” and “climbs” break the sequence, and “was climbing” does not suit a repeated nightly habit.",
    },
    {
      skill: "Relative pronouns",
      choices: [NC, "which had to be filtered", "it was filtered", "having been filtered"],
      answer: 1,
      explanation:
        "The clause adds extra information about the whale oil after a comma, which calls for “which.” “That” cannot follow a comma here, and the other choices leave the sentence ungrammatical or change its meaning.",
    },
    {
      skill: "Transitions",
      choices: [NC, "Therefore,", "For instance,", "Likewise,"],
      answer: 0,
      explanation:
        "The keepers took pride despite the hard work and small pay, so a contrast such as “Even so” fits. “Therefore” and “Likewise” suggest cause or similarity, and the sentence gives no example.",
    },
    {
      skill: "Concision",
      choices: [NC, "which she wrote faithfully,", "that she wrote, without ever missing, any day,", "that were written by her on each and every day,"],
      answer: 1,
      explanation:
        "The original repeats “daily,” “every single day,” and “without missing a day.” “Which she wrote faithfully” keeps the meaning in a few words, while the other versions stay wordy or awkward.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it adds a vivid detail about Margaret’s personality.",
        "Kept, because it explains why the journal has survived.",
        "Deleted, because it describes a detail that does not support the paragraph’s focus on what the journal records.",
        "Deleted, because it contradicts the information about her notes on the weather.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The paragraph is about what the journal recorded and why it matters, and the color of the ink adds nothing to that point. The sentence does not contradict the notes on weather, and it does not explain the journal’s survival.",
    },
    {
      skill: "Possessives",
      choices: [NC, "and its pages, brittle with age,", "and it’s pages brittle with age", "and its’ pages, brittle with age,"],
      answer: 1,
      explanation:
        "The possessive “its” has no apostrophe, and the phrase “brittle with age” should be set off with commas as extra information. “It’s” means “it is,” and “its’” is not a word.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to explain how a lighthouse lamp produces its beam. Would this essay accomplish that goal?",
      choices: [
        "Yes, because it describes the whale oil and the brass reflectors the keepers maintained.",
        "Yes, because it states how many steps the keepers climbed each night.",
        "No, because it focuses on the keepers and the journal rather than on how the lamp works.",
        "No, because it never mentions the lamp at all.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The essay names the lamp only in passing and is really about the Aldergroves and Margaret’s journal, so it would not explain how the beam is produced. It does mention the lamp, so the claim that it never does is false.",
    },
  ],
);

const CALLOWAY: ActWrittenSet = build(
  "calloway-ford",
  "A Bridge for Calloway Ford",
  [
    "In 1889 the farmers of Calloway County faced the same trouble every [[1|spring, the Tern River flooded the old ford,]] and for weeks at a time they could not carry their grain to the mill. Wagons loaded with wheat sat idle on the muddy bank while the price of grain fell in the markets downriver. Ruth Henley, a young engineer from Pittsburgh, surveyed the river in March. She carried a notebook, a level, and a hundred feet of cord, and she slept in farmers’ barns along the way. [[2|Walking the banks for three days, the best crossing was found at]] a narrow bend a mile downstream, where the rock was solid and the banks stood high enough to stay dry in the worst flood.",
    "Henley proposed an iron truss bridge. It would cost less than stone, and [[3|its parts]] could be shipped by rail and assembled in a matter of weeks. The commissioners [[4|hesitated, however, the farmers]] pledged timber and labor, and the board finally approved the plan in May. Henley took no pay beyond her expenses, saying that a finished bridge was a better wage than money.",
    "Construction began in June. Crews of farmers worked beside ironworkers, and by September the span [[5|stood]] ready. Each beam was lifted into place with ropes and a borrowed derrick, and the work went on from sunrise until the light failed. A crowd of some two hundred gathered at the bank on opening day. The first wagon across [[6|were]] driven by Henley herself, while [[7|many people watched]].",
    "Henley went on to design eleven more bridges across the state, [[8|most of which are still in use today]]. Even so, the Calloway Ford bridge remained her favorite. [[9|She kept a framed photograph of its opening day on her desk until her death in 1931.]] The bridge itself carried traffic for seventy years before a concrete crossing replaced it in 1962.",
  ],
  [
    {
      skill: "Punctuation",
      choices: [NC, "spring: the Tern River flooded the old ford,", "spring the Tern River flooded the old ford,", "spring: the Tern River, flooded the old ford,"],
      answer: 1,
      explanation:
        "What follows the opening words explains the trouble, so a colon is the correct way to join the two parts. A comma alone creates a comma splice, and the other choices omit punctuation or add a stray comma.",
    },
    {
      skill: "Modifiers",
      choices: [NC, "Walking the banks for three days, Henley found the best crossing at", "After three days of walking the banks, the best crossing having been found at", "Walking the banks for three days and finding the best crossing at"],
      answer: 1,
      explanation:
        "“Walking the banks” must be followed by the person who walked, which is Henley. The original makes the crossing do the walking, and the other revisions leave the sentence without a main verb.",
    },
    {
      skill: "Pronoun usage",
      choices: [NC, "their parts", "it’s parts", "the parts, of which"],
      answer: 0,
      explanation:
        "The bridge is singular, so the possessive “its” is correct. “Their” does not match the singular antecedent, “it’s” means “it is,” and the last choice leaves a dangling phrase.",
    },
    {
      skill: "Sentence boundaries",
      choices: [NC, "hesitated; however, the farmers", "hesitated however the farmers", "hesitated, and, however, the farmers"],
      answer: 1,
      explanation:
        "A semicolon followed by “however” and a comma correctly joins two independent clauses. The original is a comma splice, and the other choices lack proper punctuation around “however.”",
    },
    {
      skill: "Verb tense",
      choices: [NC, "had stood", "stands", "standing"],
      answer: 0,
      explanation:
        "The simple past “stood” agrees with the other past-tense verbs in the narrative. “Had stood” suggests an earlier time than the sentence supports, “stands” is present tense, and “standing” leaves a fragment.",
    },
    {
      skill: "Subject–verb agreement",
      choices: [NC, "was", "are", "being"],
      answer: 1,
      explanation:
        "The subject is the singular “wagon,” so the past-tense singular “was” is correct. “Were” is plural, “are” is present tense, and “being” would leave the sentence without a main verb.",
    },
    {
      skill: "Word choice and style",
      prompt: "Which choice most effectively conveys the crowd’s excitement, given the information in the paragraph?",
      choices: [NC, "the crowd cheered and tossed hats into the air", "a number of people from nearby farms were there", "folks from all around were watching from the bank"],
      answer: 1,
      explanation:
        "The paragraph has already said how large the crowd was, so the best addition shows its excitement through an action. The other choices are vague or only restate that people were present.",
    },
    {
      skill: "Pronoun usage",
      choices: [NC, "most of them which are", "of which most are", "most of whom are"],
      answer: 0,
      explanation:
        "“Most of which” correctly refers back to the bridges. “Most of them which” is redundant, “of which most are” is awkward and out of order, and “whom” refers to people rather than things.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it explains how the bridge was built.",
        "Kept, because it supports the claim that the Calloway Ford bridge mattered most to Henley.",
        "Deleted, because it repeats information given earlier in the paragraph.",
        "Deleted, because it shifts the focus to Henley’s life after the bridge was finished.",
      ],
      answer: 1,
      ref: false,
      explanation:
        "The previous sentence says the bridge remained her favorite, and the photograph is concrete evidence of that attachment. The sentence says nothing about construction and does not repeat earlier details.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to describe how a community worked together to solve a local problem. Would this essay accomplish that goal?",
      choices: [
        "Yes, because the farmers pledged timber and labor and worked beside the ironworkers to build the bridge.",
        "No, because the essay never explains what problem the bridge was meant to solve.",
        "No, because the farmers are mentioned only in the opening paragraph.",
        "Yes, because the essay lists every bridge Henley designed in the state.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The essay shows the flooding problem and then the farmers pledging materials and working alongside ironworkers, which is a community effort. The claims that the problem is never explained or that farmers appear only once are false.",
    },
  ],
);

const THORNE: ActWrittenSet = build(
  "thorne-reaper",
  "The Reaper That Never Reached Market",
  [
    "In the spring of 1841, Elias Thorne, a blacksmith from [[1|Dunmore Vermont,]] built a machine that cut wheat [[2|at a rate that was four times faster in speed than]] a worker with a scythe. Neighbors had called the idea foolish when he first described it at the general store. He had spent two winters on the design[[3|, he tested every gear and blade]] in his own forge and discarding more than thirty versions.",
    "[[4|The demonstration was in July.]] Neighbors gathered along the edge of the Hollis farm, shading their eyes against the sun, and children climbed the fence rails for a better view. Thorne’s horse leaned into its harness, the blades began to rattle, and the machine cut an acre in under an hour, a task that [[5|usually take]] a crew of six a full day.",
    "The crowd was delighted, and several farmers asked Thorne to build one for them. But Thorne, [[6|who was a better mechanic than a businessman,]] never applied for a patent. He believed that a good machine would speak for itself and that fair-minded people would pay him a fair price. It was a common view in small towns, where a handshake counted for more than a signed paper.",
    "He was mistaken. Within three years a manufacturer in Ohio was selling [[7|reapers, that closely resembled his design]], and Thorne received nothing. [[8|Vermont is well known for its maple syrup and its granite quarries.]] Thorne went back to shoeing horses and mending plows, and he rarely spoke of the machine again. Years later, a visiting inspector asked whether he regretted it, and Thorne answered only that the horses had needed shoes.",
    "Thorne [[9|died in 1879, and his machine]] is now displayed in the Dunmore Historical Society, where a small card beside it tells visitors that the first practical reaper in the state was built by a blacksmith who never asked for credit.",
  ],
  [
    {
      skill: "Punctuation",
      choices: [NC, "Dunmore, Vermont,", "Dunmore, Vermont", "Dunmore; Vermont,"],
      answer: 1,
      explanation:
        "A city and state are separated by a comma, and when they fall in the middle of a sentence a second comma follows the state. The other choices leave out a comma or use a semicolon incorrectly.",
    },
    {
      skill: "Concision",
      choices: [NC, "four times faster than", "at a speed rate of four times as fast than", "more quickly, by four times faster, than"],
      answer: 1,
      explanation:
        "“Four times faster than” says everything the long original says. The original repeats the idea of speed, and the other choices are wordy and misuse the comparison.",
    },
    {
      skill: "Parallelism and structure",
      choices: [NC, ", testing every gear and blade", "; testing every gear and blade", ", and, he tested every gear and blade"],
      answer: 1,
      explanation:
        "The participle “testing” fits with “discarding” later in the sentence, and a comma is correct before it. The original creates a comma splice, and a semicolon cannot join a clause to a phrase.",
    },
    {
      skill: "Introductions",
      prompt: "Which choice most effectively introduces the paragraph and sets up the events that follow?",
      choices: [NC, "On a bright July morning that same year, Thorne hauled the machine to a wheat field to prove to his neighbors that it worked.", "In July of that year, there was a public demonstration of the new machine that Thorne had built.", "Thorne’s machine was shown to a number of people who lived near his forge, in the summer."],
      answer: 1,
      explanation:
        "The best opening gives a specific time, place, and audience, which prepares readers for the description that follows. The other choices are vague and do not set the scene.",
    },
    {
      skill: "Verb tense",
      choices: [NC, "usually took", "usually taking", "had usually take"],
      answer: 1,
      explanation:
        "The passage is told in the past tense, so “usually took” fits. “Usually take” is the wrong form, “usually taking” leaves a fragment, and “had usually take” is not a correct verb phrase.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "that was a better mechanic than a businessman,", "who being a better mechanic than a businessman", "he was a better mechanic than a businessman,"],
      answer: 0,
      explanation:
        "“Who was a better mechanic than a businessman” is a nonrestrictive clause about a person and is correctly set off by commas. “That” is not used for people after a comma, and the other choices make the sentence ungrammatical.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "reapers that closely resembled his design", "reapers; that closely resembled his design", "reapers: that closely resembled his design"],
      answer: 1,
      explanation:
        "The clause “that closely resembled his design” identifies which reapers and so should not be separated from them by any punctuation. The other choices add a comma, semicolon, or colon that cuts off the modifier.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it explains why Thorne chose to live in Vermont.",
        "Kept, because it shows that Thorne’s loss was unusual for the region.",
        "Deleted, because it contradicts the claim that Thorne received nothing.",
        "Deleted, because it gives information that is unrelated to Thorne’s story.",
      ],
      answer: 3,
      ref: false,
      explanation:
        "Vermont’s syrup and granite have nothing to do with Thorne’s lost payment, so the sentence interrupts the paragraph. It does not explain his choices or contradict anything.",
    },
    {
      skill: "Sentence boundaries",
      choices: [NC, "died in 1879 his machine", "died in 1879; and his machine", "died in 1879, his machine"],
      answer: 0,
      explanation:
        "A comma and “and” correctly join two independent clauses. Without punctuation the clauses run together, a semicolon should not be paired with “and,” and a comma alone is a splice.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to show why inventors should protect their work with patents. Would this essay accomplish that goal?",
      choices: [
        "Yes, because it shows that Thorne, who never applied for a patent, saw others profit from a copy of his design.",
        "No, because it never mentions that Thorne’s design was copied.",
        "Yes, because it gives step-by-step advice on applying for a patent.",
        "No, because it describes only the mechanical details of the reaper.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The essay shows what happened when Thorne skipped a patent, which supports the point. It does mention the copying, and it does not give application advice or focus only on mechanics.",
    },
  ],
);

const FENWICK: ActWrittenSet = build(
  "fenwick-survey",
  "Across the Barrens with the Fenwick Survey",
  [
    "In June of 1871, Captain Nathaniel Fenwick led a party of eleven men [[1|out of Fort Aldous, intending to map]] the barren country between the Lathe River and the western shore of the bay. [[2|Their supplies were few, they carried]] flour, salt pork, tea, and a single brass sextant wrapped in oilcloth. Fenwick had asked the government for forty men and received eleven, along with a promise that more supplies would be left at the river’s mouth in September.",
    "The first weeks were the hardest. A cold rain [[3|affected]] the party for nine days, soaking the flour and rotting the men’s boots. Mosquitoes followed, so thick at dusk that the men ate their supper with netting draped over their hats. Fenwick’s journal [[4|records]] that on July 9 they reached a lake so wide that the far shore could not be seen. He named it Lake Ellory, after his daughter. The water was so cold that the men could not bathe in it, and so clear that they could count the stones at the bottom.",
    "Mapping the lake took eleven days. [[5|The work was hard.]] The men were more than [[6|mapmakers they were]] also collectors, and the party’s botanist, Edwin Park, [[7|pressed over two hundred plants, and, stored]] them between sheets of newsprint. Each night he labeled the sheets by lamplight and tied them in bundles, checking that no moisture had crept in during the day.",
    "[[8|Newsprint was cheap and widely available in the 1870s.]] The samples that returned to Fort Aldous are still valuable to botanists today. Fenwick’s own chart, now framed in a government office, shows Lake Ellory as a pale blue oval with a tiny cross at its eastern end. The party itself came back in October, [[9|having lost no men and mapping some nine thousand square miles]] that had been blank on every earlier chart.",
  ],
  [
    {
      skill: "Punctuation",
      choices: [NC, "out of Fort Aldous, and intending to map", "out of Fort Aldous; intending to map", "out of Fort Aldous intending, to map"],
      answer: 0,
      explanation:
        "The participial phrase “intending to map” is correctly set off by a comma. Adding “and” or using a semicolon breaks the grammar, and the final choice puts a comma inside the infinitive.",
    },
    {
      skill: "Colons",
      choices: [NC, "few: they carried", "few they carried", "few: carried"],
      answer: 1,
      explanation:
        "The second clause explains what the supplies were, so a colon is appropriate after a complete first clause. The original is a comma splice, and the other choices omit punctuation or leave out the subject.",
    },
    {
      skill: "Word choice",
      choices: [NC, "plagued", "effected", "infected"],
      answer: 1,
      explanation:
        "To “plague” means to trouble persistently, which fits nine days of cold rain. “Effected” means brought about, and “infected” suggests illness, while “affected” is too weak for the damage described.",
    },
    {
      skill: "Subject–verb agreement",
      choices: [NC, "record", "have recorded", "recording"],
      answer: 0,
      explanation:
        "The subject “journal” is singular, so “records” is the correct present-tense verb. “Record” is plural, “have recorded” does not agree, and “recording” leaves the sentence without a main verb.",
    },
    {
      skill: "Specific detail",
      prompt: "Which choice most effectively conveys the difficulty of the work described in the paragraph?",
      choices: [NC, "Every shoreline had to be paced on foot and sighted through the sextant, often in knee-deep mud.", "It was a long and tiring job that took a great deal of time and effort from every man.", "The mapping was done slowly and carefully by men who were determined to finish it well."],
      answer: 1,
      explanation:
        "The correct choice uses concrete details of walking and sighting through mud to show how hard the work was. The other choices state the difficulty in general terms and show nothing.",
    },
    {
      skill: "Semicolons",
      choices: [NC, "mapmakers; they were", "mapmakers, they were", "mapmakers: and they were"],
      answer: 1,
      explanation:
        "The two independent clauses need a semicolon or a period between them. A comma alone is a splice, and a colon followed by “and” is incorrect, while the original has no punctuation at all.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "pressed over two hundred plants and stored", "pressed over two hundred plants, and stored", "pressed over two hundred plants and, stored"],
      answer: 1,
      explanation:
        "“Pressed” and “stored” share the same subject, and a compound verb is not separated by commas. Each alternative adds a comma that breaks up the verb pair.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it explains how the expedition came to hire a botanist and obtain supplies.",
        "Kept, because it shows how the samples were preserved and kept dry on the trail.",
        "Deleted, because it gives a general fact that distracts from the expedition’s results.",
        "Deleted, because it conflicts with the earlier mention of Edwin Park.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The paragraph turns to what the expedition achieved, and a general remark about newsprint interrupts that flow. The sentence neither explains the hiring nor conflicts with the earlier mention of Park.",
    },
    {
      skill: "Parallelism and structure",
      choices: [NC, "having lost no men and having mapped", "losing no men and having mapped", "having lost no men and to map"],
      answer: 1,
      explanation:
        "The two ideas are joined by “and” and must have the same form, so “having lost” pairs with “having mapped.” The original and the other choices mix forms and break the parallel structure.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to show how an expedition overcame hardships to achieve its aims. Would this essay accomplish that goal?",
      choices: [
        "No, because the essay concerns only the leader’s family and his decision to name a lake.",
        "Yes, because it describes cold rain, hard mapping, and a safe return with unmapped land charted.",
        "No, because the party failed to map any of the land it had planned to survey.",
        "Yes, because it explains in detail how the brass sextant was manufactured and sold.",
      ],
      answer: 1,
      ref: false,
      explanation:
        "The essay presents the difficulties of rain and mud and ends with the party returning with a completed map, which fits the goal. The other claims contradict or ignore what the essay says.",
    },
  ],
);

const MARSH: ActWrittenSet = build(
  "marsh-quarantine",
  "Dr. Lucinda Marsh and the Harbor Point Station",
  [
    "Dr. Lucinda Marsh, [[1|who’s training]] in Edinburgh had made her unusual among American women of her day, accepted a post that most physicians avoided: medical officer at the Harbor Point quarantine station. Ships arriving from overseas [[2|were held]] there for up to ten days while Marsh and her small staff watched for signs of fever among the passengers. Many of them were children who had crossed the ocean in crowded steerage and arrived exhausted and hungry.",
    "Marsh found the station’s wards [[3|damp crowded and]] poorly lit. The stove in the main ward smoked, and the only well stood beside the privy. She ordered windows cut into the walls, the floors scrubbed daily, and [[4|that the blankets be boiled]] after every patient. Some officials complained about the expense. [[5|Moreover,]] her methods worked.",
    "In her first winter, not one of the 214 passengers held in [[6|their]] care developed typhus. Newspapers in the city reported the figure with disbelief, and two inspectors came to check the records for themselves. Marsh attributed her success to three simple [[7|habits; clean water, fresh air, and]] patient observation. She repeated the rule to every new nurse until they could recite it. [[8|She also trained twelve local women as nurses, several of whom went on to lead hospitals of their own.]] Their graduation, held on the station lawn in 1899, drew a crowd of more than two hundred.",
    "When Marsh retired in 1921, the station’s [[9|death rate, which had been the highest on the coast,]] had fallen to the lowest. The station’s board, which had once proposed closing it, sent her a formal letter of thanks. Her notebooks, which describe every case she treated, are still used by students who want to see how careful records can save lives. Several of the notebooks are now on display in the state medical museum, open to a page dated February 1894.",
  ],
  [
    {
      skill: "Pronoun usage",
      choices: [NC, "whose training", "who her training", "whom training"],
      answer: 1,
      explanation:
        "The training belongs to Marsh, so the possessive “whose” is needed. “Who’s” means “who is,” and the other choices do not make a grammatical clause.",
    },
    {
      skill: "Subject–verb agreement",
      choices: [NC, "was held", "having been held", "is held"],
      answer: 0,
      explanation:
        "The plural subject “ships” takes the plural past-tense “were held.” “Was held” does not agree, “having been held” leaves no main verb, and “is held” is in the wrong tense.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "damp, crowded, and", "damp crowded, and", "damp, crowded and,"],
      answer: 1,
      explanation:
        "Three items in a series are separated by commas, so “damp, crowded, and poorly lit” is correct. The other choices omit a comma or add one in the wrong place.",
    },
    {
      skill: "Parallelism and structure",
      choices: [NC, "the blankets boiled", "boiling the blankets", "the boiling of blankets"],
      answer: 1,
      explanation:
        "The list is built from nouns followed by past participles: “windows cut,” “floors scrubbed,” and so “blankets boiled.” The other choices break that pattern.",
    },
    {
      skill: "Transitions",
      choices: [NC, "Still,", "In addition,", "Likewise,"],
      answer: 1,
      explanation:
        "The officials complained, but the methods worked anyway, so a contrast word such as “Still” fits. “Moreover,” “In addition,” and “Likewise” all signal agreement or addition.",
    },
    {
      skill: "Pronoun usage",
      choices: [NC, "her", "his", "there"],
      answer: 1,
      explanation:
        "The passengers were in Marsh’s care, so the singular feminine “her” is correct. “Their” does not match, “his” is the wrong gender, and “there” is an adverb.",
    },
    {
      skill: "Colons",
      choices: [NC, "habits: clean water, fresh air, and", "habits clean water, fresh air, and", "habits that were: clean water, fresh air, and"],
      answer: 1,
      explanation:
        "A colon correctly introduces the list that explains the three habits after a complete clause. A semicolon would need a full clause after it, and a colon cannot come directly after the verb “were.”",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it shows that Marsh’s influence reached beyond the station.",
        "Kept, because it explains how typhus is spread.",
        "Deleted, because it repeats the point made about the blankets.",
        "Deleted, because it describes events from before Marsh arrived at the station.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The sentence extends the paragraph’s point about Marsh’s success by showing that she trained others who carried her methods forward. It does not discuss how typhus spreads or events before her arrival.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "death rate which had been the highest on the coast", "death rate, that had been the highest on the coast,", "death rate: which had been the highest on the coast,"],
      answer: 0,
      explanation:
        "The clause “which had been the highest on the coast” adds extra information and is correctly set off by commas. “That” cannot follow a comma here, and the other choices drop a comma or use a colon.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to profile a person whose practical reforms improved public health. Would this essay accomplish that goal?",
      choices: [
        "Yes, because it shows Marsh’s changes to the station followed by a fall in deaths.",
        "No, because the essay concerns only her education in Edinburgh and her early career.",
        "Yes, because it compares several different quarantine stations across the coast.",
        "No, because Marsh’s methods are said to have had little effect on the station’s patients.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The essay shows Marsh’s specific reforms and then the drop in deaths, which matches the goal of profiling a health reformer. It does not focus only on Edinburgh or compare stations.",
    },
  ],
);

const MERROW: ActWrittenSet = build(
  "merrow-post",
  "The Floating Post Office of Lake Merrow",
  [
    "For most of the nineteenth century, the only way to deliver mail to freighters on Lake Merrow [[1|were]] to row out and shout. Rowboats were often swamped in the swells, and letters that survived the trip arrived soaked and smeared. Many sailors simply stopped writing home. In 1884 a postal clerk named Abel Strand [[2|proposed]] a better idea: a small launch that would meet each freighter as it passed the harbor mouth. The postal director was doubtful, but he agreed to a trial of one summer.",
    "The launch, named the Dispatch, [[3|was only twenty-six feet long, and it carried]] a sorting desk, a stove, and a lamp. The clerk worked there six days a week, sorting letters by lamplight while the boat rolled beneath him. Timing each leap to the freighter’s ladder carefully, [[4|the pouch was passed by the clerk]] to a waiting sailor, who dropped down a bag of outgoing letters in return. The whole exchange rarely took more than ninety seconds, and clerks timed it with pocket watches.",
    "Letters reached sailors days sooner than before. [[5|As a result,]] the practice soon spread to other lakes, and Strand’s clerks [[6|took on a reputation of]] remarkable agility. One clerk reportedly crossed between moving ships more than four thousand times without a single fall. Sailors began sending home wages and photographs, and families wrote back with news of births, harvests, and weddings.",
    "The Dispatch served until 1909, when a larger steam launch[[7|, the Lila Foy]] took over. She was faster and warmer, but old clerks insisted that the Dispatch had been livelier. [[8|Strand himself preferred tea to coffee.]] Mail by water ended in 1931, but a replica of the Dispatch [[9|sit]] in the Merrow Maritime Museum, its tiny desk still stacked with letters tied in twine. Visitors may open the drawers and read the clerks’ old route sheets.",
  ],
  [
    {
      skill: "Subject–verb agreement",
      choices: [NC, "was", "are", "have been"],
      answer: 1,
      explanation:
        "The subject is the singular “way,” so the past-tense singular “was” is needed. “Were” is plural, “are” is present tense, and “have been” is plural.",
    },
    {
      skill: "Verb tense",
      choices: [NC, "proposes", "propose", "proposing"],
      answer: 0,
      explanation:
        "The passage is told in the past tense, and “proposed” matches “In 1884.” The other choices use present tense or leave the sentence without a proper verb.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "was only twenty-six feet long and, it carried", "was only twenty-six feet long, it carried", "being only twenty-six feet long it carried"],
      answer: 0,
      explanation:
        "A comma before “and” correctly joins two independent clauses. The other choices misplace the comma, create a comma splice, or run the clauses together.",
    },
    {
      skill: "Modifiers",
      choices: [NC, "the clerk passed the pouch", "the pouch having been passed by the clerk", "a pouch passing from the clerk"],
      answer: 1,
      explanation:
        "The opening phrase “Timing each leap carefully” must describe the person who leaped, so the clerk must be the subject. The other choices make the pouch the subject, which leaves the phrase dangling.",
    },
    {
      skill: "Transitions",
      choices: [NC, "In contrast,", "For example,", "Meanwhile,"],
      answer: 0,
      explanation:
        "Faster delivery caused the practice to spread, so “As a result” shows the cause and effect. The other transitions suggest contrast, an example, or a different time.",
    },
    {
      skill: "Idioms",
      choices: [NC, "gained a reputation for", "made reputation at", "had a reputation on"],
      answer: 1,
      explanation:
        "The standard idiom is “gained a reputation for.” The original and the other choices use prepositions that do not fit the phrase.",
    },
    {
      skill: "Punctuation",
      choices: [NC, ", the Lila Foy,", " the Lila Foy,", ": the Lila Foy,"],
      answer: 1,
      explanation:
        "The name renames the steam launch and is extra information, so it needs commas on both sides. The original leaves out the closing comma, and the others add incorrect punctuation.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it gives a detail about Strand’s character.",
        "Kept, because it explains why the Dispatch was replaced.",
        "Deleted, because it provides a personal detail that has no connection to the history of the mail boat.",
        "Deleted, because it conflicts with the claim that Strand proposed the idea.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The paragraph traces what became of the boat and the service, and Strand’s taste in drinks does not belong. The sentence does not explain the replacement or conflict with Strand’s role.",
    },
    {
      skill: "Subject–verb agreement",
      choices: [NC, "sits", "sitting", "have sat"],
      answer: 1,
      explanation:
        "The subject “replica” is singular, and the sentence speaks about the present, so “sits” is correct. “Sit” and “have sat” do not agree, and “sitting” leaves no main verb.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to explain how a modern post office sorts and routes mail. Would this essay accomplish that goal?",
      choices: [
        "Yes, because it describes the sorting desk on the launch.",
        "Yes, because it mentions that mail was delivered by water until 1931.",
        "No, because it describes a historic floating post office and not the operations of a modern one.",
        "No, because it never mentions mail.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The essay tells the history of a lake mail launch and does not describe a modern post office’s methods. It does discuss mail, so the last claim is incorrect.",
    },
  ],
);

const WINTERBOURNE: ActWrittenSet = build(
  "winterbourne-maps",
  "Isaac Winterbourne, Mapmaker of the Valley",
  [
    "[[1|Winterbournes]] maps of the river valley, drawn between 1790 and 1815, were prized by settlers for their accuracy. A single sheet could be folded to the size of a prayer book and carried inside a coat. He learned surveying from his uncle, [[2|who taught him to read]] the land and to measure it with a compass and a chain. He was a patient pupil and a stubborn one, and he kept every set of figures he ever recorded. At twenty-six he set out to map the whole river, and he walked its banks for [[3|two long years of time]]. He slept in barns and boats and once, during a flood, in the branches of a sycamore, which he later called the finest map table he ever used.",
    "At night he copied his field notes onto clean sheets, and each winter he [[4|will redraw]] them as finished maps. [[5|His maps were useful.]] Boatmen especially valued his soundings, [[6|the small numbers that showed]] the depth of the water at each shoal. A pilot who trusted the numbers could steer through a channel at night without once touching bottom, and his lettering could be read without a lens.",
    "Other mapmakers copied his work without credit, and [[7|some even sells]] copies under their own names. Winterbourne himself charged only a dollar per sheet, about a laborer’s daily wage, and he died poor. [[8|He charged one dollar for a sheet, and a laborer’s wage was about the same.]] Clara later found the receipts for ink and paper in a drawer, and they showed that he had often lost money on a sheet.",
    "Winterbourne died in 1821[[9|; leaving his instruments, his notebooks, and]] a half-finished map of the next county to his niece, Clara, who completed it three years later. The finished sheet carried both of their names, which Isaac would surely have liked.",
  ],
  [
    {
      skill: "Possessives",
      choices: [NC, "Winterbourne’s", "Winterbournes’", "Winterbourne’s’"],
      answer: 1,
      explanation:
        "The maps belong to one person, so the singular possessive “Winterbourne’s” is needed. The original has no apostrophe, and the others place or repeat it incorrectly.",
    },
    {
      skill: "Pronoun usage",
      choices: [NC, "whom taught him to read", "which taught him to read", "whose taught him to read"],
      answer: 0,
      explanation:
        "The uncle is a person and the subject of “taught,” so “who” is correct. “Whom” is for objects, “which” is for things, and “whose” shows possession.",
    },
    {
      skill: "Concision",
      choices: [NC, "two years", "a time of two years long", "two years in time"],
      answer: 1,
      explanation:
        "“Two years” already names a period of time. The original and the other choices repeat the idea of time or length.",
    },
    {
      skill: "Verb tense",
      choices: [NC, "redrew", "redrawing", "had redrawn"],
      answer: 1,
      explanation:
        "The first part of the sentence is in the past tense, so “redrew” keeps the tense consistent. “Will redraw” shifts to the future, and the others do not fit the structure.",
    },
    {
      skill: "Introductions",
      prompt: "Which choice most effectively introduces the point about boatmen that follows?",
      choices: [NC, "Settlers heading west learned that a Winterbourne map could mean the difference between a safe landing and a wrecked boat.", "People of every kind used his maps for a great many things during those years.", "Winterbourne’s maps were popular among travelers, traders, and families moving to the valley."],
      answer: 1,
      explanation:
        "The best opening is specific about how the maps helped and sets up the following detail about boatmen. The other choices are vague and add no new information.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "the small numbers, that showed", "the small numbers showing, of", "the small numbers small that showed"],
      answer: 0,
      explanation:
        "The phrase after the comma renames “soundings” and is correctly written with “that showed.” The other versions add an incorrect comma or break the grammar.",
    },
    {
      skill: "Verb tense",
      choices: [NC, "some even sold", "some even selling", "some even sell"],
      answer: 1,
      explanation:
        "The first clause uses the past tense “copied,” so the second needs the past tense “sold.” “Sells” and “sell” are present tense, and “selling” leaves the clause without a verb.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it gives the reader an additional example of copying.",
        "Kept, because it clarifies how Winterbourne earned his living.",
        "Deleted, because it repeats information the paragraph has already given.",
        "Deleted, because it describes an event that happened after Winterbourne’s death.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The previous sentence already says he charged a dollar per sheet, about a laborer’s daily wage, so the underlined sentence restates it. It adds no example of copying and describes nothing after his death.",
    },
    {
      skill: "Punctuation",
      choices: [NC, ", leaving his instruments, his notebooks, and", ": leaving his instruments, his notebooks, and", "; and leaving his instruments, his notebooks, and"],
      answer: 1,
      explanation:
        "“Leaving” begins a participial phrase, which is joined to the main clause with a comma. A semicolon or colon must follow a complete clause, and “and leaving” after a semicolon is incorrect.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to show that a person’s careful work can benefit many people even when it earns him little. Would this essay accomplish that goal?",
      choices: [
        "No, because the essay never says how much Winterbourne earned from his work.",
        "No, because boatmen and settlers are not mentioned anywhere in the essay.",
        "Yes, because settlers and boatmen relied on his maps while he charged little and died poor.",
        "Yes, because it lists the instruments he owned and left to his niece.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The essay shows how useful the maps were and that his income stayed small, which matches the goal. It does give his price, and it does mention settlers and boatmen.",
    },
  ],
);

const HARLAN: ActWrittenSet = build(
  "harlan-operators",
  "The Night Operators of Harlan Junction",
  [
    "Harlan Junction was a railroad town [[1|of nine hundred people, it had]] three telegraph offices and one bakery. Trains from four directions stopped there to take on water and coal, and every one of them depended on the wires. Most of the operators who worked the [[2|night shift, were]] women, who sat at long oak desks and tapped out messages that kept the trains on time. At midnight the waiting room smelled of coal smoke and cold coffee.",
    "Each operator was expected to send and receive about a hundred messages an hour, and a single mistake could [[3|effect]] a train’s schedule for the whole line. Operators therefore checked each word twice before sending it. Clara Voss, the head operator[[4|, once copied]] a 400-word message without a single error. Their pay was lower than the men’s for the same work. When the day shift complained that the night operators were careless, the stationmaster checked the logs and found fewer errors at night than by day.",
    "[[5|There was, however, another hazard.]] Sparks could jump from the wires to the keys, so operators learned to [[6|disconnecting]] the lines at the first rumble of thunder. A bolt once struck the roof, [[7|burning the sleeve of Voss’s dress and stunned]] two clerks, though no one was seriously hurt. The next morning the clerks swept the scorched floorboards and went back to work as if nothing had happened. Voss said later that she had been more worried about the lost sleep than the lightning.",
    "[[8|A male operator earned about fifty dollars a month, while a woman earned about thirty-five.]] Despite the difference, many women stayed at their desks for decades, and some saved enough from their wages to buy houses on Maple Street. Voss herself retired in 1908 [[9|and moved]] to Ohio, where she taught telegraphy to a new generation of students, who sent her postcards from depots across the country.",
  ],
  [
    {
      skill: "Sentence boundaries",
      choices: [NC, "of nine hundred people, but it had", "of nine hundred people but; it had", "of nine hundred people, however it had"],
      answer: 1,
      explanation:
        "Two independent clauses need a conjunction after the comma, and “but” fits the contrast. The original is a comma splice, and the other choices misplace punctuation around “but” and “however.”",
    },
    {
      skill: "Punctuation",
      choices: [NC, "night shift were", "night shift; were", "night shift: were"],
      answer: 1,
      explanation:
        "A comma should not separate a subject from its verb. The semicolon and colon versions are also incorrect, since neither follows a complete clause.",
    },
    {
      skill: "Word choice",
      choices: [NC, "affect", "infect", "afflict"],
      answer: 1,
      explanation:
        "“Affect” is the verb meaning to influence, which fits a mistake influencing a schedule. “Effect” as a verb means to bring about, and “infect” and “afflict” suggest disease or suffering.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "; once copied", " once copied", ": once copied"],
      answer: 0,
      explanation:
        "“The head operator” is an appositive renaming Voss and is closed by a comma after the earlier comma. The other choices break the pair or add punctuation that does not fit.",
    },
    {
      skill: "Introductions",
      prompt: "Which choice most effectively introduces the danger described in this paragraph?",
      choices: [NC, "Storms added a danger the operators never learned to ignore: lightning along the wires.", "There were other problems that the operators had to face in the course of their work.", "The weather was sometimes a hazard to the telegraph office and to those inside it."],
      answer: 1,
      explanation:
        "The best opening names the specific danger and prepares for the sparks and the strike that follow. The other choices are vague and do not point to lightning.",
    },
    {
      skill: "Verb forms",
      choices: [NC, "disconnect", "have disconnected", "disconnected"],
      answer: 1,
      explanation:
        "After “learned to,” the base form “disconnect” is required. The other forms do not fit the infinitive construction.",
    },
    {
      skill: "Parallelism and structure",
      choices: [NC, "burning the sleeve of Voss’s dress and stunning", "burned the sleeve of Voss’s dress and stunning", "burning the sleeve of Voss’s dress, stunned"],
      answer: 1,
      explanation:
        "The two actions are joined by “and” and must share the same form, so “burning” pairs with “stunning.” The original and the other choices mix verb forms or drop the conjunction.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it gives a specific example of the pay difference mentioned earlier.",
        "Kept, because it describes how the operators trained for the work.",
        "Deleted, because it repeats information from the first paragraph.",
        "Deleted, because it interrupts the discussion of lightning and its dangers.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The sentence supplies figures for the unequal pay mentioned earlier, and the next sentence refers directly to the difference. It does not describe training or repeat the opening paragraph.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "and, moved", "; and moved", "but moved"],
      answer: 0,
      explanation:
        "“Retired” and “moved” share the same subject, so no comma is needed before “and.” The alternatives add unnecessary punctuation or use “but,” which suggests a contrast that does not exist.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to explain how a telegraph sends a signal across a wire. Would this essay accomplish that goal?",
      choices: [
        "Yes, because it mentions sparks and wires.",
        "No, because it concerns the working lives of the operators and never explains how signals are sent.",
        "Yes, because it describes how Voss taught telegraphy.",
        "No, because it does not mention the telegraph.",
      ],
      answer: 1,
      ref: false,
      explanation:
        "The essay is about the operators’ work, pay, and dangers, and it never explains how a signal travels. It does mention the telegraph, so the last claim is wrong.",
    },
  ],
);

const SPARROWHAWK: ActWrittenSet = build(
  "sparrowhawk",
  "The Last Voyage of the Sparrowhawk",
  [
    "On August 3, 1883, the whaling ship Sparrowhawk [[1|left]] New Bedford, bound for the Bering Sea. Thirty-one men had signed aboard, and most of them were farm boys who had never seen the ocean before the voyage began. Her captain, [[2|Josiah Teague who]] had sailed those waters twice before, expected a profitable season. Instead, the ice closed in [[3|more earlier]] than anyone had predicted. By the middle of September a skin of ice formed each night and held through the morning.",
    "By late September the Sparrowhawk, along with five other whalers, [[4|was]] trapped off Point Barrow, more than a hundred miles from the nearest settlement. [[5|The men were concerned.]] Each morning they climbed to the masthead to search the white horizon for open water, and each morning they saw none. Teague wrote in his log that the sea looked like a field of white stone.",
    "Provisions had been bought for a single season. To make the stores last, Teague cut the daily biscuit ration in half, [[6|lit the stoves only at night, and rationed the lamp oil]]. The crew passed the winter in the only way [[7|they could they]] hunted seals, repaired gear, and shoveled snow from the deck. [[8|The cabin boy, Eddie Lowe, who was fourteen, taught three sailors to read from a tattered almanac.]] Their lessons ended each night when the lamp was put out to save oil.",
    "In July the ice finally cracked, and the ships worked free one by one. The channel was barely wide enough for a rowboat, and the crew hauled the ship through it with ropes. Though the Sparrowhawk returned with only a third of her expected catch[[9|, and her]] crew all came home alive, and Teague counted that a better bargain than a full hold. When the ship reached New Bedford, townspeople lined the wharf to watch her come in.",
  ],
  [
    {
      skill: "Verb tense",
      choices: [NC, "had left", "leaves", "has left"],
      answer: 0,
      explanation:
        "The sentence gives a specific past date, so the simple past “left” is correct. “Had left,” “leaves,” and “has left” do not fit the time or the narration.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "Josiah Teague, who", "Josiah Teague; who", "Josiah Teague—who"],
      answer: 1,
      explanation:
        "The phrase “who had sailed those waters twice before” is extra information about the captain and needs a comma before it to match the comma after “before.” A semicolon is wrong, and a dash would not pair with the closing comma.",
    },
    {
      skill: "Word choice",
      choices: [NC, "earlier", "more early", "most earlier"],
      answer: 1,
      explanation:
        "“Earlier” is already a comparative form, so “more” is unnecessary. “More early” and “most earlier” are not standard forms.",
    },
    {
      skill: "Subject–verb agreement",
      choices: [NC, "were", "have been", "are"],
      answer: 0,
      explanation:
        "The subject is the singular “Sparrowhawk,” and the phrase “along with five other whalers” does not make it plural, so “was” is correct. “Were” and “have been” are plural, and “are” is present tense.",
    },
    {
      skill: "Specific detail",
      prompt: "Which choice most effectively conveys the crew’s growing worry?",
      choices: [NC, "The men slept in their boots, ready to run for the deck at the first sound of cracking ice.", "The crew felt a great deal of worry about what the long winter might bring to the ship.", "The ice made the men concerned about their situation, and they spoke of little else."],
      answer: 1,
      explanation:
        "Sleeping in boots, ready to run, shows the worry through what the men did. The other choices state the feeling or only report that the men talked about it.",
    },
    {
      skill: "Parallelism and structure",
      choices: [NC, "lit the stoves only at night, and rationing the lamp oil", "lit the stoves only at night, and to ration the lamp oil", "lighting the stoves only at night, and rationed the lamp oil"],
      answer: 0,
      explanation:
        "The verbs “cut,” “lit,” and “rationed” are parallel in form and tense. The other choices switch to “rationing,” “to ration,” or “lighting,” which breaks the series.",
    },
    {
      skill: "Colons",
      choices: [NC, "they could: they", "they could, they", "they could, so, they"],
      answer: 1,
      explanation:
        "A colon correctly introduces the list that explains “the only way they could.” The original runs two clauses together, and the other choices add stray punctuation.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it shows how the crew made use of the long months trapped in the ice.",
        "Kept, because it explains why the ship was late returning home to New Bedford at the end of the year.",
        "Deleted, because it is unrelated to the events of the winter on the ice.",
        "Deleted, because it contradicts the claim that the men hunted seals for food.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The sentence gives a concrete example of how the crew spent the winter, which fits the paragraph’s focus. It does not explain the ship’s delay, and it does not contradict the hunting.",
    },
    {
      skill: "Punctuation",
      choices: [NC, ", her", "; her", ": her"],
      answer: 1,
      explanation:
        "The clause beginning with “Though” is dependent and must be followed by a comma before the main clause. A semicolon or colon cannot follow a dependent clause, and “and her” makes the sentence illogical.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to explain how whale oil was refined and used. Would this essay accomplish that goal?",
      choices: [
        "Yes, because it mentions a full hold of oil.",
        "Yes, because it describes how the crew used lamp oil.",
        "No, because it follows a ship trapped in the ice and does not describe the refining or uses of whale oil.",
        "No, because the ship never carried oil.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The essay is a narrative of a trapped voyage, and it never explains refining or uses of whale oil. The ship did carry oil, so the last claim is false.",
    },
  ],
);

const DELACROIX: ActWrittenSet = build(
  "delacroix-flowers",
  "Marguerite Delacroix and the Flowers of Lake Pascoe",
  [
    "Marguerite Delacroix was born in 1827 in a village [[1|on the shore of Lake Pascoe, her father was]] the schoolmaster. Her mother kept bees, and the children grew up among books, honey, and the smell of wet grass. She spent her childhood walking the meadows, [[2|collecting]] seeds, and drawing the wildflowers that grew along the water’s edge. Her father taught her the Latin names, and by twelve she had filled eleven notebooks.",
    "At sixteen she mailed a sketchbook to Professor Alder Hume, a botanist at the university. [[3|Instead,]] he replied within the week, offering her work. The salary was modest, but it was more than her father earned. He hired her to illustrate his book on the flowers of the region, [[4|which]] would take six years to complete. The job required her to move to the city, where she shared a small room with two other young women.",
    "Delacroix [[5|drew each plant meticulously, with great care and attention to detail]]. A single leaf might take a whole afternoon, and a full plate often took a week. She worked at a north-facing window[[6|, the light there was steady]] and shadowless. She mixed her own colors from crushed minerals and berries, and she never signed her plates. Hume’s book, [[7|published in 1856 earned]] praise across Europe. Naturalists in Paris and Berlin wrote to ask who had drawn the plates.",
    "Yet none of that praise reached her. [[8|The title page listed only Hume’s name.]] Hume never replied to her letters asking him to correct it. Delacroix returned to her village, where she taught drawing to local girls, many [[9|of who]] became teachers and botanists themselves. One of them later named a small blue gentian in her honor. Her first sketchbook, still kept in the village library, holds the seeds she saved as a child, and she never left the lake again.",
  ],
  [
    {
      skill: "Sentence boundaries",
      choices: [NC, "on the shore of Lake Pascoe, where her father was", "on the shore of Lake Pascoe her father was", "on the shore of Lake Pascoe; where her father was"],
      answer: 1,
      explanation:
        "“Where her father was the schoolmaster” is a clause that attaches to the village and is introduced by a comma. The original is a comma splice, and the others omit punctuation or use a semicolon before a dependent clause.",
    },
    {
      skill: "Parallelism and structure",
      choices: [NC, "to collect", "collected", "collects"],
      answer: 0,
      explanation:
        "The series “walking,” “collecting,” and “drawing” uses matching -ing forms. The other choices break the parallel structure.",
    },
    {
      skill: "Transitions",
      choices: [NC, "Soon,", "Previously,", "For example,"],
      answer: 1,
      explanation:
        "The professor’s quick reply followed her mailing of the sketchbook, so “Soon” fits. “Instead” suggests a contrast that does not exist, and the others do not show the sequence.",
    },
    {
      skill: "Relative pronouns",
      choices: [NC, "that would", "what would", "it would"],
      answer: 0,
      explanation:
        "“Which would take six years” is a nonrestrictive clause after a comma and refers to the book. “That” cannot follow a comma here, “what” is incorrect, and “it would” creates a comma splice.",
    },
    {
      skill: "Concision",
      choices: [NC, "drew each plant meticulously", "drew each plant meticulously, with great care", "drew each plant with extreme meticulousness and care"],
      answer: 1,
      explanation:
        "“Meticulously” already means with great care and attention to detail, so the rest of the original is redundant. The other choices keep the repetition.",
    },
    {
      skill: "Sentence boundaries",
      choices: [NC, ", where the light was steady", ", which the light was steady", ": where, the light was steady"],
      answer: 1,
      explanation:
        "“Where the light was steady” describes the window, and a comma joins it to the main clause. The original is a comma splice, and the other choices do not make a grammatical clause.",
    },
    {
      skill: "Punctuation",
      choices: [NC, "published in 1856, earned", "published in 1856; earned", "published, in 1856 earned"],
      answer: 1,
      explanation:
        "“Published in 1856” is extra information and must be closed with a comma before the verb. The original leaves out the comma, a semicolon cannot join a phrase to a verb, and the last choice misplaces the comma.",
    },
    {
      skill: "Relevance",
      prompt: "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
      choices: [
        "Kept, because it provides evidence for the claim that Delacroix received no credit.",
        "Kept, because it explains why the book sold well in Europe.",
        "Deleted, because it gives an unrelated detail about the book.",
        "Deleted, because it repeats the praise mentioned earlier.",
      ],
      answer: 0,
      ref: false,
      explanation:
        "The sentence shows concretely how her work went uncredited, which supports the paragraph’s opening claim. It does not explain book sales or repeat the praise.",
    },
    {
      skill: "Pronoun case",
      choices: [NC, "of whom", "whom", "of which"],
      answer: 1,
      explanation:
        "“Many of whom” is correct because the pronoun is the object of “of” and refers to people. “Who” is the wrong case, and “which” is not used for people.",
    },
    {
      skill: "Purpose and focus",
      prompt:
        "Suppose the writer’s goal had been to show how a talented person’s work can be overlooked by the public. Would this essay accomplish that goal?",
      choices: [
        "No, because the essay does not mention a book of any kind.",
        "No, because Delacroix is said to have been widely famous.",
        "Yes, because her illustrations helped a book win praise while only the author was named.",
        "Yes, because it lists all of the flowers Delacroix drew.",
      ],
      answer: 2,
      ref: false,
      explanation:
        "The essay shows her illustrations contributing to a praised book that credited only Hume, which fits the goal. The essay does mention the book, and she was not widely famous.",
    },
  ],
);

export const ACT_ENGLISH_A: ActWrittenSet[] = [
  PELL,
  CALLOWAY,
  THORNE,
  FENWICK,
  MARSH,
  MERROW,
  WINTERBOURNE,
  HARLAN,
  SPARROWHAWK,
  DELACROIX,
];
