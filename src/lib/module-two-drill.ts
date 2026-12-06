import {
  STAGES,
  adaptiveFormLimit,
  advanceExam,
  createAdaptiveExam,
  prepareRealisticExam,
  type ExamState,
} from "./exam-engine";

/**
 * Hard Module 2 simulator: one of the adaptive tests of one subject, routed straight to the harder
 * Module 2 with its real timing. Module 1 is built only so Module 2 avoids its questions, then
 * dropped, so the student sees one module and gets accuracy rather than a 200–800 score.
 */
export function createModuleTwoDrill(
  section: "rw" | "math",
  paper: number,
  now = Date.now(),
): ExamState {
  const number = Math.min(adaptiveFormLimit(section), Math.max(1, Math.floor(paper)));
  const base = prepareRealisticExam({
    ...createAdaptiveExam(section, number, now),
    adaptive: false,
  });
  const second = advanceExam(base, now);
  const firstStage = section === "rw" ? 0 : 3;
  const stage = firstStage + 1;
  return {
    ...second,
    stage,
    questionIndex: 0,
    modules: { ...second.modules, [firstStage]: [] },
    answers: {},
    deadline: now + STAGES[stage]!.seconds * 1000,
    moduleTwoDrill: section,
  };
}

/** A test number for a new drill: random, so repeated drills differ. */
export function randomDrillPaper(section: "rw" | "math") {
  return 1 + Math.floor(Math.random() * adaptiveFormLimit(section));
}
