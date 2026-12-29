import type { EstPaper } from "../types";

export const PAPER: EstPaper = {
  subject: "biology",
  form: 1,
  passages: [
    {
      id: "bio1-cell",
      title: "Structures in a plant cell",
      intro:
        "Match each function to the structure that performs it. Each structure may be used once, more than once, or not at all.",
    },
    {
      id: "bio1-water",
      title: "Water in the environment",
      intro:
        "Select the process described in each question. A process may be used once, more than once, or not at all.",
    },
    {
      id: "bio1-change",
      title: "Evolutionary processes",
      intro:
        "Identify the process illustrated by each observation. Each process may be used once, more than once, or not at all.",
    },
    {
      id: "bio1-digest",
      title: "Human digestion",
      intro:
        "Match each description to an organ. An organ may be used once, more than once, or not at all.",
    },
    {
      id: "bio1-flies",
      title: "Body color and wing length",
      paragraphs: [
        "True-breeding gray flies with long wings were crossed with true-breeding black flies with short wings. All the F1 flies were gray with long wings. F1 flies were then crossed with each other.",
      ],
      table: {
        caption: "F2 offspring of the cross",
        headers: ["Body", "Wings", "Number"],
        rows: [
          ["Gray", "Long", "281"],
          ["Gray", "Short", "94"],
          ["Black", "Long", "92"],
          ["Black", "Short", "33"],
        ],
      },
    },
    {
      id: "bio1-lions",
      title: "A DNA marker in lions",
      paragraphs: [
        "A zoo compared one DNA marker in a lion cub, its mother and three males. The marker is a short sequence that repeats. Each number is the count of repeats on one of the lion's two copies.",
      ],
      table: {
        caption: "Number of repeats at one DNA marker",
        headers: ["Lion", "Copy 1", "Copy 2"],
        rows: [
          ["Cub", "5", "8"],
          ["Mother", "5", "6"],
          ["Male 1", "6", "9"],
          ["Male 2", "8", "11"],
          ["Male 3", "5", "7"],
        ],
      },
    },
    {
      id: "bio1-exercise",
      title: "Exercise and circulation",
      paragraphs: [
        "A healthy volunteer was tested at rest, while jogging and during an all-out sprint. All values are per minute except blood lactate.",
      ],
      table: {
        caption: "Body measurements at three levels of activity",
        headers: [
          "Activity",
          "Heart rate",
          "Breaths",
          "Blood lactate (mmol/L)",
          "Skin blood flow (L)",
        ],
        rows: [
          ["Rest", "68", "14", "1.0", "0.5"],
          ["Jog", "124", "26", "2.1", "1.9"],
          ["Sprint", "182", "42", "9.6", "1.4"],
        ],
      },
    },
    {
      id: "bio1-stream",
      title: "Water quality near a farm",
      paragraphs: [
        "A stream flows past a large farm. Scientists sampled the water above the farm and at three points below it on the same summer day.",
      ],
      table: {
        caption: "Water samples from one stream",
        headers: ["Place", "Nitrate (mg/L)", "Algae (units)", "Oxygen (mg/L)", "Fish species"],
        rows: [
          ["Above the farm", "0.4", "3", "9.1", "11"],
          ["At the farm", "6.2", "20", "8.0", "8"],
          ["2 km below", "5.0", "48", "3.1", "2"],
          ["10 km below", "1.1", "9", "7.9", "9"],
        ],
      },
    },
    {
      id: "bio1-lizards",
      title: "Lizard relationships",
      paragraphs: [
        "A 1,000-base stretch of DNA was compared in four species of lizards. Each number is how many bases differ between two species. Species R and S both live on tree trunks and have the same short legs and flat body.",
      ],
      table: {
        caption: "Number of DNA differences",
        headers: ["Species", "P", "Q", "R", "S"],
        rows: [
          ["P", "0", "4", "18", "36"],
          ["Q", "4", "0", "18", "35"],
          ["R", "18", "18", "0", "36"],
          ["S", "36", "35", "36", "0"],
        ],
      },
    },
    {
      id: "bio1-entry",
      title: "Transport into red blood cells",
      paragraphs: [
        "Mature human red blood cells were placed in solutions of three substances. The table gives the rate at which each substance first entered the cells.",
      ],
      table: {
        caption: "Rate of entry (units per minute)",
        headers: ["Concentration outside (mM)", "Glucose", "Oxygen", "Sucrose"],
        rows: [
          ["1", "10", "5", "0"],
          ["2", "18", "10", "0"],
          ["4", "30", "20", "0"],
          ["8", "38", "40", "0"],
          ["16", "40", "80", "0"],
        ],
      },
    },
    {
      id: "bio1-eyes",
      title: "Inheritance of eye color",
      paragraphs: [
        "In fruit flies, one gene gives red or white eyes. Flies have XX females and XY males. True-breeding parents were used in crosses 1 and 2. The parents of cross 3 were the offspring of cross 1.",
      ],
      table: {
        caption: "Eye color in three crosses",
        headers: ["Cross", "Female parent", "Male parent", "Daughters", "Sons"],
        rows: [
          ["1", "Red", "White", "All red", "All red"],
          ["2", "White", "Red", "All red", "All white"],
          ["3", "Red", "Red", "All red", "Half red, half white"],
        ],
      },
    },
    {
      id: "bio1-alleles",
      title: "Allele frequencies over time",
      paragraphs: [
        "Three populations of a flowering plant were followed for 20 generations. All started with the same frequency of allele A, which has no known effect on survival or seed number.",
      ],
      table: {
        caption: "Frequency of allele A",
        headers: [
          "Population",
          "Plants in each generation",
          "Generation 0",
          "Generation 10",
          "Generation 20",
        ],
        rows: [
          ["1", "20", "0.50", "0.75", "1.00"],
          ["2", "20", "0.50", "0.30", "0.10"],
          ["3", "5,000", "0.50", "0.51", "0.49"],
        ],
      },
    },
  ],
  questions: [
    {
      id: "est-biology-1-1",
      part: "a",
      passageId: "bio1-cell",
      domain: "Cell Structure and Molecular Biology",
      skill: "Ribosome assembly",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Where are ribosomal RNA and proteins assembled into ribosomal subunits?",
      choices: [
        "Central vacuole",
        "Golgi apparatus",
        "Nucleolus",
        "Rough endoplasmic reticulum",
        "Chloroplast",
      ],
      answer: 2,
      explanation:
        "The nucleolus assembles the subunits that leave the nucleus. Ribosomes on the rough endoplasmic reticulum are already assembled and making proteins.",
    },
    {
      id: "est-biology-1-2",
      part: "a",
      passageId: "bio1-cell",
      domain: "Cell Structure and Molecular Biology",
      skill: "Turgor pressure",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which compartment expands as it takes up water and helps keep a mature leaf cell firm?",
      choices: [
        "Central vacuole",
        "Golgi apparatus",
        "Nucleolus",
        "Rough endoplasmic reticulum",
        "Chloroplast",
      ],
      answer: 0,
      explanation:
        "The central vacuole holds cell sap. As it fills, the cell contents press against the wall. Chloroplasts use water in photosynthesis but store little of the cell's water.",
    },
    {
      id: "est-biology-1-3",
      part: "a",
      passageId: "bio1-cell",
      domain: "Cell Structure and Molecular Biology",
      skill: "Protein sorting",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which structure receives proteins from the endoplasmic reticulum and sorts them into vesicles for different destinations?",
      choices: [
        "Central vacuole",
        "Golgi apparatus",
        "Nucleolus",
        "Rough endoplasmic reticulum",
        "Chloroplast",
      ],
      answer: 1,
      explanation:
        "The Golgi apparatus modifies and sorts incoming proteins. The rough endoplasmic reticulum is where many of those proteins first enter the secretory pathway.",
    },
    {
      id: "est-biology-1-4",
      part: "a",
      passageId: "bio1-cell",
      domain: "Cell Structure and Molecular Biology",
      skill: "Carbon fixation",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which structure contains the enzymes of the Calvin cycle in its stroma?",
      choices: [
        "Central vacuole",
        "Golgi apparatus",
        "Nucleolus",
        "Rough endoplasmic reticulum",
        "Chloroplast",
      ],
      answer: 4,
      explanation:
        "The stroma is the fluid surrounding the thylakoids in a chloroplast. The central vacuole contains fluid too, but its sap lacks the carbon-fixing machinery of the stroma.",
    },
    {
      id: "est-biology-1-5",
      part: "a",
      passageId: "bio1-water",
      domain: "Ecology",
      skill: "Water cycle",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which process carries rainwater across the surface of a hillside into a stream?",
      choices: ["Condensation", "Infiltration", "Transpiration", "Surface runoff", "Evaporation"],
      answer: 3,
      explanation:
        "Runoff travels over land toward lower ground. Infiltration takes water down into the soil, even on the same hillside.",
    },
    {
      id: "est-biology-1-6",
      part: "a",
      passageId: "bio1-water",
      domain: "Ecology",
      skill: "Water vapor in the atmosphere",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which process forms tiny liquid droplets as moist air cools in a rising air mass?",
      choices: ["Condensation", "Infiltration", "Transpiration", "Surface runoff", "Evaporation"],
      answer: 0,
      explanation:
        "Condensation changes water vapor into liquid droplets. Evaporation reverses that change by adding vapor to the air.",
    },
    {
      id: "est-biology-1-7",
      part: "a",
      passageId: "bio1-water",
      domain: "Ecology",
      skill: "Water flux through vegetation",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which term specifically describes the loss of water vapor from a forest canopy through leaf pores?",
      choices: ["Condensation", "Infiltration", "Transpiration", "Surface runoff", "Evaporation"],
      answer: 2,
      explanation:
        "Transpiration includes the escape of vapor through stomata. Evaporation also occurs from open water and soil, so it does not specify the route through plants.",
    },
    {
      id: "est-biology-1-8",
      part: "a",
      passageId: "bio1-water",
      domain: "Ecology",
      skill: "Soil water",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which process begins when water from a puddle enters pores at the soil surface?",
      choices: ["Condensation", "Infiltration", "Transpiration", "Surface runoff", "Evaporation"],
      answer: 1,
      explanation:
        "Infiltration is the entry of surface water into soil. Runoff moves water along the ground while it is still on the surface.",
    },
    {
      id: "est-biology-1-9",
      part: "a",
      passageId: "bio1-change",
      domain: "Classification and Evolution",
      skill: "Gene flow",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process transfers alleles between island and mainland plants when wind carries mainland pollen to island flowers and seeds form?",
      choices: [
        "Mutation",
        "Genetic drift",
        "Stabilizing selection",
        "Gene flow",
        "Directional selection",
      ],
      answer: 3,
      explanation:
        "Successful fertilization introduces alleles from another population by gene flow. A mutation would change a DNA sequence, whereas pollen can carry an existing allele.",
    },
    {
      id: "est-biology-1-10",
      part: "a",
      passageId: "bio1-change",
      domain: "Classification and Evolution",
      skill: "Stabilizing selection",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process favors intermediate shell thickness over both extremes in each generation of a snail species?",
      choices: [
        "Mutation",
        "Genetic drift",
        "Stabilizing selection",
        "Gene flow",
        "Directional selection",
      ],
      answer: 2,
      explanation:
        "Stabilizing selection favors the middle of a trait distribution. Directional selection favors a shift toward one end.",
    },
    {
      id: "est-biology-1-11",
      part: "a",
      passageId: "bio1-change",
      domain: "Classification and Evolution",
      skill: "Random allele loss",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process accounts for the loss of a rare allele when the few seeds that sprout are a random sample of the seed bank?",
      choices: [
        "Mutation",
        "Genetic drift",
        "Stabilizing selection",
        "Gene flow",
        "Directional selection",
      ],
      answer: 1,
      explanation:
        "Genetic drift changes allele frequencies through chance sampling. Selection would require a consistent advantage associated with a heritable difference.",
    },
    {
      id: "est-biology-1-12",
      part: "a",
      passageId: "bio1-change",
      domain: "Classification and Evolution",
      skill: "Origin of alleles",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process creates a new allele when a copying error replaces one base pair in a gene?",
      choices: [
        "Mutation",
        "Genetic drift",
        "Stabilizing selection",
        "Gene flow",
        "Directional selection",
      ],
      answer: 0,
      explanation:
        "A lasting change in the DNA sequence is a mutation. Gene flow can bring an allele to a new location, but the sequence would already exist elsewhere.",
    },
    {
      id: "est-biology-1-13",
      part: "a",
      passageId: "bio1-digest",
      domain: "Body Systems and Plants",
      skill: "Bile production",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which organ produces the bile that helps disperse fat into small droplets?",
      choices: ["Stomach", "Gallbladder", "Pancreas", "Small intestine", "Liver"],
      answer: 4,
      explanation:
        "Liver cells secrete bile. The gallbladder concentrates and stores bile until it is released into the small intestine.",
    },
    {
      id: "est-biology-1-14",
      part: "a",
      passageId: "bio1-digest",
      domain: "Body Systems and Plants",
      skill: "Digestive secretions",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which organ sends a mixture of lipase, amylase and inactive protein-digesting enzymes through a duct into the duodenum?",
      choices: ["Stomach", "Gallbladder", "Pancreas", "Small intestine", "Liver"],
      answer: 2,
      explanation:
        "The pancreas delivers these enzymes through its duct. The small intestine receives them and also has enzymes attached to its own lining.",
    },
    {
      id: "est-biology-1-15",
      part: "a",
      passageId: "bio1-digest",
      domain: "Body Systems and Plants",
      skill: "Nutrient absorption",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "In which organ do villi contain lymph vessels that take up much of the absorbed dietary fat?",
      choices: ["Stomach", "Gallbladder", "Pancreas", "Small intestine", "Liver"],
      answer: 3,
      explanation:
        "Each intestinal villus contains a lymph vessel called a lacteal that receives packaged fats. The stomach has folds but lacks these absorptive villi.",
    },
    {
      id: "est-biology-1-16",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Osmosis",
      level: "application",
      difficulty: "easy",
      prompt:
        "A flexible bag weighs 50 g and contains a 10% sugar solution. Only water can pass through the bag. What will happen when the bag is immersed in a large volume of 4% solution of the same sugar at the same pressure?",
      choices: [
        "It will lose mass as water moves out.",
        "It will gain mass as sugar moves in.",
        "It will gain mass as water moves in.",
        "It will lose mass as sugar moves out.",
        "It will stay at 50 g because sugar is trapped.",
      ],
      answer: 2,
      explanation:
        "Water enters the more concentrated solution by osmosis, increasing the bag's mass. Sugar stays inside, but that restriction still allows a net movement of water.",
    },
    {
      id: "est-biology-1-17",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Root absorption",
      level: "application",
      difficulty: "easy",
      prompt:
        "Radish seedlings with root hairs absorb 6.0 mL of water in a day. Matched seedlings with the hairs removed absorb 1.5 mL. Which property of root hairs best accounts for the difference?",
      choices: [
        "They shorten the path from leaves to roots.",
        "They store the water lost by leaf cells.",
        "They pump water directly through the xylem.",
        "They produce sugars by trapping sunlight.",
        "They enlarge the absorbing surface of the root.",
      ],
      answer: 4,
      explanation:
        "Each hair extends the absorbing surface into the soil, giving water more membrane to cross. Root hairs take up water by osmosis, so a pump pushing water through xylem is unnecessary.",
    },
    {
      id: "est-biology-1-18",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Testcross",
      level: "application",
      difficulty: "easy",
      prompt:
        "Tall stems (T) are dominant to short stems (t). A tall plant crossed with a short plant produces equal numbers of tall and short offspring in a large sample. What proportion of the tall parent's pollen is expected to carry t?",
      choices: ["1/4", "1/2", "2/3", "3/4", "1"],
      answer: 1,
      check: "1/2",
      explanation:
        "A short offspring receives t from both parents. The tall parent must therefore be Tt and passes t to half its pollen. A quarter would be the chance of tt from two heterozygotes, a different cross.",
    },
    {
      id: "est-biology-1-19",
      part: "b",
      domain: "Ecology",
      skill: "Trophic transfer efficiency",
      level: "application",
      difficulty: "medium",
      prompt:
        "In one year, grassland producers store 24,000 kJ/m² in new tissue. Herbivores feeding on them store 1,800 kJ/m² in new tissue. What percentage of the energy stored in new plant tissue is transferred to new herbivore tissue?",
      choices: ["7.5%", "10%", "13.3%", "75%", "92.5%"],
      answer: 0,
      check: "1800/24000*100",
      explanation:
        "Divide the energy stored by herbivores by the energy stored by producers and multiply by 100. The result is 7.5%. The common estimate of 10% does not replace the measured values.",
    },
    {
      id: "est-biology-1-20",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Classification of infectious agents",
      level: "application",
      difficulty: "easy",
      prompt:
        "Sap from diseased tobacco leaves remains infectious after filtration through a membrane that retains bacteria. The infectious agent multiplies in living leaves but fails to multiply in nutrient broth. Which agent best fits both observations?",
      choices: [
        "A fungal spore",
        "A free-living protist",
        "A bacterial toxin",
        "A plant virus",
        "A parasitic bacterium",
      ],
      answer: 3,
      explanation:
        "A plant virus can pass a bacteria-retaining filter and use living cells to make more virus particles. A dissolved toxin could also pass the filter, but it could not replicate in the leaves.",
    },
    {
      id: "est-biology-1-21",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Membrane fluidity",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Researchers label mouse cell surface proteins red and human cell surface proteins green. They fuse a mouse cell with a human cell. After 40 minutes the labels mix across the surface at 37 °C but stay in separate halves at 5 °C. Which conclusion best fits the experiment?",
      choices: [
        "The labeled proteins cross into the cytoplasm at 37 °C.",
        "Membrane proteins can move laterally in the bilayer.",
        "Each protein stays fixed to its original patch of membrane.",
        "Cold breaks the bonds attaching dyes to the proteins.",
        "The fused cells must synthesize new labels to mix colors.",
      ],
      answer: 1,
      explanation:
        "The original labels spread along the shared membrane, indicating sideways movement that slows in the cold. Movement into the cytoplasm would remove a surface signal instead of spreading it across the surface.",
    },
    {
      id: "est-biology-1-22",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Cell cycle timing",
      level: "application",
      difficulty: "medium",
      prompt:
        "In a randomly sampled, asynchronous root tip, 170 of 200 cycling cells are in interphase. If each cell cycle lasts 20 hours and the fraction observed in a stage approximates the fraction of time spent there, how long is interphase?",
      choices: ["3 hours", "8.5 hours", "15 hours", "17 hours", "23.5 hours"],
      answer: 3,
      check: "170/200*20",
      explanation:
        "Interphase accounts for 170/200 of the cycle, so it takes about 0.85 × 20 = 17 hours. The remaining 3 hours represent cells in mitosis.",
    },
    {
      id: "est-biology-1-23",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Intestinal pH",
      level: "application",
      difficulty: "medium",
      prompt:
        "A human intestinal enzyme works at 0, 5, 21 and 48 units per minute at pH 2, 5, 7 and 8, respectively. Food arrives from the stomach at about pH 2. How does bicarbonate delivered to the small intestine help this enzyme?",
      choices: [
        "It lowers pH toward the enzyme's peak rate.",
        "It supplies substrate for the enzyme to digest.",
        "It converts the intestinal enzyme to stomach acid.",
        "It keeps the stomach contents at their original pH.",
        "It neutralizes acid and raises enzyme activity.",
      ],
      answer: 4,
      explanation:
        "Bicarbonate neutralizes incoming acid. The measured rate increases as pH rises from 2 to 8, so further acidification would keep the enzyme near its lowest tested activity.",
    },
    {
      id: "est-biology-1-24",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Relative fossil ages",
      level: "application",
      difficulty: "easy",
      prompt:
        "In an undisturbed sequence of sedimentary layers, a volcanic ash bed formed 66 million years ago. Fossil A lies below it and fossil B lies above it. Both were buried where they formed. Which age assignment fits?",
      choices: [
        "A is older than the ash and B is younger.",
        "B is older than 66 million years and A is younger.",
        "Both fossils date to exactly 66 million years ago.",
        "Both fossils are younger than 66 million years.",
        "Both fossils are older than 66 million years.",
      ],
      answer: 0,
      explanation:
        "The lower layer accumulated before the ash fell, and the upper layer accumulated afterward. The date measures the age of the ash itself, so assigning that exact date to both fossils ignores their positions.",
    },
    {
      id: "est-biology-1-25",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "DNA base composition",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "One strand of a DNA duplex contains 20% adenine, 30% thymine, 10% guanine and 40% cytosine. What percentage of all the bases in the duplex are guanine?",
      choices: ["10%", "20%", "40%", "25%", "50%"],
      answer: 3,
      check: "(10+40)/2",
      explanation:
        "For every 100 bases on the given strand, 10 are guanine and 40 cytosines pair with guanines on the other strand. That gives 50 guanines among 200 bases. Using 50% counts both strands' guanines against only one strand's length.",
    },
    {
      id: "est-biology-1-26",
      part: "b",
      passageId: "bio1-flies",
      domain: "Genetics and Heredity",
      skill: "Phenotypic ratios",
      level: "application",
      difficulty: "medium",
      prompt:
        "When the F2 flies are grouped by body color alone, which ratio most closely describes the number of gray flies to the number of black flies?",
      choices: ["9 to 1", "3 to 1", "1 to 1", "9 to 7", "1 to 3"],
      answer: 1,
      check: "(281+94)/(92+33)",
      explanation:
        "There are 281 + 94 = 375 gray flies and 92 + 33 = 125 black flies. Dividing both by 125 gives 3 to 1. Comparing only gray long-winged flies with black short-winged flies leaves out two groups.",
    },
    {
      id: "est-biology-1-27",
      part: "b",
      passageId: "bio1-lions",
      domain: "Genetics and Heredity",
      skill: "Marker inheritance",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "The mother has another cub with male 2. Assuming ordinary inheritance at this autosomal marker, what is the probability that the new cub has repeat counts of 6 and 11, in either order?",
      choices: ["1/8", "1/2", "3/4", "1/4", "1"],
      answer: 3,
      check: "1/2 * 1/2",
      explanation:
        "Only the mother can supply 6 and only male 2 can supply 11. Each transmits the required copy half the time, giving 1/2 × 1/2 = 1/4. Reversing the order adds no second route.",
    },
    {
      id: "est-biology-1-28",
      part: "b",
      passageId: "bio1-exercise",
      domain: "Body Systems and Plants",
      skill: "Cardiac output",
      level: "application",
      difficulty: "medium",
      prompt:
        "While jogging, the volunteer's left ventricle ejects 110 mL per beat. What volume does it pump in one minute of jogging, to the nearest tenth of a liter?",
      choices: ["13.6 L", "1.4 L", "7.5 L", "20.0 L", "6.2 L"],
      answer: 0,
      check: "Math.round(124*110/1000*10)/10",
      explanation:
        "At 124 beats per minute the ventricle pumps 124 × 110 = 13,640 mL, or 13.64 L. Using 68 beats per minute gives the output for the resting heart rate with the stated stroke volume.",
    },
    {
      id: "est-biology-1-29",
      part: "b",
      passageId: "bio1-exercise",
      domain: "Body Systems and Plants",
      skill: "Minute ventilation",
      level: "application",
      difficulty: "medium",
      prompt:
        "Each breath moves 0.50 L of air at rest and 1.8 L while jogging. About how many times as much air does the volunteer move in a minute of jogging as in a minute of rest?",
      choices: ["1.9 times", "3.6 times", "6.7 times", "46.8 times", "2.4 times"],
      answer: 2,
      check: "26*1.8/(14*0.5)",
      explanation:
        "Jogging moves 26 × 1.8 = 46.8 L per minute and resting moves 14 × 0.50 = 7 L per minute. Their ratio is about 6.7. The ratio of 3.6 compares single breaths and misses the faster breathing.",
    },
    {
      id: "est-biology-1-30",
      part: "b",
      passageId: "bio1-stream",
      domain: "Ecology",
      skill: "Daily oxygen cycle",
      level: "application",
      difficulty: "medium",
      prompt:
        "A sensor 2 km below the farm records a further drop in dissolved oxygen after sunset. Which change in the algae would contribute to this drop?",
      choices: [
        "They release more oxygen as the water cools.",
        "They switch from respiration to photosynthesis.",
        "They begin to use nitrate in place of oxygen.",
        "They stop both gas exchange and respiration.",
        "They keep respiring as photosynthesis stops.",
      ],
      answer: 4,
      explanation:
        "Respiration consumes oxygen in both light and darkness. After sunset photosynthesis stops replacing that oxygen. Algae already respire during daylight, so nightfall does not switch respiration on for the first time.",
    },
    {
      id: "est-biology-1-31",
      part: "b",
      passageId: "bio1-stream",
      domain: "Ecology",
      skill: "Nutrient pollution",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "The daytime sample with the most algae has the least dissolved oxygen. Which finding would best explain how a large algal bloom could produce this pattern even in sunlight?",
      choices: [
        "Algae take up nitrate most rapidly nearest the farm.",
        "The stream runs more quickly below the sampling site.",
        "The algae release oxygen when supplied with light.",
        "Bacteria consume oxygen as they digest dead algae.",
        "Fewer fish remain to take up oxygen through gills.",
      ],
      answer: 3,
      explanation:
        "Decay can support enough bacterial respiration to consume oxygen faster than living algae replace it. Fewer fish would reduce oxygen demand, which by itself would tend to raise oxygen levels.",
    },
    {
      id: "est-biology-1-32",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Enzyme inhibition",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "At low substrate concentration an enzyme forms 30 units of product per minute without drug D and 12 with it. At very high substrate concentration the rate reaches 80 units per minute in both trials. Which model best explains both observations?",
      choices: [
        "The drug permanently destroys some enzyme molecules.",
        "The drug prevents the enzyme from releasing bound product.",
        "The drug lowers the pH enough to denature the enzyme.",
        "The drug removes a fixed fraction of product before measurement.",
        "The drug and substrate compete for the same active site.",
      ],
      answer: 4,
      explanation:
        "At high concentration the substrate outcompetes a reversible inhibitor, restoring the same maximum rate. Permanently losing active sites would lower the maximum rate even with abundant substrate.",
    },
    {
      id: "est-biology-1-33",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Regulation of bacterial genes",
      level: "application",
      difficulty: "medium",
      prompt:
        "A bacterial repressor normally binds DNA and blocks transcription when lactose is absent. Lactose lifts this block. In a mutant, the repressor cannot bind DNA. With all other conditions favorable, when will the genes be transcribed?",
      choices: [
        "Only while lactose is present",
        "Both with and without lactose",
        "Only while lactose is absent",
        "Only just after lactose is removed",
        "Neither with nor without lactose",
      ],
      answer: 1,
      explanation:
        "The mutant repressor cannot occupy the DNA site, so the block is absent under both conditions. Transcription only in the presence of lactose describes the original control system.",
    },
    {
      id: "est-biology-1-34",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Environmental effects on variation",
      level: "application",
      difficulty: "medium",
      prompt:
        "Cuttings from a single plant grow to 80 cm at 200 m elevation and to 20 cm at 3,000 m elevation. Assuming the cuttings remain genetically identical, which conclusion is justified?",
      choices: [
        "Growing conditions can affect the height of a single genotype.",
        "Plants at high elevation have acquired a new allele for height.",
        "Air pressure alone accounts for the entire height difference.",
        "The original plant carried different genes in each cutting.",
        "The shorter plants will produce shorter offspring at every site.",
      ],
      answer: 0,
      explanation:
        "One genotype produced different heights at two sites. The experiment varies several conditions together, including temperature and air pressure, so it cannot isolate air pressure as the cause.",
    },
    {
      id: "est-biology-1-35",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Phototropism",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Grass shoots lit from one side bend toward the lamp. An opaque cap on the tip prevents bending, but an opaque sleeve around the base allows bending. Clear caps have no effect. In bending shoots the curve forms below the tip. Which model fits all the results?",
      choices: [
        "The base detects light and the tip grows unevenly.",
        "Each region must receive light to grow unequally.",
        "The tip detects light and signals growth below it.",
        "The cap's weight prevents growth throughout the shoot.",
        "Light acts directly on the curved region alone.",
      ],
      answer: 2,
      explanation:
        "Only blocking light at the tip prevents the response, yet growth differs farther down the shoot. A signal must connect the two regions. The clear cap controls for the weight of a covering.",
    },
    {
      id: "est-biology-1-36",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Isotope tracing",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Algae in light receive water labeled with heavy oxygen (¹⁸O) and ordinary CO₂. The gas they release contains ¹⁸O₂. In a second trial only the CO₂ carries the label, and the oxygen gas contains no label. Which process accounts for the gas collected?",
      choices: [
        "Splitting carbon dioxide during carbon fixation",
        "Breaking down glucose during respiration",
        "Joining carbon dioxide to a five-carbon sugar",
        "Releasing oxygen stored before the trials",
        "Splitting water during the light reactions",
      ],
      answer: 4,
      explanation:
        "The label reaches the gas only when it starts in water. Photosystem II splits water and releases oxygen. Carbon dioxide supplies carbon to sugars, but its labeled oxygen did not appear in the gas.",
    },
    {
      id: "est-biology-1-37",
      part: "b",
      passageId: "bio1-lizards",
      domain: "Classification and Evolution",
      skill: "Molecular clock",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The lineages of P and R diverged about 9 million years ago. Assuming the same steady rate of DNA change in all lineages and negligible repeated changes at a site, when did P and Q diverge?",
      choices: [
        "2 million years ago",
        "4 million years ago",
        "4.5 million years ago",
        "0.5 million years ago",
        "1 million years ago",
      ],
      answer: 0,
      check: "9*4/18",
      explanation:
        "P and Q differ at 4 sites compared with 18 for P and R, so the time is 9 × 4/18 = 2 million years. Both comparisons include changes in two lineages, so halving the result again would count that correction twice.",
    },
    {
      id: "est-biology-1-38",
      part: "b",
      passageId: "bio1-lizards",
      domain: "Classification and Evolution",
      skill: "Independent evidence of common ancestry",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Which result from a second, independently inherited DNA region would most strongly support the branching order suggested by the table?",
      choices: [
        "R and S match each other most closely, followed by P.",
        "All six pairs differ by the same number of bases.",
        "P and R match most closely, with S most distant.",
        "P and Q are closest, then R joins them, then S.",
        "P and Q are closest, and R and S form a sister pair.",
      ],
      answer: 3,
      explanation:
        "P and Q differ by just 4 bases. R differs from both by 18, while S differs from all three by about 36. Grouping R with S solely because they look alike conflicts with their large DNA distance.",
    },
    {
      id: "est-biology-1-39",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Transport in a stem",
      level: "application",
      difficulty: "medium",
      prompt:
        "A gardener removes a complete ring of tissue just beneath the bark of a tree. The leaves remain green for weeks, sugars accumulate above the cut and the roots gradually die. Which tissue has lost its transport function at the cut?",
      choices: [
        "Water-conducting xylem",
        "Protective cork",
        "Sugar-conducting phloem",
        "Dividing vascular cambium",
        "Storage tissue in the pith",
      ],
      answer: 2,
      explanation:
        "Phloem carries sugars from the leaves toward sinks such as roots. Cutting it traps sugar above the ring. Severe xylem damage would quickly interrupt the water supply to the leaves.",
    },
    {
      id: "est-biology-1-40",
      part: "b",
      domain: "Ecology",
      skill: "Nitrogen fixation",
      level: "application",
      difficulty: "medium",
      prompt:
        "Bean seedlings turn yellow in sterile soil with no usable nitrogen. Adding live bacteria from healthy bean root nodules restores growth without adding fertilizer. Which conversion by the bacteria best explains this result?",
      choices: [
        "Nitrate to nitrogen gas",
        "Nitrogen gas to ammonia",
        "Ammonium to nitrate",
        "Protein to amino acids",
        "Nitrite to nitrate",
      ],
      answer: 1,
      explanation:
        "Nitrogen-fixing bacteria in nodules use atmospheric nitrogen to make ammonia that can supply the plant with nitrogen. Nitrification requires a source of ammonium that the deficient soil lacks.",
    },
    {
      id: "est-biology-1-41",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Viral nucleic acids",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The complete genome of a virus contains 31% adenine, 19% uracil, 28% guanine and 22% cytosine. Assuming standard bases and pairing, which description best fits the genome?",
      choices: [
        "Double-stranded RNA",
        "Single-stranded DNA",
        "Single-stranded RNA",
        "Double-stranded DNA",
        "A fully paired DNA–RNA hybrid",
      ],
      answer: 2,
      explanation:
        "Uracil identifies RNA. A fully paired RNA duplex would have equal percentages of adenine and uracil and of guanine and cytosine. Both pairs differ, and a hybrid would also contain DNA bases such as thymine.",
    },
    {
      id: "est-biology-1-42",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Restriction fragments",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A circular plasmid of 5,000 base pairs is cut completely at positions 500, 2,000 and 4,200. How long is the largest resulting fragment?",
      choices: [
        "800 base pairs",
        "1,300 base pairs",
        "1,500 base pairs",
        "4,200 base pairs",
        "2,200 base pairs",
      ],
      answer: 4,
      check: "Math.max(2000-500,4200-2000,5000-4200+500)",
      explanation:
        "The successive gaps are 1,500 and 2,200 base pairs. The fragment across the numbering origin spans 800 + 500 = 1,300 base pairs. Treating 4,200 as a length ignores the two earlier cuts.",
    },
    {
      id: "est-biology-1-43",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Immune memory",
      level: "application",
      difficulty: "medium",
      prompt:
        "After a person's first exposure to a viral antigen, antibody concentration peaks at 10 units on day 14. A year later the same antigen produces a peak of 160 units on day 4. What accounts for the earlier, larger peak?",
      choices: [
        "Memory B cells rapidly give rise to plasma cells.",
        "The liver releases antibodies stored for a year.",
        "Red blood cells divide in response to the antigen.",
        "The antigen now requires less time to mutate.",
        "More naive B cells must first acquire new receptors.",
      ],
      answer: 0,
      explanation:
        "The first exposure leaves antigen-specific memory B cells ready to multiply and form antibody-secreting plasma cells. Residual antibodies might contribute to a baseline, but storage in the liver cannot explain a new surge.",
    },
    {
      id: "est-biology-1-44",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Surface area relative to volume",
      level: "application",
      difficulty: "medium",
      prompt:
        "A student places two agar cubes in dye. One has edges of 1 cm and the other has edges of 3 cm. What is the ratio of surface area per unit volume in the smaller cube to that in the larger cube?",
      choices: ["1 to 9", "1 to 3", "1 to 1", "3 to 1", "9 to 1"],
      answer: 3,
      check: "(6*1**2/1**3)/(6*3**2/3**3)",
      explanation:
        "The small cube has 6 cm² per cm³ and the large cube has 54/27 = 2 cm² per cm³. The ratio is 3. Comparing the surface areas alone gives a factor of 9 and overlooks the change in volume.",
    },
    {
      id: "est-biology-1-45",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Chromosome and chromatid counts",
      level: "application",
      difficulty: "hard",
      prompt:
        "A dog's body cells have 78 chromosomes. How many chromatids are present in one cell at the start of meiosis I, and how many chromosomes does each sperm carry after meiosis II?",
      choices: [
        "78 chromatids and 39 chromosomes",
        "156 chromatids and 39 chromosomes",
        "156 chromatids and 78 chromosomes",
        "312 chromatids and 39 chromosomes",
        "78 chromatids and 78 chromosomes",
      ],
      answer: 1,
      check: "78*2 === 156 && 78/2 === 39",
      explanation:
        "Replication gives each of 78 chromosomes two chromatids, for 156 chromatids. Meiosis produces haploid sperm with 39 chromosomes. Counting 78 chromatids after replication treats each copied chromosome as a single chromatid.",
    },
    {
      id: "est-biology-1-46",
      part: "b",
      passageId: "bio1-entry",
      domain: "Cell Structure and Molecular Biology",
      skill: "Transport saturation",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Which membrane model best explains why the last doubling of external concentration adds only 2 units per minute to glucose entry but 40 to oxygen entry?",
      choices: [
        "Oxygen carriers fill up while glucose moves through lipids.",
        "Both substances pass through the same limited set of pores.",
        "Glucose changes to sucrose as the concentration rises.",
        "Glucose transport saturates as oxygen diffuses freely.",
        "Oxygen drives glucose entry in a fixed molecular ratio.",
      ],
      answer: 3,
      explanation:
        "Oxygen entry doubles each time its concentration doubles. Glucose entry approaches a limit as transport proteins become occupied. A shared pathway with a fixed ratio would make the rates change together.",
    },
    {
      id: "est-biology-1-47",
      part: "b",
      passageId: "bio1-entry",
      domain: "Cell Structure and Molecular Biology",
      skill: "Facilitated diffusion",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Cells initially contain very little free glucose. Blocking ATP production leaves the initial glucose entry rates unchanged, but an antibody that binds specifically to the glucose carrier blocks entry. Which mechanism fits the concentration data and both treatments?",
      choices: [
        "Simple diffusion through membrane lipids",
        "Facilitated diffusion through a carrier",
        "Osmosis through a water channel",
        "Active transport driven directly by ATP",
        "Engulfment of droplets by endocytosis",
      ],
      answer: 1,
      explanation:
        "Glucose travels down its gradient without a direct ATP requirement, and blocking its carrier prevents entry. Simple diffusion through lipids would bypass the carrier and would not show the observed saturation.",
    },
    {
      id: "est-biology-1-48",
      part: "b",
      passageId: "bio1-eyes",
      domain: "Genetics and Heredity",
      skill: "X-linked crosses",
      level: "application",
      difficulty: "hard",
      prompt:
        "A daughter from cross 2 mates with a white-eyed male. Among their daughters, what fraction should have white eyes under the X-linked recessive model?",
      choices: ["0", "1/4", "1/2", "3/4", "1"],
      answer: 2,
      check: "1 * (1/2)",
      explanation:
        "The cross 2 daughter has one white allele from her mother and a red allele from her father. Her mate gives his white allele to every daughter. Half also receive her white allele. Multiplying by the chance of being female would use all offspring as the denominator.",
    },
    {
      id: "est-biology-1-49",
      part: "b",
      passageId: "bio1-eyes",
      domain: "Genetics and Heredity",
      skill: "Reciprocal crosses",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Which feature of the results is hardest to explain with a single autosomal gene showing complete dominance and identical expression in both sexes?",
      choices: [
        "Both parents of cross 3 have red eyes.",
        "Every daughter of cross 1 has red eyes.",
        "White eyes reappear in the third cross.",
        "The two original strains breed true for eye color.",
        "Only sons differ in color between crosses 1 and 2.",
      ],
      answer: 4,
      explanation:
        "Reciprocal crosses between true-breeding strains give the same autosomal genotype in both sexes. The sons instead follow their mothers' eye color, as expected for a gene on their single X chromosome. A recessive autosomal trait could also reappear in a later generation.",
    },
    {
      id: "est-biology-1-50",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Stomatal distribution",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Four matched shoots lose water for one day. The untreated shoot loses 4.8 g. Coating just the upper leaf surfaces with grease gives a loss of 4.1 g, just the lower surfaces 0.8 g, and both surfaces 0.2 g. If grease seals pores, what do the data suggest?",
      choices: [
        "Most water vapor escapes through the lower surfaces.",
        "Most water vapor escapes through the upper surfaces.",
        "The two leaf surfaces contribute equally to water loss.",
        "The stem accounts for most of the water that escapes.",
        "Sealing the lower surfaces increases water loss.",
      ],
      answer: 0,
      explanation:
        "Sealing the lower surfaces cuts loss by 4.0 g, compared with just 0.7 g for sealing the upper surfaces. The 4.1 g measured with the upper side sealed mostly escaped through the exposed lower side.",
    },
    {
      id: "est-biology-1-51",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Sexual selection",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Male guppies vary in heritable brightness. Predators catch bright males more often, but females prefer them as mates. A sample of mostly dull guppies is moved to a pool without predators. If mating preferences persist and survival is now equal, what is expected over many generations?",
      choices: [
        "Dull males become more common because they once escaped predators.",
        "Both colors stay equally common because survival is equal.",
        "Each male becomes brighter as it learns to attract females.",
        "Brightness declines because females produce only dull sons.",
        "Bright males gain mates and become more common.",
      ],
      answer: 4,
      explanation:
        "Removing predators removes a survival cost while leaving the mating advantage. Bright males can therefore pass their alleles to more offspring. Equal survival alone does not guarantee equal reproductive success.",
    },
    {
      id: "est-biology-1-52",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Carbohydrate reserves",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "After a plant spends 24 hours in darkness, leaf starch falls by 80% while free glucose stays nearly constant. Assume no sugar enters the leaves from other organs. Which pair of processes best explains the observations?",
      choices: [
        "Glucose is stored as starch while respiration slows.",
        "Starch supplies sugars as respiration consumes them.",
        "Starch moves into the roots intact as glucose use stops.",
        "Photosynthesis supplies glucose as starch is exported intact.",
        "Glucose accumulates as starch synthesis accelerates.",
      ],
      answer: 1,
      explanation:
        "Breaking down stored starch can replenish sugar at the rate respiration consumes it. A steady glucose concentration can therefore hide rapid turnover. Converting glucose into storage starch would increase the reserve that actually fell.",
    },
    {
      id: "est-biology-1-53",
      part: "b",
      domain: "Ecology",
      skill: "Biomagnification",
      level: "application",
      difficulty: "medium",
      prompt:
        "A fat-soluble pollutant is absorbed from water by plankton, retained in tissues and excreted very slowly. Small fish eat the plankton and eagles eat the fish. Over many feeding cycles, which order of concentrations per gram of fat is expected, from lowest to highest?",
      choices: [
        "Eagles, small fish, plankton",
        "Small fish, plankton, eagles",
        "Plankton, eagles, small fish",
        "Plankton, small fish, eagles",
        "Small fish, eagles, plankton",
      ],
      answer: 3,
      explanation:
        "Each predator retains pollutant from many prey, so concentration rises from plankton to fish to eagles. The large total mass of plankton in a lake does not imply the largest concentration per gram.",
    },
    {
      id: "est-biology-1-54",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Allele counting",
      level: "application",
      difficulty: "medium",
      prompt:
        "Among 50 diploid plants, 20 have genotype RR, 20 have Rr and 10 have rr. What fraction of all copies of this gene are r?",
      choices: ["0.10", "0.20", "0.40", "0.60", "0.80"],
      answer: 2,
      check: "(20+2*10)/(2*50)",
      explanation:
        "The heterozygotes contribute 20 copies of r and the recessive homozygotes contribute 20 more. The total is 40 out of 100 gene copies. Counting only the rr plants gives the frequency of a genotype.",
    },
    {
      id: "est-biology-1-55",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Mitochondrial coupling",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A compound lets protons return to the mitochondrial matrix through the inner membrane without passing through ATP synthase. Oxygen consumption stays high. For the same amount of fuel oxidized, which pair of changes is expected?",
      choices: [
        "Less ATP and more heat",
        "More ATP and less heat",
        "More ATP and more heat",
        "Less ATP and less heat",
        "Unchanged ATP and more heat",
      ],
      answer: 0,
      explanation:
        "Protons bypass ATP synthase, so less of the energy from oxidation is captured in ATP and more dissipates as heat. High oxygen consumption shows continued electron transport, which alone cannot guarantee a high ATP yield.",
    },
    {
      id: "est-biology-1-56",
      part: "b",
      passageId: "bio1-alleles",
      domain: "Classification and Evolution",
      skill: "Genetic drift and sample size",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The populations are isolated and experience similar conditions. Which explanation best accounts for both the direction and the size of the frequency changes across the three groups?",
      choices: [
        "The same strong advantage favors A in every group.",
        "Mutation consistently converts A into a in both small groups.",
        "Chance has a greater effect in small groups.",
        "The largest group receives more incoming pollen each year.",
        "Selection favors A whenever it is the less common allele.",
      ],
      answer: 2,
      explanation:
        "The small groups shift far in opposite directions, while the large group stays close to its starting frequency. Chance sampling can produce either direction and has a larger proportional effect in small groups. A common advantage should tend to push both small groups the same way.",
    },
    {
      id: "est-biology-1-57",
      part: "b",
      passageId: "bio1-alleles",
      domain: "Genetics and Heredity",
      skill: "Random mating and heterozygosity",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "At generation 20 the only alleles are A and a. If plants in population 3 mate at random and contribute equally to the gamete pool, about what fraction of the resulting seeds should be heterozygous?",
      choices: ["0.50", "0.24", "0.26", "0.98", "0.01"],
      answer: 0,
      check: "2*0.49*(1-0.49)",
      explanation:
        "The two routes are A in pollen with a in the egg and a in pollen with A in the egg. Together they give 2 × 0.49 × 0.51 = 0.4998. Squaring 0.49 gives the fraction with two copies of A.",
    },
    {
      id: "est-biology-1-58",
      part: "b",
      domain: "Ecology",
      skill: "Carbon cycling",
      level: "application",
      difficulty: "medium",
      prompt:
        "In a sealed aquarium with plants and snails, CO₂ falls in daylight and rises in darkness. A student removes the plants, reseals the tank and keeps the snails alive with adequate oxygen. Ignoring microbial photosynthesis, what trend in total CO₂ is expected over the next day and night?",
      choices: [
        "A decrease during both periods",
        "A decrease by day and an increase at night",
        "An increase by day and a decrease at night",
        "No change during either period",
        "An increase during both periods",
      ],
      answer: 4,
      explanation:
        "Snails release carbon dioxide through respiration around the clock. Removing the plants removes the daytime photosynthetic sink. Continuing the original daytime decline would require another source of carbon fixation.",
    },
    {
      id: "est-biology-1-59",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Chemiosmosis",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Isolated thylakoids are kept in darkness. Researchers make the interior acidic and then quickly transfer them to a less acidic solution containing ADP and phosphate. ATP appears briefly, then production stops as the pH difference disappears. Which prediction best tests the proposed role of the pH difference?",
      choices: [
        "Adding more ADP should restore the initial rate at equal pH.",
        "A fresh proton gradient should restart synthesis.",
        "Making both sides equally acidic should prolong ATP synthesis.",
        "Removing phosphate should increase the amount of ATP formed.",
        "Removing carbon dioxide should prevent the first burst.",
      ],
      answer: 1,
      explanation:
        "A proton gradient can drive ATP synthase until the gradient dissipates. Rebuilding it with ADP and phosphate still available should restart ATP production. Equal acidity on both sides supplies protons but eliminates the difference that drives their net flow.",
    },
    {
      id: "est-biology-1-60",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Heritable variation and disease resistance",
      level: "application",
      difficulty: "hard",
      prompt:
        "A farmer grows 500 potato plants from pieces of one parent. A neighbor grows 500 from seeds of many parents. Resistance to a new fungus depends on genotype, and every plant receives the same exposure. Before the parents are tested, which prediction is best justified?",
      choices: [
        "The seed-grown plants will all have the same susceptibility.",
        "Half the clones will resist because each gets half the parent's genes.",
        "The clones must suffer greater losses than the seedlings.",
        "Clones could be nearly all resistant or all susceptible.",
        "The fields must lose equal fractions because exposure is the same.",
      ],
      answer: 3,
      explanation:
        "The pieces carry the same parental genotype, so a resistant parent could protect almost the whole field and a susceptible one could leave it vulnerable. Diverse seedlings may vary in resistance, but diversity alone cannot establish which field loses more plants.",
    },
  ],
};
