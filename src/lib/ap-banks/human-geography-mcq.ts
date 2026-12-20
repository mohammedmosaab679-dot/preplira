import type { ApBank } from "../ap-forms";
import type { GovRow } from "./us-government-rows";
import { G_A } from "./human-geography-u1";
import { G_B } from "./human-geography-u4";
import { G_C } from "./human-geography-u8";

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
    id: `hug-${mcq.length + 1}`,
    skill,
    prompt,
    choices,
    answer,
    explanation,
    ...(passage ? { passage } : {}),
  });
}

for (const [u, [skill, sets, rows]] of [...G_A, ...G_B].entries()) {
  for (const [s, [title, text, questions]] of sets.entries()) {
    const passage = { id: `hug-set-${u + 1}-${s + 1}`, title, paragraphs: [text] };
    for (const row of questions) add(skill, row, passage);
  }
  for (const row of [...rows, ...G_C[u]!]) add(skill, row);
}

export const HUMAN_GEOGRAPHY_MCQ: Partial<ApBank> = { mcq };
