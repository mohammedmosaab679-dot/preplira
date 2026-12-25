import type { ActWrittenSet } from "./act-forms";

/**
 * ACT English part B: ten original passages on science, nature and technology.
 * Rows: [skill, choices, answer, explanation] for an underline question (choices[0] is NO CHANGE),
 * [skill, choices, answer, explanation, prompt] for a question about the whole passage (no underline),
 * and [skill, choices, answer, explanation, prompt, true] for a prompt question about an underline.
 */
type Row = [
  skill: string,
  choices: string[],
  answer: number,
  explanation: string,
  prompt?: string,
  ref?: boolean,
];

const NC = "NO CHANGE";

function make(slug: string, title: string, paragraphs: string[], rows: Row[]): ActWrittenSet {
  const id = `eb-${slug}`;
  return {
    id,
    passage: { id, title, paragraphs },
    questions: rows.map((r, i) => ({
      id: `${id}-${i + 1}`,
      skill: r[0],
      prompt: r[4] ?? "",
      choices: r[1],
      answer: r[2],
      explanation: r[3],
      ...(r.length === 4 || r[5] ? { ref: i + 1 } : {}),
    })),
  };
}

export const ACT_ENGLISH_B: ActWrittenSet[] = [
  make(
    "suspension-bridge",
    "The Cable That Carries a City",
    [
      "In 1931, engineer Marta Ellison stood at the rim of the Calder Gorge and [[1|faced]] a problem that no builder in the region had solved. The river ran nearly four hundred feet below, and the gorge was far too wide for any arch or beam to [[2|span, no tower]] could be set in the water without being swept away by the spring floods that tore through the valley every year.",
      "[[3|Ellisons’ solution]] was to hang the roadway from cables instead of supporting it from beneath. A suspension bridge works much like a hammock. Each of the two main cables, anchored in massive concrete blocks on either shore, [[4|carry the load of the deck]] through a row of thin vertical wires called suspenders. Steel resists stretching far better than it resists squeezing, so a cable that is only pulled can be slim, light, and astonishingly strong. Many people also enjoy walking across the bridge on summer evenings.",
      "The cables were not delivered whole. Crews spun each one in place, drawing a single wire back and forth across the gorge thousands of times until the strands formed a rope as thick as a barrel. [[6|Then they squeezed the bundle tight with steel bands, and then wrapped it in more wire to keep out rain.]] Spinning took nearly two years, and the work could proceed only on days when the wind stayed calm.",
      "[[7|Still]], the cables alone cannot keep a bridge steady. Wind can twist a long, light deck until it ripples like a ribbon, and several early bridges had failed in exactly that way. Ellison, who had studied those failures, [[8|deepened the deck with a stiff steel truss, it resisted twisting]] and left open gaps that let the wind pass through.",
      "The Calder Bridge opened in 1934 and still carries traffic across the gorge. Each autumn, inspectors climb the cables to look for [[9|broken wires; corrosion, and loose bands]]. Repairs are made before the first snow, so that the bridge is ready for the heavy loads of winter.",
    ],
    [
      [
        "Verb tense",
        [NC, "had faced", "faces", "would face"],
        0,
        "“Faced” matches the simple past used for the 1931 scene, as in “stood.” “Had faced” and “would face” shift the time frame, and “faces” moves to the present.",
      ],
      [
        "Sentence boundaries",
        [NC, "span no tower", "span; no tower", "span, which no tower"],
        2,
        "Two complete thoughts need a semicolon or a period between them. The original is a comma splice, the second choice runs them together, and “which” makes the second clause ungrammatical.",
      ],
      [
        "Apostrophes",
        [NC, "Ellisons solution", "Ellison’s solution", "Ellison solution"],
        2,
        "One person owns the solution, so the singular possessive “Ellison’s” is needed. “Ellisons’” treats the name as a plural family, and the other choices drop the possessive entirely.",
      ],
      [
        "Subject-verb agreement",
        [
          NC,
          "carrying the load of the deck",
          "were carrying the load of the deck",
          "carries the load of the deck",
        ],
        3,
        "The subject is the singular “Each,” so the verb must be “carries.” The phrase about the concrete blocks does not change the subject, “carrying” leaves no main verb, and “were” is plural.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it shows the community values the bridge and tells readers how much the crossing means to the town.",
          "Yes, because it shifts attention from how the bridge works to how people use it.",
          "No, because it explains why the cables must be strong.",
          "Yes, because it contradicts the claim about the suspenders.",
        ],
        1,
        "The paragraph explains how the cables and suspenders carry the deck, so a sentence about evening walks changes the subject. It does not explain strength, and it contradicts nothing.",
        "The writer is considering deleting the last sentence of the second paragraph (“Many people also enjoy walking across the bridge on summer evenings.”). Should the writer make this deletion?",
      ],
      [
        "Concision and parallelism",
        [
          NC,
          "Then, the bundle was squeezed tight with steel bands, and they wrapped it in more wire to keep out rain.",
          "Then they squeezed the bundle tight with steel bands and wrapped it in more wire to keep out rain.",
          "Then they squeezed the bundle tight with steel bands, and the wrapping of it in more wire was to keep out rain.",
        ],
        2,
        "A single subject with two parallel verbs, “squeezed” and “wrapped,” is clear and brief. The original repeats “then,” and the other choices switch from active to passive or become wordy.",
      ],
      [
        "Transitions",
        [NC, "Therefore", "Likewise", "For example"],
        0,
        "The cables are strong, yet something else is needed to keep the deck steady, so the contrast word “Still” fits. “Therefore” and “likewise” do not signal contrast, and no example follows.",
      ],
      [
        "Sentence structure",
        [
          NC,
          "deepened the deck with a stiff steel truss, resisting twisting",
          "deepened the deck with a stiff steel truss which resist twisting",
          "deepened the deck with a stiff steel truss that resisted twisting",
        ],
        3,
        "The relative clause “that resisted twisting” attaches cleanly to “truss” and keeps the sentence parallel with “left open gaps.” The original is a comma splice, and the other choices break parallelism or agreement.",
      ],
      [
        "Punctuation",
        [
          NC,
          "broken wires, corrosion; and loose bands",
          "broken wires: corrosion, and loose bands",
          "broken wires, corrosion, and loose bands",
        ],
        3,
        "Items in a simple series are separated by commas, so “broken wires, corrosion, and loose bands” is correct. A semicolon or colon inside the series misleads the reader about how the items relate.",
      ],
      [
        "Conclusion",
        [
          "Suspension bridges can be found in many countries around the world.",
          "Marta Ellison went on to design several smaller bridges elsewhere in the region.",
          "Inspectors say the climb is demanding but the view from the top is rewarding.",
          "Where no tower or arch could stand, steel cables now hold up a road.",
        ],
        3,
        "The essay opens with a gorge that no arch, beam, or tower could cross. Ending on cables that now hold up a road returns to that problem. The other sentences add facts that do not close the loop.",
        "The writer wants to end the essay by returning to the problem described in the first paragraph. Which choice best accomplishes this?",
      ],
    ],
  ),

  make(
    "weather-station",
    "Reading the Sky on Mount Lyle",
    [
      "Every morning at six, Daniel Okafor climbs the steps to the weather station on Mount Lyle and [[1|record]] the temperature, wind, and air pressure. His thermometers sit inside a white wooden box called a Stevenson screen[[2|. With slatted sides]] that let air flow through while keeping out sun and rain. A thermometer left in direct sunshine would measure the heat of the sun [[3|rather than]] the heat of the air, and the readings would be useless.",
      "Because every screen is built to the same design, a reading from Mount Lyle can be compared with one from [[4|a station, hundreds of miles away]]. Daniel’s workroom is small and plain. The refrigerator in the corner holds his lunch and a bottle of cold tea. Most of the space is taken up by a barometer and a console that logs each measurement.",
      "Outside, a cup anemometer spins on a pole above the roof. Three cups catch the breeze, and the faster the wind blows, [[6|the more fast the cups spin]]. A counter tallies the turns each second and converts them into miles per hour. Rain is collected in a metal cylinder with a funnel at its top. [[7|Specifically]], the funnel guides every drop into a narrow inner tube, where one inch of rain becomes ten inches of depth, which is far easier to read. Daniel measures the water with a marked stick, and he takes care to read the water at [[8|the bottom of it’s curve]], since the surface bends slightly upward at the glass.",
      "His routine never changes. Daniel brings three things up the mountain each morning[[9|; a notebook, a flashlight, and a thermos of coffee]]. By seven o’clock he has sent his numbers to forecasters, who combine them with thousands of other readings from across the country.",
    ],
    [
      [
        "Subject-verb agreement",
        [NC, "records", "recording", "is recording"],
        1,
        "The subject “Daniel Okafor” takes the singular present verbs “climbs” and “records.” “Recording” breaks the parallel pair of verbs, and “is recording” shifts the verb tense away from the habitual present.",
      ],
      [
        "Sentence boundaries",
        [NC, "; with slatted sides", ", with slatted sides", ": with slatted sides"],
        2,
        "“With slatted sides” is a phrase, not a sentence, so it must be joined to the clause before it by a comma. A period leaves a fragment, and a semicolon or colon must follow a full clause.",
      ],
      [
        "Word choice",
        [NC, "other than", "rather then", "besides"],
        0,
        "“Rather than” correctly contrasts the sun’s heat with the air’s heat. “Then” is a time word, and “other than” and “besides” do not set up the contrast the sentence needs.",
      ],
      [
        "Unnecessary commas",
        [
          NC,
          "a station hundreds of miles away",
          "a station, that is hundreds of miles away",
          "a station; hundreds of miles away",
        ],
        1,
        "“Hundreds of miles away” is a restrictive modifier that tells which station, so no comma separates it from “station.” The other choices add punctuation or words that interrupt the phrase.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it makes Daniel’s workroom seem more realistic.",
          "No, because it explains how the instruments are kept at a steady temperature through the long mountain winter.",
          "Yes, because it gives details about Daniel’s meals that have nothing to do with the instruments.",
          "Yes, because it contradicts the description of the workroom as small and plain.",
        ],
        2,
        "The paragraph is about comparing readings and describing the instruments in the room. Lunch and tea are unrelated to the weather measurements, and the sentence does not contradict the room’s size.",
        "The writer is considering deleting the sentence “The refrigerator in the corner holds his lunch and a bottle of cold tea.” from the second paragraph. Should the writer make this deletion?",
      ],
      [
        "Idioms and comparatives",
        [NC, "the fastest the cups spin", "the faster the cups spin", "the cups spin more faster"],
        2,
        "The pattern “the faster the wind blows, the faster the cups spin” uses matching comparatives. “More fast” and “more faster” are nonstandard, and “fastest” is a superlative that does not fit.",
      ],
      [
        "Transitions",
        [NC, "Otherwise", "Meanwhile", "Similarly"],
        0,
        "The second sentence gives the specific way the funnel works, so “Specifically” fits. “Otherwise,” “meanwhile,” and “similarly” signal an alternative, a simultaneous event, or a comparison that is not present.",
      ],
      [
        "Possessive pronouns",
        [NC, "their curve", "its’ curve", "its curve"],
        3,
        "The possessive pronoun “its” takes no apostrophe, and it refers to the singular surface. “It’s” means “it is,” “its’” is not a word, and “their” is plural.",
      ],
      [
        "Punctuation",
        [
          NC,
          "a notebook, a flashlight, and a thermos of coffee",
          ": a notebook, a flashlight, and a thermos of coffee",
          ", being a notebook, a flashlight, and a thermos of coffee",
        ],
        2,
        "A colon follows a complete clause and introduces a list. A semicolon must be followed by an independent clause, and the other choices leave the list awkward or ungrammatical.",
      ],
      [
        "Conclusion",
        [
          "Mount Lyle receives more snow each year than any other mountain in the state, by the records kept there.",
          "From a few instruments in a wooden box, a mountain’s weather becomes part of tomorrow’s forecast.",
          "Daniel hopes someday to move to a larger station in a warmer climate.",
          "Anemometers and rain gauges have changed very little over the last century.",
        ],
        1,
        "The essay follows measurements from the instruments to forecasters, so a conclusion should tie the small station to the larger forecast. The other choices introduce snowfall, a personal wish, or instrument history.",
        "Which choice most effectively concludes the essay by connecting Daniel’s work to its larger purpose?",
      ],
    ],
  ),

  make(
    "honeybee-dance",
    "A Dance With Directions",
    [
      "When a honeybee scout returns to the hive after finding a rich patch of flowers, [[1|it’s]] work is far from over. She [[2|must tell]] her sisters where the flowers are, and she does so by dancing. The dance takes place on the vertical surface of the comb in the dark [[3|hive so the other bees]] follow it by touch and by sound rather than by sight.",
      "The scout runs a short, straight line while waggling her abdomen, and then she circles back to her starting point and repeats the run on the opposite side. The angle of the straight run, measured against straight up, [[4|tell]] the others the direction of the flowers relative to the sun. A scout heading straight up the comb, for instance, sends her sisters toward the sun. A run straight down sends them in the opposite direction. The longer the scout waggles, [[5|the farther away the food is]].",
      "[[6|Bees are impressive animals.]] In a field experiment, biologist Hana Voss placed a dish of sugar water at a measured distance from a hive. She painted numbers on the backs of the scouts so that she [[7|can track]] each one. Within minutes, new bees arrived at the dish. [[8|A result that was surprising]] because the dish sat behind a hill, completely hidden from the hive.",
      "Later studies showed that the dance carries more than direction. A scout that finds especially rich flowers dances for a long time with vigorous waggles, while a poor find earns only a brief, slow performance. Honey, which people have eaten for thousands of years, is made from nectar that bees carry in their stomachs. The colony therefore sends most of its foragers to the best flowers and ignores the poorer ones.",
    ],
    [
      [
        "Possessive pronouns",
        [NC, "its", "its’", "their"],
        1,
        "The possessive “its” has no apostrophe and refers to the singular scout. “It’s” means “it is,” “its’” is not a word, and “their” does not match the singular noun.",
      ],
      [
        "Verb forms",
        [NC, "must have told", "must telling", "must to tell"],
        0,
        "A modal verb such as “must” takes the plain verb “tell,” and the sentence describes what the scout must do now. The other choices change the tense or use an incorrect verb form.",
      ],
      [
        "Punctuation",
        [NC, "hive so, the other bees", "hive; so, the other bees", "hive, so the other bees"],
        3,
        "A comma belongs before “so” when it joins two independent clauses. The other choices put commas or semicolons in places that interrupt the clauses instead of joining them.",
      ],
      [
        "Subject-verb agreement",
        [NC, "telling", "have told", "tells"],
        3,
        "The subject is the singular “angle,” so the verb is “tells.” The phrase “measured against straight up” does not change the subject. “Telling” is not a main verb, and “have told” is plural.",
      ],
      [
        "Idioms and comparatives",
        [
          NC,
          "the more distant is the food",
          "the food is farther away",
          "the farther away the food will be",
        ],
        0,
        "The pattern “the longer…, the farther away the food is” is correct and keeps the verb in the present tense. The other choices break the matching comparative structure or shift the tense.",
      ],
      [
        "Introductions",
        [
          NC,
          "Bees make honey from nectar and store it in wax cells.",
          "Hana Voss grew up on a farm where her family kept bees and sold honey at a market in town.",
          "Researchers have tested how well the dance actually guides other bees to food.",
        ],
        3,
        "The paragraph describes an experiment that checks whether bees follow the dance, so the best introduction announces that testing. The original is vague, and the other choices focus on honey or on Voss’s childhood.",
        "Which choice most effectively introduces the main idea of the third paragraph?",
        true,
      ],
      [
        "Verb tense",
        [NC, "has tracked", "will track", "could track"],
        3,
        "The paragraph is in the past tense, and “so that she could track” fits that time frame. “Can” and “will” point to the present or future, and “has tracked” changes the meaning.",
      ],
      [
        "Sentence boundaries",
        [NC, "Being a surprising result", "This result was surprising", "Surprising as a result"],
        2,
        "The original is a fragment because it lacks a main verb. “This result was surprising” supplies a subject and a verb, and the other choices remain incomplete.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it explains why the colony sends its foragers to the best flowers early in the morning.",
          "Yes, because it gives information about honey that is not about how the dance communicates.",
          "No, because it adds an interesting fact about bees’ diets.",
          "Yes, because it contradicts the claim about vigorous waggles.",
        ],
        1,
        "The paragraph is about how the dance signals the quality of flowers. A sentence about honey and nectar shifts the topic, and it does not support or contradict the waggle claim.",
        "The writer is considering deleting the third sentence of the last paragraph (“Honey, which people have eaten for thousands of years, is made from nectar that bees carry in their stomachs.”). Should the writer make this deletion?",
      ],
      [
        "Conclusion",
        [
          "Honeybees live in colonies that can include tens of thousands of workers during the busy summer months.",
          "In this way, a single scout’s dance can send many foragers to the best flowers for miles around.",
          "Scientists continue to debate which bees are the best dancers.",
          "Hana Voss published her results in a journal read by many researchers.",
        ],
        1,
        "The essay is about how the dance guides the colony, so the conclusion should say what the dance accomplishes. The other choices turn to colony size, a debate not mentioned, or publication.",
        "Which choice most effectively concludes the essay?",
      ],
    ],
  ),

  make(
    "analytical-engine",
    "The Engine That Came Too Soon",
    [
      "In the 1820s, the English mathematician Charles Babbage grew tired of the errors in printed tables of numbers. Navigators, [[1|bankers, and engineers, relied]] on those tables, yet the tables were calculated by hand and copied by hand, and mistakes crept in at every step. His answer was the Difference Engine, a tower of brass gears designed to produce tables by repeated addition. Take a list of square numbers: 1, 4, 9, 16, and 25. The gaps between successive entries are 3, 5, 7, and 9. Each gap grows by two. A machine that could keep adding two to the last gap and then add that new gap to the last square could extend the list indefinitely. [[2|Built from thousands of precisely cut parts, Babbage hoped his machine would never err.]]",
      "The government paid for part of the project, but costs rose, and the work stopped in 1833 with only a small portion built. [[3|Meanwhile]], Babbage had already begun to imagine something grander. His Analytical Engine, designed in 1837, was [[4|a different kind of the machine entirely]]. It was to read its instructions from punched cards, [[5|an idea he borrowed from another industry]].",
      "In 1843, the mathematician Ada Lovelace translated an article about the engine and [[6|added her own notes, they were three times longer than the article itself]]. In them she [[7|described]] a sequence of steps for calculating Bernoulli numbers, which, by many [[8|historians accounts]], was the first computer program.",
      "Babbage never finished either machine; [[9|furthermore]], in 1991 the Science Museum in London built a working Difference Engine from his drawings, and it calculated correctly. Today the finished engine, with more than eight thousand parts, stands in the museum’s gallery as proof that his design worked.",
    ],
    [
      [
        "Unnecessary commas",
        [
          NC,
          "bankers and engineers, relied",
          "bankers; and engineers relied",
          "bankers, and engineers relied",
        ],
        3,
        "The subject “navigators, bankers, and engineers” is one unit, so no comma may separate it from the verb “relied.” The original has an extra comma after “engineers,” and the other choices add or misplace punctuation.",
      ],
      [
        "Modifiers",
        [
          NC,
          "Hoping that it would never err, Babbage’s machine was built from thousands of precisely cut parts.",
          "Babbage hoped that his machine, built from thousands of precisely cut parts, would never err.",
          "Babbage hoped, built from thousands of precisely cut parts, his machine would never err.",
        ],
        2,
        "The opening phrase in the original describes a machine but is attached to Babbage. Placing the phrase next to “machine” fixes that, while the other choices keep the modifier misplaced or garble the sentence.",
      ],
      [
        "Transitions",
        [NC, "Consequently", "For instance", "Similarly"],
        0,
        "While the first project stalled, Babbage was already imagining a grander one, so “Meanwhile” shows two things happening at once. “Consequently,” “for instance,” and “similarly” show cause, example, or likeness.",
      ],
      [
        "Articles and idioms",
        [
          NC,
          "different kind of machine entirely",
          "a different kind of machine entirely",
          "the different kind of a machine entirely",
        ],
        2,
        "“Kind of machine” uses no article before “machine,” and “a different kind” is the correct idiom. The other choices omit the needed article or add unnecessary ones.",
      ],
      [
        "Precision and detail",
        [
          NC,
          "the same method that Jacquard looms used to weave patterns into silk",
          "a method that many people had already seen in the workshops of the textile trade",
          "an idea that seemed ahead of its time",
        ],
        1,
        "The writer wants a specific, relevant detail about where the idea came from. Naming the Jacquard loom’s cards gives that, while the original and the other choices stay vague.",
        "Which choice provides the most specific and relevant detail about the source of Babbage’s idea?",
        true,
      ],
      [
        "Sentence boundaries",
        [
          NC,
          "added her own notes, which were three times longer than the article itself",
          "added her own notes three times longer, than the article itself that she had translated",
          "adding her own notes they were three times longer than the article itself",
        ],
        1,
        "The relative clause “which were three times longer” correctly attaches to “notes.” The original is a comma splice, and the other choices misplace a comma or leave a verb form with no subject.",
      ],
      [
        "Verb tense",
        [NC, "has described", "describes", "was describing"],
        0,
        "The paragraph recounts events in 1843, so the simple past “described” is correct. “Has described” and “describes” shift to present time, and “was describing” suggests an action still in progress.",
      ],
      [
        "Apostrophes",
        [NC, "historian’s accounts", "historians’ accounts", "historians’s accounts"],
        2,
        "The accounts belong to many historians, so the plural possessive “historians’” is correct. The original lacks the apostrophe, and the other choices make the noun singular or add an extra letter.",
      ],
      [
        "Transitions",
        [NC, "however", "likewise", "thus"],
        1,
        "The second clause contrasts with the idea that Babbage never finished either machine, so “however” fits. “Furthermore” and “likewise” add similar ideas, and “thus” signals a result that does not follow.",
      ],
      [
        "Conclusion",
        [
          "More than a century and a half later, Babbage’s design had finally been proved right.",
          "London has many fine museums that are open to visitors every day.",
          "Many inventors have struggled to win support for their ideas.",
          "Lovelace and Babbage worked together on the engine for more than thirty years.",
        ],
        0,
        "The passage ends with a working engine built from Babbage’s own drawings, so the best conclusion states that his design was proved right. The other choices are general or add unsupported claims.",
        "Which choice most effectively concludes the essay by emphasizing the long delay before the design was proved?",
      ],
    ],
  ),

  make(
    "mars-rover",
    "Sampling a Lost Lake",
    [
      "On February 18, 2021, a rover the size of a car, named Perseverance, touched down in Jezero Crater on Mars. Scientists believe that billions of years ago a river flowed into the crater and [[1|formed, a lake]] there. The remains of that river’s delta, a fan of mud and sand, [[2|are]] exactly where the rover’s team hopes to find evidence of ancient life.",
      "Collecting a sample begins with a decision about which layer of rock might preserve a record of the lake. At the end of the rover’s robotic arm is a drill [[3|that bites into rock, and which collects]] a core about as wide as a piece of chalk. Each core slides into a titanium tube, which is then [[4|sealed shut and closed tight]] to keep Martian dust out.",
      "The rover cannot bring the tubes back to Earth. [[5|Instead]], it leaves several of them in a neat row on the crater floor, where a future mission could pick them up. The rover’s wheels are made of aluminum and have curved titanium spokes. Scientists will then study the rocks with instruments far larger than anything a rover could carry.",
      "Perseverance did not travel alone. Strapped to its belly was Ingenuity, a helicopter weighing less than four pounds. On April 19, 2021, Ingenuity [[7|has rose]] about ten feet above the surface and hovered for thirty-nine seconds. The flight was short, but it proved that an aircraft could fly in air with a density of about [[8|one percent, of that on Earth]].",
      "Ingenuity, which was built to fly just five [[9|times completed]] seventy-two flights before its mission ended in January 2024. Its success gave engineers confidence that flying machines will someday explore other worlds.",
    ],
    [
      [
        "Unnecessary commas",
        [NC, "formed a lake", "forming, a lake", "formed; a lake"],
        1,
        "“Formed a lake” is a single verb phrase, so no comma may split the verb from its object. The other choices add a comma or a semicolon that interrupts the phrase.",
      ],
      [
        "Subject-verb agreement",
        [NC, "is", "was", "being"],
        0,
        "The subject “remains” is plural, so “are” is correct. The appositive about mud and sand does not change that, and the other choices are singular, past, or not a main verb.",
      ],
      [
        "Parallelism",
        [
          NC,
          "which bites into rock and collecting",
          "that bites into rock and collects",
          "that bites into rock, collecting, and",
        ],
        2,
        "“Bites” and “collects” are parallel verbs joined by “and,” with no comma and no extra “which.” The other choices break the parallel structure or leave the sentence unfinished.",
      ],
      [
        "Concision",
        [NC, "closed and sealed shut", "tightly sealed and closed shut", "sealed tight"],
        3,
        "“Sealed tight” says everything the sentence needs. “Sealed shut and closed tight” and the other choices repeat the same idea in different words, which is redundant.",
      ],
      [
        "Transitions",
        [NC, "Likewise", "Similarly", "Besides"],
        0,
        "The rover cannot carry the tubes home, so it does something different with them, and “Instead” shows that contrast. “Likewise,” “similarly,” and “besides” do not mark an alternative.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it explains how the rover reaches the sample sites.",
          "No, because it gives a useful detail about the rover’s design and how it moves across rough ground.",
          "Yes, because it contradicts the claim that the rover leaves tubes on the surface.",
          "Yes, because it gives a detail about the wheels that is unrelated to the plan for the samples.",
        ],
        3,
        "The paragraph explains what happens to the sample tubes. A sentence about wheel materials interrupts that explanation and has no link to it, though it does not contradict anything.",
        "The writer is considering deleting the sentence “The rover’s wheels are made of aluminum and have curved titanium spokes.” from the third paragraph. Should the writer make this deletion?",
      ],
      [
        "Verb forms",
        [NC, "had rose", "raised", "rose"],
        3,
        "“Rose” is the correct simple past of “rise” and matches “hovered.” “Has rose” and “had rose” misuse the past participle, and “raised” needs an object.",
      ],
      [
        "Unnecessary commas",
        [
          NC,
          "one percent; of that on Earth",
          "one, percent of that on Earth",
          "one percent of that on Earth",
        ],
        3,
        "“One percent of that on Earth” is one unbroken phrase, so no punctuation is needed inside it. The other choices place a comma or semicolon in the middle of the phrase.",
      ],
      [
        "Punctuation",
        [NC, "times; completed", "times, completed", "times—completed"],
        2,
        "The clause “which was built to fly just five times” interrupts the sentence and must be closed by a comma, matching the comma before “which.” A semicolon or lone dash leaves the interruption unmatched.",
      ],
      [
        "Conclusion",
        [
          "Mars has two small moons that circle the planet every few hours.",
          "Jezero Crater is named after a town in a country far from Mars, on another continent entirely.",
          "Together, the rover’s tubes and the helicopter’s flights show how much can be learned about a world from a single landing.",
          "Perseverance was built in a clean room so that its parts would stay free of Earth’s germs and dust before launch.",
        ],
        2,
        "The essay discusses both the sampling tubes and the helicopter, so the best conclusion ties the two together. The other choices introduce moons, a place name, or building details that do not close the essay.",
        "Which choice most effectively concludes the essay by connecting its two main subjects?",
      ],
    ],
  ),

  make(
    "hurricane-hunters",
    "Flying Into the Storm",
    [
      "At dawn, the crew of a four-engine research plane lifts off from a runway in Florida and turns toward a hurricane churning in the Atlantic. Most pilots steer around storms[[1|, Captain Renata Soto flies hers straight into them]]. She is one of the pilots [[2|whom fly]] the Hurricane Hunter aircraft operated by the National Oceanic and Atmospheric Administration, and her work begins where most weather ends.",
      "The crew’s job is not to fight a storm but to measure it. Soto’s plane cruises at about ten thousand feet, passes through the eyewall[[3|, the ring of towering clouds where the strongest winds blow—]]and then reaches the calm center called the eye. Turbulence in the eyewall can [[4|affect]] every part of the aircraft, so the crew checks the wings and engines after each pass. The aircraft was built by a company that has since been bought by another manufacturer.",
      "From the plane’s belly, crew members release dropsondes, slender instruments about as long as a baseball bat. Each instrument samples a narrow column of air between the plane and the ocean, a stretch the crew would otherwise have to descend to explore. A small parachute slows each one as it falls, [[6|and its sensors record]] pressure, temperature, humidity, and wind every half second. Forecasters need these numbers. [[7|As a result]], satellites can see the top of a storm but not what happens deep inside it. The data travel by satellite link to the National Hurricane Center within seconds.",
      "Soto admits that the flights are rough. Flying through the eyewall, [[8|the wind rocks the plane, and Soto grips the yoke]] until the aircraft bursts into the eye. There, sunlight pours through a ring of clouds, and the sea below looks strangely calm.",
    ],
    [
      [
        "Sentence boundaries",
        [
          NC,
          ". Captain Renata Soto, flies hers straight into them",
          "; Captain Renata Soto flies hers straight into them",
          " but Captain Renata Soto flies hers straight into them",
        ],
        2,
        "Two independent clauses are joined here, and a semicolon is a correct way to join them. The original is a comma splice, and “but” without a comma or a stray comma after “Soto” are also errors.",
      ],
      [
        "Who and whom",
        [NC, "who flies", "who fly", "which fly"],
        2,
        "“Who” is the subject of the verb “fly,” and it refers to the plural “pilots,” so “who fly” is correct. “Whom” is an object form, “which” is for things, and “flies” is singular.",
      ],
      [
        "Punctuation",
        [
          NC,
          "; the ring of towering clouds where the strongest winds blow;",
          "—the ring of towering clouds where the strongest winds blow—",
          ": the ring of towering clouds where the strongest winds blow,",
        ],
        2,
        "A phrase that interrupts a sentence is set off by a matching pair of dashes. The original opens with a comma and closes with a dash, which do not match, and the other choices mismatch or misuse a semicolon and colon.",
      ],
      [
        "Word choice",
        [NC, "effect", "afflict", "effects"],
        0,
        "“Affect” is the verb meaning “to influence,” which is what turbulence does. “Effect” and “effects” are usually nouns, and “afflict” suggests suffering and is too strong.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it explains why the crew checks the aircraft after each pass.",
          "Yes, because it adds a detail about the aircraft’s manufacturer that is unrelated to how the crew measures storms.",
          "No, because it shows how old the aircraft is and why the crew must check it carefully after each pass.",
          "Yes, because it repeats information given in the first paragraph.",
        ],
        1,
        "The paragraph describes how the crew flies and measures a storm. A sentence about what happened to the plane’s manufacturer has no connection to that, and it does not repeat earlier text.",
        "The writer is considering deleting the last sentence of the second paragraph (“The aircraft was built by a company that has since been bought by another manufacturer.”). Should the writer make this deletion?",
      ],
      [
        "Parallelism and agreement",
        [
          NC,
          "and its sensors has recorded",
          "and its sensors, recording",
          "and its sensors records",
        ],
        0,
        "“Sensors” is plural, so “record” agrees, and the present tense matches the rest of the paragraph. The other choices have a singular verb or leave the clause with no complete verb.",
      ],
      [
        "Transitions",
        [NC, "After all", "Even so", "In addition"],
        1,
        "The satellite limitation is the reason forecasters need dropsonde numbers, and “After all” signals that supporting reason. “As a result” reverses the logic, and the other choices do not explain why the numbers matter.",
      ],
      [
        "Modifiers",
        [
          NC,
          "the yoke is gripped by Soto while the wind rocks the plane",
          "the wind rocks the plane and gripping the yoke is what Soto does",
          "Soto grips the yoke as the wind rocks the plane",
        ],
        3,
        "The opening phrase “Flying through the eyewall” must describe Soto, who is the one flying. Only “Soto grips the yoke as the wind rocks the plane” starts with the right subject.",
      ],
      [
        "Purpose of the essay",
        [
          "Yes, because it describes how the plane enters the storm and how dropsondes record conditions inside it.",
          "Yes, because it explains in detail how forecasters turn the data into public warnings.",
          "No, because it focuses on Soto’s feelings about danger rather than on the equipment.",
          "No, because it never says how the data reach forecasters.",
        ],
        0,
        "The essay shows the plane crossing the eyewall, the dropsondes recording pressure and wind, and the data traveling to the hurricane center, which is exactly how crews gather data. The other reasons misdescribe what is on the page.",
        "Suppose the writer’s goal had been to write a brief essay explaining how Hurricane Hunter crews gather data from inside storms. Would this essay accomplish that goal?",
      ],
      [
        "Conclusion",
        [
          "Hurricanes are named from a list that is reused every six years, with a few names retired for good.",
          "Every hurricane season begins on June 1 and ends on November 30, though some storms form outside those dates.",
          "By flying where no one else would, Soto’s crew gives forecasters the readings that no satellite can supply.",
          "Soto plans to retire from flying in a few more years.",
        ],
        2,
        "The essay shows that the flights supply data satellites cannot reach, so the best conclusion states that point. The other choices offer unrelated facts about naming, seasons, or a retirement plan.",
        "Which choice most effectively concludes the essay by stating the value of the flights?",
      ],
    ],
  ),

  make(
    "monarch-migration",
    "Four Thousand Miles on Paper Wings",
    [
      "Each fall, millions of monarch butterflies in the eastern United States and Canada begin a journey of up to three thousand miles to the mountains of central Mexico. [[1|They’re]] journey is remarkable for a second reason: no single monarch ever makes the round trip.",
      "The monarchs that fly south in autumn are born late in the summer and live up to eight months, [[2|several times as long as]] the butterflies that hatch in spring. Spring monarchs typically live for only a few weeks. They mate and lay eggs within days. [[3|For example]], the autumn generation delays mating until the following spring. Their bodies store fat from flower nectar, and the fat [[4|fuel]] the long flight. Some people in Mexico welcome the monarchs’ arrival with festivals in early November.",
      "How do monarchs find a place they have never seen? Scientists have learned that the butterflies rely on two guides[[6|; the sun and Earth’s magnetic field]]. A clock in their antennae lets them correct for the sun’s movement across the sky, and on cloudy days they fall back on magnetic cues.",
      "After weeks of travel, the butterflies [[7|settle]] in the oyamel fir forests of the mountains, where they cluster so thickly that branches bend under their weight. The cool, damp air keeps them calm, and the clusters shelter them from wind and rain. In spring, the survivors [[8|begin their return back journey to the north]]. Along the way, females lay eggs on milkweed plants. The caterpillars that hatch from those eggs feed on the leaves. Once they emerge as butterflies, they continue the northward journey. By the time monarchs reach the northern edge of their range, several generations may have taken a turn on the route.",
    ],
    [
      [
        "Possessive pronouns",
        [NC, "There", "Their", "Theirs"],
        2,
        "The possessive “their” modifies “journey.” “They’re” means “they are,” “there” indicates place, and “theirs” cannot be followed by a noun.",
      ],
      [
        "Idioms and comparatives",
        [
          NC,
          "several times longer as",
          "several times as longer than",
          "so many times longer from",
        ],
        0,
        "“Several times as long as” is a complete, correct comparison. The other choices mix two comparison patterns or use prepositions that do not belong.",
      ],
      [
        "Transitions",
        [NC, "In contrast", "Likewise", "As a result"],
        1,
        "The sentence sets the autumn generation against spring monarchs, which mate right away, so “In contrast” fits. “For example,” “likewise,” and “as a result” do not signal that opposition.",
      ],
      [
        "Subject-verb agreement",
        [NC, "fuels", "fueling", "are fueling"],
        1,
        "The subject “fat” is singular, so the verb must be “fuels.” “Fueling” is not a main verb, and “are fueling” is plural and shifts the tense.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it shows how people respond to the butterflies’ arrival.",
          "No, because it explains how the butterflies store fat for the long flight over the mountains.",
          "Yes, because it contradicts the claim that autumn monarchs live as long as eight months in the south.",
          "Yes, because it shifts from how the monarchs prepare for the trip to a local celebration.",
        ],
        3,
        "The paragraph explains how autumn monarchs differ from spring monarchs and prepare for flight. A sentence about festivals changes the subject and is not needed, though it does not contradict anything.",
        "The writer is considering deleting the last sentence of the second paragraph (“Some people in Mexico welcome the monarchs’ arrival with festivals in early November.”). Should the writer make this deletion?",
      ],
      [
        "Punctuation",
        [
          NC,
          ", the sun and, Earth’s magnetic field",
          ": the sun and Earth’s magnetic field",
          "; and the sun and Earth’s magnetic field",
        ],
        2,
        "A colon introduces the two guides after a complete clause. A semicolon must be followed by an independent clause, and the other choices add commas or words that make the sentence ungrammatical.",
      ],
      [
        "Verb tense",
        [NC, "settled", "had settled", "were settling"],
        0,
        "The passage describes the migration in the present tense, so “settle” is consistent with “cluster” and “bend.” The other choices change the tense for no reason.",
      ],
      [
        "Concision",
        [
          NC,
          "begin their return back again to the north",
          "go back to return north",
          "begin the journey north",
        ],
        3,
        "“Begin the journey north” says exactly what happens. “Return back” and similar phrases repeat the idea of returning, and the other choices are wordy or confusing.",
      ],
      [
        "Purpose of the essay",
        [
          "Yes, because it contrasts the weeks-long life of spring monarchs with the months-long life of the autumn generation.",
          "Yes, because it describes in detail how monarchs lay eggs on milkweed.",
          "No, because it does not mention how long any monarchs live.",
          "No, because it discusses only the butterflies’ winter location.",
        ],
        0,
        "The second paragraph states that autumn monarchs live up to eight months while spring monarchs live only weeks, which directly explains the difference in life span. The other reasons misdescribe the essay.",
        "Suppose the writer’s goal had been to explain how a monarch’s life span differs between generations. Would this essay accomplish that goal?",
      ],
      [
        "Conclusion",
        [
          "The journey ends where the cycle begins: each spring, new monarchs carry the species back toward the north.",
          "Monarchs are orange and black, with white spots along the edges of their wings.",
          "Many gardeners plant milkweed in the summer to attract butterflies.",
          "The forests of central Mexico receive more rain than most of the surrounding region.",
        ],
        0,
        "The essay follows a cycle that no single butterfly completes, so a conclusion should return to the idea that the species carries the journey on. The other choices add unrelated details.",
        "Which choice most effectively concludes the essay by returning to its opening idea?",
      ],
    ],
  ),

  make(
    "seismometer",
    "The Line That Listens to the Earth",
    [
      "On a quiet afternoon, seismologist Elena Park watches a thin line crawl across her screen. The instrument behind the line, a seismometer, [[1|measure]] the shaking of the ground by means of a heavy weight hung from a spring. When the ground shakes, the frame of the instrument moves, [[2|but the heavy weight, held in place by its own inertia, stays nearly still]]. The difference between the two motions becomes the line on Park’s screen, and a calm afternoon draws it nearly flat.",
      "An earthquake sends out two main kinds of waves. Primary waves, which [[3|travels]] through rock at several miles per second, reach a station first. Secondary waves are slower, but they shake the ground harder, so they are [[4|the waves that are mostly responsible for most of the damage]]. Park’s desk sits near a window that looks out over a parking lot.",
      "The gap between the arrival of the two waves tells Park how far away the earthquake began. One station gives only a distance, not a direction. If the quake began fifty miles from Park’s station, for example, she could draw a circle with a radius of fifty miles around the station. Every point on that circle would be a candidate. Three stations, [[6|however]], draw three circles on a map, and the place where the circles cross marks the epicenter. Park’s team then reports the result to the public within minutes.",
      "Magnitude, a number that describes the size of an earthquake, [[7|are]] measured on a logarithmic scale. Each step up the scale means the ground shakes about ten times as [[8|much, and releases]] about thirty-two times more energy. Park’s work cannot prevent earthquakes, but it tells communities within minutes where one has begun and how large it was.",
    ],
    [
      [
        "Subject-verb agreement",
        [NC, "measures", "measuring", "have measured"],
        1,
        "The subject “seismometer” is singular, so the verb is “measures.” The phrase “the instrument behind the line” does not change that, and “measuring” and “have measured” do not fit the sentence.",
      ],
      [
        "Punctuation",
        [
          NC,
          "but the heavy weight held in place, by its own inertia stays nearly still",
          "but the heavy weight, held in place by its own inertia stays nearly still",
          "but, the heavy weight held in place by its own inertia, stays nearly still",
        ],
        0,
        "The phrase “held in place by its own inertia” interrupts the sentence and is correctly set off by a pair of commas. The other choices drop one comma or place commas in the wrong spots.",
      ],
      [
        "Subject-verb agreement",
        [NC, "travel", "traveling", "has traveled"],
        1,
        "“Which” refers to the plural “waves,” so the verb is “travel.” “Traveling” leaves the clause without a main verb, and “has traveled” is singular and changes the tense.",
      ],
      [
        "Concision",
        [
          NC,
          "the waves responsible for most of the damage",
          "mostly responsible for most damage waves",
          "the waves that are responsible for the majority of most of the damage",
        ],
        1,
        "“The waves responsible for most of the damage” is concise and clear. The original and the other choices repeat the idea of “most” or add wordy phrases.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it helps explain how the seismometer works.",
          "No, because it shows where Park carries out her work and how the room is arranged around the instrument.",
          "Yes, because it adds a detail about Park’s window that is unrelated to the discussion of earthquake waves.",
          "Yes, because it repeats information from the first paragraph.",
        ],
        2,
        "The paragraph is about primary and secondary waves. A sentence about where Park’s desk sits interrupts that explanation without adding to it, and it does not repeat earlier text.",
        "The writer is considering deleting the last sentence of the second paragraph (“Park’s desk sits near a window that looks out over a parking lot.”). Should the writer make this deletion?",
      ],
      [
        "Transitions",
        [NC, "therefore", "similarly", "meanwhile"],
        0,
        "The sentence contrasts what one station can do with what three stations can do, so “however” is correct. “Therefore,” “similarly,” and “meanwhile” do not show contrast.",
      ],
      [
        "Subject-verb agreement",
        [NC, "is", "were", "have been"],
        1,
        "The subject “Magnitude” is singular, and the commas around the appositive do not change that, so “is” is correct. The other choices are plural or change the tense.",
      ],
      [
        "Unnecessary commas",
        [NC, "much and releases", "much; and releases", "much, and, releases"],
        1,
        "“Shakes” and “releases” share the subject “ground” and form a compound predicate, so no comma is needed before “and.” The other choices add punctuation that splits the predicate.",
      ],
      [
        "Purpose of the essay",
        [
          "Yes, because it describes how earthquakes damage buildings.",
          "No, because it focuses on how seismologists detect and locate earthquakes rather than on harm to buildings.",
          "Yes, because it explains how engineers strengthen bridges.",
          "No, because it never mentions the damage waves can cause.",
        ],
        1,
        "The essay is mostly about instruments, wave timing, and locating the epicenter. It mentions damage only briefly, so it would not accomplish a goal about the danger to buildings.",
        "Suppose the writer’s goal had been to describe how earthquakes endanger buildings. Would this essay accomplish that goal?",
      ],
      [
        "Conclusion",
        [
          "Seismometers are now small enough to be placed inside many modern cell phones and other pocket-sized devices.",
          "Earthquakes cannot be stopped, but a thin line on a screen can tell a community where to look first.",
          "Elena Park enjoys watching the line on her screen during quiet afternoons.",
          "Earthquakes have shaped the history of many cultures around the Pacific Ocean for thousands of years.",
        ],
        1,
        "The essay opens with a thin line on a screen and ends by explaining what that line tells people, so a conclusion returning to the line is best. The other choices add new topics.",
        "Which choice most effectively concludes the essay by returning to its opening image?",
      ],
    ],
  ),

  make(
    "fresnel-lens",
    "The Lens That Bent the Light",
    [
      "Before the 1820s, the light from a typical lighthouse was dim because most of it spilled uselessly into the sky or onto the rocks below. A lamp sends light in every direction, but a ship needs light in only one direction[[1|: toward, the horizon]]. In 1822, French physicist Augustin Fresnel solved the problem with a lens that [[2|collects the wasted light, bends it inward, and sending it]] out as one steady beam.",
      "A single curved lens strong enough for the job would have been [[3|to thick]] and heavy to lift. Fresnel’s design kept only the curved surfaces and cut away the glass in between, arranging dozens of ground glass prisms in concentric rings. [[4|However]], the lens used far less glass, so it was light enough to rotate on a clockwork motor. Lighthouse keepers often kept cats to control mice in the lamp room.",
      "Each lighthouse had its own signature, such as one flash every ten seconds[[6|, two flashes every twenty seconds,]] or a long flash followed by a short one. Sailors [[7|learned]] to identify each light by its pattern and could use it to check their position. A sailor who spotted two lights with distinct patterns could take a compass bearing on each one. On a chart, the sailor would draw a line from each lighthouse back along the observed bearing. The intersection of those lines marked the ship’s position, even on a night when the coastline itself was invisible. Powered at first by oil lamps and later by electric bulbs, [[8|sailors could see the beams]] from more than twenty miles away.",
      "Satellites now guide most ships, yet many of the original lenses still turn [[9|in there towers]] around the world.",
    ],
    [
      [
        "Punctuation",
        [NC, "; toward the horizon", ": toward the horizon", ", toward, the horizon"],
        2,
        "A colon can follow a complete clause to introduce an explanation, here the one direction that matters. A semicolon needs a full clause after it, and both versions with a comma separate the preposition “toward” from its object.",
      ],
      [
        "Parallelism",
        [
          NC,
          "collects the wasted light, bending it inward, and sends it",
          "collects the wasted light, bends it inward, and sends it",
          "collects the wasted light, bends it inward, and to send it",
        ],
        2,
        "The three actions “collects,” “bends,” and “sends” should all be in the same form. The original and the other choices switch forms in the middle of the series.",
      ],
      [
        "Word choice",
        [NC, "two thick", "too thick", "too thickly"],
        2,
        "“Too” means “excessively,” which fits “too thick and heavy.” “To” is a preposition, “two” is a number, and “thickly” is an adverb that cannot modify the adjective that follows.",
      ],
      [
        "Transitions",
        [NC, "As a result", "In contrast", "On the other hand"],
        1,
        "The lens used less glass because of the design just described, so a cause-and-effect transition is needed. “However,” “in contrast,” and “on the other hand” signal opposition that does not exist.",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it shows that keepers had more duties than operating the lamp.",
          "No, because it explains why the lens needed to turn on a clockwork motor instead of being fixed in place.",
          "Yes, because it gives a detail about the keepers’ cats that is unrelated to the design of the lens.",
          "Yes, because it contradicts the claim that the lens was lighter than older lenses.",
        ],
        2,
        "The paragraph is about how Fresnel’s design reduced the glass and the weight. A sentence about cats in the lamp room interrupts that explanation, but it does not contradict any claim.",
        "The writer is considering deleting the last sentence of the second paragraph (“Lighthouse keepers often kept cats to control mice in the lamp room.”). Should the writer make this deletion?",
      ],
      [
        "Punctuation",
        [
          NC,
          "; two flashes every twenty seconds;",
          ", two flashes every twenty seconds",
          ": two flashes every twenty seconds,",
        ],
        0,
        "Items in a simple series are separated by commas, including the comma before “or.” The other choices omit the final comma or use a semicolon or colon where none belongs.",
      ],
      [
        "Verb tense",
        [NC, "learn", "learns", "learning"],
        0,
        "The paragraph is in the past tense, and “learned” matches “had” and “could fix.” The other choices shift to present tense or leave the verb phrase incomplete.",
      ],
      [
        "Modifiers",
        [
          NC,
          "the lamp’s brightness could be seen by sailors",
          "the beams could be seen by sailors",
          "ships had been seeing the beams",
        ],
        2,
        "The opening phrase “Powered at first by oil lamps” must describe the beams, so “the beams” has to follow it. The original attaches the phrase to the sailors, who were not powered by lamps.",
      ],
      [
        "Possessive pronouns",
        [NC, "in their towers", "in they’re towers", "in its towers"],
        1,
        "The possessive “their” refers to the plural “lenses” and modifies “towers.” “There” indicates place, “they’re” means “they are,” and “its” is singular.",
      ],
      [
        "Conclusion",
        [
          "A few lighthouses still use oil lamps to power their lenses, though most now rely on electric bulbs.",
          "Fresnel’s idea, made of glass rings, still sends a thin ray of hope across the dark water.",
          "France has more lighthouses than any other country in Europe.",
          "Sailors today learn to read maps and charts in their first year of training at sea.",
        ],
        1,
        "The essay is about how Fresnel’s lens shaped a beam, so the best conclusion returns to the lens and its lasting effect. The other choices introduce unsupported facts or turn to a different subject.",
        "Which choice most effectively concludes the essay by emphasizing the lasting effect of Fresnel’s idea?",
      ],
    ],
  ),

  make(
    "tide-gauge",
    "A Pipe at the End of the Pier",
    [
      "At the end of a long pier in Port Harlan stands a small steel pipe topped by a white box. Hydrographer Jamal Reyes checks it every month. The pipe holds a sensor that sends sound pulses down toward the water. [[1|Timing how long each pulse takes to return, the distance to the surface is calculated by the sensor]] within a fraction of an inch. A reading is logged every six minutes, [[2|day and night, throughout the entire year round]].",
      "Most of what the gauge shows is the rhythm of the tides, which are caused mainly by the moon’s gravity pulling on the ocean. Twice a month, when the sun, moon, and Earth line up, the oceans bulge unusually high in what are called spring tides, [[3|although]] they have nothing to do with the season. Port Harlan’s harbor is narrow, so [[4|its]] tides rise higher here than they do along the open coast.",
      "Records from the gauge go back to 1893, and they show that sea level at Port Harlan has [[5|rose]] about eight inches since then. To see the trend, Reyes averages many readings together. A single unusually high reading might record a storm surge or a spring tide. Comparing averages over decades helps him distinguish a lasting rise from a temporary one. Reyes’s truck is blue and older than the sensor on the pier. [[7|Nevertheless]], the records help engineers decide how high to build new seawalls and where to raise roads.",
      "Pilots also depend on the gauge, because a loaded cargo ship can sit forty feet deep in the water and must never scrape the bottom. Last spring, Reyes [[8|has compared]] the handwritten pages from 1893 with the digital record and found that the two agreed closely.",
    ],
    [
      [
        "Modifiers",
        [
          NC,
          "Timing how long each pulse takes to return, the sensor’s distance to the surface is calculated",
          "By timing how long each pulse takes to return, the sensor calculates the distance to the surface",
          "After timing how long each pulse takes to return, the distance to the surface is calculated by the sensor",
        ],
        2,
        "The opening phrase must describe the sensor, which does the timing. The original, the second choice, and the last choice all attach it to something that cannot time pulses.",
      ],
      [
        "Concision",
        [
          NC,
          "night and day, throughout the whole entire year",
          "day and night, all year",
          "day and night, every one of the days",
        ],
        2,
        "“Day and night, all year” is clear and brief. The original and the other choices repeat the idea of the whole year with extra words.",
      ],
      [
        "Word choice",
        [NC, "because", "despite", "unless"],
        0,
        "“Although” correctly shows that the name “spring tides” is misleading, since they do not depend on the season. “Because,” “despite,” and “unless” do not fit the logic or the grammar of the clause.",
      ],
      [
        "Possessive pronouns",
        [NC, "it’s", "their", "its’"],
        0,
        "The possessive “its” refers to the singular harbor and has no apostrophe. “It’s” means “it is,” “their” is plural, and “its’” is not a word.",
      ],
      [
        "Verb forms",
        [NC, "risen", "raised", "rises"],
        1,
        "“Has risen” uses the correct past participle of “rise.” “Rose” cannot follow “has,” “raised” needs an object, and “rises” is present tense and does not fit “since then.”",
      ],
      [
        "Keeping or deleting sentences",
        [
          "No, because it provides a detail that makes Reyes seem more realistic and gives the pier a human touch.",
          "Yes, because it gives a detail about Reyes’s truck that is unrelated to the records of sea level.",
          "No, because it explains how Reyes travels to the pier.",
          "Yes, because it repeats the information in the previous sentence.",
        ],
        1,
        "The paragraph is about what the gauge records show and how engineers use them. A sentence about the color of a truck interrupts that and does not repeat anything.",
        "The writer is considering deleting the sentence “Reyes’s truck is blue and older than the sensor on the pier.” from the third paragraph. Should the writer make this deletion?",
      ],
      [
        "Transitions",
        [NC, "Consequently", "Otherwise", "Likewise"],
        1,
        "Rising sea level makes the records valuable to engineers, so a transition showing result or consequence is needed. “Nevertheless,” “otherwise,” and “likewise” do not show that link.",
      ],
      [
        "Verb tense",
        [NC, "compared", "had compared", "compares"],
        1,
        "“Last spring” signals a single event in the past, so the simple past “compared” matches “found.” “Has compared” and “compares” are not past, and “had compared” would not agree with “found.”",
      ],
      [
        "Purpose of the essay",
        [
          "Yes, because it argues that every coastal town must build a seawall immediately.",
          "Yes, because it explains how storms damage harbors and why towns must plan ahead for repairs.",
          "No, because it mainly explains how the gauge measures water levels rather than arguing for seawalls.",
          "No, because it never mentions seawalls or rising sea level.",
        ],
        2,
        "The essay describes the sensor, tides, records, and uses of the data, and it mentions seawalls only briefly. It informs rather than persuades, so it would not meet a persuasive goal.",
        "Suppose the writer’s goal had been to persuade readers that coastal towns should immediately build seawalls. Would this essay accomplish that goal?",
      ],
      [
        "Conclusion",
        [
          "Tide tables are sold in many stores near the ocean, along with fishing gear and maps.",
          "Day after day, a small steel pipe turns the rise and fall of the sea into numbers that a whole harbor can trust.",
          "Jamal Reyes has worked for the same agency for more than twenty years and trained many younger staff.",
          "Pipes made of steel are less expensive than those made of copper.",
        ],
        1,
        "The essay begins with a pipe at the end of a pier, so a conclusion returning to that pipe and its role is best. The other choices introduce unrelated facts about stores, Reyes’s career, or metal.",
        "Which choice most effectively concludes the essay by returning to its opening image?",
      ],
    ],
  ),
];
