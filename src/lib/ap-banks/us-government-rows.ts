/** One written question: prompt, key, three wrong choices, explanation. Original Preplira content. */
export type GovRow = [string, string, string, string, string, string];
/** A stimulus set: title, text, questions. */
export type GovSet = [string, string, GovRow[]];
