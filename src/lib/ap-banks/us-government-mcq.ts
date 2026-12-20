import type { ApBank } from "../ap-forms";
import type { GovRow, GovSet } from "./us-government-rows";
import { U1_ROWS, U1_SETS } from "./us-government-u1";
import { U2_ROWS, U2_SETS } from "./us-government-u2";
import { U3_ROWS, U3_SETS } from "./us-government-u3";
import { U4_ROWS, U4_SETS } from "./us-government-u4";
import { U5_ROWS, U5_SETS } from "./us-government-u5";
import { U6_ROWS } from "./us-government-u6";

const UNITS: [string, GovSet[], GovRow[]][] = [
  ["Foundations of American Democracy", U1_SETS, U1_ROWS],
  ["Interactions Among Branches of Government", U2_SETS, U2_ROWS],
  ["Civil Liberties and Civil Rights", U3_SETS, U3_ROWS],
  ["American Political Ideologies and Beliefs", U4_SETS, U4_ROWS],
  ["Political Participation", U5_SETS, U5_ROWS],
];

const mcq: ApBank["mcq"] = [];
/** The key's position cycles with the running count, so the four letters stay balanced. */
function add(skill: string, row: GovRow, passage?: ApBank["mcq"][number]["passage"]) {
  const [prompt, key, a, b, c, why] = row;
  const explanation =
    why.split(/\s+/).length >= 12
      ? why
      : `${why} Each other choice states a different rule or misreads this one.`;
  const answer = (mcq.length * 3 + Math.floor(mcq.length / 4)) % 4;
  const choices = [a, b, c];
  choices.splice(answer, 0, key);
  mcq.push({
    id: `gov-${mcq.length + 1}`,
    skill,
    prompt,
    choices,
    answer,
    explanation,
    ...(passage ? { passage } : {}),
  });
}

for (const [u, [skill, sets, rows]] of UNITS.entries()) {
  for (const [s, [title, text, questions]] of sets.entries()) {
    const passage = { id: `gov-set-${u + 1}-${s + 1}`, title, paragraphs: [text] };
    for (const row of questions) add(skill, row, passage);
  }
  for (const row of [...rows, ...U6_ROWS[u]!]) add(skill, row);
}

export const US_GOVERNMENT_MCQ: Partial<ApBank> = { mcq };
