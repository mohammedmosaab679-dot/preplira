/**
 * A group of four related terms. Each term has its definition and two original examples; the other
 * three terms of the group are the wrong choices, so every distractor is a near neighbour.
 */
export type Term = [name: string, definition: string, first: string, second: string];
export type Cluster = [Term, Term, Term, Term];
