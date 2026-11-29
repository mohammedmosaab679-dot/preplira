import type { ExamQuestion } from "./exam-bank";
import { SOURCE_READING_CONTEXTS } from "./source-reading-contexts";

const books = {
  aesop: {
    title: "Aesop’s Fables",
    url: "https://www.gutenberg.org/cache/epub/11339/pg11339-images.html",
  },
  austen: {
    title: "Jane Austen, Persuasion",
    url: "https://www.gutenberg.org/files/105/105-h/105-h.htm",
  },
  bacon: {
    title: "Francis Bacon, Essays",
    url: "https://www.gutenberg.org/cache/epub/575/pg575-images.html",
  },
  douglass: {
    title: "Frederick Douglass, Narrative of the Life of Frederick Douglass",
    url: "https://www.gutenberg.org/ebooks/23",
  },
  shelley: {
    title: "Mary Shelley, Frankenstein",
    url: "https://www.gutenberg.org/files/84/84-h/84-h.htm",
  },
};

const transitions = new Set([
  "study-and-experience",
  "travel-diary",
  "garden-seasons",
  "friendship-disclosure",
  "judgment-and-study",
  "literacy-prohibition",
  "shipyard-lettering",
  "school-lessons",
  "kellynch-expenses",
  "russell-persuasion",
  "mary-request",
  "language-at-cottage",
  "walton-ambition",
]);

function multipleChoice(
  question: Omit<ExamQuestion, "section" | "input" | "choices" | "answer">,
  options: [string, string, string, string],
  answerIndex: number,
): ExamQuestion {
  const [correct, ...choices] = options;
  choices.splice(answerIndex, 0, correct);
  return { ...question, section: "rw", input: "choice", choices, answer: String(answerIndex) };
}

export const SOURCED_READING_PRACTICE: ExamQuestion[] = SOURCE_READING_CONTEXTS.flatMap(
  (
    [
      book,
      id,
      title,
      passage,
      prompt,
      correct,
      wrongA,
      wrongB,
      wrongC,
      explanation,
      edit,
      editKey,
      editA,
      editB,
      editC,
      editExplanation,
    ],
    index,
  ) => {
    const source = books[book];
    const label = source.title + " · " + title;
    const reference = { label, url: source.url };
    const transition = transitions.has(id);
    const reading = multipleChoice(
      {
        id: "reviewed-rw-source-" + id + "-reading",
        skill: /central idea|main idea|best describes how/i.test(prompt)
          ? "Central Ideas and Details"
          : /purpose|function|role|develop the passage|presented together/i.test(prompt)
            ? "Text Structure and Purpose"
            : "Inferences",
        difficulty: book === "aesop" ? "standard" : "advanced",
        passage,
        prompt,
        explanation,
        source: "Adapted from " + label,
        sourceReferences: [reference],
      },
      [correct, wrongA, wrongB, wrongC],
      (3 * index + 1) % 4,
    );
    const editing = multipleChoice(
      {
        id: "reviewed-rw-source-" + id + "-editing",
        skill: transition ? "Transitions" : "Standard English Conventions",
        difficulty: "standard",
        passage: edit,
        prompt: transition
          ? "Which choice completes the text with the most logical transition?"
          : "Which choice completes the text so that it conforms to the conventions of Standard English?",
        explanation: editExplanation,
        source: "Based on " + label,
        sourceReferences: [reference],
      },
      [editKey, editA, editB, editC],
      (index + 2) % 4,
    );
    return [reading, editing];
  },
);
