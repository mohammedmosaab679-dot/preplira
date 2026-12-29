import type { TrackFigure } from "./track-figure";

/**
 * Shared shapes for ACT and AP practice sets. Passages and items are original Preplira content,
 * except short public-domain primary sources, which are credited in the passage title.
 *
 * Paragraph markup: [[3|some words]] marks an underlined, numbered portion (ACT English).
 */
export type TrackPassage = {
  id: string;
  title: string;
  intro?: string;
  /** Show the paragraphs as code. */
  mono?: boolean;
  paragraphs?: string[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  tables?: { caption: string; headers: string[]; rows: string[][] }[];
  figure?: TrackFigure;
};

export type TrackQuestion = {
  id: string;
  skill: string;
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
  passage?: TrackPassage;
  /** The underlined portion this question is about, for ACT English. */
  ref?: number;
};

/** ACT alternates A–D on odd questions and F–J on even ones; AP and EST start at A throughout. */
export function choiceLetters(track: "act" | "ap" | "est", position: number) {
  if (track === "act" && position % 2 === 1) return ["F", "G", "H", "J"];
  return ["A", "B", "C", "D", "E"];
}

export type MarkupPiece = { text: string; ref?: number };

export function parseMarkup(paragraph: string): MarkupPiece[] {
  const pieces: MarkupPiece[] = [];
  const pattern = /\[\[(\d+)\|([^\]]+)\]\]/g;
  let last = 0;
  for (const match of paragraph.matchAll(pattern)) {
    const at = match.index ?? 0;
    if (at > last) pieces.push({ text: paragraph.slice(last, at) });
    pieces.push({ text: match[2]!, ref: Number(match[1]) });
    last = at + match[0].length;
  }
  if (last < paragraph.length) pieces.push({ text: paragraph.slice(last) });
  return pieces;
}
