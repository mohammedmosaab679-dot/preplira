import type { BankItem } from "@/lib/track-bank";
import type { TrackQuestion } from "@/lib/track-questions";
import { EST_BLUEPRINTS, EST_SUBJECT_IDS, type EstPart, type EstSubjectId } from "./blueprint";
import type { EstPaper, EstQuestion } from "./types";

/** Each finished test is its own file, loaded only when a student opens it. */
const FILES = import.meta.glob<{ PAPER: EstPaper }>("./papers/*.ts");

const file = (subject: EstSubjectId, form: number) => `./papers/${subject}-${form}.ts`;

/** The test numbers that exist for each subject. */
export const EST_FORMS = Object.fromEntries(
  EST_SUBJECT_IDS.map((subject) => [
    subject,
    Object.keys(FILES)
      .flatMap((name) => {
        const match = /\/([a-z0-9]+)-(\d+)\.ts$/.exec(name);
        return match?.[1] === subject ? [Number(match[2])] : [];
      })
      .sort((a, b) => a - b),
  ]),
) as unknown as Readonly<Record<EstSubjectId, readonly number[]>>;

export const EST_READY_SUBJECTS = EST_SUBJECT_IDS.filter((id) => EST_FORMS[id].length > 0);
export const estTestTotal = () =>
  EST_SUBJECT_IDS.reduce((sum, subject) => sum + EST_FORMS[subject].length, 0);
export const isEstReady = (value: unknown): value is EstSubjectId =>
  EST_READY_SUBJECTS.some((id) => id === value);
export const estName = (id: EstSubjectId) =>
  `EST ${EST_BLUEPRINTS[id].exam === 1 ? "I" : "II"} ${EST_BLUEPRINTS[id].name}`;

export function toTrackQuestion(paper: EstPaper, question: EstQuestion): TrackQuestion {
  const passage = paper.passages.find((item) => item.id === question.passageId);
  return {
    id: question.id,
    skill: question.skill,
    prompt: question.prompt,
    choices: [...question.choices],
    answer: question.answer,
    explanation: question.explanation,
    ...(passage ? { passage } : {}),
    ...(question.ref ? { ref: question.ref } : {}),
  };
}

export async function loadEstPaper(subject: EstSubjectId, form: number) {
  const load = FILES[file(subject, form)];
  if (!load) throw new Error("That test does not exist.");
  return (await load()).PAPER;
}

export type EstSection = { part: EstPart; seconds: number; questions: TrackQuestion[] };

/** Literacy has three modules with their own clocks; every other test is one timed sitting. */
export function estSections(paper: EstPaper): EstSection[] {
  const { minutes, name, parts, questions } = EST_BLUEPRINTS[paper.subject];
  const all = (part?: string) =>
    paper.questions
      .filter((question) => !part || question.part === part)
      .map((question) => toTrackQuestion(paper, question));
  if (parts.some((part) => part.minutes))
    return parts.map((part) => ({
      part,
      seconds: (part.minutes ?? minutes) * 60,
      questions: all(part.id),
    }));
  return [
    {
      part: { id: "all", title: name, questions: [questions, questions] },
      seconds: minutes * 60,
      questions: all(),
    },
  ];
}

/** Topics are the official domains; Literacy, which has none, uses its three modules. */
export function estTopic(subject: EstSubjectId, question: EstQuestion) {
  if (question.domain) return question.domain;
  const part = EST_BLUEPRINTS[subject].parts.find((item) => item.id === question.part);
  return part?.title.replace(/^Module \d: /, "") ?? question.skill;
}

export async function loadEstBank(subject: string): Promise<BankItem[]> {
  if (!isEstReady(subject)) return [];
  const papers = await Promise.all(EST_FORMS[subject].map((form) => loadEstPaper(subject, form)));
  return papers.flatMap((paper) =>
    paper.questions.map((question) => ({
      key: question.id,
      topic: estTopic(subject, question),
      difficulty: question.difficulty,
      question: toTrackQuestion(paper, question),
    })),
  );
}
