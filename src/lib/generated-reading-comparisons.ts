import type { ExamQuestion } from "./exam-bank";

// Fictional studies written for inference and evidence practice.
const studies = [
  [
    "orchard frost",
    "bud survival",
    "the untreated rows",
    "the covered rows",
    "the covers trap warmth beside branches",
    "the covered rows were also higher up the slope",
  ],
  [
    "archive searches",
    "successful lookups",
    "the original catalog",
    "the annotated catalog",
    "the annotations identify names that changed over time",
    "the annotated catalog was introduced after visitors received training",
  ],
  [
    "coastal bird counts",
    "recorded sightings",
    "the western inlet",
    "the eastern inlet",
    "the sheltered eastern shore offers suitable nesting areas",
    "the eastern inlet was surveyed on days with clearer weather",
  ],
  [
    "bus stop lighting",
    "correct route selections",
    "stops with overhead signs",
    "stops with illuminated boards",
    "the lit boards make route numbers easier to distinguish",
    "the illuminated boards were installed on routes with fewer branches",
  ],
  [
    "seed storage",
    "germinated seeds",
    "paper envelopes",
    "sealed containers",
    "the seals shield the seeds from moisture",
    "the sealed containers were stored on a cooler shelf",
  ],
  [
    "museum signage",
    "visitors completing the route",
    "the rooms with floor arrows",
    "the rooms with wall signs",
    "wall signs remain visible when a room is crowded",
    "the rooms with wall signs were smaller",
  ],
  [
    "water filtration",
    "clear water samples",
    "the sand filter",
    "the layered filter",
    "the extra layer traps particles that pass through sand",
    "the layered filter processed water from a less turbid source",
  ],
  [
    "community translation workshops",
    "accurate translations",
    "the groups using glossaries",
    "the groups using annotated examples",
    "the examples show how meanings change with context",
    "the groups using examples also had longer meetings",
  ],
  [
    "bridge maintenance",
    "faults detected during inspections",
    "the daylight inspection team",
    "the evening inspection team",
    "angled work lights reveal imperfections in the surface",
    "the evening team inspected more recently repaired bridges",
  ],
  [
    "adaptive classroom seating",
    "students completing the written task",
    "rooms with fixed seats",
    "rooms with movable seats",
    "movable seats make it easier for students to choose a working position",
    "rooms with movable seats had smaller classes",
  ],
  [
    "pollination at garden plots",
    "recorded insect visits",
    "plots with evenly spaced flowers",
    "plots with clustered flowers",
    "flower clusters make it easier for insects to find the next plant",
    "the clustered plots had been watered more frequently",
  ],
  [
    "labeling restored pottery",
    "correct identifications",
    "objects with number labels",
    "objects with illustrated labels",
    "the illustrations show distinguishing features visitors might otherwise miss",
    "the illustrated labels appeared in rooms with longer viewing times",
  ],
  [
    "reusable packaging",
    "containers returned",
    "the stores using reminder cards",
    "the stores using register signs",
    "signs remind customers about returns at the point of purchase",
    "the stores using signs were closer to public transit",
  ],
  [
    "shoreline erosion",
    "sediment samples retained",
    "plots planted with reeds",
    "plots planted with ground cover",
    "ground cover holds sediment close to the surface",
    "plots with ground cover had gentler slopes",
  ],
  [
    "ink drying",
    "prints without smudges",
    "the prints dried in stacks",
    "the prints dried in racks",
    "the racks expose both sides of each sheet to moving air",
    "the racks were used for a batch printed on thicker paper",
  ],
  [
    "spoken directions",
    "listeners finding the intended route",
    "the recordings organized by street name",
    "the recordings organized by landmark",
    "landmarks give listeners recognizable points to look for",
    "the landmark recordings covered shorter routes",
  ],
  [
    "reading soil instruments",
    "accurate measurements",
    "fields using handwritten logs",
    "fields using digital logs",
    "the digital logs reduce the chance of transcription errors",
    "the digital instruments were installed at fields with easier access",
  ],
  [
    "train platform displays",
    "passengers choosing the correct departure",
    "platforms with printed schedules",
    "platforms with live displays",
    "live displays make recent platform changes easier to see",
    "the platforms with live displays served fewer destinations",
  ],
  [
    "rock garden drainage",
    "containers without standing water",
    "the containers on level ground",
    "the containers on raised trays",
    "the trays leave a gap through which water can drain",
    "the raised containers received less direct rainfall",
  ],
  [
    "historical photograph displays",
    "visitors accurately describing the event",
    "photographs with captions only",
    "photographs shown alongside letters",
    "the letters supply context that the short captions cannot convey",
    "the letters were displayed beside photographs of more familiar events",
  ],
] as const;

export const LONG_COMPARISON_READING: ExamQuestion[] = studies.map(
  ([topic, measure, first, second, cause, confound], index) => {
    const a = 23 + index * 2;
    const b = a + 9 + (index % 5);
    const evidence = index % 2 === 0;
    const correct = evidence
      ? `The researchers should repeat the comparison under conditions that eliminate the reported difference between the groups, while keeping the two approaches and the outcome measure the same.`
      : `The higher number of ${measure} in ${second} is consistent with the proposed explanation, but the comparison cannot establish which difference between the groups produced the result.`;
    const choices = evidence
      ? [
          `Researchers should use a different outcome measure in each group, since measuring two distinct outcomes would provide a more complete description of each group.`,
          `Researchers should collect a larger sample using exactly the same assignment of conditions, since a larger number of observations alone would separate the effects of the two differences.`,
          `Researchers should remove ${first} from the analysis and study only ${second}, since the group with the higher count offers the clearest evidence about the cause of the difference.`,
        ]
      : [
          `The difference in ${measure} demonstrates that the proposed explanation is correct, since the researchers applied the same rules to record the outcomes in both groups.`,
          `The count in ${second} should be treated as a direct measurement of the proposed mechanism, even though the investigation measured the outcome rather than the mechanism itself.`,
          `The additional difference between the groups demonstrates that the proposed mechanism had no effect, since two conditions cannot both influence the same outcome in a study.`,
        ];
    const answer = index % 4;
    choices.splice(answer, 0, correct);
    return {
      id: `rw-long-comparison-${index + 1}`,
      section: "rw",
      skill: evidence ? "Command of Evidence" : "Inferences",
      difficulty: "advanced",
      passage: `A study of ${topic} compared ${first} with ${second}. Using the same criteria for ${measure}, observers counted ${a} in the first group and ${b} in the second. One member of the research team proposed that ${cause}. Another pointed out that ${confound}. The study was originally designed to describe conditions as they already existed, so the researchers did not assign groups at random or control all of the conditions that differed between them. Both explanations were recorded before the team considered a follow-up study.`,
      prompt: evidence
        ? "Which follow-up would best help the investigators test the proposed explanation?"
        : "Which conclusion is most strongly supported by the text?",
      choices,
      answer: String(answer),
      explanation: evidence
        ? "Controlling the other difference while preserving the comparison lets the team test its explanation more directly."
        : "The difference in outcomes is documented. Because the study included another difference between groups, it does not identify a cause.",
      input: "choice",
    };
  },
);
