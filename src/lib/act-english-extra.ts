import type { ActWrittenSet } from "./act-forms";

// Inline edits store the intended reading first. Each essay has its own answer order.
const rules = {
  a: [
    "Agreement",
    "Find the subject of the clause. Ignore intervening modifiers and match the finite verb to that subject.",
  ],
  t: [
    "Verb tense",
    "Follow the surrounding time markers. This action belongs in the same past sequence as the other events.",
  ],
  p: [
    "Possession",
    "Check who owns the object and how many owners there are before choosing the possessive form.",
  ],
  b: [
    "Sentence boundaries",
    "The words on both sides can stand alone. Join them with a semicolon or a suitable conjunction, never just a comma.",
  ],
  l: [
    "Parallel structure",
    "The items in the series perform the same grammatical job, so give each the same grammatical form.",
  ],
  c: [
    "Concision",
    "Keep the precise meaning once. The longer alternatives restate an idea already expressed in the sentence.",
  ],
  m: [
    "Modifiers",
    "The subject immediately after the introductory modifier must be the person or thing performing its action.",
  ],
  d: [
    "Punctuation",
    "Read the core sentence aloud without the extra description. Both ends of that interruption need matching punctuation.",
  ],
  i: [
    "Introduction",
    "The clause before the colon makes a complete statement. The words after it identify or illustrate what it introduces.",
  ],
  g: [
    "Introductory phrases",
    "A comma sets off this introductory phrase. A colon or semicolon would require a complete sentence before it.",
  ],
  h: [
    "Transitions",
    "The second idea goes against what the first leads us to expect, so the connection must express contrast.",
  ],
  r: [
    "Transitions",
    "The second statement follows directly from the first. Choose the transition that signals a consequence.",
  ],
  e: [
    "Transitions",
    "The next sentence illustrates the broader statement with a particular case. It neither contradicts nor causes that statement.",
  ],
  u: [
    "Verb forms",
    "After a modal auxiliary the main verb takes its base form, without an infinitive marker or tense ending.",
  ],
} as const;
function essay(
  slug: string,
  title: string,
  pattern: string,
  text: string,
  goal: string,
  options: string[],
  why: string,
): ActWrittenSet {
  const id = "ed-" + slug;
  const questions: ActWrittenSet["questions"] = [];
  const paragraphs = text
    .trim()
    .split("\n")
    .map((line) =>
      line.replace(/\{(\w):([^}]+)\}/g, (_, code: string, raw: string) => {
        const n = questions.length + 1,
          answer = Number(pattern[n - 1]);
        const [skill, reason] = rules[code as keyof typeof rules];
        const [key, ...rest] = raw.split("|");
        rest.splice(answer, 0, key!);
        questions.push({
          id: id + "-" + n,
          skill,
          ref: n,
          prompt:
            code === "c"
              ? "Which choice is most concise and maintains the meaning of the sentence?"
              : "",
          choices: ["NO CHANGE", ...rest.slice(1)],
          answer,
          explanation: reason + " The wording that fits here is “" + key + ".”",
        });
        return "[[" + n + "|" + rest[0] + "]]";
      }),
    );
  const answer = Number(pattern[9]);
  const [key, ...choices] = options;
  choices.splice(answer, 0, key!);
  questions.push({
    id: id + "-10",
    skill: "Writer’s purpose",
    prompt: goal,
    choices,
    answer,
    explanation: why,
  });
  return { id, passage: { id, title, paragraphs }, questions };
}

export const ACT_ENGLISH_EXTRA: ActWrittenSet[] = [
  essay(
    "sound",
    "Two Pairs of Shoes",
    "2130213031",
    `
The first time I saw a movie being made, I watched a woman in a wool sweater walk across a sheet of plywood for an hour. On the wall above her a detective crossed a hotel lobby again and again. Neither of them {t:said|says|will say|saying} a word. The woman was my {p:mother’s|mothers|mothers’s|mother} younger sister Ruth, and the detective was about to sound very nervous.
Ruth makes sound effects for films. A row of shoes beneath the studio window {a:holds|hold|holding|have held} enough footwear for a small theater company. Most of the pairs are mismatched. She will {u:choose|chooses|choosing|to choose} a shoe for the sound of its heel and another for the way its toe scrapes the floor. Between takes she records a few steps on different surfaces. A shallow tray of gravel stands in for a garden path. The plywood sounds like the floor of an empty hall if she rests it across two boxes, but like a solid front porch when she lays it flat on the ground. On this particular morning she wanted a heel that clicked twice with each step.
I thought the actor must have worn loose shoes. {h:However|For instance|Consequently|Similarly}, his shoes had fit perfectly. The extra click was an invention of my aunt’s. The detective had just recognized a face in the hotel mirror and was trying hard to look as if he had seen nothing. His face was {b:calm; his|calm, his|calm his|calm; and, his} feet could give him away.
{m:Watching the scene again, I noticed|Watching the scene again, a detail struck me about|Watching the scene again, my attention settled on|Watching the scene again, there appeared} a tiny hesitation before the actor reached the desk. Ruth stopped the film, pulled off a shoe, and {l:slipped|slipping|to slip|slips} a coin under the heel. We played the scene {c:again|again once more|another time again|once more again}. I could have sworn the man had turned his head.`,
    "Which detail best supports the idea that Ruth interprets a performance?",
    [
      "She invents a second click to suggest fear.",
      "She keeps shoes under the studio window.",
      "She walks on a sheet of plywood.",
      "She plays a short scene several times.",
    ],
    "The extra click adds an emotion the actor conceals. The other details describe equipment or routine.",
  ),
  essay(
    "night",
    "The Night Shift",
    "3021320102",
    `
Every October the county library becomes a hotel for a few hundred travelers. The guests arrive shortly after sunset and leave before anyone can offer them breakfast. If the weather {a:is|are|being|have been} right, you can see them from the sidewalk, small silhouettes crossing the narrow strip of sky between the library and the courthouse.
The travelers are chimney swifts. A swift spends much of its day in the air, catching insects, drinking on the wing, and {l:gathering|gathers|to gather|it gathers} little twigs for a nest. At night it needs a rough vertical surface to cling to. The library’s old brick chimney, {d:unused since the boiler was replaced,|unused since the boiler was replaced|unused, since the boiler was replaced|unused since the boiler was replaced;} provides just such a surface.
Last year a mason inspecting the roof {t:found|finds|will find|finding} several loose bricks near the opening. His estimate included a wire cap to keep animals out. The cap would have solved one {b:problem; it|problem, it|problem it|problem, which it} would also have closed the entrance to a busy roost. {r:As a result|In contrast|For example|Likewise}, the library board asked for a different repair.
{m:Working from a lift, the mason replaced|Working from a lift, the bricks required|Working from a lift, the repair involved|Working from a lift, there was} only the damaged bricks. He waited until the swifts had flown south for the winter. Now a small brass plate beside the door tells visitors when the birds usually return. The notice {a:includes|include|including|have included} an invitation to join the evening count.
I went on a Tuesday. Our instructions were {i:simple: count|simple; count the following,|simple, to count;|simple: to, count} each bird as it dropped below the rim and start a new tally every minute. It seemed like a job for one person until the birds began circling in a tight spiral. Only a few peeled away on each turn, and I had to keep my eyes on the opening to avoid counting the same bird twice. After the first minute I understood why the librarian had handed me a pencil with a very large eraser.`,
    "What does the reference to the eraser most strongly suggest?",
    [
      "The birds entered too rapidly for an easy count.",
      "The librarian expected the weather to change.",
      "The volunteers had to sketch the chimney.",
      "The library intended to reuse old tally sheets.",
    ],
    "The narrator recognizes the need for corrections as soon as counting begins. Nothing suggests sketching or reusing paper.",
  ),
  essay(
    "bread",
    "Loaves by Mail",
    "1203201323",
    `
When the first parcel arrived at our bakery, my brother and I took turns shaking it. Something inside sounded like a handful of dry leaves. Beneath three layers of brown paper we {t:found|find|will find|finding} a folded envelope and a note from our grandmother. Inside the envelope were thin flakes the color of oatmeal. The note contained just four {i:words: “Feed|words; “Feed|words, and: “Feed|words: and, “Feed} it before supper.”
Our grandmother had moved across the country in June. She had promised us some of her sourdough starter, a blend of flour and water in which a community of microscopic organisms {a:thrives|thrive|thriving|have thrived}. For as long as I could remember, the mixture had occupied the bottom shelf of her refrigerator in a blue crock with a heavy lid. We had pictured a jar of bubbling paste. {h:Instead|Likewise|Therefore|For example}, she had spread a spoonful on a baking sheet and let it dry until it cracked.
{m:Following her instructions, we stirred|Following her instructions, the first step was stirring|Following her instructions, the flakes went into|Following her instructions, a bowl held} the flakes into warm water. For two days we watched the bowl as closely as we might have watched an egg about to hatch. A faint smell of apples {t:developed|develops|will develop|developing} overnight. Small bubbles rose through the mixture. By Friday the paste had climbed halfway up the sides of the bowl.
We could now {u:mix|mixing|mixed|to mix} a batch of dough. My brother weighed the flour, folded in the starter, and {l:covered|covering|to cover|covers} the bowl with a damp cloth. Our first loaf looked remarkably like a paving stone. The second rose beautifully but stuck to the pan. The third we wrapped in paper and carried to the post office.
On the outside of the box I wrote our {p:grandmother’s|grandmothers|grandmothers’s|grandmother} address. Inside, on a slip of brown paper, my brother had written four words of his own.`,
    "Which sentence would best finish the essay by echoing the grandmother’s message?",
    [
      "“Slice it before supper.”",
      "“We finally found a suitable pan.”",
      "“The bread is inside.”",
      "“Did the package arrive safely?”",
    ],
    "The four-word instruction mirrors both the wording and the dinner reference in the original note.",
  ),
  essay(
    "bench",
    "Room to Sit",
    "2310312021",
    `
A photograph of the plaza in front of our city hall shows six benches facing a fountain. On a clear afternoon last March, a similar view from my office window {t:showed|shows|showing|will show} six empty benches and fourteen people sitting on the low stone wall behind them. I work for the parks department. The difference between the two views was about to become my problem.
A survey of downtown workers {a:had identified|have identified|identifying|were identifying} a shortage of comfortable places to eat lunch. The city could {u:buy|bought|buys|to buy} more benches, but what good would another row of empty seats do? I borrowed twenty folding chairs from the community center and set them out around the plaza. Anyone was free to move them.
By noon the chairs had traveled considerable distances. A pair of accountants carried theirs into the shade of a sycamore. A delivery driver chose a sunny spot near the {b:curb; a|curb, a|curb a|curb; while a} group of students made a circle by the fountain. {m:Looking down from my window, I drew|Looking down from my window, a map showed|Looking down from my window, the positions suggested|Looking down from my window, it was possible to draw} a map of the new arrangement.
At closing time a custodian helped me carry the chairs back inside. He had spent years watching people spread coats on the wall before sitting down and wanted to see what would happen on a rainy day. I repeated the experiment {c:daily|daily every day|on a daily basis each day|each day on a daily basis} for two weeks. No two maps were alike. {h:Yet|For example|Similarly|In other words}, one pattern held throughout the trial. People almost always turned their chairs to face their companions. Our benches, {d:bolted firmly in place,|bolted firmly in place|bolted, firmly in place|bolted firmly in place;} allowed friends to sit only shoulder to shoulder.
The city kept the benches. It also bought chairs that visitors could pick up, carry across the plaza, and {l:turn|turning|turned|to turn} in any direction. My favorite spot is still the stone wall. From there I can watch the furniture move.`,
    "Why does the writer describe the accountants, driver, and students?",
    [
      "To illustrate how different visitors arranged the same furniture",
      "To establish which professions dominated the lunch crowd",
      "To explain why the fountain needed repairs",
      "To compare the cost of chairs with the cost of benches",
    ],
    "The examples show people choosing shade, sunlight, or a group arrangement. The writer gives no prices or occupational survey.",
  ),

  essay(
    "atlas",
    "Mapping a Smell",
    "3102021330",
    `
My first assignment as an intern at the town museum was to draw a map of a neighborhood that no longer existed. A highway had replaced three streets and most of a fourth. The only piece of the old district that {t:remained|remains|will remain|remaining} when the road opened was a strip of pavement behind a gas station. The museum had a box of photographs and a street plan from 1948.
I spent a week matching doors to addresses, tracing rooflines, and {l:labeling|labeled|to label|I labeled} the businesses I could identify. The resulting map was accurate enough to satisfy the {p:museum’s|museums|museums’s|museum} director. {h:But|Because|Although|Whereas} when I showed it to a former resident, she studied it for a minute and asked where I had put the cinnamon.
Her question {t:puzzled|puzzles|will puzzle|puzzling} me until she explained that the bakery vented its ovens into an alley. On cold mornings the smell reached the school gate two blocks away. She could {u:tell|told|telling|to tell} whether she was late by the sweetness of the air. The cinnamon rolls went into the oven just before the first bell.
I measured the distance with a piece of string and asked her where the smell was strongest. She moved my finger from the bakery door to a gap between two buildings where the wind funneled into the schoolyard. Other residents remembered other landmarks. Mr. Field remembered the sour smell of a pickle {b:barrel; his|barrel, his|barrel his|barrel; although his} sister recalled the sharp odor of varnish from a furniture shop. {m:Listening to their stories, I began|Listening to their stories, the map began|Listening to their stories, an idea began|Listening to their stories, there began} to wonder what else a street plan might leave out.
Today visitors can lift a sheet of clear plastic from the map. On it a set of colored patches {a:shows|show|showing|have shown} how far each smell traveled. A pale orange ribbon curls along the alley and stops at the school gate.`,
    "Which description best captures the writer’s change in perspective?",
    [
      "An accurate street plan can still omit how a place was experienced.",
      "Personal recollections offer more reliable addresses than photographs.",
      "Museum visitors need fewer details than former residents do.",
      "Neighborhood maps should exclude buildings that have disappeared.",
    ],
    "The map keeps its precise addresses while gaining a second layer devoted to residents’ sensory memories.",
  ),
  essay(
    "shell",
    "The Quietest Seat",
    "0213230112",
    `
A week before our first outdoor concert, the conductor asked me to sit in the last row of the park amphitheater. My job was to raise a yellow flag whenever I could hear the triangle. The percussionist, {d:a patient man named Luis,|a patient man named Luis|a patient man, named Luis|a patient man named Luis;} was waiting onstage with a metal beater in one hand and a cup of coffee in the other.
For the first trial Luis {t:struck|strikes|will strike|striking} the triangle every five seconds. I raised the flag twice in a minute. A flock of geese on the pond behind me made considerably more noise than the entire percussion section could {u:produce|produces|producing|to produce}. When the geese left, I expected the sound to improve. {h:Instead|Similarly|For example|As a result}, the next minute passed without a single wave of my flag.
The park staff wheeled a curved wooden panel onto the stage. Its purpose was to reflect sound toward the audience. A series of chalk marks on the floor {t:indicated|indicating|have indicated|were indicating} where the panel had stood during previous concerts. {m:Using those marks as a guide, Luis moved|Using those marks as a guide, the panel moved|Using those marks as a guide, a new position suited|Using those marks as a guide, the stage held} the panel a few inches between trials.
A student with a clipboard called out a number at the beginning of each trial. I wrote it in the margin of my score along with the number of times I had lifted the flag. We wanted to be able to reproduce the best arrangement long after the chalk had washed away. At one particular angle the sound reached me with startling {b:clarity; I|clarity, I|clarity I|clarity; although I} could even hear the beater touch the music stand. We marked the spot, took a photograph, and {l:recorded|recording|to record|record} the angle.
On concert night I took my seat {c:beside|next to and beside|beside and alongside|right beside and next to} the pond. When the triangle rang out above the strings, I nearly raised my program.`,
    "Why is the final gesture significant?",
    [
      "It recalls the signal the narrator used during the sound checks.",
      "It indicates that geese have returned to the performance.",
      "It shows that Luis has forgotten where to put the panel.",
      "It signals the conductor to begin the concert.",
    ],
    "Raising a program echoes raising the flag each time the triangle was audible in rehearsal.",
  ),
  essay(
    "glove",
    "A Glove for the Archive",
    "1023321203",
    `
The oldest object in the baseball club’s archive is a leather glove small enough to fit in my coat pocket. Its palm is smooth and dark. A line of pale stitches around the thumb {a:marks|mark|marking|have marked} the spot where someone repaired a tear with what looks like common kitchen string.
When I joined the archive staff last summer, the glove {t:occupied|occupies|occupying|will occupy} a case labeled “Equipment, 1910 to 1920.” Our records listed a donor but no player. I wanted to put a name beside the glove. {m:Searching through the club’s photographs, I found|Searching through the club’s photographs, a clue appeared in|Searching through the club’s photographs, there was|Searching through the club’s photographs, the result was} a team portrait from 1914 in which the catcher held a glove with pale stitches.
The photograph offered a promising {b:lead; the|lead, the|lead the|lead; because the} caption even gave the catcher’s full name. {h:Nevertheless|For instance|Accordingly|Similarly}, I resisted the temptation to print a new label. The repair in the photograph ran down the outside of the thumb. The repair on our glove followed the inside seam.
An envelope of negatives from the same season provided the explanation. The photographer had printed the portrait backward. In the background a sign advertising the local dairy {t:read|has been reading|will read|reading} from right to left. I could {u:reverse|reversing|reversed|to reverse} the image, enlarge the glove, and {l:compare|compared|comparing|to compare} the repairs stitch by stitch.
One stitch crossed two holes instead of one, leaving a gap shaped like the letter V. I looked for that gap first. There it was, just below the tip of the thumb, in both the enlarged print and the leather in my hand. Even then I chose a cautious phrase for the new label. The glove, {d:probably worn by catcher Eli Price,|probably worn by catcher Eli Price|probably worn, by catcher Eli Price|probably worn by catcher Eli Price;} now sits beside a copy of the corrected photograph. Visitors often lean in close enough to count the stitches for themselves.`,
    "Which detail provides independent evidence that the image was reversed?",
    [
      "The dairy sign reads from right to left.",
      "The portrait includes the catcher’s full name.",
      "The glove fits inside a coat pocket.",
      "The donor supplied no player’s name.",
    ],
    "The direction of the lettering reveals the reversal even without comparing the two repairs.",
  ),
  essay(
    "seeds",
    "A Library in Drawers",
    "2312103032",
    `
When our town switched to an electronic catalog, the library board offered the old wooden card cabinet to anyone willing to carry it down two flights of stairs. My neighbor Ruth and I {t:accepted|accept|will accept|accepting} the offer before either of us thought to ask how much the thing weighed. Fortunately, each of the sixty little drawers {a:comes|come|coming|have come} out separately.
We wanted to start a seed library. The idea was {i:straightforward: gardeners|straightforward; for gardeners|straightforward, gardeners|straightforward: and, gardeners} could take a packet in spring and bring back some of their harvest in autumn. A single tomato could {u:yield|yielded|yielding|to yield} enough seeds to supply a whole block. Our first challenge was deciding what information should go on each envelope.
Ruth, {d:an experienced gardener,|an experienced gardener|an experienced, gardener|an experienced gardener;} wanted the variety name and the date of collection. I wanted to know the color of the fruit. Our first borrower had a different {b:concern; she|concern, she|concern she|concern; when she} had only a narrow balcony and needed a plant that would grow in a pot.
{m:Taking her suggestion seriously, we added|Taking her suggestion seriously, the envelope gained|Taking her suggestion seriously, a new line appeared for|Taking her suggestion seriously, there was now} a line for growing conditions. Soon borrowers were sending us notes about shade, wind, and hungry squirrels. We began sorting the notes, copying them onto index cards, and {l:filing|filed|to file|we filed} them behind the packets.
One card describes a row of beans planted along a fence. A second, in a different hand, explains how to build a similar support from three sticks and a length of twine. Someone has drawn a remarkably clear diagram on the back. The cabinet is back at the library now, {c:upstairs|upstairs on the upper floor above|up above on the upstairs level|upstairs on the floor upstairs} near the windows. Last week I watched a man open a drawer, take out a card, and copy three lines into a notebook. He left the seeds where they were.`,
    "Which idea does the last sentence most clearly illustrate?",
    [
      "The advice in the cabinet has become useful on its own.",
      "The seed supply has fallen below local demand.",
      "The library has resumed lending books by index card.",
      "The gardeners have stopped sharing their harvests.",
    ],
    "The visitor takes information without taking seeds, demonstrating that the cards have acquired a purpose of their own.",
  ),

  essay(
    "tunnel",
    "A River Underfoot",
    "3120213102",
    `
You can walk the entire length of Mill Street without crossing a bridge. You can also stand in the middle of the block and hear a river. When the traffic light turns red and the last truck {a:passes|pass|passing|have passed}, a steady rushing sound rises through the iron grating in front of the drugstore. I first heard it as a child waiting for the school bus.
My grandfather, {d:a retired surveyor,|a retired surveyor|a retired surveyor;|a retired, surveyor} told me that the river had once run through the center of town. He took a pencil from his pocket, turned over a bus ticket, and {l:drew|drawing|to draw|draws} a bend in the channel. Where the ticket showed a little blue star, he put a square for the old mill.
I kept that ticket for years. Last winter I {t:carried|carry|will carry|carrying} it to the records office to compare the sketch with an early map. The two lines followed nearly identical courses. {h:However|Similarly|Accordingly|For instance}, the mill on the map stood on the opposite bank. The clerk suggested a second source of {i:evidence: photographs|evidence; photographs|evidence, namely: photographs|evidence: the following, photographs} taken during construction of the tunnel.
The clerk brought out a stack of prints in paper sleeves and let me arrange them on a long table in order of the dates stamped on the back. The first photograph showed men lowering a curved section of concrete into a trench. In the distance stood a building with tall {b:windows; a|windows, a|windows a|windows; while a} waterwheel leaned against its wall. In the second picture the building was gone. A new mill rose across the water, with a sign bearing the very same name.
{m:Walking home that evening, I paused|Walking home that evening, the grating caught my eye|Walking home that evening, the water was audible|Walking home that evening, there was a pause} in front of the drugstore. I could {u:hear|hearing|heard|to hear} the river quite clearly. For the first time I could picture both banks.`,
    "How do the photographs resolve the apparent disagreement?",
    [
      "They show successive mills with the same name on different banks.",
      "They establish that the street was renamed after construction.",
      "They show that the surveyor drew a different river.",
      "They prove that the clerk had reversed the map.",
    ],
    "The older building disappears and another bearing its name appears across the water, accounting for both locations.",
  ),
  essay(
    "ice",
    "Before the First Stone",
    "0231312023",
    `
On the morning of a curling tournament, the ice technician arrives long before the players. At our rink the technician is my cousin Mae. She carries a tank on her back and a short hose in her hand. A cluster of tiny holes at the end of the hose {a:breaks|break|breaking|have broken} a stream of warm water into droplets.
I once asked Mae why she would spend an hour making a sheet of ice smooth only to cover it with bumps. She {t:handed|hands|will hand|handing} me a curling stone and asked me to slide it down a narrow strip of untreated ice. It stopped well short of the far end. On the neighboring strip of pebbled {g:ice, it|ice; it|ice: it|ice it,} traveled almost twice as far with a similar push.
A stone rides on a narrow ring of polished granite. The bumps, {d:known to curlers as pebble,|known to curlers as pebble|known, to curlers as pebble|known to curlers as pebble;} reduce the area of contact between the ring and the ice. Too much pebble in one spot can {u:send|sends|sending|to send} a stone off its intended path. {r:Consequently|In contrast|For example|Meanwhile, however}, Mae tries to distribute the droplets evenly.
She fills the tank only halfway for a short practice session so that the weight will feel familiar. She begins at one end of the sheet and walks backward, sweeping the hose in wide arcs. I have seen her repeat the motion in the parking lot with an empty tank. She practices keeping her elbow still, moving her wrist freely, and {l:maintaining|maintained|to maintain|she maintains} a steady pace even when she has to turn.
{m:Inspecting the finished surface, Mae looks|Inspecting the finished surface, the light shines|Inspecting the finished surface, a shadow falls|Inspecting the finished surface, there is a search} for bare patches under a low lamp. A slight turn of the lamp makes each frozen drop cast a long shadow. The players see a field of white. From {p:Mae’s|Maes|Maes’s|Mae} angle it looks like a mountain range.`,
    "What is the main function of the narrator’s trial with the stone?",
    [
      "It demonstrates why Mae deliberately roughens the surface.",
      "It determines the ideal weight for a stone.",
      "It explains how the rink selects its players.",
      "It tests whether the tank distributes water evenly.",
    ],
    "The two throws contrast the travel of a stone on smooth and pebbled surfaces before the writer explains the effect.",
  ),
  essay(
    "drawer",
    "The Missing Red",
    "1302231013",
    `
At the print shop where I learned to mix ink, every color had an address. Cobalt lived in the second drawer beneath the sink. Three kinds of yellow occupied a shelf above the door. The only jar of red on the premises {t:stood|stand|standing|have stood} on a windowsill just beyond the reach of anyone shorter than our instructor.
One afternoon we {t:received|receive|receiving|will receive} an order for two hundred invitations to an exhibition of botanical drawings. The artist wanted the lettering to match a poppy in one of her watercolors. Our instructor climbed a ladder, reached for the jar, and {l:held|holding|to hold|holds} it up to the light. A dry red disk fell into his palm when he turned the jar over.
We could {u:order|ordered|ordering|to order} more ink. {h:However|Likewise|For example|As a result}, the invitations had to go into the mail that evening. One student suggested printing the text in black on red paper. Another offered to deliver the invitations by bicycle the following morning. Neither proposal satisfied the artist.
{m:Examining the drawing more closely, I noticed|Examining the drawing more closely, the petals revealed|Examining the drawing more closely, a detail emerged about|Examining the drawing more closely, there appeared} a faint blue line around the base of each petal. My instructor looked at the line and pulled open the second drawer. He printed a single word in cobalt on a scrap of ivory paper. The artist, {d:silent until then,|silent until then|silent, until then|silent until then;} asked to see the entire invitation in blue.
We set the type in a narrow column so that a long blue stem printed in the margin would run beside the words. The finished invitations went out with minutes to spare. At the exhibition I watched visitors move from the printed card to the {b:painting; several|painting, several|painting several|painting; although several} bent low to examine the base of the flower. A detail I had nearly missed became the first thing they seemed to {u:notice|noticed|noticing|to notice}.`,
    "Which earlier detail most directly prepares the reader for the instructor’s response to the blue line?",
    [
      "The location of the cobalt ink",
      "The number of invitations ordered",
      "The height of the windowsill",
      "The student’s offer to make deliveries",
    ],
    "Knowing what the second drawer holds lets the reader infer which color the instructor has chosen before he prints.",
  ),
  essay(
    "maple",
    "When the Bucket Rings",
    "2013321021",
    `
A metal bucket hanging from a maple tree makes an excellent alarm clock. On a cold morning the first drop of sap sounds like a pebble striking a pie plate. A few minutes later the sound of drops falling into a shallow pool {a:becomes|become|becoming|have become} soft enough to sleep through. My uncle insists that the trick is to get up before the second drop.
During spring vacation I {t:joined|join|joining|will join} him for a week at his sugarhouse. Our first task was to carry the buckets to a collecting tank. A full bucket, {d:heavier than I expected,|heavier than I expected|heavier, than I expected|heavier than I expected;} swung against my knee with every step. My uncle showed me how to shorten my stride and {l:hold|holding|held|to holding} the handle away from my side.
I expected the sap to taste like the syrup we poured over pancakes. {h:Instead|Similarly|For example|Therefore}, it tasted almost like water. My uncle explained that the difference came down to a single {i:operation: evaporation|operation; evaporation|operation, which: evaporation|operation: and, evaporation}. For every gallon of syrup he hoped to bottle, he needed dozens of gallons of sap.
We chalked a mark on the side of the tank after each trip so that I could keep track of the quantity we collected. Inside the sugarhouse a pan stretched almost the length of the room. At one end fresh sap flowed in from the {b:tank; at|tank, at|tank at|tank; while at} the other a thin stream of amber syrup ran through a cloth filter. Steam drifted out through a square opening in the roof. On my first day I could {u:smell|smelled|smelling|to smell} the sugar in my hair long after I had gone to bed.
{m:Listening for the first drop on my last morning, I heard|Listening for the first drop on my last morning, the woods echoed with|Listening for the first drop on my last morning, my room filled with|Listening for the first drop on my last morning, there came} a whole row of buckets ringing at once. I had my boots on before my uncle reached the stairs.`,
    "Which choice best explains why the writer opens with an alarm clock comparison?",
    [
      "It sets up a measure of the narrator’s growing readiness for work.",
      "It suggests the uncle intends to replace the metal buckets.",
      "It explains why the sugarhouse has an opening in its roof.",
      "It establishes how long it takes to produce a gallon of syrup.",
    ],
    "The opening describes getting up at the first sound, and the ending shows the narrator doing exactly that.",
  ),

  essay(
    "clay",
    "An Unfinished Bowl",
    "3210123201",
    `
Visitors to the pottery studio usually walk straight past the shelf by the door. It holds a row of unfinished bowls, each about the size of a grapefruit. A small paper label beneath each of the bowls {a:gives|give|giving|have given} the date on which it was made. The earliest date is nearly thirty years old. The latest is yesterday’s.
The bowls belong to my teacher, {d:Jun Park,|Jun Park|Jun Park;|Jun, Park,} who begins each working day with the same exercise. He cuts a lump of clay from a block, weighs it on a kitchen scale, and {l:centers|centering|to center|he centered} it on the wheel. He then has exactly two minutes to make a bowl. When a small bell rings, he takes his hands away even if the rim is still uneven.
I once {t:asked|ask|asking|will ask} him why he kept so many imperfect pieces. He reached for a bowl with an unusually thick base and handed it to me. It looked delicate from a {b:distance; in|distance, in|distance in|distance; whereas in} my hands it felt like a brick. The next one was almost weightless. Both had begun as lumps of clay of precisely the same weight.
He set the bowls upside down on the worktable and asked me to guess where the extra clay had gone. He explained that a potter must {u:learn|learned|learning|to learn} to judge the thickness of a wall by touch. A polished surface can hide an awkward distribution of weight. {r:For that reason|In contrast|Similarly|For example}, he sometimes slices a fresh bowl in half with a thin wire to see where the clay has collected.
{m:Studying the cut edges, I saw|Studying the cut edges, the reason appeared in|Studying the cut edges, a lesson emerged from|Studying the cut edges, there remained} what his hands had felt. The sides of the most recent bowl were as even as the pages of a book. I have begun to keep a shelf of my {c:own|own for myself personally|very own of my own|own that belongs to me personally}.`,
    "Why does the writer mention the initial weight of the two lumps?",
    [
      "To isolate the effect of the way the clay was shaped",
      "To show that the scale needed adjustment",
      "To identify the heaviest piece on the shelf",
      "To explain why the bell rings after two minutes",
    ],
    "The same starting weight rules out a larger lump as the explanation for the difference in how the finished bowls feel.",
  ),
  essay(
    "caption",
    "Six Seconds of Silence",
    "0213302112",
    `
The most difficult line I ever wrote for television contained no dialogue. In a documentary about a family restaurant, the camera followed a waiter across a crowded room. He put a plate on a table, stepped back, and {l:waited|waiting|to wait|waits}. For six seconds nobody spoke. Then the woman at the table began to laugh.
My job was to write captions for viewers who might miss some or all of the sounds in the film. A list of the words spoken by the actors {a:accounts|account|accounting|have accounted} for only part of a caption writer’s work. We also have to decide which sounds outside the frame can {u:change|changes|changing|to change} the way a viewer understands what is happening on the screen.
I {t:played|play|will play|playing} the scene through headphones. I heard the dry scrape of a chair, the clatter of dishes, and the distant notes of a familiar tune. The tune, {d:barely audible above the conversation,|barely audible above the conversation|barely audible, above the conversation|barely audible above the conversation;} was the birthday song. Someone in the kitchen was playing it very slowly on a trumpet.
My first caption identified both the song and the instrument. {h:However|For instance|Similarly|In other words}, it appeared just before the waiter set down the plate. Anyone reading it would understand the joke before the woman did. {m:Moving the caption forward two seconds, I found|Moving the caption forward two seconds, the joke gained|Moving the caption forward two seconds, a difference emerged in|Moving the caption forward two seconds, there was} a better match between the music and her expression.
I checked the scene once more with the speakers switched off and asked a colleague who had never seen the film to tell me when she recognized the occasion. The director approved the {b:change; the|change, the|change the|change; although the} sound editor asked me to make one more. The instrument was actually a cornet. I corrected the {p:instrument’s|instruments|instruments’s|instrument} name and watched the scene from the beginning. This time I laughed at exactly the same moment as the woman.`,
    "Which problem does the change in timing solve?",
    [
      "An early caption reveals the surprise before the diner reacts.",
      "A late caption conceals the identity of the waiter.",
      "A long caption prevents the viewer from seeing the plate.",
      "An inaccurate caption assigns the tune to another musician.",
    ],
    "Moving the caption preserves the timing of the surprise. Correcting the instrument is a separate edit.",
  ),
  essay(
    "stairs",
    "What the Stairs Remember",
    "1032130230",
    `
The stone stairs at the front of our courthouse have a shallow dip on the left side of every step. As a child I thought the builder had carved the hollows to help people find their footing. Years later a visit to the county records office {t:gave|gives|giving|will give} me a much less deliberate explanation for the shape of the stairs.
A photograph from opening day shows a crowd gathered on the steps. The edges of the stone slabs {a:appear|appears|appearing|has appeared} perfectly straight. At the top of the stairs a pair of heavy doors opens into a lobby. A small sign on the right door, {d:just visible behind a shoulder,|just visible behind a shoulder|just visible, behind a shoulder|just visible behind a shoulder;} asks visitors to use the other entrance.
There was no damage visible on the door itself. Both handles looked equally bright, and both locks still had their original brass plates around the keyholes. The court clerk could {u:explain|explained|explaining|to explain} the sign. For decades a desk just inside the right door had blocked it. Anyone entering the building had to climb the stairs on the left, pull the left door open, and {l:turn|turned|turning|to turn} sharply to reach the desk. People leaving took the same route in reverse.
The desk disappeared during a renovation in the early seventies. {h:Even so|For example|Accordingly|In other words}, the path to the left door remained popular. {m:Observing the entrance for an hour, I counted|Observing the entrance for an hour, the total was|Observing the entrance for an hour, my watch showed|Observing the entrance for an hour, there were} only four people who used the right door. One of them was carrying a ladder.
The next time I visited the courthouse I tried the right door {c:myself|myself personally in person|on my own by myself alone|personally myself in person}. It swung open without a {b:sound; the|sound, the|sound the|sound; since the} hinges were evidently in good condition. On the way out I found myself following a line of strangers down the left side of the stairs.`,
    "Which explanation for the dips does the essay most strongly support?",
    [
      "Years of traffic wore down one side of the stairs.",
      "A mason carved them to mark the safest footing.",
      "A renovation crew cut them while moving a desk.",
      "Heavy doors pressed directly on the stone steps.",
    ],
    "The early photograph shows straight edges, and the desk channeled generations of visitors over the same side.",
  ),
  essay(
    "roots",
    "A Window Underground",
    "2301023312",
    `
In the school garden we measure almost everything that grows above the soil. Each Friday a different pair of students {a:records|record|recording|have recorded} the height of the tallest sunflower and the width of the largest squash leaf. Until last spring our notebooks contained scarcely a word about what happened beneath our feet.
One rainy afternoon a student {t:brought|brings|will bring|bringing} in a bean seedling that had sprouted inside a clear plastic cup. Its roots pressed against the wall of the cup like a tangle of white thread. We wondered whether we could {u:follow|followed|following|to follow} the progress of a single root without digging up the plant. Our science teacher offered us two sheets of clear plastic and a handful of wooden strips.
Before we put the box together, we cut a rectangular hole in the top of a wooden crate so that it could serve as a stand. We used the strips to separate the sheets, sealed three edges with tape, and {l:filled|filling|to fill|fills} the narrow space between them with soil. The box, {d:only an inch thick,|only an inch thick|only, an inch thick|only an inch thick;} stood at a slight angle against a shelf. A sleeve of black paper kept out the light between observations.
The first root appeared on a Monday. We traced its outline on the plastic with a blue pen. By Wednesday the line seemed much too {b:short; a|short, a|short a|short; because a} new section extended nearly two inches beyond it. {m:Comparing the outlines each morning, we discovered|Comparing the outlines each morning, the photographs showed|Comparing the outlines each morning, the growth became|Comparing the outlines each morning, there was} something unexpected. The distance between two small side branches stayed the same even as the root grew longer.
The new length appeared near the tip. {r:Therefore|By contrast|Similarly|Nevertheless}, our final drawing needed a different scale at the bottom of the page. The {p:plant’s|plants|plants’s|plant} first leaves were still small enough to cover with a coin.`,
    "Why did the class trace the root instead of recording only its length?",
    [
      "The outline preserves the locations of individual branches over time.",
      "A tracing keeps light away from the growing root.",
      "A line on plastic corrects for the thickness of the box.",
      "The ink shows how much water the soil contains.",
    ],
    "By comparing fixed branch positions with the extending tip, students could locate growth along the root.",
  ),

  essay(
    "bus",
    "The Last Stop",
    "1203312021",
    `
At the west end of the Number Nine bus route, a driver must {u:wait|waits|waiting|to wait} for eight minutes before beginning the return trip. The stop sits beside a vacant lot at the edge of a small industrial park. For years the only thing to look at was a chain link fence and a faded advertisement for a restaurant that had closed before I was born.
One morning in April I {t:noticed|notice|noticing|will notice} a strip of yellow cloth woven through the fence. The next day a second strip ran parallel to the first. A handful of red knots between the strips {t:formed|form|forming|has been forming} a crooked line that seemed to bend around the corner of the lot. I asked the driver whether he knew who was responsible.
He smiled at the question and invited me to step up to the front of the bus. The driver, {d:a man named Roland,|a man named Roland|a man, named Roland|a man named Roland;} opened a lunch box and showed me three rolls of cloth. He had spent his breaks for the past week weaving a map of his route. Yellow marked the {b:streets; red|streets, red|streets red|streets; whereas red} knots marked the stops. The bend in the line was the turn we made just after crossing the canal.
{m:Looking closely at the fence, I recognized|Looking closely at the fence, the pattern suggested|Looking closely at the fence, a landmark appeared near|Looking closely at the fence, there emerged} the block where I lived. It seemed surprisingly short. Roland explained that he measured distance in minutes. {r:As a result|Even so|Likewise|In contrast}, a short stretch of road with three traffic lights took up more room on his map than a mile of empty highway.
I began saving scraps of fabric, cutting them into strips, and {l:leaving|left|to leave|I left} them with Roland. By the end of May the fence held the {p:route’s|routes|routes’s|route} entire length. Passengers who usually slept through the last few stops began to sit up and look out of the windows.`,
    "Which detail best explains the proportions of Roland’s map?",
    [
      "He represents travel time instead of physical distance.",
      "He divides the fence into eight equal parts.",
      "He uses red knots to indicate traffic lights.",
      "He measures each street with a roll of cloth.",
    ],
    "The relative sizes of a slow city block and an empty highway reflect the time spent traveling each stretch.",
  ),
  essay(
    "tape",
    "A Voice Between Songs",
    "3021123302",
    `
My father bought his first tape recorder with money he earned washing dishes at a hotel. For several years he carried it to every family gathering. The sound of aunts and uncles singing around a piano {a:fills|fill|filling|have filled} both sides of most of the tapes. On the cardboard boxes he wrote the names of the songs in a narrow blue script.
When I offered to make digital copies of the recordings, my father {t:gave|gives|giving|will give} me one instruction. I could {u:trim|trims|trimming|to trim} the long gaps between songs to fit more music on each disc. At first I did just that. I located the last chord, moved the cursor to the beginning of the next tune, and {l:removed|removing|to remove|remove} everything in between.
Halfway through a recording of a birthday party, I heard a child ask for a glass of water. A woman answered in a voice so familiar that I turned around in my chair. My grandmother, {d:gone for nearly twenty years,|gone for nearly twenty years|gone, for nearly twenty years|gone for nearly twenty years;} was telling the child where to find a glass. I had forgotten the little upward turn her voice took at the end of a sentence.
Behind her I could hear someone opening a cupboard and the unmistakable sound of two heavy drinking glasses knocking together. I knew my grandmother had sung in a {b:choir; I|choir, I|choir I|choir; because I} had listened to her sing on half a dozen tapes that very afternoon. {h:Yet|For example|For that reason|Likewise} it was the ordinary speaking voice that brought her back to me.
{m:Returning to the first tape, I restored|Returning to the first tape, the files contained|Returning to the first tape, the computer displayed|Returning to the first tape, there remained} every pause. The second set of copies required twice as many discs. On each box I wrote the names of the songs. Below them I listed the {p:speakers’|speakers|speakers’s|speaker} names, too, whenever I could recognize more than one voice.`,
    "Which statement best describes the shift in the narrator’s priorities?",
    [
      "Saving space becomes less important than preserving everyday conversation.",
      "Identifying individual singers becomes more important than recording dates.",
      "Improving the music becomes less important than learning the software.",
      "Organizing the tapes becomes more important than sharing them.",
    ],
    "The narrator reverses the cuts and accepts extra discs to keep the conversations intact.",
  ),
  essay(
    "canal",
    "The Lock Keeper’s Lesson",
    "2031320103",
    `
The first boat I ever helped steer was a narrow blue barge with a kettle on the stove and a bicycle on the roof. Our destination was a village six miles up the canal. Between us and the village stood a flight of locks, each of which {a:raises|raise|raising|have raised} a boat about the height of a kitchen ceiling.
I knew how a lock worked in principle. A boat enters a chamber, a gate closes behind it, and water {a:flows|flow|flowing|have flowed} in through small openings at the upper end. When the surface inside the chamber reaches the level of the canal beyond it, the upper gates can {u:swing|swung|swinging|to swing} open. The boat is then free to continue along the canal.
At the first lock I {t:made|make|making|will make} the mistake of trying to push a gate open too soon. The difference between the two water levels looked small enough to step over. {h:Nevertheless|For instance|Accordingly|In other words}, the gate might as well have been set in concrete. The keeper, {d:an elderly woman in red boots,|an elderly woman in red boots|an elderly woman, in red boots|an elderly woman in red boots;} suggested that I take a seat on the bank.
For a minute neither of us spoke. A duck swam past the bow and settled into a quiet corner of the chamber. She pointed to a dark line running along the wall of the chamber. The line marked the upper water level. I watched the water rise past a row of bolts, cover a patch of moss, and {l:reach|reached|reaching|to reach} the line. The keeper gave the beam a gentle {b:push; the|push, the|push the|push; while the} gate swung away from her with scarcely a ripple.
{m:Approaching the second lock, I watched|Approaching the second lock, my eyes followed|Approaching the second lock, the only concern was|Approaching the second lock, there appeared} the wall instead of the gate. My brother asked whether I needed any help. I handed him the kettle and told him we had time for tea.`,
    "Which action shows that the narrator has learned the keeper’s lesson?",
    [
      "Waiting for the water to rise before attempting to move the gate",
      "Removing the bicycle from the roof of the barge",
      "Pushing the beam with help from a second person",
      "Steering the barge closer to the moss on the wall",
    ],
    "At the next lock the narrator looks for a water mark and allows time for the levels to equalize.",
  ),
  essay(
    "market",
    "The Price of a Peach",
    "1320213201",
    `
My sister and I used to argue over who had the easier job at our family’s fruit stand. She set out samples, answered questions, and {l:weighed|weighing|to weigh|weighs} the fruit. I stood at the other end of the table with a pencil and a roll of brown paper. My job was to write the signs that told customers how much everything cost.
One Saturday our father {t:brought|brings|bringing|will bring} us six crates of peaches from a new orchard. Half the fruit was ready to eat. The rest would need a few days on a sunny windowsill. A narrow strip of green around the stem {t:distinguished|distinguish|distinguishing|have distinguished} the firmer peaches from the ripe ones. Both kinds cost the same amount per pound.
I wrote a single price on a large sheet of paper and hung it above the crates. By noon the ripe fruit had almost {b:disappeared; the|disappeared, the|disappeared the|disappeared; although the} other crates were still full. My sister, {d:busy wrapping the last ripe peaches,|busy wrapping the last ripe peaches|busy, wrapping the last ripe peaches|busy wrapping the last ripe peaches;} asked me to listen to the next customer.
A woman carrying a picnic basket was turning a peach over in her hand and looking uncertainly at the price. The woman wanted fruit for a picnic on Tuesday. She was worried that the soft peaches would spoil before then. {m:Hearing her question, I took|Hearing her question, the solution involved taking|Hearing her question, the sign required|Hearing her question, it was necessary to take} the sign down and tore it in half. On one piece I wrote TODAY. On the other I wrote TUESDAY. I copied the same price onto both pieces.
We did not {u:reduce|reduced|reducing|to reduce} the price of a single peach. {h:Even so|For example|Likewise|In other words}, the green fruit sold out before closing time. That evening my sister offered to trade jobs with me for a day. I had been waiting years for that {c:offer|offer that she offered me|proposal of an offer she proposed|offer she offered to make}. I turned it down.`,
    "What is the main advantage of the revised signs?",
    [
      "They relate the fruit’s ripeness to customers’ plans.",
      "They advertise a discount on unsold fruit.",
      "They distinguish fruit from two different orchards.",
      "They give instructions for storing ripe peaches.",
    ],
    "The days help buyers choose when to eat the peaches without changing the price or describing storage methods.",
  ),

  essay(
    "ink",
    "In the Margins",
    "1203023103",
    `
Every Monday at nine the editor of our neighborhood newspaper sends a photograph to the print room. Most weeks the picture {a:shows|show|showing|have shown} a familiar street corner or a shop on the avenue. My job is to write a caption of no more than thirty words. The space below the picture can {u:hold|holds|holding|to hold} exactly three lines of type.
One morning the photograph showed a small boy bent over a drain with a length of string in his hand. I recognized the striped awning of the shoe store behind him. The owner, {d:Mrs. Grant,|Mrs. Grant|Mrs. Grant;|Mrs., Grant,} knew everyone on the block. I called her to ask about the boy and the string.
She {t:answered|answers|answering|will answer} on the third ring. The boy was her grandson and the string was a fishing line. She had watched him tie a magnet to the end, lower it between the bars of the grate, and {l:pull|pulled|pulling|to pull} up a handful of rusty nails. He was looking for a key that a delivery driver had dropped that morning.
I wrote a caption about the search and sent it to the editor, certain that it was finished. {h:However|For instance|Accordingly|Similarly}, she returned it with a question in the margin. Had the boy found the key? The photograph offered no {b:answer; the|answer, the|answer the|answer; although the} string ran out of sight into the dark.
{m:Calling the store again, I learned|Calling the store again, the news was|Calling the store again, my question received|Calling the store again, there came word} that the key was made of brass. The magnet had collected plenty of iron but never the key. A worker from the street department had lifted the grate and retrieved it with a long pair of tongs.
I spent the rest of the morning counting words on my fingers. In the end the thirty words included the boy, the magnet, the driver, and the worker. I left the {p:store’s|stores|stores’s|store} striped awning to the photographer.`,
    "Why is the editor’s question important to the story?",
    [
      "It prompts the narrator to investigate the outcome of the search.",
      "It persuades the photographer to take a second picture.",
      "It identifies the owner of the missing key for the first time.",
      "It causes the narrator to request more space on the page.",
    ],
    "The narrator already knows the reason for the search but learns its outcome only after calling again.",
  ),
];
