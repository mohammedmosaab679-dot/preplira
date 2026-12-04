import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";
import type { RwType } from "./realism-audit";
import { canonicalRwSkill } from "./sat-style-reading";

/**
 * Original questions for the second editions of the past-paper practice tests, written to the
 * per-sitting blueprints in reports/SAT past sitting blueprints.md. Each sitting gets five Reading
 * and Writing and five Math questions aimed at the topics, question types and passage themes that
 * test-takers and tutors reported for it. Nothing here reproduces or closely paraphrases an actual
 * test question: the reports were used for topics and style only. Difficulty labels are proposals
 * for the difficulty review.
 */

const WORDS = "Which choice completes the text with the most logical and precise word or phrase?";
const TRANSITION = "Which choice completes the text with the most logical transition?";
const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const COMPLETES = "Which choice most logically completes the text?";
const NOTES =
  "Which choice most effectively uses relevant information from the notes to accomplish this goal?";

type RwItem = {
  type: RwType;
  level: "s" | "a";
  passage: string;
  prompt: string;
  correct: string;
  wrong: [string, string, string];
  explanation: string;
  figure?: ExamFigure;
  underlinedText?: string;
};
type MathItem = {
  skill:
    "Algebra" | "Advanced Math" | "Problem-Solving and Data Analysis" | "Geometry and Trigonometry";
  level: "s" | "a";
  prompt: string;
  /** A typed answer when `wrong` is absent. */
  correct: string;
  wrong?: [string, string, string];
  explanation: string;
  figure?: ExamFigure;
};

const LEVEL: Record<"s" | "a", Difficulty> = { s: "standard", a: "advanced" };
const table = (
  title: string,
  columns: string[],
  ...rows: [string, ...(string | number)[]][]
): ExamFigure => ({
  kind: "table",
  title,
  columns,
  rows: rows.map(([label, ...values]) => ({ label, values })),
});
const bars = (title: string, ...items: [string, number][]): ExamFigure => ({
  kind: "bars",
  title,
  bars: items.map(([label, value]) => ({ label, value })),
});

function rw(sitting: string, items: RwItem[]): ExamQuestion[] {
  return items.map((item, index) => {
    const answer = (index * 3 + sitting.length) % 4;
    const choices = [...item.wrong];
    choices.splice(answer, 0, item.correct);
    return {
      id: `pp2-${sitting}-${item.type}-${index}`,
      section: "rw",
      skill: canonicalRwSkill(item.type),
      passage: item.passage,
      prompt: item.prompt,
      choices,
      answer: String(answer),
      explanation: item.explanation,
      difficulty: LEVEL[item.level],
      input: "choice",
      ...(item.figure ? { figure: item.figure } : {}),
      ...(item.underlinedText ? { underlinedText: item.underlinedText } : {}),
    };
  });
}

function math(sitting: string, items: MathItem[]): ExamQuestion[] {
  return items.map((item, index) => {
    const base = {
      id: `pp2-${sitting}-math-${index}`,
      section: "math" as const,
      skill: item.skill,
      passage: "",
      prompt: item.prompt,
      explanation: item.explanation,
      difficulty: LEVEL[item.level],
      ...(item.figure ? { figure: item.figure } : {}),
    };
    if (!item.wrong)
      return { ...base, choices: [], answer: item.correct, input: "number" as const };
    const answer = (index * 3 + sitting.length + 1) % 4;
    const choices = [...item.wrong];
    choices.splice(answer, 0, item.correct);
    return { ...base, choices, answer: String(answer), input: "choice" as const };
  });
}

const AUGUST_2025 = "august-2025";
const NOVEMBER_2025 = "november-2025";
const DECEMBER_2025 = "december-2025";
const JUNE_2026 = "june-2026";
const OCTOBER_2026 = "october-2026";
const NOVEMBER_2026 = "november-2026";

export const PAST_PAPER_ITEMS: Record<string, ExamQuestion[]> = {
  // August 2025: trap-dense English (overreaching choices, inference, transitions, chart evidence,
  // notes); Math with quadratics in context, similar triangles, a 3D surface area, unit conversion
  // and probability from a table, with wrong answers equal to intermediate values.
  [AUGUST_2025]: [
    ...rw(AUGUST_2025, [
      {
        type: "cross-text",
        level: "s",
        passage:
          "Text 1\nMarine chemists have long expected that as seawater absorbs carbon dioxide and becomes more acidic, corals will build their skeletons more slowly, because the water then holds fewer of the carbonate ions corals use. Laboratory experiments in which acidity is raised steadily have generally confirmed this: growth slows roughly in proportion to the drop in carbonate.\n\nText 2\nBiologist Tomasz Wierzba notes that tank experiments usually change acidity over a few weeks, whereas reefs experience the change over decades. His team found that some corals moved to naturally acidic waters near volcanic seeps grew at nearly normal rates after several years, apparently by concentrating carbonate inside their tissues. Not every species managed this, and those that did grew slowly while adjusting.",
        prompt:
          "Based on the texts, how would Wierzba (Text 2) most likely respond to the expectation described in Text 1?",
        correct:
          "By suggesting that it may overstate the long-term effect of acidity on some corals, since prolonged exposure can allow them to compensate",
        wrong: [
          "By arguing that acidity has no lasting effect on coral growth, since corals can adjust their internal chemistry to any change",
          "By agreeing that it describes every coral species, since even the corals that adjusted grew slowly at first",
          "By claiming that laboratory experiments measure carbonate rather than growth and so cannot test the expectation",
        ],
        explanation:
          "Wierzba's corals near the seeps grew at nearly normal rates after years of exposure, so the quick tank results may overstate long-term harm for some corals. He does not say acidity has no effect on any coral: some species failed to adjust. Nor does he call the tank experiments invalid.",
      },
      {
        type: "transition",
        level: "s",
        passage:
          "Archaeologists long dated the founding of the hilltop settlement to about 900 CE, relying on the styles of pottery found in its oldest layers. Radiocarbon dating of charred seeds from those same layers, ______ points to a founding nearly two centuries earlier.",
        prompt: TRANSITION,
        correct: "by contrast,",
        wrong: ["in other words,", "as a result,", "for instance,"],
        explanation:
          "The radiocarbon date conflicts with the date based on pottery, so a contrast is needed. The new date does not restate, follow from, or illustrate the old one.",
      },
      {
        type: "evidence-data",
        level: "s",
        figure: bars(
          "Average number of seeds per flower, by insects allowed to visit",
          ["All insects", 42],
          ["Bees only", 38],
          ["Flies only", 17],
          ["No insects", 4],
        ),
        passage:
          "Flies visit the flowers of a mountain wildflower more often than bees do, which led some botanists to assume that flies are its main pollinators. To test this, ecologist Ines Kahale covered flowers with mesh bags that admitted only certain insects and counted the seeds each flower produced. Kahale concluded that although flies visit the flower often, bees are responsible for most of its seed production.",
        prompt:
          "Which choice most effectively uses data from the graph to support Kahale's conclusion?",
        correct:
          "Flowers that only bees could visit produced 38 seeds on average, nearly as many as flowers open to all insects, while flowers that only flies could visit produced 17.",
        wrong: [
          "Flowers that no insects could visit produced 4 seeds on average, fewer than flowers in any other group.",
          "Flowers that only flies could visit produced 17 seeds on average, more than flowers that no insects could visit.",
          "Flowers open to all insects produced 42 seeds on average, more than flowers that only bees could visit.",
        ],
        explanation:
          "The conclusion compares bees with flies: bee-only flowers nearly match open flowers, while fly-only flowers produce far fewer seeds. The other choices state true values that do not compare the two insects' contributions.",
      },
      {
        type: "inference",
        level: "s",
        passage:
          "In the 1840s, several US states stopped paying interest on bonds they had sold to European investors. Historians have often argued that these defaults made it harder for all American borrowers to raise money in Europe for years afterward. Economist Rhea Matsuda examined the interest rates that European investors demanded on bonds issued by American railroad companies during the decade after the defaults. She found that companies based in states that had defaulted paid noticeably higher rates than similar companies in states that had kept paying, while rates for companies in states that had kept paying barely changed from their levels before the defaults. These findings suggest that ______",
        prompt: COMPLETES,
        correct:
          "European investors distinguished among American borrowers according to their state's record rather than penalizing all American borrowers alike.",
        wrong: [
          "the defaults had no effect on what any American railroad company paid to borrow money in Europe.",
          "railroad companies based in states that had defaulted were themselves more likely to stop paying their bonds.",
          "the defaults raised borrowing costs for American companies regardless of the state in which they were based.",
        ],
        explanation:
          "Rates rose only for companies in defaulting states, so investors judged borrowers by their state's record. The defaults did affect some companies, the companies' own reliability is never measured, and companies in other states saw no rise.",
      },
      {
        type: "synthesis",
        level: "s",
        passage:
          "While researching a topic, a student has taken the following notes:\n• Göbekli Tepe is an archaeological site in southeastern Türkiye.\n• Its builders arranged massive carved stone pillars in large circles.\n• The oldest structures there date to about 9500 BCE.\n• They were built by hunter-gatherers, before farming had begun in the region.\n• Researchers had assumed that monumental building required the settled communities that farming made possible.\n\nThe student wants to explain why the site surprised researchers.",
        prompt: NOTES,
        correct:
          "Göbekli Tepe's massive pillars were raised around 9500 BCE by hunter-gatherers, showing that monumental building began before the farming researchers had assumed it required.",
        wrong: [
          "Göbekli Tepe, an archaeological site in southeastern Türkiye, contains massive carved stone pillars arranged in large circles.",
          "The oldest structures at Göbekli Tepe, a site in southeastern Türkiye, date to about 9500 BCE.",
          "Researchers had assumed that monumental building required settled communities, such as those that farming made possible.",
        ],
        explanation:
          "Only this choice sets the builders and date against the earlier assumption, which is what made the site surprising. The others describe the site or the assumption alone.",
      },
    ]),
    ...math(AUGUST_2025, [
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "A closed box shaped like a right rectangular prism has a square base. The height of the box is 3 times the side length of the base, and the volume of the box is 192 cubic inches. What is the total surface area of the box, in square inches?",
        correct: "224",
        wrong: ["192", "208", "256"],
        explanation:
          "If the base has side s, the volume is s²(3s) = 3s³ = 192, so s³ = 64 and s = 4; the height is 12. The surface area is 2(4²) + 4(4)(12) = 32 + 192 = 224. The value 192 counts only the four sides, and 208 counts only one square face.",
      },
      {
        skill: "Problem-Solving and Data Analysis",
        level: "s",
        figure: table(
          "How students at a school get to school",
          ["Grade", "Walk", "Take the bus", "Total"],
          ["10th grade", 36, 64, 100],
          ["11th grade", 54, 46, 100],
          ["Total", 90, 110, 200],
        ),
        prompt:
          "The table summarizes how 200 students get to school. If one of the students who take the bus is selected at random, what is the probability that the student is in 11th grade?",
        correct: "23/55",
        wrong: ["23/50", "23/100", "3/5"],
        explanation:
          "Of the 110 students who take the bus, 46 are in 11th grade, so the probability is 46/110 = 23/55. Dividing by 100 or 200 uses the wrong group, and 3/5 is the share of walkers who are in 11th grade.",
      },
      {
        skill: "Algebra",
        level: "s",
        prompt:
          "A pump fills a tank at a constant rate of 0.8 liter per second. How many minutes will it take the pump to put 1,440 liters of water into the tank?",
        correct: "30",
        explanation:
          "The pump needs 1,440 ÷ 0.8 = 1,800 seconds, and 1,800 seconds is 1,800 ÷ 60 = 30 minutes.",
      },
      {
        skill: "Geometry and Trigonometry",
        level: "a",
        prompt:
          "In triangle ABC, point D lies on side AB and point E lies on side AC so that segment DE is parallel to side BC. If AD = 6, DB = 4, and the area of triangle ADE is 54, what is the area of quadrilateral DBCE?",
        correct: "96",
        explanation:
          "Triangles ADE and ABC are similar with ratio AD/AB = 6/10, so their areas have ratio 36/100. The area of ABC is 54 × 100/36 = 150, and the area of DBCE is 150 − 54 = 96.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "The height h, in feet, of a ball t seconds after it is thrown upward from a platform is given by h = −16t² + 32t + 48. How many seconds after it is thrown does the ball hit the ground?",
        correct: "3",
        wrong: ["1", "48", "64"],
        explanation:
          "The ball hits the ground when h = 0: −16(t² − 2t − 3) = −16(t − 3)(t + 1) = 0, so t = 3 (time cannot be negative). The value 1 is when the ball is highest, 64 is its greatest height, and 48 is the height of the platform.",
      },
    ]),
  ],

  // November 2025: Words in Context judged on connotation and scope, transitions that turn on
  // logic rather than tone, semicolons and apostrophes, table evidence; algebra-heavy Math.
  [NOVEMBER_2025]: [
    ...rw(NOVEMBER_2025, [
      {
        type: "words",
        level: "s",
        passage:
          "Linguist Amara Osei argues that the speed at which new slang spreads online has been ______: although a few new words travel widely within weeks, most remain confined for years to the small communities that coined them.",
        prompt: WORDS,
        correct: "overstated",
        wrong: ["underestimated", "misattributed", "standardized"],
        explanation:
          "Osei's evidence shows that most slang spreads slowly, so claims about its speed have been overstated. Underestimated reverses the point, and nothing suggests the speed was credited to the wrong source or made uniform.",
      },
      {
        type: "transition",
        level: "s",
        passage:
          "Many museums now invite visitors to handle replicas of fragile objects. Curators had worried that touching a replica would lessen visitors' interest in the original displayed behind glass. A study at three history museums found the reverse: visitors who handled a replica spent longer, not shorter, examining the original. ______ touching the copy seemed to draw attention to the real object rather than take its place.",
        prompt: TRANSITION,
        correct: "In other words,",
        wrong: ["However,", "Similarly,", "Even so,"],
        explanation:
          "The last sentence restates the study's finding in general terms, so a clarifying transition fits. It does not contrast with the finding or concede anything, and it is not a parallel second case.",
      },
      {
        type: "boundaries",
        level: "s",
        passage:
          "Developed at a university materials laboratory, the new aluminum alloy resists corrosion even in salt ______ engineers have therefore begun testing it in the hulls of small passenger ferries.",
        prompt: CONVENTIONS,
        correct: "water;",
        wrong: ["water,", "water", "water and,"],
        explanation:
          "Two independent clauses meet here, and a semicolon can join them. A comma alone creates a comma splice, no punctuation creates a run-on, and a comma after “and” is misplaced.",
      },
      {
        type: "form",
        level: "s",
        passage:
          "In the 1950s, two linguists traveled through the river valley recording elderly speakers of the local dialects. The ______ recordings, now digitized, preserve ways of speaking that are no longer heard in the region.",
        prompt: CONVENTIONS,
        correct: "linguists'",
        wrong: ["linguist's", "linguists", "linguists's"],
        explanation:
          "The recordings belong to two linguists, so the plural possessive linguists' is needed. Linguist's refers to one linguist, linguists is not possessive, and linguists's is not a standard form.",
      },
      {
        type: "evidence-data",
        level: "s",
        figure: table(
          "Strength retained by concrete after 500 freeze–thaw cycles",
          ["Mix", "Additive", "Strength retained (%)"],
          ["A", "None", 61],
          ["B", "Glass fiber", 74],
          ["C", "Recycled plastic fiber", 79],
          ["D", "Recycled plastic fiber, double amount", 80],
        ),
        passage:
          "Concrete in cold climates cracks as water inside it repeatedly freezes and thaws. Materials engineer Paulo Reyes tested whether fibers made from recycled plastic bottles could help. He claims that adding recycled plastic fiber makes concrete markedly more durable but that doubling the amount of fiber adds little further benefit.",
        prompt: "Which choice most effectively uses data from the table to support Reyes's claim?",
        correct:
          "Mix C retained 79% of its strength and Mix D retained 80%, compared with 61% for Mix A.",
        wrong: [
          "Mix B retained 74% of its strength, more than the 61% retained by Mix A.",
          "Mix D retained 80% of its strength, more than any other mix tested.",
          "Mix A retained 61% of its strength, less than any of the mixes with an additive.",
        ],
        explanation:
          "The claim has two parts: plastic fiber helps (79% versus 61%), and doubling it adds little (80% versus 79%). The other choices address glass fiber, only one mix, or only the mix with no additive.",
      },
    ]),
    ...math(NOVEMBER_2025, [
      {
        skill: "Algebra",
        level: "s",
        prompt:
          "In the xy-plane, line ℓ is defined by 3x − 4y = 12. Line m is perpendicular to line ℓ and passes through the point (6, 1). What is the y-coordinate of the y-intercept of line m?",
        correct: "9",
        wrong: ["−7", "−3", "1"],
        explanation:
          "Line ℓ has slope 3/4, so line m has slope −4/3. Then y − 1 = −(4/3)(x − 6) gives y = −(4/3)x + 9. Using slope 4/3 gives −7, and −3 is line ℓ's own y-intercept.",
      },
      {
        skill: "Algebra",
        level: "s",
        prompt:
          "6x − 9y = 15\n4x + ky = c\nIn the system of equations above, k and c are constants. If the system has infinitely many solutions, what is the value of k + c?",
        correct: "4",
        explanation:
          "The second equation must be 2/3 of the first: 4x − 6y = 10. So k = −6 and c = 10, and k + c = 4.",
      },
      {
        skill: "Problem-Solving and Data Analysis",
        level: "s",
        prompt:
          "The price of a jacket was increased by 25%. Later, the new price was decreased by p%, and the final price was 10% less than the original price. What is the value of p?",
        correct: "28",
        wrong: ["15", "25", "35"],
        explanation:
          "1.25(1 − p/100) = 0.90, so 1 − p/100 = 0.72 and p = 28. Subtracting the percents (25 + 10 = 35) treats the changes as if they applied to the same base.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "The function f is defined by f(x) = 2(x − 3)² − 5. What is the sum of all values of x for which f(x) = 27?",
        correct: "6",
        wrong: ["7", "8", "14"],
        explanation:
          "2(x − 3)² = 32, so (x − 3)² = 16 and x − 3 = ±4. The solutions are 7 and −1, whose sum is 6. The value 7 is only one of the solutions.",
      },
      {
        skill: "Algebra",
        level: "s",
        figure: table(
          "Values of the linear functions f and g",
          ["x", "f(x)", "g(x)"],
          ["0", 3, 21],
          ["2", 7, 17],
          ["4", 11, 13],
        ),
        prompt:
          "The table shows three values of each of the linear functions f and g. For what value of x does f(x) = g(x)?",
        correct: "4.5",
        wrong: ["4", "6", "12"],
        explanation:
          "From the table, f(x) = 2x + 3 and g(x) = 21 − 2x. Setting them equal gives 4x = 18, so x = 4.5. The value 12 is the common output, not the input.",
      },
    ]),
  ],

  // December 2025: Information and Ideas carries the hard items (inference, a demanding cross-text,
  // graph evidence), function of an underlined sentence, colon boundaries; Math with
  // find-the-constant items, exponential models, right-triangle trigonometry and wordy setups.
  [DECEMBER_2025]: [
    ...rw(DECEMBER_2025, [
      {
        type: "cross-text",
        level: "s",
        passage:
          "Text 1\nSome physicists propose that our universe is only one of a great many, each with its own physical constants. Critics object that because these other universes could never be observed, the proposal cannot be tested and therefore lies outside science altogether.\n\nText 2\nPhilosopher Lena Haraldsen points out that scientists routinely accept claims about things they cannot observe directly, such as conditions deep inside the Sun, when those claims follow from a theory that makes other predictions that can be checked. On this view, the important question is not whether the other universes can be seen but whether the theory that implies their existence can be tested in some other way.",
        prompt:
          "Based on the texts, how would Haraldsen (Text 2) most likely respond to the critics' objection in Text 1?",
        correct:
          "She would argue that a claim about something unobservable can still be scientific if it follows from a theory whose other predictions can be tested.",
        wrong: [
          "She would agree that the proposal lies outside science, because no theory that implies other universes has made a prediction that can be checked.",
          "She would argue that the other universes might one day be observed directly, just as conditions inside the Sun now can be.",
          "She would claim that the critics are wrong to require that a scientific theory make predictions that can be tested.",
        ],
        explanation:
          "Haraldsen shifts the test from observing the universes to testing the theory that implies them. She does not say such a theory has failed, that the universes will be observed (the Sun's interior is her example of something not observed), or that testability is unnecessary.",
      },
      {
        type: "structure",
        level: "s",
        passage:
          "Tardigrades, animals less than a millimeter long, can survive being dried out almost completely. As they lose water, their cells fill with a protein that forms a glassy gel around delicate molecules, holding them in place until water returns. Researchers once assumed that a sugar called trehalose did this work, as it does in some insects. Yet several tardigrade species make little or no trehalose, which led one team to search for, and eventually identify, the gel-forming protein.",
        underlinedText:
          "Researchers once assumed that a sugar called trehalose did this work, as it does in some insects.",
        prompt:
          "Which choice best describes the function of the underlined sentence in the text as a whole?",
        correct:
          "It presents an earlier explanation that the research described later in the text called into question.",
        wrong: [
          "It states the main finding of the research team discussed in the final sentence.",
          "It gives an example of how the gel-forming protein protects molecules in tardigrade cells.",
          "It explains why tardigrades survive drying in the same way that some insects do.",
        ],
        explanation:
          "The sentence gives the older trehalose explanation, and the next sentence shows why it failed for tardigrades, prompting the search that found the protein. It is not the team's finding, an example of the protein, or an account of how tardigrades actually survive.",
      },
      {
        type: "inference",
        level: "s",
        passage:
          "The seeds of many desert plants can wait in the soil for years before germinating. Ecologist Paulo Dantas buried seeds of a desert shrub at three depths and dug up samples each year for six years. Almost none of the seeds buried just below the surface survived more than two years, but over half of those buried 10 centimeters deep were still alive after six. Seeds at that depth, however, rarely germinated unless disturbances lifted them into the soil just below the surface. Dantas's findings therefore suggest that the shrub's long-term persistence in an area may depend on ______",
        prompt: COMPLETES,
        correct: "occasional events that bring deeply buried seeds closer to the surface.",
        wrong: [
          "seeds remaining just below the surface, where they germinate most readily.",
          "the shrub producing seeds that germinate within two years of reaching the ground.",
          "the soil remaining undisturbed so that buried seeds are not damaged.",
        ],
        explanation:
          "Only deep seeds survive for years, but they germinate only when the soil is disturbed, so persistence likely depends on disturbances that bring them up. Shallow seeds die quickly, and undisturbed soil would keep the surviving seeds from germinating.",
      },
      {
        type: "boundaries",
        level: "s",
        passage:
          "After months of careful measurements, the engineers found one cause of the footbridge's ______ steel cables that had slowly loosened over several decades of use.",
        prompt: CONVENTIONS,
        correct: "sway:",
        wrong: ["sway;", "sway", "sway, and"],
        explanation:
          "A colon can introduce the phrase that names the cause. A semicolon must join two independent clauses, and what follows is not one; no punctuation runs the noun phrase into the sentence, and “and” wrongly makes the phrase a second item.",
      },
      {
        type: "evidence-data",
        level: "s",
        figure: bars(
          "Average midday roof surface temperature in summer (°C)",
          ["Dark asphalt", 61],
          ["Gray concrete", 48],
          ["White coating", 34],
          ["Planted (green)", 33],
        ),
        passage:
          "Cities trying to reduce summer heat have encouraged building owners to cover their roofs with plants, which cool the surface as water evaporates from their leaves. Planted roofs, however, are expensive to install and maintain. Engineer Divya Raman argues that a reflective white coating, which costs a small fraction as much, cools a roof's surface nearly as well as planting it.",
        prompt:
          "Which choice most effectively uses data from the graph to support Raman's argument?",
        correct:
          "Roofs with a white coating averaged 34°C, only one degree warmer than planted roofs, which averaged 33°C.",
        wrong: [
          "Dark asphalt roofs averaged 61°C, the highest temperature of any roof type shown.",
          "Planted roofs averaged 33°C, a lower temperature than any other roof type shown.",
          "Gray concrete roofs averaged 48°C, which is 13 degrees cooler than dark asphalt roofs.",
        ],
        explanation:
          "Raman compares the white coating with planting, and the coating comes within one degree of the planted roof. The other choices are accurate but do not compare those two roof types.",
      },
    ]),
    ...math(DECEMBER_2025, [
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "The expression (2x + k)(x − 3) is equivalent to 2x² + bx − 15, where b and k are constants. What is the value of b?",
        correct: "-1",
        explanation:
          "The constant terms give −3k = −15, so k = 5. The x-terms give −6x + kx = −x, so b = −1.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "The amount of a medication in a patient's bloodstream decreases by 20% every 4 hours. The initial amount is 500 milligrams. Which equation gives the amount A, in milligrams, remaining t hours after the initial amount?",
        correct: "A = 500(0.8)^(t/4)",
        wrong: ["A = 500(0.8)^(4t)", "A = 500(0.2)^(t/4)", "A = 500(0.8)^t"],
        explanation:
          "Each 4-hour period keeps 80% of the amount, and t hours contain t/4 such periods. A base of 0.2 keeps only 20%, and the exponents 4t and t count the periods incorrectly.",
      },
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "In right triangle PQR, angle R is the right angle and sin P = 5/13. If QR = 20, what is the length of PQ?",
        correct: "52",
        wrong: ["39", "48", "65"],
        explanation:
          "Side QR is opposite angle P, so sin P = QR/PQ = 20/PQ = 5/13, giving PQ = 52. The value 48 is the length of PR.",
      },
      {
        skill: "Advanced Math",
        level: "a",
        prompt:
          "A landscaper models the cost C, in dollars, of a project that uses x square meters of stone with the equation C = x² − kx + 900, where k is a positive constant. For this model, there is exactly one value of x for which C = 500. What is the value of k?",
        correct: "40",
        wrong: ["20", "30", "60"],
        explanation:
          "Setting C = 500 gives x² − kx + 400 = 0. Exactly one solution means the discriminant is zero: k² − 1,600 = 0, so k = 40. Using 900 instead of 400 gives 60.",
      },
      {
        skill: "Algebra",
        level: "s",
        prompt:
          "A delivery company charges a fixed fee plus a constant rate per kilogram to ship a package. Shipping a 4-kilogram package costs $23, and shipping a 10-kilogram package costs $44. What is the fixed fee, in dollars?",
        correct: "9",
        explanation:
          "The rate is (44 − 23)/(10 − 4) = 3.5 dollars per kilogram. The fixed fee is 23 − 4(3.5) = 9 dollars.",
      },
    ]),
  ],

  // June 2026: idea-dense English Module 2 with close-call inference, contrast transitions and
  // notes questions on similarities; Math with circles and arcs, a cone, coefficient matching, a
  // discount-and-coupon chain and random selection versus assignment.
  [JUNE_2026]: [
    ...rw(JUNE_2026, [
      {
        type: "synthesis",
        level: "s",
        passage:
          "While researching a topic, a student has taken the following notes:\n• Mycorrhizal fungi form partnerships with the roots of most land plants.\n• Arbuscular mycorrhizal fungi grow into the cells of the roots they colonize.\n• Ectomycorrhizal fungi form a sheath around root tips without entering the root cells.\n• Both types supply plants with soil nutrients such as phosphorus.\n• In exchange, both types receive sugars that the plants produce.\n\nThe student wants to emphasize a similarity between the two types of fungi.",
        prompt: NOTES,
        correct:
          "Although they attach to roots differently, both arbuscular and ectomycorrhizal fungi supply plants with nutrients such as phosphorus in exchange for sugars.",
        wrong: [
          "Arbuscular mycorrhizal fungi grow into root cells, whereas ectomycorrhizal fungi form a sheath around root tips.",
          "Ectomycorrhizal fungi form a sheath around root tips without ever entering the cells of the roots.",
          "Mycorrhizal fungi form partnerships with most land plants, and some of them grow into root cells.",
        ],
        explanation:
          "Only this choice states what the two types share: the nutrient-for-sugar exchange. The others describe a difference or only one type.",
      },
      {
        type: "transition",
        level: "s",
        passage:
          "Researchers tracing labeled carbon through a forest confirmed that mature trees passed some carbon to nearby seedlings through the fungal networks linking their roots. ______ the seedlings obtained less than 2 percent of their carbon this way, far too little to explain how they survive in deep shade.",
        prompt: TRANSITION,
        correct: "However,",
        wrong: ["Thus,", "Similarly,", "For example,"],
        explanation:
          "The transfer was confirmed but turned out to be too small to matter, which qualifies the first sentence. The small amount does not follow from, parallel, or illustrate the confirmation.",
      },
      {
        type: "inference",
        level: "a",
        passage:
          "Astronomers estimate the ages of stars in a cluster by assuming that all of its stars formed at about the same time from the same cloud of gas. In one cluster, however, astronomer Keiko Arai identified two distinct groups of stars whose chemical compositions differ in a way that, according to current models, requires the gas from which one group formed to have been enriched by material from stars of the other group that had already died. If Arai's interpretation is correct, age estimates for this cluster that rely on the usual assumption may be ______",
        prompt: COMPLETES,
        correct: "misleading, because one group of its stars probably formed later than the other.",
        wrong: [
          "misleading, because all of the cluster's stars formed from gas with the same chemical composition.",
          "accurate, because a star's chemical composition does not affect how its age is estimated.",
          "misleading, because the stars that enriched the gas were older than any star in the cluster.",
        ],
        explanation:
          "If one group formed from gas enriched by stars that had already died, it formed later, which breaks the same-time assumption behind the estimates. The compositions differ, the text gives no basis for calling the estimates accurate, and the age of the earlier stars does not bear on the cluster's own stars.",
      },
      {
        type: "words",
        level: "s",
        passage:
          "The new bridge was meant to bring customers to both towns it connected, but its effect on their economies was ______: shops in the smaller town, rather than gaining customers, lost many of them to the larger town's markets.",
        prompt: WORDS,
        correct: "unexpected",
        wrong: ["negligible", "intended", "uniform"],
        explanation:
          "The bridge did the opposite of what was planned for the smaller town, so its effect was unexpected. It was not negligible, not intended, and not the same for both towns.",
      },
      {
        type: "central",
        level: "s",
        passage:
          "When a hillside city built an aerial cable-car line linking steep neighborhoods to its subway system, planners expected the main benefit to be shorter commutes. Surveys of residents before and after the line opened found that commutes did shorten, though by less than predicted, because many residents still had a long walk to the nearest station. The larger change was in where residents worked: the share holding jobs in the city center, previously a trip of an hour and a half, rose substantially. The line, it seems, mattered less for the trips people already made than for the trips it made possible.",
        prompt: "Which choice best states the main idea of the text?",
        correct:
          "The cable-car line's most important effect was enabling residents to take jobs that had been too far away, rather than shortening their existing commutes.",
        wrong: [
          "The cable-car line failed to shorten commutes because its stations were too far from residents' homes.",
          "The planners correctly predicted how the cable-car line would change residents' commutes.",
          "Residents of the hillside neighborhoods preferred jobs in the city center to jobs closer to home.",
        ],
        explanation:
          "The final sentence states the point: the line's value lay in the new trips it allowed. Commutes did shorten, the planners overestimated that effect, and the text says nothing about residents' preferences.",
      },
    ]),
    ...math(JUNE_2026, [
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "In a circle with center O, the length of arc AB is 6π and the measure of central angle AOB is 120°. What is the area of the circle?",
        correct: "81π",
        wrong: ["18π", "27π", "36π"],
        explanation:
          "A 120° arc is one-third of the circumference, so the circumference is 18π and the radius is 9. The area is π(9)² = 81π. The value 27π is the area of the sector, and 18π is the circumference.",
      },
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "A right circular cone has a height of 12 centimeters and a volume of 324π cubic centimeters. What is the radius of the base of the cone, in centimeters?",
        correct: "9",
        explanation: "The volume is (1/3)πr²(12) = 4πr² = 324π, so r² = 81 and r = 9.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "If (ax + 5)(2x − b) = 6x² + x − 15 for all values of x, where a and b are constants, what is the value of a + b?",
        correct: "6",
        explanation:
          "Matching the x² terms gives 2a = 6, so a = 3. Matching the constants gives −5b = −15, so b = 3. The x-terms check: −ab + 10 = −9 + 10 = 1. So a + b = 6.",
      },
      {
        skill: "Problem-Solving and Data Analysis",
        level: "s",
        prompt:
          "A store marks down a $160 coat by 30%. A customer uses a coupon for $12 off the sale price and then pays a 5% sales tax on the amount after the coupon. How much does the customer pay?",
        correct: "$105.00",
        wrong: ["$100.00", "$108.78", "$117.60"],
        explanation:
          "The sale price is 160(0.70) = 112 dollars, the coupon brings it to 100 dollars, and tax makes it 100(1.05) = 105 dollars. Applying the coupon before the markdown gives $108.78, and skipping the coupon gives $117.60.",
      },
      {
        skill: "Problem-Solving and Data Analysis",
        level: "s",
        prompt:
          "A researcher randomly selected 300 people from a city's list of registered voters and then randomly assigned half of them to receive a reminder text message before an election. The other half received no message. Voter turnout was higher among the people who received the message. Which conclusion is best supported by the study?",
        correct:
          "Receiving the reminder message is likely to increase turnout among the city's registered voters.",
        wrong: [
          "Receiving the reminder message is likely to increase turnout among all adults in the country.",
          "The message caused higher turnout, but the result cannot be applied to the city's registered voters.",
          "No conclusion about cause and effect is possible because the people were not randomly selected.",
        ],
        explanation:
          "Random assignment supports a cause-and-effect conclusion, and random selection from the city's voter list lets it apply to that population, but not to all adults in the country.",
      },
    ]),
  ],

  // October 2026: Words in Context from plain to hard Latinate, data questions in a row, hard
  // boundaries between independent clauses, few notes questions; geometry-heavy Math with circle
  // tangents, sums of solutions, exponential cooling and 30-60-90 triangles.
  [OCTOBER_2026]: [
    ...rw(OCTOBER_2026, [
      {
        type: "words",
        level: "s",
        passage:
          "Cover crops are often promoted as a way to store more carbon in farm soils, but soil scientist Hana Brodsky cautions that the evidence for large gains remains ______: most studies have lasted only a few years and have measured only the top few centimeters of soil, where carbon levels change most readily.",
        prompt: WORDS,
        correct: "provisional",
        wrong: ["conclusive", "redundant", "ubiquitous"],
        explanation:
          "Short studies of shallow soil give only tentative evidence, so provisional fits. Conclusive is the opposite, and nothing suggests the evidence is unnecessary or everywhere.",
      },
      {
        type: "boundaries",
        level: "s",
        passage:
          "In tropical forests, many rare tree species grow clustered along ______ the seeds of such species are often carried by floodwater rather than by animals.",
        prompt: CONVENTIONS,
        correct: "rivers;",
        wrong: ["rivers,", "rivers", "rivers, which"],
        explanation:
          "Both parts are independent clauses, so a semicolon is needed. A comma alone is a comma splice, no punctuation is a run-on, and “which” leaves the second part without a working clause.",
      },
      {
        type: "evidence-data",
        level: "s",
        figure: table(
          "Land use and grazing on three types of land",
          [
            "Land type",
            "Land needed per gigawatt-hour of electricity each year (hectares)",
            "Sheep supported per hectare",
          ],
          ["Solar panels only", "1.5", "0"],
          ["Solar panels raised over pasture", "1.8", "4.2"],
          ["Pasture only", "none", "5.0"],
        ),
        passage:
          "Solar farms need large amounts of open land, which can put them in competition with agriculture. Some farmers now mount solar panels high enough for sheep to graze beneath them. Agricultural economist Tomás Lindqvist argues that this arrangement lets land produce electricity and food together while needing only a little more land per unit of electricity than a solar farm alone.",
        prompt:
          "Which choice most effectively uses data from the table to support Lindqvist's argument?",
        correct:
          "Panels over pasture needed 1.8 hectares per gigawatt-hour, only slightly more than the 1.5 needed by panels alone, while supporting 4.2 sheep per hectare.",
        wrong: [
          "Pasture alone supported 5.0 sheep per hectare, more than land with solar panels raised over it.",
          "Panels alone supported no sheep, while panels raised over pasture supported 4.2 sheep per hectare.",
          "Panels alone needed 1.5 hectares per gigawatt-hour, less than panels raised over pasture needed.",
        ],
        explanation:
          "The argument has two parts, food and electricity together, and only a small increase in land, and only this choice gives both. The others give one part or a comparison that cuts against the argument.",
      },
      {
        type: "evidence-data",
        level: "s",
        figure: bars(
          "Typical rate of sediment buildup (millimeters per 1,000 years)",
          ["River delta", 2000],
          ["Continental shelf", 300],
          ["Continental slope", 120],
          ["Deep-ocean plain", 3],
        ),
        passage:
          "Fine particles settle to the seafloor everywhere, but at very different rates. Geologist Amaka Eze notes that this makes some places far more useful than others for studying Earth's distant past. She argues that because sediment far from land builds up so slowly, a core only a few meters long drilled there can record millions of years.",
        prompt: "Which choice most effectively uses data from the graph to support Eze's argument?",
        correct:
          "Sediment on the deep-ocean plain built up at about 3 millimeters per 1,000 years, compared with 300 on the continental shelf.",
        wrong: [
          "Sediment in river deltas built up at about 2,000 millimeters per 1,000 years, the fastest rate shown.",
          "Sediment on the continental slope built up at about 120 millimeters per 1,000 years, slower than on the shelf.",
          "Sediment on the continental shelf built up at about 300 millimeters per 1,000 years, faster than on the slope.",
        ],
        explanation:
          "At 3 millimeters per 1,000 years, one meter takes over 300,000 years, so a few meters span millions, and the deep plain is the setting far from land. The other choices describe sediment near land.",
      },
      {
        type: "structure",
        level: "s",
        passage:
          "Marie Taglioni's 1832 performance in La Sylphide is often credited with making dancing on the tips of the toes central to ballet. Her slippers, however, were soft satin reinforced only by darning, so she could rise onto her toes only briefly. The stiff, boxed toe that lets later dancers balance on pointe through long passages developed gradually over the following decades, as shoemakers experimented with glue and layered fabric. Much of what audiences now picture as Taglioni's art, in other words, depends on technology she never used.",
        prompt: "Which choice best describes the overall structure of the text?",
        correct:
          "It identifies a dancer credited with an innovation, describes a limitation she faced, and then explains how later developments shaped the form the innovation now takes.",
        wrong: [
          "It describes a famous performance, presents criticism of it, and then argues that the dancer's reputation is undeserved.",
          "It explains how a type of shoe was invented and then describes the first performance in which the shoe was worn.",
          "It compares two dancers' techniques and then explains why audiences came to prefer one of them.",
        ],
        explanation:
          "The text moves from Taglioni's credited innovation, to the limit of her slippers, to the later shoe technology behind today's pointe work. It offers no criticism, the performance came before the shoe, and only one dancer is discussed.",
      },
    ]),
    ...math(OCTOBER_2026, [
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "In the xy-plane, the circle (x − 2)² + (y + 1)² = 25 has a tangent line at the point (5, 3). What is the slope of the tangent line?",
        correct: "−3/4",
        wrong: ["−4/3", "3/4", "4/3"],
        explanation:
          "The radius from the center (2, −1) to (5, 3) has slope 4/3. A tangent is perpendicular to the radius, so its slope is −3/4. The value 4/3 is the slope of the radius itself.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt: "What is the sum of the solutions to 3x² − 21x + 10 = 0?",
        correct: "7",
        explanation:
          "For ax² + bx + c = 0, the solutions sum to −b/a = 21/3 = 7. (The discriminant 441 − 120 is positive, so there are two real solutions.)",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "A cup of tea is poured at 90°C in a room kept at 20°C. The difference between the tea's temperature and the room's temperature decreases by 15% every 5 minutes. Which expression gives the temperature of the tea, in °C, t minutes after it is poured?",
        correct: "20 + 70(0.85)^(t/5)",
        wrong: ["90(0.85)^(t/5)", "20 + 90(0.85)^(t/5)", "20 + 70(0.15)^(t/5)"],
        explanation:
          "The difference starts at 90 − 20 = 70 degrees and keeps 85% of its value every 5 minutes, so it is 70(0.85)^(t/5); add the room temperature back. The other choices decay the whole temperature, start from 90, or keep only 15%.",
      },
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "In triangle ABC, angle B measures 90°, angle A measures 30°, and BC = 7. What is the length of AC?",
        correct: "14",
        explanation:
          "In a 30°-60°-90° triangle, the side opposite the 30° angle is half the hypotenuse. Side BC is opposite angle A, so AC = 2(7) = 14.",
      },
      {
        skill: "Problem-Solving and Data Analysis",
        level: "s",
        prompt:
          "A data set of 9 numbers has a mean of 40. When the number 76 is removed from the data set, what is the mean of the remaining 8 numbers?",
        correct: "35.5",
        wrong: ["31.6", "36", "44.5"],
        explanation:
          "The 9 numbers sum to 9(40) = 360. Removing 76 leaves 284, and 284 ÷ 8 = 35.5. Dividing by 9 instead of 8 gives about 31.6.",
      },
    ]),
  ],

  // November 2026: technology-and-society passages, a graph weighed against two hypotheses,
  // abstract vocabulary and phrases ending in a preposition, concession transitions, modifiers;
  // Math with solids, statements to judge, coordinate shapes, a quadratic given as a table and
  // a histogram.
  [NOVEMBER_2026]: [
    ...rw(NOVEMBER_2026, [
      {
        type: "evidence-data",
        level: "a",
        figure: table(
          "Number of land bird species on four islands",
          ["Island", "Area (km²)", "Distance from mainland (km)", "Bird species"],
          ["A", 50, 10, 42],
          ["B", 50, 80, 25],
          ["C", 200, 10, 61],
          ["D", 200, 80, 40],
        ),
        passage:
          "Ecologists have offered two explanations for why some islands hold more species of birds than others. According to the first, islands farther from the mainland have fewer species because fewer birds manage to reach them. According to the second, only an island's area matters, because larger islands offer more kinds of habitat. A team counted land bird species on four islands in the same region.",
        prompt:
          "Which choice best describes data from the table that support the first explanation over the second?",
        correct:
          "Islands A and B have the same area, but Island A, 10 kilometers from the mainland, has 42 species, while Island B, 80 kilometers away, has 25.",
        wrong: [
          "Island C, one of the two largest islands and one of the two nearest the mainland, has 61 species, the most of any island.",
          "Islands A and C are the same distance from the mainland, but Island C, which is larger, has 61 species while Island A has 42.",
          "Island B has 25 species of land birds, the fewest of the four islands the team surveyed.",
        ],
        explanation:
          "Comparing islands of equal area isolates distance, and the nearer island has more species, which the area-only explanation cannot account for. The isolated count for Island C does not hold either area or distance constant, A and C show an effect of area, and B's count alone compares nothing.",
      },
      {
        type: "synthesis",
        level: "s",
        passage:
          "While researching a topic, a student has taken the following notes:\n• Researchers surveyed 2,000 adults about artificial intelligence (AI) tools.\n• 61% said they had used an AI tool in the past month.\n• Of those who had used one, 48% said they trusted its answers “somewhat” or “a lot.”\n• Of those who had not used one, 22% said the same.\n• The researchers noted that the survey could not show whether using the tools increases trust or whether more trusting people are more likely to use them.\n\nThe student wants to present the survey's main finding while acknowledging its limitation.",
        prompt: NOTES,
        correct:
          "Respondents who had used an AI tool were more than twice as likely to trust its answers as those who had not, though the survey could not establish whether use increases trust.",
        wrong: [
          "Of 2,000 adults surveyed, 61% had used an AI tool in the past month, and 48% of them trusted its answers at least somewhat.",
          "Using AI tools makes people trust them more: 48% of users trusted the tools' answers, compared with 22% of nonusers.",
          "The researchers noted that their survey could not show whether using AI tools increases people's trust in them.",
        ],
        explanation:
          "This choice gives the comparison (48% versus 22%) and the stated limit on interpreting it. One choice omits the comparison, one claims the cause the survey could not show, and one gives only the limitation.",
      },
      {
        type: "transition",
        level: "s",
        passage:
          "Insurance companies have begun offering lower premiums to drivers who agree to let a device record how they drive. Drivers who join these programs do file fewer claims than other drivers. ______ this does not show that the devices make anyone drive more carefully: careful drivers may simply be the ones most willing to be monitored.",
        prompt: TRANSITION,
        correct: "Even so,",
        wrong: ["As a result,", "Likewise,", "For instance,"],
        explanation:
          "The sentence grants the fact about fewer claims but denies the conclusion it seems to support, a concession. Nothing follows as a result, and the sentence is not a parallel case or an example.",
      },
      {
        type: "form",
        level: "s",
        passage:
          "Stainless steel owes its resistance to rust to the chromium it contains. Examining samples of the steel under an electron microscope, ______ on the metal's surface that protected it from rust.",
        prompt: CONVENTIONS,
        correct: "the researchers found that chromium had formed a thin film",
        wrong: [
          "a thin film formed by chromium was found by the researchers",
          "chromium, the researchers found, had formed a thin film",
          "the formation of a thin film of chromium was found by the researchers",
        ],
        explanation:
          "The opening phrase describes who examined the samples, so the researchers must come right after the comma. Otherwise a film, chromium, or the formation would be doing the examining.",
      },
      {
        type: "words",
        level: "a",
        passage:
          "The founders of the weaving cooperative insisted that its commercial success was ______ its purpose: they valued the sales chiefly because they kept traditional techniques in daily use, not as an end in themselves.",
        prompt: WORDS,
        correct: "subordinate to",
        wrong: ["unrelated to", "inimical to", "tantamount to"],
        explanation:
          "The founders value sales as a means of preserving techniques rather than as the main goal, so commercial success is subordinate to that purpose. Unrelated denies the stated connection, inimical means harmful, and tantamount means equivalent.",
      },
    ]),
    ...math(NOVEMBER_2026, [
      {
        skill: "Geometry and Trigonometry",
        level: "a",
        prompt:
          "A right square pyramid has a base edge of 6 meters. The distance from the top of the pyramid to the midpoint of one edge of the base is 5 meters. What is the volume of the pyramid, in cubic meters?",
        correct: "48",
        wrong: ["60", "144", "180"],
        explanation:
          "The height, half the base edge and the 5-meter slant height form a right triangle, so the height is √(5² − 3²) = 4. The volume is (1/3)(6²)(4) = 48. Using 5 as the height gives 60, and leaving out the 1/3 gives 144.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        prompt:
          "The function f is defined by f(x) = −(x − 4)² + 9. Which of the following statements must be true?\nI. The maximum value of f is 9.\nII. f(1) = f(7)\nIII. The graph of y = f(x) in the xy-plane has a y-intercept of 9.",
        correct: "I and II only",
        wrong: ["I only", "II and III only", "I, II, and III"],
        explanation:
          "Statement I is true because the negated squared term is never positive. Statement II is true because 1 and 7 are the same distance from 4 (both values are 0). Statement III is false: f(0) = −16 + 9 = −7.",
      },
      {
        skill: "Geometry and Trigonometry",
        level: "s",
        prompt:
          "In the xy-plane, the points A(−2, 1), B(4, 1), and C(4, 6) are three vertices of rectangle ABCD. What is the area of the rectangle?",
        correct: "30",
        explanation:
          "Side AB runs from x = −2 to x = 4, a length of 6, and side BC runs from y = 1 to y = 6, a length of 5. The area is 6 × 5 = 30.",
      },
      {
        skill: "Advanced Math",
        level: "s",
        figure: table(
          "Values of the quadratic function f",
          ["x", "f(x)"],
          ["1", 7],
          ["2", 1],
          ["3", -1],
          ["4", 1],
          ["5", 7],
        ),
        prompt:
          "The table shows values of the quadratic function f. The function g is defined by g(x) = f(x + 2) − 4. What is the minimum value of g(x)?",
        correct: "-5",
        explanation:
          "The table is symmetric about x = 3, so the minimum of f is f(3) = −1. Shifting left by 2 does not change the minimum value, and subtracting 4 lowers it to −5.",
      },
      {
        skill: "Problem-Solving and Data Analysis",
        level: "s",
        figure: bars(
          "Hours 30 students spent on a project",
          ["0–4", 6],
          ["5–9", 11],
          ["10–14", 9],
          ["15–19", 4],
        ),
        prompt:
          "The histogram shows how many hours each of 30 students spent on a project. Which interval contains the median number of hours?",
        correct: "5–9",
        wrong: ["0–4", "10–14", "15–19"],
        explanation:
          "The median of 30 values is the average of the 15th and 16th values. The first interval holds the 1st to 6th values and the second holds the 7th to 17th, so the median falls in 5–9.",
      },
    ]),
  ],
};
