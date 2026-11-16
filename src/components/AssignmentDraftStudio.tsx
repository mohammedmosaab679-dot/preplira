import { useEffect, useState } from "react";
import { ALL_QUESTIONS, questionKey, type Question } from "@/lib/question-bank";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { FileText, Plus, Check, Eye, Trash2, Save, ArrowRight } from "lucide-react";
type Draft = {
  id: string;
  title: string;
  instructions: string;
  due: string;
  points: string;
  questions: string[];
};
export function AssignmentDraftStudio({ onUse }: { onUse?: ((draft: Draft) => void) | undefined }) {
  const [title, setTitle] = useState(""),
    [instructions, setInstructions] = useState(""),
    [due, setDue] = useState(""),
    [points, setPoints] = useState("100"),
    [selected, setSelected] = useState<string[]>([]),
    [drafts, setDrafts] = useState<Draft[]>([]),
    [filter, setFilter] = useState("All skills"),
    [preview, setPreview] = useState(false),
    [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem("sel:assignment-drafts") ?? "[]");
      setDrafts(
        Array.isArray(raw)
          ? raw
              .filter(
                (d): d is Draft =>
                  !!d &&
                  typeof d.id === "string" &&
                  typeof d.title === "string" &&
                  typeof d.instructions === "string" &&
                  typeof d.due === "string" &&
                  typeof d.points === "string" &&
                  Number.isInteger(Number(d.points)) &&
                  Number(d.points) >= 1 &&
                  Number(d.points) <= 1000 &&
                  Array.isArray(d.questions) &&
                  d.questions.every((q: unknown) => typeof q === "string"),
              )
              .slice(0, 20)
          : [],
      );
    } catch {}
  }, []);
  const skills = [...new Set(ALL_QUESTIONS.map((q) => q.skill))],
    bank = ALL_QUESTIONS.filter((q) => filter === "All skills" || q.skill === filter);
  const chosen = ALL_QUESTIONS.filter((q) => selected.includes(questionKey(q)));
  function save() {
    if (!Number.isInteger(Number(points)) || Number(points) < 1 || Number(points) > 1000) {
      setNotice("Choose points between 1 and 1000.");
      return;
    }
    if (!title.trim()) {
      setNotice("Give the assignment a title first.");
      return;
    }
    if (!instructions.trim() && !selected.length) {
      setNotice("Add instructions or select at least one question.");
      return;
    }
    const draft = {
      id: crypto.randomUUID(),
      title: title.trim(),
      instructions: instructions.trim(),
      due,
      points,
      questions: selected,
    };
    const next = [draft, ...drafts].slice(0, 20);
    try {
      localStorage.setItem("sel:assignment-drafts", JSON.stringify(next));
      setDrafts(next);
      setNotice(
        "Draft saved on this browser. Choose a classroom to publish it to enrolled students.",
      );
    } catch {
      setNotice("Your browser could not save this draft.");
    }
  }
  function formatted(draft: Draft) {
    const qs = ALL_QUESTIONS.filter((q) => draft.questions.includes(questionKey(q)));
    return {
      ...draft,
      instructions: [
        draft.instructions,
        ...qs.map(
          (q, i) =>
            `Question ${i + 1}\n${q.passage}\n${q.question}\n${q.options.map((o, k) => `${String.fromCharCode(65 + k)}. ${o.text}`).join("\n")}\nExplain your reasoning.`,
        ),
      ]
        .filter(Boolean)
        .join("\n\n"),
    };
  }
  function practiceLink(draft: Draft) {
    const ids = draft.questions
      .map((key) => `rw-${key}`)
      .filter((id) => ALL_EXAM_QUESTIONS.some((q) => q.id === id));
    if (!ids.length) {
      setNotice("Add at least one original bank question to create a practice link.");
      return;
    }
    const link = new URL("/practice", window.location.origin);
    link.searchParams.set("view", "bank");
    link.searchParams.set("ids", ids.join(","));
    void navigator.clipboard.writeText(link.href).then(
      () =>
        setNotice(
          "Practice link copied. Students can open the selected questions and start their own drill; it does not grant classroom access.",
        ),
      () => setNotice(`Copy this practice link: ${link.href}`),
    );
  }
  return (
    <section className="mb-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="lab-eyebrow text-tomato">Assignment builder</div>
          <h2 className="mt-2 font-display text-3xl">Good homework starts with a clear goal.</h2>
        </div>
        <span className="rounded-full border border-line px-3 py-1.5 text-[10px] font-semibold text-muted-foreground">
          Drafts stay on this browser
        </span>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
        <div className="lab-card space-y-4 p-6">
          <label className="block text-xs font-semibold">
            Assignment title
            <input
              value={title}
              maxLength={150}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Boundaries: explain the rule"
              className="lab-input mt-2"
            />
          </label>
          <label className="block text-xs font-semibold">
            What should students learn?
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="State the goal, required work, and how to show reasoning."
              className="lab-input mt-2 min-h-28"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold">
              Due date
              <input
                type="datetime-local"
                value={due}
                onChange={(e) => setDue(e.target.value)}
                className="lab-input mt-2"
              />
            </label>
            <label className="text-xs font-semibold">
              Max points
              <input
                type="number"
                min={1}
                max={1000}
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                className="lab-input mt-2"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={save} className="lab-button">
              <Save size={14} />
              Save draft
            </button>
            <button onClick={() => setPreview((s) => !s)} className="lab-button-secondary">
              <Eye size={14} />
              {preview ? "Question bank" : "Student preview"}
            </button>
          </div>
          {notice && (
            <p role="status" className="rounded-xl bg-butter/20 p-4 text-xs leading-6">
              {notice}
            </p>
          )}
        </div>
        <div className="lab-card p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-display text-xl">
              {preview ? "Student view" : "Add original questions"}
            </h3>
            <span className="text-xs text-muted-foreground">{selected.length} selected</span>
          </div>
          {preview ? (
            <div className="max-h-96 space-y-5 overflow-y-auto">
              <h4 className="font-semibold">{title || "Untitled assignment"}</h4>
              <p className="text-sm leading-7">
                {instructions || "Your instructions will appear here."}
              </p>
              {chosen.map((q, i) => (
                <div key={questionKey(q)} className="rounded-xl bg-butter/15 p-4">
                  <span className="lab-eyebrow text-tomato">Question {i + 1}</span>
                  <p className="mt-3 text-sm leading-7">{q.passage}</p>
                  <p className="mt-3 text-sm font-semibold">{q.question}</p>
                  {q.options.map((o, k) => (
                    <p key={k} className="mt-2 text-sm">
                      {String.fromCharCode(65 + k)}. {o.text}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <>
              <select
                aria-label="Question bank skill"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="lab-input mb-3"
              >
                {["All skills", ...skills].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <div className="max-h-72 overflow-y-auto pr-1">
                {bank.map((q) => {
                  const id = questionKey(q),
                    yes = selected.includes(id);
                  return (
                    <button
                      key={id}
                      onClick={() =>
                        setSelected((s) => (yes ? s.filter((k) => k !== id) : [...s, id]))
                      }
                      className={`mb-2 flex w-full items-start gap-3 rounded-xl border p-3 text-left ${yes ? "border-moss bg-moss/5" : "border-line hover:bg-butter/10"}`}
                    >
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded border border-line">
                        {yes ? <Check size={13} /> : <Plus size={13} />}
                      </span>
                      <span>
                        <span className="lab-eyebrow text-tomato">{q.skill}</span>
                        <span className="mt-1 block text-xs leading-6">
                          {q.passage.slice(0, 135)}
                          {q.passage.length > 135 ? "…" : ""}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
      {drafts.length > 0 && (
        <div className="mt-5 lab-card p-6">
          <h3 className="font-display text-xl">Saved assignment drafts</h3>
          <div className="mt-3 space-y-2">
            {drafts.map((d) => (
              <div
                key={d.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-butter/10 p-4"
              >
                <span>
                  <strong className="text-sm">{d.title}</strong>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {d.questions.length} questions · {d.points} points ·{" "}
                    {d.due ? new Date(d.due).toLocaleDateString() : "No deadline"}
                  </span>
                </span>
                <div className="flex gap-3">
                  <button
                    className="text-xs font-semibold text-tomato"
                    onClick={() => practiceLink(d)}
                  >
                    Copy practice link →
                  </button>
                  {onUse && (
                    <button
                      onClick={() => onUse(formatted(d))}
                      className="text-xs font-semibold text-tomato"
                    >
                      Use in selected class →
                    </button>
                  )}
                  <button
                    aria-label={`Remove draft ${d.title}`}
                    onClick={() => {
                      const next = drafts.filter((x) => x.id !== d.id);
                      setDrafts(next);
                      try {
                        localStorage.setItem("sel:assignment-drafts", JSON.stringify(next));
                      } catch {}
                    }}
                    className="text-muted-foreground"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
