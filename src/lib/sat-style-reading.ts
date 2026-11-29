import type { Difficulty, ExamQuestion } from "./exam-bank";
import type { RwType } from "./realism-audit";

/**
 * Original Reading and Writing items written to the public Digital SAT design: one short passage
 * (25–150 words), one question, four choices. They fill the question types the older banks lack:
 * Boundaries, Form/Structure/Sense, Transitions, Cross-Text Connections, quantitative Command of
 * Evidence (with a table or bar graph) and standard-level Words in Context.
 * `{N}` is replaced with a rotating name so repeated templates read as different passages.
 */
type Item = {
  t: RwType;
  d: Difficulty;
  p: string;
  q?: string;
  c: [string, string, string, string];
  e: string;
};

const NAMES = [
  "Amara Okafor",
  "Daniel Reyes",
  "Priya Natarajan",
  "Lukas Becker",
  "Sofia Marín",
  "Hiroshi Tanaka",
  "Grace Mensah",
  "Elena Petrova",
  "Omar Haddad",
  "Claire Dubois",
  "Mateo Silva",
  "Nadia Rahman",
];
const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const TRANSITION = "Which choice completes the text with the most logical transition?";
const WORD = "Which choice completes the text with the most logical and precise word or phrase?";

const ITEMS: Item[] = [
  // ---------- Boundaries ----------
  {
    t: "boundaries",
    d: "standard",
    p: "Marine biologist {N} spent three summers tagging leatherback turtles off the coast of Trinidad. The tags revealed something unexpected: many of the turtles traveled more than 10,000 kilometers before returning to the same nesting ___ some arrived within a few meters of where they had hatched.",
    c: ["beaches; in fact,", "beaches, in fact,", "beaches in fact", "beaches, in fact;"],
    e: "A semicolon joins the two independent clauses, and the comma sets off the transition “in fact.”",
  },
  {
    t: "boundaries",
    d: "standard",
    p: "The Voyager 1 probe, launched in 1977, is now more than 24 billion kilometers from Earth. Because its radio signal is extremely faint by the time it ___ engineers rely on antennas as wide as a soccer field to detect it.",
    c: ["arrives,", "arrives;", "arrives", "arrives:"],
    e: "A comma separates the introductory dependent clause (“Because … arrives”) from the main clause.",
  },
  {
    t: "boundaries",
    d: "advanced",
    p: "Architect {N}'s proposal for the riverfront park includes three features that residents requested at public meetings: a shaded walking path along the water; a small amphitheater for summer ___ and a community garden with raised beds for older gardeners.",
    c: ["concerts;", "concerts,", "concerts:", "concerts"],
    e: "Items in this list are already separated by semicolons, so the last boundary also needs a semicolon.",
  },
  {
    t: "boundaries",
    d: "standard",
    p: "After years of testing, the engineering team settled on a single material for the bridge's new ___ weathering steel, an alloy that forms a protective layer of rust and never needs to be painted.",
    c: ["deck:", "deck;", "deck, and", "deck"],
    e: "A colon introduces the explanation that names the material; what follows is not an independent clause, so a semicolon is wrong.",
  },
  {
    t: "boundaries",
    d: "advanced",
    p: "The novelist {N}—whose first manuscript was rejected by eleven publishers before it finally found a ___ later won two national awards for fiction and taught writing for three decades.",
    c: ["home—", "home,", "home;", "home"],
    e: "The interrupting phrase opens with a dash, so it must close with a dash.",
  },
  {
    t: "boundaries",
    d: "standard",
    p: "In 1928, Alexander Fleming noticed that mold growing on one of his culture plates had killed the surrounding bacteria. The mold, a species of Penicillium ___ produced a substance that would eventually become the first widely used antibiotic.",
    c: ["notatum,", "notatum", "notatum;", "notatum—"],
    e: "The appositive “a species of Penicillium notatum” opens with a comma, so it must close with a comma.",
  },
  {
    t: "boundaries",
    d: "standard",
    p: "Honeybees communicate the location of food through a movement known as the waggle dance. The angle of the dance relative to vertical indicates the direction of the food ___ the length of the waggle indicates its distance from the hive.",
    c: ["source, and", "source,", "source", "source; and"],
    e: "Two independent clauses joined by “and” need a comma before the conjunction; a comma alone creates a comma splice.",
  },
  {
    t: "boundaries",
    d: "foundation",
    p: "Many desert plants store water in thick, waxy leaves that slow evaporation. The jade plant, for ___ can survive several months without rain by drawing on the moisture held in its leaves.",
    c: ["example,", "example", "example;", "example:"],
    e: "“For example” interrupts the sentence, so it is set off by a pair of commas.",
  },
  {
    t: "boundaries",
    d: "advanced",
    p: "Historian {N} argues that the printing press did not immediately transform European reading habits. For several decades after Gutenberg's invention, most printed books were expensive Latin texts that only scholars could ___ ordinary readers continued to rely on spoken sermons and ballads for news.",
    c: ["afford, so", "afford,", "afford", "afford so,"],
    e: "The coordinating conjunction “so” joins the two independent clauses and is preceded by a comma.",
  },
  {
    t: "boundaries",
    d: "standard",
    p: "The Great Barrier Reef is not a single continuous structure. Stretching more than 2,300 kilometers along the coast of Australia, it is made up of nearly 3,000 individual ___ separated by channels that ships can navigate with care.",
    c: ["reefs,", "reefs;", "reefs.", "reefs:"],
    e: "A comma introduces the participial phrase “separated by channels…,” which describes the reefs.",
  },
  {
    t: "boundaries",
    d: "foundation",
    p: "When the city of Curitiba, Brazil, introduced express bus lanes in the ___ planners also designed raised boarding tubes so that passengers could pay their fares before the bus arrived.",
    c: ["1970s,", "1970s;", "1970s.", "1970s:"],
    e: "A comma follows the introductory dependent clause that begins with “When.”",
  },
  {
    t: "boundaries",
    d: "advanced",
    p: "Chemist {N} has spent a decade studying a problem that frustrates bakers everywhere: why some loaves collapse as they cool. Her conclusion is surprisingly ___ the network of gluten proteins weakens if the dough is allowed to rise for too long before baking.",
    c: ["simple:", "simple;", "simple,", "simple"],
    e: "A colon introduces the explanation of what her conclusion is.",
  },
  {
    t: "boundaries",
    d: "standard",
    p: "The collection of letters that {N} donated to the state archive in ___ includes correspondence from three generations of a farming family and offers a detailed record of rural life in the early twentieth century.",
    c: ["2019", "2019,", "2019;", "2019—"],
    e: "No punctuation belongs between the long subject (“The collection … in 2019”) and its verb “includes.”",
  },
  {
    t: "boundaries",
    d: "advanced",
    p: "The library's summer reading club attracted more than sixty students this year. However, only the students ___ all four assigned novels were invited to the final discussion with the visiting author, which took place in the school auditorium.",
    c: ["who had finished", "who had finished,", "who, had finished", "who had, finished"],
    e: "The clause is essential (it identifies which students were invited), so it is not set off by punctuation.",
  },
  // ---------- Form, Structure, and Sense ----------
  {
    t: "form",
    d: "standard",
    p: "Each of the paintings in the museum's new gallery of early American portraits ___ been cleaned by conservators, who removed more than a century of grime and yellowed varnish from the canvases.",
    c: ["has", "have", "are", "were"],
    e: "The singular subject “Each” requires the singular verb “has.”",
  },
  {
    t: "form",
    d: "standard",
    p: "When the city council finally approved the new recycling program last spring, ___ announced that weekly collection would begin in March and expand to every neighborhood by the following year.",
    c: ["it", "they", "we", "one"],
    e: "“Council” is a singular noun, so the singular pronoun “it” refers to it.",
  },
  {
    t: "form",
    d: "foundation",
    p: "The {S} family donated the land to the county in 1952, and the nature preserve still bears the ___ name. Visitors can walk four miles of trails through restored prairie and oak savanna.",
    c: ["family's", "families", "families'", "familys'"],
    e: "The name belongs to one family, so the singular possessive “family's” is correct.",
  },
  {
    t: "form",
    d: "advanced",
    p: "By the time the first rover landed on Mars in 1997, scientists ___ the planet from orbit for more than two decades, mapping its canyons, volcanoes, and dried riverbeds in growing detail.",
    c: ["had been studying", "have studied", "study", "will have studied"],
    e: "The past perfect progressive shows an action continuing up to another past event (the 1997 landing).",
  },
  {
    t: "form",
    d: "advanced",
    p: "The town of Chartres, about ninety kilometers southwest of Paris, is best known for a single building. Built in the twelfth century and restored after a fire in 1836, ___",
    c: [
      "the cathedral still draws visitors from around the world to its stained-glass windows.",
      "visitors from around the world are still drawn to the cathedral's stained-glass windows.",
      "the stained-glass windows still draw visitors to the town's cathedral from abroad.",
      "thousands of tourists each year still visit the cathedral to see its windows.",
    ],
    e: "The introductory phrase describes the cathedral, so “the cathedral” must come right after it.",
  },
  {
    t: "form",
    d: "advanced",
    p: "Neither the original blueprints nor the engineer's later notebooks ___ how the tunnel's builders planned to drain water from its lowest section, a question that still puzzles historians of the project today.",
    c: ["explain", "explains", "has explained", "is explaining"],
    e: "With “neither … nor,” the verb agrees with the nearer subject, the plural “notebooks.”",
  },
  {
    t: "form",
    d: "standard",
    p: "The award was shared by two scientists from different countries, and the selection committee praised ___ for developing a test that can detect contamination in drinking water within minutes rather than days.",
    c: ["them", "they", "their", "themselves"],
    e: "The object of the verb “praised” requires the object pronoun “them.”",
  },
  {
    t: "form",
    d: "standard",
    p: "The training program teaches new volunteers how to identify invasive plants, ___ them safely without spreading their seeds, and report the locations of new growth to the parks department.",
    c: ["remove", "removing", "to have removed", "removed"],
    e: "The items in the series must be parallel: identify, remove, and report.",
  },
  {
    t: "form",
    d: "foundation",
    p: "The octopus can change the color and texture of ___ skin in less than a second, a skill that helps the animal hide from predators and surprise its prey on the rocky ocean floor.",
    c: ["its", "it's", "their", "its'"],
    e: "“Its” is the possessive pronoun; “it's” means “it is.”",
  },
  {
    t: "form",
    d: "advanced",
    p: "Hummingbirds have the highest metabolic rate of any warm-blooded animal. During flight, a hummingbird's heart can beat more than 1,200 times per minute, a rate far faster than ___",
    c: ["that of a human heart.", "a human.", "humans.", "those of human hearts."],
    e: "The comparison must be between rates: a hummingbird's heart rate and that of a human heart.",
  },
  {
    t: "form",
    d: "standard",
    p: "In 1859, the oil well that Edwin Drake drilled near Titusville, Pennsylvania, ___ about twenty-five barrels a day, launching an industry that would reshape the world economy within fifty years.",
    c: ["produced", "produces", "has produced", "will produce"],
    e: "The simple past “produced” matches the past-tense timeline of 1859.",
  },
  {
    t: "form",
    d: "advanced",
    p: "Among the most surprising discoveries in the abandoned silver mine ___ a colony of bats that had adapted to temperatures far colder than biologists expected the animals to tolerate through the winter.",
    c: ["was", "were", "have been", "are"],
    e: "The subject “a colony” follows the verb, and it is singular, so the verb is “was.”",
  },
  {
    t: "form",
    d: "advanced",
    p: "Over the past decade, the city has replaced most of its old streetlights with LED fixtures. According to a recent report, the new ___ lower energy use has saved taxpayers more than two million dollars.",
    c: ["lights'", "light's", "lights", "lights's"],
    e: "The energy use belongs to many lights, so the plural possessive “lights'” is correct.",
  },
  // ---------- Transitions ----------
  {
    t: "transition",
    d: "foundation",
    p: "For decades, astronomers assumed that planets could form only around single stars like the Sun. ___ observations from the Kepler space telescope later revealed dozens of planets orbiting pairs of stars.",
    c: ["However,", "Therefore,", "Similarly,", "For example,"],
    e: "The discovery contradicts the earlier assumption, so a contrasting transition is needed.",
  },
  {
    t: "transition",
    d: "standard",
    p: "Many cities are experimenting with ways to cool neighborhoods during heat waves. ___ Los Angeles has coated several streets with a light gray sealant that reflects sunlight and lowers the temperature of the pavement by several degrees.",
    c: ["For instance,", "Nevertheless,", "In contrast,", "Finally,"],
    e: "Los Angeles is an example of a city experimenting with cooling methods.",
  },
  {
    t: "transition",
    d: "standard",
    p: "The bristlecone pines of California's White Mountains grow in dry, rocky soil where few other plants can survive. ___ the trees grow extremely slowly, some adding less than a millimeter of width in a single year.",
    c: ["As a result,", "Instead,", "Even so,", "For example,"],
    e: "The slow growth is a consequence of the harsh conditions described in the first sentence.",
  },
  {
    t: "transition",
    d: "foundation",
    p: "Volunteers at the Marsh Creek restoration project planted more than 4,000 native shrubs last spring. ___ they removed nearly two tons of invasive ivy that had smothered the creek's banks for years.",
    c: ["Additionally,", "Consequently,", "Nonetheless,", "In other words,"],
    e: "The second sentence adds another accomplishment of the volunteers.",
  },
  {
    t: "transition",
    d: "advanced",
    p: "The first electric streetcars were noisy, unreliable, and expensive to build. ___ cities across the United States rushed to install them in the 1890s, eager to replace slow and costly horse-drawn cars.",
    c: ["Even so,", "Thus,", "Likewise,", "In particular,"],
    e: "Cities adopted streetcars despite their drawbacks, so a concessive transition fits.",
  },
  {
    t: "transition",
    d: "advanced",
    p: "The poet Gwendolyn Brooks rarely wrote about famous people or grand historical events. ___ she found her subjects in the ordinary residents of her Chicago neighborhood: shopkeepers, children, and young couples.",
    c: ["Instead,", "Moreover,", "Similarly,", "For this reason,"],
    e: "The second sentence describes what she wrote about in place of famous people.",
  },
  {
    t: "transition",
    d: "foundation",
    p: "To build the scale model, the students first measured every wall of the old train station and recorded the dimensions in a spreadsheet. ___ they cut each wall from foam board at one-fiftieth of its actual size.",
    c: ["Next,", "In contrast,", "For example,", "Regardless,"],
    e: "The sentence describes the following step in the process.",
  },
  {
    t: "transition",
    d: "standard",
    p: "Researcher {N} found that students who took short breaks during study sessions remembered more material a week later. ___ students who took a ten-minute walk between sessions recalled about 20 percent more than those who studied without stopping.",
    c: ["Specifically,", "However,", "Otherwise,", "Meanwhile,"],
    e: "The second sentence gives a specific detail about the general finding.",
  },
  {
    t: "transition",
    d: "standard",
    p: "Most bird species build a new nest each breeding season, often in a different location. Bald eagles, ___ return to the same nest year after year, adding fresh sticks each time until some nests weigh more than a ton.",
    c: ["by contrast,", "for example,", "as a result,", "in addition,"],
    e: "Bald eagles behave differently from most species, so a contrasting transition is needed.",
  },
  {
    t: "transition",
    d: "advanced",
    p: "Sales of vinyl records in the United States rose every year from 2006 to 2022. Younger listeners, many of whom had grown up streaming music, accounted for a large share of buyers. ___ a format that many experts had declared obsolete found a new generation of fans.",
    c: ["In short,", "Still,", "For example,", "Previously,"],
    e: "The final sentence summarizes the point of the passage.",
  },
  {
    t: "transition",
    d: "standard",
    p: "Ancient Egyptian builders aligned the Great Pyramid almost perfectly with the four cardinal directions. ___ the builders of Teotihuacan, in what is now Mexico, oriented the city's main avenue according to careful astronomical observations.",
    c: ["Similarly,", "Consequently,", "Nevertheless,", "In other words,"],
    e: "Both cultures used astronomical alignment, so a transition of similarity fits.",
  },
  {
    t: "transition",
    d: "advanced",
    p: "The new drought-tolerant wheat variety produced slightly smaller harvests than traditional varieties in rainy years. ___ farmers in dry regions adopted it quickly, since it yielded far more than older varieties when rainfall was scarce.",
    c: ["Nevertheless,", "Therefore,", "For example,", "Similarly,"],
    e: "Farmers adopted the variety despite its smaller harvests in rainy years.",
  },
  {
    t: "transition",
    d: "advanced",
    p: "Linguist {N} recorded conversations in more than forty households to study how children learn the rules of politeness. She expected parents to teach these rules mostly through direct instruction. ___ she found that children learned them chiefly by watching how adults spoke to one another.",
    c: ["Instead,", "Likewise,", "In addition,", "Accordingly,"],
    e: "The finding replaces the expectation, so “Instead” fits.",
  },
  {
    t: "transition",
    d: "standard",
    p: "Settlers who arrived in the valley in the 1850s cleared much of its forest for farmland, and by 1900 only small patches of the original woods remained. ___ the valley's forests have regrown so extensively that they cover more land than they did before the settlers arrived.",
    c: ["Today,", "Previously,", "As a result,", "For instance,"],
    e: "The final sentence moves from 1900 to the present.",
  },
  // ---------- Words in Context (standard level) ----------
  {
    t: "words",
    d: "foundation",
    p: "The museum's new exhibit on ancient textiles is remarkably ___: visitors can touch samples of wool, flax, and silk, try a small loom, and even dye a scrap of fabric with plant-based colors.",
    c: ["interactive", "temporary", "expensive", "traditional"],
    e: "The activities described show that visitors take part directly, so “interactive” fits.",
  },
  {
    t: "words",
    d: "standard",
    p: "Although the city's first subway line was expected to carry about 20,000 riders a day, actual ridership quickly ___ that estimate; within a month, more than 50,000 people were using the line every weekday.",
    c: ["surpassed", "confirmed", "lowered", "predicted"],
    e: "50,000 riders is far more than 20,000, so ridership “surpassed” the estimate.",
  },
  {
    t: "words",
    d: "standard",
    p: "Biologist {N} was careful not to ___ her findings. She noted that the drug slowed tumor growth in mice but stressed that more studies would be needed before anyone could say whether it would help human patients.",
    c: ["overstate", "publish", "question", "abandon"],
    e: "Her caution about what the results show means she avoided exaggerating, or overstating, them.",
  },
  {
    t: "words",
    d: "standard",
    p: "The committee's report was notably ___. In just two pages, it summarized three years of research and listed the five changes it considered most urgent, leaving out the background detail found in earlier reports.",
    c: ["concise", "detailed", "uncertain", "informal"],
    e: "Summarizing a lot in two pages shows the report was brief and clear: concise.",
  },
  {
    t: "words",
    d: "foundation",
    p: "Before the storm arrived, emergency officials urged residents of the coastal neighborhoods to ___ to higher ground, and buses were provided for families who did not have cars.",
    c: ["evacuate", "remain", "decorate", "compete"],
    e: "Moving to higher ground before a storm is to evacuate.",
  },
  {
    t: "words",
    d: "standard",
    p: "Early critics dismissed the composer's music as noisy and chaotic. Over time, however, audiences came to ___ the complex rhythms that had once confused them, and her symphonies are now performed around the world.",
    c: ["appreciate", "ignore", "imitate", "measure"],
    e: "The shift from dismissal to worldwide performance shows audiences came to value, or appreciate, the music.",
  },
  {
    t: "words",
    d: "standard",
    p: "The bridge's design had to ___ the strong winds that sweep through the canyon, so engineers tested dozens of scale models in a wind tunnel before choosing the final shape of the deck.",
    c: ["withstand", "produce", "predict", "describe"],
    e: "The design had to resist, or withstand, the winds.",
  },
  {
    t: "words",
    d: "advanced",
    p: "Historian {N} argues that the treaty's success was less a result of careful planning than of ___ timing: it was signed just weeks before a severe drought would have made both sides unwilling to compromise.",
    c: ["fortunate", "deliberate", "punctual", "prolonged"],
    e: "Success due to timing rather than planning suggests luck, so “fortunate” fits.",
  },
];

/** Two short texts on one question; the answer describes how Text 2's author would respond. */
const CROSS_TEXT: Item[] = [
  {
    t: "cross-text",
    d: "advanced",
    p: "Text 1\nMany urban planners argue that building more highway lanes is the most direct way to reduce traffic. Wider roads, they reason, let more cars move at once, shortening commutes for everyone.\n\nText 2\nTransportation researcher {N} studied highway expansions in dozens of cities. Within a few years of each expansion, traffic returned to its earlier levels, because the faster roads encouraged people to drive more often and to live farther from work.",
    q: "Based on the texts, how would {N} (Text 2) most likely respond to the planners' reasoning in Text 1?",
    c: [
      "By arguing that wider roads tend to increase driving enough to cancel out their benefit",
      "By agreeing that wider roads shorten commutes but noting that they are costly to build",
      "By suggesting that planners should widen roads only in cities with small populations",
      "By claiming that traffic levels are unaffected by any change to road capacity",
    ],
    e: "Text 2 reports that traffic returned to earlier levels because wider roads led people to drive more.",
  },
  {
    t: "cross-text",
    d: "advanced",
    p: "Text 1\nFor much of the twentieth century, scientists believed that adult human brains could not produce new neurons. Once development ended, the thinking went, the brain could only lose cells, never gain them.\n\nText 2\nIn the late 1990s, researchers using new labeling techniques found newly formed neurons in the hippocampus of adult humans, a region involved in memory. Later studies suggested that this process continues, though slowly, well into old age.",
    q: "Based on the texts, how would the researchers in Text 2 most likely view the belief described in Text 1?",
    c: [
      "As an assumption that their findings show to be incorrect",
      "As a claim that their findings confirm for the hippocampus only",
      "As a theory that could not be tested with any available method",
      "As a view that applies to older adults but not to younger ones",
    ],
    e: "Text 2 reports new neurons in adult brains, which contradicts the belief in Text 1.",
  },
  {
    t: "cross-text",
    d: "advanced",
    p: "Text 1\nSome historians credit the rapid spread of literacy in nineteenth-century Europe mainly to new public school laws. Once governments required children to attend school, they argue, reading rates climbed quickly.\n\nText 2\nHistorian {N} points out that in several regions, literacy was already rising for decades before school attendance became mandatory. Cheap newspapers and lending libraries, {N} argues, had given ordinary families both the means and the reason to learn to read.",
    q: "Based on the texts, how would {N} (Text 2) most likely respond to the historians in Text 1?",
    c: [
      "By noting that literacy began increasing before the laws they credit took effect",
      "By agreeing that school laws were the main cause of rising literacy everywhere",
      "By arguing that newspapers were less important than libraries in spreading literacy",
      "By claiming that literacy rates actually fell after school attendance became required",
    ],
    e: "Text 2 says literacy was rising before attendance laws, challenging Text 1's explanation.",
  },
  {
    t: "cross-text",
    d: "standard",
    p: 'Text 1\nLarge solar farms require huge areas of open land, which critics say could otherwise be used for growing food. In some regions, the competition between energy and agriculture has become a political issue.\n\nText 2\nAgronomist {N} has tested "agrivoltaics," in which crops grow beneath raised solar panels. In dry climates, the shade reduced water loss, and some crops, such as lettuce and peppers, produced larger harvests than in uncovered fields.',
    q: "Based on the texts, how would {N} (Text 2) most likely respond to the critics in Text 1?",
    c: [
      "By suggesting that solar energy and farming can sometimes share the same land",
      "By agreeing that solar farms should be built only on land unsuitable for crops",
      "By arguing that food production is less important than energy production",
      "By claiming that solar panels harm crops by blocking too much sunlight",
    ],
    e: "Text 2 shows crops growing well beneath solar panels, so land can serve both uses.",
  },
  {
    t: "cross-text",
    d: "advanced",
    p: "Text 1\nArt critics have long praised the painter Johannes Vermeer for an almost photographic precision. Some have suggested that he traced images projected by a camera obscura, a darkened box that focuses light through a lens.\n\nText 2\nConservator {N} examined Vermeer's canvases with infrared imaging. Beneath the paint were loose, freehand sketch lines that were adjusted several times, rather than the steady outlines that tracing would produce.",
    q: "Based on the texts, how would {N} (Text 2) most likely respond to the suggestion in Text 1?",
    c: [
      "By pointing to evidence in the paintings that is inconsistent with tracing",
      "By agreeing that the paintings show the precise outlines of traced images",
      "By arguing that the camera obscura was not invented until after Vermeer's death",
      "By claiming that photographic precision is not a valuable quality in painting",
    ],
    e: "Freehand, revised sketch lines are not what tracing would produce.",
  },
  {
    t: "cross-text",
    d: "standard",
    p: "Text 1\nMany nutrition guides recommend eating breakfast every day, citing studies in which people who ate breakfast weighed less on average than people who skipped it.\n\nText 2\nResearcher {N} notes that most of those studies only observed people's existing habits. When volunteers were randomly assigned to eat or skip breakfast for several months, the two groups showed no meaningful difference in weight.",
    q: "Based on the texts, how would {N} (Text 2) most likely respond to the studies cited in Text 1?",
    c: [
      "By questioning whether those studies show that breakfast itself affects weight",
      "By agreeing that skipping breakfast causes people to gain weight over time",
      "By arguing that breakfast should be avoided by people trying to lose weight",
      "By suggesting that the studies in Text 1 included too few volunteers to analyze",
    ],
    e: "Text 2 suggests observational studies don't show cause; randomized trials found no difference.",
  },
];

const CANONICAL: Record<RwType, string> = {
  words: "Words in Context",
  structure: "Text Structure and Purpose",
  "cross-text": "Cross-Text Connections",
  central: "Central Ideas and Details",
  "evidence-text": "Command of Evidence",
  "evidence-data": "Command of Evidence",
  inference: "Inferences",
  boundaries: "Boundaries",
  form: "Form, Structure, and Sense",
  transition: "Transitions",
  synthesis: "Rhetorical Synthesis",
};
export const canonicalRwSkill = (type: RwType) => CANONICAL[type];

const hash = (n: number) => {
  let x = n | 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return (x ^ (x >>> 16)) >>> 0;
};

/** Places the correct choice at a seeded position and keeps the distractors in a seeded order. */
function arrange(correct: string, wrong: string[], seed: number) {
  const position = hash(seed) % 4;
  const others = [...wrong].sort(
    (a, b) => (hash(seed + a.length * 31) % 7) - (hash(seed + b.length * 31) % 7),
  );
  const choices = [...others];
  choices.splice(position, 0, correct);
  return { choices, answer: String(position) };
}

/** Full name on first mention, surname afterwards (and in prompts), as SAT passages do. */
function namer(variant: number) {
  const name = NAMES[variant % NAMES.length]!;
  const surname = name.split(" ").at(-1)!;
  return {
    passage: (s: string) => {
      let first = true;
      return s
        .replaceAll("{S}", surname)
        .replace(/{N}/g, () => (first ? ((first = false), name) : surname));
    },
    short: (s: string) => s.replaceAll("{N}", surname).replaceAll("{S}", surname),
  };
}

function build(item: Item, variant: number, id: string): ExamQuestion {
  const names = namer(variant);
  const fill = names.short;
  const [correct, ...wrong] = item.c.map(fill) as [string, ...string[]];
  const { choices, answer } = arrange(correct, wrong, variant * 7919 + id.length);
  const prompt = item.q
    ? fill(item.q)
    : item.t === "transition"
      ? TRANSITION
      : item.t === "words"
        ? WORD
        : CONVENTIONS;
  return {
    id,
    section: "rw",
    skill: CANONICAL[item.t],
    passage: names.passage(item.p),
    prompt,
    choices,
    answer,
    explanation: fill(item.e),
    difficulty: item.d,
    input: "choice",
  };
}

// ---------- Quantitative Command of Evidence: a claim plus a bar graph or table ----------
type Dataset = {
  topic: string;
  intro: string;
  unit: string;
  title: string;
  labels: [string, string, string, string];
  claim: (high: string, low: string) => string;
  base: [number, number];
};
const DATASETS: Dataset[] = [
  {
    topic: "bird species",
    intro: "Ecologist {N} counted bird species in four kinds of urban green space over one spring.",
    unit: "species",
    title: "Bird species observed",
    labels: ["Native gardens", "City parks", "Street trees", "Mowed lawns"],
    claim: (h, l) =>
      `{N} concluded that ${h.toLowerCase()} supported more bird species than ${l.toLowerCase()} did.`,
    base: [18, 4],
  },
  {
    topic: "library visits",
    intro:
      "A city library tracked average weekday visits to four of its branches after extending evening hours.",
    unit: "visits per day",
    title: "Average weekday visits",
    labels: ["Central branch", "Eastside branch", "Harbor branch", "Hillcrest branch"],
    claim: (h, l) =>
      `A library report noted that the ${h} drew far more weekday visitors than the ${l}.`,
    base: [640, 150],
  },
  {
    topic: "seed germination",
    intro:
      "Botanist {N} tested how storage temperature affects whether wildflower seeds sprout, storing equal batches at four temperatures.",
    unit: "percent germinated",
    title: "Seeds that germinated (%)",
    labels: ["Stored at 4°C", "Stored at 10°C", "Stored at 20°C", "Stored at 30°C"],
    claim: (h, l) =>
      `{N} reported that seeds ${h.replace("Stored", "stored")} germinated at a much higher rate than seeds ${l.replace("Stored", "stored")}.`,
    base: [82, 21],
  },
  {
    topic: "recycling",
    intro:
      "A county measured how much household material was recycled in four towns during the first year of a new collection program.",
    unit: "kilograms per household",
    title: "Material recycled per household (kg)",
    labels: ["Marston", "Ridgeway", "Fallow Creek", "Dunmore"],
    claim: (h, l) =>
      `County officials found that households in ${h} recycled considerably more material than households in ${l}.`,
    base: [212, 64],
  },
  {
    topic: "sleep",
    intro:
      "Psychologist {N} surveyed students about how many hours they slept before an exam and grouped their average scores.",
    unit: "average score",
    title: "Average exam score by hours of sleep",
    labels: ["8 or more hours", "7 hours", "6 hours", "5 or fewer hours"],
    claim: (h, l) =>
      `{N} argues that students who slept ${h} tended to score higher than students who slept ${l}.`,
    base: [86, 68],
  },
  {
    topic: "bike lanes",
    intro:
      "Transportation analyst {N} counted cyclists on four city streets during one weekday morning after protected bike lanes were added to some of them.",
    unit: "cyclists",
    title: "Cyclists counted, 7–9 a.m.",
    labels: ["Market Street", "River Road", "Elm Avenue", "Grant Street"],
    claim: (h, l) =>
      `{N} observed that ${h}, which has a protected bike lane, carried many more cyclists than ${l}, which does not.`,
    base: [410, 95],
  },
];

function evidenceData(index: number, variant: number, id: string): ExamQuestion {
  const data = DATASETS[index % DATASETS.length]!;
  const fill = namer(variant).passage;
  const spread = data.base[0] - data.base[1];
  const jitter = (k: number) => Math.round(((hash(variant * 97 + k) % 21) - 10) * spread * 0.006);
  // Values strictly decrease from label 0 to label 3.
  const values = [0, 1, 2, 3].map((k) =>
    Math.max(1, Math.round(data.base[0] - (spread * k) / 3) + jitter(k)),
  );
  for (let k = 1; k < 4; k++) if (values[k]! >= values[k - 1]!) values[k] = values[k - 1]! - 1;
  const [a, b, c, d] = values as [number, number, number, number];
  const [A, B, C, D] = data.labels;
  const useTable = hash(variant + index) % 2 === 0;
  const correct = `${A}: ${a} ${data.unit}; ${D}: ${d} ${data.unit}.`;
  const wrong = [
    `${B}: ${b} ${data.unit}; ${C}: ${c} ${data.unit}.`,
    `${A}: ${d} ${data.unit}; ${D}: ${a} ${data.unit}.`,
    `${A}: ${a} ${data.unit}; ${B}: ${b} ${data.unit}.`,
  ];
  const { choices, answer } = arrange(correct, wrong, variant * 131 + index);
  return {
    id,
    section: "rw",
    skill: "Command of Evidence",
    passage: fill(`${data.intro} ${data.claim(A, D)}`),
    prompt: `Which choice most effectively uses data from the ${useTable ? "table" : "graph"} to support this conclusion?`,
    choices,
    answer,
    explanation: `The conclusion compares ${A} with ${D}; only this choice gives both values accurately (${a} and ${d}).`,
    difficulty: index % 3 === 0 ? "advanced" : "standard",
    input: "choice",
    figure: useTable
      ? {
          kind: "table",
          title: data.title,
          columns: ["", data.unit[0]!.toUpperCase() + data.unit.slice(1)],
          rows: data.labels.map((label, k) => ({ label, values: [values[k]!] })),
        }
      : {
          kind: "bars",
          title: data.title,
          bars: data.labels.map((label, k) => ({ label, value: values[k]! })),
        },
  };
}

const BY_TYPE = new Map<RwType, Item[]>();
for (const item of [...ITEMS, ...CROSS_TEXT])
  BY_TYPE.set(item.t, [...(BY_TYPE.get(item.t) ?? []), item]);

/** Generated types and how many distinct templates each has. */
export const SAT_STYLE_TYPES: RwType[] = [
  "boundaries",
  "form",
  "transition",
  "words",
  "cross-text",
  "evidence-data",
];

/**
 * Returns an original SAT-style item of the requested type. `index` picks the template, `variant`
 * rotates names and numbers; the same (type, index, variant) always yields the same question.
 */
export function satStyleReading(
  type: RwType,
  index: number,
  variant: number,
  difficulty?: Difficulty,
): ExamQuestion | undefined {
  const id = `sat-style-rw-${type}-${index}-${variant}`;
  if (type === "evidence-data") return evidenceData(index, variant, id);
  const pool = BY_TYPE.get(type);
  if (!pool?.length) return undefined;
  const preferred = difficulty ? pool.filter((item) => item.d === difficulty) : pool;
  const list = preferred.length ? preferred : pool;
  const item = list[index % list.length]!;
  return build(item, variant, `${id}-${item.d}`);
}

export const satStyleTemplateCount = (type: RwType) =>
  type === "evidence-data" ? DATASETS.length : (BY_TYPE.get(type)?.length ?? 0);
