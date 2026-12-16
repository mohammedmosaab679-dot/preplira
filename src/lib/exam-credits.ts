import {
  advanceExam,
  prepareRealisticExam,
  applyExamSolidGeometry,
  createExam,
  examQuestions,
  expandedExamFromSeed,
  previousSourcedExamFromSeed,
  scoreQuestions,
  type ExamMode,
} from "./exam-engine";
import {
  CURRENT_EXAM_CONTENT,
  BASE_EXAM_CONTENT,
  WORD_CHOICE_DYNAMIC_CONTENT,
  WORD_CHOICE_NUMBERED_CONTENT,
  PACKET_NUMBERED_CONTENT,
  PACKET_DYNAMIC_CONTENT,
  DYNAMIC_EXAM_CONTENT,
  LEGACY_DYNAMIC_EXAM_CONTENT,
  REVIEWED_FREE_EXAM_CONTENT,
  FRESH_EXAM_CONTENT,
  LEGACY_FRESH_EXAM_CONTENT,
  REVISED_NUMBERED_CONTENT,
  REVISED_DYNAMIC_CONTENT,
} from "./exam-bank";
import { isPackGeometryQuestion } from "./geometry-practice-questions";
import { isSolidGeometryQuestion } from "./solid-geometry-questions";
import { datedExamFromSeed } from "./dated-practice-exam";
export const EXAM_CREDITS_PER_CORRECT = 1;
export function examCreditLimit(mode: ExamMode) {
  return mode === "full" ? 75 : 40;
}
export function gradeCreditExam(input: {
  mode: ExamMode;
  seed: number;
  adaptive: boolean;
  answers: Record<string, string>;
  questionIds: string[];
}) {
  const ids = new Set(input.questionIds);
  const realismVersion = input.questionIds.some((id) => id.startsWith("realism-v22-"))
    ? 22
    : input.questionIds.some((id) => id.startsWith("realism-v21-"))
    ? 21
    : input.questionIds.some((id) => id.startsWith("realism-v20-"))
    ? 20
    : input.questionIds.some((id) => id.startsWith("realism-v19-"))
    ? 19
    : input.questionIds.some((id) => id.startsWith("realism-v18-"))
      ? 18
      : input.questionIds.some((id) => id.startsWith("realism-v17-"))
        ? 17
        : input.questionIds.some((id) => id.startsWith("realism-v16-"))
          ? 16
          : input.questionIds.some((id) => id.startsWith("realism-v15-"))
            ? 15
            : input.questionIds.some((id) => id.startsWith("realism-v14-"))
              ? 14
              : input.questionIds.some((id) => id.startsWith("realism-v13-"))
                ? 13
                : input.questionIds.some((id) => id.startsWith("realism-v12-"))
                  ? 12
                  : input.questionIds.some((id) => id.startsWith("realism-v11-"))
                    ? 11
                    : input.questionIds.some((id) => id.startsWith("realism-v10-"))
                      ? 10
                      : input.questionIds.some((id) => id.startsWith("realism-v9-"))
                        ? 9
                        : input.questionIds.some((id) => id.startsWith("realism-v8-"))
                          ? 8
                          : input.questionIds.some((id) => id.startsWith("realism-v7-"))
                            ? 7
                            : input.questionIds.some((id) => id.startsWith("realism-v6-"))
                              ? 6
                              : input.questionIds.some((id) => id.startsWith("realism-v5-"))
                                ? 5
                                : input.questionIds.some((id) => id.startsWith("realism-v4-"))
                                  ? 4
                                  : input.questionIds.some((id) => id.startsWith("realism-v3-"))
                                    ? 3
                                    : input.questionIds.some((id) => id.startsWith("realism-v2-"))
                                      ? 2
                                      : input.questionIds.some((id) => id.startsWith("realism-v1-"))
                                        ? 1
                                        : 0;
  const realistic = realismVersion > 0;
  const solidGeometry = input.questionIds.some(isPackGeometryQuestion)
    ? 2
    : input.questionIds.some(isSolidGeometryQuestion);

  const versions = [
    FRESH_EXAM_CONTENT,
    LEGACY_FRESH_EXAM_CONTENT,
    REVISED_NUMBERED_CONTENT,
    REVISED_DYNAMIC_CONTENT,
    DYNAMIC_EXAM_CONTENT,
    LEGACY_DYNAMIC_EXAM_CONTENT,
    REVIEWED_FREE_EXAM_CONTENT,
    CURRENT_EXAM_CONTENT,
    BASE_EXAM_CONTENT,
    WORD_CHOICE_DYNAMIC_CONTENT,
    WORD_CHOICE_NUMBERED_CONTENT,
    PACKET_NUMBERED_CONTENT,
    PACKET_DYNAMIC_CONTENT,
    9,
    8,
    7,
    6,
    5,
    4,
    3,
    2,
    1,
  ] as const;
  function* candidateExams(realismVersion: number) {
    const sourced = input.questionIds.some((id) => id.includes("sourced-practice-"));
    if (sourced) {
      const previous = input.questionIds.some((id) => /^source-mixed-\d/.test(id));
      const expanded = input.adaptive
        ? undefined
        : previous
          ? previousSourcedExamFromSeed(input.mode, input.seed)
          : expandedExamFromSeed(input.mode, input.seed);
      if (expanded) {
        yield {
          ...(realistic
            ? prepareRealisticExam(
                expanded,
                realismVersion as
                  | 1
                  | 2
                  | 3
                  | 4
                  | 5
                  | 6
                  | 7
                  | 8
                  | 9
                  | 10
                  | 11
                  | 12
                  | 13
                  | 14
                  | 15
                  | 16
                  | 17
                  | 18
                  | 19 | 20 | 21 | 22,
              )
            : expanded),
          answers: input.answers,
        };
        return;
      }
      let exam = createExam(
        input.mode,
        0,
        input.adaptive,
        input.seed,
        REVISED_NUMBERED_CONTENT,
        true,
        true,
      );
      if (realistic)
        exam = prepareRealisticExam(
          exam,
          realismVersion as
            1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22,
        );
      exam.answers = input.answers;
      while (exam.stage < 5) exam = advanceExam(exam, 0);
      yield exam;
      return;
    }
    const rotated = input.questionIds.some((id) =>
      /(?:^|realism-v(?:[1-9]|1[012345678])-\d-\d+-)(rw-rotation|math-family-rotation)-/.test(id),
    );
    for (const varied of rotated ? [true] : [false, true]) {
      const catalog = input.adaptive
        ? undefined
        : (datedExamFromSeed(input.mode, input.seed, varied) ??
          expandedExamFromSeed(input.mode, input.seed, varied));
      if (catalog) {
        yield {
          ...(realistic
            ? prepareRealisticExam(
                catalog,
                realismVersion as
                  | 1
                  | 2
                  | 3
                  | 4
                  | 5
                  | 6
                  | 7
                  | 8
                  | 9
                  | 10
                  | 11
                  | 12
                  | 13
                  | 14
                  | 15
                  | 16
                  | 17
                  | 18
                  | 19 | 20 | 21 | 22,
              )
            : catalog),
          answers: input.answers,
        };
        continue;
      }
      const candidates = varied
        ? ([
            FRESH_EXAM_CONTENT,
            REVISED_NUMBERED_CONTENT,
            REVISED_DYNAMIC_CONTENT,
            WORD_CHOICE_DYNAMIC_CONTENT,
          ] as const)
        : versions;
      for (const version of candidates) {
        let exam = createExam(input.mode, 0, input.adaptive, input.seed, version, varied);
        if (realistic)
          exam = prepareRealisticExam(
            exam,
            realismVersion as
              1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22,
          );
        exam.answers = input.answers;
        while (exam.stage < 5) exam = advanceExam(exam, 0);
        yield exam;
      }
    }
  }
  let match:
    | { exam: ReturnType<typeof createExam>; questions: ReturnType<typeof examQuestions> }
    | undefined;
  // Sittings of v22 to v27 all carry realism-v22 ids; v27, v26 and v25 pick different questions, so try them first.
  const realismChoices = realismVersion === 22 ? [27, 26, 25, 22] : [realismVersion];
  function* allCandidates() {
    for (const choice of realismChoices) yield* candidateExams(choice);
  }
  for (const candidate of allCandidates()) {
    const exam = solidGeometry ? applyExamSolidGeometry(candidate, solidGeometry) : candidate;
    const questions = examQuestions(exam);
    if (
      questions.length === input.questionIds.length &&
      ids.size === questions.length &&
      questions.every((q) => ids.has(q.id))
    ) {
      match = { exam, questions };
      break;
    }
  }
  if (!match) throw new Error("This exam paper could not be verified.");
  const { exam, questions } = match;
  const correct = scoreQuestions(exam, questions);
  return {
    correct,
    total: questions.length,
    points: Math.min(examCreditLimit(input.mode), correct * EXAM_CREDITS_PER_CORRECT),
  };
}
