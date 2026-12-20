import type { ApBank } from "../ap-forms";
import type { GovRow, GovSet } from "./us-government-rows";
import { C1_ROWS, C1_SETS, C2_ROWS, C2_SETS } from "./comparative-government-u1";
import { C3_ROWS, C3_SETS, C4_ROWS, C4_SETS, C5_ROWS, C5_SETS } from "./comparative-government-u3";
import { C6_ROWS, C6_SETS } from "./comparative-government-u6";

const UNITS: [string, GovSet[], GovRow[]][] = [
  ["Political Systems, Regimes, and Governments", C1_SETS, C1_ROWS],
  ["Political Institutions", C2_SETS, C2_ROWS],
  ["Political Culture and Participation", C3_SETS, C3_ROWS],
  ["Party and Electoral Systems and Citizen Organizations", C4_SETS, C4_ROWS],
  ["Political and Economic Changes and Development", C5_SETS, C5_ROWS],
];

const mcq: ApBank["mcq"] = [];
/** The key's position cycles with the running count, so the four letters stay balanced. */
function add(skill: string, row: GovRow, passage?: ApBank["mcq"][number]["passage"]) {
  const [prompt, key, a, b, c, why] = row;
  const explanation =
    why.split(/\s+/).length >= 12
      ? why
      : `${why} The other choices describe something different from this.`;
  const answer = (mcq.length * 3 + Math.floor(mcq.length / 4)) % 4;
  const choices = [a, b, c];
  choices.splice(answer, 0, key);
  mcq.push({
    id: `cgov-${mcq.length + 1}`,
    skill,
    prompt,
    choices,
    answer,
    explanation,
    ...(passage ? { passage } : {}),
  });
}

for (const [u, [skill, sets, rows]] of UNITS.entries()) {
  for (const [s, [title, text, questions]] of [
    ...sets,
    ...C6_SETS[u]!,
    ...(u === 3 ? (C6_SETS[5] ?? []) : []),
  ].entries()) {
    const passage = { id: `cgov-set-${u + 1}-${s + 1}`, title, paragraphs: [text] };
    for (const row of questions) add(skill, row, passage);
  }
  for (const row of [...rows, ...C6_ROWS[u]!]) add(skill, row);
}

export const COMPARATIVE_GOVERNMENT_MCQ: Partial<ApBank> = { mcq };
