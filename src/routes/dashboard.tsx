import { NO_INDEX } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { StudyFocusShortcut } from "@/components/WelcomeTour";
import { PageShell } from "@/components/PageShell";
import { StudentSidebar } from "@/components/StudentSidebar";
import { WeeklyBrief } from "@/components/WeeklyBrief";
import { ProgressBackup } from "@/components/ProgressBackup";
import { LearningInsights } from "@/components/LearningInsights";
import { StudyOverview } from "@/components/StudyOverview";
import { SatScoreEstimate } from "@/components/SatScoreEstimate";
import { useStudyHistory } from "@/hooks/use-study-history";
import { SmartRedo } from "@/components/SmartRedo";
import { ScoreBoost } from "@/components/ScoreBoost";
import { InviteFriends } from "@/components/InviteFriends";
import { StudyReminders } from "@/components/StudyReminders";
import { ReviewPlanPage } from "@/components/pages/ReviewPlanPage";
import { MistakeLab } from "@/components/pages/MistakeLab";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { ArrowRight, BookOpen, Users } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
const db = supabase as unknown as SupabaseClient;

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  validateSearch: (
    search: Record<string, unknown>,
  ): { view?: string; ai?: true; exam?: string; focus?: "pacing" } =>
    ["plan", "revision", "progress"].includes(String(search["view"]))
      ? {
          view: String(search["view"]),
          ...(search["ai"] === true ? { ai: true as const } : {}),
          ...(search["focus"] === "pacing" ? { focus: "pacing" as const } : {}),
          ...(typeof search["exam"] === "string" &&
          /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(search["exam"])
            ? { exam: search["exam"] }
            : {}),
        }
      : {},
  head: () => ({ meta: [{ title: "Dashboard & Revision | Preplira" }, NO_INDEX] }),
});
type Homework = { id: string; title: string; due_at: string | null; points: number };
function ClassroomSummary() {
  const { user, loading } = useAuth();
  const userId = user?.id;
  const [homework, setHomework] = useState<Homework[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!userId || !isSupabaseConfigured()) return;
    let active = true;
    setBusy(true);
    setError("");
    void Promise.all([
      db
        .from("classroom_assignments")
        .select("id,title,due_at,points")
        .order("created_at", { ascending: false })
        .limit(60),
      db.from("classroom_submissions").select("assignment_id").eq("student_id", userId),
    ])
      .then(([assignments, submissions]) => {
        if (!active) return;
        if (assignments.error || submissions.error)
          setError("Your classroom summary could not load. Open Classroom to try again.");
        else {
          const submitted = new Set(
            (submissions.data ?? []).map((row: { assignment_id: string }) => row.assignment_id),
          );
          setHomework(
            (assignments.data ?? []).filter((row) => !submitted.has(row.id)) as Homework[],
          );
        }
        setBusy(false);
      })
      .catch(() => {
        if (active) {
          setError("Your classroom summary could not load. Open Classroom to try again.");
          setBusy(false);
        }
      });
    return () => {
      active = false;
    };
  }, [userId]);
  return (
    <section className="lab-card p-6">
      <div className="flex items-center gap-3">
        <BookOpen size={18} className="text-tomato" />
        <h2 className="font-display text-2xl">Classroom</h2>
      </div>
      {loading || busy ? (
        <p className="mt-4 text-sm text-muted-foreground" role="status">
          Loading your assignments…
        </p>
      ) : !user ? (
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Join a class to keep homework, materials and teacher feedback together.
        </p>
      ) : error ? (
        <p className="mt-3 text-sm leading-7" role="status">
          {error}
        </p>
      ) : homework.length ? (
        <div className="mt-4 divide-y divide-line">
          {homework.slice(0, 3).map((item) => (
            <Link key={item.id} to="/classroom" className="block py-3">
              <strong className="block text-sm">{item.title}</strong>
              <span className="mt-1 block text-xs text-muted-foreground">
                {item.due_at ? "Due " + new Date(item.due_at).toLocaleDateString() : "No due date"}{" "}
                · {item.points} points
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          You’re caught up on the assignments available to you.
        </p>
      )}
      <Link
        to="/classroom"
        className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-tomato"
      >
        Open Classroom
        <ArrowRight size={14} />
      </Link>
    </section>
  );
}
function Dashboard() {
  const { user, loading } = useAuth();
  const studyHistory = useStudyHistory();
  const { role } = useAccountRole(user);
  const { view = "overview", ai = false, exam, focus } = Route.useSearch();
  const heading =
    view === "revision"
      ? "Turn mistakes into progress."
      : view === "progress"
        ? "Your work deserves a record."
        : view === "plan"
          ? "A plan you can follow."
          : "A little better, every day.";
  const intro =
    view === "revision"
      ? "Missed questions and correct guesses, brought together in one recall collection. Try again, save your rule, and schedule the next review."
      : view === "progress"
        ? "Read your learning history and keep a portable copy of the progress you’ve made."
        : view === "plan"
          ? "Build your week around your answers and the time you actually have. Your completed training and exams connect to the plan."
          : "Your next session, progress and learning history. Come back here to see what’s improving and decide what needs attention.";
  return (
    <PageShell kicker="Your dashboard" title={heading} intro={intro}>
      <div className="lab-student-layout">
        <StudentSidebar active={view} />
        <div className="min-w-0">
          {view === "revision" ? (
            <MistakeLab embedded showAi={ai} examStartedAt={exam} pacing={focus === "pacing"} />
          ) : view === "progress" ? (
            <>
              <LearningInsights />
              <ProgressBackup />
            </>
          ) : view === "plan" ? (
            <ReviewPlanPage embedded showAi={ai} />
          ) : (
            <>
              <StudyFocusShortcut />
              <StudyOverview />
              <SatScoreEstimate history={studyHistory} />
              {!loading && <SmartRedo key={user?.id ?? "guest"} userId={user?.id} />}
              <details className="group mt-7 rounded-2xl border border-line bg-card/40 p-5">
                <summary className="cursor-pointer list-none font-display text-xl marker:hidden">
                  More tools{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    · reminders, weekly summary, score boost, classroom, challenges
                  </span>
                </summary>
                {role === "student" && (
                  <div className="mt-5">
                    <StudyReminders />
                  </div>
                )}
                {!loading && <ScoreBoost key={`boost-${user?.id ?? "guest"}`} userId={user?.id} />}
                <WeeklyBrief />
                <InviteFriends className="mt-7" />
                <div className="mt-7 grid gap-5 md:grid-cols-2">
                  <ClassroomSummary />
                  <section className="lab-card p-6">
                    <div className="flex items-center gap-3">
                      <Users size={18} className="text-tomato" />
                      <h2 className="font-display text-2xl">Study together</h2>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      A little friendly competition when you want it. Matched challenges and
                      verified standings stay together here.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold">
                      <Link to="/challenges" className="text-tomato">
                        Challenges →
                      </Link>
                      <Link to="/ranks">Standings →</Link>
                      <Link to="/rewards">Rewards →</Link>
                    </div>
                  </section>
                </div>
              </details>
            </>
          )}
        </div>
      </div>
    </PageShell>
  );
}
