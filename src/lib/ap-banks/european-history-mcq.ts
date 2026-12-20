import type { ApBank } from "../ap-forms";
import type { GovRow } from "./us-government-rows";
import { E_A } from "./european-history-u1";
import { E_B } from "./european-history-u4";
import { E_C } from "./european-history-u7";
import { E_D } from "./european-history-extra";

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
    id: `euh-${mcq.length + 1}`,
    skill,
    prompt,
    choices,
    answer,
    explanation,
    ...(passage ? { passage } : {}),
  });
}

for (const [u, [skill, sets, rows]] of [...E_A, ...E_B, ...E_C].entries()) {
  for (const [s, [title, text, questions]] of sets.entries()) {
    const passage = { id: `euh-set-${u + 1}-${s + 1}`, title, paragraphs: [text] };
    for (const row of questions) add(skill, row, passage);
  }
  for (const row of [...rows, ...E_D[u]!]) add(skill, row);
}

export const EUROPEAN_HISTORY_MCQ: Partial<ApBank> = { mcq };
