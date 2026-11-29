import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Download, FileText, Megaphone, Users } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { PageShell, LoginGate } from "./PageShell";
import { SchoolCommandCenter } from "./SchoolCommandCenter";
import { TutorNetwork } from "./TutorNetwork";
import { AssignmentDraftStudio } from "./AssignmentDraftStudio";
import { hubDb, checkHub, openHubFile } from "@/hooks/use-teacher-workspace";
import type { HubCourse, HubFile, HubAssignment, HubAnnouncement } from "@/lib/teacher-hub";
import { CourseQuestions } from "./CourseQuestions";
import { AssignedSkillDrill } from "./AssignedSkillDrill";
import { classDrillResponseLabel, readClassDrill } from "@/lib/class-skill-report";

type Submission = {
  id: string;
  assignment_id: string;
  body: string;
  score: number | null;
  feedback: string | null;
  graded_at: string | null;
};
export function StudentClassroom() {
  const { user, loading } = useAuth();
  const userId = user?.id;
  const [directory, setDirectory] = useState<
      Array<{ id: string; title: string; description: string; teacher_name: string }>
    >([]),
    [directorySearch, setDirectorySearch] = useState(""),
    [view, setView] = useState("learning");
  const { role, roleLoading, roleError } = useAccountRole(user);
  const [courses, setCourses] = useState<HubCourse[]>([]),
    [selected, setSelected] = useState(""),
    [code, setCode] = useState("");
  const [files, setFiles] = useState<HubFile[]>([]),
    [homework, setHomework] = useState<Array<HubAssignment & { material_id: string | null }>>([]),
    [news, setNews] = useState<HubAnnouncement[]>([]),
    [submissions, setSubmissions] = useState<Submission[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({}),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [tick, setTick] = useState(0),
    [dataLoading, setDataLoading] = useState(false);
  useEffect(() => {
    if (role !== "student") return;
    const timer = setInterval(() => setTick((old) => old + 1), 45000);
    return () => clearInterval(timer);
  }, [role]);
  useEffect(() => {
    if (!userId || role !== "student") return;
    let active = true;
    void (async () => {
      const result = await hubDb().rpc("browse_student_courses");
      checkHub(result.error);
      if (active) setDirectory(result.data ?? []);
    })().catch(() => {
      if (active)
        setNotice(
          "The course directory could not load. You can still join with your teacher's code.",
        );
    });
    return () => {
      active = false;
    };
  }, [userId, role, tick]);
  useEffect(() => {
    setCourses([]);
    setSelected("");
  }, [user?.id]);
  useEffect(() => {
    if (!userId || role !== "student") return;
    let active = true;
    setDataLoading(true);
    async function load() {
      const response = await hubDb()
        .from("classrooms")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });
      checkHub(response.error);
      if (active) {
        const rows = response.data as HubCourse[];
        setCourses(rows);
        setSelected((old) => (rows.some((row) => row.id === old) ? old : (rows[0]?.id ?? "")));
      }
    }
    void load()
      .catch(() => {
        if (active) setNotice("Your courses could not load. Please try refreshing.");
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });
    return () => {
      active = false;
    };
  }, [userId, role, tick]);
  useEffect(() => {
    setFiles([]);
    setHomework([]);
    setNews([]);
    setSubmissions([]);
    setDrafts({});
  }, [selected, userId]);
  useEffect(() => {
    if (!selected || !userId || role !== "student") return;
    const id = userId;
    let active = true;
    async function load() {
      const db = hubDb();
      const results = await Promise.all([
        db
          .from("classroom_materials")
          .select("*")
          .eq("class_id", selected)
          .order("created_at", { ascending: false }),
        db
          .from("classroom_assignments")
          .select("*")
          .eq("class_id", selected)
          .order("due_at", { ascending: true, nullsFirst: false }),
        db
          .from("classroom_announcements")
          .select("*")
          .eq("class_id", selected)
          .order("created_at", { ascending: false }),
        db
          .from("classroom_submissions")
          .select("*,classroom_assignments!inner(class_id)")
          .eq("classroom_assignments.class_id", selected)
          .eq("student_id", id),
      ]);
      for (const result of results) checkHub(result.error);
      if (!active) return;
      setFiles(results[0]!.data as HubFile[]);
      setHomework(results[1]!.data as Array<HubAssignment & { material_id: string | null }>);
      setNews(results[2]!.data as HubAnnouncement[]);
      setSubmissions(results[3]!.data as Submission[]);
    }
    void load().catch(() => {
      if (active) setNotice("Some course information could not load. Please try refreshing.");
    });
    return () => {
      active = false;
    };
  }, [selected, userId, role, tick]);
  async function join(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const result = await hubDb().rpc("join_classroom", { _join_code: code.trim().toUpperCase() });
      checkHub(result.error);
      setCode("");
      if (typeof result.data === "string") setSelected(result.data);
      setView("learning");
      setTick((old) => old + 1);
      setNotice("You're in! Your teacher's course is ready below.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not join this course.");
    } finally {
      setBusy(false);
    }
  }
  async function submit(assignmentId: string, drillBody?: string) {
    if (!user) return false;
    const existing = submissions.find((item) => item.assignment_id === assignmentId),
      body = drillBody ?? drafts[assignmentId]?.trim();
    if (!body) {
      setNotice("Write your response before submitting.");
      return false;
    }
    setBusy(true);
    setNotice("");
    try {
      const result = existing
        ? await hubDb()
            .from("classroom_submissions")
            .update({ body, submitted_at: new Date().toISOString() })
            .eq("id", existing.id)
        : await hubDb()
            .from("classroom_submissions")
            .insert({ assignment_id: assignmentId, student_id: user.id, body });
      checkHub(result.error);
      setTick((old) => old + 1);
      setNotice("Homework submitted. Your teacher can now review it.");
      return true;
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not submit homework.");
      return false;
    } finally {
      setBusy(false);
    }
  }
  if (loading || roleLoading)
    return (
      <PageShell kicker="My Classroom" title="Opening your classroom…">
        <p>Checking your account.</p>
      </PageShell>
    );
  if (!user)
    return (
      <PageShell
        kicker="Learn together"
        title="The Student Hub."
        intro="Join your teacher's course to find your homework, materials, and feedback in one place."
      >
        <LoginGate what="browse courses and join your teacher" returnTo="/student" />
        <details className="mt-7">
          <summary className="cursor-pointer text-sm font-semibold">
            Explore our school and teaching tools
          </summary>
          <SchoolCommandCenter />
          <TutorNetwork />
          <AssignmentDraftStudio />
        </details>
      </PageShell>
    );
  if (roleError)
    return (
      <PageShell kicker="My Classroom" title="Check your classroom connection.">
        <p role="alert">{roleError}</p>
      </PageShell>
    );
  if (role === "teacher")
    return (
      <PageShell kicker="Teacher account" title="Your teaching space is ready.">
        <Link className="lab-button" to="/teacher">
          Open Teachers Hub ↗
        </Link>
      </PageShell>
    );
  const course = courses.find((item) => item.id === selected);
  const openFile = (file: HubFile) =>
    void openHubFile("classroom-materials", file.file_path).catch(() =>
      setNotice("Could not open the file. Please try again."),
    );
  return (
    <PageShell
      kicker="Your learning, together"
      title="Your Student Hub."
      intro="Find a course that fits you. Ask questions, work through homework, and stay close to your teacher's next useful update."
    >
      <nav className="mb-6 flex gap-3" aria-label="Student Hub views">
        <button
          className={view === "learning" ? "lab-button" : "lab-button-secondary"}
          aria-pressed={view === "learning"}
          onClick={() => setView("learning")}
        >
          My learning · {courses.length}
        </button>
        <button
          className={view === "browse" ? "lab-button" : "lab-button-secondary"}
          aria-pressed={view === "browse"}
          onClick={() => setView("browse")}
        >
          Browse courses
        </button>
        <button className="ml-auto text-xs underline" onClick={() => setTick((old) => old + 1)}>
          Refresh
        </button>
      </nav>
      <form
        id="join-course"
        onSubmit={join}
        className="teacher-panel mb-6 flex flex-wrap items-end gap-4 scroll-mt-24"
      >
        <div className="mr-auto">
          <span className="lab-eyebrow text-moss">A seat in your next class</span>
          <h2 className="mt-2 font-display text-2xl">Join your teacher's course.</h2>
        </div>
        <label className="text-xs font-semibold">
          Course code
          <input
            required
            minLength={6}
            maxLength={24}
            className="lab-input mt-2 font-mono uppercase"
            placeholder="COURSE CODE"
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
        </label>
        <button disabled={busy} className="lab-button disabled:opacity-40">
          Join course
          <Users size={15} />
        </button>
      </form>
      {notice && (
        <p role="status" className="mb-5 rounded-xl bg-butter/20 p-4 text-sm">
          {notice}
        </p>
      )}
      {dataLoading && <p className="mb-4 text-sm">Loading courses…</p>}
      {view === "browse" ? (
        <section className="teacher-panel">
          <span className="lab-eyebrow text-moss">Find your next teacher</span>
          <h2 className="mt-3 font-display text-3xl">Courses open for discovery.</h2>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            Teachers choose which courses appear here. Ask the teacher for a course code to enroll;
            private course materials are available after you join.
          </p>
          <input
            aria-label="Search available courses"
            className="lab-input mt-5"
            placeholder="Search by course or teacher…"
            value={directorySearch}
            onChange={(event) => setDirectorySearch(event.target.value)}
          />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {directory
              .filter((item) =>
                `${item.title} ${item.description} ${item.teacher_name}`
                  .toLowerCase()
                  .includes(directorySearch.toLowerCase()),
              )
              .map((item) => (
                <article key={item.id} className="rounded-xl border border-line p-5">
                  <span className="text-[10px] uppercase tracking-wide text-moss">
                    {item.teacher_name} · Enrollment open
                  </span>
                  <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-muted-foreground">
                    {item.description ||
                      "A teacher-led SAT course with resources, homework, and course discussions."}
                  </p>
                  <button
                    className="lab-button mt-5"
                    onClick={() => {
                      if (courses.some((course) => course.id === item.id)) {
                        setSelected(item.id);
                        setView("learning");
                      } else {
                        setNotice(
                          `Ask ${item.teacher_name} for the code for ${item.title}, then enter it above.`,
                        );
                        document
                          .getElementById("join-course")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {courses.some((course) => course.id === item.id)
                      ? "Open my course"
                      : "Join with course code"}
                  </button>
                </article>
              ))}
          </div>
          {!directory.filter((item) =>
            `${item.title} ${item.description} ${item.teacher_name}`
              .toLowerCase()
              .includes(directorySearch.toLowerCase()),
          ).length && (
            <p className="mt-6 text-sm text-muted-foreground">
              No listed courses match yet. Your teacher can publish and list a course, or share a
              private join code with you.
            </p>
          )}
        </section>
      ) : (
        <div className="teacher-education-grid">
          <aside className="teacher-course-sidebar">
            <span className="lab-eyebrow text-muted-foreground">My courses</span>
            <div className="mt-4 space-y-2">
              {courses.map((item) => (
                <button
                  key={item.id}
                  className={`teacher-course-link ${selected === item.id ? "is-active" : ""}`}
                  aria-pressed={selected === item.id}
                  onClick={() => setSelected(item.id)}
                >
                  <BookOpen size={17} />
                  <span>
                    <strong>{item.title}</strong>
                    <small>Your teacher's course</small>
                  </span>
                </button>
              ))}
            </div>
          </aside>
          <div className="min-w-0 space-y-6">
            {!course ? (
              <div className="teacher-panel py-14 text-center">
                <BookOpen className="mx-auto text-moss" size={30} />
                <h2 className="mt-4 font-display text-2xl">Your next chapter starts here.</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Ask your teacher for the code once their course is published.
                </p>
              </div>
            ) : (
              <>
                <section className="teacher-panel">
                  <span className="lab-eyebrow text-moss">Your course</span>
                  <h2 className="mt-3 font-display text-3xl">{course.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {course.description}
                  </p>
                </section>
                {news.length > 0 && (
                  <section className="teacher-panel">
                    <h2 className="flex items-center gap-2 font-display text-2xl">
                      <Megaphone size={20} />
                      From your teacher
                    </h2>
                    {news.map((item) => (
                      <article key={item.id} className="mt-4 rounded-xl bg-butter/15 p-4">
                        <h3 className="text-sm font-semibold">{item.title}</h3>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-7">{item.body}</p>
                      </article>
                    ))}
                  </section>
                )}
                <section className="teacher-panel">
                  <h2 className="font-display text-2xl">Homework & exams</h2>
                  <div className="mt-5 space-y-4">
                    {homework.map((assignment) => {
                      const submission = submissions.find(
                          (item) => item.assignment_id === assignment.id,
                        ),
                        file = files.find((item) => item.id === assignment.material_id);
                      const drill = readClassDrill(assignment.instructions);
                      return (
                        <article key={assignment.id} className="rounded-xl border border-line p-5">
                          <div className="flex flex-wrap justify-between gap-3">
                            <h3 className="font-display text-xl">{assignment.title}</h3>
                            <span className="text-xs text-moss">
                              {submission?.graded_at
                                ? `${submission.score}/${assignment.points} points`
                                : submission
                                  ? "Submitted"
                                  : "To do"}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            {assignment.due_at
                              ? `Due ${new Date(assignment.due_at).toLocaleString()}`
                              : "No deadline"}{" "}
                            · {assignment.points} points
                          </p>
                          <p className="mt-4 whitespace-pre-wrap text-sm leading-7">
                            {drill.length
                              ? "Complete the questions in this follow-up drill, then submit your answers."
                              : assignment.instructions}
                          </p>
                          {file && (
                            <button
                              className="mt-3 flex items-center gap-2 text-xs font-semibold text-moss"
                              onClick={() => openFile(file)}
                            >
                              <Download size={14} />
                              {file.title}
                            </button>
                          )}
                          {submission?.graded_at ? (
                            <div className="mt-5 rounded-xl bg-moss/10 p-4 text-sm">
                              <strong>Your teacher's feedback</strong>
                              <p className="mt-2 whitespace-pre-wrap">
                                {submission.feedback || "Your teacher has graded this homework."}
                              </p>
                              <details className="mt-3">
                                <summary>Your response</summary>
                                <p className="mt-2 whitespace-pre-wrap">
                                  {drill.length
                                    ? classDrillResponseLabel(drill, submission.body)
                                    : submission.body}
                                </p>
                              </details>
                            </div>
                          ) : drill.length ? (
                            <AssignedSkillDrill
                              questions={drill}
                              body={submission?.body}
                              onSubmit={(body) => submit(assignment.id, body)}
                            />
                          ) : (
                            <form
                              onSubmit={(event) => {
                                event.preventDefault();
                                void submit(assignment.id);
                              }}
                              className="mt-5 grid gap-3"
                            >
                              <label className="text-xs font-semibold">
                                Your response
                                <textarea
                                  required
                                  maxLength={15000}
                                  className="lab-input mt-2 min-h-28"
                                  value={drafts[assignment.id] ?? submission?.body ?? ""}
                                  onChange={(event) =>
                                    setDrafts((old) => ({
                                      ...old,
                                      [assignment.id]: event.target.value,
                                    }))
                                  }
                                />
                              </label>
                              <button
                                disabled={busy}
                                className="lab-button justify-center disabled:opacity-40"
                              >
                                {submission ? "Update response" : "Submit homework"}
                                <FileText size={15} />
                              </button>
                            </form>
                          )}
                        </article>
                      );
                    })}
                    {!homework.length && (
                      <p className="text-sm text-muted-foreground">
                        Your teacher hasn't assigned homework yet.
                      </p>
                    )}
                  </div>
                </section>
                <section className="teacher-panel">
                  <h2 className="font-display text-2xl">Course materials</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {files.map((file) => (
                      <button
                        key={file.id}
                        onClick={() => openFile(file)}
                        className="flex items-center gap-3 rounded-xl border border-line p-4 text-left"
                      >
                        <FileText size={19} className="shrink-0 text-tomato" />
                        <span className="min-w-0">
                          <strong className="block truncate text-sm">{file.title}</strong>
                          <small className="mt-1 block text-xs text-muted-foreground">
                            {file.folder}
                          </small>
                        </span>
                        <Download size={14} className="ml-auto shrink-0" />
                      </button>
                    ))}
                  </div>
                  {!files.length && (
                    <p className="mt-4 text-sm text-muted-foreground">
                      Course resources will appear here when your teacher adds them.
                    </p>
                  )}
                </section>
                <CourseQuestions key={course.id} classId={course.id} user={user} />
              </>
            )}
          </div>
        </div>
      )}
    </PageShell>
  );
}
