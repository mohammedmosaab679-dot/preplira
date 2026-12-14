import { examTime } from "./ExamWorkspace";
import { STAGES } from "@/lib/exam-engine";
import { pacingNotes, type pacingReplay } from "@/lib/exam-pacing";

export function ReviewQuestionLink({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <a
      href={"#review-" + encodeURIComponent(id)}
      className="font-semibold underline"
      onClick={() => {
        const details = document.getElementById("review-" + id);
        if (details instanceof HTMLDetailsElement) details.open = true;
      }}
    >
      {children}
    </a>
  );
}

export function ExamPacingReplay({ replay }: { replay: ReturnType<typeof pacingReplay> }) {
  if (!replay.rows.some((row) => row.seconds > 0))
    return (
      <p className="mt-2 text-sm text-muted-foreground">
        There’s no timing recorded for this sitting.
      </p>
    );
  const notes = pacingNotes(replay);
  return (
    <>
      <ul className="mt-3 grid gap-2" aria-label="Time summary">
        {notes.map((note) => (
          <li
            key={note}
            className="rounded-lg border border-line bg-paper px-3 py-2 text-sm leading-6"
          >
            {note}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        {replay.slow} above pace · {replay.rushed} rushed misses · {replay.skipCandidates} worth
        skipping and returning to
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Above pace means at least 1.5× the average time budget. Rushed misses took half the budget
        or less.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {[0, 1, 3, 4].map((stage) => {
          const rows = replay.rows.filter((row) => row.stage === stage);
          if (!rows.length) return null;
          const max = Math.max(rows[0]!.budget, ...rows.map((row) => row.seconds));
          return (
            <details key={stage} className="rounded-xl border border-line p-3">
              <summary className="cursor-pointer text-sm font-semibold">
                {STAGES[stage]?.name} · {STAGES[stage]?.module}
              </summary>
              <p className="mt-2 text-xs text-muted-foreground">
                Dashed line marks the average budget ({examTime(Math.round(rows[0]!.budget))}).
              </p>
              <ul className="mt-2 space-y-2">
                {rows.map((row) => (
                  <li
                    key={row.question.id}
                    className="grid grid-cols-[4rem_1fr_3rem] items-center gap-2 text-xs"
                  >
                    <ReviewQuestionLink id={row.question.id}>Q{row.number}</ReviewQuestionLink>
                    <span className="relative h-2 rounded-full bg-ink/10" aria-hidden="true">
                      <span
                        className={
                          "block h-full rounded-full " +
                          (row.slow || row.rushed ? "bg-tomato" : "bg-moss")
                        }
                        style={{ width: (100 * row.seconds) / max + "%" }}
                      />
                      <span
                        className="absolute -top-0.5 h-3 border-l border-dashed border-ink"
                        style={{ left: (100 * row.budget) / max + "%" }}
                      />
                    </span>
                    <span className="text-right font-mono">{examTime(row.seconds)}</span>
                    <span className="col-start-2 col-span-2 text-muted-foreground">
                      {row.skipCandidate
                        ? "Try skipping and returning"
                        : row.rushed
                          ? "Rushed miss"
                          : row.slow
                            ? "Above pace"
                            : !row.answered
                              ? "Unanswered"
                              : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </>
  );
}
