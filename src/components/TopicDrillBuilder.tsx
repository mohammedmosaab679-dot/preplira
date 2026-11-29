import { useMemo, useState } from "react";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import type { Difficulty, ExamQuestion, ExamSection } from "@/lib/exam-bank";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_DIFFICULTY_LABELS,
  PRACTICE_SUBJECTS,
  practicePromptKey,
  practiceSkill,
  subjectPracticeBank,
} from "@/lib/practice-bank";

import { isReviewedPractice, isSourceAdaptation } from "@/lib/reviewed-practice";

export function TopicDrillBuilder({
  initialSection,
  localQuestions,
  adaptedOnly = false,
  focusFilter,
  onStart,
}: {
  initialSection?: ExamSection | undefined;
  localQuestions: readonly ExamQuestion[];
  adaptedOnly?: boolean;
  focusFilter?: ((question: ExamQuestion) => boolean) | undefined;
  onStart: (questions: ExamQuestion[]) => void;
}) {
  const [reviewedOnly, setReviewedOnly] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);
  const [levels, setLevels] = useState<Difficulty[]>([...PRACTICE_DIFFICULTIES]);

  const groups = useMemo(
    () =>
      PRACTICE_SUBJECTS.map(({ id, name }) => {
        const byTopic = new Map<string, ExamQuestion[]>();
        const seen = new Set<string>();
        for (const question of [...subjectPracticeBank(id).questions, ...localQuestions]) {
          if (question.section !== id || !question.answer) continue;
          const key = practicePromptKey(question);
          if (seen.has(key)) continue;
          seen.add(key);
          const topic = practiceSkill(question.skill);
          const questions = byTopic.get(topic) ?? [];
          questions.push(question);
          byTopic.set(topic, questions);
        }
        return {
          id,
          name,
          topics: [...byTopic].sort(([a], [b]) => a.localeCompare(b)),
        };
      }),
    [localQuestions],
  );
  const pools = groups.map(({ id, topics: subjectTopics }) =>
    subjectTopics.flatMap(([name, questions]) => {
      const useTopic = topics.length
        ? topics.includes(id + ":" + name)
        : !initialSection || initialSection === id;
      return useTopic
        ? [
            questions.filter(
              (question) =>
                levels.includes(question.difficulty) &&
                (!focusFilter || focusFilter(question)) &&
                (adaptedOnly
                  ? isSourceAdaptation(question)
                  : !reviewedOnly || isReviewedPractice(question)),
            ),
          ]
        : [];
    }),
  );
  const available = pools.flat().reduce((total, pool) => total + pool.length, 0);

  return (
    <details className="lab-card mb-5 p-5">
      <summary className="flex cursor-pointer items-center gap-2 font-semibold text-moss">
        <SlidersHorizontal size={17} aria-hidden="true" />
        Practice by topic
      </summary>
      <p className="mt-3 text-sm text-muted-foreground">
        Pick English and Math topics for one drill. Leave topics unchecked to include all topics
        {initialSection ? " in this subject." : " in both subjects."}
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {groups.map(({ id, name, topics: subjectTopics }) => (
          <fieldset key={id} className="rounded-xl border border-line px-4 pb-4">
            <legend className="px-2 font-semibold">{name} topics</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {subjectTopics.map(([topic]) => {
                const key = id + ":" + topic;
                return (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm has-[:checked]:border-moss has-[:checked]:bg-moss/10"
                  >
                    <input
                      type="checkbox"
                      checked={topics.includes(key)}
                      onChange={(event) => {
                        const checked = event.target.checked;
                        setTopics((current) =>
                          checked ? [...current, key] : current.filter((item) => item !== key),
                        );
                      }}
                    />
                    {topic}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-5">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Difficulty</legend>
          <div className="flex flex-wrap gap-3">
            {PRACTICE_DIFFICULTIES.map((level) => (
              <label key={level} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={levels.includes(level)}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setLevels((current) =>
                      checked ? [...current, level] : current.filter((item) => item !== level),
                    );
                  }}
                />
                {PRACTICE_DIFFICULTY_LABELS[level]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      {adaptedOnly ? (
        <p className="mt-4 text-sm text-muted-foreground">
          This drill draws from the source adaptations.
        </p>
      ) : (
        <label className="mt-4 flex w-fit cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={reviewedOnly}
            onChange={(event) => setReviewedOnly(event.target.checked)}
          />
          Reviewed questions only
        </label>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="lab-button disabled:opacity-40"
          disabled={!available}
          onClick={() => onStart(pools.flat(2))}
        >
          Start practicing
          <ArrowRight size={14} aria-hidden="true" />
        </button>
        <span role="status" className="text-sm text-muted-foreground">
          {available
            ? `${available.toLocaleString()} matching questions · keep practicing until you end the drill`
            : "No questions match. Change the topics or difficulty."}
        </span>
      </div>
    </details>
  );
}
