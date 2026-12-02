import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 7 of realism v18: English reasoning whose decisive point the passage never states. A reader
 * must notice it themselves: intersections chosen for a bad year, a necessary but not sufficient
 * condition, county averages read as individual behavior, a rare condition's base rate, buildings
 * that survived, and a strong claim met with a measured share. The literal or most familiar
 * reading is always one of the wrong choices. The round-seven review labels these standard:
 * the distractors provide limited competition.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  [
    "evidence-text",
    "s",
    "A city’s transportation department installed speed cameras at the ten intersections that had recorded the most collisions during the previous year. In the year after the cameras were installed, collisions at those ten intersections fell by 35 percent, and the department’s annual report credited the cameras with the entire improvement. A member of the city council who reviewed the report argued that the figure overstates what the cameras accomplished, although she did not dispute that collisions at the ten intersections had in fact declined.",
    "Which finding, if true, would most directly support the council member’s argument?",
    "Collisions also fell by about a third at other intersections that had been among the city’s worst that year but received no cameras.",
    "The number of vehicles passing through the ten intersections each day stayed about the same after the cameras were installed there.",
    "Most of the collisions at the ten intersections in the year after installation took place at night, when the cameras were hardest to see.",
    "Drivers who were surveyed said that they slowed down near the cameras mainly when they noticed the signs warning of their presence.",
    "A similar decline at comparable sites without cameras supports an alternative explanation for some of the improvement. Selection after an unusually bad year also makes regression toward typical counts a concern.",
  ],
  [
    "inference",
    "s",
    "In a three-year study of a desert lizard, researchers found that every individual that survived the summer had spent the hottest hours of each day sheltering beneath rocks. On the basis of this finding, a wildlife manager proposed placing additional flat rocks across the lizard’s range, predicting that doing so would ensure the survival of the lizards that used them. An ecologist replied that the study’s finding, though accurate, does not support the manager’s prediction, because ___",
    INFER,
    "sheltering under rocks may be required for a lizard to survive the summer without being enough on its own to ensure that it does.",
    "lizards that sheltered under rocks might also have survived the summer if they had sheltered in burrows during those hours instead.",
    "the study followed only the lizards that survived the summer, so it could not show whether any of the lizards had died during it.",
    "lizards that do not shelter during the hottest hours are more likely to survive in summers that are cooler than the ones studied.",
    "Every observed survivor sheltered, but this does not show that every sheltering lizard survived. The reverse conditional is unproved, so additional rocks do not guarantee survival.",
  ],
  [
    "evidence-text",
    "s",
    "Across the counties of a large state, those with higher average household incomes also have higher shares of voters supporting a particular political party, a pattern that has held in each of the last five elections. Pointing to this pattern, a newspaper columnist concluded that, within the state, wealthier individuals are more likely than less wealthy individuals to support the party.",
    "Which finding, if true, would most directly weaken the columnist’s conclusion?",
    "Within each county, residents with lower incomes support the party at higher rates than residents with higher incomes in that county do.",
    "Voter turnout in the state’s wealthier counties has been consistently higher than voter turnout in the state’s less wealthy counties.",
    "The state’s counties with the highest average household incomes are also the counties that have the largest numbers of residents.",
    "In several neighboring states, a county’s average household income shows no consistent relationship to its support for the party.",
    "A county-level pattern can hold even if, inside every county, poorer residents favor the party; only the within-county finding tests individuals.",
  ],
  [
    "inference",
    "s",
    "A screening test for a rare condition correctly identifies 99 percent of people who have the condition, and it mistakenly flags 2 percent of people who do not have it. A clinic that screened 10,000 patients, about 20 of whom were expected to have the condition, later reported that most of the patients whose tests came back positive turned out not to have the condition at all. A journalist covering the report suggested that the test must be far less accurate than its developers had claimed. The clinic’s result, however, ___",
    INFER,
    "is what the stated accuracy figures would predict, given how few of the patients who were screened had the condition.",
    "suggests that the clinic gave the test incorrectly to many of the patients who did not have the condition being screened.",
    "shows that the test fails to detect most of the patients who actually have the condition that the clinic screened for.",
    "indicates that the condition was more common among the clinic’s patients than the developers had expected it to be.",
    "About 20 true cases give about 20 positives, while 2% of roughly 9,980 healthy patients give about 200 false positives, so most positives are false.",
  ],
  [
    "inference",
    "s",
    "Architectural historians have observed that the eighteenth-century houses still standing in a certain region are, on the whole, more solidly built than the region’s early-twentieth-century houses, and some have concluded that standards of construction declined between the two periods. Records indicate, however, that only a small fraction of the houses built in the region during the eighteenth century survive today, whereas most of those built in the early twentieth century are still standing. If these records are accurate, the historians’ comparison ___",
    INFER,
    "may reflect which houses from each period have lasted rather than how well the typical house of each period was built.",
    "shows that eighteenth-century builders used more durable materials than the builders of the early twentieth century did.",
    "indicates that most of the region’s eighteenth-century houses were torn down because they had been poorly constructed.",
    "suggests that early-twentieth-century houses will prove as durable as the eighteenth-century houses that survive today.",
    "The surviving older houses could overrepresent durable construction; the records do not establish why the others disappeared. This possible selection bias undermines a comparison of typical construction quality.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nIn a widely discussed 1993 study, psychologist K. Anders Ericsson and colleagues found that the best violinists at a Berlin music academy had accumulated far more hours of solitary practice by age twenty than less accomplished students had. Drawing on this and similar work, many writers have argued that sustained, deliberate practice is what separates experts from everyone else.\n\nText 2\nA 2014 meta-analysis by Brooke Macnamara and colleagues pooled the results of 88 studies relating practice to performance. Practice was consistently associated with better performance, but it accounted for only about a quarter of the variation among individuals in games such as chess, about a fifth in music and in sports, and a far smaller share in professional work.",
    "Based on the texts, how would Macnamara and colleagues (Text 2) most likely respond to the argument described in Text 1?",
    "They would say that practice contributes to performance but cannot by itself account for most of the differences among individuals.",
    "They would say that practice explains differences in musical skill, as Text 1 claims, but not differences in skill at professional work.",
    "They would say that the Berlin study measured practice inaccurately, since musicians tend to overstate how many hours they practice alone.",
    "They would say that practice has no consistent relationship to performance once other factors that affect skill have been considered.",
    "Practice was consistently associated with performance but accounted for only a minority of the variation. This limits the broad claim in Text 1 without showing that practice is irrelevant or that the Berlin study measured it incorrectly.",
  ],
];

export const V18_UNSTATED_LOGIC = v8Items("unstated", rows, "v18");
