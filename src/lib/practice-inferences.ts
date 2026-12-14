import type { Difficulty, ExamQuestion } from "./exam-bank";

/**
 * Original practice-only Inferences questions (never used in exams). Each one replaces a copy of
 * the generated "In each of N weekly checks" template in the practice bank, so a student who
 * practises Inferences meets many kinds of reasoning instead of one repeated pattern.
 * Every wrong answer is a specific mistake: it reverses the evidence, overreaches, or relies on
 * something the text never says. Difficulty labels are proposals for Codex to review.
 */
type Row = readonly [
  id: string,
  difficulty: Difficulty,
  passage: string,
  correct: string,
  wrong: readonly [string, string, string],
  explanation: string,
];

const ROWS: readonly Row[] = [
  [
    "f01",
    "foundation",
    "Gardener Lena Ortiz noticed that her tomato plants beside the fence grew more slowly than the plants in the middle of the bed. She first suspected the soil, but tests showed that the soil was the same across the whole bed. The fence, however, blocks the afternoon sun from the plants beside it. Ortiz therefore concluded that the slower growth was most likely caused by ___",
    "the reduced sunlight reaching the plants beside the fence.",
    [
      "differences in the soil between the fence and the middle of the bed.",
      "the plants in the middle of the bed receiving less water.",
      "the type of tomato that was planted beside the fence.",
    ],
    "The soil tests ruled out the soil, and the only difference the text gives is that the fence shades those plants in the afternoon.",
  ],
  [
    "f02",
    "foundation",
    "Bread dough made with active yeast rises within two hours when it is left in a warm room. On Tuesday, a baker mixed a batch of dough and left it in a warm room for two hours, but the dough did not rise at all. This suggests that ___",
    "the yeast in Tuesday's dough was most likely not active.",
    [
      "the room was too warm for the dough to rise.",
      "the dough would have risen if it had been left for one more hour.",
      "the baker used too much yeast in Tuesday's batch.",
    ],
    "Dough with active yeast rises in a warm room within two hours. This dough had those conditions and still did not rise, so the yeast was probably not active.",
  ],
  [
    "f03",
    "foundation",
    "Students at Brookfield High School surveyed 40 classmates, all members of the school's running club, and found that 38 of them exercise at least four days a week. Because everyone surveyed belonged to the running club, the results most likely ___",
    "overstate how often students at the school as a whole exercise.",
    [
      "show that most Brookfield students exercise at least four days a week.",
      "prove that joining the running club causes students to exercise more.",
      "understate how often members of the running club exercise.",
    ],
    "Running club members are likely to exercise more than other students, so a survey of only club members gives a higher figure than the whole school would.",
  ],
  [
    "f04",
    "foundation",
    "A town library began opening on Sundays in March. The library's records show that the number of books borrowed each week had already started rising in January and kept rising at the same rate through the spring. This pattern suggests that the Sunday hours ___",
    "did not start the increase in borrowing.",
    [
      "caused borrowing to begin rising in January.",
      "made borrowing fall after March.",
      "were added because borrowing had been falling.",
    ],
    "Borrowing was already rising two months before the Sunday hours began and did not speed up afterward, so the new hours did not start the increase.",
  ],
  [
    "f05",
    "foundation",
    "Last year, the Pine Street clinic treated 900 patients and the Elm Street clinic treated 300 patients. At both clinics, exactly one-third of the patients were children. It can therefore be concluded that ___",
    "the Pine Street clinic treated more children than the Elm Street clinic did.",
    [
      "children made up a larger share of the patients at Pine Street than at Elm Street.",
      "the two clinics treated the same number of children.",
      "most of the patients at the Elm Street clinic were children.",
    ],
    "One-third of 900 is 300 children and one-third of 300 is 100 children. The share is the same, but Pine Street treated more children.",
  ],
  [
    "f06",
    "foundation",
    "To join the city's youth orchestra, a musician must first pass an audition. Mateo Silva plays violin in the youth orchestra this season. It can therefore be concluded that Mateo ___",
    "passed the orchestra's audition.",
    [
      "is the strongest violinist in the orchestra.",
      "has played in the orchestra for several seasons.",
      "joined the orchestra without auditioning.",
    ],
    "Passing the audition is required to join, and Mateo is a member, so he must have passed it. Nothing is said about his skill compared with others or how long he has played there.",
  ],
  [
    "f07",
    "foundation",
    "Two identical classrooms at Ridgeway School were heated to the same temperature all winter. In one room, the curtains were closed every night; in the other, they were left open. Each morning, the room with closed curtains needed less heating to return to that temperature. This result suggests that the closed curtains ___",
    "helped keep heat in the room overnight.",
    [
      "made the room colder by morning.",
      "had no effect on how much heating the room needed.",
      "let more sunlight into the room during the day.",
    ],
    "The rooms differed only in the curtains, and the room with closed curtains needed less heat in the morning, so it lost less heat overnight.",
  ],
  [
    "f08",
    "foundation",
    "Historian Amara Diallo notes that many letters written by sailors in the 1800s describe the ports where their ships were docked. Diallo points out that sailors usually wrote letters only while in port, where mail could be sent. Because of this, the frequent descriptions of ports in the letters most likely reflect ___",
    "when the letters were written rather than how the sailors spent most of their time.",
    [
      "the sailors' strong preference for spending their time in port rather than at sea.",
      "the small number of ports that sailors in the 1800s were able to reach.",
      "errors made by the historians who collected the letters.",
    ],
    "Sailors wrote while docked, so port scenes would fill the letters even if most of their time was spent at sea.",
  ],
  [
    "f09",
    "foundation",
    "Some visitors to Lake Varna believe the lake's water level drops each summer because more people take boats out. However, measurements show that the level drops just as much in summers when boating is banned. This suggests that ___",
    "boating is probably not the main cause of the summer drop.",
    [
      "banning boating would stop the lake's level from dropping.",
      "the lake's level rises when more people take boats out.",
      "fewer people visit the lake in summers when boating is banned.",
    ],
    "The level drops by the same amount with or without boats, so boating cannot explain most of the drop.",
  ],
  [
    "f10",
    "foundation",
    "Bees find flowers partly by sensing ultraviolet patterns on petals, which humans cannot see. A plant scientist covered the ultraviolet patterns on some sunflowers with a coating that looks clear to people. If ultraviolet patterns help bees find flowers, then the coated sunflowers should ___",
    "receive fewer visits from bees than uncoated sunflowers do.",
    [
      "look less colorful to people than uncoated sunflowers do.",
      "receive more visits from bees than uncoated sunflowers do.",
      "lose their ultraviolet patterns only at night.",
    ],
    "If bees use the patterns to find flowers, hiding the patterns should make the coated flowers harder to find. The coating looks clear, so people would see no change.",
  ],
  [
    "f11",
    "foundation",
    "When a café raised the price of its muffins from $2 to $3, it kept selling the same number of muffins each day as before. The café's cost of making each muffin did not change. Based on this information, the price increase most likely ___",
    "increased the café's daily income from muffins.",
    [
      "caused customers to buy fewer muffins each day.",
      "raised the café's cost of making each muffin.",
      "had no effect on the café's daily income from muffins.",
    ],
    "The café sold the same number of muffins at a higher price, so it took in more money from them each day.",
  ],
  [
    "f12",
    "foundation",
    "A weather station's rain gauge can hold at most 10 centimeters of rain a day; any rain beyond that overflows and is not recorded. On August 3, the gauge recorded exactly 10 centimeters. Therefore, the actual rainfall on August 3 ___",
    "may have been more than 10 centimeters.",
    [
      "was exactly 10 centimeters.",
      "must have been less than 10 centimeters.",
      "was the highest the station has ever recorded.",
    ],
    "A full gauge reads 10 centimeters whether exactly 10 fell or more fell and overflowed, so the true amount could have been higher.",
  ],
  [
    "f13",
    "foundation",
    "After the city painted green bike lanes on Oak Avenue, the number of bicycle accidents there fell by half. During the same year, however, bicycle accidents also fell by half on nearby streets that received no green paint. This suggests that ___",
    "something other than the green paint may explain the drop on Oak Avenue.",
    [
      "the green paint also caused the drop on the nearby streets.",
      "Oak Avenue had more bicycle accidents after it was painted.",
      "painting the nearby streets green would not change their accident rates.",
    ],
    "Streets without paint saw the same drop, so a cause shared by all the streets could explain Oak Avenue's drop too.",
  ],
  [
    "f14",
    "foundation",
    "Paleontologists found fossils of a small fern in a rock layer at a riverbank site that formed about 50 million years ago. No fossils of the fern have been found in the older rock layers beneath it. Based on this evidence, the researchers can most reasonably conclude that ___",
    "the fern was growing near the site by about 50 million years ago.",
    [
      "the fern first appeared anywhere on Earth exactly 50 million years ago.",
      "the fern disappeared from the site about 50 million years ago.",
      "the older rock layers formed after the layer containing the fern.",
    ],
    "The fossils show the fern was there when that layer formed. Finding none in older layers at one site does not show when the fern first appeared everywhere.",
  ],
  [
    "s01",
    "foundation",
    "Ecologist Priya Raman studied two meadows where a rare butterfly lives. In the first meadow, volunteers removed an invasive grass; in the second, they left the grass alone. Over three years, the butterfly population rose in the first meadow and stayed level in the second. Raman notes, however, that the first meadow also received considerably more rain than the second during those years. Raman's note suggests that ___",
    "the rise in the butterfly population cannot be credited to the grass removal alone.",
    [
      "removing the invasive grass caused the butterfly population to fall.",
      "the second meadow's population would certainly have risen if its grass had been removed.",
      "rainfall has no effect on the butterfly population in either meadow.",
    ],
    "The meadows differed in two ways, grass removal and rainfall, so either one could explain the rise. The note does not reject the grass removal; it says it is not the only possible cause.",
  ],
  [
    "s02",
    "standard",
    "Engineers at the Halden Dam must open the spillway gates whenever the reservoir rises above a set level. Records show that the gates were opened on twelve days last spring. Engineer Tomás Reyes cautions that this does not mean the reservoir rose above the set level on all twelve days, since ___",
    "the gates may also be opened for other reasons, such as testing.",
    [
      "the gates must be opened every time the reservoir rises above the set level.",
      "the reservoir rose above the set level on more than twelve days.",
      "the records of when the gates were opened are known to be accurate.",
    ],
    "A high reservoir requires opening the gates, but opening the gates does not prove the reservoir was high. Reyes's caution only makes sense if the gates can be opened for some other reason.",
  ],
  [
    "s03",
    "foundation",
    "To estimate how many people use the Ridge Loop hiking trail, park staff count the cars in the trailhead parking lot each afternoon. This year the count fell slightly. Staff member Ines Kowalczyk points out that a new bus route also began stopping at the trailhead this year. Kowalczyk's point suggests that the drop in parked cars ___",
    "may not mean that fewer people are using the trail.",
    [
      "shows that the new bus route has reduced the number of hikers.",
      "proves that more people hike the trail now than last year.",
      "was caused by staff counting cars at a different time of day.",
    ],
    "Hikers who arrive by bus do not park, so the car count can fall even if the number of hikers stays the same or rises. Her point raises doubt; it does not prove an increase.",
  ],
  [
    "s04",
    "foundation",
    "Art historians long assumed that the painter Ilse Varga worked unusually slowly, because only fourteen of her paintings survive today. But a recently discovered ledger from her studio records the sale of more than ninety of her paintings during her career. The ledger suggests that the small number of surviving paintings most likely reflects ___",
    "the loss of many of her works over time rather than a slow pace of work.",
    [
      "Varga's habit of selling only the few paintings she considered her best.",
      "a mistake in the ledger's count of the paintings that were sold.",
      "collectors' preference for painters who were known to work slowly.",
    ],
    "She sold more than ninety paintings, so she produced many. If only fourteen survive, most of the rest must have been lost or destroyed since then.",
  ],
  [
    "s05",
    "foundation",
    "In laboratory tests, a new coating kept steel samples from rusting for two years when the samples were stored in dry air. Engineer Hal Okafor wants to use the coating on a bridge beside the ocean, where the steel would face salt spray and frequent rain. Before doing so, Okafor would most reasonably want to know ___",
    "whether the coating also prevents rust in wet, salty conditions.",
    [
      "whether the coating prevents rust in dry air for two years.",
      "what color the coating appears once it has dried.",
      "whether bridges far from the ocean rust more slowly than bridges beside it.",
    ],
    "The tests covered only dry air, but the bridge would be wet and salty. Whether the coating works there is the open question; how it does in dry air is already known.",
  ],
  [
    "s06",
    "standard",
    "A survey of office workers found that those who took the stairs every day reported having more energy than those who took the elevator. Researcher Dana Whitfield cautions against concluding that taking the stairs gives workers more energy, since it is also possible that ___",
    "workers who already have more energy are more likely to choose the stairs.",
    [
      "taking the elevator gives workers more energy than taking the stairs does.",
      "some workers in the survey took both the stairs and the elevator.",
      "the workers in the survey described their energy levels accurately.",
    ],
    "The survey shows the two go together, not which comes first. Energetic people choosing the stairs would produce the same result without the stairs causing anything.",
  ],
  [
    "s07",
    "standard",
    "A city report noted that the Northside district had the largest number of new businesses opened last year. Analyst Femi Adeyemi observes that Northside also has far more residents and existing businesses than any other district. Adeyemi's observation suggests that the report's figure ___",
    "does not by itself show that starting a business is more common in Northside than elsewhere.",
    [
      "shows that Northside residents are less likely to start businesses than residents elsewhere.",
      "proves that most new businesses in the city close within a year.",
      "means the other districts opened no new businesses last year.",
    ],
    "A much larger district can have the most new businesses simply because of its size, so the total says nothing about the rate. It does not show the rate is lower either.",
  ],
  [
    "s08",
    "foundation",
    "For decades, historians relied on a single diary to date the founding of the port town of Calder to 1712. Researchers recently examined tax records from the region and found payments made by Calder residents in 1704. If the tax records are accurate, then ___",
    "people lived in Calder years before the diary's founding date.",
    [
      "the tax records confirm the diary's date for the town's founding.",
      "Calder's residents stopped paying taxes after 1712.",
      "the diary must have been written before 1704.",
    ],
    "Residents paying taxes in 1704 means the town had people eight years before the 1712 date, which conflicts with the diary.",
  ],
  [
    "s09",
    "foundation",
    "Some biologists propose that zebra stripes discourage biting flies from landing. To test this, researcher Kenji Morita fitted horses with coats of three kinds: plain white, plain black, and black-and-white striped. Far fewer flies landed on the horses in striped coats than on the horses in either plain coat. This result supports the proposal because ___",
    "the striped coats drew fewer landings than plain coats of either color.",
    [
      "horses and zebras are bitten by the same kinds of flies.",
      "the plain white coats attracted more flies than the plain black coats did.",
      "zebras are bitten by flies more often than horses are.",
    ],
    "Using both a white and a black coat rules out color as the explanation, so the drop in landings is linked to the stripes themselves.",
  ],
  [
    "s10",
    "foundation",
    "City staff counted pedestrians on Main Street every Tuesday morning for a year and recorded an average of 400 people per hour. A planner wants to use this figure to estimate weekend foot traffic for a street festival. A colleague objects that the figure ___",
    "may not reflect how many people walk on Main Street on weekends.",
    [
      "was collected over too long a period to be useful.",
      "shows that weekend foot traffic is lower than weekday foot traffic.",
      "includes counts taken during an earlier street festival.",
    ],
    "Every count was made on a Tuesday morning, so it may not match weekend traffic. The objection is about when the counts were taken, not about how long the counting lasted.",
  ],
  [
    "s11",
    "foundation",
    "The seeds of a certain desert shrub often fail to sprout after light rains but sprout readily after heavy ones. Botanist Rosa Benítez found that the seed coats contain a chemical that blocks sprouting and that washes away only after the seeds have been soaked for many hours. Benítez's finding suggests that the shrub's seeds ___",
    "sprout only once enough rain has fallen to wash the blocking chemical away.",
    [
      "contain less of the blocking chemical after light rains than after heavy ones.",
      "need sunlight more than water in order to begin sprouting.",
      "cannot sprout at all in a desert environment.",
    ],
    "Light rain does not soak the seeds long enough to remove the chemical, but heavy rain does, which matches the pattern of when the seeds sprout.",
  ],
  [
    "s12",
    "foundation",
    "Both the Hartwell and Linden reading programs raised students' test scores by about the same amount. Students in the Hartwell program, however, spent twice as many hours in lessons as students in the Linden program. If a school wants the most improvement for each hour of lessons, these results suggest that ___",
    "the Linden program would be the better choice.",
    [
      "the Hartwell program would be the better choice.",
      "the two programs would be equally good choices.",
      "neither program actually raised students' scores.",
    ],
    "The programs produced similar gains, but Linden needed half the lesson time, so it gives more improvement per hour.",
  ],
  [
    "s13",
    "standard",
    "Astronomers expected a distant star to dim by the same small amount every 30 days as a planet passed in front of it. The star did dim every 30 days, but by a different amount each time, sometimes slightly and sometimes sharply. One explanation the team considered is that ___",
    "material around the planet, such as dust, changes from one pass to the next.",
    [
      "the planet takes a different amount of time to orbit the star on each pass.",
      "the star does not dim at all when the planet passes in front of it.",
      "the astronomers were wrong to expect the dimming to occur every 30 days.",
    ],
    "The timing matched the 30-day orbit, so only the amount of dimming varied. Something that blocks different amounts of light on each pass, such as shifting dust, would explain that.",
  ],
  [
    "s14",
    "foundation",
    "To attract more shoppers, the town of Elmsford stopped charging for parking downtown. Six months later, store owners reported that customers often could not find a space, because many spaces were now filled all day by commuters who had previously parked in paid garages. This outcome suggests that the free parking ___",
    "may have made it harder, not easier, for shoppers to park downtown.",
    [
      "brought more shoppers downtown than the store owners had expected.",
      "led commuters to stop driving downtown.",
      "had no effect on where commuters chose to park.",
    ],
    "Commuters moved from the garages into the free street spaces, which left fewer spaces for shoppers, the opposite of what the change was meant to do.",
  ],
  [
    "s15",
    "foundation",
    "A running app reported that its users in the city of Carrow ran their usual routes 10 percent more slowly this year than last year. The company then learned that a software update this year began counting time spent waiting at traffic lights, which the app had previously ignored. This information suggests that the reported slowdown ___",
    "might be partly due to the change in how the app measures time.",
    [
      "was caused by Carrow's routes becoming more difficult to run.",
      "shows that runners in Carrow wait at traffic lights more often than other runners.",
      "would have been larger if the app had kept ignoring time at traffic lights.",
    ],
    "Adding waiting time makes every run look slower even if runners' pace did not change, so some or all of the slowdown may come from the new way of measuring.",
  ],
  [
    "s16",
    "foundation",
    "Linguist Oren Malik studied two neighboring villages whose residents speak the same language. Older residents of both villages use the same word for a footbridge, but younger residents of one village use a word borrowed from the language of a nearby market town, where many of them now work. Malik's observation suggests that the new word ___",
    "most likely spread through contact with speakers in the market town.",
    [
      "was used by older residents before younger residents adopted it.",
      "is now used by residents of all ages in both villages.",
      "replaced the old word because the old word was difficult to pronounce.",
    ],
    "Only the younger residents who work in the market town use the borrowed word, which points to contact there as the source.",
  ],
];

export const PRACTICE_INFERENCES: ExamQuestion[] = ROWS.map(
  ([id, difficulty, passage, correct, wrong, explanation], index) => {
    const answer = (index * 3 + 1) % 4;
    const choices = [...wrong];
    choices.splice(answer, 0, correct);
    return {
      id: `bank-v1-rw-practice-inference-${id}`,
      section: "rw",
      skill: "Inferences",
      difficulty,
      input: "choice",
      passage,
      prompt: "Which choice most logically completes the text?",
      choices,
      answer: String(answer),
      explanation,
    } as ExamQuestion;
  },
);

/** The generated template these questions replace in practice. */
export const isWeeklyChecksTemplate = (q: ExamQuestion) =>
  q.skill === "Inferences" && /In each of \d+ weekly checks/.test(q.passage ?? "");
