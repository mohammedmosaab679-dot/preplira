import type { ExamFigure, ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Reviewed evidence and inference questions for realism v18. Demand ranges from recognizing
 * a stated confound to weighing what a sample or comparison can establish.
 * Wrong choices are relevant and accurate-sounding but fail the specific logical test.
 */
const INFER = "Which choice most logically completes the text?";
const SUPPORT = (who: string) => `Which finding, if true, would most directly support ${who}?`;
const WEAKEN = (who: string) => `Which finding, if true, would most directly weaken ${who}?`;

const rows: V8Row[] = [
  [
    "evidence-text",
    "s",
    "Hospitals that adopted a new checklist for surgical teams reported fewer infections the following year. Its designer credits the checklist itself. Epidemiologist Rosa Iyer is more cautious: the hospitals that adopted it were volunteers, and hospitals willing to change their routines may already have been improving in other ways.",
    WEAKEN("the designer's claim"),
    "Hospitals that adopted the checklist had been reducing infections at the same rate for several years before they adopted it.",
    "Hospitals that adopted the checklist reported fewer infections than hospitals that did not adopt it during the same year.",
    "Hospitals that adopted the checklist used it in nearly every operation, while some other hospitals used it only occasionally.",
    "Hospitals that adopted the checklist had more surgical teams than those that did not, and their teams were larger on average.",
    "If the drop continues a trend already under way, the checklist need not have caused it.",
  ],
  [
    "evidence-text",
    "s",
    "A town's library extended its evening hours, and the number of books borrowed rose by a fifth. The library director argues that the longer hours brought in people who could not visit during the day. A trustee suspects instead that existing borrowers simply spread their visits out and borrowed more at each one.",
    SUPPORT("the director's argument"),
    "Most of the increase in borrowing came from cardholders who had not borrowed any books in the year before the change.",
    "Most of the increase in borrowing took place during the extended evening hours rather than during the usual hours.",
    "Most borrowers who visited during the extended hours said that they preferred evening visits to visits in the day.",
    "Most of the books borrowed during the extended hours were novels rather than the reference books borrowed by day.",
    "Only new borrowers distinguish the director's account from the trustee's; evening timing fits both.",
  ],
  [
    "evidence-text",
    "s",
    "Workers at a warehouse who were given standing desks reported fewer back problems after a year than workers who were not. A manager concluded that standing desks prevent back problems. An occupational therapist pointed out that the desks had been offered only to workers who asked for them, and that workers with existing back problems had been advised by their doctors not to stand for long periods.",
    "Which finding, if true, would most directly support the therapist's implied objection?",
    "Workers who did not receive standing desks had reported more back problems than the others even before the desks were offered.",
    "Workers who received standing desks reported fewer back problems at the end of the year than they had at its beginning.",
    "Workers who received standing desks spent about half of each working day standing and the other half sitting at the desks.",
    "Workers who did not receive standing desks lifted boxes just as often as those who received them during the study year.",
    "A pre-existing difference between the groups would explain the result without any effect of the desks.",
  ],
  [
    "evidence-text",
    "s",
    "Some birds in a city sing at a higher pitch than members of the same species in nearby forests. One explanation is that individual city birds adjust their songs to sing above the low rumble of traffic. Another is that the city is colonized mainly by birds that already had higher voices, which are heard more easily there.",
    "Which finding, if true, would most directly support the first explanation over the second?",
    "Individual city birds sing at a higher pitch on days when traffic is heavy than on days when it is light.",
    "City birds of the species sing at a higher pitch than forest birds of the species in several different countries.",
    "Forest birds nesting beside a busy road sing at higher pitches than birds nesting far from roads, even early in spring.",
    "City birds whose songs are pitched too low to be heard over traffic attract fewer mates than other birds in the city.",
    "A change in the same individuals as noise varies supports vocal adjustment; differences between groups could reflect which birds settle there.",
  ],
  [
    "evidence-text",
    "s",
    "An economist notes that the countries whose citizens drink the most coffee also report the most heart disease, and some readers have concluded that coffee harms the heart. The economist objects that wealthy countries both drink more coffee and have older populations, and that age is the strongest risk factor for heart disease.",
    "Which finding, if true, would most directly weaken the readers' conclusion?",
    "Within each country and age group, heavier coffee drinkers have no more heart disease than lighter coffee drinkers.",
    "Among the countries studied, those with the oldest populations also drink the most coffee and report the most heart disease.",
    "Among people who drink coffee, those who drink it with sugar report more heart disease than those who drink it without sugar.",
    "Among people who drink little coffee, older adults report more heart disease than younger adults in each country studied.",
    "Holding age constant removes the confound; no remaining link undercuts the causal reading.",
  ],
  [
    "inference",
    "a",
    "A survey of a city's restaurants found that those with the most online reviews had the highest average ratings, and a food writer argued that a large review count independently confirms the reliability of a restaurant’s average rating. A statistician noted, however, that restaurants rated poorly early on tend to lose customers and therefore receive few further reviews, while well-liked restaurants keep attracting reviewers. If the statistician is right, the pattern the survey found ___",
    INFER,
    "could arise even if having many reviews says nothing about whether the ratings are accurate.",
    "is evidence that reading earlier reviews leads later reviewers to give restaurants higher ratings.",
    "suggests that a low review count is evidence that the average rating understates a restaurant’s appeal.",
    "makes the review count an independent check on the quality implied by a restaurant’s early ratings.",
    "Early ratings determine how many reviews follow, so the link need not reflect review reliability.",
  ],
  [
    "inference",
    "s",
    "Ecologists counting frogs at a pond each spring recorded fewer frogs every year for a decade. Over the same decade, cattails spread across the shallow edges of the pond, where frogs had previously been easy to see and count. The researchers had counted frogs only by sight. These facts suggest that ___",
    INFER,
    "the counts may overstate the frogs' decline, since more frogs may have been hidden from view each year.",
    "the frogs probably declined because the cattails crowded out the plants on which the frogs had depended for food.",
    "the cattails probably spread because the frogs that had kept them in check became fewer over the decade.",
    "the frogs probably moved to deeper water at the center of the pond, where the cattails could not grow.",
    "A method that depends on visibility undercounts as cover grows, so the decline may be partly an artifact.",
  ],
  [
    "inference",
    "s",
    "In a long-running study, children who were praised for being clever gave up sooner on difficult puzzles than children who were praised for their effort. Critics wondered whether the children praised for cleverness were simply less persistent to begin with. But the researchers had assigned the kinds of praise at random, after giving every child the same set of easy puzzles. Their design therefore makes it unlikely that ___",
    INFER,
    "differences the children brought to the study, rather than the praise, explain the gap in persistence.",
    "the children praised for effort would have given up on the difficult puzzles if they had been praised for cleverness.",
    "the easy puzzles given to every child were too simple to show how persistent each of the children was.",
    "praise of any kind makes children more willing to keep working at puzzles that they find difficult.",
    "Random assignment makes systematic initial differences unlikely; it does not guarantee perfectly balanced groups or rule out a chance difference.",
  ],
];

type DataRow = [ExamFigure, string, string, string, string, string, string, string];
type Row = [string, ...(string | number)[]];
const table = (title: string, columns: string[], ...body: Row[]): ExamFigure => ({
  kind: "table",
  title,
  columns,
  rows: body.map(([label, ...values]) => ({ label, values })),
});
const data: DataRow[] = [
  [
    table(
      "Patients who recovered within a week",
      ["Treatment", "Mild cases", "Severe cases", "All cases"],
      ["Drug A", "45 of 50", "15 of 50", "60 of 100"],
      ["Drug B", "18 of 20", "24 of 80", "42 of 100"],
    ),
    "A hospital compared two drugs for the same illness, using records that classify each patient’s case as mild or severe at admission. Because 60 of 100 patients given drug A recovered within a week but only 42 of 100 given drug B did, an administrator proposed using only drug A. A physician objected that the comparison was misleading, because the two drugs had not been given to similar patients.",
    "Which choice best describes data from the table that support the physician's objection?",
    "Drug B was given mostly to severe cases, and within each kind of case the two drugs had the same rate of recovery.",
    "Drug A was given to 100 patients and drug B to 100 patients, and more patients recovered with drug A than with drug B.",
    "Drug A had a higher overall recovery rate, so it would also have a higher recovery rate if both drugs treated the same mix of cases.",
    "Drug A produced 15 recoveries among severe cases, while drug B produced 24 recoveries among the severe cases it treated.",
    "Both groups have 90% recovery among mild cases and 30% among severe cases; B treated a greater proportion of severe cases. The overall difference does not establish a drug effect.",
  ],
  [
    table(
      "Weekly sales of a cereal before and after a new box design",
      ["Store group", "Before", "After"],
      ["Stores with the new box", 400, 460],
      ["Stores with the old box", 380, 437],
    ),
    "A cereal maker introduced a new box design in half of its stores and kept the old box in the other half. A marketing manager pointed to the 15 percent rise in sales at the stores with the new box as evidence that the design was a success. An analyst was not persuaded.",
    "Which choice best describes data from the table that support the analyst's skepticism?",
    "Sales also rose by 15 percent at the stores that kept the old box, from 380 to 437 a week.",
    "Sales at the stores with the new box rose by 60 boxes per week, from 400 before the change to 460 afterward.",
    "Sales were higher at the stores with the new box than at the stores with the old box, both before and after.",
    "Sales at the stores with the old box were 437 a week after the change, fewer than the 460 at the others.",
    "An equal rise where nothing changed points to a cause other than the design.",
  ],
];

const READING = v8Items("evidence", rows, "v18");
const DATA: ExamQuestion[] = v8Items(
  "evidence-data-hard",
  data.map(
    ([, passage, prompt, ...rest], i) =>
      ["evidence-data", i === 0 ? "a" : "s", passage, prompt, ...rest] as V8Row,
  ),
  "v18",
).map((q, i) => ({ ...q, figure: data[i]![0] }));

export const V18_EVIDENCE: ExamQuestion[] = [...READING, ...DATA];
