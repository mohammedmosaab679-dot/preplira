import type { Difficulty, ExamFigure, ExamQuestion } from "./exam-bank";
import { SOURCED_READING_PRACTICE } from "./source-reading-practice";
import { SOURCED_MATH_PRACTICE } from "./source-math-practice";
import { FOCUSED_ENGLISH_QUESTIONS } from "./focused-english-questions";
import { PACK_GEOMETRY_QUESTIONS } from "./geometry-practice-questions";
import { SOLID_GEOMETRY_QUESTIONS } from "./solid-geometry-questions";
import { MORE_READING } from "./reviewed-reading-expansion";
import { MATH_DISTRACTORS, MEDIUM_MATH, MORE_MATH } from "./reviewed-math-expansion";

type ReadingDraft = {
  id: string;
  skill: string;
  passage: string;
  prompt: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
  source?: { label: string; url: string };
  difficulty?: Difficulty;
};

const reading: ReadingDraft[] = [
  {
    id: "baronetage",
    skill: "Inferences",
    source: {
      label: "Jane Austen, Persuasion, chapter 1",
      url: "https://www.gutenberg.org/files/105/105-h/105-h.htm",
    },
    passage:
      "When the accounts at Kellynch Hall began to cause Sir Walter Elliot some discomfort, he had a dependable way of putting them out of mind. He opened the register of titled families. The newer entries offered examples of people whose families, in his view, had only recently become worth recording. The older entries gave him a different kind of pleasure. Yet he was seldom willing to spend long with either group before returning to the page that told him when he had married and when his daughters were born.",
    prompt: "Which inference about Sir Walter is best supported by the passage?",
    correct:
      "He uses the register to reassure himself about his social standing when his household finances give him reason to worry.",
    distractors: [
      "He consults the register because its account of younger families offers practical examples of how to reduce his expenses.",
      "He values the most recent entries because he views newly titled families as better models for his daughters than his own family.",
      "He returns to his own entry chiefly to keep track of the exact dates needed to settle his household accounts.",
    ],
    explanation:
      "His reading starts when the accounts trouble him, but his attention settles on rank and his family record. The register changes what occupies his mind.",
  },
  {
    id: "walton-companion",
    skill: "Text Structure and Purpose",
    source: {
      label: "Mary Shelley, Frankenstein, letter 2",
      url: "https://www.gutenberg.org/files/84/84-h/84-h.htm",
    },
    passage:
      "In a letter sent before his polar voyage, Robert Walton explains that he already has the persistence needed to carry out a demanding plan. Enthusiasm for little-known regions has made him willing to endure the preparations. Yet a person can have the endurance to see a project through and still lack what Walton wants most: someone with whom he can share either a discovery or the failure to make one. His sister can receive his account afterward. He wants someone who could understand what an outcome meant to him while it was happening.",
    prompt:
      "What is the main function of the reference to Walton’s sister in the final two sentences?",
    correct:
      "It distinguishes the chance to tell someone about an experience later from the companionship he hopes to have during the voyage.",
    distractors: [
      "It explains why he expects his sister to oppose the voyage once she learns how he has prepared.",
      "It identifies the person from whom he acquired the persistence described at the start of the passage.",
      "It shows that he would rather write a record for one reader than tell anyone else about a successful expedition.",
    ],
    explanation:
      "The timing contrast is between sending an account afterward and having someone present to share what an outcome means.",
  },
  {
    id: "buck-snow-shelter",
    skill: "Central Ideas and Details",
    source: {
      label: "Jack London, The Call of the Wild, chapter 2",
      url: "https://www.gutenberg.org/files/215/215-h/215-h.htm",
    },
    passage:
      "Buck searched the camp for one of the other dogs and found what looked like nothing more than snow. A noise made him look closer, and he discovered Billee resting comfortably in a hollow below the surface. Buck excavated a hollow of his own. By the time he woke, fresh snow had covered him, and he briefly mistook the walls around him for a trap. The sounds of camp soon brought back the events of the night before.",
    prompt: "Which choice best states the main idea?",
    correct:
      "Observing another dog helps Buck learn a practical way to sleep in the cold, although he briefly forgets where he is when he wakes.",
    distractors: [
      "Buck avoids copying Billee’s shelter because he decides that the snow is too dangerous to sleep beneath.",
      "Billee digs a shelter for Buck after discovering that Buck is frightened of the unfamiliar camp.",
      "Buck recognizes a familiar shelter immediately on waking, which shows how little he needed to learn about the camp.",
    ],
    explanation:
      "Billee demonstrates the shelter through his behavior. Buck imitates it successfully and is only momentarily disoriented the next morning.",
    difficulty: "standard",
  },
  {
    id: "raveloe-weaver",
    skill: "Text Structure and Purpose",
    source: {
      label: "George Eliot, Silas Marner, chapter 1",
      url: "https://www.gutenberg.org/files/550/old/550-h.htm",
    },
    passage:
      "To explain how strange Raveloe seemed to Silas, the narrator turns from the weaver to the village itself. Orchards suggest a plenty that requires little display. Farmers pass through familiar lanes, and households count on stores that will last. This description follows the account of a man shaped by an entirely different community. Where a visitor might have noticed only the comfort of the village, Silas would have had to learn how to be at home among people whose daily arrangements made no reference to his old life.",
    prompt: "What role does the description of Raveloe serve?",
    correct:
      "It makes the difference between Silas’s former community and his new surroundings concrete.",
    distractors: [
      "It identifies the economic hardship that prompted the residents of the village to leave.",
      "It illustrates a similarity that allows Silas to continue his old life with little adjustment.",
      "It explains why Silas had already learned so much about the village before he settled there.",
    ],
    explanation:
      "The details of village life establish a contrast with the community that had shaped Silas.",
    difficulty: "standard",
  },
  {
    id: "walden-temperatures",
    skill: "Command of Evidence",
    source: {
      label: "Henry David Thoreau, Walden, The Pond in Winter",
      url: "https://www.gutenberg.org/cache/epub/205/pg205-images.html",
    },
    passage:
      "On a day in March 1847, Thoreau compared water temperatures at different places in two ponds. In Walden, he recorded 32°F near the middle and 33°F near the shore. Flint’s Pond gave a different pair of readings: 32.5°F in the middle and 36°F in shallow water under a foot of ice. The measurements support a claim about the difference between the two locations sampled within each pond.",
    prompt:
      "Which choice most directly supports the claim that this difference was greater at Flint’s Pond than at Walden?",
    correct: "The difference at Flint’s Pond was 3.5°F, whereas the difference at Walden was 1°F.",
    distractors: [
      "Flint’s Pond had a middle reading of 32.5°F, whereas Walden had a middle reading of 32°F.",
      "Walden’s shore reading of 33°F was higher than the reading from the middle of Flint’s Pond.",
      "The shallowest reported reading at Flint’s Pond was 36°F, and no reported reading from either pond exceeded it.",
    ],
    explanation: "Compare the within-pond changes: 36 − 32.5 = 3.5, and 33 − 32 = 1.",
    difficulty: "standard",
  },
  {
    id: "nesbit-red-flags",
    skill: "Inferences",
    source: {
      label: "E. Nesbit, The Railway Children, chapter 6",
      url: "https://www.gutenberg.org/files/1874/1874-h/1874-h.htm",
    },
    passage:
      "A landslide has blocked the railway, but from the direction of the approaching train, a curve hides the obstruction. The children consider waving at the driver. Peter points out that they have waved at passing trains many times; the driver could easily interpret another wave as a greeting. When the children realize that two of them are wearing red flannel, they make flags and hurry beyond the bend. The plan changes both what the driver will see and where the driver will see it.",
    prompt: "Why is Peter’s observation about earlier waves important to the children’s plan?",
    correct:
      "It shows that getting the driver’s attention would be insufficient if the driver misunderstood what the children meant.",
    distractors: [
      "It proves that the driver has already been warned about the landslide on an earlier journey.",
      "It establishes that the children must remain near the obstruction so the driver can see what they are pointing at.",
      "It shows that none of the children know how the driver usually responds when he sees them.",
    ],
    explanation:
      "Ordinary waving was already a familiar greeting. The red flags make the warning distinguishable from that greeting.",
  },
  {
    id: "marsh-maps",
    skill: "Cross-Text Connections",
    passage:
      "Text 1\nTo compare the limits of a marsh over time, a survey team marks the edge visible on its aerial images. Because tides move the edge, the team uses photographs taken at the same tidal stage. Otherwise, two photographs of an unchanged marsh could appear to show considerable growth.\n\nText 2\nHistorical maps can establish roughly where a marsh was, but their shorelines should be read with care. Some mapmakers recorded the boundary reached during the highest water of the season, whereas others recorded the waterline on the day they visited.",
    prompt:
      "Based on the texts, how would the authors of both texts most likely explain why two records can show different boundaries for the same marsh?",
    correct:
      "The recorded boundary can change with the water level or with the rule used to decide which waterline to record.",
    distractors: [
      "The earliest maps usually recorded only areas that newer aerial surveys no longer consider part of the marsh.",
      "A marsh can be measured accurately only on the day when the highest water of the season occurs.",
      "The boundaries visible from the air always exaggerate the size of a marsh compared with those recorded on the ground.",
    ],
    explanation:
      "Both texts treat a boundary as dependent on the waterline chosen or observed, so different records can disagree even if the marsh itself has not grown.",
  },
  {
    id: "copper-plate",
    skill: "Words in Context",
    passage:
      "The plate had been cataloged as a view of the entire harbor, but its provisional title was misleading. The conservator recognized a set of tiny numerals that corresponded to timber lengths. Read that way, what looked like a fleet of ships became a set of alternative bow designs. The title had made one sensible interpretation seem so obvious that no one had thought to ___ it until the measurements were identified.",
    prompt: "Which choice completes the text with the most logical and precise word?",
    correct: "reconsider",
    distractors: ["corroborate", "replicate", "circulate"],
    explanation:
      "The discovery gives the conservator a reason to think again about the earlier interpretation.",
    difficulty: "standard",
  },
  {
    id: "reef-archive-boundary",
    skill: "Standard English Conventions",
    passage:
      "The survey archive contains two kinds of records from the same reef: recordings of fish calls and maps of the survey route. The maps show where the microphones were ___ let researchers compare calls recorded at the same point in different years.",
    prompt:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "placed, and they",
    distractors: ["placed, they", "placed and they,", "placed they"],
    explanation:
      "The two independent clauses are joined by a comma and the coordinating conjunction “and.”",
    difficulty: "foundation",
  },
  {
    id: "weaving-notes",
    skill: "Rhetorical Synthesis",
    passage:
      "While researching a museum display, a student took these notes:\n• Two textiles in the display have blue borders.\n• One was woven with blue thread. The other was woven with undyed thread and colored after weaving.\n• Under magnification, the blue of the second textile ends at the point where its border was folded.\n• Both textiles were acquired in 1987.",
    prompt:
      "The student wants to support the claim that the similar-looking borders were colored in different ways. Which choice most effectively uses the notes to accomplish this goal?",
    correct:
      "Although both borders look blue, one contains thread that was already blue when woven, while the other was colored after it was woven.",
    distractors: [
      "The museum acquired both textiles in 1987 and now displays them together.",
      "One textile’s border was folded, and both of the borders in the display are blue.",
      "The blue of one border is visible under magnification, a technique that can also be used to examine the other textile.",
    ],
    explanation:
      "The correct choice directly compares the two methods and connects the comparison to the borders’ similar appearance.",
    difficulty: "standard",
  },
];

type MathDraft = {
  id: string;
  skill: string;
  prompt: string;
  answer: string;
  explanation: string;
  figure?: ExamFigure;
  source?: { label: string; url: string };
};

const wentworth = {
  label: "Topic reference: George A. Wentworth, New School Algebra (1898)",
  url: "https://books.google.com/books/about/New_School_Algebra.html?id=NRUAAAAAYAAJ",
};

const math: MathDraft[] = [
  {
    id: "reciprocal-squares",
    skill: "Advanced Math",
    source: wentworth,
    prompt:
      "The positive numbers a and b satisfy a + b = 13 and 1/a + 1/b = 13/40. What is the value of a² + b²?",
    answer: "89",
    explanation:
      "Since 1/a + 1/b = (a + b)/(ab), the product ab is 40. Therefore a² + b² = (a + b)² − 2ab = 169 − 80 = 89.",
  },
  {
    id: "cancelled-intersection",
    skill: "Advanced Math",
    source: wentworth,
    prompt:
      "For x ≠ 4, let f(x) = (x² − 16)/(x − 4), and let g(x) = kx + 20. There is no real x in the domain of f for which f(x) = g(x). If k ≠ 1, what is k?",
    answer: "-3",
    explanation:
      "For x ≠ 4, f(x) = x + 4. Since the slopes differ, the lines meet exactly once. The intersection must be at the excluded x = 4, so 8 = 4k + 20 and k = −3.",
  },
  {
    id: "root-distance",
    skill: "Advanced Math",
    source: wentworth,
    prompt:
      "The roots of x² − 18x + c = 0 are positive and differ by 8. If r is the smaller root, what is c − r?",
    answer: "60",
    explanation:
      "The roots sum to 18, so their midpoint is 9. They are 5 and 13. Their product is c = 65, and 65 − 5 = 60.",
  },
  {
    id: "quadratic-height",
    skill: "Advanced Math",
    prompt:
      "A quadratic function h models the height of an arch. The arch meets the ground at horizontal positions x = 2 and x = 14. Its height at x = 5 is 27 meters. What is its maximum height, in meters?",
    answer: "36",
    explanation:
      "Write h(x) = a(x − 2)(x − 14). The given point gives 27 = −27a, so a = −1. The axis lies halfway between 2 and 14, at x = 8, where h(8) = 36.",
  },
  {
    id: "incircle-complement",
    skill: "Geometry and Trigonometry",
    prompt:
      "A right triangle has legs of length 15 and 20. A circle touches all three sides. The area inside the triangle and outside the circle is 150 − kπ. What is k?",
    answer: "25",
    figure: { kind: "right-triangle", base: "20", vertical: "15", hypotenuse: "", incircle: true },
    explanation:
      "The hypotenuse is 25 and the semiperimeter is 30. Splitting the triangle into three triangles with height equal to the circle’s radius gives 150 = 30r. Thus r = 5 and k = r² = 25.",
  },
  {
    id: "similarity-strip",
    skill: "Geometry and Trigonometry",
    prompt:
      "In triangle ABC, D is on AB and E is on AC. Segment DE is parallel to BC. The area of triangle ADE is 45, and the area between DE and BC inside triangle ABC is 80. If BC = 30, what is DE?",
    answer: "18",
    explanation:
      "The full triangle has area 125, so the area ratio is 45/125 = 9/25. The triangles are similar, making the length ratio 3/5. Therefore DE = 30(3/5) = 18.",
  },
  {
    id: "trig-product",
    skill: "Geometry and Trigonometry",
    prompt:
      "In right triangle ABC, the right angle is at C and AB = 26. If sin A = 5/13, what is the product of the lengths of AC and BC?",
    answer: "240",
    figure: { kind: "right-triangle", base: "AC", vertical: "BC", hypotenuse: "26" },
    explanation:
      "BC = 26(5/13) = 10. By the Pythagorean theorem, AC = √(676 − 100) = 24. Their product is 240.",
  },
  {
    id: "center-shift",
    skill: "Geometry and Trigonometry",
    prompt:
      "A circle is given by x² + y² − 12x + 8y + 3 = 0. A horizontal line cuts the circle in a chord of length 12. The line lies above the center at y = −4 + √k. What is k?",
    answer: "13",
    explanation:
      "Complete the squares to get (x − 6)² + (y + 4)² = 49. Half of the chord is 6, so the squared distance above the center is 49 − 36 = 13.",
  },
  {
    id: "fee-and-seat",
    skill: "Algebra",
    source: wentworth,
    prompt:
      "A repair shop charges the same fixed diagnostic fee on every visit, plus a constant labor rate per hour. The cost of three visits with 2, 3, and 5 labor hours was $695 total. One visit with 4 labor hours costs $265. What is the diagnostic fee, in dollars?",
    answer: "65",
    explanation:
      "Let d be the fee and r the rate. Then 3d + 10r = 695 and d + 4r = 265. Subtract the first equation from three times the second to get 2r = 100. Thus d = 265 − 200 = 65.",
  },
  {
    id: "integer-feasibility",
    skill: "Algebra",
    prompt:
      "A lab can run at most 24 trials in a day. It must run at least twice as many standard trials as calibration trials. Each standard trial uses 3 mL of solution and each calibration trial uses 8 mL. If the lab must use at least 100 mL, what is the least possible number of calibration trials?",
    answer: "6",
    explanation:
      "With c calibration trials, the most solution possible is 8c + 3(24 − c) = 72 + 5c. This reaches 100 only when c is at least 6. With 6 calibration trials and 18 standard trials, both limits are met.",
  },
  {
    id: "median-transfer",
    skill: "Problem-Solving and Data Analysis",
    prompt:
      "A data set of 18 observations contains five 12s, four 15s, five 19s, and four 24s. Exactly two of the 24s are replaced by 12s. By how much does the median decrease?",
    answer: "2",
    explanation:
      "The original ninth and tenth values are 15 and 19, so the median is 17. After the replacements, there are seven 12s and four 15s, making both middle values 15.",
  },
  {
    id: "pooled-probability",
    skill: "Problem-Solving and Data Analysis",
    prompt:
      "Lab A tested 80 components and Lab B tested 120. A component chosen at random from Lab A’s tests has probability 1/8 of being defective. A component chosen at random from both labs’ tests has probability 3/25 of being defective. If a defective component is selected at random from the combined tests, what is the probability that Lab B tested it?",
    answer: "7/12",
    explanation:
      "Lab A found 10 defective components. There were 200(3/25) = 24 defective components in total, so 14 came from Lab B. The requested probability is 14/24 = 7/12.",
  },
];

export const REVIEWED_PRACTICE: ExamQuestion[] = [
  ...[
    ...reading,
    ...MORE_READING.map(
      ([
        id,
        skill,
        difficulty,
        passage,
        prompt,
        correct,
        distractors,
        explanation,
      ]): ReadingDraft => ({
        id,
        skill,
        difficulty,
        passage,
        prompt,
        correct,
        distractors: [...distractors],
        explanation,
      }),
    ),
  ].map(
    (
      {
        id,
        skill,
        passage,
        prompt,
        correct,
        distractors,
        explanation,
        source,
        difficulty = "advanced",
      },
      index,
    ): ExamQuestion => {
      const choices = [...distractors];
      const answer = (1 + 3 * index) % 4;
      choices.splice(answer, 0, correct);
      return {
        id: "reviewed-rw-" + id,
        section: "rw",
        skill,
        passage,
        prompt,
        choices,
        answer: String(answer),
        explanation,
        difficulty,
        input: "choice",
        ...(source ? { source: "Adapted from " + source.label, sourceReferences: [source] } : {}),
      };
    },
  ),
  ...[
    ...math,
    ...MORE_MATH.map(([id, skill, prompt, answer, explanation]): MathDraft => ({
      id,
      skill,
      prompt,
      answer,
      explanation,
    })),
  ].map(({ id, skill, prompt, answer, explanation, source, figure }, index): ExamQuestion => {
    const distractors = MATH_DISTRACTORS[id];
    const choices = distractors ? [...distractors] : [];
    const answerIndex = index % 4;
    if (distractors) choices.splice(answerIndex, 0, answer);
    return {
      id: "reviewed-math-" + id,
      section: "math",
      skill,
      passage: "",
      prompt,
      choices,
      answer: distractors ? String(answerIndex) : answer,
      explanation,
      difficulty: MEDIUM_MATH.has(id) ? "standard" : "advanced",
      input: distractors ? "choice" : "number",
      ...(source ? { sourceReferences: [source] } : {}),
      ...(figure ? { figure } : {}),
    };
  }),
  ...FOCUSED_ENGLISH_QUESTIONS,
  ...SOURCED_READING_PRACTICE,
  ...SOURCED_MATH_PRACTICE,
  ...SOLID_GEOMETRY_QUESTIONS,
  ...PACK_GEOMETRY_QUESTIONS,
];

export function isReviewedPractice(question: ExamQuestion) {
  return question.id.startsWith("reviewed-");
}

export function isSourceAdaptation(question: ExamQuestion) {
  return /^reviewed-(?:rw|math)-source-/.test(question.id);
}
