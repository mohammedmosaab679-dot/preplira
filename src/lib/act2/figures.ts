import type { TrackFigure } from "@/lib/track-figure";

/** Diagrams for Biology and Chemistry. Questions refer to them with "@id", like the tables. */
type Entry = { text: string; figure: TrackFigure };

export const BIOLOGY_FIGURES: Record<string, Entry> = {
  f1: {
    text: "A leaf was kept at 15 °C and then at 25 °C while the light was made brighter. A negative value means that the leaf gave off more CO₂ than it took in.",
    figure: {
      kind: "lines",
      caption: "Net CO₂ uptake by a leaf",
      x: { label: "Light intensity (units)", min: 0, max: 80, step: 10 },
      y: { label: "Net CO₂ uptake (units)", min: -5, max: 20, step: 5 },
      smooth: true,
      series: [
        {
          label: "25 °C",
          at: [62, 18.6],
          points: [
            [0, -4],
            [10, 0.5],
            [20, 5],
            [40, 13],
            [60, 17],
            [80, 17.5],
          ],
        },
        {
          label: "15 °C",
          at: [62, 6.6],
          dash: true,
          points: [
            [0, -2],
            [10, 0],
            [20, 2.4],
            [30, 5],
            [40, 7],
            [60, 8.8],
            [80, 9],
          ],
        },
      ],
    },
  },
  f2: {
    text: "The family tree shows an inherited condition caused by one gene. The gene is not on a sex chromosome.",
    figure: {
      kind: "pedigree",
      caption: "Family 1",
      people: [
        { id: "1", x: 1.5, row: 1, sex: "M" },
        { id: "2", x: 3.5, row: 1, sex: "F" },
        { id: "3", x: 0.5, row: 2, sex: "F", affected: true },
        { id: "4", x: 2.5, row: 2, sex: "M" },
        { id: "5", x: 4.5, row: 2, sex: "M" },
      ],
      couples: [{ parents: ["1", "2"], children: ["3", "4", "5"] }],
    },
  },
  f3: {
    text: "The tree shows how six animals are related. Each numbered mark is a trait that first appeared at that point and was kept by all the groups after it.",
    figure: {
      kind: "tree",
      caption: "Relationships among six animals",
      groups: ["Shark", "Frog", "Mouse", "Lizard", "Crocodile", "Pigeon"],
      traits: [
        "four limbs",
        "egg with a water-holding membrane",
        "two skull openings behind each eye",
        "skull opening in front of each eye",
      ],
    },
  },
  f4: {
    text: "An electrode inside a nerve cell recorded the voltage across the membrane as a signal passed. Sodium ions are more concentrated outside the cell, and potassium ions are more concentrated inside.",
    figure: {
      kind: "lines",
      caption: "Voltage across a nerve cell membrane",
      x: { label: "Time (ms)", min: 0, max: 5, step: 1 },
      y: { label: "Voltage (mV)", min: -100, max: 60, step: 20 },
      smooth: true,
      series: [
        {
          label: "Inside of cell",
          at: [2.5, 30],
          points: [
            [0, -70],
            [1, -70],
            [1.5, -55],
            [2, 40],
            [3, -82],
            [4, -72],
            [5, -70],
          ],
        },
      ],
    },
  },
  f5: {
    text: "Two species of single-celled organisms, P and Q, eat the same bacteria. Each was grown alone and then both were grown in one flask with the same daily food supply.",
    figure: {
      kind: "lines",
      caption: "Cells per mL in the flasks",
      x: { label: "Time (days)", min: 0, max: 20, step: 4 },
      y: { label: "Cells per mL", min: 0, max: 250, step: 50 },
      smooth: true,
      series: [
        {
          label: "P alone",
          at: [14, 213],
          points: [
            [0, 5],
            [4, 60],
            [8, 170],
            [12, 198],
            [16, 200],
            [20, 200],
          ],
        },
        {
          label: "Q alone",
          at: [16, 104],
          dash: true,
          points: [
            [0, 5],
            [4, 35],
            [8, 80],
            [12, 110],
            [16, 120],
            [20, 120],
          ],
        },
        {
          label: "P with Q",
          at: [14, 180],
          points: [
            [0, 5],
            [4, 45],
            [8, 120],
            [12, 160],
            [16, 170],
            [20, 172],
          ],
        },
        {
          label: "Q with P",
          at: [10, 34],
          dash: true,
          points: [
            [0, 5],
            [4, 26],
            [8, 30],
            [12, 15],
            [16, 4],
            [20, 0],
          ],
        },
      ],
    },
  },
  f6: {
    text: "The family tree shows a recessive condition. Its gene is on the X chromosome. Person 4 is not related to the others by birth and does not carry the allele.",
    figure: {
      kind: "pedigree",
      caption: "Family 2",
      people: [
        { id: "1", x: 1.5, row: 1, sex: "M", affected: true },
        { id: "2", x: 3, row: 1, sex: "F" },
        { id: "3", x: 2.25, row: 2, sex: "F" },
        { id: "4", x: 4.2, row: 2, sex: "M" },
        { id: "5", x: 2.05, row: 3, sex: "M", affected: true },
        { id: "6", x: 3.225, row: 3, sex: "F" },
        { id: "7", x: 4.4, row: 3, sex: "M" },
      ],
      couples: [
        { parents: ["1", "2"], children: ["3"] },
        { parents: ["3", "4"], children: ["5", "6", "7"] },
      ],
    },
  },
  f7: {
    text: "Hemoglobin in red blood cells picks up oxygen in the lungs and releases it in the tissues. The graph compares the hemoglobin of an adult with that of a fetus.",
    figure: {
      kind: "lines",
      caption: "Oxygen carried by hemoglobin",
      x: { label: "Oxygen pressure (mmHg)", min: 0, max: 100, step: 20 },
      y: { label: "Hemoglobin with oxygen (%)", min: 0, max: 100, step: 20 },
      smooth: true,
      series: [
        {
          label: "Fetus",
          at: [15, 66],
          dash: true,
          points: [
            [0, 0],
            [10, 20],
            [20, 50],
            [40, 80],
            [60, 92],
            [80, 97],
            [100, 98],
          ],
        },
        {
          label: "Adult",
          at: [36, 52],
          points: [
            [0, 0],
            [10, 8],
            [20, 30],
            [40, 70],
            [60, 88],
            [80, 95],
            [100, 97],
          ],
        },
      ],
    },
  },
  f8: {
    text: "The family tree shows an inherited condition caused by one gene. The gene is not on a sex chromosome.",
    figure: {
      kind: "pedigree",
      caption: "Family 3",
      people: [
        { id: "1", x: 1.5, row: 1, sex: "M", affected: true },
        { id: "2", x: 3.5, row: 1, sex: "F", affected: true },
        { id: "3", x: 1, row: 2, sex: "M", affected: true },
        { id: "4", x: 2.5, row: 2, sex: "F" },
        { id: "5", x: 4, row: 2, sex: "F", affected: true },
      ],
      couples: [{ parents: ["1", "2"], children: ["3", "4", "5"] }],
    },
  },
};

export const CHEMISTRY_FIGURES: Record<string, Entry> = {
  f1: {
    text: "The graph shows the energy of the mixture as one mole of reactants turns into products, with and without a catalyst.",
    figure: {
      kind: "lines",
      caption: "Energy during a reaction",
      x: { label: "Progress of the reaction", min: 0, max: 10, step: 1 },
      y: { label: "Energy (kJ)", min: 0, max: 200, step: 20 },
      smooth: true,
      hideXTicks: true,
      series: [
        {
          label: "No catalyst",
          at: [5.8, 156],
          points: [
            [0, 40],
            [1.5, 40],
            [5, 160],
            [8.5, 70],
            [10, 70],
          ],
        },
        {
          label: "Catalyst",
          at: [4.2, 86],
          dash: true,
          points: [
            [0, 40],
            [1.5, 40],
            [5, 110],
            [8.5, 70],
            [10, 70],
          ],
        },
      ],
    },
  },
  f2: {
    text: "Gas A was placed alone in a sealed flask, where it changes into gas B at a constant temperature.",
    figure: {
      kind: "lines",
      caption: "Concentrations in the flask",
      x: { label: "Time (s)", min: 0, max: 40, step: 5 },
      y: { label: "Concentration (M)", min: 0, max: 1.4, step: 0.2 },
      smooth: true,
      series: [
        {
          label: "B",
          at: [30, 1.25],
          points: [
            [0, 0],
            [5, 0.6],
            [10, 0.96],
            [15, 1.14],
            [20, 1.2],
            [40, 1.2],
          ],
        },
        {
          label: "A",
          at: [30, 0.45],
          dash: true,
          points: [
            [0, 1],
            [5, 0.7],
            [10, 0.52],
            [15, 0.43],
            [20, 0.4],
            [40, 0.4],
          ],
        },
      ],
    },
  },
  f3: {
    text: "The vapor pressure of three liquids was measured. A liquid boils when its vapor pressure equals the pressure around it.",
    figure: {
      kind: "lines",
      caption: "Vapor pressure and temperature",
      x: { label: "Temperature (°C)", min: 0, max: 100, step: 10 },
      y: { label: "Vapor pressure (kPa)", min: 0, max: 120, step: 20 },
      smooth: true,
      series: [
        {
          label: "J",
          at: [22, 85],
          points: [
            [0, 25],
            [10, 39],
            [20, 59],
            [30, 86],
            [35, 101],
            [39, 118],
          ],
        },
        {
          label: "K",
          at: [66, 85],
          points: [
            [0, 2],
            [20, 6],
            [40, 18],
            [60, 47],
            [70, 72],
            [78, 100],
            [82, 118],
          ],
        },
        {
          label: "L",
          at: [88, 48],
          points: [
            [0, 1],
            [20, 2],
            [40, 7],
            [60, 20],
            [80, 47],
            [90, 70],
            [100, 101],
          ],
        },
      ],
    },
  },
  f4: {
    text: "A 10.0 g sample of a solid was heated at a steady rate until it had all become a gas.",
    figure: {
      kind: "lines",
      caption: "Heating curve of the sample",
      x: { label: "Heat added (kJ)", min: 0, max: 10, step: 1 },
      y: { label: "Temperature (°C)", min: 0, max: 200, step: 20 },
      series: [
        {
          label: "Sample",
          at: [3.6, 120],
          points: [
            [0, 20],
            [0.5, 60],
            [2, 60],
            [4, 160],
            [9, 160],
            [9.5, 190],
          ],
        },
      ],
    },
  },
  f5: {
    text: "The pressure and volume of a fixed amount of an ideal gas were measured at two constant temperatures. Curve 1 was measured at 300 K.",
    figure: {
      kind: "lines",
      caption: "Pressure and volume of a gas",
      x: { label: "Volume (L)", min: 0, max: 12, step: 2 },
      y: { label: "Pressure (atm)", min: 0, max: 12, step: 2 },
      smooth: true,
      series: [
        {
          label: "Curve 2",
          at: [4.4, 6.6],
          dash: true,
          points: [
            [2, 12],
            [3, 8],
            [4, 6],
            [6, 4],
            [8, 3],
            [12, 2],
          ],
        },
        {
          label: "Curve 1",
          at: [1.1, 2.4],
          points: [
            [1, 12],
            [1.5, 8],
            [2, 6],
            [3, 4],
            [4, 3],
            [6, 2],
            [8, 1.5],
            [12, 1],
          ],
        },
      ],
    },
  },
  f6: {
    text: "The graph shows how the speeds of the molecules in one sample of gas are spread at two temperatures.",
    figure: {
      kind: "lines",
      caption: "Speeds of gas molecules",
      x: { label: "Speed (m/s)", min: 0, max: 1400, step: 200 },
      y: { label: "Share of molecules (units)", min: 0, max: 10, step: 2 },
      smooth: true,
      series: [
        {
          label: "R",
          at: [500, 8.5],
          points: [
            [0, 0],
            [100, 1.6],
            [250, 6.6],
            [400, 9],
            [550, 6.8],
            [750, 2.4],
            [950, 0.5],
            [1150, 0.1],
            [1400, 0],
          ],
        },
        {
          label: "S",
          at: [900, 4.6],
          dash: true,
          points: [
            [0, 0],
            [100, 0.6],
            [300, 3.4],
            [500, 5.8],
            [620, 6.3],
            [800, 5],
            [1000, 2.7],
            [1200, 1.1],
            [1400, 0.3],
          ],
        },
      ],
    },
  },
};
