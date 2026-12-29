import type { TrackPassage } from "@/lib/track-questions";
import type { EstLevel, EstSubjectId } from "./blueprint";

export type EstQuestion = {
  /** "est-<subject>-<test>-<number>", numbered through the whole test. */
  id: string;
  /** Part id from the blueprint: "writing", "reading", "mixed", "a", "b" or "all". */
  part: string;
  /** Exact domain name from the blueprint. Leave out for Literacy. */
  domain?: string;
  /** The narrow topic, such as "Subject-verb agreement" or "Projectile motion". */
  skill: string;
  level: EstLevel;
  /** Proposed by the writer and confirmed in review. */
  difficulty: "easy" | "medium" | "hard";
  prompt: string;
  /** Four choices in EST I, five in EST II. */
  choices: readonly string[];
  answer: number;
  explanation: string;
  /** Id of a passage in the same paper. Every question of a Part A set names the same one. */
  passageId?: string;
  /** The numbered underlined portion, written [[3|like this]] in the passage. */
  ref?: number;
  /**
   * JavaScript arithmetic that recomputes a numeric answer. It gives the number in the right choice,
   * or true. Only the tests read it.
   */
  check?: string;
};

/** One complete test. Its questions are in the order the student sees them. */
export type EstPaper = {
  subject: EstSubjectId;
  form: number;
  passages: readonly TrackPassage[];
  questions: readonly EstQuestion[];
};
