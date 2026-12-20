import type { ApBank } from "../ap-forms";
import type { Cluster } from "./psychology-rows";
import { BIOLOGICAL, HEALTH } from "./psychology-bio";
import { COGNITION, DEVELOPMENT, SOCIAL } from "./psychology-mind";
import { APPLY, STUDIES, type Ask } from "./psychology-studies";

const UNITS: [string, Cluster[]][] = [
  ["Biological Bases of Behavior", BIOLOGICAL],
  ["Cognition", COGNITION],
  ["Development and Learning", DEVELOPMENT],
  ["Social Psychology and Personality", SOCIAL],
  ["Mental and Physical Health", HEALTH],
];

const STEMS = [
  "This is the clearest example of",
  "Which concept does this situation best illustrate?",
  "A psychologist would most likely identify this as",
  "Which of the following best accounts for what is described?",
];

const mcq: ApBank["mcq"] = [];
for (const [skill, clusters] of UNITS) {
  for (const cluster of clusters) {
    for (const [i, [name, definition, ...examples]] of cluster.entries()) {
      for (const example of examples) {
        const n = mcq.length;
        const answer = (n * 3 + Math.floor(n / 4)) % 4;
        const choices = cluster.filter((_, j) => j !== i).map((t) => t[0]);
        choices.splice(answer, 0, name);
        mcq.push({
          id: `psy-${n + 1}`,
          skill,
          prompt: `${example} ${STEMS[(n + Math.floor(n / 8)) % STEMS.length]}`,
          choices,
          answer,
          explanation: `${name} refers to ${definition}, which is what this example shows. The other choices are related ideas with different defining features.`,
        });
      }
    }
  }
}

function add(unit: number, ask: Ask, passage?: ApBank["mcq"][number]["passage"]) {
  const [prompt, key, a, b, c, why] = ask;
  const n = mcq.length;
  const answer = (n * 3 + Math.floor(n / 4)) % 4;
  const choices = [a, b, c];
  choices.splice(answer, 0, key);
  const explanation =
    why.split(/\s+/).length >= 12 ? why : `${why} The other choices do not fit what is described.`;
  mcq.push({
    id: `psy-${n + 1}`,
    skill: UNITS[unit]![0],
    prompt,
    choices,
    answer,
    explanation,
    ...(passage ? { passage } : {}),
  });
}

for (const [s, [unit, title, text, asks]] of STUDIES.entries()) {
  const passage = { id: `psy-study-${s + 1}`, title, paragraphs: [text] };
  for (const ask of asks) add(unit, ask, passage);
}
for (const [unit, asks] of APPLY) for (const ask of asks) add(unit, ask);

export const PSYCHOLOGY_MCQ: Partial<ApBank> = { mcq };
