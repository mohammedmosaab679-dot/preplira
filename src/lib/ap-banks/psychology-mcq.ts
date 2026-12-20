import type { ApBank } from "../ap-forms";
import type { Cluster } from "./psychology-rows";
import { BIOLOGICAL, HEALTH } from "./psychology-bio";
import { COGNITION, DEVELOPMENT, SOCIAL } from "./psychology-mind";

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

export const PSYCHOLOGY_MCQ: Partial<ApBank> = { mcq };
