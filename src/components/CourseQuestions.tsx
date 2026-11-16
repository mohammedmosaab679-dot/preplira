import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { hubDb, checkHub } from "@/hooks/use-teacher-workspace";
type CourseQuestion = {
  id: string;
  title: string;
  body: string;
  author_id: string;
  author_name: string;
  resolved: boolean;
  created_at: string;
};
type CourseReply = {
  id: string;
  question_id: string;
  author_id: string;
  author_name: string;
  body: string;
  created_at: string;
};
export function CourseQuestions({
  classId,
  user,
  teacherView = false,
}: {
  classId: string;
  user: User;
  teacherView?: boolean;
}) {
  const [questions, setQuestions] = useState<CourseQuestion[]>([]),
    [replies, setReplies] = useState<CourseReply[]>([]),
    [title, setTitle] = useState(""),
    [body, setBody] = useState(""),
    [replyText, setReplyText] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [loading, setLoading] = useState(true),
    [tick, setTick] = useState(0);
  const name = String(
    user.user_metadata["full_name"] || (teacherView ? "Teacher" : "Student"),
  ).slice(0, 100);
  useEffect(() => {
    const timer = setInterval(() => setTick((old) => old + 1), 30000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    let active = true;
    setLoading(true);
    async function load() {
      const [asked, answered] = await Promise.all([
        hubDb()
          .from("course_questions")
          .select("*")
          .eq("class_id", classId)
          .order("created_at", { ascending: false }),
        hubDb()
          .from("course_question_replies")
          .select("*")
          .eq("class_id", classId)
          .order("created_at"),
      ]);
      checkHub(asked.error);
      checkHub(answered.error);
      if (active) {
        setQuestions(asked.data as CourseQuestion[]);
        setReplies(answered.data as CourseReply[]);
      }
    }
    void load()
      .catch(() => {
        if (active) setNotice("Course questions could not load. Please try refreshing.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [classId, tick]);
  useEffect(() => {
    setQuestions([]);
    setReplies([]);
    setTitle("");
    setBody("");
    setReplyText({});
    setNotice("");
  }, [classId]);
  async function ask(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const result = await hubDb().from("course_questions").insert({
        class_id: classId,
        author_id: user.id,
        author_name: name,
        title: title.trim(),
        body: body.trim(),
      });
      checkHub(result.error);
      setTitle("");
      setBody("");
      setTick((old) => old + 1);
      setNotice("Question posted. Your teacher and classmates can reply here.");
    } catch {
      setNotice("Could not post your question. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function answer(questionId: string) {
    const text = replyText[questionId]?.trim();
    if (!text) return;
    setBusy(true);
    setNotice("");
    try {
      const result = await hubDb().from("course_question_replies").insert({
        class_id: classId,
        question_id: questionId,
        author_id: user.id,
        author_name: name,
        body: text,
      });
      checkHub(result.error);
      setReplyText((old) => ({ ...old, [questionId]: "" }));
      setTick((old) => old + 1);
      setNotice("Reply shared with the course.");
    } catch {
      setNotice("Could not send this reply. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="course-questions" className="teacher-panel scroll-mt-24">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="lab-eyebrow text-moss">A question is a good next step</span>
          <h2 className="mt-3 font-display text-2xl">
            {teacherView ? "Questions from your course" : "Ask. Explain. Learn together."}
          </h2>
        </div>
        <MessageCircle size={25} className="shrink-0 text-moss" />
      </div>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">
        Visible only to this course's enrolled students and teacher. Questions refresh
        automatically; keep personal information out of your post.
      </p>
      <form onSubmit={ask} className="mt-5 grid gap-3">
        <input
          aria-label="Course question title"
          className="lab-input"
          placeholder="What are you working through?"
          required
          minLength={3}
          maxLength={150}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          aria-label="Course question details"
          className="lab-input min-h-24"
          placeholder="Show your attempt and explain where you're stuck…"
          required
          maxLength={5000}
          value={body}
          onChange={(event) => setBody(event.target.value)}
        />
        <button disabled={busy} className="lab-button justify-center disabled:opacity-40">
          Ask the course
          <MessageCircle size={15} />
        </button>
      </form>
      {notice && (
        <p role="status" className="mt-4 rounded-xl bg-butter/15 p-3 text-xs">
          {notice}
        </p>
      )}
      <div className="mt-5 flex justify-between text-xs">
        <span className="text-muted-foreground">{questions.length} questions</span>
        <button disabled={busy} onClick={() => setTick((old) => old + 1)} className="underline">
          Refresh questions
        </button>
      </div>
      {loading && <p className="mt-3 text-xs text-muted-foreground">Loading course questions…</p>}
      {questions.map((question) => (
        <article key={question.id} className="mt-4 rounded-xl border border-line p-4">
          <header className="flex flex-wrap justify-between gap-3">
            <div>
              <p className="text-[11px] text-muted-foreground">
                {question.author_name} · {new Date(question.created_at).toLocaleDateString()}
              </p>
              <h3 className="mt-2 text-sm font-semibold">{question.title}</h3>
            </div>
            {question.resolved && (
              <span className="flex items-center gap-1 text-xs text-moss">
                <CheckCircle2 size={13} />
                Resolved
              </span>
            )}
          </header>
          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7">{question.body}</p>
          {replies
            .filter((reply) => reply.question_id === question.id)
            .map((reply) => (
              <div key={reply.id} className="mt-3 rounded-lg bg-moss/6 p-3">
                <strong className="text-xs">{reply.author_name}</strong>
                <p className="mt-1 whitespace-pre-wrap break-words text-xs leading-6">
                  {reply.body}
                </p>
              </div>
            ))}
          <form
            className="mt-4 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              void answer(question.id);
            }}
          >
            <input
              aria-label={`Reply to ${question.title}`}
              required
              maxLength={3000}
              className="lab-input"
              placeholder="Share an explanation or follow-up…"
              value={replyText[question.id] ?? ""}
              onChange={(event) =>
                setReplyText((old) => ({ ...old, [question.id]: event.target.value }))
              }
            />
            <button
              aria-label={`Send reply to ${question.title}`}
              disabled={busy}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper"
            >
              <Send size={14} />
            </button>
          </form>
          {teacherView && (
            <button
              disabled={busy}
              className="mt-3 text-xs font-semibold text-moss"
              onClick={async () => {
                setBusy(true);
                try {
                  const result = await hubDb()
                    .from("course_questions")
                    .update({ resolved: !question.resolved })
                    .eq("id", question.id)
                    .eq("class_id", classId);
                  checkHub(result.error);
                  setTick((old) => old + 1);
                } catch {
                  setNotice("Could not update the question status.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              {question.resolved ? "Reopen question" : "Mark resolved"}
            </button>
          )}
        </article>
      ))}
      {!loading && !questions.length && (
        <p className="mt-5 text-sm text-muted-foreground">
          No questions yet. Start with something you'd like to understand better.
        </p>
      )}
    </section>
  );
}
