import type { ExamFigure, ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v27 English: quantitative evidence with a table. Each claim can be checked only by comparing
 * two columns or two rows, usually against a control that separates the claim from a rival cause.
 * Every wrong choice reads the table accurately. Labels are proposals for Codex's review. Never
 * reorder these rows: ids come from their positions.
 */
type Row = [string, ...(string | number)[]];
const table = (title: string, columns: string[], ...body: Row[]): ExamFigure => ({
  kind: "table",
  title,
  columns,
  rows: body.map(([label, ...values]) => ({ label, values })),
});
const SUPPORT = (t: string) => `Which choice best describes data from the table that support ${t}?`;
const WEAKEN = (t: string) => `Which choice best describes data from the table that weaken ${t}?`;

const data: [ExamFigure, "s" | "a", string, string, string, string, string, string, string][] = [
  [
    table(
      "Average weekly visits to public pools",
      ["City and neighborhood", "2023", "2024"],
      ["Lindale, lower-income", 420, 690],
      ["Lindale, higher-income", 510, 600],
      ["Carver, lower-income", 400, 470],
      ["Carver, higher-income", 500, 590],
    ),
    "s",
    "In 2024 the city of Lindale stopped charging admission at its public pools, while the nearby city of Carver kept its fees. The summer of 2024 was also unusually hot in both cities. Planner Ines Calder argues that ending the fees raised pool visits in lower-income neighborhoods by far more than the hot weather alone would explain, even though the heat raised visits everywhere.",
    SUPPORT("Calder's argument"),
    "Lower-income visits rose by 270 in Lindale but by only 70 in Carver, while higher-income visits rose about 90 in both.",
    "Lower-income visits in Lindale rose from 420 to 690, a larger increase than in any other neighborhood shown in the table.",
    "Higher-income neighborhoods in both Lindale and Carver had about 90 more weekly pool visits in 2024 than in 2023.",
    "In 2024, Lindale's lower-income neighborhood had more visits than its higher-income one, which was not true in 2023.",
    "Calder must separate the fee change from the heat, which affected both cities. Carver kept its fees, so its lower-income rise of 70 shows roughly what the weather did, and Lindale's rise of 270 is far larger. The largest single rise and Lindale's reversal of the neighborhood order both ignore the weather, and the matching higher-income rises show only that the heat had similar effects in both cities.",
  ],
  [
    table(
      "Average reading scores",
      ["Group", "Fall", "Spring"],
      ["Chose to use the app", 62, 74],
      ["Chose not to use the app", 55, 63],
      ["Given the app by lottery", 58, 66],
      ["Not given the app by lottery", 58, 66],
    ),
    "s",
    "A school district offered its students a reading app. In some schools, students chose for themselves whether to use it; in others, a lottery decided which students received it and which did not. The app's maker claims that using the app raises reading scores, and it points to the larger gains made by the students who chose to use it.",
    WEAKEN("the maker's claim"),
    "Students given the app by lottery and students not given it both rose from 58 to 66, the same 8-point gain.",
    "Students who chose to use the app gained 12 points, while students who chose not to use it gained only 8 points.",
    "Students who chose to use the app began the year 7 points ahead of the students who chose not to use the app.",
    "Students in both lottery groups began the year with the same average score, 58 points, in the fall reading test.",
    "Students who chose the app may differ from those who did not, as their 7-point head start suggests, so their larger gain cannot show what the app did. The lottery groups started alike, and their identical 8-point gains suggest that the app added little. The choosers' larger gain supports the maker, their head start raises a doubt without measuring the app's effect, and equal starting scores matter only together with the equal gains.",
  ],
  [
    table(
      "Songbird nests that fledged young (%)",
      ["Nest location", "2022, trail open", "2023, trail open", "2024, trail closed"],
      ["Within 50 m of the trail", 44, 46, 47],
      ["More than 200 m from the trail", 70, 69, 71],
    ),
    "s",
    "In Ashby Forest, songbird nests near hiking trails fledge young less often than nests far from trails. A ranger argues that hikers cause the failures by frightening parent birds away from their nests. An ecologist suggests instead that crows and other nest predators travel along the open corridors that trails create. In 2024 the park closed its main trail for the whole nesting season.",
    WEAKEN("the ranger's argument"),
    "With the trail closed in 2024, nests within 50 m of it fledged young 47 percent of the time, close to the 44 and 46 percent of the open years.",
    "In 2022, with the trail open, nests within 50 m of it fledged young 44 percent of the time, while distant nests fledged young 70 percent of the time.",
    "Nests more than 200 m from the trail fledged young between 69 and 71 percent of the time in each of the three years shown in the table.",
    "Nests within 50 m of the trail fledged young 44 percent of the time in 2022 and 46 percent in 2023, both years when the trail was open.",
    "If hikers caused the failures, closing the trail should have raised success near it toward the level of distant nests. It barely moved, so something about the trail itself, such as the predators the ecologist describes, seems linked to the losses. The 2022 gap fits both explanations, the steady success of distant nests says nothing about nests near the trail, and the two open years show only that success varied little while hikers were present.",
  ],
  [
    table(
      "Lichen cover on tree trunks (%)",
      ["Distance from smelter", "1990", "2020"],
      ["2 km", 40, 10],
      ["10 km", 42, 25],
      ["30 km", 41, 38],
    ),
    "a",
    "Lichens, which absorb pollutants from the air, have become scarcer on trees near the Halden smelter. Ecologist Arne Vik attributes the loss to the smelter's sulfur emissions. A critic suggests that the drier summers the region has had since 1990 are to blame, since lichens also need moisture. The drier summers affected the whole region about equally, while the emissions are concentrated near the smelter.",
    SUPPORT("Vik's explanation over the critic's"),
    "Lichen cover fell by 30 points at 2 km, by 17 points at 10 km, and by only 3 points at 30 km from the smelter.",
    "Lichen cover 2 km from the smelter fell from 40 percent in 1990 to 10 percent in 2020, the lowest value shown.",
    "In 1990, lichen cover was between 40 and 42 percent at all three of the distances from the smelter shown.",
    "Lichen cover was lower in 2020 than in 1990 at every one of the three distances from the smelter in the table.",
    "Drier summers would have reduced lichen about equally everywhere, while emissions should do the most harm nearest the smelter. A loss that shrinks steadily with distance, from 30 points to 3, fits emissions far better. The decline at 2 km alone could reflect either cause, the similar 1990 values show only a common starting point, and a decline at every distance is what a regional drought would also produce.",
  ],
  [
    table(
      "Results of a city job program",
      ["Enrollees", "Enrolled", "Found jobs", "Share who found jobs"],
      ["2021, all enrollees", 400, 200, "50%"],
      ["2021, enrollees with a diploma", 240, 156, "65%"],
      ["2022, all enrollees", 260, 169, "65%"],
    ),
    "s",
    "In 2022 a city job program began requiring new enrollees to hold a high school diploma; in 2021 anyone could enroll. The program's director points to the rise in the share of enrollees who found jobs, from 50 percent to 65 percent, as evidence that changes made to the program's training classes that year made it more effective.",
    WEAKEN("the director's claim"),
    "Enrollees with a diploma found jobs at 65 percent in 2021, the same rate as all enrollees in 2022.",
    "The share of all enrollees who found jobs rose from 50 percent in 2021 to 65 percent in the year 2022.",
    "Fewer enrollees found jobs in 2022, when 169 did, than in 2021, when 200 enrollees found jobs.",
    "The number of enrollees fell from 400 in 2021 to 260 in 2022, the year the diploma rule took effect.",
    "In 2022 only diploma holders could enroll, so the fair comparison is with 2021's diploma holders, who already found jobs at 65 percent. The rise therefore matches the change in who enrolled, leaving little for the new classes to explain. The overall rise is the director's own evidence, and the falls in enrollment and in jobs found reflect a smaller program without showing whether its training improved.",
  ],
  [
    table(
      "Wheat yield (bushels per acre)",
      ["Year", "Without the fertilizer", "With the fertilizer"],
      ["2022 (wet)", 49, 50],
      ["2023 (dry)", 30, 38],
    ),
    "s",
    "Agronomist Lucia Ferro tested a fertilizer meant to help wheat roots reach deeper water, planting matched plots with and without it in a wet year and in a dry year. She expected the fertilizer to make little difference when rain is plentiful but to raise yields substantially in a drought, when deep water matters most to the plants.",
    SUPPORT("Ferro's expectation"),
    "The fertilizer added 8 bushels per acre in the dry year but only 1 bushel per acre in the wet year.",
    "Plots with the fertilizer yielded more wheat than plots without it in both the wet year and the dry year.",
    "Yields were lower in the dry year than in the wet year, both with the fertilizer and without it.",
    "Fertilized plots in the dry year yielded 38 bushels per acre, less than unfertilized plots in the wet year.",
    "Ferro's expectation concerns how the fertilizer's effect depends on the weather, so its gain must be compared across years: 1 bushel when wet, 8 when dry. A gain in both years says nothing about the size of each gain, lower dry-year yields show only that drought hurts wheat, and comparing fertilized dry plots with unfertilized wet ones mixes the weather's effect with the fertilizer's.",
  ],
];

export const V27_DATA_ENGLISH: ExamQuestion[] = v8Items(
  "data",
  data.map(([, level, ...rest]) => ["evidence-data", level, ...rest] as V8Row),
  "v27",
).map((q, index) => ({ ...q, figure: data[index]![0] }));
