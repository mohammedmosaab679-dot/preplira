import type { SkillResult } from "@/lib/class-skill-report";

export type AssignSkillDrill = (
  skill: SkillResult,
  source: string,
  questionIds: string[],
) => Promise<boolean>;

export function ClassSkillReport({
  skills,
  onAssign,
  busy,
  courseTitle,
}: {
  skills: SkillResult[];
  onAssign?: (skill: SkillResult) => void;
  busy?: boolean;
  courseTitle?: string;
}) {
  return (
    <section className="mt-4 rounded-xl border border-line p-4" aria-label="Class skill report">
      <h3 className="font-display text-xl">Class Skill Report</h3>
      {skills.length ? (
        <>
          <p className="mt-1 text-xs text-muted-foreground">
            Based on submitted answers. Lowest accuracy appears first.
          </p>
          {onAssign && (
            <p className="mt-1 text-xs text-muted-foreground">
              Follow-up drills go to {courseTitle ?? "the selected course"}.
            </p>
          )}
          <ul className="mt-3 space-y-2">
            {skills.map((skill) => (
              <li
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line p-2 text-sm"
                key={skill.section + ":" + skill.skill}
              >
                <div>
                  <strong>{skill.skill}</strong>
                  <span className="block text-xs text-muted-foreground">
                    {skill.correct}/{skill.total} correct ·{" "}
                    {Math.round((100 * skill.correct) / skill.total)}%
                  </span>
                </div>
                {onAssign && skill.correct < skill.total && (
                  <button
                    type="button"
                    disabled={busy}
                    className="lab-button-secondary"
                    aria-label={"Assign follow-up for " + skill.skill}
                    onClick={() => onAssign(skill)}
                  >
                    Assign follow-up
                  </button>
                )}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Skill results appear after students submit answers.
        </p>
      )}
    </section>
  );
}
