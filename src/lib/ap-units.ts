import type { TrackQuestion } from "./track-questions";
import { getApSubject } from "./ap-content";
import {
  apRandom,
  fromTemplate,
  hashText,
  seedOf,
  type ApBank,
  type ApMcqTemplate,
} from "./ap-forms";

/**
 * Untimed practice by unit. Questions keep the labels their banks give them; this file only says
 * which course unit each one belongs to, so the timed exams are not affected.
 */
export type ApUnitItem = { id: string; skill: string; passage?: { id: string } | undefined };

const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/^unit \d+:\s*/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Labels that differ from the unit's listed name. */
const LABELS: Record<string, Record<string, number>> = {
  chemistry: {
    "Molecular and ionic compounds": 2,
    "Intermolecular forces and properties": 3,
    "Applications of thermodynamics": 9,
  },
  microeconomics: { "Production, cost, and perfect competition": 3 },
  statistics: {
    "Collecting data": 1,
    "Experimental design": 1,
    "Exploring one-variable data": 1,
    "Normal distributions": 2,
    "Probability and random variables": 2,
    "Exploring two-variable data": 5,
    "Chi-square tests": 3,
  },
};

/** Questions whose label is a skill or covers several units, sorted one by one. */
const byId = (units: Record<number, string>, prefix: string) => {
  const out: Record<string, number> = {};
  for (const [unit, ids] of Object.entries(units))
    for (const id of ids.trim().split(/\s+/)) out[prefix + id] = Number(unit);
  return out;
};

const STATISTICS = byId(
  {
    1: "observational passage-fivenum parameter",
    2: "bias-variability binomial-setting",
    3: "ci-interpretation ci-level ci-width margin-error type1 type2 power conditions two-prop-method chi-type sd-phat z-interval sample-size z-statistic p-conclusion pooled",
    4: "p-value paired-method clt hypotheses sd-xbar sd-diff t-interval t-statistic",
    5: "passage-training passage-resid influential lurking",
  },
  "sta-",
);

const ENVIRONMENT = byId(
  {
    1: "s1 1-nitrogen-fixation 1-phosphorus-cycle 1-trophic-biomass 1-decomposers 1-biomes-rainfall 1-limiting-factor 1-carbon-sink t-ten-percent-forward t-ten-percent-backward t-npp t-npp-share",
    2: "s2 1-primary-succession 1-keystone 1-genetic-diversity 1-hotspot 1-edge-effect 1-ecosystem-services 1-island-biogeography t-simpson",
    3: "t-rule-70-doubling t-rule-70-projection t-quadrat",
    4: "1-rain-shadow 1-hadley 1-upwelling 1-seasons t-discharge",
    5: "s11",
    6: "t-half-life-remaining t-half-life-time",
    7: "s7 1-acid-rain 1-inversion 1-co 1-scrubber-tech 1-radon 1-indoor-air t-scrubber t-cap-and-trade t-ph-change",
    8: "s8 s10 s13 s16 1-bod 1-point-source 1-oil-spill 1-thermal 1-bioaccumulation 1-superfund 1-wastewater t-ld50-table t-biomagnification t-ppm-mass t-nutrient-load",
    9: "s18 s19 1-habitat-loss 1-biodiversity-treaty t-carbon-price",
  },
  "esc-",
);

/** Sources whose period is not simply the year in their id. */
const US_HISTORY: Record<string, number> = {
  "ush-exchange": 1,
  "ush-equiano-1789": 2,
  "ush-sentiments-1848": 4,
  "ush3-chief-joseph-1877": 6,
};
/** Last year of each period, where 4 ends as the debate over new western land begins. */
const US_PERIOD_ENDS = [1607, 1754, 1800, 1844, 1877, 1898, 1945, 1980, 9999];

/** Secondary accounts wh-1 to wh-55 were written in course order; this is each unit's last one. */
const WORLD_ENDS = [6, 10, 15, 25, 35, 40, 45, 50, 55];

const LATIN: [RegExp, number][] = [
  [/caesar|cicero/, 1],
  [/pliny-(cloud|darkness|ash|fortes)/, 2],
  [/pliny-(ghost|trajan)/, 3],
  [/aen-(proem|socii|laocoon|infandum)/, 4],
  [/aen-(fama|dido|sibyl|mission|turnus)/, 5],
  [/catullus|ovid|horace/, 6],
];

/** Literature units return to the same three kinds of text, so practice is offered by kind. */
const LITERATURE = [
  "Short fiction (Units 1, 4 and 7)",
  "Poetry (Units 2, 5 and 8)",
  "Longer fiction or drama (Units 3, 6 and 9)",
];
const LITERATURE_PROSE = /ferry|inheritance|visit-letter|ledger|orchard-road/;

const last = (ends: readonly number[], value: number) => ends.findIndex((end) => value <= end) + 1;

/** Course unit (1-based) of a question, or null when it fits several units and is left out. */
export function apUnitOf(slug: string, item: ApUnitItem): number | null {
  const source = item.passage?.id ?? item.id;
  if (slug === "english-literature")
    return /kiln-scene/.test(source) ? 3 : LITERATURE_PROSE.test(source) ? 1 : 2;
  if (slug === "latin") return LATIN.find(([match]) => match.test(source))?.[1] ?? null;
  if (slug === "us-history")
    return (
      US_HISTORY[source] ??
      (last(US_PERIOD_ENDS, Number(source.match(/1\d{3}|20\d\d/)?.[0])) || null)
    );
  if (slug === "world-history")
    return last(WORLD_ENDS, Number(source.match(/^wh-(\d+)/)?.[1])) || null;
  if (slug === "precalculus") {
    const label = item.skill.toLowerCase();
    if (/trig|sinusoid|polar|radian|periodic|amplitude/.test(label)) return 3;
    if (/logarithm|exponential|semi-log|composition|inverse|growth rates/.test(label)) return 2;
    if (
      /polynomial|rational|rates? of change|zero|asymptote|degree|even and odd|function (type|transf)/.test(
        label,
      )
    )
      return 1;
    return null;
  }
  const table =
    slug === "statistics" ? STATISTICS : slug === "environmental-science" ? ENVIRONMENT : null;
  if (table) {
    // Shared-data sets are listed by set, with a letter or number for each question.
    const own = [item.id, item.passage?.id ?? "", item.id.replace(/-[a-z0-9]$/, "")];
    const hit = own.find((id) => id in table);
    if (hit) return table[hit]!;
  }
  const label = LABELS[slug]?.[item.skill];
  if (label) return label;
  const numbered = item.skill.match(/^Unit (\d+):/);
  if (numbered) return Number(numbered[1]);
  const at = (getApSubject(slug)?.units ?? []).findIndex((u) => plain(u) === plain(item.skill));
  return at < 0 ? null : at + 1;
}

export type ApUnit = {
  number: number;
  name: string;
  written: TrackQuestion[];
  templates: ApMcqTemplate[];
};

/** Units of a subject that have questions, in course order. */
export function apUnits(bank: ApBank): ApUnit[] {
  const listed = getApSubject(bank.slug)?.units ?? [];
  const names =
    bank.slug === "english-literature"
      ? LITERATURE
      : listed.map((name, i) => (/^Period \d/.test(name) ? name : `Unit ${i + 1}: ${name}`));
  return names
    .map((name, i) => ({
      number: i + 1,
      name,
      written: bank.mcq.filter((q) => apUnitOf(bank.slug, q) === i + 1),
      templates: bank.mcqTemplates.filter((t) => apUnitOf(bank.slug, t) === i + 1),
    }))
    .filter((unit) => unit.written.length + unit.templates.length > 0);
}

/** Every unit of a subject together, as unit 0, for mixed practice. */
export const apAllUnits = (units: ApUnit[]): ApUnit => ({
  number: 0,
  name: "All units, mixed",
  written: units.flatMap((unit) => unit.written),
  templates: units.flatMap((unit) => unit.templates),
});

/** Practice unit for item `index` of a subject's listed units (Literature groups its nine). */
export const apPracticeUnitOf = (slug: string, index: number) =>
  slug === "english-literature" ? (index % LITERATURE.length) + 1 : index + 1;

export const apUnitTotal = (unit: ApUnit) => unit.written.length + unit.templates.length;

/** A unit's questions in a fixed mixed order. Questions on one source stay next to each other. */
function ordered(unit: ApUnit, seed: number) {
  const groups = new Map<string, (TrackQuestion | ApMcqTemplate)[]>();
  for (const q of unit.written) {
    const key = q.passage?.id ?? q.id;
    groups.set(key, [...(groups.get(key) ?? []), q]);
  }
  for (const t of unit.templates) groups.set(`t:${t.id}`, [t]);
  return apRandom(seed)
    .shuffle([...groups.values()])
    .flat();
}

/**
 * Set `index` (from 0) of a unit, with exactly `size` questions (at most the whole unit). Every
 * question appears once before any returns; after that the calculation questions come back with
 * new numbers.
 */
export function buildApUnitSet(
  slug: string,
  unit: ApUnit,
  index: number,
  size: number,
): TrackQuestion[] {
  const salt = seedOf(hashText(slug), unit.number, 71);
  const items = ordered(unit, salt);
  const length = Math.min(size, items.length);
  return Array.from({ length }, (_, i) => {
    const at = index * length + i;
    const item = items[at % items.length]!;
    const seed = seedOf(salt, Math.floor(at / items.length), hashText(item.id), 73);
    const id = `ap-unit-${slug}-${unit.number}-q${at}-${item.id}`;
    if ("make" in item) return fromTemplate(item, seed, id);
    const order = apRandom(seed).shuffle([0, 1, 2, 3]);
    return {
      ...item,
      id,
      choices: order.map((i) => item.choices[i]!),
      answer: order.indexOf(item.answer),
    };
  });
}
