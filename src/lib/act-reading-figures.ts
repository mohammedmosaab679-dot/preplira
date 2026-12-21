import type { ActWrittenSet } from "./act-forms";
import { graph } from "./act2/math-figures";
import type { TrackPassage } from "./track-questions";

// A graph or table for one science passage in each ACT 1 Reading test. Two questions of the
// passage give up their place to questions that need the text and the data together.
type Item = [
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  at: number,
  why: string,
];
type Visual = Pick<TrackPassage, "figure" | "table"> & {
  replaces: [string, string];
  items: [Item, Item];
};

const VISUALS: Record<string, Visual> = {
  "rn-cascadia": {
    figure: graph(
      "",
      [0, 1000, 100],
      [0, 120, 20],
      [
        [
          "Coast",
          [280, 82],
          [
            [0, 0],
            [500, 100],
            [500, 0],
            [800, 60],
            [800, 0],
            [1000, 40],
          ],
        ],
      ],
      {
        xLabel: "Time (years)",
        yLabel: "Height of the coast (cm)",
        caption: "Height of one point on the coast in a simplified model of a locked fault",
      },
    ).figure,
    replaces: ["rn-cascadia-7", "rn-cascadia-9"],
    items: [
      [
        "Visual information",
        "Based on the passage and the graph, what most likely happens in the model at year 500?",
        "The plates break free, and the coast drops.",
        [
          "The plates lock, and the coast begins to rise.",
          "Salt water wears away the edge of the coast.",
          "The plates stop moving, and the coast stays level.",
        ],
        2,
        "The passage says that the squeezed coast bulges upward while the plates are locked and sinks when they break free. The graph shows a sudden drop at year 500.",
      ],
      [
        "Text and graph",
        "Which statement from the passage is best illustrated by the times of the two sudden drops in the graph?",
        "The gaps between great earthquakes are not all the same length.",
        [
          "The waves of 1700 crossed the entire Pacific Ocean.",
          "Cedars cannot survive when salt water floods the ground.",
          "The first waves could reach the shore within half an hour.",
        ],
        0,
        "In the model the first drop comes after 500 years and the second only 300 years later. This matches the point that an average is not a schedule.",
      ],
    ],
  },
  "rn-dunes": {
    table: {
      caption: "Average strength of vibration at each sensor (relative units)",
      headers: ["Depth of sensor (m)", "Quiet slides", "Loud slides"],
      rows: [
        ["0.2", "6.1", "7.0"],
        ["1.0", "1.2", "5.2"],
        ["2.0", "0.4", "4.1"],
      ],
    },
    replaces: ["rn-dunes-3", "rn-dunes-7"],
    items: [
      [
        "Visual information",
        "According to the table, at which depth did quiet and loud slides differ least?",
        "0.2 m",
        ["1.0 m", "2.0 m", "The difference was equal at all depths."],
        1,
        "The differences are 0.9 at 0.2 m, 4.0 at 1.0 m and 3.7 at 2.0 m.",
      ],
      [
        "Text and table",
        "The team would most likely say that the data in the table alone cannot show whether:",
        "strong deep vibrations make a slide louder or are produced by a louder slide.",
        [
          "vibrations near the surface occur during quiet slides as well as loud ones.",
          "the deeper sensors recorded stronger signals when the slides were loud.",
          "the vibrations become weaker as the depth of the sensor increases.",
        ],
        3,
        "The table shows the other three statements directly. The passage reports the team’s caution that the deep signals could be a result of a louder slide rather than its cause.",
      ],
    ],
  },
  "rn-kelp": {
    table: {
      caption: "Average counts at four islands in the chain",
      headers: [
        "Island",
        "Otters present",
        "Urchins per m²",
        "Kelp plants per 10 m²",
        "Fish per dive",
      ],
      rows: [
        ["1", "Yes", "6", "28", "94"],
        ["2", "Yes", "9", "23", "81"],
        ["3", "No", "71", "2", "17"],
        ["4", "No", "58", "4", "22"],
      ],
    },
    replaces: ["rn-kelp-7", "rn-kelp-9"],
    items: [
      [
        "Visual information",
        "According to the table, which island had the most kelp and the fewest urchins?",
        "Island 1",
        ["Island 2", "Island 3", "Island 4"],
        0,
        "Island 1 had 28 kelp plants per 10 m² and only 6 urchins per m².",
      ],
      [
        "Text and table",
        "If otters returned to Island 3 and stayed, the passage and the table suggest that over many years the island would most likely have:",
        "fewer urchins, more kelp and more fish.",
        [
          "more urchins, less kelp and fewer fish.",
          "fewer urchins, less kelp and more fish.",
          "the same numbers of urchins, kelp and fish.",
        ],
        2,
        "Islands with otters have few urchins and many kelp plants and fish. The passage explains the chain: otters eat urchins, urchins eat kelp, and kelp supports fish.",
      ],
    ],
  },
  "rn-coral": {
    figure: graph(
      "",
      [1, 4, 1],
      [0, 70, 10],
      [
        [
          "Cool reef",
          [2.2, 61],
          [
            [1, 58],
            [2, 57],
            [3, 59],
            [4, 56],
          ],
        ],
        [
          "Transplanted",
          [1.7, 36],
          [
            [1, 60],
            [2, 48],
            [3, 33],
            [4, 22],
          ],
        ],
      ],
      {
        xLabel: "Warm season",
        yLabel: "Corals that bleached (%)",
        caption: "Results of the transplant experiment described in Passage B",
      },
    ).figure,
    replaces: ["rn-coral-6", "rn-coral-8"],
    items: [
      [
        "Visual information",
        "According to the graph, about what percent of the transplanted corals bleached in the third warm season?",
        "33%",
        ["48%", "59%", "22%"],
        1,
        "The line for the transplanted corals reads about 33% at season 3.",
      ],
      [
        "Text and graph",
        "Which claim in Passage B is most directly supported by the graph?",
        "Corals can acclimate to warmer water over several seasons.",
        [
          "The hardiest corals tend to grow more slowly than others.",
          "Gulf corals took thousands of years to adapt to heat.",
          "Some corals carry genes that help their cells survive heat.",
        ],
        3,
        "Bleaching in the transplanted corals fell from 60% to 22% in four seasons while the corals from the cool reef changed little. The graph shows nothing about growth, history or genes.",
      ],
    ],
  },
  "rn-pools": {
    table: {
      caption: "Small snails in pools with two kinds of tile (40 snails in each group)",
      headers: [
        "Tile near the ledge",
        "Feeding near shelter in the morning",
        "In the open at noon",
      ],
      rows: [
        ["Coated with algae", "28", "9"],
        ["Clean", "10", "26"],
      ],
    },
    replaces: ["rn-pools-3", "rn-pools-8"],
    items: [
      [
        "Visual information",
        "According to the table, how many more small snails were in the open at noon in pools with clean tiles than in pools with coated tiles?",
        "17",
        ["18", "26", "9"],
        1,
        "There were 26 snails in the open with clean tiles and 9 with coated tiles, a difference of 17.",
      ],
      [
        "Text and table",
        "Taken together, the passage and the table best support the conclusion that small snails were often in the open at noon because:",
        "their food was far from shelter and they covered distance slowly.",
        [
          "they could tolerate higher temperatures than large snails could.",
          "they began to move toward the ledges much later than large snails did.",
          "they were unable to find the ledges when the water became warm.",
        ],
        0,
        "Moving food close to the ledge left fewer snails in the open, and the photographs showed that small snails started on time but covered less ground. Tolerance of heat was never measured.",
      ],
    ],
  },
  "rn-acidrain": {
    table: {
      caption: "Approximate values for the United States and for rain at one northeastern forest",
      headers: ["Year", "Sulfur dioxide from power plants (million tons)", "Average pH of rain"],
      rows: [
        ["1980", "17", "4.2"],
        ["1990", "16", "4.3"],
        ["2000", "11", "4.5"],
        ["2010", "5", "4.8"],
        ["2020", "1", "5.1"],
      ],
    },
    replaces: ["rn-acidrain-7", "rn-acidrain-9"],
    items: [
      [
        "Visual information",
        "According to the table, during which period did sulfur dioxide emissions fall least?",
        "1980 to 1990",
        ["1990 to 2000", "2000 to 2010", "2010 to 2020"],
        0,
        "Emissions fell by 1 million tons from 1980 to 1990 and by 5, 6 and 4 million tons in the later periods.",
      ],
      [
        "Text and table",
        "Based on the passage and the table, the rain that fell in 2020 was:",
        "less acidic than in 1980 but still more acidic than clean rain.",
        [
          "more acidic than in 1980 but less acidic than clean rain.",
          "about as acidic as clean rain that has absorbed carbon dioxide.",
          "neutral, because emissions had fallen by more than 90 percent.",
        ],
        2,
        "A lower pH means more acid. The value of 5.1 in 2020 is above 4.2 but below 5.6, the pH that the passage gives for clean rain.",
      ],
    ],
  },
};

/** Adds the visuals to their passages. */
export const withReadingVisuals = (sets: ActWrittenSet[]): ActWrittenSet[] =>
  sets.map((set) => {
    const visual = VISUALS[set.id];
    if (!visual) return set;
    const { figure, table, replaces, items } = visual;
    return {
      ...set,
      passage: { ...set.passage, ...(figure ? { figure } : {}), ...(table ? { table } : {}) },
      questions: set.questions.map((question) => {
        const n = replaces.indexOf(question.id);
        if (n < 0) return question;
        const [skill, prompt, key, wrong, at, explanation] = items[n]!;
        const choices: string[] = [...wrong];
        choices.splice(at, 0, key);
        return { id: `${set.id}-v${n + 1}`, skill, prompt, choices, answer: at, explanation };
      }),
    };
  });
