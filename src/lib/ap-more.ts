import type { TrackPassage, TrackQuestion } from "./track-questions";

/*
 * More AP practice. Primary sources are public domain and quoted from their first editions;
 * data tables are either published reference values (oxygen solubility) or marked illustrative.
 */

const SMITH: TrackPassage = {
  id: "ap-wh-smith",
  title:
    "Source · Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations, 1776",
  paragraphs: [
    "“The greatest improvement in the productive powers of labour, and the greatest part of the skill, dexterity, and judgment with which it is any where directed, or applied, seem to have been the effects of the division of labour.”",
  ],
};

const DICKINSON: TrackPassage = {
  id: "ap-lit-dickinson",
  title: "Emily Dickinson, “‘Hope’ is the thing with feathers” (first stanza), published 1891",
  paragraphs: [
    "“Hope” is the thing with feathers –\nThat perches in the soul –\nAnd sings the tune without the words –\nAnd never stops – at all –",
  ],
};

const OXYGEN: TrackPassage = {
  id: "ap-es-oxygen",
  title: "Data · Solubility of oxygen in fresh water at sea-level pressure",
  intro: "Values are standard reference figures, rounded to one decimal place.",
  table: {
    caption: "Table 1",
    headers: ["Water temperature (°C)", "Maximum dissolved O₂ (mg/L)"],
    rows: [
      ["0", "14.6"],
      ["10", "11.3"],
      ["20", "9.1"],
      ["30", "7.6"],
    ],
  },
};

const JAVA_LOOP: TrackPassage = {
  id: "ap-csa-loop",
  title: "Code segment",
  mono: true,
  paragraphs: [
    "int sum = 0;\nfor (int k = 1; k <= 10; k += 3)\n{\n    sum += k;\n}\nSystem.out.println(sum);",
  ],
};

export const AP_MORE: Record<string, TrackQuestion[]> = {
  "world-history": [
    {
      id: "ap-wh-1",
      skill: "Contextualization",
      passage: SMITH,
      prompt: "Smith’s argument in the excerpt most directly reflects which historical context?",
      choices: [
        "The early growth of manufacturing in Great Britain in the 1700s",
        "The spread of feudal obligations in medieval Europe",
        "The decolonization of Africa after the Second World War",
        "The rise of Mongol trade networks in the 1200s",
      ],
      answer: 0,
      explanation:
        "Smith wrote in 1776 as British manufacturing was expanding, the early stage of the Industrial Revolution.",
    },
    {
      id: "ap-wh-2",
      skill: "Continuity and change",
      passage: SMITH,
      prompt: "Which later development most clearly applied the principle Smith describes?",
      choices: [
        "The revival of guild apprenticeships",
        "The return to subsistence farming in industrial regions",
        "The moving assembly line in early twentieth-century factories",
        "The adoption of the gold standard",
      ],
      answer: 2,
      explanation:
        "The assembly line split production into many small repeated tasks, the division of labour taken to an extreme.",
    },
    {
      id: "ap-wh-3",
      skill: "Sourcing",
      passage: SMITH,
      prompt: "The ideas in Smith’s book are most often associated with which economic approach?",
      choices: ["Mercantilism", "Command economy", "Manorialism", "Laissez-faire capitalism"],
      answer: 3,
      explanation:
        "The Wealth of Nations argued against mercantilist restrictions and for free markets, laying foundations for laissez-faire capitalism.",
    },
  ],
  "environmental-science": [
    {
      id: "ap-es-1",
      skill: "Data analysis",
      passage: OXYGEN,
      prompt: "Which statement best describes the relationship shown in Table 1?",
      choices: [
        "As water temperature increases, the maximum dissolved oxygen increases.",
        "As water temperature increases, the maximum dissolved oxygen decreases.",
        "Dissolved oxygen does not depend on water temperature.",
        "Dissolved oxygen is highest at 20°C.",
      ],
      answer: 1,
      explanation:
        "Values fall from 14.6 mg/L at 0°C to 7.6 mg/L at 30°C: warmer water holds less oxygen.",
    },
    {
      id: "ap-es-2",
      skill: "Pollution",
      passage: OXYGEN,
      prompt:
        "A power plant discharges warm cooling water into a river. Based on the data, which is the most likely effect downstream?",
      choices: [
        "An increase in the river’s dissolved oxygen",
        "Stress on fish species that need high oxygen levels",
        "A decrease in water temperature",
        "Higher nitrogen levels from the warm water",
      ],
      answer: 1,
      explanation:
        "Thermal pollution lowers the oxygen water can hold, which stresses oxygen-sensitive species such as trout.",
    },
    {
      id: "ap-es-3",
      skill: "Calculations",
      passage: OXYGEN,
      prompt: "By about what percent does the maximum dissolved oxygen decrease from 10°C to 30°C?",
      choices: ["16%", "25%", "33%", "48%"],
      answer: 2,
      explanation: "(11.3 − 7.6) ÷ 11.3 ≈ 0.33, a decrease of about 33%.",
    },
  ],
  microeconomics: [
    {
      id: "ap-mic-1",
      skill: "Price controls",
      prompt:
        "A binding price ceiling is set below the equilibrium price in a competitive market. Which outcome is most likely?",
      choices: ["A surplus", "An increase in supply", "No change in quantity sold", "A shortage"],
      answer: 3,
      explanation:
        "Below equilibrium, quantity demanded exceeds quantity supplied, creating a shortage.",
    },
    {
      id: "ap-mic-2",
      skill: "Elasticity",
      prompt:
        "When the price of a good rises by 10 percent, the quantity demanded falls by 20 percent. Demand for the good is:",
      choices: [
        "perfectly inelastic",
        "relatively inelastic",
        "unit elastic",
        "relatively elastic",
      ],
      answer: 3,
      explanation:
        "Price elasticity = 20% ÷ 10% = 2. A value greater than 1 means demand is relatively elastic.",
    },
    {
      id: "ap-mic-3",
      skill: "Perfect competition",
      prompt: "A perfectly competitive firm maximizes profit by producing the quantity at which:",
      choices: [
        "price equals marginal cost",
        "average total cost is at its minimum",
        "total revenue is at its maximum",
        "marginal cost is at its minimum",
      ],
      answer: 0,
      explanation:
        "Profit is maximized where MR = MC; for a perfectly competitive firm MR equals price, so P = MC.",
    },
  ],
  "human-geography": [
    {
      id: "ap-hg-1",
      skill: "Population",
      prompt:
        "A country’s death rate has fallen sharply because of improved sanitation and medicine, while its birth rate remains high. In which stage of the demographic transition model is the country?",
      choices: ["Stage 1", "Stage 2", "Stage 3", "Stage 4"],
      answer: 1,
      explanation:
        "Stage 2: death rates fall while birth rates stay high, so the population grows rapidly.",
    },
    {
      id: "ap-hg-2",
      skill: "Population",
      prompt:
        "A country’s population is growing at 2 percent per year. Using the rule of 70, about how many years will it take the population to double?",
      choices: ["14 years", "35 years", "50 years", "140 years"],
      answer: 1,
      explanation: "Doubling time ≈ 70 ÷ growth rate = 70 ÷ 2 = 35 years.",
    },
    {
      id: "ap-hg-3",
      skill: "Urban geography",
      prompt:
        "Which term describes the process in which wealthier residents move into a lower-income urban neighborhood, raising property values and often displacing longtime residents?",
      choices: ["Suburbanization", "Redlining", "Gentrification", "Blockbusting"],
      answer: 2,
      explanation:
        "Gentrification is reinvestment by wealthier newcomers that can displace existing residents.",
    },
  ],
  "english-literature": [
    {
      id: "ap-lit-1",
      skill: "Figurative language",
      passage: DICKINSON,
      prompt: "In the stanza, hope is primarily presented through:",
      choices: [
        "an extended metaphor comparing hope to a bird",
        "a contrast between hope and despair",
        "a direct address to a lost friend",
        "a list of reasons to remain hopeful",
      ],
      answer: 0,
      explanation: "Hope has “feathers,” “perches” and “sings”: a sustained comparison to a bird.",
    },
    {
      id: "ap-lit-2",
      skill: "Interpretation",
      passage: DICKINSON,
      prompt: "The phrase “sings the tune without the words” most likely suggests that hope:",
      choices: [
        "is difficult to hear",
        "is based on reasoned argument",
        "belongs only to musicians",
        "can be felt even when it cannot be explained",
      ],
      answer: 3,
      explanation:
        "A wordless tune is felt rather than stated: hope persists without needing an explanation.",
    },
    {
      id: "ap-lit-3",
      skill: "Structure",
      passage: DICKINSON,
      prompt: "The dashes at the ends of the lines contribute mainly to the stanza’s effect by:",
      choices: [
        "signaling that the speaker has finished speaking",
        "creating pauses that make the thought feel continuous and unfinished",
        "separating the stanza into independent sentences",
        "indicating dialogue between two speakers",
      ],
      answer: 1,
      explanation: "The dashes keep each line open, echoing a song that “never stops – at all.”",
    },
  ],
  "computer-science-a": [
    {
      id: "ap-csa-1",
      skill: "Iteration",
      passage: JAVA_LOOP,
      prompt: "What is printed as a result of executing the code segment?",
      choices: ["12", "22", "34", "55"],
      answer: 1,
      explanation: "k takes the values 1, 4, 7 and 10, so sum = 1 + 4 + 7 + 10 = 22.",
    },
    {
      id: "ap-csa-2",
      skill: "String methods",
      prompt:
        'Consider the following code segment.\n\nString s = "computer";\nSystem.out.println(s.substring(2, 5));\n\nWhat is printed?',
      choices: ["omp", "mpu", "mput", "pute"],
      answer: 1,
      explanation:
        "substring(2, 5) returns the characters at indexes 2, 3 and 4: “m,” “p,” “u.” The end index is not included.",
    },
    {
      id: "ap-csa-3",
      skill: "Expressions",
      prompt: "What is printed by the statement System.out.println(17 / 5 + 17 % 5); ?",
      choices: ["5", "5.4", "6", "3.4"],
      answer: 0,
      explanation: "Integer division: 17 / 5 = 3. Remainder: 17 % 5 = 2. 3 + 2 = 5.",
    },
  ],
  precalculus: [
    {
      id: "ap-pc-1",
      skill: "Logarithms",
      prompt: "What is the value of log₃ 81 ?",
      choices: ["3", "4", "9", "27"],
      answer: 1,
      explanation: "3⁴ = 81, so log₃ 81 = 4.",
    },
    {
      id: "ap-pc-2",
      skill: "Exponential functions",
      prompt: "For f(x) = 5 · 3ˣ, what is the value of f(x + 1) / f(x) for all x ?",
      choices: ["1/3", "3", "5", "15"],
      answer: 1,
      explanation: "f(x + 1) = 5 · 3ˣ⁺¹ = 3 · f(x), so the ratio is 3: the growth factor.",
    },
    {
      id: "ap-pc-3",
      skill: "Inverse functions",
      prompt: "If f(x) = 2x − 6, which of the following is f⁻¹(x) ?",
      choices: ["(x − 6)/2", "x/2 + 6", "(x + 6)/2", "2x + 6"],
      answer: 2,
      explanation: "Solve y = 2x − 6 for x: x = (y + 6)/2. So f⁻¹(x) = (x + 6)/2.",
    },
  ],
};
