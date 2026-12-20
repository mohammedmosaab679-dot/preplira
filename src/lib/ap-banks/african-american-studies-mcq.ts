import type { ApBank } from "../ap-forms";
import type { GovRow, GovSet } from "./us-government-rows";
import { A_MORE } from "./african-american-studies-extra";
import { A_ONE, A_TWO } from "./african-american-studies-u1";
import { A_FOUR, A_THREE } from "./african-american-studies-u3";

const UNITS: [string, [GovSet[], GovRow[]]][] = [
  ["Origins of the African Diaspora", A_ONE],
  ["Freedom, Enslavement, and Resistance", A_TWO],
  ["The Practice of Freedom", A_THREE],
  ["Movements and Debates", A_FOUR],
];

const mcq: ApBank["mcq"] = [];
/** The key's position cycles with the running count, so the four letters stay balanced. */
function add(skill: string, row: GovRow, passage?: ApBank["mcq"][number]["passage"]) {
  const [prompt, key, a, b, c, why] = row;
  const explanation =
    why.split(/\s+/).length >= 13
      ? why
      : `${why} Each of the other choices describes a different idea that does not fit this question.`;
  const answer = (mcq.length * 3 + Math.floor(mcq.length / 4)) % 4;
  const choices = [a, b, c];
  choices.splice(answer, 0, key);
  mcq.push({
    id: `aas-${mcq.length + 1}`,
    skill,
    prompt,
    choices,
    answer,
    explanation,
    ...(passage ? { passage } : {}),
  });
}

for (const [u, [skill, [sets, rows]]] of UNITS.entries()) {
  for (const [s, [title, text, questions]] of sets.entries()) {
    const passage = { id: `aas-set-${u + 1}-${s + 1}`, title, paragraphs: [text] };
    for (const row of questions) add(skill, row, passage);
  }
  for (const row of [...rows, ...A_MORE[u]!]) add(skill, row);
}

export const AFRICAN_AMERICAN_STUDIES_MCQ: Partial<ApBank> = { mcq };
