import type { TrackPassage, TrackQuestion } from "./track-questions";

/*
 * Content for ACT Practice Tests 1 and 2. All passages and items are original Preplira writing.
 * Factual statements in informational passages were checked against public sources
 * (FHWA National Bridge Inventory, U.S. EPA heat-island pages, the Standard Time Act of 1918).
 * Data tables marked “illustrative” are constructed for practice and follow measured trends.
 */

/* =====================  TEST 1 · second passages and harder math  ===================== */

const LIBRARY: TrackPassage = {
  id: "act1-en-library",
  title: "Passage II · The Library of Things",
  paragraphs: [
    "When the public library in Ashford began lending tools in 2016, [[9|it’s]] first shelf held only a dozen items: two drills, a ladder, a sewing machine, and a few garden rakes. Today its “Library of Things” fills an entire room, and the catalog lists more than six hundred objects, from camping stoves to telescopes.",
    "The idea is simple. Most households need a power drill for only a few minutes a year, [[10|yet]] each one usually sits in a closet. By sharing such tools, a community can save money and [[11|reduce the amount of waste that it produces as waste]].",
    "Borrowing works much like checking out a book. A member reserves an item online, picks it up at the front desk, and [[12|returning]] it within a week. [[13|Librarian, Dana Okafor who]] started the program, says the most popular item is not a tool at all. It is a karaoke machine, which is booked nearly every weekend.",
    "[[14|For example,]] not every object has been a success. A bread maker donated in 2018 was borrowed only twice before staff [[15|retired]] it.",
    "Okafor keeps a list of the items members request, and each spring the library buys the ones that appear most often. [[16|Last year’s additions included a pressure washer, a projector, and a pair of snowshoes.]]",
  ],
};

export const T1_ENGLISH_2: TrackQuestion[] = [
  {
    id: "act1-en-9",
    skill: "Possessives",
    passage: LIBRARY,
    ref: 9,
    prompt: "",
    choices: ["NO CHANGE", "its", "its’", "their"],
    answer: 1,
    explanation:
      "The shelf belongs to the library, so the possessive “its” is needed. “It’s” means “it is,” “its’” is not a word, and “their” is plural while “library” is singular.",
  },
  {
    id: "act1-en-10",
    skill: "Transitions",
    passage: LIBRARY,
    ref: 10,
    prompt: "",
    choices: ["NO CHANGE", "although", "because", "so"],
    answer: 3,
    explanation:
      "The drill sits unused as a result of being needed so rarely, so “so” shows cause and effect. “Yet” signals contrast, and “because” reverses the relationship.",
  },
  {
    id: "act1-en-11",
    skill: "Concision",
    passage: LIBRARY,
    ref: 11,
    prompt: "",
    choices: [
      "NO CHANGE",
      "reduce the waste it produces as waste",
      "reduce the amount of waste it produces",
      "reduce waste amounts produced by it as waste",
    ],
    answer: 2,
    explanation: "“As waste” repeats “waste.” Only the third choice says it once, clearly.",
  },
  {
    id: "act1-en-12",
    skill: "Parallelism",
    passage: LIBRARY,
    ref: 12,
    prompt: "",
    choices: ["NO CHANGE", "returns", "will have returned", "is returning"],
    answer: 1,
    explanation: "The three actions in the list must match: “reserves … picks … and returns.”",
  },
  {
    id: "act1-en-13",
    skill: "Commas",
    passage: LIBRARY,
    ref: 13,
    prompt: "",
    choices: [
      "NO CHANGE",
      "Librarian Dana Okafor, who",
      "Librarian Dana Okafor who",
      "Librarian, Dana Okafor, who",
    ],
    answer: 1,
    explanation:
      "No comma separates a title from the name it precedes. The clause “who started the program” is extra information, so it opens with a comma (and closes with the comma after “program”).",
  },
  {
    id: "act1-en-14",
    skill: "Transitions",
    passage: LIBRARY,
    ref: 14,
    prompt: "",
    choices: ["NO CHANGE", "Similarly,", "However,", "Therefore,"],
    answer: 2,
    explanation:
      "After a paragraph about the program’s popularity, a failure is a contrast, so “However” fits. The sentence is not an example, a similarity or a result.",
  },
  {
    id: "act1-en-15",
    skill: "Word choice",
    passage: LIBRARY,
    ref: 15,
    prompt:
      "Which of the following alternatives to the underlined portion would NOT be acceptable?",
    choices: ["removed", "withdrew", "discarded", "retreated"],
    answer: 3,
    explanation:
      "“Retreated” cannot take an object: staff cannot “retreat” a bread maker. The other three verbs all work with “it.”",
  },
  {
    id: "act1-en-16",
    skill: "Conclusions",
    passage: LIBRARY,
    ref: 16,
    prompt:
      "Which choice most effectively concludes the essay by returning to an idea from its first paragraph?",
    choices: [
      "NO CHANGE",
      "The shelf that once held a dozen items grows a little every year, one request at a time.",
      "Pressure washers are among the most expensive tools a household can buy.",
      "Other libraries lend musical instruments and even fishing rods.",
    ],
    answer: 1,
    explanation:
      "The essay opens with a shelf of “only a dozen items.” Echoing that shelf ties the ending to the beginning; the other choices add unrelated details.",
  },
];

export const T1_MATH_EXTRA: TrackQuestion[] = [
  {
    id: "act1-ma-13",
    skill: "Quadratics",
    prompt: "What is the positive solution of the equation x² − 5x − 14 = 0 ?",
    choices: ["−2", "2", "5", "7"],
    answer: 3,
    explanation: "Factor: (x − 7)(x + 2) = 0, so x = 7 or x = −2. The positive solution is 7.",
  },
  {
    id: "act1-ma-14",
    skill: "Logarithms",
    prompt: "If log₂ x = 5, what is the value of x ?",
    choices: ["10", "25", "32", "64"],
    answer: 2,
    explanation: "log₂ x = 5 means 2⁵ = x, so x = 32.",
  },
  {
    id: "act1-ma-15",
    skill: "Unit circle",
    prompt: "Angle θ is in Quadrant II, and sin θ = 3/5. What is cos θ ?",
    choices: ["−4/5", "−3/5", "3/5", "4/5"],
    answer: 0,
    explanation:
      "sin²θ + cos²θ = 1 gives cos²θ = 16/25, so cos θ = ±4/5. Cosine is negative in Quadrant II: −4/5.",
  },
];

const HEAT: TrackPassage = {
  id: "act1-re-heat",
  title: "Passage II · Natural Science",
  intro: "This passage is adapted from an original article written for Preplira practice.",
  paragraphs: [
    "On a still summer evening, a person walking from a city park toward a downtown parking lot can feel the air grow warmer with each block. The change is not imagined. Cities tend to be warmer than the countryside around them, a pattern scientists call the urban heat island. According to the U.S. Environmental Protection Agency, daytime temperatures in cities can run roughly 1 to 7 degrees Fahrenheit higher than in outlying areas, and the gap often persists well into the night.",
    "The main cause is the material a city is built from. Asphalt, concrete, and brick absorb sunlight during the day and release the stored heat slowly after sunset. A grassy field, by contrast, uses much of the energy it receives to evaporate water from soil and leaves—a process that cools the surface in much the way sweat cools skin. When fields are paved, that cooling disappears.",
    "Shape matters as well. Tall buildings lining narrow streets trap heat that would otherwise radiate into the night sky, and they slow the winds that could carry warm air away. Engines, air conditioners, and factories add heat of their own. On the hottest days, these sources combine so that the warmest neighborhoods may also be the ones with the fewest trees.",
    "The consequences reach beyond discomfort. Higher temperatures raise the demand for air conditioning, which increases electricity use, and extreme heat is a serious health risk, especially for older adults and people without access to cooling. Because heat islands are uneven, some residents of a single city face far greater risk than others.",
    "Some cities are responding with surprisingly simple measures. Painting roofs white or light gray reflects more sunlight; planting street trees adds shade and restores evaporation; replacing parking lots with permeable pavement lets rainwater soak in and evaporate later. None of these measures will make a downtown as cool as a meadow, but together they can narrow the gap, block by block.",
  ],
};

export const T1_READING_2: TrackQuestion[] = [
  {
    id: "act1-re-8",
    skill: "Central idea",
    passage: HEAT,
    prompt: "The main purpose of the passage is to:",
    choices: [
      "argue that cities should replace all paved surfaces with grass.",
      "explain what causes urban heat islands, why they matter, and how cities are responding.",
      "compare the climates of several American cities.",
      "describe the history of air conditioning in cities.",
    ],
    answer: 1,
    explanation:
      "The passage moves from causes (paragraphs 2–3) to effects (paragraph 4) to responses (paragraph 5). It never argues for replacing all pavement.",
  },
  {
    id: "act1-re-9",
    skill: "Detail",
    passage: HEAT,
    prompt:
      "According to the passage, a grassy field stays cooler than pavement mainly because the field:",
    choices: [
      "reflects nearly all of the sunlight that reaches it.",
      "is usually shaded by tall buildings.",
      "uses energy to evaporate water from soil and leaves.",
      "releases its stored heat more quickly after sunset.",
    ],
    answer: 2,
    explanation:
      "The second paragraph says the field “uses much of the energy it receives to evaporate water,” which cools it.",
  },
  {
    id: "act1-re-10",
    skill: "Function",
    passage: HEAT,
    prompt: "The comparison to sweat in the second paragraph mainly serves to:",
    choices: [
      "illustrate evaporative cooling with a familiar experience.",
      "suggest that people in cities sweat more than people in the country.",
      "introduce the health risks discussed later in the passage.",
      "show that the author doubts the scientific explanation.",
    ],
    answer: 0,
    explanation:
      "Readers know how sweat cools skin, so the comparison makes the idea of evaporative cooling concrete.",
  },
  {
    id: "act1-re-11",
    skill: "Inference",
    passage: HEAT,
    prompt:
      "Based on the third paragraph, a neighborhood is most likely to be among the warmest in a city if it has:",
    choices: [
      "wide streets, low buildings, and many parks.",
      "tall buildings on narrow streets and few trees.",
      "many light-colored roofs.",
      "large areas of permeable pavement.",
    ],
    answer: 1,
    explanation:
      "The paragraph links heat to tall buildings on narrow streets and notes that the warmest areas may have “the fewest trees.”",
  },
  {
    id: "act1-re-12",
    skill: "Words in context",
    passage: HEAT,
    prompt: "As it is used in the first paragraph, the word persists most nearly means:",
    choices: ["insists.", "continues.", "repeats.", "survives an attack."],
    answer: 1,
    explanation: "The temperature gap “persists well into the night”: it continues.",
  },
  {
    id: "act1-re-13",
    skill: "Relationships",
    passage: HEAT,
    prompt:
      "The passage indicates that higher city temperatures lead to greater electricity use because:",
    choices: [
      "factories run longer hours in summer.",
      "street lights stay on later.",
      "people use more air conditioning.",
      "permeable pavement requires pumps.",
    ],
    answer: 2,
    explanation:
      "Paragraph 4: higher temperatures “raise the demand for air conditioning, which increases electricity use.”",
  },
  {
    id: "act1-re-14",
    skill: "Author’s perspective",
    passage: HEAT,
    prompt:
      "In the last paragraph, the author’s attitude toward the measures cities are taking is best described as:",
    choices: [
      "dismissive, because they are too simple to work.",
      "uncertain, because no city has tried them yet.",
      "enthusiastic, because they will eliminate heat islands.",
      "cautiously hopeful, because they can reduce but not erase the difference.",
    ],
    answer: 3,
    explanation:
      "The author says the measures will not make a downtown as cool as a meadow but “can narrow the gap”: hopeful, with a limit.",
  },
];

const SALT: TrackPassage = {
  id: "act1-sc-salt",
  title: "Passage II · Conflicting Viewpoints",
  intro:
    "Road crews spread salt on icy roads in winter. Two students explain why salt melts ice at temperatures below 0°C, the normal freezing point of water.",
  paragraphs: [
    "Student 1: When salt touches ice, it reacts chemically with the water and the reaction releases heat. That heat warms the ice above its melting point. The more salt that is added, the more heat is released and the more ice melts.",
    "Student 2: No reaction is needed. When a substance dissolves in water, its particles get between water molecules and make it harder for them to lock into ice. As a result, the solution freezes at a lower temperature than pure water. The more dissolved particles there are per kilogram of water, the lower the freezing point. Substances that split into several ions, such as salts, lower the freezing point more than substances that stay as whole molecules, such as sugar.",
    "A teacher provided the data below (illustrative values consistent with measured trends). Each solute was dissolved in 1 kg of water at 20°C.",
  ],
  table: {
    caption: "Table 1",
    headers: [
      "Solute (1.0 mol)",
      "Particles per unit",
      "Temperature change on dissolving (°C)",
      "Freezing point (°C)",
    ],
    rows: [
      ["None (pure water)", "—", "0.0", "0.0"],
      ["Sucrose (sugar)", "1", "−0.1", "−1.9"],
      ["Sodium chloride (NaCl)", "2", "−0.4", "−3.4"],
      ["Calcium chloride (CaCl₂)", "3", "+4.1", "−5.0"],
    ],
  },
};

export const T1_SCIENCE_2: TrackQuestion[] = [
  {
    id: "act1-sc-7",
    skill: "Interpretation of data",
    passage: SALT,
    prompt: "According to Table 1, which solution had the lowest freezing point?",
    choices: ["Pure water", "Sucrose", "Sodium chloride", "Calcium chloride"],
    answer: 3,
    explanation: "CaCl₂ froze at −5.0°C, lower than the others.",
  },
  {
    id: "act1-sc-8",
    skill: "Evaluation of models",
    passage: SALT,
    prompt:
      "Dissolving NaCl made the water slightly cooler, yet NaCl still lowered the freezing point. This result is more consistent with the explanation of which student?",
    choices: [
      "Student 1, because NaCl released heat as it dissolved.",
      "Student 1, because NaCl lowered the freezing point the most.",
      "Student 2, because NaCl lowered the freezing point even though dissolving it absorbed heat.",
      "Student 2, because NaCl did not dissolve in water.",
    ],
    answer: 2,
    explanation:
      "Student 1 says salt melts ice by releasing heat, but NaCl cooled the water. Its freezing point still dropped, which fits Student 2’s particle explanation.",
  },
  {
    id: "act1-sc-9",
    skill: "Viewpoints",
    passage: SALT,
    prompt: "Both students would most likely agree that:",
    choices: [
      "salt can cause ice to melt at temperatures below 0°C.",
      "sugar lowers the freezing point more than salt does.",
      "salt releases heat when it dissolves.",
      "the number of dissolved particles determines the freezing point.",
    ],
    answer: 0,
    explanation: "Both explain why salt melts ice below 0°C; they disagree only about the reason.",
  },
  {
    id: "act1-sc-10",
    skill: "Prediction",
    passage: SALT,
    prompt:
      "According to Student 2’s explanation, if 2.0 mol of sucrose were dissolved in 1 kg of water, the freezing point would be closest to:",
    choices: ["−0.9°C", "−1.9°C", "−3.8°C", "−7.6°C"],
    answer: 2,
    explanation:
      "Student 2 ties the drop to the number of dissolved particles. Doubling the sucrose doubles the particles, so the drop doubles from 1.9°C to about 3.8°C.",
  },
  {
    id: "act1-sc-11",
    skill: "Interpretation of data",
    passage: SALT,
    prompt:
      "Based on Table 1, as the number of particles per unit of solute increased, the freezing point:",
    choices: [
      "increased only.",
      "decreased only.",
      "stayed the same.",
      "increased, then decreased.",
    ],
    answer: 1,
    explanation:
      "1, 2 and 3 particles gave −1.9, −3.4 and −5.0°C: the freezing point fell each time.",
  },
  {
    id: "act1-sc-12",
    skill: "Evaluation of models",
    passage: SALT,
    prompt:
      "Which result in Table 1 would Student 1 most likely cite as support for Student 1’s explanation?",
    choices: [
      "Sucrose lowered the freezing point.",
      "NaCl made the water cooler.",
      "CaCl₂ made the water warmer as it dissolved.",
      "Pure water froze at 0.0°C.",
    ],
    answer: 2,
    explanation:
      "Only CaCl₂ released heat on dissolving, which is the mechanism Student 1 proposes.",
  },
];

/* =====================  TEST 2  ===================== */

const ROWING: TrackPassage = {
  id: "act2-en-rowing",
  title: "Passage I · Learning to Row",
  paragraphs: [
    "The first time I stepped into a racing shell, I nearly tipped it over. The boat was barely wider than my hips, and [[1|the coach told me to sit down slowly, I sat down fast]].",
    "Rowing, I soon learned, is less about strength than about timing. Eight rowers must place [[2|its]] oars in the water at exactly the same moment and follow the [[3|coxswains]] calls, which tell them when to pull harder. If one rower is even a fraction of a second late, the boat lurches.",
    "Practice began at five-thirty in the morning. Shivering in the dark boathouse, [[4|the oars had to be carried by us]] to the dock before sunrise. For the first month, I dreaded those mornings. [[5|For instance,]] somewhere in the second month, something changed. Our strokes began to match, and the boat began to [[6|glide smoothly and without roughness]] across the water. [[7|Racing shells were once built from cedar, but most are now made of carbon fiber.]]",
    "Now, when I step into the shell, I do it slowly. [[8|The boathouse is open year-round.]]",
  ],
};

const BRIDGES: TrackPassage = {
  id: "act2-en-bridges",
  title: "Passage II · Checking the Bridges",
  paragraphs: [
    "The United States has more than 600,000 highway bridges, and each of them [[9|are]] supposed to be inspected at least once every two years. For decades, inspectors did this work [[10|by hand, they]] climbed ladders, tapped concrete with hammers, and listened for the hollow sound that can mean hidden damage.",
    "Today, many inspectors also use drones [[11|equipped with cameras]] to reach places that are difficult or dangerous to climb. Some bridges now carry small sensors that measure how much the structure bends as traffic passes. [[12|These sensors send data continuously, so engineers can notice changes long before a crack becomes visible.]]",
    "The new tools have not replaced human inspectors. The engineers [[13|whom]] review the images compare them with photographs from earlier inspections. Drone inspections are often faster [[14|then]] traditional ones, and they keep inspectors out of harm’s way.",
    "In the end, the goal of every inspection is the [[15|same, to find]] small problems before they become large ones.",
  ],
};

export const T2_ENGLISH: TrackQuestion[] = [
  {
    id: "act2-en-1",
    skill: "Sentence boundaries",
    passage: ROWING,
    ref: 1,
    prompt: "",
    choices: [
      "NO CHANGE",
      "the coach, told me to sit down slowly, but I sat down fast",
      "the coach told me to sit down slowly, but I sat down fast",
      "the coach told me to sit down slowly I sat down fast",
    ],
    answer: 2,
    explanation:
      "Two complete sentences joined by only a comma form a comma splice. “, but” joins them correctly. B puts a comma between the subject and its verb, and D is a run-on.",
  },
  {
    id: "act2-en-2",
    skill: "Pronoun agreement",
    passage: ROWING,
    ref: 2,
    prompt: "",
    choices: ["NO CHANGE", "his or her", "their", "they’re"],
    answer: 2,
    explanation:
      "The antecedent “Eight rowers” is plural, so the plural possessive “their” is needed.",
  },
  {
    id: "act2-en-3",
    skill: "Apostrophes",
    passage: ROWING,
    ref: 3,
    prompt: "",
    choices: ["NO CHANGE", "coxswains’", "coxswain is", "coxswain’s"],
    answer: 3,
    explanation:
      "A boat has one coxswain, and the calls belong to that person: singular possessive “coxswain’s.”",
  },
  {
    id: "act2-en-4",
    skill: "Modifiers",
    passage: ROWING,
    ref: 4,
    prompt: "",
    choices: [
      "NO CHANGE",
      "we carried the oars",
      "the oars were carried",
      "our oars were carried by us",
    ],
    answer: 1,
    explanation:
      "“Shivering in the dark boathouse” must describe the people who were shivering. Only “we carried the oars” places them right after the modifier; oars cannot shiver.",
  },
  {
    id: "act2-en-5",
    skill: "Transitions",
    passage: ROWING,
    ref: 5,
    prompt: "",
    choices: ["NO CHANGE", "In addition,", "As a result,", "However,"],
    answer: 3,
    explanation:
      "The writer dreaded the mornings, then something changed: a contrast, so “However.”",
  },
  {
    id: "act2-en-6",
    skill: "Redundancy",
    passage: ROWING,
    ref: 6,
    prompt: "",
    choices: [
      "NO CHANGE",
      "glide smoothly, gently, and without roughness",
      "smoothly glide without any roughness",
      "glide smoothly",
    ],
    answer: 3,
    explanation:
      "“Smoothly” already means “without roughness,” so the shortest choice says it once.",
  },
  {
    id: "act2-en-7",
    skill: "Relevance",
    passage: ROWING,
    ref: 7,
    prompt:
      "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
    choices: [
      "Kept, because it explains why the boat began to glide.",
      "Kept, because it adds a useful detail about the history of rowing.",
      "Deleted, because it contradicts the writer’s description of the boat.",
      "Deleted, because it shifts the focus from the writer’s experience to boat construction.",
    ],
    answer: 3,
    explanation:
      "The paragraph is about the writer learning to row in time with others. A fact about boat materials interrupts that focus; it does not explain the gliding.",
  },
  {
    id: "act2-en-8",
    skill: "Conclusions",
    passage: ROWING,
    ref: 8,
    prompt: "Which choice most effectively concludes the essay by connecting to its opening?",
    choices: [
      "NO CHANGE",
      "Many colleges have rowing teams.",
      "My coach has been rowing for twenty years.",
      "I have learned that the boat moves fastest when no one rushes.",
    ],
    answer: 3,
    explanation:
      "The essay begins with the writer sitting down too fast. Stepping in slowly and the lesson about not rushing complete that idea.",
  },
  {
    id: "act2-en-9",
    skill: "Subject–verb agreement",
    passage: BRIDGES,
    ref: 9,
    prompt: "",
    choices: ["NO CHANGE", "is", "were", "have been"],
    answer: 1,
    explanation: "The subject is “each,” which is singular, so the verb is “is.”",
  },
  {
    id: "act2-en-10",
    skill: "Punctuation",
    passage: BRIDGES,
    ref: 10,
    prompt: "",
    choices: ["NO CHANGE", "by hand they", "by hand: they", "by hand; and they"],
    answer: 2,
    explanation:
      "A colon introduces the explanation of what “by hand” meant. The original is a comma splice, B is a run-on, and a semicolon is not followed by “and.”",
  },
  {
    id: "act2-en-11",
    skill: "Word choice",
    passage: BRIDGES,
    ref: 11,
    prompt:
      "Which of the following alternatives to the underlined portion would NOT be acceptable?",
    choices: ["carrying cameras", "that carry cameras", "fitted with cameras", "equipping cameras"],
    answer: 3,
    explanation:
      "“Drones equipping cameras” would mean the drones supply the cameras with something. The others all mean the drones have cameras.",
  },
  {
    id: "act2-en-12",
    skill: "Adding and deleting",
    passage: BRIDGES,
    ref: 12,
    prompt: "If the writer deleted the underlined sentence, the paragraph would primarily lose:",
    choices: [
      "an explanation of why the sensors are useful to engineers.",
      "a description of how drones are flown.",
      "a comparison between drones and human inspectors.",
      "a statistic about the number of bridges in the country.",
    ],
    answer: 0,
    explanation:
      "The sentence tells why continuous sensor data helps: problems can be spotted before cracks appear.",
  },
  {
    id: "act2-en-13",
    skill: "Pronouns",
    passage: BRIDGES,
    ref: 13,
    prompt: "",
    choices: ["NO CHANGE", "which", "who", "whose"],
    answer: 2,
    explanation:
      "The pronoun is the subject of “review,” and it refers to people, so “who.” “Whom” is an object form.",
  },
  {
    id: "act2-en-14",
    skill: "Usage",
    passage: BRIDGES,
    ref: 14,
    prompt: "",
    choices: ["NO CHANGE", "than", "as", "from"],
    answer: 1,
    explanation: "Comparisons use “than.” “Then” refers to time.",
  },
  {
    id: "act2-en-15",
    skill: "Colons",
    passage: BRIDGES,
    ref: 15,
    prompt: "",
    choices: ["NO CHANGE", "same: to find", "same; to find", "same to find"],
    answer: 1,
    explanation:
      "A colon after a complete clause introduces what “the same” goal is. A semicolon would need a complete clause after it.",
  },
  {
    id: "act2-en-16",
    skill: "Purpose of the essay",
    passage: BRIDGES,
    prompt:
      "Suppose the writer’s goal had been to describe how technology is changing the way bridges are inspected. Would this essay accomplish that goal?",
    choices: [
      "Yes, because it explains how drones and sensors are used alongside traditional inspections.",
      "Yes, because it argues that drones should replace human inspectors.",
      "No, because it focuses mainly on the history of bridge construction.",
      "No, because it describes only inspections done by hand.",
    ],
    answer: 0,
    explanation:
      "The essay describes drones and sensors and notes that engineers still judge the results. It says the tools have not replaced inspectors.",
  },
];

export const T2_MATH: TrackQuestion[] = [
  {
    id: "act2-ma-1",
    skill: "Percent",
    prompt:
      "A jacket that normally costs $80 is on sale for 25% off. A 5% sales tax is charged on the sale price. What is the total cost of the jacket?",
    choices: ["$60.00", "$63.00", "$64.00", "$65.00"],
    answer: 1,
    explanation: "Sale price: 80 × 0.75 = 60. With tax: 60 × 1.05 = 63.",
  },
  {
    id: "act2-ma-2",
    skill: "Monomials",
    prompt: "Which of the following is equivalent to (3x²y)(−2xy³) ?",
    choices: ["−6x³y⁴", "−6x²y³", "x³y⁴", "6x³y⁴"],
    answer: 0,
    explanation: "Multiply coefficients (3 × −2 = −6) and add exponents: x²·x = x³, y·y³ = y⁴.",
  },
  {
    id: "act2-ma-3",
    skill: "Ratios",
    prompt:
      "In a class of 40 students, the ratio of boys to girls is 3:5. How many boys are in the class?",
    choices: ["8", "12", "15", "25"],
    answer: 2,
    explanation: "3 + 5 = 8 parts, so each part is 40 ÷ 8 = 5 students. Boys: 3 × 5 = 15.",
  },
  {
    id: "act2-ma-4",
    skill: "Coordinate geometry",
    prompt:
      "In the standard (x, y) coordinate plane, what is the midpoint of the segment with endpoints (−2, 5) and (6, −1) ?",
    choices: ["(2, 2)", "(4, 4)", "(4, −3)", "(8, −6)"],
    answer: 0,
    explanation: "Average the coordinates: ((−2 + 6)/2, (5 + −1)/2) = (2, 2).",
  },
  {
    id: "act2-ma-5",
    skill: "Inequalities",
    prompt: "Which of the following describes all solutions of −3x + 7 > 19 ?",
    choices: ["x > −4", "x < −4", "x > 4", "x < 4"],
    answer: 1,
    explanation: "Subtract 7: −3x > 12. Dividing by −3 reverses the inequality: x < −4.",
  },
  {
    id: "act2-ma-6",
    skill: "Circles",
    prompt: "A circle has a circumference of 10π inches. What is its area, in square inches?",
    choices: ["5π", "10π", "20π", "25π"],
    answer: 3,
    explanation: "C = 2πr = 10π, so r = 5. Area = πr² = 25π.",
  },
  {
    id: "act2-ma-7",
    skill: "Slope",
    prompt:
      "What is the slope of the line through the points (1, −2) and (4, 7) in the standard (x, y) coordinate plane?",
    choices: ["−3", "−1/3", "1/3", "3"],
    answer: 3,
    explanation: "Slope = (7 − (−2)) / (4 − 1) = 9/3 = 3.",
  },
  {
    id: "act2-ma-8",
    skill: "Systems of equations",
    prompt: "If 2x + y = 11 and x − y = 1, what is the value of y ?",
    choices: ["1", "3", "4", "7"],
    answer: 1,
    explanation: "Add the equations: 3x = 12, so x = 4. Then 4 − y = 1, so y = 3.",
  },
  {
    id: "act2-ma-9",
    skill: "Modeling",
    prompt:
      "A taxi charges a $3.50 pickup fee plus $2.25 per mile. Which expression gives the cost, in dollars, of a ride of m miles?",
    choices: ["5.75m", "2.25 + 3.50m", "3.50m + 2.25m", "3.50 + 2.25m"],
    answer: 3,
    explanation:
      "The fee is paid once (3.50) and the per-mile rate is multiplied by m: 3.50 + 2.25m.",
  },
  {
    id: "act2-ma-10",
    skill: "Pythagorean theorem",
    prompt:
      "A 13-foot ladder leans against a vertical wall. The base of the ladder is 5 feet from the wall. How many feet up the wall does the ladder reach?",
    choices: ["8", "10", "12", "14"],
    answer: 2,
    explanation: "5² + h² = 13², so h² = 169 − 25 = 144 and h = 12.",
  },
  {
    id: "act2-ma-11",
    skill: "Quadratic functions",
    prompt: "What is the minimum value of the function f(x) = 2(x − 3)² + 4 ?",
    choices: ["3", "4", "6", "8"],
    answer: 1,
    explanation:
      "(x − 3)² is never negative, so f is smallest when x = 3: f(3) = 4. (3 is the x-value, not the minimum.)",
  },
  {
    id: "act2-ma-12",
    skill: "Exponents",
    prompt: "What is the value of (2³)² · 2⁻⁴ ?",
    choices: ["1/4", "2", "4", "16"],
    answer: 2,
    explanation: "(2³)² = 2⁶. Then 2⁶ · 2⁻⁴ = 2² = 4.",
  },
  {
    id: "act2-ma-13",
    skill: "Probability",
    prompt:
      "A bag holds 4 red marbles and 6 blue marbles. Two marbles are drawn at random without replacement. What is the probability that both are red?",
    choices: ["2/15", "4/25", "1/5", "2/5"],
    answer: 0,
    explanation: "(4/10)(3/9) = 12/90 = 2/15. (4/25 would be the answer with replacement.)",
  },
  {
    id: "act2-ma-14",
    skill: "Trigonometry",
    prompt:
      "In a right triangle, tan θ = 3/4 and the hypotenuse is 20 units long. How long is the side opposite θ ?",
    choices: ["9", "12", "15", "16"],
    answer: 1,
    explanation:
      "The sides are in a 3:4:5 ratio. 5k = 20 gives k = 4, so the opposite side is 3k = 12.",
  },
  {
    id: "act2-ma-15",
    skill: "Sequences",
    prompt:
      "The first term of an arithmetic sequence is 7, and the common difference is 4. What is the 20th term?",
    choices: ["76", "79", "80", "83"],
    answer: 3,
    explanation: "aₙ = a₁ + (n − 1)d = 7 + 19 × 4 = 83.",
  },
];

const TIME: TrackPassage = {
  id: "act2-re-time",
  title: "Passage I · Social Science",
  intro: "This passage is adapted from an original article written for Preplira practice.",
  paragraphs: [
    "Before the 1880s, an American traveler who carried a pocket watch from one city to another could find it wrong on arrival—not because the watch had failed, but because time itself had changed. Most towns kept their own local time, set so that the sun stood highest in the sky at noon. Because the sun’s position shifts as one moves east or west, noon in one town might come several minutes earlier or later than noon in the next.",
    "For most of history, this mattered very little. A farmer who never traveled farther than a day’s walk had no reason to care what time it was fifty miles away. The railroads changed that. A train schedule is a promise about time, and a promise is hard to keep when each station along the route runs on a different clock. Railroad companies responded by setting their own times, which only added to the confusion: a single station might post several clocks, one for each line that served it.",
    "The solution came from the railroads themselves. On November 18, 1883, American and Canadian railroads adopted a system of standard time zones, in which every place within a zone would share the same clock time. In many cities, clocks were reset that day, and some places experienced what newspapers called “the day of two noons,” as noon arrived once by the old local time and again by the new standard time.",
    "Not everyone welcomed the change. Some critics objected that a private industry had no right to decide what time it was, and some towns continued to keep local time for years. The system did not become federal law until Congress passed the Standard Time Act in 1918. By then, however, most Americans had long since stopped noticing the sun’s position at noon. They looked at the clock instead.",
    "The story of standard time is a reminder that some of the systems people take for granted were once new and disputed. What feels natural today—that everyone in a region agrees on the hour—was, little more than a century ago, a practical answer to a very modern problem.",
  ],
};

const BIRDS: TrackPassage = {
  id: "act2-re-birds",
  title: "Passage II · Natural Science",
  intro: "This passage is adapted from an original article written for Preplira practice.",
  paragraphs: [
    "Each autumn, millions of songbirds leave their summer homes and fly hundreds or even thousands of miles to places they may never have seen. Many travel at night, alone, without older birds to follow. How they find their way is one of the long-standing puzzles of biology, and the answer appears to be that birds rely on not one compass but several.",
    "One of the best-known experiments on bird navigation was carried out in the 1960s by the biologist Stephen Emlen. He raised young indigo buntings and placed them under the artificial sky of a planetarium. When the projected stars rotated around the North Star, as they do in the real sky, the birds later oriented themselves in the proper direction for migration. When Emlen made the projected sky rotate around a different star, the birds oriented as if that star marked north. The young birds, it seemed, were not born knowing particular constellations; they learned which point the night sky turned around.",
    "Stars are only part of the story. Birds that migrate by day can use the position of the sun, adjusting for its movement with an internal clock. Many species also appear to sense Earth’s magnetic field. Researchers are still investigating how this magnetic sense works; one leading hypothesis involves light-sensitive proteins in the eye, while another focuses on tiny iron-containing structures.",
    "Having several compasses may protect birds from error. Clouds can hide the stars, and the sun is absent at night, but the magnetic field is always present. Experiments suggest that birds compare their compasses and, when the cues disagree, recalibrate one against another—much as a careful hiker might check a map against a compass before continuing.",
    "Much remains unknown. Even so, each new finding makes the journey seem less like a mystery and more like a remarkable feat of measurement, carried out by animals that weigh less than a few coins.",
  ],
};

export const T2_READING: TrackQuestion[] = [
  {
    id: "act2-re-1",
    skill: "Central idea",
    passage: TIME,
    prompt: "The passage mainly focuses on:",
    choices: [
      "how railroads created the need for, and then the system of, standard time.",
      "the technology used to make accurate pocket watches.",
      "the reasons Congress opposed standard time zones.",
      "the effect of the sun’s position on farming.",
    ],
    answer: 0,
    explanation:
      "The passage traces how train schedules made local time impractical and how the railroads introduced time zones.",
  },
  {
    id: "act2-re-2",
    skill: "Detail",
    passage: TIME,
    prompt: "According to the passage, before standard time most towns set their clocks so that:",
    choices: [
      "noon matched the time in the nearest large city.",
      "noon came when the sun was highest in the sky.",
      "every town in a state shared the same time.",
      "trains always arrived on the hour.",
    ],
    answer: 1,
    explanation:
      "“Most towns kept their own local time, set so that the sun stood highest in the sky at noon.”",
  },
  {
    id: "act2-re-3",
    skill: "Function",
    passage: TIME,
    prompt: "The detail that a single station might post several clocks mainly serves to:",
    choices: [
      "show that railroads valued accuracy.",
      "explain why towns refused to adopt standard time.",
      "illustrate how confusing timekeeping had become.",
      "suggest that clocks were inexpensive.",
    ],
    answer: 2,
    explanation:
      "The passage says railroad times “only added to the confusion”; several clocks at one station illustrate that.",
  },
  {
    id: "act2-re-4",
    skill: "Detail",
    passage: TIME,
    prompt: "According to the passage, standard time became federal law in:",
    choices: ["1880.", "1883.", "1900.", "1918."],
    answer: 3,
    explanation:
      "“The system did not become federal law until Congress passed the Standard Time Act in 1918.”",
  },
  {
    id: "act2-re-5",
    skill: "Inference",
    passage: TIME,
    prompt: "It can reasonably be inferred that “the day of two noons” occurred because:",
    choices: [
      "clocks in many places were set back to match the new standard time.",
      "the sun rose twice on November 18, 1883.",
      "trains ran on two different schedules that day.",
      "newspapers printed the wrong time.",
    ],
    answer: 0,
    explanation:
      "Noon arrived “once by the old local time and again by the new standard time,” which happens where clocks were turned back to the zone time.",
  },
  {
    id: "act2-re-6",
    skill: "Words in context",
    passage: TIME,
    prompt: "As it is used in the fourth paragraph, the word objected most nearly means:",
    choices: ["aimed.", "protested.", "removed.", "pictured."],
    answer: 1,
    explanation: "Critics “objected that a private industry had no right”: they protested.",
  },
  {
    id: "act2-re-7",
    skill: "Purpose",
    passage: TIME,
    prompt: "The last paragraph mainly serves to:",
    choices: [
      "introduce a new problem with time zones.",
      "summarize the arguments of the critics.",
      "draw a broader lesson from the history of standard time.",
      "predict how timekeeping will change in the future.",
    ],
    answer: 2,
    explanation:
      "It steps back to note that systems we take for granted were once new and disputed.",
  },
  {
    id: "act2-re-8",
    skill: "Central idea",
    passage: BIRDS,
    prompt: "The main idea of the passage is that migrating birds:",
    choices: [
      "follow older birds along the same route each year.",
      "navigate using only the stars.",
      "appear to use several different cues to find their way.",
      "are born knowing the shapes of particular constellations.",
    ],
    answer: 2,
    explanation:
      "The first paragraph states that birds “rely on not one compass but several,” and the passage describes stars, sun and magnetism.",
  },
  {
    id: "act2-re-9",
    skill: "Detail",
    passage: BIRDS,
    prompt:
      "In Emlen’s experiment, when the planetarium sky rotated around a different star, the buntings:",
    choices: [
      "oriented as if that star marked north.",
      "refused to orient in any direction.",
      "oriented toward the real North Star.",
      "flew in circles.",
    ],
    answer: 0,
    explanation: "“The birds oriented as if that star marked north.”",
  },
  {
    id: "act2-re-10",
    skill: "Inference",
    passage: BIRDS,
    prompt: "The results of Emlen’s experiment most strongly suggest that young buntings:",
    choices: [
      "learn their sense of direction from the rotation of the night sky.",
      "cannot see stars until they are adults.",
      "rely mainly on the magnetic field at night.",
      "navigate only during the day.",
    ],
    answer: 0,
    explanation:
      "The birds “learned which point the night sky turned around,” rather than being born knowing constellations.",
  },
  {
    id: "act2-re-11",
    skill: "Claims and evidence",
    passage: BIRDS,
    prompt: "The author presents the way birds sense Earth’s magnetic field as:",
    choices: [
      "fully explained by light-sensitive proteins.",
      "disproven by recent experiments.",
      "unimportant compared with the sun compass.",
      "still under investigation, with more than one hypothesis.",
    ],
    answer: 3,
    explanation:
      "“Researchers are still investigating how this magnetic sense works,” followed by two hypotheses.",
  },
  {
    id: "act2-re-12",
    skill: "Function",
    passage: BIRDS,
    prompt: "The comparison to a hiker in the fourth paragraph mainly helps to explain:",
    choices: [
      "why birds migrate at night.",
      "why clouds hide the stars.",
      "how hikers learned from birds.",
      "how birds check one cue against another.",
    ],
    answer: 3,
    explanation:
      "Like a hiker checking a map against a compass, birds compare their cues and recalibrate.",
  },
  {
    id: "act2-re-13",
    skill: "Words in context",
    passage: BIRDS,
    prompt: "As it is used in the last paragraph, the word feat most nearly means:",
    choices: ["achievement.", "celebration.", "mistake.", "distance."],
    answer: 0,
    explanation: "A “remarkable feat of measurement” is a remarkable achievement.",
  },
  {
    id: "act2-re-14",
    skill: "Author’s perspective",
    passage: BIRDS,
    prompt: "The author’s attitude toward bird navigation is best described as:",
    choices: [
      "skeptical that birds navigate at all.",
      "indifferent to the unanswered questions.",
      "admiring, while acknowledging what is still unknown.",
      "certain that the puzzle has been solved.",
    ],
    answer: 2,
    explanation:
      "The author calls migration “a remarkable feat” but also says “Much remains unknown.”",
  },
];

const ENZYME: TrackPassage = {
  id: "act2-sc-enzyme",
  title: "Passage I · Data Representation",
  intro:
    "Catalase is an enzyme that breaks down hydrogen peroxide (H₂O₂) into water and oxygen gas. Students placed potato extract, which contains catalase, in H₂O₂ solutions and measured the volume of O₂ produced in 60 seconds. Table 1 shows results at pH 7 and different temperatures. Table 2 shows results at 35°C and different pH values. (Illustrative data consistent with typical classroom results.)",
  tables: [
    {
      caption: "Table 1 · pH 7",
      headers: ["Temperature (°C)", "O₂ produced in 60 s (mL)"],
      rows: [
        ["15", "6.2"],
        ["25", "9.8"],
        ["35", "13.5"],
        ["45", "10.1"],
        ["55", "3.4"],
      ],
    },
    {
      caption: "Table 2 · 35°C",
      headers: ["pH", "O₂ produced in 60 s (mL)"],
      rows: [
        ["3", "2.1"],
        ["5", "8.7"],
        ["7", "13.5"],
        ["9", "9.0"],
        ["11", "2.8"],
      ],
    },
  ],
};

const DISSOLVE: TrackPassage = {
  id: "act2-sc-dissolve",
  title: "Passage II · Research Summaries",
  intro:
    "Students studied factors that affect how quickly sugar dissolves. In each trial, 5.0 g of sugar was added to 200 mL of water, and the time until no solid remained was recorded. Each value is the average of 3 trials.",
  paragraphs: [
    "Experiment 1: Granulated sugar was added to unstirred water at different temperatures.",
    "Experiment 2: Granulated sugar was added to water at 25°C that was stirred at different rates.",
    "Experiment 3: Different forms of sugar were added to unstirred water at 25°C.",
  ],
  tables: [
    {
      caption: "Table 1 · Experiment 1",
      headers: ["Water temperature (°C)", "Dissolving time (s)"],
      rows: [
        ["10", "410"],
        ["25", "260"],
        ["40", "170"],
        ["55", "115"],
      ],
    },
    {
      caption: "Table 2 · Experiment 2",
      headers: ["Stirring rate (rotations/min)", "Dissolving time (s)"],
      rows: [
        ["0", "260"],
        ["60", "95"],
        ["120", "55"],
      ],
    },
    {
      caption: "Table 3 · Experiment 3",
      headers: ["Form of sugar", "Dissolving time (s)"],
      rows: [
        ["Sugar cube", "720"],
        ["Granulated", "260"],
        ["Powdered", "90"],
      ],
    },
  ],
};

export const T2_SCIENCE: TrackQuestion[] = [
  {
    id: "act2-sc-1",
    skill: "Interpretation of data",
    passage: ENZYME,
    prompt: "According to Table 1, catalase produced the most O₂ at which temperature?",
    choices: ["15°C", "25°C", "35°C", "55°C"],
    answer: 2,
    explanation: "13.5 mL at 35°C is the highest value in Table 1.",
  },
  {
    id: "act2-sc-2",
    skill: "Trends",
    passage: ENZYME,
    prompt: "Based on Table 2, as pH increased from 3 to 11, the volume of O₂ produced:",
    choices: [
      "increased only.",
      "decreased only.",
      "increased and then decreased.",
      "decreased and then increased.",
    ],
    answer: 2,
    explanation: "2.1 → 8.7 → 13.5, then 9.0 → 2.8: it rose to a peak at pH 7 and then fell.",
  },
  {
    id: "act2-sc-3",
    skill: "Prediction",
    passage: ENZYME,
    prompt: "If a trial were run at pH 7 and 30°C, the volume of O₂ produced would most likely be:",
    choices: [
      "less than 6.2 mL.",
      "between 6.2 and 9.8 mL.",
      "between 9.8 and 13.5 mL.",
      "greater than 13.5 mL.",
    ],
    answer: 2,
    explanation: "30°C lies between 25°C (9.8 mL) and 35°C (13.5 mL), where the volume was rising.",
  },
  {
    id: "act2-sc-4",
    skill: "Experimental design",
    passage: ENZYME,
    prompt: "In the trials shown in Table 2, which variable was held constant?",
    choices: ["pH", "Volume of O₂", "Type of enzyme reaction", "Temperature"],
    answer: 3,
    explanation: "Table 2 was run at 35°C while the pH was changed.",
  },
  {
    id: "act2-sc-5",
    skill: "Evaluation of models",
    passage: ENZYME,
    prompt:
      "A student claims that heating an enzyme always makes it work faster. Do the data in Table 1 support this claim?",
    choices: [
      "Yes; O₂ production increased at every temperature tested.",
      "Yes; the most O₂ was produced at 55°C.",
      "No; O₂ production decreased above 35°C.",
      "No; temperature had no effect on O₂ production.",
    ],
    answer: 2,
    explanation:
      "O₂ production fell from 13.5 mL at 35°C to 3.4 mL at 55°C, so heating did not always help.",
  },
  {
    id: "act2-sc-6",
    skill: "Comparing tables",
    passage: ENZYME,
    prompt:
      "The conditions that gave the most O₂ in Table 1 are the same as those that gave the most O₂ in Table 2. Those conditions are:",
    choices: ["25°C and pH 5", "35°C and pH 7", "45°C and pH 9", "35°C and pH 9"],
    answer: 1,
    explanation: "Both tables peak at 13.5 mL, which was measured at 35°C and pH 7.",
  },
  {
    id: "act2-sc-7",
    skill: "Interpretation of data",
    passage: DISSOLVE,
    prompt: "According to Experiment 1, as the water temperature increased, the dissolving time:",
    choices: ["increased.", "decreased.", "stayed the same.", "increased, then decreased."],
    answer: 1,
    explanation: "410 → 260 → 170 → 115 s: warmer water dissolved the sugar faster.",
  },
  {
    id: "act2-sc-8",
    skill: "Cross-experiment reasoning",
    passage: DISSOLVE,
    prompt:
      "Which trial from Experiment 1 used the same conditions as the 0 rotations/min trial in Experiment 2?",
    choices: ["10°C", "25°C", "40°C", "55°C"],
    answer: 1,
    explanation:
      "Experiment 2 used granulated sugar at 25°C; with no stirring, that matches the 25°C trial in Experiment 1 (260 s in both).",
  },
  {
    id: "act2-sc-9",
    skill: "Experimental design",
    passage: DISSOLVE,
    prompt: "What was the independent variable in Experiment 3?",
    choices: ["Water temperature", "Stirring rate", "Form of sugar", "Mass of sugar"],
    answer: 2,
    explanation:
      "Experiment 3 changed the form of sugar (cube, granulated, powdered); everything else stayed the same.",
  },
  {
    id: "act2-sc-10",
    skill: "Explanation",
    passage: DISSOLVE,
    prompt: "Which explanation best accounts for the results of Experiment 3?",
    choices: [
      "Smaller pieces expose more surface area to the water, so they dissolve faster.",
      "Sugar cubes contain more sugar than powdered sugar.",
      "Powdered sugar warms the water.",
      "Granulated sugar is a different chemical from powdered sugar.",
    ],
    answer: 0,
    explanation:
      "All three samples had 5.0 g of the same sugar; only particle size differed. Smaller particles have more surface area.",
  },
  {
    id: "act2-sc-11",
    skill: "Prediction",
    passage: DISSOLVE,
    prompt:
      "If Experiment 2 were repeated with a stirring rate of 90 rotations/min, the dissolving time would most likely be:",
    choices: [
      "less than 55 s.",
      "between 55 s and 95 s.",
      "between 95 s and 260 s.",
      "greater than 260 s.",
    ],
    answer: 1,
    explanation: "90 rotations/min falls between 60 (95 s) and 120 (55 s).",
  },
  {
    id: "act2-sc-12",
    skill: "Design",
    passage: DISSOLVE,
    prompt: "Why did the students average 3 trials for each condition?",
    choices: [
      "To reduce the effect of random measurement error",
      "To make the sugar dissolve faster",
      "To change the independent variable",
      "To keep the water at a constant temperature",
    ],
    answer: 0,
    explanation:
      "Repeating trials and averaging reduces the effect of random variation in any single measurement.",
  },
];
