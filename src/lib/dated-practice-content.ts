import type { ExamQuestion } from "./exam-bank";

export const DATED_PRACTICE_NOTICE =
  "Unofficial practice test · Original questions modeled on what test-takers reported about this sitting. Not the official test, and not affiliated with College Board.";

export const DATED_PRACTICE_FORMS = [
  {
    id: "august-2025",
    date: "August 2025",
    base: 527,
    focus:
      "Hard Module 2 English: inference, transitions, chart evidence. Math: quadratics, similar triangles, 3D surface area.",
  },
  {
    id: "november-2025",
    date: "November 2025",
    base: 538,
    focus:
      "Vocabulary judged on shades of meaning, logic-based transitions. Math: algebra chains, systems and percent.",
  },
  {
    id: "december-2025",
    date: "December 2025",
    base: 559,
    focus:
      "Inference, cross-text and graph evidence. Math: find-the-constant problems, exponentials, trigonometry.",
  },
  {
    id: "june-2026",
    date: "June 2026",
    base: 577,
    focus:
      "Dense passages and close-call inferences. Math: circles, solids, coefficient matching, percent chains.",
  },
  {
    id: "october-2026",
    date: "October 2026",
    base: 595,
    focus:
      "Hard vocabulary and back-to-back data questions. Math: circle tangents, exponential models, special triangles.",
  },
  {
    id: "november-2026",
    date: "November 2026",
    base: 619,
    focus:
      "Technology-and-society passages, competing hypotheses. Math: solids, statements to judge, shifted functions.",
  },
] as const;

export const DECEMBER_FORECAST_FORM = {
  id: "december-2026",
  date: "December 2026",
  base: 608,
  focus:
    "Evidence and vocabulary in context, nonlinear equations, systems, data tables, and geometry.",
} as const;
export const TIMED_DATED_FORMS = [...DATED_PRACTICE_FORMS, DECEMBER_FORECAST_FORM] as const;
type PracticeForm = (typeof TIMED_DATED_FORMS)[number];
export type DatedFormId = PracticeForm["id"];
export const datedFormTitle = (form: PracticeForm) =>
  form.id === DECEMBER_FORECAST_FORM.id
    ? "December 2026 SAT Forecast"
    : form.date + " SAT practice test";
/** Titles saved with attempts before the second editions, still counted as timed tests. */
export const LEGACY_DATED_TITLES = TIMED_DATED_FORMS.map((form) => form.date + "(original)Int");

export const datedFormNotice = (form: PracticeForm) =>
  form.id === DECEMBER_FORECAST_FORM.id
    ? "Free unofficial practice for December 5, 2026, modeled on College Board's published SAT format and recent test-taker reports. All questions are original; it does not predict or reproduce actual test questions. Not affiliated with or endorsed by College Board. SAT is a trademark of College Board."
    : DATED_PRACTICE_NOTICE;

type ReadingSpec = [
  passage: string,
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  explanation: string,
];
const reading: ReadingSpec[][] = [
  [
    [
      "A photographer described the records of an abandoned orchard as unusually ______. They contained the weight of each basket taken to market, the route each wagon used, and even the hours when the gates stood open. The archive allowed historians to study choices that broader harvest reports had overlooked.",
      "Which choice completes the text with the most logical and precise word?",
      "granular",
      ["fragile", "tentative", "ornamental"],
      "Granular means detailed at a fine level. The series of precise records supports that meaning.",
    ],
    [
      "Researchers found that the first water drawn from unused drinking fountains had more copper than water drawn later. An initial explanation attributed the difference entirely to the age of the pipes. The team then compared pairs of fountains of the same age. Even within a pair, concentrations were higher when the water had remained in the pipes longer. The team cautions that both age and time spent in the pipe can influence copper concentration.",
      "Which inference is best supported by the text?",
      "Pipe age alone is insufficient to explain the difference observed among the fountains.",
      [
        "Old pipes release less copper when water sits in them overnight.",
        "Fountains of the same age release identical amounts of copper.",
        "The researchers established that pipe age was unrelated to copper concentration.",
      ],
      "The comparison held pipe age constant while the concentration still varied with time in the pipes.",
    ],
  ],
  [
    [
      "Some early illustrations of sea grass omit the small growths on its blades. A recent review calls that omission ______ rather than accidental. In two notebooks, the artists drew the growths first, then erased them as they prepared illustrations whose stated purpose was to show the general shape of the leaf.",
      "Which choice completes the text with the most logical and precise word?",
      "deliberate",
      ["sporadic", "impartial", "inconclusive"],
      "The notebooks show a decision to remove details that had initially been drawn.",
    ],
    [
      "Text 1\nA professor argues that publishing an author's working notes lets readers trace the ideas that led to a finished work. His study compares notes and final chapters and finds that several influential arguments first appear in the notes.\n\nText 2\nA historian working with sailors' memoirs observes that surviving notebooks disproportionately preserve plans that were never acted upon. Editors, she suggests, should avoid treating the order in which ideas appear in extant notebooks as a complete record of the writing process.",
      "How would the historian in Text 2 most likely respond to the professor's argument?",
      "She would accept that notebooks can reveal stages of writing while cautioning that survival biases limit the record.",
      [
        "She would claim the professor reversed the chronological order of the notes and the chapters.",
        "She would argue that authors consistently discard their earliest and least developed ideas.",
        "She would advise editors to rely entirely on the final chapters when studying how an author wrote.",
      ],
      "Text 2 offers a qualification about which evidence survives. It leaves room for the historical usefulness described by Text 1.",
    ],
  ],
  [
    [
      "The architects expected the station's unusual roof to be unpopular. Yet surveys showed support even among residents who disliked its shape. For those residents, approval proved ______ on whether the roof kept the platforms cooler in the afternoon, an effect that was easy to observe in the summer.",
      "Which choice completes the text with the most logical and precise word?",
      "contingent",
      ["uniform", "inaccessible", "incidental"],
      "The residents' approval depended on how the roof performed.",
    ],
    [
      "In a novel, Mira receives a letter inviting her to revisit the town where she grew up. After replacing it in its envelope, she gathers postcards to remind herself of the old town. The more she looks, the less certain she becomes about which scenes correspond to actual memories. Finally she turns over a postcard and reads the plain date stamped on it. That is the one detail she decides to give her aunt when she writes back.",
      "What is the main function of the stamped date in the text?",
      "It gives Mira a detail she can rely on after becoming uncertain about her memories.",
      [
        "It reveals that one of the cards was written by the aunt who sent the invitation.",
        "It shows that Mira intends to write to people who still live in the town.",
        "It confirms that the scenery on the postcards has changed since Mira left.",
      ],
      "The stamped date is a verifiable detail that Mira chooses to use in her reply.",
    ],
  ],
  [
    [
      "An early archive guide identifies the dates on a set of photographic plates as their production dates. A later comparison with shipping records ______ that assumption: several plates were shipped before the dates marked on them, so the marks are more likely to indicate when the plates were cataloged.",
      "Which choice completes the text with the most logical and precise word?",
      "undermines",
      ["duplicates", "codifies", "forecasts"],
      "A plate cannot be shipped before it exists. The new finding weakens the original interpretation.",
    ],
    [
      "Instrument makers observed that a wooden panel produced a louder tone after drying for several weeks. Since the panel also became lighter, some attributed the effect to mass. In a follow-up trial, the researchers made two panels of the same mass but from wood dried for different lengths of time. They struck each with the same force and measured the resulting sound. The panel made with the longer-dried wood was noticeably louder.",
      "Which claim is best supported by the follow-up trial?",
      "A factor associated with drying can influence loudness even when panel mass is held constant.",
      [
        "Drying affects loudness solely because it reduces a panel's mass.",
        "The sound became louder because the researchers increased the force of the strike.",
        "Wooden panels of the same mass always produce the same sound.",
      ],
      "With mass and strike force controlled, the panels still differed in loudness.",
    ],
  ],
  [
    [
      "Although the public announcement describes the decision as final, internal memoranda are more ______. They outline multiple possible locations and condition the project's approval on completion of a flood study.",
      "Which choice completes the text with the most logical and precise word?",
      "provisional",
      ["unanimous", "redundant", "categorical"],
      "Provisional means subject to revision. The decision still depends on a study.",
    ],
    [
      "Text 1\nA landscape architect maintains that a plaza with movable seating adapts better to unexpected gatherings than one with fixed benches. During a four-week observation, visitors repeatedly rearranged chairs to make space for groups.\n\nText 2\nAn accessibility researcher notes that arrangements left by one group can obstruct a path for the next. Her team compared two plazas with movable furniture and found fewer obstructions where paths had a clearly marked border.",
      "Which statement best describes how Text 2 relates to Text 1?",
      "It identifies a condition that can affect how well the movable-seating design serves successive groups of users.",
      [
        "It argues that temporary gatherings happen more often when seating is fixed.",
        "It attributes the gatherings described in Text 1 to the marked borders.",
        "It shows that movable furniture produces the same result in every type of plaza.",
      ],
      "Text 2 qualifies Text 1's flexibility benefit by showing the relevance of keeping paths identifiable and clear.",
    ],
  ],
  [
    [
      "An ornithologist argues that the absence of a call on a recording is not ______ evidence that a species was absent. Dense leaves and rainfall can absorb or mask sound, and recorders placed only a short distance apart sometimes capture different sets of calls.",
      "Which choice completes the text with the most logical and precise word?",
      "conclusive",
      ["anecdotal", "superficial", "sporadic"],
      "The evidence does not settle whether a species was present, since the recorder may fail to capture calls.",
    ],
    [
      "A team compared artificial nesting boxes painted blue with boxes made of bare wood. More birds used the painted boxes. In a second experiment, the researchers put the same paint in a natural wood color on a new set of boxes and matched each to a blue box of the same size and location. The two painted colors were then used at similar rates. Measurements also showed that both painted surfaces shed rain more effectively than bare wood.",
      "Which conclusion is most strongly supported by the experiments?",
      "A property shared by both painted surfaces may help explain why birds more often used painted boxes.",
      [
        "Birds prefer blue over every other color when box location is held constant.",
        "A blue box sheds more rain than a wood-colored box with the same coating.",
        "The first experiment isolated color from all other differences between the boxes.",
      ],
      "The second experiment found similar usage across colors when both boxes were painted, and both coatings shared a measured property.",
    ],
  ],
  [
    [
      "When municipal workers digitized a collection of street maps, they noticed that several unnamed paths appeared in only one edition. A surveyor argued that these paths were too ______ to use as evidence of permanent roads. Some were routes across open ground that disappeared when building began the following year.",
      "Which choice completes the text with the most logical and precise word?",
      "transient",
      ["prominent", "redundant", "uniform"],
      "Transient means temporary. The paths disappeared as the land was developed.",
    ],
    [
      "Text 1\nA research team studying the speed of small sailing robots tested three hull designs. The team found that the narrowest hull was fastest in a tank and recommended it for use on calm lakes.\n\nText 2\nAnother team tested the same designs outdoors. On calm mornings the narrow hull was also fastest, but gusts repeatedly forced it off course. Over an entire afternoon, the wider hull completed more laps.",
      "How would the researchers in Text 2 most likely respond to the recommendation in Text 1?",
      "They would agree for calm conditions while explaining why a wider hull may be better when the wind varies.",
      [
        "They would dismiss the tank measurements because the narrow hull was slower on calm mornings.",
        "They would argue that the narrow hull can complete more laps because gusts increase its speed.",
        "They would conclude that the tank tests included the same range of wind conditions as the outdoor tests.",
      ],
      "Text 2 confirms the narrow hull's advantage in calm conditions and shows a wider hull performing better over a windier period.",
    ],
  ],
];

export function datedReading(index: number): ExamQuestion[] {
  return reading[index]!.map(([passage, prompt, correct, wrong, explanation], item) => {
    const answer = (index + item * 3) % 4;
    const choices = [...wrong];
    choices.splice(answer, 0, correct);
    return {
      id: "dated-rw-" + index + "-" + item,
      section: "rw",
      skill:
        item === 0
          ? "Words in Context"
          : index === 1 || index === 4 || index === 6
            ? "Cross-Text Connections"
            : index === 2
              ? "Text Structure and Purpose"
              : "Inferences",
      passage,
      prompt,
      choices,
      answer: String(answer),
      explanation,
      difficulty: "advanced",
      input: "choice",
    };
  });
}

export function datedMath(index: number): ExamQuestion[] {
  const s = index + 2;
  const medium = index % 2 === 0 ? "kiln" : "pump";
  const drafts: {
    skill: ExamQuestion["skill"];
    prompt: string;
    answer: string;
    explanation: string;
    figure?: ExamQuestion["figure"];
    distractors?: string[];
  }[] = [
    {
      skill: "Geometry and Trigonometry",
      prompt:
        "A right triangle has legs of lengths " +
        5 * s +
        " and " +
        12 * s +
        ". A square is placed in the triangle with two sides along the legs and one vertex on the hypotenuse. What is the area of the square?",
      answer: String(3600 * s * s) + "/289",
      explanation:
        "Place the right angle at the origin. The hypotenuse has equation x/" +
        12 * s +
        " + y/" +
        5 * s +
        " = 1. At (t, t), the side length t is " +
        60 * s +
        "/17. Squaring gives the area.",
      figure: { kind: "inscribed-square", vertical: 5 * s, base: 12 * s },
      distractors: [String(60 * s) + "/17", String(30 * s * s), String(144 * s * s) + "/25"],
    },
    {
      skill: "Advanced Math",
      prompt:
        "For a positive constant k, the equation (x − " +
        (s + 1) +
        ")² = k(x − " +
        (s + 1 + 2 * s) +
        ") has exactly one real solution. What is that solution?",
      answer: String(s + 1 + 4 * s),
      explanation:
        "Set t = x − " +
        (s + 1) +
        ". The equation becomes t² − kt + " +
        2 * s +
        "k = 0. The discriminant is k(k − " +
        8 * s +
        "), so the positive k is " +
        8 * s +
        ". The repeated t is " +
        4 * s +
        ". Add " +
        (s + 1) +
        " to get x.",
    },
    {
      skill: "Algebra",
      prompt:
        "Two delivery firms charge a flat fee plus a rate per kilometer. Their charges agree at " +
        7 * s +
        " kilometers. At " +
        11 * s +
        " kilometers, the first firm charges $" +
        12 * s +
        " more than the second. At " +
        4 * s +
        " kilometers, how many dollars more does the second firm charge than the first?",
      answer: String(9 * s),
      explanation:
        "The difference is linear with slope " +
        12 * s +
        "/" +
        4 * s +
        " = 3. The shorter trip is " +
        3 * s +
        " kilometers before the break-even distance, so the first firm charges $" +
        9 * s +
        " less.",
      distractors: [String(3 * s), String(12 * s), String(21 * s)],
    },
    {
      skill: "Problem-Solving and Data Analysis",
      prompt:
        "A lab tested two settings on a " +
        medium +
        ". The first group of " +
        6 * s +
        " runs had a mean duration of " +
        (8 + s) +
        " minutes. The second group of " +
        4 * s +
        " runs had a mean duration of " +
        (18 + s) +
        " minutes. The second group adds one run with duration " +
        (28 + s) +
        " minutes. What is the new mean for all runs combined?",
      answer: String(6 * s * (8 + s) + 4 * s * (18 + s) + 28 + s) + "/" + (10 * s + 1),
      explanation:
        "Multiply each original mean by its count, then add the new observation. Divide that combined total by " +
        (10 * s + 1) +
        ".",
    },
    {
      skill: "Advanced Math",
      prompt:
        "An equipment value model decreases by 20% every two years. After " +
        2 * s +
        " years, the equipment is worth $" +
        (5000 + 125 * s) +
        ". What is the value, in dollars, two years earlier?",
      answer: String((5000 + 125 * s) * 5) + "/4",
      explanation:
        "Over two years the value is multiplied by 0.8. To reverse that change, divide the later value by 0.8.",
      distractors: [
        String((5000 + 125 * s) * 4) + "/5",
        String((5000 + 125 * s) * 6) + "/5",
        String(5000 + 125 * s),
      ],
    },
    {
      skill: "Geometry and Trigonometry",
      prompt:
        "Triangle ABC has an area of " +
        54 * s * s +
        " square units. A line parallel to BC cuts the sides AB and AC, forming a smaller triangle whose area is one-fourth of the area of ABC. If side BC is " +
        15 * s +
        " units and AB and AC have lengths " +
        9 * s +
        " and " +
        12 * s +
        " units, what is the perimeter of the smaller triangle?",
      answer: String(18 * s),
      explanation:
        "The area ratio is 1/4, so the length scale is 1/2. Multiply the sum of the three original sides by 1/2.",
    },
  ];
  if (index === 6) {
    drafts[2] = {
      skill: "Algebra",
      prompt:
        "Plan A charges a $24 sign-up fee and $9 per month. Plan B charges a $60 sign-up fee and $5 per month. Which of the following is the greatest whole number of months of service that can be purchased under either plan for at most $130, including the sign-up fee?",
      answer: "14",
      explanation:
        "The plans match after 9 months. Plan B is less expensive for more than 9 months, and 60 + 5m is at most 130 when m is at most 14.",
      distractors: ["9", "11", "15"],
    };
    drafts[3] = {
      skill: "Problem-Solving and Data Analysis",
      prompt:
        "A volunteer records the number of donated items per visitor. Six visitors donate 1 item each, nine donate 3 items each, and five donate 7 items each. Another group of four visitors donate the same number of items each. The combined mean is 4 items per visitor. How many items does each visitor in the new group donate?",
      answer: "7",
      explanation:
        "The original 20 visitors donate 6 + 27 + 35 = 68 items. The new total is 24 × 4 = 96. The four new visitors contribute 28 items in total, so each donates 7.",
    };
  }
  return drafts.map((draft, slot) => {
    const { distractors, figure, ...data } = draft;
    const choices = distractors ? [...distractors] : [];
    const choice = (index * 3 + slot) % 4;
    if (distractors) choices.splice(choice, 0, draft.answer);
    return {
      ...data,
      ...(figure ? { figure } : {}),
      id: "dated-math-" + index + "-" + slot,
      choices,
      passage: "",
      section: "math",
      difficulty: "advanced",
      input: distractors ? "choice" : "number",
      answer: distractors ? String(choice) : draft.answer,
    };
  });
}
