/** Diagrams that a practice passage can show: line graphs, family trees and evolutionary trees. */
export type TrackFigure =
  | {
      kind: "lines";
      caption: string;
      x: Axis;
      y: Axis;
      /** `label` is written at `at`, in graph units. A smooth series is drawn as a curve. */
      series: { label: string; at: [number, number]; points: [number, number][]; dash?: boolean }[];
      smooth?: boolean;
      /** Leave out the scale numbers on the x axis, as on an energy diagram. */
      hideXTicks?: boolean;
    }
  | {
      kind: "pedigree";
      caption: string;
      people: { id: string; x: number; row: number; sex: "M" | "F"; affected?: boolean }[];
      couples: { parents: [string, string]; children: string[] }[];
    }
  | {
      kind: "tree";
      caption: string;
      /** Each group splits off in turn; the last two share the most recent split. */
      groups: string[];
      /** A trait that first appears after the split of the group with the same position. */
      traits: string[];
    };

type Axis = { label: string; min: number; max: number; step: number };

/** The figure in words, for screen readers and for the AI tutor. */
export function describeFigure(figure: TrackFigure): string {
  if (figure.kind === "lines")
    return `${figure.caption}. Line graph of ${figure.y.label} against ${figure.x.label}. ${figure.series
      .map((s) => `${s.label}: ${s.points.map(([x, y]) => `(${x}, ${y})`).join(", ")}`)
      .join(". ")}.`;
  if (figure.kind === "pedigree") {
    const who = (id: string) => {
      const person = figure.people.find((p) => p.id === id)!;
      return `${id} (${person.affected ? "affected" : "unaffected"} ${person.sex === "M" ? "male" : "female"})`;
    };
    return `${figure.caption}. ${figure.couples
      .map(
        (c) =>
          `${c.parents.map(who).join(" and ")} have children ${c.children.map(who).join(", ")}`,
      )
      .join(". ")}.`;
  }
  return `${figure.caption}. The groups split off in this order: ${figure.groups.join(", ")}. ${figure.traits
    .map((trait, i) => `${trait} appears after the split of ${figure.groups[i]}`)
    .join(". ")}.`;
}
