import type { ActWrittenSet } from "./act-forms";

/*
 * ACT English, part D: ten original personal essays about places and community.
 * Underlines are numbered 1 to 10 in passage order; question n has ref n unless it is a
 * keep-or-delete question whose choices are reasons (those carry no ref).
 */

type Q = ActWrittenSet["questions"][number];

/** An underline whose current wording is wrong: the key is a rewrite placed at position `pos` (1 to 3). */
function err(
  set: string,
  n: number,
  skill: string,
  key: string,
  wrong: [string, string],
  pos: 1 | 2 | 3,
  explanation: string,
  prompt = "",
): Q {
  const rest = [...wrong];
  rest.splice(pos - 1, 0, key);
  return { id: `${set}-${n}`, skill, prompt, choices: ["NO CHANGE", ...rest], answer: pos, explanation, ref: n };
}

/** An underline that is already correct: the key is NO CHANGE. */
function ok(
  set: string,
  n: number,
  skill: string,
  wrong: [string, string, string],
  explanation: string,
  prompt = "",
): Q {
  return { id: `${set}-${n}`, skill, prompt, choices: ["NO CHANGE", ...wrong], answer: 0, explanation, ref: n };
}

/** A keep-or-delete style question whose four choices are reasons. */
function reasons(
  set: string,
  n: number,
  skill: string,
  prompt: string,
  choices: [string, string, string, string],
  answer: number,
  explanation: string,
): Q {
  return { id: `${set}-${n}`, skill, prompt, choices, answer, explanation };
}

const KEEP_DELETE = "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?";

/* ---------------------------------------------------------------- 1 */
const FISHING = "ed-fishing-dock";
const fishing: ActWrittenSet = {
  id: FISHING,
  passage: {
    id: FISHING,
    title: "Still Water",
    paragraphs: [
      "Every July, my grandfather woke me before the sun [[1|came up, and]] we walked down to the dock behind his cabin on Lake Marren. I was nine years old, and I believed that fishing was mostly about patience, a virtue I [[2|was lacking of]]. He handed me a rod nearly as tall as I was and told me to sit still.",
      "For the first week, I caught nothing but weeds. Grandpa Ellis never [[3|scolded me, instead]] he showed me how to read the water: the dark patches where the lake dropped away, the [[4|ripples, that meant]] minnows were near the surface, and the way the reeds leaned just before a breeze arrived. [[5|He explained all of this in a low voice, a voice so quiet that I had to lean toward him to hear.]] I nodded as though I understood every word.",
      "By the second week, I had learned to wait. One morning the line [[6|jerks]] and went taut, and I felt the tug all the way up my arms. [[7|Yanking the rod too hard, the perch sailed over my head]] and landed in the grass behind us. Grandpa laughed so hard that he had to sit down on an overturned bucket, and then I laughed too. [[8|Still,]] I had never been prouder of anything in my life.",
      "That night, Grandpa fried the perch in a black skillet while I watched from a stool and my grandmother hummed in the next room. [[9|The skillet had been manufactured by a company in Ohio that closed its factory in 1962.]] The fish was small and mostly bones, but I ate every bite and asked for more.",
      "I am older now, and Grandpa Ellis is gone, but I still return to the dock each July. I bring my own rod, and I sit still on the same weathered boards. [[10|Fishing taught me many valuable lessons.]]",
    ],
  },
  questions: [
    ok(FISHING, 1, "Commas and conjunctions", ["came up; and", "came up: and", "came up, and,"],
      "The words before and after “and” are two independent clauses, so a comma belongs before the conjunction. A semicolon or colon cannot sit directly before “and,” and the extra comma after it interrupts the second clause."),
    err(FISHING, 2, "Idioms", "lacked", ["lacked in", "did lack of"], 1,
      "“Lacked” is the direct, idiomatic verb meaning “did not have.” “Was lacking of” and “lacked in” both attach a preposition that the idiom does not take, and “did lack of” is not idiomatic."),
    err(FISHING, 3, "Sentence boundaries", "scolded me; instead,", ["scolded me instead,", "scolded me, instead,"], 3,
      "Two complete thoughts need a semicolon or a period between them. The original and the versions with only commas, or no punctuation, splice or run the two independent clauses together."),
    err(FISHING, 4, "Punctuation", "ripples that meant", ["ripples; that meant", "ripples: that meant"], 2,
      "“That meant minnows were near the surface” restricts which ripples are meant, so no punctuation should come before “that.” A comma, semicolon or colon would wrongly cut the modifier off from its noun."),
    err(FISHING, 5, "Concision", "He explained all of this in a voice so quiet that I had to lean toward him to hear.",
      ["He explained all of this quietly in a low voice, so quietly that I had to lean toward him.",
        "He explained all of this in a low, quiet voice, and his voice was quiet enough that I had to lean toward him."], 3,
      "The original says “voice” twice and repeats the idea of quietness. The shortest accurate version states it once; the other choices add more repetition of “quietly” or “quiet.”"),
    err(FISHING, 6, "Verb tense", "jerked", ["had jerked", "was jerking"], 1,
      "The paragraph is narrated in the past, and “jerked” matches “went taut” and “felt.” The present tense in the original clashes, while “had jerked” and “was jerking” break the parallel with “went taut.”"),
    err(FISHING, 7, "Modifiers", "I yanked the rod too hard, and the perch sailed over my head",
      ["Having yanked the rod too hard, the perch sailed over my head", "The rod yanked too hard, the perch sailed over my head"], 2,
      "A perch cannot yank a rod, so the opening phrase dangles. Naming the narrator as the one who yanked, in its own clause, fixes the problem; the other versions still attach the action to the fish or to the rod.",
      "Which choice best avoids a misplaced or dangling modifier?"),
    ok(FISHING, 8, "Transitions", ["Consequently,", "In addition,", "For instance,"],
      "The narrator was proud despite the embarrassing mishap, so “Still,” shows the right contrast. “Consequently” suggests the mishap caused the pride, and “in addition” and “for instance” do not signal contrast."),
    reasons(FISHING, 9, "Relevance", KEEP_DELETE,
      ["Kept, because it explains how the skillet gave the fish its flavor.",
        "Kept, because it adds background about the narrator’s family history.",
        "Deleted, because it turns to the maker of the skillet, a detail unrelated to the narrator’s experience.",
        "Deleted, because it contradicts the statement that the perch was fried in a black skillet."],
      2,
      "The sentence about the factory in Ohio draws attention away from the narrator and Grandpa’s kitchen without adding to the story. It does not contradict anything, and it says nothing about flavor or family."),
    err(FISHING, 10, "Conclusions", "In the quiet before sunrise, I can still hear his low voice telling me to wait.",
      ["Lake Marren is home to perch, bass, and walleye.", "Many people enjoy fishing as a hobby."], 1,
      "The essay opens with a pre-dawn walk and Grandpa’s instruction to sit still, so an ending that returns to that image closes the essay well. The other choices are generic or off-topic facts.",
      "Which choice most effectively concludes the essay by echoing the first paragraph?"),
  ],
};

/* ---------------------------------------------------------------- 2 */
const HARDWARE = "ed-hardware-store";
const hardware: ActWrittenSet = {
  id: HARDWARE,
  passage: {
    id: HARDWARE,
    title: "Aisle Nine",
    paragraphs: [
      "The summer I turned sixteen, I took a job at Delgado Hardware, a narrow store on Fifth Street that [[1|smelled of, cut wood, machine oil, and fertilizer]]. My first task was to learn where everything was kept, which was harder than it sounded. The store [[2|have]] more than eleven thousand items, and Mr. Delgado had arranged them according to a system that existed only in his head. I spent my first morning with a clipboard, sketching a map of the aisles and crossing out the parts I had gotten wrong, until the page was more eraser smudge than ink.",
      "Customers [[3|asked me questions, I could not answer]] on my first day: how to fix a running toilet, which screw would hold a mirror to plaster, whether a certain paint could survive a Texas summer. Each time, I walked the customer to the back and found Mr. Delgado, who [[4|never once, seemed bothered]] by the interruption. [[5|He wiped his hands on his apron, listened with total focus, and then broke the whole thing down like it was some wicked-cool puzzle.]]",
      "By July, I had [[6|began]] to recognize the regulars. Mrs. Okonkwo bought a single tomato cage every Tuesday. Two brothers came every Saturday to buy nails and bolts for [[7|they’re]] father’s fishing boat. [[8|In fact,]] I learned more about the neighborhood from those short conversations than I had in sixteen years of living in it. By closing time, my feet ached, but I never wanted to leave.",
      "On my last day, Mr. Delgado handed me [[9|two things]]. The first was an envelope containing my pay. The second was a small wooden box. Inside was a slotted screwdriver, its handle worn smooth from years of use. I still keep it in my desk drawer, and whenever a screw refuses to turn, I remember the aisle where I learned that asking for help is [[10|not a weakness, but rather it’s a skill]].",
    ],
  },
  questions: [
    err(HARDWARE, 1, "Punctuation", "smelled of cut wood, machine oil, and fertilizer",
      ["smelled of: cut wood, machine oil, and fertilizer", "smelled of cut wood machine oil and fertilizer"], 2,
      "The preposition “of” takes the whole list as its object, so no comma belongs after it. The list itself needs commas between its items, which the version without any commas lacks, and a colon after “of” is also wrong."),
    err(HARDWARE, 2, "Verb tense", "had", ["having", "has had"], 1,
      "The subject “store” is singular and the narration is in the past, so “had” is correct. “Have” disagrees with the subject, “has had” changes the tense, and “having” leaves the clause without a main verb."),
    err(HARDWARE, 3, "Punctuation", "asked me questions I could not answer", ["asked me questions; I could not answer", "asked me questions that, I could not answer"], 1,
      "“I could not answer” restricts which questions are meant and so takes no comma. A comma, semicolon or misplaced comma after “that” breaks the link between the noun and its modifier."),
    err(HARDWARE, 4, "Punctuation", "never once seemed bothered", ["never, once seemed bothered", "never once; seemed bothered"], 3,
      "No punctuation should separate the adverbs “never once” from the verb “seemed.” Commas or a semicolon here would break up a single predicate."),
    err(HARDWARE, 5, "Tone and style", "Mr. Delgado wiped his hands on his apron, listened carefully, and then explained the problem as though it were a puzzle he had been waiting all week to solve.",
      ["He wiped his hands, listened up, and then spilled the whole answer like it was no big deal at all.", "He wiped his hands on his apron, listened, and then, like, totally explained everything."], 1,
      "The essay is reflective and fairly formal, and the key matches that tone. The original and the other choices use slang such as “wicked-cool,” “spilled” and “like, totally.”",
      "Which choice is most consistent with the reflective, fairly formal tone of the essay?"),
    err(HARDWARE, 6, "Verb forms", "begun", ["begin", "beginning"], 2,
      "The past perfect “had” needs the past participle “begun.” “Began” is the simple past form, and “begin” and “beginning” cannot follow “had.”"),
    err(HARDWARE, 7, "Pronouns", "their", ["there", "they"], 3,
      "A possessive pronoun is needed before “father’s.” “They’re” means “they are,” “there” points to a place, and “they” is a subject pronoun."),
    ok(HARDWARE, 8, "Transitions", ["However,", "For example,", "Meanwhile,"],
      "The final sentence strengthens the point that the short conversations mattered, and “In fact” signals that emphasis. “However” and “meanwhile” do not fit, and “for example” would suggest a case of what came before."),
    ok(HARDWARE, 9, "Introductions", ["an envelope", "a lot of different items", "a farewell speech and a long list of chores"],
      "The next sentences name exactly two items, the envelope and the box, so “two things” prepares for them. The other choices name only one, are vague, or introduce details the passage never gives.",
      "Which choice most effectively introduces the two items described in the sentences that follow?"),
    err(HARDWARE, 10, "Concision", "a skill, not a weakness", ["not a weakness, instead of that, it is a skill", "not a weakness, and, it is also a kind of skill"], 2,
      "“A skill, not a weakness” states the contrast in the fewest words. The original and the other choices pad the idea with “but rather,” “instead of that” or “a kind of.”"),
  ],
};

/* ---------------------------------------------------------------- 3 */
const MARKET = "ed-night-market";
const market: ActWrittenSet = {
  id: MARKET,
  passage: {
    id: MARKET,
    title: "Thursday Lights",
    paragraphs: [
      "Every Thursday from May through October, the parking lot behind Calloway Hardware [[1|transformed]] into a market. By six o’clock, strings of paper lanterns hang between the lamp posts, [[2|and vendors unfold their tables]] under striped awnings. I have lived two blocks from the lot all my life, yet I never tire of the moment when the first stove is lit and the smell of onions and charcoal drifts over the fence. It feels like the whole neighborhood has exhaled at once.",
      "The vendors [[3|represents]] a mix of old and new. Mrs. Pham has sold grilled corn from the same cart for thirty years, and she still remembers the order of every regular. Two stalls down, two sisters from Oaxaca sell tamales; across the aisle, [[4|a teenager named Dario, repairs phones]] on an upturned crate.",
      "What I love most is how unhurried the evening feels. Customers stop to talk with the vendors, and strangers [[5|share tables, they compare]] what they have bought. The music from a speaker [[6|that has been hung up on a pole]] mixes with the sizzle of oil and the murmur of a dozen languages. Children chase one another between the tables, and no one scolds them.",
      "Last winter, [[7|their]] was talk of closing the market. The city council said the lot was needed for a parking garage, [[8|however, residents]] said the market was the only place where the whole neighborhood gathered. [[9|The council meeting was held in the high school cafeteria, which also serves as the neighborhood polling place.]]",
      "Four hundred residents signed a petition, and on the last Thursday of the season, the council voted to keep the market for another year. That night, the lot filled with applause, laughter, and the smell of roasting corn, and the vendors stayed long after the usual closing time. [[10|I am glad the market was saved.]]",
    ],
  },
  questions: [
    err(MARKET, 1, "Verb tense", "transforms", ["had transformed", "transforming"], 1,
      "The paragraph describes a weekly routine in the present tense (“hang,” “tire,” “drifts”), so “transforms” fits. “Transformed” and “had transformed” shift to the past, and “transforming” leaves the sentence without a verb."),
    ok(MARKET, 2, "Sentence boundaries", ["while vendors, unfold their tables", "and vendors unfolding their tables", "vendors unfold their tables"],
      "A comma plus “and” correctly joins two independent clauses. Dropping the conjunction creates a comma splice, “unfolding” leaves a fragment, and the comma after “vendors” separates a subject from its verb."),
    err(MARKET, 3, "Subject-verb agreement", "represent", ["is representing", "has represented"], 2,
      "The plural subject “vendors” takes the plural verb “represent.” The singular verbs in the original and the other choices do not agree with it."),
    err(MARKET, 4, "Punctuation", "a teenager named Dario repairs phones", ["a teenager, named Dario repairs phones", "a teenager named Dario; repairs phones"], 1,
      "No comma should separate the subject “teenager named Dario” from its verb “repairs.” Placing a comma or semicolon in that spot, as the other choices do, breaks the sentence."),
    err(MARKET, 5, "Sentence boundaries", "share tables and compare", ["share tables, and compare", "share tables they compare"], 3,
      "“Share” and “compare” are two verbs sharing the subject “strangers,” so “and” joins them with no comma. The original is a comma splice, and the other choices either add an unneeded comma or run the clauses together."),
    err(MARKET, 6, "Concision", "hung on a pole", ["which is hanging up there on a pole", "that somebody hung up on top of a pole"], 2,
      "“Hung on a pole” says everything needed. The longer versions repeat information with “has been,” “up” and “on top of,” or add wordy phrases that do nothing."),
    err(MARKET, 7, "Pronouns", "there", ["they’re", "it’s"], 3,
      "“There was talk” is the expletive construction meaning that talk existed. “Their” is possessive, “they’re” means “they are,” and “it’s” means “it is.”"),
    err(MARKET, 8, "Transitions", "but residents", ["so residents", "furthermore, residents"], 1,
      "The council’s plan and the residents’ view are in direct conflict, so “but” is needed, and it also fixes the comma splice. “So” and “furthermore” suggest agreement or result, which is the opposite of what happens."),
    reasons(MARKET, 9, "Relevance", KEEP_DELETE,
      ["Kept, because it explains why the council wanted to build a garage.",
        "Kept, because it shows that supporters of the market attended the meeting.",
        "Deleted, because it gives details about the meeting room that do not advance the paragraph’s focus on the disagreement.",
        "Deleted, because it suggests the cafeteria was too small for everyone who came."],
      2,
      "The paragraph is about the clash between the council and the residents. The location of the meeting adds nothing to that, and the sentence says nothing about the garage or the size of the crowd."),
    err(MARKET, 10, "Conclusions", "As the lanterns rose over the lamp posts once more, I joined the line at Mrs. Pham’s cart, certain that the lot behind Calloway Hardware was exactly where the neighborhood belonged.",
      ["Many cities have night markets that attract both residents and tourists.", "The council has made several decisions about the lot over the years."], 1,
      "The essay opens with lanterns, vendors and the lot behind the hardware store, so a closing scene that returns to those images works best. The others drift to general statements the essay does not develop.",
      "Which choice most effectively concludes the essay by returning to the image in the first paragraph?"),
  ],
};

/* ---------------------------------------------------------------- 4 */
const BIKE = "ed-bicycle-restoration";
const bike: ActWrittenSet = {
  id: BIKE,
  passage: {
    id: BIKE,
    title: "The Green Schwinn",
    paragraphs: [
      "In my uncle’s garage, behind the lawn mower and a stack of paint cans, I found a bicycle so rusty that its chain had fused into a [[1|single brown lump]]. I was thirteen and had never repaired anything more complicated than a flat tire, [[2|but I am asking]] my uncle if I could keep it.",
      "He shrugged and said that if I could make it roll, it was mine. That weekend, I borrowed a library book on bicycle repair and spread its pages across the garage floor. [[3|Still new to the tools, the wrenches kept slipping from my hands]], and the first time I tried to remove the left pedal, I turned it the wrong way and tightened it instead. My uncle, who had been watching from the doorway, [[4|didn’t say, anything]]. He simply handed me a rag and tapped the diagram that showed the left pedal threaded in reverse.",
      "[[5|Eventually,]] the bicycle began to change. I scraped away the rust with steel wool, [[6|replaced the cables, and I oiled]] every moving part until it spun without a sound. I saved my allowance for new tires, and when the clerk at Hartley Cycles saw what I was carrying, he [[7|gave me a discount, and said]] that restoring an old Schwinn was the best use of a summer.",
      "The day I finished, I wheeled the bicycle into the driveway and [[8|climbs on]]. [[9|Many cyclists today prefer lightweight aluminum frames to the heavy steel frames of the 1970s.]] The chain hummed. The wind pushed my hair back, and for the first time in months I rode all the way down Alder Street without stopping, past the corner store and the empty ball field, until my legs finally gave out.",
      "In the years since, I have restored four more bicycles, but the old Schwinn remains the one I ride most. [[10|That summer taught me a lot about bicycles.]]",
    ],
  },
  questions: [
    ok(BIKE, 1, "Punctuation", ["single, brown lump", "single brown, lump", "single; brown lump"],
      "“Single” and “brown” are not coordinate adjectives (one describes number, the other color), so no comma goes between them. Placing a comma or semicolon within the phrase would wrongly break it."),
    err(BIKE, 2, "Verb tense", "but I asked", ["but I have asked", "but I will ask"], 1,
      "The surrounding narration is in the past, and the request happened then, so the simple past “asked” is correct. The present progressive and the other choices clash with the time frame."),
    err(BIKE, 3, "Modifiers", "Still new to the tools, I kept losing my grip on the wrenches",
      ["Still new to the tools, a firm grip on the wrenches kept slipping away", "Still new to the tools, there were wrenches that kept slipping from my hands"], 2,
      "The opening phrase must describe the subject that follows it, and only the narrator, “I,” can be new to the tools. The wrenches and a grip cannot, and “there were wrenches” names no person at all.",
      "Which choice best avoids a misplaced or dangling modifier?"),
    err(BIKE, 4, "Punctuation", "didn’t say anything", ["didn’t say; anything", "didn’t, say anything"], 3,
      "The verb “say” and its object “anything” belong together, so no punctuation should come between them. Each of the other choices places a mark inside the verb phrase."),
    ok(BIKE, 5, "Transitions", ["Nevertheless,", "For example,", "Instead,"],
      "After the clumsy first attempt, “Eventually” shows the passage of time as the bicycle improves. “Nevertheless,” “for example” and “instead” do not describe a gradual change."),
    err(BIKE, 6, "Parallel structure", "replaced the cables, and oiled", ["replaced the cables, I oiled", "replaced the cables, also oiling"], 1,
      "The sentence lists three actions that share the subject “I”: scraped, replaced and oiled. The extra “I” and the other choices break that parallel list or create a comma splice."),
    err(BIKE, 7, "Punctuation", "gave me a discount and said", ["gave me a discount; and said", "gave me a discount, and, said"], 2,
      "“Gave” and “said” are two verbs sharing the subject “he,” so no comma comes before “and.” The semicolon and the extra commas in the other choices interrupt the compound predicate."),
    err(BIKE, 8, "Verb tense", "climbed on", ["was climbing on", "had climbed on"], 3,
      "The narration is in the past, and “climbed on” parallels “wheeled.” The present tense clashes, and the other choices distort the order of events."),
    reasons(BIKE, 9, "Relevance", KEEP_DELETE,
      ["Kept, because it explains why the narrator chose to restore a steel-framed bicycle.",
        "Kept, because it gives the reader useful background on the history of bicycles.",
        "Deleted, because it interrupts the narrator’s first ride with a general comment about cycling trends.",
        "Deleted, because it conflicts with the earlier statement that the narrator repaired the bicycle by hand."],
      2,
      "The paragraph builds toward the moment of riding the finished bicycle. A general remark about aluminum frames halts that moment and has no link to the narrator’s story."),
    err(BIKE, 10, "Conclusions", "Whenever I stop by his garage to borrow a wrench, my uncle still hands it over without a word, and I still pretend I know exactly what to do with it.",
      ["Bicycles are a clean and efficient form of transportation.", "Four bicycles is not many compared with what some collectors own."], 3,
      "The essay began in the uncle’s garage and relied on his quiet help, so an ending that returns to him gives a satisfying close. The other choices are general or irrelevant statements.",
      "Which choice most effectively concludes the essay by returning to the uncle’s role in the story?"),
  ],
};

/* ---------------------------------------------------------------- 5 */
const TRAIL = "ed-ridgeback-trail";
const trail: ActWrittenSet = {
  id: TRAIL,
  passage: {
    id: TRAIL,
    title: "The Ridgeback Trail",
    paragraphs: [
      "The Ridgeback Trail begins behind a gas station in the town of Harlan, and for years I had [[1|drove]] past it without noticing. Then, one October morning, my neighbor Iris Walters, a retired surveyor, [[2|knocked on my door with two walking sticks, and told]] me she was tired of hiking alone. I had not hiked since college, and my boots still held a layer of dust, but I could not think of a good excuse, so I laced them up and followed her across the road.",
      "The first mile climbs gently [[3|through, a forest]] of hemlock and birch. After that, the path narrows, and the roots [[4|forms]] a staircase that I learned to climb with my hands as much as my feet. Iris walked ahead of me, naming every plant we [[5|passed: wintergreen, trillium, and Solomon’s seal]].",
      "At the two-mile mark, the trees open onto a granite ledge above the valley. Standing there for the first time, I felt [[6|wicked tiny]]. The river, [[7|who]] winds below like a strip of dull silver, is so far away that its sound never reaches the ledge. We usually eat our sandwiches there in silence, and Iris points out hawks that I would never have seen on my own.",
      "Iris insists the best view comes in November, when the leaves have fallen and the far ridges appear in layers of blue. [[8|Nevertheless,]] we have hiked the trail every month for three years, in rain, in heat, and once in a surprise snowstorm.",
      "[[9|Last spring, we joined the volunteers who maintain the Ridgeback Trail.]] On Saturday mornings, we cut back brush, clear storm debris, and replace the wooden steps that rot each winter. Iris, who is seventy-one, swings a mattock like a woman half her age while I carry the lumber. [[10|The trail has taught me about hiking.]]",
    ],
  },
  questions: [
    err(TRAIL, 1, "Verb forms", "driven", ["drive", "driving"], 1,
      "After “had,” the past participle “driven” is required. “Drove” is the simple past form, and “drive” and “driving” cannot complete the past perfect."),
    err(TRAIL, 2, "Punctuation", "knocked on my door with two walking sticks and told",
      ["knocked on my door with two walking sticks; and told", "knocked on my door with two walking sticks. And told"], 3,
      "“Knocked” and “told” are two verbs sharing one subject, so no punctuation precedes “and.” A comma, semicolon or period there splits a single compound predicate, and a period would leave a fragment."),
    err(TRAIL, 3, "Punctuation", "through a forest", ["through; a forest", "through a, forest"], 2,
      "The preposition “through” is followed directly by its object, so no punctuation belongs between them. Commas or a semicolon would break the prepositional phrase."),
    err(TRAIL, 4, "Subject-verb agreement", "form", ["forming", "has formed"], 1,
      "The plural subject “roots” takes the plural verb “form.” “Forms” and “has formed” are singular, and “forming” is not a finite verb."),
    ok(TRAIL, 5, "Colons and lists", ["passed; wintergreen, trillium, and Solomon’s seal", "passed wintergreen, trillium, and Solomon’s seal", "passed: wintergreen, trillium, and, Solomon’s seal"],
      "A colon correctly follows a complete clause to introduce a list of examples. A semicolon there is wrong, dropping the colon causes a run-on, and the last version misplaces a comma inside the list."),
    err(TRAIL, 6, "Tone and style", "remarkably small", ["super teeny", "kind of pint-sized"], 2,
      "The essay uses clear, mildly formal language. “Remarkably small” fits that tone, while “wicked tiny,” “super teeny” and “kind of pint-sized” are slangy.",
      "Which choice is most consistent with the style and tone of the essay?"),
    err(TRAIL, 7, "Pronouns", "which", ["that", "whom"], 3,
      "The clause adds nonessential information about a river, a thing, so “which” is correct. “Who” and “whom” refer to people, and “that” cannot follow a comma in a nonrestrictive clause."),
    ok(TRAIL, 8, "Transitions", ["Therefore,", "Likewise,", "As a result,"],
      "Iris says the best view comes in November, yet they hike all year, a contrast that “nevertheless” signals. The other choices suggest agreement or consequence."),
    ok(TRAIL, 9, "Introductions", ["Many trails in the county are open year-round, though conditions vary.", "Iris and I rarely speak while we hike.", "Winter is hard on any wooden structure."],
      "The paragraph is about volunteering to maintain the trail, and the original sentence announces exactly that. The other choices introduce unrelated or narrower ideas.",
      "Which choice most effectively introduces the main topic of this paragraph?"),
    err(TRAIL, 10, "Conclusions", "Now, when I drive past the gas station on Harlan Road, I no longer pass it without noticing; I slow down, because I know exactly what waits behind it.",
      ["Volunteering is a rewarding way to spend a weekend.", "Harlan is a small town with one gas station."], 2,
      "The essay opens with the narrator driving past the trailhead without noticing it, so an ending that returns to that scene shows how much has changed. The other choices are generic or incidental.",
      "Which choice most effectively concludes the essay by returning to the opening paragraph?"),
  ],
};

/* ---------------------------------------------------------------- 6 */
const CITY = "ed-new-city";
const city: ActWrittenSet = {
  id: CITY,
  passage: {
    id: CITY,
    title: "Forty Blocks from Home",
    paragraphs: [
      "When my parents announced that we were moving from Tulsa to Chicago, I [[1|responded, by slamming]] my bedroom door and refusing to come out until dinner. I was fourteen and certain that nothing [[2|would never be]] as good as the life I was leaving.",
      "The city was louder than I had imagined. Sirens woke me at night, [[3|so]] the elevated trains rattled our window glass every ten minutes. At school, I knew no one, and I ate lunch alone, [[4|reading the same paperback novel, over, and over]] until its cover came loose. On weekends, my mother suggested museums and parks, but I only shrugged and stayed in my room.",
      "Everything began to change because of a bakery. On the corner of our block stood Kowalski’s, [[5|that opened]] at five every morning and sold poppy-seed rolls for a dollar. One Saturday, unable to sleep, I walked down and bought one. The owner, Mrs. Kowalski, [[6|ask me]] where I was from. When I said Tulsa, she [[7|smiled she told me]] that her late husband had grown up in Muskogee. [[8|The bakery has two ovens, three display cases, and a cash register that dates from 1952.]]",
      "I began stopping by every weekend, then every morning before school. Soon I was folding pastry boxes, pouring coffee, and learning the names of the regulars: the bus driver who always wanted two rolls, the night nurse who bought a dozen for her whole ward, and the retired teacher who [[9|corrected the spelling on the chalkboard menu, he called it a courtesy]].",
      "By spring, the sirens had become part of the neighborhood’s music. [[10|I still miss Tulsa sometimes.]] But when I walk down our block at dawn and smell the rolls baking, I understand that home is not a place you are given; it is one you help to make.",
    ],
  },
  questions: [
    err(CITY, 1, "Punctuation", "responded by slamming", ["responded; by slamming", "responded: by slamming"], 1,
      "The verb “responded” and the phrase “by slamming” belong together, so no punctuation should separate them. A comma, semicolon or colon there interrupts the verb phrase."),
    err(CITY, 2, "Negation", "would ever be", ["could never be", "would not be"], 2,
      "The subject “nothing” is already negative, so “would never be” makes a double negative. “Would ever be” expresses the idea correctly, and “could never be” and “would not be” repeat the error."),
    err(CITY, 3, "Conjunctions", "and", ["because", "yet"], 3,
      "The two clauses describe noises that both disturbed the narrator, so “and” joins them in parallel. “So” and “because” claim a cause and effect that does not exist, and “yet” signals a contrast."),
    err(CITY, 4, "Punctuation", "reading the same paperback novel over and over", ["reading, the same paperback novel over and over", "reading the same paperback, novel over and over"], 1,
      "“Over and over” is an unbroken adverbial phrase, and “reading” goes directly with its object. Commas inside the phrase or after “reading” interrupt the sentence."),
    err(CITY, 5, "Pronouns", "which opened", ["who opened", "whose opening"], 2,
      "The nonrestrictive clause after a comma refers to a bakery, so “which” is correct. “That” cannot follow a comma, “who” refers to people, and “whose opening” leaves the sentence ungrammatical."),
    err(CITY, 6, "Verb tense", "asked me", ["asking me", "will ask me"], 3,
      "The narration is in the past and needs a complete verb, so “asked me” is correct. “Ask me” is the wrong tense, “asking me” is not a finite verb, and “will ask me” points to the future."),
    err(CITY, 7, "Sentence boundaries", "smiled and told me", ["smiled, she told me", "smiled; told me"], 1,
      "“Smiled” and “told” are two verbs sharing the subject “she,” so “and” should join them. The original is a run-on, the comma creates a comma splice, and the semicolon leaves a fragment."),
    reasons(CITY, 8, "Relevance", KEEP_DELETE,
      ["Kept, because it helps explain why the narrator began visiting the bakery.",
        "Kept, because it makes the physical setting of the bakery more vivid.",
        "Deleted, because it shifts from the personal conversation to an inventory of equipment unrelated to the narrator’s growing connection.",
        "Deleted, because it repeats the information about the bakery’s opening hours."],
      2,
      "The paragraph is about a conversation that begins a friendship. A list of ovens, cases and a cash register interrupts it. The sentence also does not repeat the hours."),
    err(CITY, 9, "Sentence boundaries", "corrected the spelling on the chalkboard menu and called it a courtesy",
      ["corrected the spelling on the chalkboard menu; and, called it a courtesy", "corrected the spelling on the chalkboard menu he called it a courtesy"], 2,
      "“Corrected” and “called” are verbs sharing “who,” so they should be joined by “and.” The original is a comma splice, and the other choices either run on or insert wrong punctuation."),
    ok(CITY, 10, "Transitions between ideas", ["Chicago’s winters are much colder than Tulsa’s.", "Many families move to new cities each year.", "The sirens usually stop after midnight."],
      "The next sentence begins with “But,” which needs a preceding statement of homesickness to contrast with. The original supplies it, while the other choices do not set up that contrast.",
      "Which choice most effectively acknowledges the narrator’s lingering feelings before the concluding sentence?"),
  ],
};

/* ---------------------------------------------------------------- 7 */
const RECIPE = "ed-family-recipe";
const recipe: ActWrittenSet = {
  id: RECIPE,
  passage: {
    id: RECIPE,
    title: "Babcia’s Hands",
    paragraphs: [
      "My grandmother’s recipe for pierogi does not exist on paper. When I asked her to write it down, she looked at me as though I had asked her to [[1|write down, the wind]]. Instead, she invited me into her kitchen on Sunday mornings, and for two years I [[2|stand]] beside her at the counter, learning by watching. Her hands moved so quickly that I often lost track of what they had done, and she never slowed down to help me.",
      "She never uses a measuring cup. [[3|Its]] a handful of flour, a pinch of salt, and enough warm water to make the dough feel like an earlobe, she says. [[4|The word pierogi appears on menus in many American cities.]] When I tried to copy her, she tasted a corner of my first batch, [[5|looked at me for a long moment of silence, and then after that she said]], “Again.”",
      "By autumn, my dumplings [[6|kept]] their shape, but they lacked something I could not name. Babcia only smiled when I complained. “You are trying to finish,” she said, “and a dumpling is not [[7|finished it is only ready]].”",
      "Last winter, Babcia’s hands began to tremble, and she could no longer pinch the dough shut. I took over the pinching. [[8|Sitting beside me at the counter, each fold was directed by her with a nod or a frown]].",
      "[[9|At last,]] on the first Sunday of spring, I made a batch entirely alone. Babcia tasted one, closed her eyes, and said nothing for so long that I thought I had failed. Then she opened them and said, in Polish, that the dumplings tasted like her mother’s, and her eyes were bright. [[10|It was the nicest thing anyone had ever said to me.]]",
    ],
  },
  questions: [
    err(RECIPE, 1, "Punctuation", "write down the wind", ["write, down the wind", "write down; the wind"], 1,
      "The phrasal verb “write down” and its object “the wind” make one unit, so no punctuation should split them. A comma or semicolon would separate a verb from its object."),
    err(RECIPE, 2, "Verb tense", "stood", ["will stand", "am standing"], 2,
      "“For two years” describes a completed stretch of the past, so “stood” matches “invited.” The present, progressive and future forms conflict with that time frame."),
    err(RECIPE, 3, "Possessives and contractions", "It’s", ["Its’", "Their"], 3,
      "The sentence needs the contraction of “it is.” “Its” is a possessive, “its’” is not a word, and “their” has no antecedent and would not complete the sentence sensibly."),
    reasons(RECIPE, 4, "Relevance", KEEP_DELETE,
      ["Kept, because it shows that the grandmother is proud of her cooking.",
        "Kept, because it explains why the dough is so difficult to make.",
        "Deleted, because it shifts from the grandmother’s kitchen to an unrelated remark about restaurants.",
        "Deleted, because it repeats the point that the recipe is not written down."],
      2,
      "The paragraph is about how the grandmother teaches by feel. A remark about menus in American cities does not support that, and it neither shows pride nor explains the dough."),
    err(RECIPE, 5, "Concision", "looked at me for a long moment, and said", ["looked at me for a long moment of silence, and after that, said", "looked at me for a moment that was long, then said"], 1,
      "“A long moment” already implies silence, and “then after that” repeats the sequence. The shortest version states the action once; the other choices add redundant words."),
    ok(RECIPE, 6, "Verb tense", ["keep", "have kept", "keeps"],
      "The sentence describes a past time (“lacked,” “complained”), and “kept” matches. The present, present perfect and singular forms clash with the tense and, in one case, the subject."),
    err(RECIPE, 7, "Sentence boundaries", "finished; it is only ready", ["finished, it is only ready", "finished. It, is only ready"], 1,
      "The two independent clauses need a semicolon or a period between them. The original is a run-on, the comma creates a splice, and the last choice misplaces a comma after the new subject."),
    err(RECIPE, 8, "Modifiers", "Sitting beside me at the counter, she directed each fold with a nod or a frown",
      ["Sitting beside me at the counter, a nod or a frown directed each fold", "Sitting beside me at the counter, each fold had been directed with her nod or frown"], 2,
      "The opening phrase describes someone who can sit, so the sentence must name Babcia as its subject. A nod, a frown or a fold cannot sit, so the other versions dangle.",
      "Which choice best avoids a misplaced or dangling modifier?"),
    ok(RECIPE, 9, "Transitions", ["Otherwise,", "For instance,", "Besides,"],
      "The paragraph begins the story’s final stage, a first batch made alone after months of practice, and “at last” fits that arrival. The other choices do not connect to what precedes."),
    err(RECIPE, 10, "Conclusions", "Someday, when someone asks me to write the recipe down, I will invite them into my kitchen on a Sunday morning instead.",
      ["Pierogi can be filled with potatoes, cheese, cabbage, or fruit.", "Cooking is a skill that takes practice, as many skills do."], 1,
      "The essay opens with the grandmother refusing to write the recipe down and teaching by example, so a closing that repeats that approach completes the circle. The others are general facts."),
  ],
};

/* ---------------------------------------------------------------- 8 */
const LAUNDRY = "ed-laundromat";
const laundry: ActWrittenSet = {
  id: LAUNDRY,
  passage: {
    id: LAUNDRY,
    title: "Saturdays at the Suds & Duds",
    paragraphs: [
      "Every Saturday morning when I was a child, my mother and I [[1|carry]] two overflowing baskets to the Suds & Duds Laundromat on Mercer Street, where my mother kept a roll of quarters in her coat pocket for the whole week. The building had [[2|no air conditioning, a floor that was always damp, and the machines rattled]] like freight trains.",
      "To me, the laundromat was the center of the world. The owner, Mr. Abara, kept a shelf of donated paperbacks beside the folding tables, [[3|and, anyone]] could borrow one as long as they brought it back. Regulars came not only to wash clothes but also to trade news: who had a new baby, which landlord [[4|were]] raising rents, whose son had won a scholarship.",
      "My job was folding towels, which I did with great seriousness. [[5|I was only eight years old.]] Mrs. Delacroix, [[6|whom]] was ninety, taught me the trick of folding a fitted sheet into a neat rectangle, and in return I carried her baskets to the bus stop.",
      "When I was twelve, a gleaming new laundry opened across town, with free wireless and a coffee bar. [[7|Consequently,]] the Suds & Duds lost half its customers within a year. Mr. Abara, [[8|who’s]] hair had gone white by then, never raised his prices, and he never took down the shelf of paperbacks. He closed the doors for the last time in June, and [[9|a crowd, of regulars,]] gathered on the sidewalk to say goodbye.",
      "The building is a phone store now, and the machines were sold for scrap. When I drove past last month, I slowed down and looked through the glass for a long time. [[10|I think about it sometimes.]]",
    ],
  },
  questions: [
    err(LAUNDRY, 1, "Verb tense", "carried", ["will carry", "had carried"], 1,
      "“When I was a child” sets the scene in the past, so “carried” matches “was.” The present tense in the original and the future tense clash with that time frame."),
    err(LAUNDRY, 2, "Parallel structure", "no air conditioning, a floor that was always damp, and machines that rattled",
      ["no air conditioning; a floor that was always damp; and the machines rattled", "no air conditioning, a floor that was always damp, and also the machines were rattling"], 2,
      "The building “had” a series of things, and each must be a noun phrase: air conditioning, a floor, machines. The original and other choices turn the last item into a clause."),
    err(LAUNDRY, 3, "Punctuation", "and anyone", ["and; anyone", "but anyone"], 1,
      "A comma before “and” already marks the break between clauses, so no comma follows “and.” The semicolon is wrong, and “but” reverses the logic of an open shelf."),
    err(LAUNDRY, 4, "Subject-verb agreement", "was", ["are", "being"], 3,
      "The singular subject “landlord” takes the singular past-tense “was” to match the rest of the list. “Were” and “are” do not agree, and “being” leaves the clause incomplete."),
    err(LAUNDRY, 5, "Style and detail", "I rolled each towel into a tight cylinder and frowned at any that came out uneven.",
      ["Folding towels is a chore that many people dislike.", "The towels came in many different colors."], 1,
      "The preceding sentence says the narrator was serious, and this specific detail shows it. The narrator’s age, the dislike of chores, and color do not illustrate the seriousness.",
      "Which choice most effectively conveys how seriously the narrator took the job?"),
    err(LAUNDRY, 6, "Pronouns", "who", ["which", "whose"], 2,
      "The pronoun is the subject of “was ninety” and refers to a person, so “who” is correct. “Whom” is the object form, “which” refers to things, and “whose” is possessive."),
    ok(LAUNDRY, 7, "Transitions", ["Previously,", "Likewise,", "Regardless,"],
      "The new laundry’s opening led directly to the loss of customers, and “consequently” signals that cause and effect. The other choices suggest earlier time, similarity or indifference."),
    err(LAUNDRY, 8, "Possessives and contractions", "whose", ["who", "that"], 3,
      "A possessive relative pronoun is needed before “hair.” “Who’s” means “who is” or “who has,” and “who” and “that” cannot show possession."),
    err(LAUNDRY, 9, "Punctuation", "a crowd of regulars", ["a crowd of regulars,", "a crowd, of regulars"], 2,
      "The subject “crowd of regulars” should not be broken up by commas before the verb “gathered.” Any comma inside the subject or after it separates the subject from its verb."),
    err(LAUNDRY, 10, "Conclusions", "Still, whenever I see a stranger reading at a bus stop, I remember that damp floor and those rattling machines, and I remember that a neighborhood is built from small, shared habits like lending a book.",
      ["Phone stores are common in strip malls across the country.", "Laundromats remain popular in many large cities."], 1,
      "The essay’s heart is the community around a shelf of borrowed books, so a final image of books and shared habits closes the essay meaningfully. The other choices are unrelated comments.",
      "Which choice most effectively concludes the essay by echoing the shelf of paperbacks?"),
  ],
};

/* ---------------------------------------------------------------- 9 */
const PANCAKE = "ed-pancake-breakfast";
const pancake: ActWrittenSet = {
  id: PANCAKE,
  passage: {
    id: PANCAKE,
    title: "First Sunday",
    paragraphs: [
      "On the first Sunday of every month, the volunteer fire hall in Pruitt Falls [[1|open]] its doors for a pancake breakfast. I have flipped pancakes there for [[2|a period of six years in total]], and I still arrive before dawn to help set up. The hall smells of coffee, syrup, and old turnout coats, a combination I would recognize anywhere. Most of the people who come know me by name, and I know most of them by what they order.",
      "The work starts at five, long before the sun clears the ridge behind the firehouse. The crew follows [[3|a routine, that never changes]]: Mr. Lindqvist, the fire chief, mixes batter in a tub the size of a bathtub; Mrs. Odell [[4|brews]] coffee in two enormous urns; and I [[5|stand over the griddle, a griddle that stretches the length of the kitchen wall]].",
      "By seven, the line reaches the parking lot, and the griddle never rests. Customers trade stories about the weather, the high school football team, and [[6|whose barn needs a new roof]]. [[7|Every dollar goes to the fire company, it pays for hoses, helmets, and fuel for the rescue truck]].",
      "The breakfast nearly ended last winter. A storm knocked out the power the night before, and by midnight the walk-in freezer had begun to thaw, leaving the crew with eighty pounds of sausage and no way to cook it. [[8|Even so,]] at five the next morning, volunteers arrived with camp stoves and cast-iron skillets. [[9|A few people came.]] The breakfast went on as scheduled.",
      "In August, I will move away for a job in another state, and I have already started to feel the distance. [[10|Pancakes are a popular breakfast food.]]",
    ],
  },
  questions: [
    err(PANCAKE, 1, "Subject-verb agreement", "opens", ["are opening", "have opened"], 1,
      "The singular subject “fire hall” takes the singular verb “opens.” “Open” does not agree, and the other choices are plural or change the habitual meaning of “every month.”"),
    err(PANCAKE, 2, "Concision", "six years", ["a total of six years of time", "a period lasting six years in all"], 2,
      "“Six years” says everything needed. “A period of” and “in total” add nothing, and the other choices contain similar padding such as “of time” and “in all.”"),
    err(PANCAKE, 3, "Punctuation", "a routine that never changes", ["a routine; that never changes", "a routine, which, never changes"], 1,
      "“That never changes” restricts which routine is meant, so no comma or semicolon goes before it. The other choices break the noun from its modifier or misplace commas."),
    ok(PANCAKE, 4, "Subject-verb agreement", ["brew", "brewing", "have brewed"],
      "The singular subject “Mrs. Odell” takes “brews,” which also matches the present tense of the paragraph. “Brew” and “have brewed” do not agree, and “brewing” is not a finite verb."),
    err(PANCAKE, 5, "Concision", "stand over the griddle, which stretches the length of the kitchen wall",
      ["stand over the griddle, and it is a griddle that is very long and stretches the length of the kitchen wall", "stand over the griddle that is a griddle stretching the length of the kitchen wall"], 3,
      "The original repeats “griddle.” Using “which” to give the added detail removes the repetition while keeping the meaning; the other choices remain wordy or awkward."),
    err(PANCAKE, 6, "Parallel structure", "the condition of local barn roofs", ["how local barn roofs are in condition", "if the barn roofs, locally, need to be fixed"], 1,
      "The list contains noun phrases (“the weather,” “the high school football team”), so the last item must also be a noun phrase. The original and other choices begin a clause instead."),
    err(PANCAKE, 7, "Sentence boundaries", "Every dollar goes to the fire company, which spends it on hoses, helmets, and fuel for the rescue truck",
      ["Every dollar goes to the fire company it pays for hoses, helmets, and fuel for the rescue truck", "Every dollar goes to the fire company, and, it pays for hoses, helmets, and fuel for the rescue truck"], 1,
      "The original joins two independent clauses with only a comma. Turning the second into a “which” clause fixes the splice; the other choices run the clauses together or add misplaced commas.",
      "Which choice most effectively corrects the sentence boundary?"),
    ok(PANCAKE, 8, "Transitions", ["Therefore,", "For instance,", "Similarly,"],
      "The power failure made the breakfast look doomed, yet volunteers still came, which “even so” signals. The other choices suggest result, example or likeness."),
    err(PANCAKE, 9, "Detail and emphasis", "More than two hundred people came, and not one of them complained about the cold.",
      ["People came to the breakfast because they like pancakes.", "The fire hall has a large parking lot."], 2,
      "The paragraph is about the community’s determination, and a concrete number plus a note about the cold shows the turnout. The other choices are off the point.",
      "Which choice most effectively emphasizes the size of the community’s turnout?"),
    err(PANCAKE, 10, "Conclusions", "Someday someone younger will take my place at the griddle, but the doors will open on the first Sunday of every month, and the line will still stretch to the parking lot.",
      ["Many fire halls in the region host fundraisers throughout the year.", "I have always enjoyed cooking for large groups."], 3,
      "The opening paragraph describes the doors opening on the first Sunday of each month, so a conclusion that looks forward to that routine continuing is fitting. The others are generic.",
      "Which choice most effectively concludes the essay by echoing the opening paragraph?"),
  ],
};

/* ---------------------------------------------------------------- 10 */
const BARBER = "ed-barbershop";
const barber: ActWrittenSet = {
  id: BARBER,
  passage: {
    id: BARBER,
    title: "Three Chairs on Lindell Avenue",
    paragraphs: [
      "My father has gone to the same barbershop on Lindell Avenue for [[1|thirty years, and]] he took me there for my first haircut when I was four. I remember sitting on a wooden board laid across the arms of the chair, so that I could see myself in the mirror. The shop has three chairs, a wall of faded photographs, and a radio that [[2|have been tuned]] to the same station since before I was born.",
      "The barber, Mr. Thibodeaux, is a quiet man [[3|which]] speaks only when he has something worth saying. [[4|On Saturdays, however,]] the shop bursts with talk as the men waiting for a chair argue about baseball, politics, and the proper way to fry catfish. Mr. Thibodeaux [[5|never joins them, he simply smiles]] and keeps cutting.",
      "When I was eleven, Mr. Thibodeaux let me sweep the floor on Saturdays. [[6|Sweeping up the clippings, stories drifted to me from every chair]]. These were [[7|mens’]] stories of lost jobs, broken engines, and daughters who had moved away. [[8|The building itself was constructed in 1948 from red brick and has a tin ceiling.]] I earned five dollars a week and a free haircut, but the real payment was an education. I learned which men could be teased and which could not, and I learned that a person can say a great deal simply by staying quiet.",
      "Mr. Thibodeaux retired this spring after forty-one years behind the same chair. On the last Saturday, the shop was [[9|so crowded that people stood on the sidewalk, they listened]] through the open door as the old radio played. When my turn came, he cut my hair one final time and brushed off my collar. [[10|Then he said goodbye.]]",
    ],
  },
  questions: [
    ok(BARBER, 1, "Commas and conjunctions", ["thirty years; and", "thirty years: and", "thirty years, and,"],
      "A comma belongs before “and” when it joins two independent clauses. A semicolon or colon before “and” is incorrect, and the extra comma after “and” interrupts the second clause."),
    err(BARBER, 2, "Subject-verb agreement", "has been tuned", ["were tuned", "are being tuned"], 1,
      "The singular subject “radio” needs the singular “has been tuned,” which also fits “since before I was born.” “Have been” does not agree, and the other choices change the time frame."),
    err(BARBER, 3, "Pronouns", "who", ["whom", "whose"], 2,
      "The pronoun refers to a person and is the subject of “speaks,” so “who” is correct. “Which” is for things, “whom” is an object form, and “whose” is possessive."),
    ok(BARBER, 4, "Transitions", ["On Saturdays, therefore,", "On Saturdays, for instance,", "On Saturdays, likewise,"],
      "The previous sentence says Mr. Thibodeaux is quiet, and the shop is noisy on Saturdays, which is a contrast that “however” signals. The other choices suggest result, example or similarity."),
    err(BARBER, 5, "Sentence boundaries", "never joins them; he simply smiles", ["never joins them he simply smiles", "never joins them. He, simply smiles"], 1,
      "Two independent clauses need a semicolon or period between them. The original is a comma splice, and the other choices run on or insert a stray comma."),
    err(BARBER, 6, "Modifiers", "Sweeping up the clippings, I overheard stories from every chair",
      ["Sweeping up the clippings, a story drifted to me from every chair", "Sweeping up the clippings, there were stories drifting from every chair"], 2,
      "Only the narrator can sweep, so the sentence must name the narrator as its subject. Stories and “there” cannot sweep, so the other versions leave the opening phrase dangling.",
      "Which choice best avoids a misplaced or dangling modifier?"),
    err(BARBER, 7, "Possessives and contractions", "men’s", ["mens", "men"], 3,
      "The plural noun “men” does not end in s, so its possessive is formed with an apostrophe and s. “Mens’” misplaces the apostrophe, and “mens” and “men” are not possessive."),
    reasons(BARBER, 8, "Relevance", KEEP_DELETE,
      ["Kept, because it explains why the men visited the shop on Saturdays.",
        "Kept, because it gives historical context for the stories the narrator heard.",
        "Deleted, because it describes the building rather than the stories and the pay the paragraph is about.",
        "Deleted, because it contradicts the claim that the narrator swept the floor."],
      2,
      "The paragraph concerns what the narrator heard while sweeping and what he earned. A sentence about the building’s construction and ceiling interrupts that focus and says nothing about the men or the stories."),
    err(BARBER, 9, "Sentence boundaries", "so crowded that people stood on the sidewalk and listened", ["so crowded that people stood on the sidewalk; and, they listened", "so crowded that people stood on the sidewalk they listened"], 1,
      "“Stood” and “listened” are two verbs sharing the subject “people,” so “and” joins them. The original is a comma splice, and the other choices run on or misuse punctuation."),
    err(BARBER, 10, "Conclusions", "Then he switched off the radio, for the first time I could remember, and the shop grew so quiet that I could hear the clippers cooling on the counter.",
      ["Then he told me that he would miss all of his customers.", "Then he thanked me for coming in that day."], 2,
      "The radio was a recurring detail from the first paragraph, so ending with it switched off gives a closing image that echoes the opening. The other choices state a plain farewell.",
      "Which choice most effectively concludes the essay with an image that echoes the radio mentioned earlier?"),
  ],
};

export const ACT_ENGLISH_D: ActWrittenSet[] = [fishing, hardware, market, bike, trail, city, recipe, laundry, pancake, barber];
