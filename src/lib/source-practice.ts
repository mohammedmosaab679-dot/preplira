import { englishQuestionOrder, type ExamQuestion } from "./exam-bank";
import { LONG_EXAM_PASSAGE_WORDS } from "./exam-module-rotation";

const austen = "https://standardebooks.org/ebooks/jane-austen/persuasion/text/chapter-1";
const nesbit = "https://www.gutenberg.org/ebooks/1874";
const usgs = "https://www.usgs.gov/water-science-school/science/how-streamflow-measured";
const noaa = "https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/access/USW00014739.csv";
const dataGov =
  "https://catalog.data.gov/dataset/u-s-climate-normals-2020-u-s-monthly-climate-normals-1991-2020";
const nasa = "https://nssdc.gsfc.nasa.gov/planetary/factsheet/";
const census = "https://www.census.gov/quickfacts/geo/table/UT/HSG445223";
const bls =
  "https://www.bls.gov/opub/mlr/2025/article/unemployment-rate-increases-in-the-first-half-of-2024-before-leveling-off-while-the-labor-force-participation-rate-holds-fairly-steady.htm";
const naep = "https://nces.ed.gov/nationsreportcard/tdw/instruments/cog_dev_math.aspx";

type Draft = Omit<
  ExamQuestion,
  "id" | "input" | "answer" | "choices" | "difficulty" | "sourceReferences"
> & {
  correct: string;
  wrong: [string, string, string];
  references: { label: string; url: string }[];
};

const walter =
  "Sir Walter Elliot, of Kellynch Hall, in Somersetshire, was a man who, for his own amusement, never took up any book but the Baronetage; there he found occupation for an idle hour, and consolation in a distressed one; there his faculties were roused into admiration and respect, by contemplating the limited remnant of the earliest patents; there any unwelcome sensations, arising from domestic affairs changed naturally into pity and contempt as he turned over the almost endless creations of the last century; and there, if every other leaf were powerless, he could read his own history with an interest which never failed.";
const children =
  "They were not railway children to begin with. I don’t suppose they had ever thought about railways except as a means of getting to Maskelyne and Cook’s, the Pantomime, Zoological Gardens, and Madame Tussaud’s. They were just ordinary suburban children, and they lived with their Father and Mother in an ordinary red-brick-fronted villa, with coloured glass in the front door, a tiled passage that was called a hall, a bath-room with hot and cold water, electric bells, French windows, and a good deal of white paint, and ‘every modern convenience’, as the house-agents say.";
const austenRef = { label: "Persuasion, chapter 1 · Standard Ebooks", url: austen };
const nesbitRef = {
  label: "The Railway Children, chapter 1 · Project Gutenberg edition",
  url: nesbit,
};

const reading: Draft[] = [
  {
    section: "rw",
    skill: "Text Structure and Purpose",
    source: "Jane Austen, Persuasion (1817)",
    references: [austenRef],
    passage:
      walter +
      "\n\nThis was the page at which the favourite volume always opened:\n\nElliot of Kellynch Hall.\n\n“Walter Elliot, born March 1, 1760, married, July 15, 1784, Elizabeth, daughter of James Stevenson, Esq. of South Park, in the county of Gloucester, by which lady (who died 1800) he has issue Elizabeth, born June 1, 1785; Anne, born August 9, 1787; a stillborn son, November 5, 1789; Mary, born November 20, 1791.”",
    prompt: "What is the main effect of reproducing the entry that Sir Walter’s book opens to?",
    correct:
      "The dry list of family names and dates makes it striking that Sir Walter finds this page more compelling than any other reading.",
    wrong: [
      "The entry challenges the narrator’s claim that Sir Walter takes pride in his rank by showing how little he knows about his family.",
      "The entry suggests that the names Sir Walter reads about belong to families he would rather avoid than his own relatives.",
      "The entry explains why Sir Walter usually turns away from the book when he is worried about family matters.",
    ],
    explanation:
      "The narrator emphasizes Sir Walter’s inexhaustible interest, then shows us the factual register itself. The contrast makes his absorption in his own lineage stand out.",
  },
  {
    section: "rw",
    skill: "Inferences",
    source: "E. Nesbit, The Railway Children (1906)",
    references: [nesbitRef],
    passage:
      children +
      "\n\nThere were three of them. Roberta was the eldest. Of course, Mothers never have favourites, but if their Mother HAD had a favourite, it might have been Roberta. Next came Peter, who wished to be an Engineer when he grew up; and the youngest was Phyllis, who meant extremely well.\n\nMother did not spend all her time in paying dull calls to dull ladies, and sitting dully at home waiting for dull ladies to pay calls to her. She was almost always there, ready to play with the children, and read to them, and help them to do their home-lessons.",
    prompt:
      "Which choice best explains the contrast between the narrator’s description of the house and the description of the mother?",
    correct:
      "The house is introduced through familiar suburban features, while the mother is praised for departing from a routine the narrator treats as dull.",
    wrong: [
      "The narrator implies that the mother is as conventional as the house because her decisions are governed by how visitors expect her to behave.",
      "The narrator objects to the house’s modern conveniences because they discourage the children from developing the interests the mother encourages.",
      "The mother’s schedule and the layout of the house both explain why the children are already accustomed to spending much of their time at the railway.",
    ],
    explanation:
      "The villa is explicitly called ordinary and described with a real-estate phrase. By contrast, the narrator dismisses social calls and values the mother’s time with the children.",
  },
  {
    section: "rw",
    skill: "Cross-Text Connections",
    source: "Jane Austen (1817) and E. Nesbit (1906)",
    references: [austenRef, nesbitRef],
    passage: "Text 1\n" + walter + "\n\nText 2\n" + children,
    prompt:
      "Which choice best describes a difference between the narrators’ uses of published descriptions?",
    correct:
      "Text 1 shows a character turning a reference book into a source of personal pleasure, while Text 2 borrows a real-estate phrase to characterize an ordinary home.",
    wrong: [
      "Text 1 introduces a book to show that its subject is ordinary, while Text 2 uses the agents’ language to show how unusual the children’s home is.",
      "Text 1 treats the book’s account as unreliable, while Text 2 presents the housing description as a carefully documented statement about the family.",
      "Both texts depict characters reading descriptions of their own homes, but only Text 2 shows that the descriptions have a lasting emotional effect.",
    ],
    explanation:
      "The Baronetage is the object of Sir Walter’s fascination. The house-agents’ phrase is the second narrator’s way of characterizing the villa, and the children are never described as reading it.",
  },
  {
    section: "rw",
    skill: "Inferences",
    source: "Original passage based on U.S. Geological Survey guidance",
    references: [{ label: "How Streamflow Is Measured · USGS", url: usgs }],
    passage:
      "At a streamgage, the instrument that operates continuously usually measures how high the water stands, not how much water passes the site each second. To connect those two quantities, a field crew visits across a range of water levels and pairs each recorded height with a separate measurement of flow. The pairs support a curve used to estimate flow between field visits. A curve that works at one crossing may fail at the next because the channels differ in shape and slope.\n\nSuppose floodwater moves gravel across the bottom of a channel. The height sensor may continue to register water levels accurately, even though the same height now corresponds to a different flow. A series of new field measurements can reveal a systematic difference between the flows the old curve predicts and the flows the crew measures. Such a difference can therefore reveal something about the channel rather than the instrument.",
    prompt: "Which conclusion about the flood’s effect is best supported by the passage?",
    correct:
      "A disagreement between predicted and measured flow can justify updating the local curve even if tests show that the water-height sensor still works correctly.",
    wrong: [
      "If the water-height sensor still works, any disagreements must originate in the crew’s measurements because the curve is tied to the sensor’s precision.",
      "If neighboring crossings give different results after a flood, replacing their separate curves with one common curve would eliminate the underlying differences.",
      "Continuous height records can reveal the new relationship on their own, provided that the flood caused a large enough change in the channel.",
    ],
    explanation:
      "A channel change can alter the relationship between height and flow without altering the accuracy of the height readings.",
  },
  {
    section: "rw",
    skill: "Command of Evidence",
    source: "Original passage based on NOAA climate normals",
    references: [
      {
        label: "30-year climate normals · NOAA",
        url: "https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals",
      },
      { label: "Monthly dataset metadata · Data.gov", url: dataGov },
    ],
    passage:
      "A city planner is consulting two sources to prepare for next June. One lists a typical June temperature from a thirty-year record. The other estimates temperatures for several particular days. The thirty-year figure can help the planner compare the usual conditions in different months, but on its own it gives no account of how a specific week may unfold. A forecast for particular days answers a narrower question and may change as the relevant dates approach.\n\nThe planner also has an older climate table and notices that it gives a different value for June. Before treating that difference as evidence of a change at the site, the planner checks which station supplied each table and which years were used. NOAA publishes normals for more than one reference period. Even tables with identical month labels can describe different sets of observations, so choosing the right baseline is part of making a meaningful comparison.",
    prompt:
      "Which finding would most directly support the planner’s decision to check the reference periods?",
    correct:
      "Two tables use the same station and units, but one averages June observations from 1981–2010 and the other from 1991–2020.",
    wrong: [
      "The city’s newer forecast changes its estimate for June 12 after receiving additional readings from that morning.",
      "Two nearby stations report different daily temperatures on June 12 even though both stations use the same units.",
      "The planner’s office finds a chart that lists 30 daily estimates for June and marks the weekends in a separate color.",
    ],
    explanation:
      "The same station, units, and month can yield different averages when the underlying years differ. That is the precise issue the planner is checking.",
  },
  {
    section: "rw",
    skill: "Central Ideas and Details",
    source: "Original passage based on NASA planetary data",
    references: [{ label: "Planetary Fact Sheet · NASA", url: nasa }],
    passage:
      "While designing a museum display, a curator puts two columns from a planetary fact sheet side by side. One records how long a planet takes to orbit the Sun. The other records a complete cycle between successive noons, as a visitor might imagine experiencing it on the planet. The words ‘year’ and ‘day’ make the columns sound like familiar calendar units, but counting them requires keeping track of different motions.\n\nMercury provides a useful example. Its orbit takes 88 Earth days, yet a noon-to-noon cycle on Mercury lasts about 176 Earth days. The curator expects some visitors to assume that a day must fit many times inside a year, as it does on Earth. She retains both columns so that the example can make sense: the question is whether a planet has returned to its place in its orbit or whether the Sun has returned to the same position in its sky.",
    prompt: "Which choice best states the main idea of the passage?",
    correct:
      "Mercury’s unusual calendar illustrates why the period of an orbit and the length of a solar day should be treated as separate measurements.",
    wrong: [
      "The location of a planet determines its solar day more directly than it determines the time the planet needs to orbit the Sun.",
      "The curator wants visitors to convert all planetary measurements to Earth years because comparisons in Earth days are inherently misleading.",
      "Mercury’s long solar day shows that the planet travels more slowly around the Sun than its short orbital period suggests.",
    ],
    explanation:
      "The comparison is between two events that complete different cycles. Mercury is the example that makes the distinction visible.",
  },
];

const math: Draft[] = [
  {
    section: "math",
    skill: "Problem-Solving and Data Analysis",
    passage: "",
    source: "NOAA, Boston Logan precipitation normals (1991–2020)",
    references: [
      { label: "Boston Logan monthly data · NOAA", url: noaa },
      { label: "Dataset metadata · Data.gov", url: dataGov },
    ],
    figure: {
      kind: "bars",
      title: "Normal monthly precipitation (inches)",
      bars: [
        { label: "Jan", value: 3.39 },
        { label: "Feb", value: 3.21 },
        { label: "Mar", value: 4.17 },
        { label: "Apr", value: 3.63 },
        { label: "May", value: 3.25 },
        { label: "Jun", value: 3.89 },
      ],
    },
    prompt:
      "The graph shows normal precipitation for the first six months at Boston Logan Airport. How much greater, in inches, is the mean of the six values than their median? Round to the nearest hundredth.",
    correct: "0.08",
    wrong: ["0.02", "0.19", "0.47"],
    explanation:
      "The median is (3.39 + 3.63) / 2 = 3.51. The mean is 21.54 / 6 = 3.59. Their difference is 0.08 inch.",
  },
  {
    section: "math",
    skill: "Problem-Solving and Data Analysis",
    passage: "",
    source: "NOAA, Boston Logan precipitation normals (1991–2020)",
    references: [
      { label: "Boston Logan monthly data · NOAA", url: noaa },
      { label: "Dataset metadata · Data.gov", url: dataGov },
    ],
    figure: {
      kind: "scatter",
      xLabel: "Month index",
      yLabel: "Precipitation (inches)",
      points: [
        [1, 3.39],
        [2, 3.21],
        [3, 4.17],
        [4, 3.63],
      ],
      slope: 0.168,
      intercept: 3.18,
    },
    prompt:
      "The precipitation normals for months x = 1, 2, 3, and 4 are 3.39, 3.21, 4.17, and 3.63 inches, respectively. A student fits a least-squares line to these four points. The observed normal for month 5 is 3.25 inches. By how many inches does the prediction for month 5 exceed the observed normal? Round to the nearest hundredth.",
    correct: "0.77",
    wrong: ["0.17", "0.38", "4.02"],
    explanation:
      "Regression on the four points gives y = 0.168x + 3.18. The prediction is 4.02 inches for month 5, so the excess is 4.02 − 3.25 = 0.77 inch.",
  },
  {
    section: "math",
    skill: "Problem-Solving and Data Analysis",
    passage: "",
    source: "U.S. Census Bureau, Utah decennial population counts",
    references: [{ label: "Utah QuickFacts · U.S. Census Bureau", url: census }],
    prompt:
      "Utah’s decennial counts were 2,763,885 in 2010 and 3,271,616 in 2020. A student first finds the population gained over that decade, then divides that gain by the 2020 population. To the nearest tenth, what percent of the 2020 population does the gain represent?",
    correct: "15.5",
    wrong: ["18.4", "84.5", "118.4"],
    explanation:
      "The gain is 3,271,616 − 2,763,885 = 507,731. Divide by 3,271,616 and multiply by 100 to get approximately 15.5%.",
  },
  {
    section: "math",
    skill: "Problem-Solving and Data Analysis",
    passage: "",
    source: "NASA Planetary Fact Sheet, orbital periods",
    references: [{ label: "NASA Planetary Fact Sheet", url: nasa }],
    prompt:
      "Mercury and Mars have orbital periods of 88 and 687 Earth days, respectively. Suppose each has just started an orbit. By the time Mars finishes 3 orbits, how many full orbits has Mercury completed?",
    correct: "23",
    wrong: ["7", "8", "24"],
    explanation:
      "Mars takes 3 × 687 = 2,061 days. Mercury completes 23 orbits in 2,024 days, but needs 2,112 days to complete 24.",
  },
  {
    section: "math",
    skill: "Problem-Solving and Data Analysis",
    passage: "",
    source: "Bureau of Labor Statistics, fourth-quarter unemployment rates",
    references: [{ label: "Labor-market review · BLS", url: bls }],
    prompt:
      "The U.S. unemployment rate rose from 3.8% in the fourth quarter of 2023 to 4.2% in the fourth quarter of 2024. Relative to the 2023 rate, by approximately what percent did the rate increase? Round to the nearest tenth.",
    correct: "10.5",
    wrong: ["0.4", "4.0", "9.5"],
    explanation:
      "The difference is 0.4 percentage point. Relative to the starting rate, the increase is (0.4 / 3.8) × 100, or about 10.5%.",
  },
  {
    section: "math",
    skill: "Problem-Solving and Data Analysis",
    passage: "",
    source: "Preplira original · aligned with NAEP data analysis skills",
    references: [{ label: "Mathematics assessment framework · NCES", url: naep }],
    prompt:
      "A workshop tests 30 lamps from supplier A and 50 from supplier B. In the first test, 10% of A’s lamps and 18% of B’s lamps fail. A second test keeps the same sample sizes. In the second test, 20% of A’s lamps fail, but the combined failure rate does not change. What percent of B’s lamps fail in the second test?",
    correct: "12",
    wrong: ["6", "9", "15"],
    explanation:
      "In the first test, 3 + 9 = 12 lamps fail. The second test still has 12 failures total, 6 from A. The remaining 6 failures are among B’s 50 lamps, a rate of 12%.",
  },
];

const FIRST_FORM = 41;
export function acceptsSourcePractice(seed: number) {
  const form = seed / 104729;
  return Number.isInteger(form) && form >= FIRST_FORM && form < FIRST_FORM + reading.length * 2;
}

export function applySourcePractice(
  questions: ExamQuestion[],
  seed: number,
  mode: string | undefined,
  section: "rw" | "math",
) {
  const formIndex = seed / 104729 - FIRST_FORM;
  const pool = section === "rw" ? reading : math;
  const offset = mode === "full" ? 0 : 3;
  const index = (formIndex + offset) % pool.length;
  const draft = pool[index];
  if (!draft) return questions;
  const candidates = questions.flatMap((question, slot) => {
    if (question.figure || question.artwork || question.id.includes("-packet-") || question.source)
      return [];
    if (
      section === "rw" &&
      (englishQuestionOrder(question) !== 1 ||
        question.passage.trim().split(/\s+/).length < LONG_EXAM_PASSAGE_WORDS)
    )
      return [];
    if (section === "math" && question.skill !== draft.skill) return [];
    return [slot];
  });
  if (!candidates.length) return questions;
  const slot = candidates[(formIndex * 5 + offset) % candidates.length]!;
  const replacement = sourcedQuestion(
    section,
    index,
    questions[slot]!,
    (mode ?? "full") + "-" + formIndex,
    Math.floor(formIndex / pool.length) + offset + index,
  );
  return questions.map((question, i) => (i === slot ? replacement : question));
}

export function sourcedQuestion(
  section: "rw" | "math",
  index: number,
  template: Pick<ExamQuestion, "input" | "difficulty">,
  formId: string,
  rotation: number,
): ExamQuestion {
  const draft = (section === "rw" ? reading : math)[index % reading.length]!;
  const { correct, wrong, references, ...item } = draft;
  const input = template.input;
  const choices = input === "choice" ? [...wrong] : [];
  const answerIndex = rotation % 4;
  if (input === "choice") choices.splice(answerIndex, 0, correct);
  const replacement: ExamQuestion = {
    ...item,
    id: "sourced-practice-" + section + "-" + formId + "-" + index,
    sourceReferences: references,
    input,
    choices,
    answer: input === "choice" ? String(answerIndex) : correct,
    difficulty: template.difficulty,
  };
  return replacement;
}
