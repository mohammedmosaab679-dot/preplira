import type { ApBank } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP English Language and Composition Section I, writing half: sets of five questions on one
 * draft each. The drafts are original, written for Preplira practice, in the voices of student
 * proposals, columns, features, explainers and appeals; sentences are numbered in brackets. Items
 * test the CED skill categories as they apply to revision: rhetorical situation, claims and
 * evidence, reasoning and organization, and style. The reading half is in english-language-mcq.ts.
 */

type Skill = "S" | "E" | "O" | "T";
type Q = [
  skill: Skill,
  prompt: string,
  key: string,
  w1: string,
  w2: string,
  w3: string,
  why: string,
];
type Item = Omit<TrackQuestion, "id"> & { id: string };

const SKILLS: Record<Skill, string> = {
  S: "Rhetorical situation",
  E: "Claims and evidence",
  O: "Reasoning and organization",
  T: "Style",
};
const NOTE = "A draft written for Preplira practice. Sentences are numbered in brackets.";

let placed = 0;
const items: Item[] = [];

/** Builds one writing set; the key rotates through the four positions across the bank. */
function set(id: string, title: string, intro: string, paragraphs: string[], qs: Q[]) {
  const passage: TrackPassage = { id: `eng-w-${id}`, title, intro: `${intro} ${NOTE}`, paragraphs };
  qs.forEach(([skill, prompt, key, w1, w2, w3, why], i) => {
    const at = (placed + i * 3 + Math.floor(placed / 4)) % 4;
    const choices = [w1, w2, w3];
    choices.splice(at, 0, key);
    items.push({
      id: `eng-w-${id}-${i + 1}`,
      skill: SKILLS[skill],
      passage,
      prompt,
      choices,
      answer: at,
      explanation: why,
    });
    placed += 1;
  });
}

// ---------------------------------------------------------------- set 1
set(
  "garden",
  "A Garden on the Roof",
  "A student’s draft of a letter to a school board.",
  [
    "[1] Every spring, the science wing at Alder High School sits quiet in the last hour of the day. [2] Its flat roof, about three thousand square feet, has no use at all. [3] I am writing to propose that the board turn that roof into a vegetable garden tended by students.",
    "[4] A garden would give biology classes something no textbook can. [5] Students could track what grows and what fails, and why. [6] Gardens are good. [7] Last year, a school in a nearby district grew six hundred pounds of produce on a roof of similar size, and its food science class used the harvest in the cafeteria.",
    "[8] Some board members may worry about cost. [9] The roof’s membrane would need protection, and soil is heavy. [10] But a structural engineer from the county estimated that the building can bear the load of raised beds, and the parents’ association has offered to raise the money for materials. [11] The garden, then, would cost the district little. [12] It would give students a place to learn that is worth far more.",
  ],
  [
    [
      "T",
      "Which of the following, if substituted for sentence 6, would best fit the argument of the second paragraph?",
      "A rooftop plot lets students tie ideas from class, such as soil chemistry and plant growth, to results they can measure.",
      "Working outdoors lets students tie classroom ideas to real life, which many teachers say keeps learners more interested and engaged.",
      "The roof’s flat surface and full sun would give a garden plenty of space to grow vegetables of many kinds in every season.",
      "A garden of this kind would also teach students patience and responsibility, qualities that no classroom lecture can build.",
      "Sentence 6 should keep the paragraph on what biology classes would learn and prepare for the concrete result in sentence 7. The others praise engagement, space, or character, which drift from measurable classroom learning.",
    ],
    [
      "O",
      "Which revision of sentence 9 best shows how it relates to sentence 8?",
      "Those worries are fair: the roof’s membrane would need protection, and soil is heavy.",
      "Instead, the roof’s membrane would need protection, and soil is heavy, which the board should not overlook.",
      "Consequently, the roof’s membrane would need protection, and soil is heavy, as a result of the board’s worry about cost.",
      "Meanwhile, the roof’s membrane would need protection, and soil is heavy, a matter that concerns only the engineers.",
      "Sentence 9 gives the reasons behind the worry in sentence 8, so it should confirm that worry. “Instead,” “Consequently,” and “Meanwhile” each assert a contrast, a reversed cause, or no link at all.",
    ],
    [
      "E",
      "Which of the following would most strengthen the claim in sentence 10 that the building can bear the load?",
      "Giving the engineer’s estimate of the roof’s load limit in pounds per square foot and comparing it with the weight of filled raised beds",
      "Naming the engineer and listing the professional licenses that qualify the engineer to judge the strength of roofs",
      "Adding the cost of the engineer’s inspection and explaining how the parents’ association would raise the money to pay it",
      "Describing how raised beds were placed on the roofs of other school buildings and what materials those beds were built from",
      "Sentence 10 claims the building can bear the load, which only a comparison of limit and weight can support. Credentials, inspection costs, and building methods are plausible but do not show the roof can hold the beds.",
    ],
    [
      "O",
      "The writer wants to combine sentences 4 and 5. Which of the following does so most effectively?",
      "A garden would give biology classes something no textbook can: students could track what grows and what fails, and why.",
      "A garden would give biology classes something no textbook can, so students could track what grows and what fails, and why.",
      "A garden would give biology classes something no textbook can, but students could track what grows and what fails, and why.",
      "A garden would give biology classes something no textbook can; and then students could track what grows and what fails, and why.",
      "Sentence 5 explains what sentence 4 promises, so a colon fits. The conjunctions in the other versions suggest a result, a contrast, or an awkward sequence that the ideas do not have.",
    ],
    [
      "S",
      "Which revision of sentences 11 and 12 would best conclude a letter to a board weighing cost against benefit?",
      "The garden would cost the district little and return a great deal: a living laboratory that Alder students could use every day.",
      "The garden would give Alder students a place to learn that no textbook can match, and that is the heart of this proposal.",
      "The board has a chance to do something bold for its students, and I hope its members will approve the garden at the next meeting.",
      "Other districts have already built rooftop gardens with success, so approving this one would put Alder in good company.",
      "A board weighing cost against benefit needs both named in the close. Each other version offers a benefit, an appeal to boldness, or a bandwagon, and none answers the cost question.",
    ],
  ],
);

// ---------------------------------------------------------------- set 2
set(
  "bike-lanes",
  "Room for Two Wheels",
  "A draft of a newspaper column.",
  [
    "[1] Last month, the city council voted down a plan to add protected bike lanes to Harbor Street. [2] Opponents said the lanes would cost too much and carry too few riders. [3] I think they are wrong, and the numbers show it.",
    "[4] When Marlow Avenue added a protected lane in 2021, bike trips on that road tripled within a year. [5] Shop owners, who had feared losing customers, reported that sales stayed steady. [6] Some even said business had gotten better. [7] Harbor Street is longer and busier than Marlow Avenue, so its lane would serve more people.",
    "[8] Of course, a lane takes space, and that space has to come from somewhere. [9] On Harbor Street, it would replace about forty parking spaces out of two hundred. [10] That is a real loss for the drivers who use them. [11] Still, a street’s job is to move people, and a lane that moves hundreds of riders an hour does that better than a row of parked cars. [12] The council should look at the vote again.",
  ],
  [
    [
      "E",
      "Which revision of sentence 6 gives the most precise support for the claim in sentence 5?",
      "In a survey taken a year later, four of the nine shop owners said their sales had risen.",
      "In interviews taken a year later, several shop owners said they were glad the lane had been built along their street.",
      "In a report issued a year later, the city said that bike trips had tripled along Marlow Avenue since the lane opened.",
      "In a survey taken a year later, most shop owners said they expected sales to rise once more people discovered the lane.",
      "Sentence 5 claims sales stayed steady, so only a count of owners reporting on sales supports it. The others report approval, repeat the ridership figure, or give owners’ hopes rather than results.",
    ],
    [
      "O",
      "Sentences 8 and 9 mainly serve to",
      "acknowledge a cost of the proposal before the writer answers it",
      "show that the writer has changed her mind about the lanes",
      "supply data on how many riders would use a Harbor Street lane",
      "concede that the opponents’ main argument was correct",
      "The concession names a real cost, parking, which sentence 11 then answers. It does not signal a change of mind, give ridership data, or accept the opponents’ whole case.",
    ],
    [
      "T",
      "The writer wants sentence 10 to show more sympathy for drivers while keeping her position. Which revision best does so?",
      "Losing those spaces would be a real hardship for some drivers, and the city should plan for it.",
      "That is a real loss for the drivers who use them, but drivers have always had to adapt when streets change.",
      "Drivers who use those spaces would, of course, be inconvenienced, though that cannot be the only consideration here.",
      "Those forty spaces matter greatly to drivers, so the lanes should probably be reconsidered and perhaps abandoned.",
      "The best revision shows sympathy and still holds her position by proposing to plan for the loss. One reply dismisses drivers, one minimizes their loss, and one abandons the writer’s own argument.",
    ],
    [
      "S",
      "Which revision of sentence 3 would best engage readers who agreed with the council’s vote?",
      "I understand why the council balked, but the evidence from nearby streets points the other way.",
      "I understand why the council balked, but a body that ignores the evidence has to answer for it to the voters.",
      "I respect the council’s vote and its right to make it, so I will say only that I hold a different opinion.",
      "Readers who share my view will recognize that the council’s vote ignored what the numbers on nearby streets plainly show.",
      "Readers who agreed with the vote need a respectful concession and a promise of evidence. The others accuse the council, retreat from the argument, or speak only to readers who already agree.",
    ],
    [
      "O",
      "Which revision of sentence 12 follows best from the preceding argument?",
      "A street built to move people deserves a plan that does so; the council should reconsider the Harbor Street lanes.",
      "The council voted on a plan that few residents had seen, and a second vote would give them a fairer chance to weigh in.",
      "Harbor Street already carries many cars, so a protected lane would give riders the safe route that they now lack.",
      "Cities across the country have added lanes like these, and Harbor Street should join them rather than lag behind.",
      "The strongest ending returns to the idea in sentence 11, that a street’s job is to move people, and turns it into a request. The others add a procedural complaint, restate an earlier point, or appeal to what other cities do.",
    ],
  ],
);

// ---------------------------------------------------------------- set 3
set(
  "lighthouse",
  "The Light at Cape Merrow",
  "A draft of a local history article.",
  [
    "[1] For over a century, the lighthouse at Cape Merrow guided ships past a ledge of rock that had wrecked dozens of vessels. [2] It was built in 1858. [3] Its first keeper, Thomas Ingle, tended the lamp for thirty-one years, and his logbooks are now kept at the county historical society.",
    "[4] The logbooks are not exciting reading at first. [5] Most entries record the weather, the oil used, and the hours the light burned. [6] But a pattern emerges. [7] On foggy nights, Ingle’s entries grow longer and more urgent, as if the writing itself kept him awake. [8] In November 1872, he recorded sounding the fog bell for sixty hours, stopping only to refill the lamp.",
    "[9] The light was automated in 1974, and the keepers’ cottage fell into disrepair. [10] Today a volunteer group has restored the cottage and opened the tower to visitors in summer. [11] Climbing the ninety-two steps, a visitor sees the same view of the ledge that Ingle saw. [12] History is important to everyone.",
  ],
  [
    [
      "O",
      "The writer wants to combine sentences 1 and 2. Which of the following does so most effectively?",
      "For over a century, the lighthouse at Cape Merrow, built in 1858, guided ships past a ledge of rock that had wrecked dozens of vessels.",
      "For over a century, the lighthouse at Cape Merrow guided ships past a ledge of rock that had wrecked dozens of vessels, because it was built in 1858.",
      "Built in 1858, a ledge of rock that had wrecked dozens of vessels was guarded for over a century by the lighthouse at Cape Merrow.",
      "The lighthouse at Cape Merrow, which was built in 1858, and which guided ships for over a century, past a ledge of rock that had wrecked dozens of vessels.",
      "The first version folds the date into the sentence without changing its meaning. The others invent a cause, leave a modifier dangling, or produce a fragment.",
    ],
    [
      "E",
      "Which of the following, if added after sentence 8, would best support the claim in sentence 7?",
      "The entry for that night runs to a full page, listing each gust of wind and each distant ship’s lamp.",
      "Ingle was born in a fishing village near the cape and later married the daughter of a ship’s carpenter.",
      "Fog is common along the coast in autumn, when cold water meets warm air.",
      "The fog bell was cast in a foundry in Boston and weighed nearly four hundred pounds.",
      "Sentence 7 claims the entries grow longer and more urgent in fog, so the best support is an entry on a fog night that is fuller and more anxious. The other details are accurate but do not bear on the claim.",
    ],
    [
      "S",
      "Which revision of sentence 12 would best conclude the article?",
      "Standing at the rail, a visitor shares, if only briefly, the long watch that Ingle kept.",
      "Few places in the county preserve the past as well as the lighthouse, and every resident should make the climb once.",
      "Anyone who visits the lighthouse will learn more about history than from reading a book about it.",
      "The tower is open only in summer, so visitors should plan their trips with care.",
      "A conclusion should return to the article’s subject and leave an image rather than a generalization. The first version links the visitor’s view to the keeper’s vigil, which the paragraph has just set up.",
    ],
    [
      "T",
      "In context, “But a pattern emerges” (sentence 6) primarily serves to",
      "signal a turn from the logbooks’ dull surface to a revealing detail beneath it",
      "introduce a counterargument to a claim made earlier by the county historical society about the keeper",
      "summarize the logbooks’ routine record of weather and oil",
      "suggest that Ingle altered his records to hide mistakes",
      "The sentence follows an admission that the logbooks seem dull and leads to the observation about fog nights, so it acts as a pivot. It does not introduce a rebuttal or imply falsification.",
    ],
    [
      "S",
      "Which revision of sentence 4 would best draw in readers who think historical records are dull?",
      "At first glance the logbooks seem dull: page after page of weather and lamp oil.",
      "The logbooks may look dull, but patient readers will be rewarded with one detail that makes the effort worthwhile.",
      "Logbooks are official documents that record the daily operations of a lighthouse, including weather and oil.",
      "Anyone who reads the logbooks will soon find that they are not dull, whatever readers may have assumed.",
      "The best revision grants the readers’ expectation in a vivid, specific phrase and prepares for the turn in sentence 6. The others spoil the reveal, define a term, or contradict the sentence that follows.",
    ],
  ],
);

// ---------------------------------------------------------------- set 4
set(
  "octopus",
  "Eight Arms, Many Minds",
  "A draft of an explanatory article for a science magazine.",
  [
    "[1] An octopus has about five hundred million neurons, roughly as many as a dog. [2] But the surprising fact is where they are. [3] Two-thirds of those neurons sit not in its head but in its arms.",
    "[4] This arrangement lets each arm act with remarkable independence. [5] An arm severed from the body will still recoil from a pinch. [6] In experiments, researchers have watched a single arm explore a crevice and pass food toward the mouth without any signal from the brain. [7] Scientists call this “distributed cognition.”",
    "[8] Distributed cognition is not simply a quirk of anatomy. [9] It solves a problem. [10] An octopus has no skeleton, so its arms can bend at any point, and a central brain could not plan every possible bend. [11] By delegating, the octopus trades some central control for speed and flexibility. [12] Octopuses are very cool animals.",
  ],
  [
    [
      "T",
      "The writer wants to revise sentence 7 to define the term for readers who have not met it. Which revision does so best?",
      "Scientists call this “distributed cognition,” the sharing of a body’s decisions among many parts rather than one center.",
      "Scientists call this “distributed cognition,” the ability of an animal to remember what it has learned across many separate experiences.",
      "Scientists call this “distributed cognition,” the process by which an animal’s brain grows larger as its body takes on more tasks.",
      "Scientists call this “distributed cognition,” a phrase first used to describe the way octopuses hunt prey in the wild.",
      "A definition must state the idea in plain words: decisions shared among parts. The others define the term as memory, brain growth, or a hunting behavior, none of which the passage describes.",
    ],
    [
      "O",
      "Sentence 9 (“It solves a problem.”) primarily functions to",
      "turn from describing the arrangement to explaining its purpose",
      "introduce a rival theory about why the octopus has so many neurons",
      "give a further example of how independently an arm can act",
      "restate the claim made in the opening paragraph about neurons",
      "The short sentence announces that the lines after it will say why the arrangement exists. It does not introduce a rival theory, add another example, or repeat the opening claim.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 5, would best support the claim in sentence 4?",
      "Such an arm may even reach for food placed near it, though its link to the brain has been cut.",
      "An octopus’s arms are lined with suckers that can taste what they touch, which helps them find food in dark crevices.",
      "Octopuses can change their skin color in less than a second, matching the rocks, sand, and coral around them.",
      "The arms of an octopus can bend at any point, which is why the animal can squeeze through gaps no larger than its eye.",
      "The claim is that arms act independently, so the best addition shows an arm acting with no help from the brain. The others describe taste, camouflage, and flexibility, which are true but not independence.",
    ],
    [
      "S",
      "Which revision of sentence 12 best fits the tone and purpose of the passage?",
      "The octopus, in short, thinks with its whole body, a design that rewards flexibility over control.",
      "The octopus, in short, is among the most intelligent animals in the sea, and scientists still have much to learn about it.",
      "The octopus, in short, remains a mystery, for no one yet knows exactly how its arms and its brain share the work.",
      "The octopus, in short, is a clever hunter, a design that its arms make easy by reaching into every crevice.",
      "The passage explains one design for general readers, so the close should sum up that point precisely. The others widen to intelligence in general, undercut the explanation with mystery, or shift to hunting.",
    ],
    [
      "O",
      "Which sentence, if inserted between sentences 10 and 11, would best connect the reasoning?",
      "A single plan for every possible bend would take far too long for any one center to compute.",
      "Because the octopus’s brain is small, it cannot store enough memories to guide the arms through new surroundings.",
      "An octopus uses its arms to grasp prey, climb rocks, and explore, so they must be strong as well as flexible.",
      "A skeleton would limit the arms to a few motions, which is why the octopus gave up its bones long ago in its history.",
      "Sentence 10 states the problem and sentence 11 the solution, so the missing step is why one center cannot plan every bend. The others invent a memory limit, add arm uses, or reverse the evolutionary cause.",
    ],
  ],
);

// ---------------------------------------------------------------- set 5
set(
  "bakery",
  "Four A.M. at Delmar’s",
  "A draft of a profile for a city magazine.",
  [
    "[1] At four in the morning, the only lit window on Pine Street belongs to Delmar’s Bakery. [2] Inside, Rosa Delmar is already shaping loaves. [3] She has done this six days a week for twenty-six years.",
    "[4] Her bread is known across the city for its crust, which crackles when broken. [5] Delmar learned the method from her grandfather in Oaxaca, who baked in a wood-fired oven. [6] She replaced the wood with gas but kept everything else: the slow rise, the high heat, the steam. [7] “The oven is not the secret,” she says. [8] “The patience is.”",
    "[9] Patience is expensive, though. [10] Flour prices have climbed, and a slow-rising loaf ties up an oven for longer than a fast one. [11] Delmar’s shop makes less money per loaf than the supermarket down the road. [12] Yet she has never shortened the rise. [13] Her customers, she says, would taste the difference. [14] Her customers are mostly people who grew up nearby.",
  ],
  [
    [
      "O",
      "Which revision of sentence 14 best develops the point made in sentence 13?",
      "Many of them grew up on her loaves and can tell when bread has been hurried.",
      "Many of them grew up in the neighborhood and still live within a few blocks of the shop.",
      "Many of them come early, before work, to buy bread while it is still warm from the oven.",
      "Many of them compare her prices with those at the supermarket and still choose to come back.",
      "Sentence 13 says customers would notice a shorter rise, so the best follow-up explains why they could. The others describe where customers live, what else they buy, or who shops elsewhere.",
    ],
    [
      "T",
      "In context, “Patience is expensive, though” (sentence 9) primarily serves to",
      "echo Delmar’s words in order to introduce a complication",
      "restate her quotation to emphasize that her method is worth its price",
      "criticize Delmar for charging more than the supermarket does",
      "begin the comparison between her shop and the supermarket down the road",
      "The sentence repeats the key word from her quotation and then adds “though,” turning from the value of patience to its cost. It is not a criticism and does not yet make the comparison in sentence 11.",
    ],
    [
      "E",
      "The writer includes Delmar’s direct quotation in sentences 7 and 8 mainly to",
      "let the subject state in her own words what she values most about her craft",
      "give measurable proof of how long a slow-rising loaf stays in the oven",
      "show that Delmar disagrees with her grandfather about the oven",
      "provide an expert’s judgment of the shop’s bread",
      "A quotation in a profile gives the subject’s own voice and priorities. These lines offer no measurements, no dispute with the grandfather, and no outside expert.",
    ],
    [
      "S",
      "Which revision of sentence 1 would best capture readers’ attention at the opening of a profile?",
      "On Pine Street at four in the morning, one window glows: Delmar’s Bakery, where the day’s bread is already rising.",
      "At four in the morning, Delmar’s Bakery on Pine Street is open, and Rosa Delmar has already begun her day’s work.",
      "Long before the sun rises on Pine Street, Rosa Delmar has been up for hours, working harder than most of her neighbors will all day.",
      "Delmar’s Bakery, a family business on Pine Street, has served the neighborhood for twenty-six years and is known for its bread.",
      "A profile’s opening should create a scene and hint at the subject. The first revision supplies an image; the others state facts flatly, compare people unfairly, or summarize the shop like an encyclopedia entry.",
    ],
    [
      "O",
      "Which revision of sentence 6 shows most clearly the relationship between what Delmar changed and what she kept?",
      "She traded the wood for gas but kept everything else: the slow rise, the high heat, the steam.",
      "She replaced the wood with gas, but she kept everything else the same, and that included the slow rise and the high heat and the steam.",
      "Having replaced the wood with gas, the slow rise, the high heat, and the steam were kept by her.",
      "She replaced the wood with gas; however, everything else: the slow rise, the high heat, the steam, was kept.",
      "The best version sets the change against what stayed in one clear sentence. The others pile up conjunctions, leave a dangling modifier, or misuse a colon and commas.",
    ],
  ],
);

// ---------------------------------------------------------------- set 6
set(
  "float",
  "Learning to Float",
  "A draft of a personal essay.",
  [
    "[1] I was nine the summer my father decided I would learn to swim. [2] He drove me to the municipal pool every morning at seven, when the water was still and the lifeguards were still yawning. [3] I hated it.",
    "[4] The trouble was not the water itself but what I believed about it. [5] I thought that to stay afloat I had to fight, kicking and flailing and gasping. [6] My instructor, a patient woman named Ms. Okafor, told me to do the opposite. [7] “Lie back,” she said. [8] “The water will hold you if you let it.” [9] I did not believe her.",
    "[10] On the ninth day, exhausted, I stopped fighting. [11] My ears filled with the muffled hum of the pool, and the ceiling lights swam above me. [12] I was floating. [13] It was the first time I understood that effort and success are not always the same thing. [14] Swimming is a useful skill.",
  ],
  [
    [
      "S",
      "Which revision of sentence 3 best prepares readers for the second paragraph?",
      "I hated every minute of it, though my reasons had little to do with the water.",
      "I hated it for reasons that were easy to explain: the water was cold, the hour was early, and the lifeguards were bored.",
      "I hated it so much that I begged my father to let me quit by the end of the first week.",
      "I hated it, as many children hate their first lessons in something they will one day be good at.",
      "The next paragraph says the trouble was belief, not water, so the best revision hints at that. The others blame the water, add an unsupported plea, or generalize about children.",
    ],
    [
      "T",
      "The quotation in sentences 7 and 8 mainly serves to",
      "give the instructor’s advice in her own voice, setting up the reversal that follows",
      "show that the narrator has begun to trust the instructor and is ready to follow her advice",
      "define floating with the technical terms a swimming teacher would use",
      "suggest that Ms. Okafor disagrees with the narrator’s father about how to teach",
      "The quotation gives the key advice in the instructor’s voice, and sentence 9 shows the narrator not yet accepting it. Nothing in the lines shows trust, defines floating, or sets teacher against father.",
    ],
    [
      "O",
      "Which revision of sentence 10 best shows both the timing and the cause of the change?",
      "On the ninth day, too tired to fight any longer, I stopped.",
      "On the ninth day, so I stopped fighting, I was exhausted.",
      "On the ninth day, exhausted. I stopped fighting.",
      "Because the ninth day came, I stopped fighting, being exhausted.",
      "The first revision places the time first, gives exhaustion as the reason, and keeps the sentence complete. The others reverse the logic, create a fragment, or invent a cause in the day itself.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 12, would best convey the new sensation?",
      "My arms, which had ached for nine days, drifted outward as if they belonged to the water.",
      "I felt happy and proud, because after so many mornings I had finally learned something difficult.",
      "Floating is easier than swimming laps, which asks far more of a beginner’s arms and breath.",
      "Many children learn to float within a few lessons, so my nine days were not unusual.",
      "A personal essay shows experience through concrete detail. The first sentence adds a physical image that matches the surrender described; the others tell the feeling, compare skills, or generalize.",
    ],
    [
      "S",
      "Which revision of sentence 14 would best conclude the essay?",
      "Years later, when I am afraid of something, I still hear Ms. Okafor telling me to lie back and let the water hold me.",
      "Swimming is a useful skill that I was glad to learn, and I hope that children everywhere get the chance to try it.",
      "I still swim at the municipal pool every summer, though I rarely go in the early morning anymore.",
      "My father was proud of me that morning, and he told every one of his friends about it before the week was over.",
      "The essay’s point is that effort and success differ, so a closing that carries the lesson beyond the pool fits best. The others stay with general advice or minor facts.",
    ],
  ],
);

// ---------------------------------------------------------------- set 7
set(
  "bus-fares",
  "Fares and Fairness",
  "A draft of a newspaper editorial.",
  [
    "[1] The city transit board will vote Tuesday on a proposal to raise bus fares from $2.00 to $2.50. [2] Board members argue that the increase is needed to close a budget gap of $3 million. [3] That gap is real. [4] But the fare increase is the wrong way to close it.",
    "[5] Riders of city buses are not a random sample of the population. [6] According to the board’s own survey, 61 percent earn less than $30,000 a year. [7] For a worker who rides twice a day, five days a week, an extra fifty cents each ride adds up to more than $250 a year. [8] That is a lot of money to people with little of it.",
    "[9] The board could close the gap in other ways. [10] It could reduce service on the lowest-ridership routes, or it could seek state funds that have gone unrequested for two years. [11] Either choice would be less harsh to those who rely on the buses. [12] The board should reject the increase.",
  ],
  [
    [
      "E",
      "Which revision of sentence 8 most effectively completes the point of the second paragraph?",
      "For someone earning $30,000, that is nearly one percent of a year’s income, spent only on getting to work.",
      "For a rider earning less than $30,000, that is roughly the cost of a month of groceries for one person.",
      "That increase is larger than the board’s own survey suggests riders can bear, so the board should delay the vote.",
      "Higher fares would bring in about $3 million, which is the amount that the board says it needs to close its gap.",
      "Sentence 7 gives a yearly sum, so the best follow-up measures it against the income in sentence 6. The others add an unsupported comparison, claim more than the data show, or argue the board’s side.",
    ],
    [
      "O",
      "Sentence 3 (“That gap is real.”) primarily functions to",
      "concede a point in the board’s argument before the writer disputes its conclusion",
      "introduce evidence that the budget gap is larger than the board has reported",
      "begin the writer’s case by questioning the board’s motives",
      "argue that the budget gap is not a serious problem for the city",
      "The writer grants that the deficit exists and then, in sentence 4, argues against the proposed remedy. The sentence neither offers evidence for the writer nor attacks the survey or introduces the state funds.",
    ],
    [
      "S",
      "Which revision of sentence 10 best suits board members who will read the editorial before voting?",
      "It could trim service on the lowest-ridership routes or apply for the state funds that have sat unrequested for two years.",
      "It could cut some routes, and it could also try asking the state for money, which is something that the board has not yet done.",
      "It could trim service on routes that few people ride, and it could ask the state for money, since the state owes riders that much.",
      "It could close the lowest-ridership routes entirely and find money in the state budget, as other transit boards have done.",
      "For decision-makers, the best revision is specific and respectful, naming two actions in parallel form. The others are vague, wordy, or presumptuous.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 11, would best acknowledge a likely objection?",
      "Cutting service has costs of its own, but they fall on routes few people use, while a higher fare falls on every rider.",
      "Some riders may prefer a higher fare to losing a route, and the board should survey them before it votes on either choice.",
      "Cutting service would save money quickly, which is why many transit boards have chosen to do it in the past.",
      "Riders who depend on the lowest-ridership routes would be hurt most, and the board should consider them as well.",
      "Readers will ask whether cutting routes is kinder, so the best addition answers with a direct comparison. The others hand the objection to the board, bolster the other side, or raise a harm without answering it.",
    ],
    [
      "T",
      "Which revision of sentence 12 is most forceful and concise?",
      "The board should vote no, and then find the money elsewhere.",
      "In my opinion, the board should probably reject the increase, I think.",
      "The increase should be rejected by the board so as to be fair.",
      "It would be great if the board could consider rejecting the increase.",
      "A closing call to action works best in the active voice and with a concrete next step. The others hedge, repeat themselves, or use the passive or tentative phrasing.",
    ],
  ],
);

// ---------------------------------------------------------------- set 8
set(
  "library-hours",
  "Open Until Nine",
  "A draft of a letter to the editor.",
  [
    "[1] I was shocked and honestly pretty upset to read that the Eastgate branch library will close at five o’clock on weekdays beginning in January. [2] The change, according to the library director, will save $40,000 a year. [3] I understand the need to save money. [4] But I believe it will cost the community more than it saves.",
    "[5] Consider who uses the library after five. [6] They are people who work during the day: the home health aide who needs the computer to file paperwork, the teenager who studies there because her apartment is crowded. [7] A 2022 survey by the library itself found that 43 percent of evening visitors had no internet at home. [8] Those visitors will simply have nowhere to go.",
    "[9] The director has said that online services will fill the gap. [10] Online services, though, are only useful to people who can get online. [11] I urge the library board to keep the doors open until nine, at least three evenings a week. [12] A library that closes when its patrons are free is a library for no one.",
  ],
  [
    [
      "T",
      "Which revision of sentence 1 best suits the formal context of a letter to the editor?",
      "I was dismayed to read that the Eastgate branch library will close at five o’clock on weekdays beginning in January.",
      "I was really bummed out when I heard the Eastgate branch library will be closing at five o’clock on weekdays starting in January.",
      "It is a shame that the library will be closed at five o’clock on weekdays beginning in January, in my view.",
      "Everyone should be upset that the Eastgate branch library will close at five o’clock on weekdays starting in January.",
      "A public letter calls for a measured, formal register. The first revision keeps feeling while dropping the slang and the intensifiers; the others stay casual, hedge, or tell readers how to feel.",
    ],
    [
      "E",
      "Which revision of sentence 8 most effectively connects the data to the claim in sentence 4?",
      "For them, an early closing means losing their only internet access during the hours when they can use it.",
      "For them, an early closing is an inconvenience, and the library should consider whether it could open earlier in the morning instead.",
      "That is nearly half of the evening visitors, which suggests that the library should add more computers in the evening.",
      "Those figures are from 2022, and the library should measure how many visitors are still without internet before it decides.",
      "Sentence 7’s statistic matters for what it implies about those visitors, so the best revision draws that implication. The others minimize it, draw the wrong lesson, or undermine the writer’s own evidence.",
    ],
    [
      "O",
      "Sentence 10 primarily serves to",
      "rebut the director’s claim by exposing a flaw in its premise",
      "grant the director’s claim and then propose a small adjustment to it",
      "support the director’s claim with a statistic about home internet use",
      "shift the discussion from the library’s closing hours to its online budget",
      "The director’s claim assumes patrons can use online services, and sentence 10 answers that this holds only for people who are already online. It is neither agreement nor new data.",
    ],
    [
      "S",
      "Which revision of sentence 11 best addresses the library board?",
      "I urge the board to keep the Eastgate doors open until nine, at least three evenings a week, a modest cost for a service no one else provides.",
      "I urge the library board to restore evening hours at Eastgate, which would show the community that its needs matter more than its budget.",
      "I urge the board to keep the Eastgate doors open until nine, or to expect the community to remember this decision at the next election.",
      "I urge the board to reconsider, since a library that closes at five fails the very people who depend on it most.",
      "To persuade a board, the writer should make a specific request and tie it to cost and necessity. The others moralize, threaten, or call for reconsideration without saying what the board should do.",
    ],
    [
      "O",
      "Which revision of the opening clause of sentence 6 best fits the examples that follow it?",
      "They are people whose days are already full of work or school:",
      "They are people who work long hours during the day:",
      "They are mostly adults who hold full-time jobs and cannot visit earlier:",
      "They are people who cannot afford to buy books of their own:",
      "One example is a teenager who studies, not someone who works, so “work during the day” does not cover the list. “Days already full of work or school” fits both examples; the others are too narrow or add an unsupported claim.",
    ],
  ],
);

// ---------------------------------------------------------------- set 9
set(
  "bird-glass",
  "Glass Is Invisible to Birds",
  "A draft of a post for a conservation group’s blog.",
  [
    "[1] Every year, hundreds of millions of birds in North America die after flying into windows. [2] Birds do not see glass the way we do. [3] A clear pane reflects the sky and trees, or lets them show through, and a bird flying toward either image sees open space where there is a wall.",
    "[4] Many people assume the problem belongs to skyscrapers in big cities. [5] In fact, the largest share of deaths happens at low-rise buildings and houses. [6] Researchers estimate that homes account for nearly half of all collisions, simply because there are so many of them. [7] A single skyscraper may kill more birds than a single house, but houses outnumber skyscrapers by thousands to one.",
    "[8] The solutions are cheap. [9] Patterns on the outside of the glass, spaced no more than two inches apart, make the pane visible to birds. [10] Decals, tape, and cord curtains all work. [11] Moving a feeder to within three feet of the window also helps, because a bird that takes off from so near cannot build up enough speed to be hurt. [12] Anyone who owns a window can help.",
  ],
  [
    [
      "E",
      "Which sentence, if added after sentence 6, would best support the claim about homes?",
      "Each house may cause only a few collisions a year, but those few add up across the millions of houses in the country.",
      "Skyscrapers, with their large mirrored faces, are especially dangerous to birds that migrate at night in the spring and fall.",
      "Many homeowners are unaware that their windows pose any danger, so they have not taken steps to prevent collisions.",
      "Researchers counted collisions at homes in three states, and the number at each house was small compared with the number at a tall tower.",
      "The claim is that houses account for many deaths through sheer number, so the best support explains how small per-house totals add up. The others return to skyscrapers, describe awareness, or offer a comparison that works against the claim.",
    ],
    [
      "O",
      "Which revision of sentence 3 most clearly shows the cause-and-effect relationship?",
      "A clear pane either reflects the sky and trees or lets them show through, so a bird flying at it sees open space where there is a wall.",
      "A clear pane reflects sky and trees, or shows them through, and so a bird flying toward it sees both open space and a wall at the same time.",
      "A clear pane reflects sky and trees, or shows them through, and so a bird sees open space and a wall.",
      "Because a clear pane is made of glass, birds fly at it, reflecting the sky and the trees.",
      "The first version keeps the reflection and the bird’s mistaken view in the right order, joined by “so.” The others garble the sequence or attach the participle to the wrong subject.",
    ],
    [
      "S",
      "Which revision of sentence 12 would best motivate the blog’s general readers to act?",
      "If you own a window, you can make it safe for birds this weekend with a roll of tape.",
      "Anyone who owns a window can help, if they happen to want to and have a few free minutes this month.",
      "Every window owner has a duty to make the glass safe, and those who do nothing share the blame for each death.",
      "Cities and builders should be required to install bird-safe glass, and homeowners should urge their leaders to act.",
      "A blog audience responds to a specific, easy step they can take themselves. The first revision gives one; the others are vague, scolding, or shift the responsibility to government.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 9, would best explain why the spacing matters?",
      "Small birds will try to fly through any gap that looks big enough to fit through, so closely spaced marks read as a solid surface.",
      "Wide spacing would require too many decals to be practical, so most homeowners prefer a closer pattern.",
      "Birds learn to avoid patterns after one collision, so the marks need only be visible to birds that have already been hurt.",
      "Closely spaced marks are easier for people to see too, which means the glass looks more attractive from outside the house.",
      "The spacing in sentence 9 only matters if birds treat wide gaps as passable, so the best addition states that reasoning. The others give a practical reason, a false claim about learning, or an appearance point.",
    ],
    [
      "T",
      "Which revision of sentence 11 is most concise and clear?",
      "Moving a feeder to within three feet of a window also helps, because a bird taking off so near cannot build up enough speed to be hurt.",
      "Placing a feeder so that it is within three feet of the window is another thing that also helps, because of the fact that a bird that takes off from so near cannot build up enough speed.",
      "A feeder moved to within three feet of the window helps, a bird that takes off cannot build up speed.",
      "It also helps to move a feeder within three feet of a window, which is near to the window.",
      "The best revision trims wording without losing the cause of the benefit. The others pad the sentence, splice two clauses with a comma, or add a redundant phrase.",
    ],
  ],
);

// ---------------------------------------------------------------- set 10
set(
  "audio-guide",
  "Listening to the Gallery",
  "A draft of a review for a regional newspaper.",
  [
    "[1] When the Harcourt Museum introduced a new audio guide last spring, the director called it “a conversation with the collection.” [2] After a visit, I would call it something more modest: a pleasant lecture. [3] The guide is well made and often interesting, but it asks visitors to listen far more than to look.",
    "[4] Take the gallery of Dutch still lifes. [5] The audio guide spends ninety seconds on one painting of a lemon and a knife. [6] It describes the artist’s technique, the history of the lemon trade, and the symbolism of peeled fruit. [7] By the end, I had learned a great deal and had not looked at the painting once. [8] The guide never told me where to look.",
    "[9] A better guide would pause. [10] It would say, “Look at the light on the knife,” and then fall silent for ten seconds. [11] The best museum experiences are the ones in which attention is directed, not replaced. [12] The Harcourt’s guide could be that experience with a few small changes.",
  ],
  [
    [
      "E",
      "Which revision of sentence 7 best shows the problem the writer describes?",
      "Ninety seconds in, I could have recited the history of the lemon trade but could not have described the painting’s colors.",
      "Ninety seconds in, I was impressed by how much the guide knew about the lemon trade and its place in Dutch history.",
      "Ninety seconds in, I had learned far more about the painting than I would have by reading the wall label.",
      "Ninety seconds in, I felt that the guide had talked too long and I wanted to move on to another gallery.",
      "The writer’s complaint is that listening replaced looking, so the best revision gives concrete proof of that trade. The others praise the guide, accept its approach, or complain of boredom instead.",
    ],
    [
      "T",
      "In sentence 2, “a pleasant lecture” is best described as",
      "a deliberate understatement that scales the director’s claim down",
      "a straightforward statement of the writer’s dislike for the guide",
      "a hyperbole that mocks the director’s phrase",
      "a metaphor suggesting that the guide is boring and should be discarded",
      "Set against the director’s lofty “conversation,” the modest phrase deflates the claim with mild, ironic restraint. It is not a flat statement of dislike, an exaggeration, or a metaphor for tedium.",
    ],
    [
      "S",
      "Which revision of sentence 12 best concludes the review for readers that include museum staff?",
      "With a few pauses and prompts to look, the Harcourt’s guide could offer exactly that experience.",
      "The Harcourt’s guide is a missed opportunity, and until the museum rebuilds it from the start, visitors should save their money.",
      "Overall, I rate the guide three stars out of five, and I recommend it to anyone who enjoys a spoken history of art.",
      "Other museums have built better guides, and the Harcourt should study them before it spends more on its own.",
      "The review is critical but constructive, so the closing should offer a practical, hopeful path the staff can act on. The others are harsh, formulaic, or compare without suggesting a specific change.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 10, would best connect the example to sentence 11?",
      "In that silence, the visitor, not the narrator, does the noticing.",
      "Ten seconds may feel long in a quiet gallery, but visitors will adjust to the pause after a few paintings.",
      "Some visitors may prefer to be told what to see, and the guide could offer them a longer version.",
      "The Dutch painters were famous for their handling of light, which is why the knife in this painting shines.",
      "Sentence 11 says attention should be directed, not replaced; the best addition names what the pause accomplishes. The others raise side issues or minor remarks.",
    ],
    [
      "O",
      "In context, sentence 11 functions primarily as",
      "a general principle that follows from the example and prepares for the conclusion",
      "evidence for the claim in sentence 6 that the guide describes technique and symbolism",
      "a rebuttal of the director’s statement that the guide is a conversation",
      "a transition to a new complaint about the museum’s ticket prices",
      "The sentence states a broader idea drawn from the proposed pause and leads into the closing recommendation. It is not evidence for sentence 6, a rebuttal, or a change of subject.",
    ],
  ],
);

// ---------------------------------------------------------------- set 11
set(
  "homework",
  "Less Homework, More Learning",
  "A draft of an op-ed by a high school student.",
  [
    "[1] At Westbrook High School, the average junior reports spending three hours on homework each night. [2] Teachers assign it in good faith, believing that practice builds mastery. [3] I do not doubt their intentions. [4] But beyond a certain point, homework stops teaching and starts taking.",
    "[5] Research on homework has found that its benefits level off. [6] Students who did about an hour of work a night scored about as well as those who did far more. [7] Meanwhile, the students doing more reported less sleep and more stress. [8] Education should not make students unhealthy.",
    "[9] I propose a cap of ninety minutes per night, set by the school and shared among a student’s teachers. [10] Teachers would have to choose which problems matter most. [11] That would be a gain, not a loss, since a short, well-chosen set of problems often teaches more than a long, repetitive one. [12] Students would sleep more, and they would still learn.",
  ],
  [
    [
      "E",
      "Which revision of sentence 5 would best strengthen the credibility of the evidence?",
      "A review of dozens of studies, published in a national education journal, found that homework’s benefits level off.",
      "Research on homework, which many teachers and professors in many places have studied, has found that its benefits level off.",
      "Some experts have said that homework’s benefits are not as large as people think.",
      "According to common knowledge, homework’s benefits level off after a while.",
      "Readers trust evidence they can place, so the best revision names the kind and source of the research. The others point vaguely to “many people,” unnamed experts, or common knowledge.",
    ],
    [
      "T",
      "Which revision of sentence 8 best connects the evidence to the writer’s argument?",
      "Learning that costs students their sleep and health undercuts its own purpose.",
      "Sleep is essential to a student’s health, and schools have a responsibility to protect it above all else.",
      "Stress and lack of sleep are widespread among teenagers, and homework is only one of many causes.",
      "Students who sleep less may still earn good grades, but they pay for those grades in other ways.",
      "The best sentence draws a conclusion from sentence 7 and ties it to the purpose of school. The others overstate the school’s duty, undercut the writer’s own point, or concede part of it.",
    ],
    [
      "S",
      "Which revision of sentence 10 would best anticipate the concerns of teachers reading the op-ed?",
      "Teachers would not lose rigor; they would simply choose the problems that matter most.",
      "Teachers would gain time to give better feedback, which is what most of them say they would like to do.",
      "Teachers who feel the cap is too low could ask the principal for exceptions on particular nights.",
      "Teachers would have to choose which problems matter most, and some would not like that.",
      "To win over teachers, the writer should respect their aims and show the cap preserves rigor. The others sound dismissive, deflect, or highlight a drawback.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 11, would best support the writer’s claim?",
      "In one district that adopted a similar limit, test scores held steady while students reported forty more minutes of sleep a night.",
      "In one district that adopted a similar limit, students said they felt less stressed and more positive about school.",
      "In one district that adopted a similar limit, teachers said they preferred the shorter assignments because they were quicker to grade.",
      "In one district that adopted a similar limit, students spent the extra time on sports, jobs, and other activities outside school.",
      "The claim is that a shorter set can teach as well, so the best support is a result showing that scores held steady under a cap. The others report feelings, grading convenience, or how the time was spent.",
    ],
    [
      "O",
      "If sentence 2 were deleted, the paragraph would primarily lose",
      "a concession that shows teachers’ good faith and makes the writer’s critique fairer",
      "evidence that supports the writer’s proposed cap on the number of minutes of homework",
      "a digression that distracts from the paragraph’s focus",
      "a definition of a term used later in the passage",
      "Sentences 2 and 3 grant teachers’ good intentions before sentence 4 turns to the problem. Removing the concession would make the critique read as harsher, not remove evidence or a definition.",
    ],
  ],
);

// ---------------------------------------------------------------- set 12
set(
  "marsh",
  "Why the Marsh Matters",
  "A draft of an appeal for a conservation group’s newsletter.",
  [
    "[1] Drive along Route 9 in late April and you will see a stretch of tall grass and standing water that most drivers never notice. [2] That is Pelham Marsh, and it is one of the last tidal wetlands on the bay. [3] It is also in danger.",
    "[4] A marsh does quiet work. [5] Its grasses slow floodwater and filter pollution before it reaches the bay. [6] Its mud is home to crabs and young fish that later feed larger fish and the people who catch them. [7] During last October’s storm, the homes behind the marsh stayed dry while homes a mile north took on water. [8] Marshes are really important ecosystems.",
    "[9] A developer has proposed filling in forty acres of the marsh for a parking lot. [10] The county planning board will hear public comments on March 12. [11] We are asking every member to write or to attend. [12] Please make your voice heard, because the marsh cannot speak for itself.",
  ],
  [
    [
      "T",
      "Which revision of sentence 8 best fits the tone and detail of the paragraph?",
      "The marsh, in other words, works as a floodwall, a water filter, and a nursery at no cost to anyone.",
      "The marsh, in other words, is an ecosystem of great importance, and scientists have studied it for decades.",
      "The marsh, in other words, deserves our protection, and we should all be grateful that it has survived this long.",
      "The marsh, in other words, is one of many wetlands that are vital to the health of the bay and the creatures that live there.",
      "The paragraph lists concrete jobs the marsh performs, so the best close gathers them in vivid, parallel terms. The others use general praise, moralize, or widen to wetlands as a whole.",
    ],
    [
      "O",
      "Sentence 7 primarily serves to",
      "offer a recent local example of the marsh’s protective role",
      "introduce the developer’s plan to fill in forty acres of the marsh",
      "give a history of storms along the bay",
      "provide a counterexample to the claim in sentence 5",
      "After describing what marsh grasses do in the abstract, the sentence shows it with a recent, local event: homes behind the marsh stayed dry. It neither introduces the plan nor contradicts sentence 5.",
    ],
    [
      "S",
      "Which revision of sentence 11 would be most effective in a newsletter that seeks action from its members?",
      "We are asking every member to write to the board before March 12 or to attend the hearing; a sample letter is enclosed.",
      "We are asking every member to write to the board or to attend the hearing, because every voice counts in a decision this large.",
      "We are asking every member to speak up for the marsh in whatever way feels right, whether by letter, call, or conversation.",
      "We are asking every member to join us at the hearing on March 12, and we hope the room will be full of people who care.",
      "An appeal for action works best when it names the deadline, the audience, and an easy first step. The others omit the date, leave the action open, or offer only one option with no help.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 3, would best support the claim that the marsh is in danger?",
      "Since 1950, more than half of the bay’s tidal wetlands have been drained or filled for building.",
      "Pelham Marsh has been a stop for migrating birds along the Atlantic coast for as long as anyone can remember.",
      "Many local fishers say that the crabs they catch each autumn come from the muddy channels of the marsh.",
      "Wetlands elsewhere along the coast are protected by law, and several states have set aside land to preserve them.",
      "A claim of danger is best supported by evidence of loss. The others show the marsh’s value or describe protections elsewhere, which do not show that this marsh is threatened.",
    ],
    [
      "O",
      "Which revision of sentence 12 provides the strongest conclusion?",
      "The marsh has protected us quietly for generations; on March 12, it needs us to speak up.",
      "Please make your voice heard on March 12, because the marsh cannot speak for itself, and that is why it needs you.",
      "Marshes like Pelham will continue to be destroyed unless residents make their concerns known to the county.",
      "If the marsh is filled, the county will have only itself to blame for the next storm, and we will remind it.",
      "The strongest close returns to the idea of the marsh’s quiet work and links it to a specific date and action. The others repeat, speak vaguely, or assign blame.",
    ],
  ],
);

// ---------------------------------------------------------------- set 13
set(
  "typewriter",
  "The Underwood",
  "A draft of a personal essay.",
  [
    "[1] When my grandmother died, she left me her typewriter, a heavy gray Underwood with a ribbon so dry it printed in ghosts. [2] I had no use for it. [3] I took it home anyway and set it on the kitchen table, where it sat for a month.",
    "[4] One evening, with a deadline looming and my laptop dead, I rolled in a sheet of paper. [5] The first line came slowly. [6] Every key had to be struck with intention, and mistakes could not be deleted, only crossed out. [7] To my surprise, I found myself thinking before I typed. [8] The sentences that came were shorter and plainer than my usual ones.",
    "[9] I still write most of my work on a computer. [10] But when I get stuck, I go back to the Underwood. [11] It is a good machine. [12] It reminds me that the point of writing is not to produce words quickly but to find the right ones.",
  ],
  [
    [
      "T",
      "Which revision of sentence 11 best moves the essay from description to idea?",
      "The Underwood does not make writing easier; it makes me slower, which is exactly what I need.",
      "The Underwood is a better tool for serious writing than any computer, and I recommend one to every writer.",
      "The Underwood is a reminder of my grandmother, and using it keeps her close to me whenever I work.",
      "The Underwood is slower than a laptop, and I would not use it for anything but short pieces.",
      "Sentence 12 says the point is to find the right words, so the best transition states how the machine helps with that. The others overclaim, turn to the grandmother, or contradict the essay’s point.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 8, would best support the claim made in sentence 7?",
      "My habit of typing a paragraph and then rewriting it twice gave way to writing each sentence once, carefully.",
      "The machine made a loud, rhythmic clatter that filled the kitchen and echoed down the hall late into the evening while I worked.",
      "I finished the assignment two days before it was due.",
      "The paper I used was thick and cream-colored, left over from my grandmother’s desk.",
      "The claim is that the writer thought before typing, so the best support shows a changed process. The other details are vivid or pleasant but do not show thinking.",
    ],
    [
      "O",
      "Which of the following combines sentences 2 and 3 most effectively?",
      "Although I had no use for it, I took it home and set it on the kitchen table, where it sat for a month.",
      "I had no use for it, and I took it home anyway and set it on the kitchen table, and it sat for a month.",
      "I had no use for it, taking it home anyway, and it sat on the kitchen table for a month.",
      "Since I had no use for it, I took it home anyway, setting it on the kitchen table where it sat for a month.",
      "“Although” expresses the contrast between having no use for the machine and taking it home. The other versions pile up “and,” leave the sentence awkward, or use “since,” which reverses the logic.",
    ],
    [
      "S",
      "Which sentence, if added after sentence 3, would best give readers the emotional context for the essay?",
      "I could not bring myself to throw out the last thing she had touched every day.",
      "My grandmother had typed her letters, her recipes, and her grocery lists on that machine for more than forty years.",
      "Typewriters were once common in offices, schools, and homes across the country, and many people still collect them.",
      "The Underwood weighs nearly thirty pounds, so carrying it home took some effort that afternoon.",
      "A personal essay needs the writer’s feelings to explain why the object matters. The others give accurate background but no emotional reason.",
    ],
    [
      "O",
      "In context, sentences 9 and 10 mainly serve to",
      "acknowledge the computer’s continuing role while introducing the typewriter’s special use",
      "reject the computer as unfit for serious writing and recommend the typewriter instead",
      "supply evidence for the claim in sentence 8 that the sentences grew shorter",
      "summarize the events of the first paragraph before moving to the conclusion",
      "The sentences concede that the writer mostly uses a computer and then say when the Underwood helps, which sets up the reflection in sentence 12. They do not reject the computer or restate earlier events.",
    ],
  ],
);

// ---------------------------------------------------------------- set 14
set(
  "dam-removal",
  "When a Dam Comes Down",
  "A draft of an explanatory feature.",
  [
    "[1] In 2011, work crews began to remove the Calder Dam from the Calder River. [2] The dam, built in 1912 to power a mill, had not generated electricity in decades. [3] It had, however, blocked the river for ninety-nine years. [4] Fish that once traveled upstream to spawn found a concrete wall.",
    "[5] Within two years of the removal, salmon were spawning above the old dam site. [6] Gravel that had piled up behind the wall spread downstream, building new beds where eggs could hatch. [7] Insects, which feed on the same gravel and nourish the fish, returned as well. [8] Dams are bad for rivers.",
    "[9] Not every dam should come down. [10] Some provide drinking water, power, or flood control that communities need. [11] But many of the country’s dams are old, and the cost of repairing them can exceed the value of what they do. [12] When that happens, removing a dam may be the most sensible choice.",
  ],
  [
    [
      "E",
      "Which revision of sentence 8 best fits the evidence in the second paragraph?",
      "The Calder’s recovery shows that a river can rebuild itself quickly once an unused barrier is gone.",
      "The Calder’s recovery shows that every dam in the country should be removed so that rivers can return to their natural state.",
      "Salmon are among the most valuable fish in the region, and their return will help local fishers and restaurants.",
      "The Calder’s recovery proves that removing a dam is always cheaper and quicker than repairing it.",
      "The paragraph reports a specific recovery, so the best sentence draws a modest conclusion from it. The others overgeneralize, shift to the fishing economy, or claim a cost comparison the evidence does not show.",
    ],
    [
      "O",
      "Sentence 9 (“Not every dam should come down.”) primarily serves to",
      "qualify the preceding argument by acknowledging cases that call for a different conclusion",
      "introduce evidence that the Calder Dam was removed too soon",
      "summarize the results of the dam’s removal for readers who skipped the second paragraph",
      "restate the main claim of the first paragraph in more general language",
      "The sentence limits the force of the example so the writer can state a balanced position. It does not offer evidence against the removal or repeat earlier points.",
    ],
    [
      "O",
      "Which of the following combines sentences 2 and 3 most effectively while preserving the contrast?",
      "Although the dam, built in 1912 to power a mill, had not generated electricity in decades, it had blocked the river for ninety-nine years.",
      "The dam was built in 1912 to power a mill, and it had not generated electricity in decades, and it had blocked the river for ninety-nine years.",
      "Built in 1912 to power a mill, the river was blocked by the dam for ninety-nine years, though it had not generated electricity in decades.",
      "The dam, built in 1912 to power a mill, had not generated electricity in decades, because it had blocked the river for ninety-nine years.",
      "“Although” preserves the contrast between a dam that no longer did its job and a barrier that remained. The others string clauses together, dangle a modifier, or invent a cause.",
    ],
    [
      "S",
      "Which sentence, if added after sentence 4, would best help general readers understand the word “spawn”?",
      "Salmon swim from the sea to the gravel where they hatched and lay their eggs there, and a wall that stops them can end a run within a few generations.",
      "Spawning is the stage in a fish’s life when it reproduces, a stage that depends on water temperature, the depth of the stream, and the type of gravel.",
      "Fish need clean, cool, well-oxygenated gravel to spawn, and a dam can warm the water behind it and fill the gravel with silt.",
      "Salmon are a popular food fish, caught by sport and commercial fishers, and their numbers are watched closely by state agencies.",
      "A reader unfamiliar with “spawn” needs a plain account of what fish do and why a wall matters. The others define it only in general terms, describe habitat, or turn to fishing.",
    ],
    [
      "E",
      "Which revision of sentence 11 best supports the claim in sentence 12?",
      "But many dams are aging, and repairing one that no longer produces power or water can cost more than the dam is worth.",
      "But many dams are old, and old things often need to be replaced, especially when they have stopped doing their jobs as well as they once did.",
      "But the country has thousands of dams, and many of them are in rural areas.",
      "But removing a dam is expensive and can take years, so many communities hesitate.",
      "Sentence 12 says removal may be sensible when a dam no longer earns its upkeep, so the best revision spells out that cost-versus-value condition. The others are vague, irrelevant, or argue the other way.",
    ],
  ],
);

// ---------------------------------------------------------------- set 15
set(
  "volunteers",
  "Remarks to the Volunteers",
  "A draft of a short speech for an annual dinner.",
  [
    "[1] Good evening, and thank you for having me. [2] I have been asked to say a few words about what it means to volunteer for the Brookfield Fire Department. [3] I will begin with a number: in the past year, our volunteers answered 412 calls. [4] That is more than one a day.",
    "[5] Behind that number are people who left dinner tables, birthday parties, and warm beds. [6] They did it not for pay, since there is none, but because a neighbor needed help. [7] One of you, I will not say who, once carried a dog out of a burning garage and then went back for the dog’s bowl. [8] That story is funny, but it also tells the truth about this department: it looks after everything that matters to the people in its care.",
    "[9] I also have a request. [10] The department is losing volunteers faster than it is gaining them. [11] There are twenty-three of you tonight, down from forty a decade ago. [12] If you know someone who might join, ask them. [13] People rarely volunteer unless they are asked.",
  ],
  [
    [
      "S",
      "Which revision of sentence 4 would best use the number to engage a listening audience?",
      "That is more than one call a day, every day, for a full year.",
      "That is a large number of calls for a volunteer department to answer, and it shows how much our community needs you.",
      "That is about one hundred more calls than the department answered the year before, and the number is still rising.",
      "No one can deny that 412 is a very large number, and I hope that each of you feels proud of it tonight.",
      "In a speech, a number lands when it is translated into something audiences can picture. The first revision does so; the others repeat the idea, add an unsupported comparison, or insist.",
    ],
    [
      "T",
      "In context, the anecdote in sentence 7 mainly serves to",
      "illustrate with a light, specific story the care the speaker praises in sentence 8",
      "demonstrate that the department answers more calls than its volunteers can handle",
      "poke fun at the volunteer for taking an unnecessary risk during the fire",
      "begin the request that the speaker makes in the third paragraph",
      "The humorous detail of the dog’s bowl makes concrete the claim that the department looks after everything that matters. It is not criticism, evidence of overwork, or the start of the request.",
    ],
    [
      "O",
      "Which revision of sentence 9 would best provide a transition into the request?",
      "Now that you have heard what you do, let me ask for something in return.",
      "Turning now to a different matter, there is something that the department needs, and I will make it plain.",
      "Finally, I come to the part of my remarks that I have been dreading, and I hope you will forgive me for it.",
      "Of course, praise alone does not keep a firehouse staffed, so I will get right to my request.",
      "A good transition links the praise just given to the appeal that follows. The first version makes that link; the others change the subject abruptly, apologize, or undercut the praise.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 13, would best support the speaker’s claim?",
      "Of the last ten members who joined, nine said that a friend or relative had asked them first.",
      "Joining the department requires forty hours of training in the first year and a physical fitness test.",
      "The department holds a pancake breakfast every spring to raise money for equipment.",
      "Many young people today are busy with school, jobs, and other activities.",
      "Sentence 13 claims asking matters, so the best support is evidence that members tended to join because someone asked. The others give unrelated facts or a general excuse.",
    ],
    [
      "O",
      "Which sentence would best conclude the speech?",
      "So tonight, before the coffee gets cold, think of one name, and promise yourself you will ask.",
      "Thank you again for your service, and I hope that you all enjoy the rest of your evening together tonight.",
      "The department has a proud history and a bright future, and I am proud to be part of it.",
      "In conclusion, volunteering is an important activity that more people should consider.",
      "A closing for a speech should return to the request and make it feel immediate and doable. The first sentence does both; the others thank, boast, or generalize.",
    ],
  ],
);

// ---------------------------------------------------------------- set 16
set(
  "dark-sky",
  "Losing the Dark",
  "A draft of an essay for a general magazine.",
  [
    "[1] On a clear night far from any city, a person can see about two thousand stars. [2] From a typical suburb, the number falls to a few hundred. [3] From the middle of a big city, it may be fewer than fifty. [4] The difference is not the sky. [5] It is the light we send up into it.",
    "[6] Astronomers call this skyglow, and they have measured it growing by about two percent a year. [7] But the loss is not only for the stargazer. [8] Migrating birds, drawn off course by bright towers, collide with buildings. [9] Sea turtle hatchlings, which crawl toward the brightest horizon, head for streetlights instead of the ocean. [10] Light, it turns out, is a kind of pollution.",
    "[11] The fix does not require darkness. [12] Fixtures that shine down instead of up, bulbs of a warmer color, and timers that dim lights after midnight cut skyglow sharply while keeping streets safe. [13] Several towns that have adopted such rules report lower energy bills. [14] The stars are free, and we can have them back.",
  ],
  [
    [
      "O",
      "Which of the following combines sentences 4 and 5 most effectively?",
      "The difference lies not in the sky but in the light we send up into it.",
      "The difference is not the sky, but it is the light that we send up into it.",
      "The difference is not the sky, it is the light we send up into it.",
      "Not being the sky, the difference is the light we send up into it.",
      "The correlative “not … but” sets the false cause against the true one and keeps the sentence parallel. The others use a splice, a clumsy “but it is,” or a dangling phrase.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 6, would best clarify the significance of the measurement?",
      "At that rate, the glow over a city would double in about thirty-five years.",
      "At that rate, the glow over a city would rise by about two percent each year, which is a modest increase.",
      "At that rate, the glow over a city would be twice as bright in about ten years, which should alarm every resident.",
      "At that rate, a star that is visible from the suburbs would vanish from view within a year, according to astronomers.",
      "Two percent a year is hard to judge alone, so the best addition converts it into a doubling time that readers can grasp. The others restate the rate, miscalculate it, or claim a loss the text does not support.",
    ],
    [
      "T",
      "In sentence 10, “it turns out” primarily serves to",
      "signal that the conclusion may surprise readers and is drawn from the examples just given",
      "express doubt about whether light should really be called a pollutant",
      "introduce a rebuttal to scientists who deny that light affects wildlife",
      "cite astronomers as the authority behind the claim",
      "The phrase frames the statement as a finding that follows from the birds and turtles. It does not hedge, rebut, or cite an expert.",
    ],
    [
      "S",
      "Which revision of sentence 14 would best close the essay for readers who may fear that less light means less safety?",
      "The stars are free, and with a few careful choices we can have them back without giving up safe streets.",
      "The stars are free, and everyone who cares about nature should do whatever they can to help bring them back.",
      "We should turn off all the lights at night, so the stars will be free again.",
      "The stars are free, and the towns that have dimmed their lights show that saving energy and seeing more of the sky go together.",
      "The essay has argued that careful design keeps streets safe, so the best close reassures readers on that point. The others moralize, overreach, or stay with energy savings without addressing safety.",
    ],
    [
      "O",
      "Sentence 11 (“The fix does not require darkness.”) primarily serves to",
      "anticipate a reader’s worry and prepare for the specific remedies that follow",
      "restate the problem described in the first paragraph in order to remind readers of it",
      "introduce evidence that skyglow is increasing",
      "criticize those who oppose reducing light",
      "After the harms in the second paragraph, readers may expect an all-or-nothing remedy; the sentence heads that off and leads to the targeted fixes. It does not restate, give evidence, or attack opponents.",
    ],
  ],
);

// ---------------------------------------------------------------- set 17
set(
  "apprenticeship",
  "A Second Look at the Apprenticeship",
  "A draft of a newspaper editorial.",
  [
    "[1] For most of the last half century, American families have been told that the road to a good job runs through a four-year college. [2] For many students, it does. [3] But for others, the cost is high and the payoff uncertain. [4] About four in ten students who start a bachelor’s degree do not finish within six years, and many carry debt without a degree to show for it.",
    "[5] Apprenticeships offer another path. [6] An apprentice is paid from the first day, works alongside experienced professionals, and finishes with a credential that employers recognize. [7] In Switzerland, roughly two-thirds of young people begin with an apprenticeship, and the country’s youth unemployment is among the lowest in Europe. [8] These programs work.",
    "[9] Critics note that apprenticeships are scarce in the United States. [10] That is true, but it is also a reason to build them, not to ignore them. [11] Employers could sponsor programs, and community colleges could supply the classroom hours. [12] A country that wants a skilled workforce should give young people more than one road to it.",
  ],
  [
    [
      "E",
      "Which revision of sentence 8 best connects the Swiss example to the writer’s claim?",
      "The Swiss example suggests that apprenticeships can move young people into steady work more reliably than a single college route.",
      "These programs work, and the Swiss example shows that the United States should copy its system as quickly as it can.",
      "Switzerland is a small country with a strong economy, so its apprenticeships may not be a fair model for the United States.",
      "The Swiss example suggests that apprenticeships are popular with young people, who choose them in large numbers every year.",
      "A claim that programs work needs to be tied to outcomes in the evidence. The others overreach, undercut the writer, or point to popularity rather than results.",
    ],
    [
      "O",
      "Sentences 9 and 10 mainly serve to",
      "acknowledge a limitation and recast it as a reason for action",
      "reject the critics’ objection without actually addressing the substance of it",
      "introduce a new argument unrelated to the editorial’s thesis",
      "summarize the evidence from Switzerland",
      "The writer admits that apprenticeships are scarce and then argues that this is why more should be built. The sentences do not dodge the objection, change the subject, or recap the Swiss case.",
    ],
    [
      "S",
      "Which revision of sentence 2 would best acknowledge readers who value a college degree while preparing for the writer’s turn?",
      "For many students, it does, and nothing here is meant to close that road.",
      "For many students, it does, but they are the lucky ones who can afford it.",
      "For some students, it does, though a college degree is overrated.",
      "Many students do well in college, and that is not the point I am making here, which is something else.",
      "A respectful concession keeps skeptical readers listening and prepares for “But” in sentence 3. The others sound dismissive, insult college, or ramble.",
    ],
    [
      "E",
      "Which revision of sentence 4 best establishes the credibility of the statistic?",
      "According to federal data, about four in ten students who start a bachelor’s degree do not finish within six years, and many carry debt without a degree to show for it.",
      "People often say that about four in ten students who start a bachelor’s degree do not finish within six years, and many carry debt without a degree to show for it.",
      "It is a well-known fact that about four in ten students who start a bachelor’s degree do not finish within six years, and many carry debt without a degree.",
      "About four in ten, and possibly many more, of the students who start a bachelor’s degree fail to finish within six years, leaving many with debt and no degree.",
      "Naming the kind of source tells readers where the number comes from. The other versions rely on hearsay, assertion, or a hedge that weakens the figure.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 11, would best develop the proposal?",
      "In that arrangement, a student could earn wages and college credit at once, and employers would train the workers they hope to hire.",
      "Some community colleges are larger than the universities near them and already offer technical courses in many fields.",
      "Employers already complain that they cannot find workers with the right skills, and many say the shortage is growing each year.",
      "Switzerland has used this system for more than a century, and its employers pay a share of the cost of each apprentice’s training.",
      "Sentence 11 proposes a partnership, so the best addition shows concretely how it would work for student and employer. The others are tangential or repeat earlier evidence.",
    ],
  ],
);

// ---------------------------------------------------------------- set 18
set(
  "seed-library",
  "The Seed Library",
  "A draft of part of a grant proposal to a foundation.",
  [
    "[1] The Linden County Library requests $18,000 to create a seed library: a collection of vegetable, herb, and flower seeds that residents may borrow, plant, and return after harvest. [2] Residents check out seeds the way they check out books. [3] The collection will be housed at the main branch and two smaller branches.",
    "[4] Access to fresh food is uneven in our county. [5] Two of its seven towns have no grocery store at all. [6] A seed library does not replace a store, but it gives families a low-cost way to grow some of what they eat. [7] A packet of seeds, which the library will provide at no cost, can yield many pounds of food. [8] Seed libraries are very popular in many places.",
    "[9] The grant would fund seed purchases, display cabinets, and a part-time coordinator. [10] The coordinator would also host workshops on planting and saving seed. [11] We will track success by the number of packets borrowed and the number of households that return seed after harvest. [12] We believe the project will be a lasting asset to the people we serve.",
  ],
  [
    [
      "O",
      "Sentence 2 largely repeats sentence 1. Which revision best adds new information?",
      "Borrowers who return seed from their harvest keep the collection growing from year to year.",
      "Seed libraries work in the same way as book libraries, since residents borrow items from the shelves.",
      "Residents may borrow seeds, plant them, and then return seeds after the harvest.",
      "The seed library is a library of seeds that people can borrow.",
      "The revision should extend the idea rather than restate it; the first version adds how the collection renews itself. The others repeat what the opening sentence already says.",
    ],
    [
      "T",
      "Which revision of sentence 8 best suits a formal proposal?",
      "Seed libraries now operate in communities across North America, which suggests a model that others can sustain.",
      "Seed libraries are very popular in many places, so ours will be too.",
      "Seed libraries have become a favorite of gardeners everywhere, and ours is certain to become one as well.",
      "Lots of towns have them, and they have been a hit with residents who like to grow things.",
      "A funder reads for evidence and a professional register. The best revision is measured, names a pattern, and draws a modest inference; the others are casual or overconfident.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 7, would best support the claim it makes?",
      "A single tomato plant, for example, can yield ten pounds or more in a season.",
      "Gardens need sun, water, and soil that is neither too wet nor too dry in order to thrive.",
      "Seeds are small, so they are easy to store and to hand out.",
      "Some seeds are sold in stores for only a few dollars a packet.",
      "The claim is that a packet can yield many pounds, so the best support gives a concrete yield. The others describe growing conditions, storage, or store prices.",
    ],
    [
      "S",
      "Which revision of sentence 12 best fits a funder’s interest in accountability?",
      "If these measures are met, the collection will renew itself each year and can continue without further grant support.",
      "We believe the project will be a lasting asset to all of the people we serve, and we sincerely hope that you will agree with us.",
      "This project is one of the most important the library has ever proposed.",
      "Residents will be grateful to the foundation for its generous support.",
      "Funders want to know results and sustainability. The best revision ties the measures in sentence 11 to a lasting outcome; the others rely on belief, boast, or flatter.",
    ],
    [
      "O",
      "Sentence 6 functions primarily to",
      "qualify the claim by stating what the project does and does not do, which builds credibility",
      "introduce a complaint about the way local grocery stores price their fresh produce",
      "provide statistics about food prices in the county to support the request for funds",
      "shift the subject from the need for the project to the cost of carrying it out",
      "By granting that the seed library is not a substitute for a store, the writer makes a realistic claim that readers can trust. The sentence offers no complaint, statistics, or budget.",
    ],
  ],
);

// ---------------------------------------------------------------- set 19
set(
  "read-aloud",
  "Reading Aloud, Past the Picture Book",
  "A draft of an essay for a parents’ magazine.",
  [
    "[1] When their children reach the age of seven or eight, many parents stop reading to them. [2] The reasoning is understandable. [3] The child can now read alone, and there is homework to do, and the evenings are short. [4] But the habit is worth keeping.",
    "[5] A child’s listening level stays ahead of her reading level until about the end of middle school. [6] In other words, a ten-year-old can follow a story with a rich vocabulary and a complicated plot long before she could read it herself. [7] Reading aloud lets a child meet those stories early. [8] Children like being read to.",
    "[9] There is also the matter of the relationship. [10] Fifteen minutes with a book, a parent, and a child on the same couch is a rare thing in a day divided among screens. [11] It does not have to be a novel. [12] A newspaper article, a poem, or a chapter of a biography can do the same work. [13] What matters is that someone is reading, and someone else is listening, and both are paying attention.",
  ],
  [
    [
      "T",
      "Which revision of sentence 3 is most effective?",
      "The child can now read alone, there is homework to do, and the evenings are short.",
      "The child can now read alone, and there is homework to do, evenings being short.",
      "The child can now read alone and has homework to do, and the evenings that are short.",
      "Because the child can now read alone, with homework to do, and the evenings are short.",
      "The first version lists three reasons in parallel clauses with no extra conjunctions. The others tangle the grammar, leave a fragment, or repeat connectors.",
    ],
    [
      "E",
      "Which revision of sentence 8 best supports the claim in sentence 7?",
      "The stories a child hears this way are often the ones she later seeks out to read for herself.",
      "Many parents report that their children are more cheerful at bedtime when a story comes first.",
      "Many children also enjoy reading alone, especially a book they have chosen themselves at the library.",
      "Parents who read aloud are likely to be involved in other ways with their children’s education as well.",
      "Sentence 7 says that reading aloud lets a child meet stories early, so the best follow-up shows a benefit of that early meeting. The others offer mood, a different habit, or a loose link to parenting.",
    ],
    [
      "S",
      "Which sentence, if added after sentence 10, would best appeal to busy parents?",
      "It asks for no preparation, no equipment, and no more time than one episode of a television show.",
      "Some parents find it very hard to make time for anything outside of their work and household chores each day.",
      "Reading aloud is recommended by librarians and teachers across the country.",
      "Screens, of course, are not all bad, and some of them are useful for learning.",
      "Busy readers are persuaded by low cost and ease, so the best addition emphasizes how little the habit demands. The others sympathize, cite authority, or concede an unrelated point.",
    ],
    [
      "O",
      "Sentence 11 (“It does not have to be a novel.”) primarily serves to",
      "anticipate an assumption that might discourage parents and widen the options",
      "restate the thesis of the essay in other words for readers who may have missed it",
      "introduce a counterargument that the writer rejects",
      "summarize the research described earlier",
      "The sentence removes a likely barrier, the idea that reading aloud means a long book, and leads to the examples in sentence 12. It is not a restatement, rebuttal, or summary.",
    ],
    [
      "T",
      "Which revision of sentence 13 best uses parallel structure and emphasis?",
      "What matters is that one person reads, another listens, and both pay attention.",
      "What matters is that someone is reading, and someone else is listening, and that both are paying attention to it.",
      "What matters is reading by one person, listening is done by another, and attention by both.",
      "What matters most of all is the matter of reading, listening, and attention.",
      "The first revision keeps three verbs in parallel form and trims filler. The others repeat phrases, mix structures, or use empty wording.",
    ],
  ],
);

// ---------------------------------------------------------------- set 20
set(
  "map-street",
  "Mapping Maple Street",
  "A draft of a scholarship application essay.",
  [
    "[1] When I was eleven, I drew a map of my block. [2] It began as a school project, but I kept going. [3] I marked the cracked sidewalk where my little brother learned to ride a bike, the corner store whose owner knew every child by name, and the one streetlight that never worked.",
    "[4] By the time I finished, I had a map no city office would have recognized. [5] It showed none of the things such maps show: property lines, utility poles, zoning. [6] But it showed what the neighborhood meant to the people in it. [7] I realized that every map is a choice about what matters. [8] I want to study urban planning because I believe that the people who draw the maps should know the people who live on them.",
    "[9] Last year I put that belief to work. [10] I led a team of students who surveyed forty households about unsafe crossings near our school. [11] Our report, which pointed to three dangerous intersections, was presented to the city council, and one crossing has since been repainted. [12] I am proud of that. [13] I am more proud, though, of what I learned: change begins with listening.",
  ],
  [
    [
      "S",
      "Which revision of sentence 12 would best fit an essay for a scholarship committee?",
      "That small result showed me that a student’s survey can change a street.",
      "I am really proud of that, and I think that I should be, given how hard I worked.",
      "Many students could have done what I did if they had tried.",
      "The city council was very impressed with our report.",
      "A committee reads for what the applicant learned and can do, so the best revision turns the result into a reflective claim. The others boast, belittle others, or report praise.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 10, would best show the writer’s method?",
      "We stood at each crossing for an hour at the start and end of the school day, counting the cars that did not stop.",
      "The households we surveyed were friendly and generous with their time, and many offered us snacks and cold drinks.",
      "Our team met in the school library every Tuesday afternoon to enter the survey answers into a spreadsheet.",
      "We worked very hard on the survey, and it took many weeks to finish, since we were also busy with school.",
      "The best addition gives a specific observation method that supports the survey’s findings. The others offer pleasantries, logistics, or general effort.",
    ],
    [
      "O",
      "Sentence 7 (“I realized that every map is a choice about what matters.”) primarily serves to",
      "state an insight that connects the childhood project to the writer’s goal",
      "introduce a counterargument to the writer’s plan that she answers in the final paragraph",
      "summarize the results of the survey in the third paragraph",
      "provide a transition to an unrelated anecdote",
      "The insight links the drawn map in the first paragraphs to the statement about urban planning in sentence 8. It does not oppose the writer’s plan, summarize the survey, or change topic.",
    ],
    [
      "O",
      "Which of the following combines sentences 4 and 5 most effectively?",
      "By the time I finished, I had a map no city office would have recognized, because it showed none of what such maps show: property lines, utility poles, zoning.",
      "By the time I finished, I had a map no city office would have recognized, it showed none of the things such maps show: property lines, utility poles, zoning.",
      "Showing none of the things such maps show, property lines, utility poles, zoning, no city office would have recognized the map I had finished.",
      "By the time I finished, I had a map no city office would have recognized and it showed none of the things such maps show, those being property lines, utility poles, zoning.",
      "The first version keeps the cause-and-effect link and the list in a single correct sentence. The others splice clauses, attach a modifier to the wrong subject, or string clauses together awkwardly.",
    ],
    [
      "S",
      "Which revision of sentence 13 would best conclude the essay?",
      "I am more proud, though, of what I learned: change begins with listening, and so should the maps that guide it.",
      "I am more proud, though, of what I learned: change takes patience, and no one person can finish a map alone.",
      "I am more proud, though, of the report itself, which I believe is a model for what other students can do.",
      "I am grateful, though, to the committee for reading my story, and I hope that my work will show what I can do.",
      "The strongest conclusion returns to the essay’s central image of maps and links it to the lesson. The others praise patience, boast about the report, or turn to thanks.",
    ],
  ],
);

export const ENGLISH_LANGUAGE_MCQ_2: Partial<ApBank> = { mcq: items };
