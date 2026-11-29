export const CONFIDENCE = { sure: "Sure", unsure: "Unsure", guessed: "Guessed" } as const;
export type Confidence = keyof typeof CONFIDENCE;

export const uncertainAnswer = (value?: Confidence) => value === "unsure" || value === "guessed";
