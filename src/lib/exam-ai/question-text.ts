import { describeFigure } from "@/lib/track-figure";
import { parseMarkup, type TrackPassage, type TrackQuestion } from "@/lib/track-questions";

/** The passage, tables and figure of a question as plain text for the AI. */
export function passageText(passage: TrackPassage | undefined, max = 4000) {
  if (!passage) return "";
  const tables = passage.tables ?? (passage.table ? [passage.table] : []);
  return [
    passage.intro,
    ...(passage.paragraphs ?? []).map((paragraph) =>
      parseMarkup(paragraph)
        .map((piece) => (piece.ref ? `[${piece.ref}: ${piece.text}]` : piece.text))
        .join(""),
    ),
    ...tables.map(
      (table) =>
        `${table.caption}: ${table.headers.join(" | ")} / ${table.rows.map((row) => row.join(" | ")).join(" / ")}`,
    ),
    passage.figure && describeFigure(passage.figure),
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, max);
}

/** ACT English questions have no stem: they ask about a numbered underlined portion. */
export function promptText(question: TrackQuestion) {
  if (question.prompt) return question.prompt;
  if (!question.ref) return question.skill;
  const underlined = question.passage?.paragraphs
    ?.flatMap(parseMarkup)
    .find((piece) => piece.ref === question.ref)?.text;
  return `Choose the best option for underlined portion ${question.ref}${underlined ? `: "${underlined}"` : ""}.`;
}

/** The part of a passage around the underlined portion, so a long passage still includes it. */
export function focusedPassage(question: TrackQuestion, max: number) {
  const full = passageText(question.passage, 40_000);
  if (full.length <= max || !question.ref) return full.slice(0, max);
  const at = full.indexOf(`[${question.ref}: `);
  const from = Math.max(0, Math.min(at - Math.floor(max / 2), full.length - max));
  return full.slice(from, from + max);
}
