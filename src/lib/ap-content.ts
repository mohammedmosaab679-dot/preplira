import type { TrackPassage, TrackQuestion } from "./track-questions";
import { AP_MORE } from "./ap-more";

export type ApCategory =
  | "Math & Computer Science"
  | "Sciences"
  | "History & Social Sciences"
  | "English"
  | "Arts"
  | "World Languages"
  | "Capstone";

export const AP_CATEGORIES: readonly ApCategory[] = [
  "Math & Computer Science",
  "Sciences",
  "History & Social Sciences",
  "English",
  "Arts",
  "World Languages",
  "Capstone",
];

const TONES: Record<ApCategory, string> = {
  "Math & Computer Science": "math",
  Sciences: "sciences",
  "History & Social Sciences": "history",
  English: "english",
  Arts: "arts",
  "World Languages": "languages",
  Capstone: "capstone",
};

/** The colour family a category uses (see data-tone in track-themes.css). */
export function apTone(category: ApCategory) {
  return TONES[category];
}

export type ApExamPart = { part: string; detail: string; weight?: string };

export type ApSubject = {
  slug: string;
  name: string;
  category: ApCategory;
  summary: string;
  /** Units, periods, themes or big ideas exactly as College Board lists them. */
  units: string[];
  unitLabel?: string;
  exam?: ApExamPart[];
  examNote?: string;
  /** Total exam time as listed by College Board. */
  duration?: string;
};

/*
 * Exam formats and unit lists were checked against apstudents.collegeboard.org course and
 * assessment pages for the May 2027 exams. Where a page gave no section time, none is shown.
 */

const HISTORY_EXAM: ApExamPart[] = [
  { part: "Multiple choice", detail: "55 questions · 55 min", weight: "40%" },
  { part: "Short answer", detail: "3 questions · 40 min", weight: "20%" },
  {
    part: "Document-based question",
    detail: "1 essay · 60 min, incl. 15-min reading",
    weight: "25%",
  },
  { part: "Long essay", detail: "1 essay · 40 min", weight: "15%" },
];
const PHYSICS_EXAM: ApExamPart[] = [
  { part: "Multiple choice", detail: "42 questions · 1 h 25 min", weight: "50%" },
  { part: "Free response", detail: "4 questions · 1 h 35 min", weight: "50%" },
];
const ECON_EXAM: ApExamPart[] = [
  { part: "Multiple choice", detail: "60 questions · 1 h 10 min", weight: "66%" },
  {
    part: "Free response",
    detail: "3 questions (1 long, 2 short) · 1 h, incl. 10-min reading",
    weight: "33%",
  },
];
const CALC_EXAM: ApExamPart[] = [
  { part: "Multiple choice", detail: "42 questions · 1 h 40 min", weight: "50%" },
  { part: "Free response", detail: "6 questions · 1 h 30 min", weight: "50%" },
];
const CALC_UNITS = [
  "Limits and Continuity",
  "Differentiation: Definition and Fundamental Properties",
  "Differentiation: Composite, Implicit, and Inverse Functions",
  "Contextual Applications of Differentiation",
  "Analytical Applications of Differentiation",
  "Integration and Accumulation of Change",
  "Differential Equations",
  "Applications of Integration",
];
const PORTFOLIO: ApExamPart[] = [
  {
    part: "Sustained Investigation",
    detail: "Images of your work with written evidence of inquiry",
    weight: "60%",
  },
  { part: "Selected Works", detail: "Images of 5 works", weight: "40%" },
];
const CAPSTONE_IDEAS = [
  "Question and Explore",
  "Understand and Analyze",
  "Evaluate Multiple Perspectives",
  "Synthesize Ideas",
  "Team, Transform, and Transmit",
];

function language(slug: string, name: string): ApSubject {
  return {
    slug,
    name,
    category: "World Languages",
    summary: `Communication and culture in ${name.replace(" Language and Culture", "")}: listening, reading, speaking and writing.`,
    units: [],
    examNote:
      "Listening, reading, writing and speaking tasks. Check the College Board course page for this year’s exam sections.",
  };
}

const ALL_AP_SUBJECTS: readonly ApSubject[] = [
  // Math & Computer Science
  {
    slug: "calculus-ab",
    name: "Calculus AB",
    category: "Math & Computer Science",
    summary: "Limits, derivatives, integrals and the Fundamental Theorem of Calculus.",
    units: CALC_UNITS,
    exam: CALC_EXAM,
    duration: "3 h 10 min",
  },
  {
    slug: "calculus-bc",
    name: "Calculus BC",
    category: "Math & Computer Science",
    summary: "All of Calculus AB, plus parametric, polar and vector functions and series.",
    units: [
      ...CALC_UNITS,
      "Parametric Equations, Polar Coordinates, and Vector-Valued Functions",
      "Infinite Sequences and Series",
    ],
    exam: CALC_EXAM,
    duration: "3 h 10 min",
  },
  {
    slug: "precalculus",
    name: "Precalculus",
    category: "Math & Computer Science",
    summary:
      "Polynomial, rational, exponential, logarithmic and trigonometric functions as models.",
    units: [
      "Polynomial and Rational Functions",
      "Exponential and Logarithmic Functions",
      "Trigonometric and Polar Functions",
      "Functions Involving Parameters, Vectors, and Matrices (not on the exam)",
    ],
    exam: [
      { part: "Multiple choice", detail: "42 questions · 1 h 45 min", weight: "≈63%" },
      { part: "Free response", detail: "4 questions · 1 h 10 min", weight: "≈37%" },
    ],
    duration: "2 h 55 min",
  },
  {
    slug: "statistics",
    name: "Statistics",
    category: "Math & Computer Science",
    summary: "Exploring data, probability and statistical inference.",
    units: [
      "Exploring One-Variable Data and Collecting Data",
      "Probability, Random Variables, and Probability Distributions",
      "Inference for Categorical Data: Proportions",
      "Inference for Quantitative Data: Means",
      "Regression Analysis",
    ],
    exam: [
      { part: "Multiple choice", detail: "42 questions · 1 h 30 min", weight: "50%" },
      { part: "Free response", detail: "4 questions · 1 h 30 min", weight: "50%" },
    ],
    duration: "3 h",
  },
  {
    slug: "computer-science-a",
    name: "Computer Science A",
    category: "Math & Computer Science",
    summary: "Object-oriented programming and problem solving in Java.",
    units: [
      "Using Objects and Methods",
      "Selection and Iteration",
      "Class Creation",
      "Data Collections",
    ],
    exam: [
      { part: "Multiple choice", detail: "42 questions", weight: "55%" },
      { part: "Free response", detail: "4 questions", weight: "45%" },
    ],
    duration: "3 h",
  },
  {
    slug: "computer-science-principles",
    name: "Computer Science Principles",
    category: "Math & Computer Science",
    summary: "How computing works and shapes the world, with a programming project of your own.",
    units: [
      "Creative Development",
      "Data",
      "Algorithms and Programming",
      "Computer Systems and Networks",
      "Impact of Computing",
    ],
    unitLabel: "Big ideas",
    exam: [
      { part: "Multiple choice", detail: "70 questions · 2 h", weight: "70%" },
      {
        part: "Create performance task",
        detail: "Program built in class; on exam day, 2 questions about it in writing · 1 h",
        weight: "30%",
      },
    ],
  },
  // Sciences
  {
    slug: "biology",
    name: "Biology",
    category: "Sciences",
    summary: "Evolution, energetics, information storage and systems interactions.",
    units: [
      "Chemistry of Life",
      "Cells",
      "Cellular Energetics",
      "Cell Communication and Cell Cycle",
      "Heredity",
      "Gene Expression and Regulation",
      "Natural Selection",
      "Ecology",
    ],
    exam: [
      { part: "Multiple choice", detail: "60 questions · 1 h 30 min", weight: "50%" },
      {
        part: "Free response",
        detail: "6 questions (2 long, 4 short) · 1 h 30 min",
        weight: "50%",
      },
    ],
    duration: "3 h",
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    category: "Sciences",
    summary: "Atomic structure, bonding, reactions, kinetics, equilibrium and thermodynamics.",
    units: [
      "Atomic Structure and Properties",
      "Compound Structure and Properties",
      "Properties of Substances and Mixtures",
      "Chemical Reactions",
      "Kinetics",
      "Thermochemistry",
      "Equilibrium",
      "Acids and Bases",
      "Thermodynamics and Electrochemistry",
    ],
    exam: [
      { part: "Multiple choice", detail: "60 questions · 1 h 30 min", weight: "50%" },
      {
        part: "Free response",
        detail: "7 questions (3 long, 4 short) · 1 h 45 min",
        weight: "50%",
      },
    ],
    duration: "3 h 15 min",
  },
  {
    slug: "physics-1",
    name: "Physics 1: Algebra-Based",
    category: "Sciences",
    summary: "Motion, forces, energy, momentum, rotation, oscillations and fluids.",
    units: [
      "Kinematics",
      "Force and Translational Dynamics",
      "Work, Energy, and Power",
      "Linear Momentum",
      "Torque and Rotational Dynamics",
      "Energy and Momentum of Rotating Systems",
      "Oscillations",
      "Fluids",
    ],
    exam: PHYSICS_EXAM,
    duration: "3 h",
  },
  {
    slug: "physics-2",
    name: "Physics 2: Algebra-Based",
    category: "Sciences",
    summary: "Thermodynamics, electricity, magnetism, optics and modern physics.",
    units: [
      "Thermodynamics",
      "Electric Force, Field, and Potential",
      "Electric Circuits",
      "Magnetism and Electromagnetism",
      "Geometric Optics",
      "Waves, Sound, and Physical Optics",
      "Modern Physics",
    ],
    exam: PHYSICS_EXAM,
    duration: "3 h",
  },
  {
    slug: "physics-c-mechanics",
    name: "Physics C: Mechanics",
    category: "Sciences",
    summary: "Calculus-based mechanics for future scientists and engineers.",
    units: [
      "Kinematics",
      "Force and Translational Dynamics",
      "Work, Energy, and Power",
      "Linear Momentum",
      "Torque and Rotational Dynamics",
      "Energy and Momentum of Rotating Systems",
      "Oscillations",
    ],
    exam: PHYSICS_EXAM,
    duration: "3 h",
  },
  {
    slug: "physics-c-electricity-and-magnetism",
    name: "Physics C: Electricity and Magnetism",
    category: "Sciences",
    summary: "Calculus-based electrostatics, circuits and electromagnetism.",
    units: [
      "Electric Charges, Fields, and Gauss’s Law",
      "Electric Potential",
      "Conductors and Capacitors",
      "Electric Circuits",
      "Magnetic Fields and Electromagnetism",
      "Electromagnetic Induction",
    ],
    exam: PHYSICS_EXAM,
    duration: "3 h",
  },
  {
    slug: "environmental-science",
    name: "Environmental Science",
    category: "Sciences",
    summary: "Ecosystems, resources, pollution and solutions to environmental problems.",
    units: [
      "The Living World: Ecosystems",
      "The Living World: Biodiversity",
      "Populations",
      "Earth Systems and Resources",
      "Land and Water Use",
      "Energy Resources and Consumption",
      "Atmospheric Pollution",
      "Aquatic and Terrestrial Pollution",
      "Global Change",
    ],
    exam: [
      { part: "Multiple choice", detail: "80 questions · 1 h 30 min", weight: "60%" },
      { part: "Free response", detail: "3 questions · 1 h 10 min", weight: "40%" },
    ],
    duration: "2 h 40 min",
  },
  // History & Social Sciences
  {
    slug: "us-history",
    name: "United States History",
    category: "History & Social Sciences",
    summary: "American history from 1491 to the present, with documents and historical argument.",
    units: [
      "Period 1: 1491–1607",
      "Period 2: 1607–1754",
      "Period 3: 1754–1800",
      "Period 4: 1800–1848",
      "Period 5: 1844–1877",
      "Period 6: 1865–1898",
      "Period 7: 1890–1945",
      "Period 8: 1945–1980",
      "Period 9: 1980–Present",
    ],
    unitLabel: "Periods",
    exam: HISTORY_EXAM,
    duration: "3 h 15 min",
  },
  {
    slug: "world-history",
    name: "World History: Modern",
    category: "History & Social Sciences",
    summary: "Global history from 1200 to the present.",
    units: [
      "The Global Tapestry",
      "Networks of Exchange",
      "Land-Based Empires",
      "Transoceanic Interconnections",
      "Revolutions",
      "Consequences of Industrialization",
      "Global Conflict",
      "Cold War and Decolonization",
      "Globalization",
    ],
    exam: HISTORY_EXAM,
    duration: "3 h 15 min",
  },
  {
    slug: "european-history",
    name: "European History",
    category: "History & Social Sciences",
    summary: "European history from about 1450 to the present.",
    units: [
      "Renaissance and Exploration",
      "Age of Reformation",
      "Absolutism and Constitutionalism",
      "Scientific, Philosophical, and Political Developments",
      "Conflict, Crisis, and Reaction in the Late 18th Century",
      "Industrialization and Its Effects",
      "19th-Century Perspectives and Political Developments",
      "20th-Century Global Conflicts",
      "Cold War and Contemporary Europe",
    ],
    exam: [
      { part: "Multiple choice", detail: "55 questions", weight: "40%" },
      { part: "Short answer", detail: "3 questions", weight: "20%" },
      { part: "Document-based question", detail: "1 essay · 60 min recommended", weight: "25%" },
      { part: "Long essay", detail: "1 essay · 40 min", weight: "15%" },
    ],
    duration: "3 h 15 min",
  },
  {
    slug: "us-government",
    name: "United States Government and Politics",
    category: "History & Social Sciences",
    summary: "The Constitution, institutions, civil liberties and political participation.",
    units: [
      "Foundations of American Democracy",
      "Interactions Among Branches of Government",
      "Civil Liberties and Civil Rights",
      "American Political Ideologies and Beliefs",
      "Political Participation",
    ],
    exam: [
      { part: "Multiple choice", detail: "55 questions · 1 h 20 min", weight: "50%" },
      { part: "Concept application", detail: "1 question · 20 min", weight: "12.5%" },
      { part: "Quantitative analysis", detail: "1 question · 20 min", weight: "12.5%" },
      { part: "SCOTUS case comparison", detail: "1 question · 20 min", weight: "12.5%" },
      { part: "Argument essay", detail: "1 question · 40 min", weight: "12.5%" },
    ],
    duration: "3 h",
  },
  {
    slug: "comparative-government",
    name: "Comparative Government and Politics",
    category: "History & Social Sciences",
    summary: "Political systems and institutions compared across countries.",
    units: [
      "Political Systems, Regimes, and Governments",
      "Political Institutions",
      "Political Culture and Participation",
      "Party and Electoral Systems and Citizen Organizations",
      "Political and Economic Changes and Development",
    ],
    exam: [
      { part: "Multiple choice", detail: "55 questions · 1 h", weight: "50%" },
      { part: "Conceptual analysis", detail: "1 question · 10 min", weight: "12.5%" },
      { part: "Quantitative analysis", detail: "1 question · 20 min", weight: "12.5%" },
      { part: "Comparative analysis", detail: "1 question · 20 min", weight: "12.5%" },
      { part: "Argument essay", detail: "1 question · 40 min", weight: "12.5%" },
    ],
    duration: "2 h 30 min",
  },
  {
    slug: "human-geography",
    name: "Human Geography",
    category: "History & Social Sciences",
    summary: "Population, culture, politics, agriculture, cities and economic development.",
    units: [
      "Thinking Geographically",
      "Population and Migration Patterns and Processes",
      "Cultural Patterns and Processes",
      "Political Patterns and Processes",
      "Agriculture and Rural Land-Use Patterns and Processes",
      "Cities and Urban Land-Use Patterns and Processes",
      "Industrial and Economic Development Patterns and Processes",
    ],
    exam: [
      { part: "Multiple choice", detail: "60 questions · 1 h", weight: "50%" },
      { part: "No stimulus question", detail: "1 question · 25 min", weight: "16.7%" },
      { part: "One stimulus question", detail: "1 question · 25 min", weight: "16.7%" },
      { part: "Two stimulus question", detail: "1 question · 25 min", weight: "16.7%" },
    ],
    duration: "2 h 15 min",
  },
  {
    slug: "macroeconomics",
    name: "Macroeconomics",
    category: "History & Social Sciences",
    summary: "National income, inflation, unemployment, money and stabilization policy.",
    units: [
      "Basic Economic Concepts",
      "Economic Indicators and the Business Cycle",
      "National Income and Price Determination",
      "Financial Sector",
      "Long-Run Consequences of Stabilization Policies",
      "Open Economy—International Trade and Finance",
    ],
    exam: ECON_EXAM,
    duration: "2 h 10 min",
  },
  {
    slug: "microeconomics",
    name: "Microeconomics",
    category: "History & Social Sciences",
    summary: "Markets, firms, costs, competition and market failure.",
    units: [
      "Basic Economic Concepts",
      "Supply and Demand",
      "Production, Cost, and the Perfect Competition Model",
      "Imperfect Competition",
      "Factor Markets",
      "Market Failure and the Role of Government",
    ],
    exam: ECON_EXAM,
    duration: "2 h 10 min",
  },
  {
    slug: "psychology",
    name: "Psychology",
    category: "History & Social Sciences",
    summary: "The science of behavior and mental processes.",
    units: [
      "Biological Bases of Behavior",
      "Cognition",
      "Development and Learning",
      "Social Psychology and Personality",
      "Mental and Physical Health",
    ],
    exam: [
      { part: "Multiple choice", detail: "75 questions · 1 h 30 min", weight: "67%" },
      { part: "Article Analysis Question", detail: "1 question · 25 min", weight: "16.5%" },
      { part: "Evidence-Based Question", detail: "1 question · 45 min", weight: "16.5%" },
    ],
    duration: "2 h 40 min",
  },
  {
    slug: "african-american-studies",
    name: "African American Studies",
    category: "History & Social Sciences",
    summary: "An interdisciplinary study of the history and culture of African Americans.",
    units: [
      "Origins of the African Diaspora",
      "Freedom, Enslavement, and Resistance",
      "The Practice of Freedom",
      "Movements and Debates",
    ],
    exam: [
      { part: "Multiple choice", detail: "60 questions · 1 h 10 min", weight: "60%" },
      { part: "Project validation question", detail: "1 question · 10 min", weight: "1.5%" },
      { part: "Short answer", detail: "3 questions · 45 min", weight: "15%" },
      { part: "Document-based question", detail: "1 question · 40 min", weight: "15%" },
      { part: "Individual student project", detail: "Completed during the course", weight: "8.5%" },
    ],
    duration: "2 h 45 min",
  },
  // English
  {
    slug: "english-language",
    name: "English Language and Composition",
    category: "English",
    summary:
      "Rhetorical analysis and argument: how writers persuade, and how to write persuasively.",
    units: ["Rhetorical situation", "Claims and evidence", "Reasoning and organization", "Style"],
    unitLabel: "Skills",
    exam: [
      { part: "Multiple choice", detail: "45 questions (reading and writing)", weight: "45%" },
      { part: "Synthesis essay", detail: "1 essay · 55 min, incl. 15-min reading", weight: "18%" },
      { part: "Rhetorical analysis essay", detail: "1 essay · 40 min", weight: "18%" },
      { part: "Argument essay", detail: "1 essay · 40 min", weight: "19%" },
    ],
    duration: "3 h 15 min",
  },
  {
    slug: "english-literature",
    name: "English Literature and Composition",
    category: "English",
    summary: "Close reading and analytical writing about fiction, poetry and drama.",
    units: [
      "Short Fiction I",
      "Poetry I",
      "Longer Fiction or Drama I",
      "Short Fiction II",
      "Poetry II",
      "Longer Fiction or Drama II",
      "Short Fiction III",
      "Poetry III",
      "Longer Fiction or Drama III",
    ],
    exam: [
      { part: "Multiple choice", detail: "55 questions in 5 sets", weight: "45%" },
      { part: "Poetry analysis", detail: "1 essay · 40 min", weight: "18%" },
      { part: "Prose fiction analysis", detail: "1 essay · 40 min", weight: "18%" },
      { part: "Literary argument", detail: "1 essay · 40 min", weight: "19%" },
    ],
    duration: "3 h",
  },
  // Arts
  {
    slug: "art-history",
    name: "Art History",
    category: "Arts",
    summary: "Works of art across cultures and eras, and how to analyze them.",
    units: [
      "Global Prehistory, 30,000–500 BCE",
      "Ancient Mediterranean, 3500 BCE–300 CE",
      "Early Europe and Colonial Americas, 200–1750 CE",
      "Later Europe and Americas, 1750–1980 CE",
      "Indigenous Americas, 1000 BCE–1980 CE",
      "Africa, 1100–1980 CE",
      "West and Central Asia, 500 BCE–1980 CE",
      "South, East, and Southeast Asia, 300 BCE–1980 CE",
      "The Pacific, 700–1980 CE",
      "Global Contemporary, 1980 CE to Present",
    ],
    exam: [
      { part: "Multiple choice", detail: "80 questions", weight: "50%" },
      { part: "Free response", detail: "2 long and 4 short essays", weight: "50%" },
    ],
    duration: "3 h",
  },
  {
    slug: "music-theory",
    name: "Music Theory",
    category: "Arts",
    summary: "Reading, hearing and writing music: harmony, voice leading and form.",
    units: [
      "Music Fundamentals I: Pitch, Major Scales and Key Signatures, Rhythm, Meter, and Expressive Elements",
      "Music Fundamentals II: Minor Scales and Key Signatures, Melody, Timbre, and Texture",
      "Music Fundamentals III: Triads and Seventh Chords",
      "Harmony and Voice Leading I: Chord Function, Cadence, and Phrase",
      "Harmony and Voice Leading II: Chord Progressions and Predominant Function",
      "Harmony and Voice Leading III: Embellishments, Motives, and Melodic Devices",
      "Harmony and Voice Leading IV: Secondary Function",
      "Modes and Form",
    ],
    exam: [
      {
        part: "Multiple choice",
        detail: "75 questions, aural and written · ≈1 h 20 min",
        weight: "45%",
      },
      { part: "Written free response", detail: "7 questions · ≈1 h 10 min", weight: "45%" },
      { part: "Sight-singing", detail: "2 questions · ≈10 min", weight: "10%" },
    ],
    duration: "≈2 h 40 min",
  },
  ...(
    [
      ["2-d-art-and-design", "2-D Art and Design"],
      ["3-d-art-and-design", "3-D Art and Design"],
      ["drawing", "Drawing"],
    ] as const
  ).map(([slug, name]): ApSubject => ({
    slug,
    name,
    category: "Arts",
    summary: "A portfolio course: you build a body of work through sustained investigation.",
    units: [],
    exam: PORTFOLIO,
    examNote: "No sit-down exam: you submit a digital portfolio.",
  })),
  // World Languages
  language("chinese", "Chinese Language and Culture"),
  language("french", "French Language and Culture"),
  language("german", "German Language and Culture"),
  language("italian", "Italian Language and Culture"),
  language("japanese", "Japanese Language and Culture"),
  {
    slug: "spanish-language",
    name: "Spanish Language and Culture",
    category: "World Languages",
    summary: "Communication and culture in Spanish, with a project presentation.",
    units: [
      "Families and Communities",
      "Language and Culture",
      "Art and Creativity",
      "Science and Technology",
      "Contemporary Life",
      "Global Contexts",
    ],
    exam: [
      {
        part: "Free response",
        detail: "Project presentation, project Q&A and argumentative essay",
        weight: "50%",
      },
      {
        part: "Multiple choice",
        detail: "55 questions: 25 listening, 30 reading · 80 min",
        weight: "50%",
      },
    ],
    duration: "≈2 h 30 min",
  },
  {
    slug: "spanish-literature",
    name: "Spanish Literature and Culture",
    category: "World Languages",
    summary:
      "Literary analysis, in Spanish, of works from Spain, Latin America and the United States.",
    units: [
      "La época medieval",
      "El siglo XVI",
      "El siglo XVII",
      "La literatura romántica, realista y naturalista",
      "La Generación del 98 y el Modernismo",
      "Teatro y poesía del siglo XX",
      "El Boom latinoamericano",
      "Escritores contemporáneos de Estados Unidos y España",
    ],
    exam: [
      {
        part: "Multiple choice",
        detail: "15 listening and 50 reading questions · 1 h 20 min",
        weight: "50%",
      },
      { part: "Free response", detail: "2 short answers and 2 essays · 1 h 40 min", weight: "50%" },
    ],
    duration: "3 h",
  },
  {
    slug: "latin",
    name: "Latin",
    category: "World Languages",
    summary:
      "Reading, translating and analyzing Latin prose and poetry, including Vergil and Pliny.",
    units: [
      "Teacher’s Choice—Latin Prose",
      "Pliny’s Letters: Eruption of Mt. Vesuvius",
      "Pliny’s Letters: Ghosts and Apparitions, Letters to Trajan and Calpurnia, and Teacher’s Choice—Latin Prose",
      "Teacher’s Choice—Latin Poetry and Vergil’s Aeneid, Excerpts from Books 1 and 2",
      "Vergil, Aeneid, Excerpts from Books 4, 6, 7, 11, and 12",
      "Course Project and Teacher’s Choice—Latin Poetry",
    ],
    exam: [
      { part: "Multiple choice", detail: "52 questions · 1 h 5 min", weight: "50%" },
      { part: "Free response", detail: "5 questions · 1 h 55 min", weight: "50%" },
    ],
    duration: "3 h",
  },
  // Capstone
  {
    slug: "seminar",
    name: "Seminar",
    category: "Capstone",
    summary: "Research, argument and presentation on real-world issues.",
    units: CAPSTONE_IDEAS,
    unitLabel: "Big ideas",
    exam: [
      {
        part: "Team project and presentation",
        detail: "Team report and 8–10 min presentation",
        weight: "20%",
      },
      {
        part: "Individual research essay and presentation",
        detail: "2,000-word argument, 6–8 min presentation and oral defense",
        weight: "35%",
      },
      { part: "End-of-course exam", detail: "3 short answers and 1 essay · 2 h", weight: "45%" },
    ],
  },
  {
    slug: "research",
    name: "Research",
    category: "Capstone",
    summary: "A year-long research project of your own design.",
    units: CAPSTONE_IDEAS,
    unitLabel: "Big ideas",
    exam: [
      { part: "Academic paper", detail: "4,000–5,000 words", weight: "75%" },
      {
        part: "Presentation and oral defense",
        detail: "15–20 min, then 3–4 questions",
        weight: "25%",
      },
    ],
  },
];

/**
 * Subjects without a timed written exam we can offer (portfolio courses, and exams that need
 * licensed images or audio) are left out of the site.
 */
const NO_EXAM = new Set([
  "seminar",
  "research",
  "art-history",
  "music-theory",
  "spanish-language",
  "spanish-literature",
]);
export const AP_SUBJECTS: readonly ApSubject[] = ALL_AP_SUBJECTS.filter(
  (s) => !NO_EXAM.has(s.slug),
);

export function getApSubject(slug: string) {
  return AP_SUBJECTS.find((subject) => subject.slug === slug);
}

export const POPULAR_AP = [
  "calculus-ab",
  "biology",
  "us-history",
  "psychology",
  "english-language",
  "chemistry",
] as const;

export const AP_SCORES = [
  { score: "5", label: "Extremely well qualified" },
  { score: "4", label: "Very well qualified" },
  { score: "3", label: "Qualified" },
  { score: "2", label: "Possibly qualified" },
  { score: "1", label: "No recommendation" },
];

/* ---------------- Practice: stimulus-based, like the real exams ---------------- */

const WASHINGTON: TrackPassage = {
  id: "ap-ush-washington",
  title: "Source 1 · George Washington, Farewell Address, 1796",
  paragraphs: [
    "“The great rule of conduct for us in regard to foreign nations is in extending our commercial relations, to have with them as little political connection as possible. … Europe has a set of primary interests which to us have none; or a very remote relation. Hence she must be engaged in frequent controversies, the causes of which are essentially foreign to our concerns.”",
  ],
};

const LINCOLN: TrackPassage = {
  id: "ap-ush-lincoln",
  title: "Source 2 · Abraham Lincoln, Second Inaugural Address, March 1865",
  paragraphs: [
    "“With malice toward none, with charity for all, with firmness in the right as God gives us to see the right, let us strive on to finish the work we are in, to bind up the nation’s wounds, to care for him who shall have borne the battle and for his widow and his orphan, to do all which may achieve and cherish a just and lasting peace among ourselves and with all nations.”",
  ],
};

const DOUGLASS: TrackPassage = {
  id: "ap-lang-douglass",
  title: "Frederick Douglass, “What to the Slave Is the Fourth of July?”, 1852",
  intro:
    "Douglass gave this speech on July 5, 1852, in Rochester, New York, at an Independence Day event organized by the Rochester Ladies’ Anti-Slavery Society.",
  paragraphs: [
    "“What, to the American slave, is your 4th of July? I answer: a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license; your national greatness, swelling vanity; your sounds of rejoicing are empty and heartless.”",
  ],
};

const MADISON: TrackPassage = {
  id: "ap-gov-madison",
  title: "James Madison, Federalist No. 10, 1787",
  paragraphs: [
    "“The latent causes of faction are thus sown in the nature of man. … The inference to which we are brought is, that the causes of faction cannot be removed, and that relief is only to be sought in the means of controlling its effects. … Extend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens.”",
  ],
};

const ELODEA: TrackPassage = {
  id: "ap-bio-elodea",
  title: "Data set · Net oxygen production in Elodea",
  intro:
    "Researchers placed sprigs of the aquatic plant Elodea in water at 25°C and measured the net rate of oxygen production at different light intensities. Negative values indicate net oxygen consumption. (Illustrative data consistent with published light-response curves.)",
  table: {
    caption: "Table 1",
    headers: ["Light intensity (µmol photons/m²/s)", "Net O₂ production (µmol O₂/g/h)"],
    rows: [
      ["0", "−2"],
      ["100", "4"],
      ["200", "9"],
      ["400", "14"],
      ["800", "15"],
    ],
  },
};

const SLEEP_STUDY: TrackPassage = {
  id: "ap-psy-sleep",
  title: "Hypothetical study",
  paragraphs: [
    "A researcher recruits 60 college students and randomly assigns half to sleep 4 hours and half to sleep 8 hours in a sleep lab. The next morning, every participant studies a list of 30 words for five minutes and then writes down as many words as possible. The 8-hour group recalls an average of 19 words; the 4-hour group recalls an average of 13 words.",
  ],
};

const RIEMANN: TrackPassage = {
  id: "ap-calc-table",
  title: "Table of values (Calculator not permitted)",
  intro:
    "The function f is continuous on the closed interval [1, 4]. Selected values of f are shown.",
  table: {
    caption: "",
    headers: ["x", "1", "2", "3", "4"],
    rows: [["f(x)", "3", "7", "8", "12"]],
  },
};

const BASE_QUESTIONS: Record<string, TrackQuestion[]> = {
  "calculus-ab": [
    {
      id: "ap-calc-1",
      skill: "Limits",
      prompt: "What is the value of lim (x → 3) of (x² − 9)/(x − 3) ?",
      choices: ["0", "3", "6", "The limit does not exist."],
      answer: 2,
      explanation: "For x ≠ 3, (x² − 9)/(x − 3) = x + 3. So the limit is 3 + 3 = 6.",
    },
    {
      id: "ap-calc-2",
      skill: "Riemann sums",
      passage: RIEMANN,
      prompt:
        "Using a left Riemann sum with three subintervals of equal length, what is the approximation of the integral of f(x) from x = 1 to x = 4 ?",
      choices: ["18", "22.5", "27", "30"],
      answer: 0,
      explanation:
        "Each subinterval has width 1. A left sum uses f(1), f(2) and f(3): 3 + 7 + 8 = 18. (27 is the right sum; 22.5 is the trapezoidal sum.)",
    },
    {
      id: "ap-calc-3",
      skill: "Product rule",
      prompt: "If y = x² sin x, then dy/dx =",
      choices: ["2x cos x", "x² cos x", "2x sin x − x² cos x", "2x sin x + x² cos x"],
      answer: 3,
      explanation: "Product rule: (x²)′ sin x + x² (sin x)′ = 2x sin x + x² cos x.",
    },
    {
      id: "ap-calc-4",
      skill: "Motion",
      prompt:
        "A particle moves along the x-axis with velocity v(t) = t² − 4t + 3 for t ≥ 0. For which values of t is the particle moving to the left?",
      choices: ["0 < t < 1", "1 < t < 3", "t > 3", "0 < t < 3"],
      answer: 1,
      explanation: "v(t) = (t − 1)(t − 3), which is negative only between t = 1 and t = 3.",
    },
    {
      id: "ap-calc-5",
      skill: "Implicit differentiation",
      prompt: "For the curve x² + y² = 25, what is dy/dx at the point (3, 4) ?",
      choices: ["−4/3", "−3/4", "3/4", "4/3"],
      answer: 1,
      explanation: "Differentiate: 2x + 2y(dy/dx) = 0, so dy/dx = −x/y = −3/4.",
    },
  ],
  biology: [
    {
      id: "ap-bio-1",
      skill: "Cellular energetics",
      passage: ELODEA,
      prompt: "Which of the following best explains the negative value at a light intensity of 0 ?",
      choices: [
        "Without light, photosynthesis stops while cellular respiration continues to consume O₂.",
        "Without light, the plant stops carrying out cellular respiration.",
        "At low light, photosynthesis produces more O₂ than the plant can store.",
        "Light is required for O₂ to diffuse out of the leaf cells.",
      ],
      answer: 0,
      explanation:
        "Respiration uses O₂ at all times. With no light there is no photosynthesis to offset it, so the net value is negative.",
    },
    {
      id: "ap-bio-2",
      skill: "Limiting factors",
      passage: ELODEA,
      prompt:
        "The net rate of O₂ production rises only slightly between 400 and 800 µmol photons/m²/s. Which of the following is the most likely explanation?",
      choices: [
        "Light is no longer absorbed by chlorophyll at high intensities.",
        "Cellular respiration stops at high light intensities.",
        "The plants have run out of water to split.",
        "Another factor, such as CO₂ availability, is limiting the rate of photosynthesis.",
      ],
      answer: 3,
      explanation:
        "When adding more light no longer increases the rate, something else limits it: CO₂ supply or the capacity of enzymes such as rubisco.",
    },
    {
      id: "ap-bio-3",
      skill: "Population genetics",
      prompt:
        "In a population in Hardy-Weinberg equilibrium, 16 percent of individuals show a recessive phenotype. What is the expected frequency of heterozygous individuals?",
      choices: ["0.16", "0.24", "0.48", "0.60"],
      answer: 2,
      explanation: "q² = 0.16, so q = 0.4 and p = 0.6. Heterozygotes: 2pq = 2(0.6)(0.4) = 0.48.",
    },
    {
      id: "ap-bio-4",
      skill: "Gene expression",
      prompt:
        "A point mutation changes an mRNA codon from UAC (tyrosine) to UAG. Which of the following is the most likely effect on the protein?",
      choices: [
        "The protein is identical, because the genetic code is redundant.",
        "One tyrosine is replaced by a different amino acid.",
        "The protein is shortened, because UAG is a stop codon.",
        "The protein is longer, because translation continues past the normal stop codon.",
      ],
      answer: 2,
      explanation:
        "UAG is one of the three stop codons, so this is a nonsense mutation: translation ends early and the protein is truncated.",
    },
  ],
  chemistry: [
    {
      id: "ap-chem-1",
      skill: "Acid equilibria",
      prompt:
        "A 0.10 M solution of the weak acid HA has a pH of 3.00. What is the approximate value of Kₐ for HA?",
      choices: ["1.0 × 10⁻²", "1.0 × 10⁻³", "1.0 × 10⁻⁵", "1.0 × 10⁻⁶"],
      answer: 2,
      explanation:
        "[H⁺] = [A⁻] = 1.0 × 10⁻³ M. Kₐ = (1.0 × 10⁻³)² / (0.10 − 0.001) ≈ 1.0 × 10⁻⁶ / 0.10 = 1.0 × 10⁻⁵.",
    },
    {
      id: "ap-chem-2",
      skill: "Periodic trends",
      prompt:
        "Which of the following best explains why the first ionization energy of Mg is greater than that of Na?",
      choices: [
        "Mg has more electron shells than Na.",
        "The valence electron of Na is closer to the nucleus.",
        "Mg has a greater nuclear charge, and its valence electrons are in the same shell as Na’s.",
        "Na has a full valence shell.",
      ],
      answer: 2,
      explanation:
        "Both remove a 3s electron, but Mg’s nucleus has one more proton. Greater Coulombic attraction at a similar distance means more energy is needed.",
    },
    {
      id: "ap-chem-3",
      skill: "Kinetics",
      prompt: "The rate law for a reaction is rate = k[A]². If [A] is doubled, the rate will:",
      choices: ["stay the same", "double", "increase by a factor of 4", "be cut in half"],
      answer: 2,
      explanation: "The rate depends on [A] squared: (2)² = 4.",
    },
    {
      id: "ap-chem-4",
      skill: "Equilibrium",
      prompt:
        "For the exothermic reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g), which change will increase the equilibrium yield of NH₃?",
      choices: [
        "Increasing the temperature",
        "Adding a catalyst",
        "Removing some H₂",
        "Decreasing the volume of the container",
      ],
      answer: 3,
      explanation:
        "Smaller volume raises pressure and favors the side with fewer gas moles (2 vs. 4), the products. Heating favors reactants for an exothermic reaction, and a catalyst does not shift equilibrium.",
    },
  ],
  "physics-1": [
    {
      id: "ap-phy-1",
      skill: "Kinematics",
      prompt:
        "A ball is dropped from rest and falls freely for 2.0 s. Using g = 10 m/s², how far does it fall?",
      choices: ["10 m", "20 m", "40 m", "80 m"],
      answer: 1,
      explanation: "d = ½gt² = ½(10)(2.0)² = 20 m.",
    },
    {
      id: "ap-phy-2",
      skill: "Momentum",
      prompt:
        "A 2.0 kg cart moving at 3.0 m/s collides with and sticks to a 1.0 kg cart at rest. What is the speed of the carts just after the collision?",
      choices: ["1.0 m/s", "1.5 m/s", "2.0 m/s", "3.0 m/s"],
      answer: 2,
      explanation: "Momentum is conserved: (2.0)(3.0) = (3.0)v, so v = 2.0 m/s.",
    },
    {
      id: "ap-phy-3",
      skill: "Dynamics",
      prompt:
        "An object is moving while the net force on it is zero. Which statement must be true?",
      choices: [
        "The object is slowing down.",
        "No forces act on the object.",
        "The object moves in a circle at constant speed.",
        "The object moves with constant velocity.",
      ],
      answer: 3,
      explanation:
        "Zero net force means zero acceleration (Newton’s first law). Forces can still act on the object if they balance, so “no forces act” need not be true.",
    },
    {
      id: "ap-phy-4",
      skill: "Oscillations",
      prompt:
        "The mass on a spring is replaced with a mass four times as large. The period of oscillation:",
      choices: ["is halved", "stays the same", "doubles", "quadruples"],
      answer: 2,
      explanation: "T = 2π√(m/k). Multiplying m by 4 multiplies T by √4 = 2.",
    },
  ],
  "us-history": [
    {
      id: "ap-ush-1",
      skill: "Contextualization",
      passage: WASHINGTON,
      prompt: "Washington’s advice in Source 1 most directly reflected concern about:",
      choices: [
        "the United States being drawn into conflicts between Great Britain and France",
        "competition with Spain over the purchase of the Louisiana Territory",
        "the annexation of Texas and the threat of war with Mexico",
        "Native American resistance to settlement in the Ohio Valley",
      ],
      answer: 0,
      explanation:
        "In the 1790s, the war between Britain and revolutionary France divided Americans and threatened neutrality. Louisiana (1803) and Texas (1840s) came later.",
    },
    {
      id: "ap-ush-2",
      skill: "Continuity and change",
      passage: WASHINGTON,
      prompt: "Which later development most directly built on the ideas expressed in Source 1?",
      choices: [
        "The Monroe Doctrine (1823)",
        "The Spanish-American War (1898)",
        "The Marshall Plan (1948)",
        "The founding of NATO (1949)",
      ],
      answer: 0,
      explanation:
        "The Monroe Doctrine continued the principle of separating American and European political affairs. The other choices mark growing U.S. involvement abroad.",
    },
    {
      id: "ap-ush-3",
      skill: "Sourcing",
      passage: LINCOLN,
      prompt: "The ideas in Source 2 most directly reflect Lincoln’s goal of:",
      choices: [
        "a lenient approach to restoring the Union after the Civil War",
        "punishing Confederate leaders for secession",
        "allowing slavery to continue in the border states",
        "ending federal involvement in the South",
      ],
      answer: 0,
      explanation:
        "“With malice toward none, with charity for all” and “bind up the nation’s wounds” express reconciliation, in line with his lenient Ten Percent Plan.",
    },
    {
      id: "ap-ush-4",
      skill: "Causation",
      passage: LINCOLN,
      prompt: "Which group most strongly opposed the approach to reunion suggested in Source 2?",
      choices: [
        "Radical Republicans in Congress",
        "Northern Democrats who favored peace",
        "Border-state Unionists",
        "Former members of the Whig Party",
      ],
      answer: 0,
      explanation:
        "Radical Republicans wanted stricter terms for readmitting Southern states and stronger protection for freedpeople, as in the Wade-Davis Bill.",
    },
  ],
  "us-government": [
    {
      id: "ap-gov-1",
      skill: "Foundational documents",
      passage: MADISON,
      prompt: "According to Madison in the excerpt, the effects of faction are best controlled by:",
      choices: [
        "removing the causes of faction through a shared national education",
        "a strong executive able to overrule the legislature",
        "a large republic that includes many different interests",
        "direct democracy, in which citizens vote on every law",
      ],
      answer: 2,
      explanation:
        "“Extend the sphere, and you take in a greater variety of parties and interests,” making a tyrannical majority less likely. He says the causes cannot be removed.",
    },
    {
      id: "ap-gov-2",
      skill: "Checks and balances",
      prompt:
        "Which of the following is an example of the legislative branch checking the executive branch?",
      choices: [
        "The Supreme Court declares a federal law unconstitutional.",
        "The Senate refuses to confirm a president’s nominee for a cabinet position.",
        "The president vetoes a bill passed by Congress.",
        "A federal agency issues a new regulation.",
      ],
      answer: 1,
      explanation:
        "Senate confirmation is Congress’s check on presidential appointments. A is judicial review, and C is an executive check on Congress.",
    },
    {
      id: "ap-gov-3",
      skill: "Supreme Court cases",
      prompt: "In which case did the Supreme Court establish the principle of judicial review?",
      choices: [
        "McCulloch v. Maryland (1819)",
        "Baker v. Carr (1962)",
        "United States v. Lopez (1995)",
        "Marbury v. Madison (1803)",
      ],
      answer: 3,
      explanation:
        "Marbury v. Madison established the Court’s power to declare acts of Congress unconstitutional.",
    },
  ],
  psychology: [
    {
      id: "ap-psy-1",
      skill: "Research methods",
      passage: SLEEP_STUDY,
      prompt: "What is the independent variable in this study?",
      choices: [
        "The number of words each participant recalls",
        "The 30-word list",
        "The amount of sleep participants get",
        "The participants’ college",
      ],
      answer: 2,
      explanation:
        "The researcher manipulates hours of sleep (4 or 8); word recall is the dependent variable.",
    },
    {
      id: "ap-psy-2",
      skill: "Research methods",
      passage: SLEEP_STUDY,
      prompt:
        "Which feature of the study most allows the researcher to conclude that sleep affected recall?",
      choices: [
        "The use of college students",
        "Random assignment to the 4-hour and 8-hour groups",
        "The 30-word list",
        "Reporting the average number of words recalled",
      ],
      answer: 1,
      explanation:
        "Random assignment spreads other differences evenly across groups, which supports a cause-and-effect conclusion.",
    },
    {
      id: "ap-psy-3",
      skill: "Biological bases",
      prompt:
        "A medication blocks the reuptake of serotonin at synapses. What is the most likely immediate effect?",
      choices: [
        "Serotonin remains in the synaptic gap longer.",
        "Less serotonin is released into the synapse.",
        "Serotonin receptors are destroyed.",
        "The neuron stops producing action potentials.",
      ],
      answer: 0,
      explanation:
        "Reuptake normally clears serotonin from the synapse. Blocking it leaves serotonin available to the receptors for longer.",
    },
    {
      id: "ap-psy-4",
      skill: "Cognition",
      prompt:
        "After watching extensive news coverage of a plane crash, Jordan says flying is more dangerous than driving. Jordan’s judgment best illustrates:",
      choices: [
        "the availability heuristic",
        "functional fixedness",
        "the representativeness heuristic",
        "the framing effect",
      ],
      answer: 0,
      explanation:
        "Vivid, easily recalled examples make an event seem more likely than it is: the availability heuristic.",
    },
  ],
  statistics: [
    {
      id: "ap-stat-1",
      skill: "Describing distributions",
      prompt:
        "A distribution of household incomes is strongly skewed to the right. Which statement is most likely true?",
      choices: [
        "The mean is less than the median.",
        "The mean is greater than the median.",
        "The mean and median are equal.",
        "The median is affected more by the high incomes than the mean is.",
      ],
      answer: 1,
      explanation:
        "A few very large values pull the mean toward the right tail; the median resists them. So the mean exceeds the median.",
    },
    {
      id: "ap-stat-2",
      skill: "Regression",
      prompt:
        "A least-squares regression of exam score on hours studied gives ŷ = 52 + 4.5x. What is the residual for a student who studied 6 hours and scored 85 ?",
      choices: ["−6", "6", "79", "85"],
      answer: 1,
      explanation: "Predicted: 52 + 4.5(6) = 79. Residual = actual − predicted = 85 − 79 = 6.",
    },
    {
      id: "ap-stat-3",
      skill: "Probability",
      prompt: "Events A and B are independent, with P(A) = 0.4 and P(B) = 0.5. What is P(A or B) ?",
      choices: ["0.2", "0.7", "0.9", "1.0"],
      answer: 1,
      explanation: "P(A and B) = 0.4 × 0.5 = 0.2. P(A or B) = 0.4 + 0.5 − 0.2 = 0.7.",
    },
    {
      id: "ap-stat-4",
      skill: "Inference",
      prompt:
        "A 95% confidence interval for a population mean is (12, 18). Which statement correctly interprets the interval?",
      choices: [
        "95% of the sample values are between 12 and 18.",
        "There is a 95% chance that the sample mean is between 12 and 18.",
        "95% of all population values are between 12 and 18.",
        "We are 95% confident that the population mean is between 12 and 18.",
      ],
      answer: 3,
      explanation:
        "A confidence interval estimates the population parameter, not individual values; the sample mean (15) is certainly inside it.",
    },
  ],
  macroeconomics: [
    {
      id: "ap-mac-1",
      skill: "Monetary policy",
      prompt: "To reduce inflation, a central bank is most likely to:",
      choices: [
        "buy government bonds on the open market",
        "sell government bonds on the open market",
        "lower the reserve requirement",
        "lower its policy interest rate",
      ],
      answer: 1,
      explanation:
        "Selling bonds removes reserves from banks, raising interest rates and reducing spending. The other choices expand the money supply.",
    },
    {
      id: "ap-mac-2",
      skill: "Fiscal policy",
      prompt:
        "If the marginal propensity to consume is 0.8, what is the maximum change in real GDP from a $10 billion increase in government spending?",
      choices: ["$8 billion", "$10 billion", "$40 billion", "$50 billion"],
      answer: 3,
      explanation: "Spending multiplier = 1/(1 − MPC) = 1/0.2 = 5. 5 × $10 billion = $50 billion.",
    },
    {
      id: "ap-mac-3",
      skill: "GDP",
      prompt: "Which of the following is included in U.S. GDP?",
      choices: [
        "A used car bought from a neighbor",
        "Shares of stock purchased",
        "A new house built this year",
        "A Social Security payment to a retiree",
      ],
      answer: 2,
      explanation:
        "GDP counts final goods and services newly produced this year. Used goods, financial assets and transfer payments are excluded.",
    },
    {
      id: "ap-mac-4",
      skill: "AD–AS",
      prompt:
        "In the short run, an increase in aggregate demand, all else equal, will most likely cause:",
      choices: [
        "higher real output and a higher price level",
        "higher real output and a lower price level",
        "lower real output and a higher price level",
        "no change in output and a lower price level",
      ],
      answer: 0,
      explanation:
        "AD shifts right along an upward-sloping SRAS curve: both output and the price level rise.",
    },
  ],
  "english-language": [
    {
      id: "ap-lang-1",
      skill: "Rhetorical situation",
      passage: DOUGLASS,
      prompt: "In the context of the occasion, Douglass’s opening question primarily serves to:",
      choices: [
        "challenge his audience to view the holiday from the perspective of enslaved people",
        "praise the audience for its patriotism",
        "explain the history of Independence Day",
        "suggest that the holiday should be moved to another date",
      ],
      answer: 0,
      explanation:
        "Speaking at a Fourth of July event, he immediately asks what the day means to the enslaved, forcing the audience to see it from outside their celebration.",
    },
    {
      id: "ap-lang-2",
      skill: "Style",
      passage: DOUGLASS,
      prompt:
        "The repetition of “your” (“your 4th of July,” “your celebration,” “your boasted liberty”) mainly emphasizes:",
      choices: [
        "Douglass’s gratitude toward his listeners",
        "that the audience organized the event",
        "Douglass’s uncertainty about the date of the holiday",
        "the gap between the audience’s celebration and the experience of the enslaved",
      ],
      answer: 3,
      explanation:
        "“Your” separates the celebrants’ liberty from the condition of the enslaved, underlining the exclusion he is condemning.",
    },
    {
      id: "ap-lang-3",
      skill: "Style",
      passage: DOUGLASS,
      prompt: "The final sentence of the excerpt relies chiefly on:",
      choices: [
        "a series of parallel phrases that invert the meaning of patriotic words",
        "statistical evidence",
        "an extended comparison to nature",
        "a concession to opposing views",
      ],
      answer: 0,
      explanation:
        "Parallel pairs (“your boasted liberty, an unholy license; your national greatness, swelling vanity”) turn the audience’s proudest terms against them.",
    },
  ],
};

export const AP_QUESTIONS: Record<string, TrackQuestion[]> = { ...BASE_QUESTIONS, ...AP_MORE };

export const AP_PRACTICE_SLUGS = Object.keys(AP_QUESTIONS);

/** A small item for the AP home page. */
export const AP_SAMPLE = AP_QUESTIONS["biology"]![3]!;
