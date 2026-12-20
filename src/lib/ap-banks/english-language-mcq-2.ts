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

/** A fuller first wrong choice for items whose key would otherwise be the longest, so length is no clue. */
const FULLER: Record<string, string> = {
  "garden-1":
    "Students enjoy gardening, and it can be a relaxing activity that many of them take up after school, on weekends, and during the long summer break.",
  "garden-5":
    "In conclusion, a garden would be a good thing for the school and its students, and I sincerely hope that the board agrees with me and approves it.",
  "bike-lanes-4":
    "They are wrong, and any reader who takes the time to look carefully at the numbers will surely agree with me that the vote was a mistake.",
  "bike-lanes-5":
    "The council should look at the vote again, because I think it is the wrong decision and because many residents have told me they feel the same way.",
  "lighthouse-4":
    "introduce a counterargument to a claim made earlier by the county historical society about the keeper",
  "octopus-1":
    "Scientists call this “distributed cognition,” which is a term that many scientists have used for a number of years to describe it.",
  "octopus-2": "introduce a competing explanation of the arrangement that the writer then rejects",
  "octopus-3":
    "Octopuses can change color in less than a second to match the rocks, sand, and coral around them.",
  "octopus-4":
    "Octopuses are very cool animals, and people everywhere should take the time to learn more about them.",
  "octopus-5":
    "Octopuses live in every ocean, from the shallow reefs along the coast to the deep sea far below.",
  "bakery-2": "restate the quotation to emphasize the truth of what Delmar has said",
  "bakery-3":
    "provide statistics about how long the bread takes to rise and how much it costs to make",
  "bakery-4":
    "Delmar’s Bakery is a bakery on Pine Street that opens very early in the day, long before most other shops in the neighborhood have even turned on their lights.",
  "float-1":
    "I hated it very much, and I did not like it at all, and I wished every morning that it would end.",
  "float-2":
    "show that the narrator has begun to trust the instructor and is ready to follow her advice",
  "float-4":
    "I was happy because I had finally learned how to do something difficult, and I felt proud of myself.",
  "bus-fares-1":
    "That is a lot of money, and I think that most people reading this editorial would agree that it matters a great deal.",
  "bus-fares-2":
    "present the strongest evidence in the editorial for the writer’s own position on fares",
  "bus-fares-3":
    "It could cut some routes, and it could also try asking the state for money, which is something that the board has not yet done.",
  "library-hours-2":
    "That is a large percentage, and it shows that libraries are important to the community as a place for learning and gathering.",
  "library-hours-5": "They are people who work long hours during the day:",
  "bird-glass-1":
    "Skyscrapers, with their large mirrored faces, are especially dangerous to birds that migrate at night in the spring and fall.",
  "bird-glass-2":
    "A clear pane reflects sky and trees, or shows them through, and so a bird flying toward it sees both open space and a wall at the same time.",
  "bird-glass-3":
    "Anyone who owns a window can help, if they happen to want to and have a few free minutes this month.",
  "audio-guide-1":
    "By the end, I had learned a lot about the painting, but I felt bored and tired and was more than ready to move on to the next gallery.",
  "audio-guide-2": "a literal summary of what the guide actually contains and how it works",
  "audio-guide-3":
    "The Harcourt’s guide is not good, and the museum should replace it entirely as soon as it reasonably can.",
  "homework-1":
    "Research on homework, which many teachers and professors in many places have studied, has found that its benefits level off.",
  "homework-2":
    "Students are healthy when they sleep enough and are not healthy when they do not sleep.",
  "homework-5":
    "evidence that supports the writer’s proposed cap on the number of minutes of homework",
  "marsh-1":
    "Marshes are really important ecosystems, and everyone in the county should care a great deal about them.",
  "marsh-2": "introduce the developer’s plan to fill in forty acres of the marsh",
  "typewriter-1":
    "It is a good machine, and it works well for me whenever I have a deadline and need to get some writing done.",
  "typewriter-2":
    "The machine made a loud, rhythmic clatter that filled the kitchen and echoed down the hall late into the evening while I worked.",
  "dam-removal-1":
    "Dams are bad for rivers, and they should all be removed as soon as possible, no matter what they cost the people who use them.",
  "dam-removal-5":
    "But many dams are old, and old things often need to be replaced, especially when they have stopped doing their jobs as well as they once did.",
  "volunteers-2":
    "provide evidence that the department answers too many calls for its volunteers to handle",
  "volunteers-3": "I also have a request, which is a different thing from what I have said so far.",
  "volunteers-4":
    "Joining the department requires forty hours of training in the first year and a physical fitness test.",
  "volunteers-5":
    "Thank you again for your service, and I hope that you all enjoy the rest of your evening together tonight.",
  "dark-sky-1": "The difference is not the sky, but it is the light that we send up into it.",
  "dark-sky-2":
    "Astronomers use special instruments to measure the brightness of the night sky above cities.",
  "dark-sky-4":
    "The stars are free, and everyone who cares about nature should do whatever they can to help bring them back.",
  "dark-sky-5":
    "restate the problem described in the first paragraph in order to remind readers of it",
  "apprenticeship-2":
    "reject the critics’ objection without actually addressing the substance of it",
  "seed-library-1":
    "Seed libraries work in the same way as book libraries, since residents borrow items from the shelves.",
  "seed-library-3":
    "Gardens need sun, water, and soil that is neither too wet nor too dry in order to thrive.",
  "seed-library-4":
    "We believe the project will be a lasting asset to all of the people we serve, and we sincerely hope that you will agree with us.",
  "read-aloud-2":
    "Children like being read to, and for most parents that is a good enough reason by itself to keep doing it.",
  "read-aloud-3":
    "Some parents find it very hard to make time for anything outside of their work and household chores each day.",
  "read-aloud-4":
    "restate the thesis of the essay in other words for readers who may have missed it",
  "map-street-1":
    "I am really proud of that, and I think that I should be, given how hard I worked.",
  "map-street-3":
    "introduce a counterargument to the writer’s plan that she answers in the final paragraph",
};

let placed = 0;
const items: Item[] = [];

/** Builds one writing set; the key rotates through the four positions across the bank. */
function set(id: string, title: string, intro: string, paragraphs: string[], qs: Q[]) {
  const passage: TrackPassage = { id: `eng-w-${id}`, title, intro: `${intro} ${NOTE}`, paragraphs };
  qs.forEach(([skill, prompt, key, w1, w2, w3, why], i) => {
    const at = (placed + i * 3 + Math.floor(placed / 4)) % 4;
    const choices = [FULLER[`${id}-${i + 1}`] ?? w1, w2, w3];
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
      "Students enjoy gardening, and it can be a relaxing activity that many of them take up after school and on weekends.",
      "Gardens have been enjoyed by many people in many places for a very long time.",
      "Some schools have tried gardens, and others have not tried them yet.",
      "The original sentence is a vague, unsupported assertion. The best revision keeps the paragraph’s focus on learning in biology classes and names specific classroom ideas the garden would make measurable.",
    ],
    [
      "O",
      "Which revision of sentence 9 best shows how it relates to sentence 8?",
      "Those worries are fair: the roof’s membrane would need protection, and soil is heavy.",
      "Also, the roof’s membrane would need protection, and soil is heavy.",
      "However, the roof’s membrane would need protection, and soil is heavy, which is another matter.",
      "The roof’s membrane would need protection, and so soil is heavy.",
      "Sentence 9 supports the worry named in sentence 8, so it should confirm that worry rather than contrast with it or draw a false cause-and-effect link between the membrane and the soil.",
    ],
    [
      "E",
      "Which of the following would most strengthen the claim in sentence 10 that the building can bear the load?",
      "Giving the engineer’s estimate of the roof’s load limit in pounds per square foot and comparing it with the weight of filled raised beds",
      "Noting that the engineer has worked for the county for many years and is well respected",
      "Adding that many buildings in the district have flat roofs that students could use",
      "Stating that soil is heavy but that plants themselves weigh very little",
      "A claim about weight is best supported by figures that can be compared, namely a load limit set against the beds’ weight. The engineer’s tenure and other roofs do not bear on that comparison.",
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
      "In conclusion, a garden would be a good thing for the school, and I hope that the board agrees with me.",
      "Cost should not worry the board, since the parents’ association is made up of generous people.",
      "Many schools already have gardens, so Alder High School should have one too, as it would be a nice addition.",
      "A board audience cares about cost against benefit, so the best close restates both and ends on the concrete payoff. The others rely on vague approval, flattery, or imitation of other schools.",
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
      "Others said they were pleased with how the street looked, and some felt that change was good for the neighborhood.",
      "A few, who were quite happy, said business was better, and they were happy about it.",
      "Many people believe that bike lanes are generally beneficial to local business.",
      "Sentence 5 claims sales held steady, so the best follow-up is a concrete count about sales. The others turn to appearance, repeat themselves, or fall back on general belief.",
    ],
    [
      "O",
      "Sentences 8 and 9 mainly serve to",
      "acknowledge a cost of the proposal before the writer answers it",
      "shift the topic from bike lanes to parking policy in general",
      "provide evidence that a Harbor Street lane would be heavily used",
      "introduce an opposing group that the writer later praises",
      "The writer concedes that the lane would take parking spaces, then answers the concession in sentence 11. The sentences do not change the topic, show ridership, or praise opponents.",
    ],
    [
      "T",
      "The writer wants sentence 10 to show more sympathy for drivers while keeping her position. Which revision best does so?",
      "Losing those spaces would be a real hardship for some drivers, and the city should plan for it.",
      "That is a real loss, but the drivers who use those spaces will simply have to find other places to park.",
      "Drivers will no doubt be upset, but that is the price of progress, and they must pay it.",
      "That is, of course, a real loss for the drivers who use them, which is a thing that is unfortunate.",
      "The first revision names the hardship and pairs it with a promise to plan, which is sympathetic and consistent with her position. The others sound dismissive or fall into wordy, empty phrasing.",
    ],
    [
      "S",
      "Which revision of sentence 3 would best engage readers who agreed with the council’s vote?",
      "I understand why the council balked, but the evidence from nearby streets points the other way.",
      "They are wrong, and any reader who looks at the numbers will agree with me.",
      "Those who voted no were not thinking of the people of this city or its future.",
      "I disagree, and I could not disagree more strongly than I do.",
      "Skeptical readers will listen if the writer grants their concern and promises evidence. The other versions accuse, assume agreement, or only repeat disagreement.",
    ],
    [
      "O",
      "Which revision of sentence 12 follows best from the preceding argument?",
      "A street built to move people deserves a plan that does so; the council should reconsider the Harbor Street lanes.",
      "The council should look at the vote again, because I think it is the wrong decision.",
      "Bike lanes are popular in many cities, and Harbor Street should have one as well.",
      "The vote has been taken, but residents may still speak at the next meeting.",
      "The strongest ending returns to the idea in sentence 11, that a street’s job is to move people, and turns it into a request. The others restate opinion, appeal to popularity, or shift to procedure.",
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
      "History is important, and the lighthouse is one of many historical places in the county worth visiting.",
      "Anyone who visits the lighthouse will learn more about history than from reading a book about it.",
      "The tower is open only in summer, so visitors should plan their trips with care.",
      "A conclusion should return to the article’s subject and leave an image rather than a generalization. The first version links the visitor’s view to the keeper’s vigil, which the paragraph has just set up.",
    ],
    [
      "T",
      "In context, “But a pattern emerges” (sentence 6) primarily serves to",
      "signal a turn from the logbooks’ dull surface to a revealing detail beneath it",
      "introduce a counterargument to a claim by the historical society",
      "summarize the logbooks’ routine record of weather and oil",
      "suggest that Ingle altered his records to hide mistakes",
      "The sentence follows an admission that the logbooks seem dull and leads to the observation about fog nights, so it acts as a pivot. It does not introduce a rebuttal or imply falsification.",
    ],
    [
      "S",
      "Which revision of sentence 4 would best draw in readers who think historical records are dull?",
      "At first glance the logbooks seem dull: page after page of weather and lamp oil.",
      "The logbooks are boring to most readers, and few people have ever read them.",
      "Logbooks are official documents that record the daily operations of a lighthouse.",
      "No one should expect the logbooks to be exciting reading, even at the very start.",
      "The best revision grants the readers’ expectation in a vivid, specific phrase and prepares for the turn in sentence 6. The others insult the reader, define a term, or say little that is new.",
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
      "Scientists call this “distributed cognition,” which is a term that many scientists use to describe it.",
      "Distributed cognition, as scientists call it, is the study of octopuses, their arms, and their neurons.",
      "This is what scientists have chosen to call “distributed cognition” in recent years.",
      "A definition should say what the term means in plain words. Only the first version does that; the others repeat that scientists use the term or misdefine it as a field of study.",
    ],
    [
      "O",
      "Sentence 9 (“It solves a problem.”) primarily functions to",
      "turn from describing the arrangement to explaining its purpose",
      "introduce a competing explanation that the writer rejects",
      "provide an example of the arms’ independence",
      "summarize the findings of the experiments in sentence 6",
      "The brief sentence announces that the next lines will explain why the arrangement exists. It does not offer a rival theory, give an example, or restate the experiments.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 5, would best support the claim in sentence 4?",
      "Such an arm may even reach for food placed near it, though its link to the brain has been cut.",
      "Octopuses can change color in less than a second to match their surroundings.",
      "People have long been fascinated by animals that seem unlike themselves in nearly every way.",
      "An octopus’s arms are covered with suckers that can taste what they touch.",
      "The claim is that arms act independently, so the best addition shows an arm acting without the brain. The other statements concern camouflage, general curiosity, or taste, not independence.",
    ],
    [
      "S",
      "Which revision of sentence 12 best fits the tone and purpose of the passage?",
      "The octopus, in short, thinks with its whole body, a design that rewards flexibility over control.",
      "Octopuses are very cool animals, and people should learn more about them.",
      "Although the octopus is a mollusk, it is more intelligent than most other mollusks.",
      "Nobody knows how octopus intelligence really works, so more studies are needed.",
      "The passage explains a biological arrangement for general readers, so the close should sum up the point in precise language. The others are casual, drift to a new comparison, or undercut the explanation.",
    ],
    [
      "O",
      "Which sentence, if inserted between sentences 10 and 11, would best connect the reasoning?",
      "A single plan for every possible bend would take far too long for any one center to compute.",
      "Octopuses live in every ocean, from shallow reefs to the deep sea.",
      "Scientists have studied octopuses for more than a century with cameras and tanks.",
      "Dogs, by comparison, have a skeleton and a brain that governs the whole body.",
      "Sentence 10 gives the problem, and sentence 11 gives the octopus’s solution; the best insertion states why a central plan fails, which is the logic linking them. The others are accurate but off the line of reasoning.",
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
      "Most of her customers live on the streets near the bakery and walk there each day.",
      "Her customers also buy pastries, coffee, and sandwiches when they stop in.",
      "The supermarket’s customers, by contrast, are mostly people who drive in from other neighborhoods.",
      "Sentence 13 says customers would notice a shorter rise, so the best follow-up explains why they could. The others describe where customers live, what else they buy, or who shops elsewhere.",
    ],
    [
      "T",
      "In context, “Patience is expensive, though” (sentence 9) primarily serves to",
      "echo Delmar’s words in order to introduce a complication",
      "restate the quotation to emphasize its truth",
      "criticize Delmar for charging high prices",
      "compare Delmar’s shop with the supermarket",
      "The sentence repeats the key word from her quotation and then adds “though,” turning from the value of patience to its cost. It is not a criticism and does not yet make the comparison in sentence 11.",
    ],
    [
      "E",
      "The writer includes Delmar’s direct quotation in sentences 7 and 8 mainly to",
      "let the subject state in her own words what she values most about her craft",
      "provide statistics about how long the bread takes to rise",
      "show that Delmar disagrees with her grandfather about method",
      "introduce a criticism of gas ovens by an expert",
      "A quotation in a profile gives the subject’s own voice and viewpoint. These sentences offer no statistics, no disagreement with the grandfather, and no outside expert.",
    ],
    [
      "S",
      "Which revision of sentence 1 would best capture readers’ attention at the opening of a profile?",
      "On Pine Street at four in the morning, one window glows: Delmar’s Bakery, where the day’s bread is already rising.",
      "Delmar’s Bakery is a bakery on Pine Street that opens very early in the day.",
      "Many people on Pine Street are still asleep at four in the morning, but a bakery there is open.",
      "Rosa Delmar owns Delmar’s Bakery, and she wakes up quite early to do her baking.",
      "A profile’s opening should create a scene and hint at the subject. The first revision supplies an image and a sense of the work; the others state facts flatly or repeat words.",
    ],
    [
      "O",
      "Which revision of sentence 6 shows most clearly the relationship between what Delmar changed and what she kept?",
      "She traded the wood for gas but kept everything else: the slow rise, the high heat, the steam.",
      "She replaced the wood with gas, and she kept everything else, and those were the slow rise and the high heat and the steam.",
      "She replaced the wood with gas; although everything else was kept: the slow rise, the high heat, the steam.",
      "Replacing the wood with gas, the slow rise, the high heat, and the steam were kept.",
      "The first version sets change against retention with a clear colon list. The others pile up conjunctions, misuse a semicolon and colon, or begin with a dangling modifier.",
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
      "I hated it very much, and I did not like it at all.",
      "It was not my favorite thing to do at that age or at any other age.",
      "Hating it was a normal reaction for a child of nine.",
      "The second paragraph says the trouble was not the water but belief, so the best revision hints at that. The others repeat the feeling or generalize without setting up the next idea.",
    ],
    [
      "T",
      "The quotation in sentences 7 and 8 mainly serves to",
      "give the instructor’s advice in her own voice, setting up the reversal that follows",
      "show that the narrator has begun to trust the instructor",
      "provide a technical definition of buoyancy",
      "criticize the father’s decision to enroll the narrator",
      "The quotation presents the key advice directly, and sentence 9 shows the narrator not yet accepting it. Nothing in the lines defines buoyancy, shows trust, or faults the father.",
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
      "I was happy because I had finally learned how to do something difficult.",
      "Floating is easier than swimming laps, which demands more energy and skill.",
      "Many people learn to float after only a few lessons at the pool.",
      "A personal essay shows experience through concrete detail, and the first sentence adds a physical image that matches the surrender described. The others summarize feelings or offer general facts.",
    ],
    [
      "S",
      "Which revision of sentence 14 would best conclude the essay?",
      "Years later, when I am afraid of something, I still hear Ms. Okafor telling me to lie back and let the water hold me.",
      "Swimming is a useful skill, and everyone should learn it as a child.",
      "I still swim at the municipal pool, though it is crowded in summer.",
      "My father was proud of me and told everyone about it.",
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
      "That is a lot of money, and I think that most people would agree that it matters.",
      "Many riders have no car and therefore depend on the buses to get everywhere.",
      "Fifty cents may sound small, but small amounts matter to everyone, not just riders.",
      "Sentence 7 gives a yearly sum, so the best follow-up measures it against the income cited in sentence 6. The others offer vague agreement, a new fact, or a general remark that blurs the focus on low-income riders.",
    ],
    [
      "O",
      "Sentence 3 (“That gap is real.”) primarily functions to",
      "concede a point in the board’s argument before the writer disputes its conclusion",
      "present the strongest evidence for the writer’s own position",
      "criticize the survey that the board has relied on",
      "begin a discussion of the state funds the board has not requested",
      "The writer grants that the deficit exists and then, in sentence 4, argues against the proposed remedy. The sentence neither offers evidence for the writer nor attacks the survey or introduces the state funds.",
    ],
    [
      "S",
      "Which revision of sentence 10 best suits board members who will read the editorial before voting?",
      "It could trim service on the lowest-ridership routes or apply for the state funds that have sat unrequested for two years.",
      "It could cut some routes, and it could also try asking the state for money, which is something that has not been done.",
      "There are many things the board could do, and it should do them.",
      "The state has plenty of money, so the board should just take it.",
      "For decision-makers, the best revision is specific and respectful, naming two actions in parallel form. The others are vague, wordy, or presumptuous.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 11, would best acknowledge a likely objection?",
      "Cutting service has costs of its own, but they fall on routes few people use, while a higher fare falls on every rider.",
      "Some people dislike riding the bus, and that is their right.",
      "Board members work hard and deserve the community’s respect.",
      "Fares have risen before, and riders have always found a way to adjust.",
      "Readers will ask whether cutting routes is any kinder, so the best addition answers that directly and with a comparison. The others are irrelevant, flattering, or weaken the argument.",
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
      "That is a large percentage, and it shows that libraries are important to the community.",
      "Many of them are older adults and may find the change especially difficult.",
      "The library should survey its patrons again before making the change.",
      "Sentence 7’s statistic matters because of what it implies about those visitors, so the best revision draws that implication. The others restate importance, add an unsupported detail, or change the subject.",
    ],
    [
      "O",
      "Sentence 10 primarily serves to",
      "rebut the director’s claim by exposing a flaw in its premise",
      "agree with the director’s proposal while suggesting small changes",
      "provide a statistic about internet use in the county",
      "introduce a new group of patrons affected by the closing",
      "The director’s claim assumes patrons can use online services, and sentence 10 answers that this holds only for people who are already online. It is neither agreement nor new data.",
    ],
    [
      "S",
      "Which revision of sentence 11 best addresses the library board?",
      "I urge the board to keep the Eastgate doors open until nine, at least three evenings a week, a modest cost for a service no one else provides.",
      "I urge the library board to do the right thing and keep the doors open until nine.",
      "The board must keep the library open until nine, or it will lose the community’s trust.",
      "Please keep the doors open until nine, which is good for many different people.",
      "To persuade a board, the writer should make a specific request and tie it to cost and necessity. The other versions moralize, threaten, or stay vague.",
    ],
    [
      "O",
      "Which revision of the opening clause of sentence 6 best fits the examples that follow it?",
      "They are people whose days are already full:",
      "They are people who work during the day:",
      "They are mostly adults who have jobs:",
      "They are people who cannot afford books:",
      "One example is a teenager who studies, not someone who works, so “work during the day” does not cover the list. “Days already full” fits both examples; the others are too narrow or add an unsupported claim.",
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
      "Skyscrapers, with their large mirrored faces, are especially dangerous to birds that migrate at night.",
      "Some species of birds are more likely than others to be hurt in collisions.",
      "Cats, too, kill billions of birds each year in North America.",
      "The claim is that houses add up to a large share of deaths because of their number, so the best support explains how small per-house totals become a large total. The others shift to skyscrapers, species, or cats.",
    ],
    [
      "O",
      "Which revision of sentence 3 most clearly shows the cause-and-effect relationship?",
      "A clear pane either reflects the sky and trees or lets them show through, so a bird flying at it sees open space where there is a wall.",
      "A clear pane reflects sky and trees, or shows them through, and so a bird sees open space and a wall.",
      "Because a clear pane is made of glass, birds fly at it, reflecting the sky and the trees.",
      "Reflecting sky and trees, a bird sees a clear pane as open space and a wall.",
      "The first version keeps the reflection and the bird’s mistaken view in the right order, joined by “so.” The others garble the sequence or attach the participle to the wrong subject.",
    ],
    [
      "S",
      "Which revision of sentence 12 would best motivate the blog’s general readers to act?",
      "If you own a window, you can make it safe for birds this weekend with a roll of tape.",
      "Anyone who owns a window can help, if they want to.",
      "People should take responsibility for the birds that die in our windows.",
      "Windows are a serious problem that governments should address through new rules.",
      "A blog audience responds to a specific, easy step they can take themselves. The first revision gives one; the others are vague, scolding, or shift the responsibility to government.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 9, would best explain why the spacing matters?",
      "Small birds will try to fly through any gap that looks big enough to fit through, so closely spaced marks read as a solid surface.",
      "Window glass is made by heating sand to very high temperatures.",
      "Some cities now require bird-safe glass in new buildings.",
      "Birds that fly during migration are more likely to be hurt than those that stay put.",
      "The spacing in sentence 9 only matters if birds treat wide gaps as passable, so the best addition states that reasoning. The others are accurate but unconnected.",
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
      "By the end, I had learned a lot about the painting but felt bored and ready to move on.",
      "By the end, I had learned a great deal, which was probably the museum’s goal.",
      "After ninety seconds, I wanted to look at something else.",
      "The writer’s complaint is that listening replaced looking, so the best revision gives concrete proof of that trade. The others complain of boredom or accept the guide’s approach.",
    ],
    [
      "T",
      "In sentence 2, “a pleasant lecture” is best described as",
      "a deliberate understatement that scales the director’s claim down",
      "a literal summary of what the guide contains",
      "an allusion to a famous series of lectures",
      "an exaggeration meant to mock the director",
      "Set against the director’s lofty “conversation,” the modest phrase deflates the claim with mild, ironic restraint. It does not summarize, allude, or exaggerate.",
    ],
    [
      "S",
      "Which revision of sentence 12 best concludes the review for readers that include museum staff?",
      "With a few pauses and prompts to look, the Harcourt’s guide could offer exactly that experience.",
      "The Harcourt’s guide is not good, and the museum should replace it entirely.",
      "Overall, I rate the guide three stars out of five, which seems fair.",
      "Museum guides, in general, have a long way to go before they please everyone.",
      "The review is critical but constructive, so the closing should offer a practical, hopeful path the staff can act on. The others are harsh, formulaic, or too general.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 10, would best connect the example to sentence 11?",
      "In that silence, the visitor, not the narrator, does the noticing.",
      "Some visitors may not like silence in a museum.",
      "The Dutch painters were famous for their handling of light.",
      "Ten seconds is a short time, but it may feel long in a quiet gallery.",
      "Sentence 11 says attention should be directed, not replaced; the best addition names what the pause accomplishes. The others raise side issues or minor remarks.",
    ],
    [
      "O",
      "In context, sentence 11 functions primarily as",
      "a general principle that follows from the example and prepares for the conclusion",
      "evidence for the claim made in sentence 6",
      "a counterargument to the writer’s thesis",
      "a transition to an unrelated topic",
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
      "Research on homework, which many people have studied, has found that its benefits level off.",
      "Some experts have said that homework’s benefits are not as large as people think.",
      "According to common knowledge, homework’s benefits level off after a while.",
      "Readers trust evidence they can place, so the best revision names the kind and source of the research. The others point vaguely to “many people,” unnamed experts, or common knowledge.",
    ],
    [
      "T",
      "Which revision of sentence 8 best connects the evidence to the writer’s argument?",
      "Learning that costs students their sleep and health undercuts its own purpose.",
      "Students are healthy when they sleep and are not when they do not.",
      "Health is the most important thing for students, so schools should care.",
      "Education is important, and so is health, and the two should go together.",
      "The best sentence draws a conclusion from sentence 7 and ties it back to the aim of schooling. The others state the obvious, rank values vaguely, or repeat an idea.",
    ],
    [
      "S",
      "Which revision of sentence 10 would best anticipate the concerns of teachers reading the op-ed?",
      "Teachers would not lose rigor; they would simply choose the problems that matter most.",
      "Teachers would have to work harder, but that is their job.",
      "Teachers who disagree can take their concerns to the principal.",
      "Teachers would have to choose which problems matter most, and some would not like that.",
      "To win over teachers, the writer should respect their aims and show the cap preserves rigor. The others sound dismissive, deflect, or highlight a drawback.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 11, would best support the writer’s claim?",
      "In one district that adopted a similar limit, test scores held steady while students reported forty more minutes of sleep a night.",
      "Many students say they would like more time for hobbies and friends.",
      "Some schools assign no homework at all in the early grades.",
      "Ninety minutes is longer than a typical class period.",
      "The claim is that a shorter set can teach as well; the best support is a result showing that scores held steady under a cap. The others are tangential facts or opinions.",
    ],
    [
      "O",
      "If sentence 2 were deleted, the paragraph would primarily lose",
      "a concession that shows teachers’ good faith and makes the writer’s critique fairer",
      "evidence that supports the writer’s proposed cap",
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
      "Marshes are really important ecosystems, and everyone should care about them.",
      "Scientists have studied marshes for decades and have learned a great deal about them.",
      "Not every marsh is as large or as healthy as Pelham Marsh.",
      "The paragraph lists concrete jobs the marsh performs, so the best close gathers them in vivid, parallel terms. The others use vague intensifiers or turn to a different topic.",
    ],
    [
      "O",
      "Sentence 7 primarily serves to",
      "offer a recent local example of the marsh’s protective role",
      "introduce the developer’s plan to fill in the marsh",
      "give a history of storms along the bay",
      "provide a counterexample to the claim in sentence 5",
      "After describing what marsh grasses do in the abstract, the sentence shows it with a recent, local event: homes behind the marsh stayed dry. It neither introduces the plan nor contradicts sentence 5.",
    ],
    [
      "S",
      "Which revision of sentence 11 would be most effective in a newsletter that seeks action from its members?",
      "We are asking every member to write to the board before March 12 or to attend the hearing; a sample letter is enclosed.",
      "We are asking every member to do something, if possible.",
      "Members have always supported our work, and we thank them.",
      "The board will have to listen if enough people say something.",
      "An appeal for action works best when it states exactly what to do, by when, and makes it easy. The others are vague, thank without asking, or only predict an outcome.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 3, would best support the claim that the marsh is in danger?",
      "Since 1950, more than half of the bay’s tidal wetlands have been drained or filled for building.",
      "Tall grasses are a common sight in marshes along the coast.",
      "Visitors can reach the marsh by a short footpath from the road.",
      "Marsh birds are known for their distinctive calls in spring.",
      "A claim of danger is best supported by evidence of loss in the past. The other sentences describe the marsh without bearing on a threat.",
    ],
    [
      "O",
      "Which revision of sentence 12 provides the strongest conclusion?",
      "The marsh has protected us quietly for generations; on March 12, it needs us to speak up.",
      "Please make your voice heard, because the marsh cannot speak for itself, and that is why we need you.",
      "Marshes will continue to be destroyed unless something is done about it soon.",
      "If the marsh is filled, the county will have only itself to blame.",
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
      "It is a good machine, and it works well for me.",
      "Typewriters are better than computers in many important ways.",
      "My grandmother would be happy that I still use it.",
      "Sentence 12 says the point is to find the right words, so the best transition states how the machine helps with that. The others praise the machine, compare gadgets, or wander to the grandmother.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 8, would best support the claim made in sentence 7?",
      "My habit of typing a paragraph and then rewriting it twice gave way to writing each sentence once, carefully.",
      "The machine made a loud, rhythmic clatter that filled the kitchen.",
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
      "Typewriters were once common in offices, schools, and homes across the country.",
      "My grandmother had lived in the same house for forty years.",
      "The Underwood was manufactured in Connecticut in the 1940s.",
      "A personal essay needs the writer’s feelings to explain why the object matters. The others give accurate background but no emotional reason.",
    ],
    [
      "O",
      "In context, sentences 9 and 10 mainly serve to",
      "acknowledge the computer’s continuing role while introducing the typewriter’s special use",
      "reject the computer as unfit for serious writing",
      "supply evidence for the claim in sentence 8",
      "summarize the events of the first paragraph",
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
      "Dams are bad for rivers, and they should all be removed as soon as possible.",
      "Rivers are important to wildlife, and wildlife is important to people.",
      "Many people think dams are good, but they are not.",
      "The paragraph reports a specific recovery, so the best sentence draws a modest conclusion from it. The others overgeneralize, make a vague point, or contradict the balanced paragraph that follows.",
    ],
    [
      "O",
      "Sentence 9 (“Not every dam should come down.”) primarily serves to",
      "qualify the preceding argument by acknowledging cases that call for a different conclusion",
      "introduce evidence that the Calder Dam was removed too soon",
      "summarize the results of the dam’s removal",
      "restate the main claim of the first paragraph",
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
      "Spawning is a process that biologists have studied for many years.",
      "Salmon are a popular food fish, caught by both commercial and sport fishers.",
      "Fish ladders are sometimes built at dams to help fish move upstream.",
      "A reader unfamiliar with the term needs a plain description of what fish do when they spawn and why a barrier matters. The others mention related topics without explaining the word.",
    ],
    [
      "E",
      "Which revision of sentence 11 best supports the claim in sentence 12?",
      "But many dams are aging, and repairing one that no longer produces power or water can cost more than the dam is worth.",
      "But many dams are old, and old things often need to be replaced.",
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
      "That is a lot of calls, and it is a high number.",
      "The 412 calls are more than the department answered the year before.",
      "Nobody can deny that 412 is a very large number.",
      "In a speech, a number lands when it is translated into something audiences can picture. The first revision does so; the others repeat the idea, add an unsupported comparison, or insist.",
    ],
    [
      "T",
      "In context, the anecdote in sentence 7 mainly serves to",
      "illustrate with a light, specific story the care the speaker praises in sentence 8",
      "provide evidence that the department answers too many calls",
      "criticize the volunteer for risking his own safety",
      "introduce the request that follows in the third paragraph",
      "The humorous detail of the dog’s bowl makes concrete the claim that the department looks after everything that matters. It is not criticism, evidence of overwork, or the start of the request.",
    ],
    [
      "O",
      "Which revision of sentence 9 would best provide a transition into the request?",
      "Now that you have heard what you do, let me ask for something in return.",
      "I also have a request, which is a different thing.",
      "Finally, there is a request that I have.",
      "Requests are something I will now make.",
      "A good transition links the praise just given to the appeal that follows. The first version makes that link; the others only announce a request in awkward or empty terms.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 13, would best support the speaker’s claim?",
      "Of the last ten members who joined, nine said that a friend or relative had asked them first.",
      "Joining the department requires forty hours of training in the first year.",
      "The department holds a pancake breakfast every spring to raise money for equipment.",
      "Many young people today are busy with school, jobs, and other activities.",
      "Sentence 13 claims asking matters, so the best support is evidence that members tended to join because someone asked. The others give unrelated facts or a general excuse.",
    ],
    [
      "O",
      "Which sentence would best conclude the speech?",
      "So tonight, before the coffee gets cold, think of one name, and promise yourself you will ask.",
      "Thank you again for your service, and I hope you enjoy the rest of your evening.",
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
      "The difference is not the sky, but it is the light we send up into it.",
      "The difference is not the sky, it is the light we send up into it.",
      "Not being the sky, the difference is the light we send up into it.",
      "The correlative “not … but” sets the false cause against the true one and keeps the sentence parallel. The others use a splice, a clumsy “but it is,” or a dangling phrase.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 6, would best clarify the significance of the measurement?",
      "At that rate, the glow over a city would double in about thirty-five years.",
      "Astronomers use special instruments to measure the brightness of the sky.",
      "Skyglow is most noticeable on nights when clouds hang low.",
      "Some astronomers have moved their telescopes to remote mountaintops.",
      "Two percent a year is hard to judge by itself, so the best addition converts it into a doubling time that readers can grasp. The others describe methods or side effects.",
    ],
    [
      "T",
      "In sentence 10, “it turns out” primarily serves to",
      "signal that the conclusion may surprise readers and is drawn from the examples just given",
      "express the writer’s uncertainty about the claim",
      "introduce a counterargument to the previous sentences",
      "cite an authority for the claim",
      "The phrase frames the statement as a finding that follows from the birds and turtles. It does not hedge, rebut, or cite an expert.",
    ],
    [
      "S",
      "Which revision of sentence 14 would best close the essay for readers who may fear that less light means less safety?",
      "The stars are free, and with a few careful choices we can have them back without giving up safe streets.",
      "The stars are free, and everyone who cares about nature should help.",
      "We should turn off all the lights at night, so the stars will be free again.",
      "Stars are beautiful, and they have inspired poets and scientists for thousands of years.",
      "The essay has argued that careful design keeps streets safe, so the best close reassures readers on that point. The others moralize, overreach, or turn to a different theme.",
    ],
    [
      "O",
      "Sentence 11 (“The fix does not require darkness.”) primarily serves to",
      "anticipate a reader’s worry and prepare for the specific remedies that follow",
      "restate the problem described in the first paragraph",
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
      "These programs work, and they work very well in other places.",
      "Switzerland is a small country with many apprenticeships and a strong economy.",
      "Other countries have tried apprenticeships, and some have had success with them.",
      "A claim that programs work needs a link to the evidence just given; the best revision reads the Swiss figures as support for apprenticeships as a route to jobs. The others stay vague or change focus.",
    ],
    [
      "O",
      "Sentences 9 and 10 mainly serve to",
      "acknowledge a limitation and recast it as a reason for action",
      "reject an objection without addressing it",
      "introduce a new argument unrelated to the editorial’s thesis",
      "summarize the evidence from Switzerland",
      "The writer admits that apprenticeships are scarce and then argues that this is why more should be built. The sentences do not dodge the objection, change the subject, or recap the Swiss case.",
    ],
    [
      "S",
      "Which revision of sentence 2 would best acknowledge readers who value a college degree while preparing for the writer’s turn?",
      "For many students, it does, and nothing here is meant to close that road.",
      "For many students, it does, but they are the lucky ones.",
      "For some, it does, though college is overrated.",
      "Many students do well in college, and that is not the point I am making here, which is something else.",
      "A respectful concession keeps skeptical readers listening and prepares for “But” in sentence 3. The others sound dismissive, insult college, or ramble.",
    ],
    [
      "E",
      "Which revision of sentence 4 best establishes the credibility of the statistic?",
      "According to federal data, about four in ten students who start a bachelor’s degree do not finish within six years, and many carry debt without a degree to show for it.",
      "People say that about four in ten students who start a bachelor’s degree do not finish within six years, and many carry debt.",
      "It is a fact that about four in ten students who start a bachelor’s degree do not finish within six years.",
      "About four in ten, maybe more, of the students who start a bachelor’s degree fail to finish.",
      "Naming the kind of source tells readers where the number comes from. The other versions rely on hearsay, assertion, or a hedge that weakens the figure.",
    ],
    [
      "O",
      "Which sentence, if added after sentence 11, would best develop the proposal?",
      "In that arrangement, a student could earn wages and college credit at once, and employers would train the workers they hope to hire.",
      "Some community colleges are larger than the universities near them.",
      "Employers already complain that they cannot find workers with the right skills.",
      "Switzerland has used this system for more than a century.",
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
      "Seed libraries work in the same way as book libraries, since residents borrow items.",
      "Residents may borrow seeds, plant them, and then return seeds after the harvest.",
      "The seed library is a library of seeds that people can borrow.",
      "The revision should extend the idea rather than restate it; the first version adds how the collection renews itself. The others repeat what the opening sentence already says.",
    ],
    [
      "T",
      "Which revision of sentence 8 best suits a formal proposal?",
      "Seed libraries now operate in communities across North America, which suggests a model that others can sustain.",
      "Seed libraries are very popular in many places, so ours will be too.",
      "Everyone loves seed libraries, and ours will be great.",
      "Lots of towns have them, and they are cool.",
      "A funder reads for evidence and a professional register. The best revision is measured, names a pattern, and draws a modest inference; the others are casual or overconfident.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 7, would best support the claim it makes?",
      "A single tomato plant, for example, can yield ten pounds or more in a season.",
      "Gardens need sun, water, and soil that is neither too wet nor too dry.",
      "Seeds are small, so they are easy to store and to hand out.",
      "Some seeds are sold in stores for only a few dollars a packet.",
      "The claim is that a packet can yield many pounds, so the best support gives a concrete yield. The others describe growing conditions, storage, or store prices.",
    ],
    [
      "S",
      "Which revision of sentence 12 best fits a funder’s interest in accountability?",
      "If these measures are met, the collection will renew itself each year and can continue without further grant support.",
      "We believe the project will be a lasting asset to the people we serve, and we hope you will agree.",
      "This project is one of the most important the library has ever proposed.",
      "Residents will be grateful to the foundation for its generous support.",
      "Funders want to know results and sustainability. The best revision ties the measures in sentence 11 to a lasting outcome; the others rely on belief, boast, or flatter.",
    ],
    [
      "O",
      "Sentence 6 functions primarily to",
      "qualify the claim by stating what the project does and does not do, which builds credibility",
      "introduce a complaint about local grocery stores",
      "provide statistics about food prices in the county",
      "shift the subject to the cost of the project",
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
      "Children like being read to, and that is a good reason to do it.",
      "Many children also like to read on their own, especially at the end of a long day.",
      "Parents who read aloud are likely to be good parents in other ways too.",
      "Sentence 7 says that reading aloud lets a child meet stories early; the best follow-up shows a benefit of that early meeting. The others offer preference, a different habit, or a vague judgment.",
    ],
    [
      "S",
      "Which sentence, if added after sentence 10, would best appeal to busy parents?",
      "It asks for no preparation, no equipment, and no more time than one episode of a television show.",
      "Some parents find it hard to make time for anything outside work and chores.",
      "Reading aloud is recommended by librarians and teachers across the country.",
      "Screens, of course, are not all bad, and some of them are useful for learning.",
      "Busy readers are persuaded by low cost and ease, so the best addition emphasizes how little the habit demands. The others sympathize, cite authority, or concede an unrelated point.",
    ],
    [
      "O",
      "Sentence 11 (“It does not have to be a novel.”) primarily serves to",
      "anticipate an assumption that might discourage parents and widen the options",
      "restate the thesis of the essay in other words",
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
      "I am really proud of that, and I think I should be.",
      "Many students could have done what I did if they had tried.",
      "The city council was very impressed with our report.",
      "A committee reads for what the applicant learned and can do, so the best revision turns the result into a reflective claim. The others boast, belittle others, or report praise.",
    ],
    [
      "E",
      "Which sentence, if added after sentence 10, would best show the writer’s method?",
      "We stood at each crossing for an hour at the start and end of the school day, counting the cars that did not stop.",
      "The households we surveyed were friendly and gave helpful answers.",
      "Our team met in the school library every Tuesday afternoon.",
      "We worked very hard on the survey, and it took many weeks.",
      "The best addition gives a specific observation method that supports the survey’s findings. The others offer pleasantries, logistics, or general effort.",
    ],
    [
      "O",
      "Sentence 7 (“I realized that every map is a choice about what matters.”) primarily serves to",
      "state an insight that connects the childhood project to the writer’s goal",
      "introduce a counterargument to the writer’s plan",
      "summarize the results of the survey in the third paragraph",
      "provide a transition to an unrelated anecdote",
      "The insight links the drawn map in the first paragraphs to the statement about urban planning in sentence 8. It does not oppose the writer’s plan, summarize the survey, or change topic.",
    ],
    [
      "O",
      "Which of the following combines sentences 4 and 5 most effectively?",
      "By the time I finished, I had a map no city office would have recognized, because it showed none of what such maps show: property lines, utility poles, zoning.",
      "By the time I finished, I had a map no city office would have recognized, it showed none of the things such maps show: property lines, utility poles, zoning.",
      "No city office would have recognized my map, finishing, and it showing none of the things such maps show.",
      "By the time I finished, I had a map that showed none of the things such maps show; and no city office would have recognized it, property lines, utility poles, zoning.",
      "The first version keeps the cause-and-effect link and the list in a single correct sentence. The others splice clauses, break the grammar, or misplace the list.",
    ],
    [
      "S",
      "Which revision of sentence 13 would best conclude the essay?",
      "I am more proud, though, of what I learned: change begins with listening, and so should the maps that guide it.",
      "Though I am proud, I learned that I should always listen to other people.",
      "Change takes a long time and many people, so students should not give up.",
      "I want to thank the committee for considering my application.",
      "The strongest conclusion returns to the essay’s central image of maps and links it to the lesson. The others stay general, give advice, or turn to thanks.",
    ],
  ],
);

export const ENGLISH_LANGUAGE_MCQ_2: Partial<ApBank> = { mcq: items };
