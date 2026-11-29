import { StudyFocusShortcut } from "@/components/WelcomeTour";
import { WeeklyBenchmarkLink } from "@/components/ExamDiscovery";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { User } from "@supabase/supabase-js";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutGrid,
  Megaphone,
  MessageCircle,
  Plus,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import {
  useTeacherWorkspace,
  hubDb,
  checkHub,
  openHubFile,
  uploadHubFile,
} from "@/hooks/use-teacher-workspace";
import { PageShell, LoginGate } from "@/components/PageShell";
import { TeacherSocial } from "./TeacherSocial";
import { LiveClassGame } from "./LiveClassGame";
import { ClassSkillReport, type AssignSkillDrill } from "./ClassSkillReport";
import {
  classDrillInstructions,
  classDrillQuestions,
  classDrillResponseLabel,
  classDrillResults,
  readClassDrill,
  summarizeClassSkills,
} from "@/lib/class-skill-report";
import { getPracticeQuestion } from "@/lib/practice-bank";
import { CourseQuestions } from "./CourseQuestions";
import { TeacherAssistant, TeacherDraftReview } from "./TeacherAssistant";
import { MATERIAL_ACCEPT, type HubDraft, type HubFile } from "@/lib/teacher-hub";

export function TeachersHub() {
  const { user, loading } = useAuth();
  const { role, roleLoading, roleError } = useAccountRole(user);
  if (loading || roleLoading)
    return (
      <PageShell kicker="Teachers Hub" title="Opening your workspace…">
        <p>Checking your account access.</p>
      </PageShell>
    );
  if (!user)
    return (
      <PageShell
        kicker="A little more room to teach"
        title="The Teachers Hub."
        intro="Your courses, your community, and an assistant for the work between lessons."
      >
        <LoginGate what="open your teacher workspace" returnTo="/teacher" />
      </PageShell>
    );
  if (role !== "teacher")
    return (
      <PageShell kicker="Teachers Hub" title="A space for teacher accounts.">
        <div className="teacher-panel">
          <p role={roleError ? "alert" : undefined}>
            {roleError ||
              "Your student account can join courses, read materials, and submit homework in My Classroom."}
          </p>
          <Link className="lab-button mt-5" to="/classroom">
            Go to My Classroom
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </PageShell>
    );
  return <TeacherWorkspace key={user.id} user={user} />;
}

export function TeacherWorkspace({ user }: { user: User }) {
  const workspace = useTeacherWorkspace(user.id);
  const {
    courses,
    selected,
    setSelected,
    course,
    files,
    assignments,
    announcements,
    drafts,
    roster,
    submissions,
    names,
    busy,
    loading,
    notice,
    setNotice,
    run,
    reload,
  } = workspace;
  const [tab, setTab] = useState<"educational" | "social">("educational");
  const [creating, setCreating] = useState(false),
    [courseTitle, setCourseTitle] = useState(""),
    [courseDescription, setCourseDescription] = useState("");
  const [homeworkTitle, setHomeworkTitle] = useState(""),
    [homeworkBody, setHomeworkBody] = useState(""),
    [due, setDue] = useState(""),
    [points, setPoints] = useState(100),
    [attachment, setAttachment] = useState("");
  const [announcementTitle, setAnnouncementTitle] = useState(""),
    [announcementBody, setAnnouncementBody] = useState("");
  const [fileFolder, setFileFolder] = useState("General"),
    [fileSearch, setFileSearch] = useState(""),
    [folderFilter, setFolderFilter] = useState("All folders"),
    [sort, setSort] = useState("newest");
  const [review, setReview] = useState<HubDraft | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const displayName = String(user.user_metadata["full_name"] || "Teacher").split(" ")[0];
  useEffect(() => {
    setReview(null);
    setAttachment("");
    setFolderFilter("All folders");
    setFileSearch("");
    setHomeworkTitle("");
    setHomeworkBody("");
    setDue("");
  }, [selected]);
  useEffect(() => {
    if (creating) titleRef.current?.focus();
  }, [creating]);
  async function createCourse(event: React.FormEvent) {
    event.preventDefault();
    await run(async () => {
      const code = Array.from(
        crypto.getRandomValues(new Uint8Array(8)),
        (byte) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[byte % 32],
      ).join("");
      const result = await hubDb()
        .from("classrooms")
        .insert({
          teacher_id: user.id,
          title: courseTitle.trim(),
          description: courseDescription.trim(),
          join_code: code,
          status: "draft",
          enrollment_open: false,
        })
        .select()
        .single();
      checkHub(result.error);
      setSelected(result.data.id);
      setCourseTitle("");
      setCourseDescription("");
      setCreating(false);
    }, "Course created. Add your materials, then publish it to welcome students.");
  }
  async function upload(file: File): Promise<boolean> {
    if (!course) return false;
    return run(async () => {
      const path = await uploadHubFile("classroom-materials", course.id, file);
      const result = await hubDb()
        .from("classroom_materials")
        .insert({
          class_id: course.id,
          teacher_id: user.id,
          title: file.name.slice(0, 150),
          file_path: path,
          folder: fileFolder.trim() || "General",
        });
      if (result.error) {
        await hubDb().storage.from("classroom-materials").remove([path]);
        checkHub(result.error);
      }
    }, "File added to your private course library.");
  }
  async function changeCourse() {
    if (!course) return;
    await run(
      async () => {
        const result = await hubDb()
          .from("classrooms")
          .update(
            course.status === "draft"
              ? { status: "published", enrollment_open: true }
              : { enrollment_open: !course.enrollment_open },
          )
          .eq("id", course.id);
        checkHub(result.error);
      },
      course.status === "draft"
        ? "Course published. Students can now join with your course code."
        : course.enrollment_open
          ? "Enrollment closed. Your current students keep access."
          : "Enrollment is open again.",
    );
  }
  async function publishHomework(event: React.FormEvent) {
    event.preventDefault();
    if (!course) return;
    await run(
      async () => {
        const result = await hubDb()
          .from("classroom_assignments")
          .insert({
            class_id: course.id,
            teacher_id: user.id,
            title: homeworkTitle.trim(),
            instructions: homeworkBody.trim(),
            due_at: due ? new Date(due).toISOString() : null,
            points,
            material_id: attachment || null,
          });
        checkHub(result.error);
        setHomeworkTitle("");
        setHomeworkBody("");
        setDue("");
        setAttachment("");
      },
      course.status === "published"
        ? "Homework published to enrolled students."
        : "Homework saved. Students will see it when you publish the course.",
    );
  }
  const assignSkillDrill: AssignSkillDrill = async (skill, source, omittedIds) => {
    if (!course) return false;
    const exclude = omittedIds.flatMap((id) => {
      const question = getPracticeQuestion(id);
      return question ? [question] : [];
    });
    const questions = classDrillQuestions(skill, course.id + source + skill.skill, exclude);
    if (!questions.length) {
      setNotice("There are no fresh practice questions for this skill.");
      return false;
    }
    const title = "Skill drill · " + skill.skill;
    const instructions = classDrillInstructions(questions);
    if (assignments.some((assignment) => assignment.instructions === instructions)) {
      setNotice("This drill is already assigned to the selected course.");
      return false;
    }
    return run(
      async () => {
        const result = await hubDb().from("classroom_assignments").insert({
          class_id: course.id,
          teacher_id: user.id,
          title,
          instructions,
          points: questions.length,
        });
        checkHub(result.error);
      },
      course.status === "published"
        ? "Follow-up drill assigned to " + course.title + "."
        : "Follow-up drill saved to this draft course.",
    );
  };
  const visibleFiles = files
    .filter(
      (file) =>
        file.title.toLowerCase().includes(fileSearch.toLowerCase()) &&
        (folderFilter === "All folders" || file.folder === folderFilter),
    )
    .sort((a, b) =>
      sort === "name" ? a.title.localeCompare(b.title) : b.created_at.localeCompare(a.created_at),
    );
  return (
    <PageShell
      kicker="The teacher workspace"
      title={`Room to teach, ${displayName}.`}
      intro="A home for your courses. A community for your ideas. A little help with everything in between."
    >
      <StudyFocusShortcut />
      <WeeklyBenchmarkLink />
      <section className="teacher-welcome">
        <div className="relative z-10">
          <span className="font-mono text-[10px] uppercase tracking-[.2em] text-paper/60">
            Less admin. More breakthroughs.
          </span>
          <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight md:text-4xl">
            Good teaching deserves
            <br />
            <em className="text-butter">a better workspace.</em>
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => {
                setTab("educational");
                setCreating(true);
              }}
              className="flex items-center gap-2 rounded-full bg-butter px-5 py-3 text-sm font-semibold text-ink"
            >
              <Plus size={16} /> Create a course
            </button>
            <Link
              to="/practice"
              search={{ view: "bank" }}
              className="flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm text-paper"
            >
              Explore question bank
              <ArrowUpRight size={15} />
            </Link>
            <Link
              to="/ai-chat"
              className="flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm text-paper"
            >
              <Sparkles size={15} /> AI Chatbot
            </Link>
          </div>
        </div>
        <div className="teacher-welcome-art" aria-hidden="true">
          <div className="teacher-art-card">
            <BookOpen size={28} />
            <span>Teach the method.</span>
            <small>Make the next question easier.</small>
            <div className="mt-4 flex gap-2">
              <span className="h-2 w-16 rounded-full bg-butter" />
              <span className="h-2 w-10 rounded-full bg-paper/20" />
            </div>
          </div>
          <span className="teacher-art-star">✳</span>
        </div>
      </section>
      <details className="teacher-panel my-5">
        <summary className="cursor-pointer font-semibold">Host a live classroom game</summary>
        <div className="pt-4">
          <LiveClassGame
            host
            onAssign={course ? assignSkillDrill : undefined}
            courseTitle={course?.title}
            assigning={busy}
          />
        </div>
      </details>
      <div className="teacher-tabs" role="tablist" aria-label="Teachers Hub sections">
        <button
          id="educational-tab"
          role="tab"
          aria-selected={tab === "educational"}
          aria-controls="teacher-education"
          tabIndex={tab === "educational" ? 0 : -1}
          onKeyDown={(event) => {
            if (["ArrowRight", "ArrowLeft"].includes(event.key)) {
              setTab("social");
              document.getElementById("social-tab")?.focus();
            }
          }}
          onClick={() => setTab("educational")}
        >
          <GraduationCap size={18} />
          Educational<span>Courses & teaching</span>
        </button>
        <button
          id="social-tab"
          role="tab"
          aria-selected={tab === "social"}
          aria-controls="teacher-social"
          tabIndex={tab === "social" ? 0 : -1}
          onKeyDown={(event) => {
            if (["ArrowRight", "ArrowLeft"].includes(event.key)) {
              setTab("educational");
              document.getElementById("educational-tab")?.focus();
            }
          }}
          onClick={() => setTab("social")}
        >
          <MessageCircle size={18} />
          Social<span>The teachers' lounge</span>
        </button>
      </div>
      {tab === "social" ? (
        <div id="teacher-social" role="tabpanel" aria-labelledby="social-tab">
          <TeacherSocial user={user} />
        </div>
      ) : (
        <div
          id="teacher-education"
          role="tabpanel"
          aria-labelledby="educational-tab"
          className="teacher-education-grid"
        >
          <aside className="teacher-course-sidebar">
            <div className="flex items-center justify-between">
              <span className="lab-eyebrow text-muted-foreground">
                My courses · {courses.length}
              </span>
              <button
                aria-label="Add course"
                onClick={() => setCreating(true)}
                className="grid size-8 place-items-center rounded-full border border-line"
              >
                <Plus size={15} />
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {courses.map((item) => (
                <button
                  key={item.id}
                  aria-pressed={selected === item.id}
                  onClick={() => setSelected(item.id)}
                  className={`teacher-course-link ${selected === item.id ? "is-active" : ""}`}
                >
                  <BookOpen size={17} />
                  <span>
                    <strong>{item.title}</strong>
                    <small>
                      {item.status === "draft"
                        ? "Draft course"
                        : item.enrollment_open
                          ? "Enrollment open"
                          : "Enrollment closed"}
                    </small>
                  </span>
                </button>
              ))}
            </div>
            <nav aria-label="Course sections" className="mt-7 grid gap-1 border-t border-line pt-5">
              {[
                ["library", "Resource library", FolderOpen],
                ["homework", "Homework & exams", FileText],
                ["announcements", "Announcements", Megaphone],
                ["roster", "Students & feedback", Users],
                ["questions", "Course questions", MessageCircle],
                ["drafts", "AI draft studio", Sparkles],
              ].map(([anchor, label, Icon]) => {
                const SectionIcon = Icon as typeof FolderOpen;
                return (
                  <a
                    key={anchor as string}
                    href={`#teacher-${anchor}`}
                    className="flex items-center gap-3 rounded-lg px-2 py-3 text-xs text-muted-foreground hover:bg-butter/20"
                  >
                    <SectionIcon size={15} />
                    {label as string}
                  </a>
                );
              })}
            </nav>
            <p className="mt-6 text-xs leading-6 text-moss">
              One clear lesson.
              <br />A classroom full of possibility.
            </p>
          </aside>
          <div className="min-w-0 space-y-6">
            {notice && (
              <p role="status" className="rounded-xl border border-butter bg-butter/15 p-4 text-sm">
                {notice}
              </p>
            )}
            {creating && (
              <form onSubmit={createCourse} className="teacher-panel grid gap-4">
                <div className="flex justify-between">
                  <h2 className="font-display text-2xl">Make room for your next class.</h2>
                  <button
                    type="button"
                    className="text-xs underline"
                    onClick={() => setCreating(false)}
                  >
                    Cancel
                  </button>
                </div>
                <label className="text-xs font-semibold">
                  Course name
                  <input
                    ref={titleRef}
                    required
                    minLength={3}
                    maxLength={100}
                    className="lab-input mt-2"
                    value={courseTitle}
                    onChange={(event) => setCourseTitle(event.target.value)}
                    placeholder="SAT Reading & Writing · Spring cohort"
                  />
                </label>
                <label className="text-xs font-semibold">
                  About this course
                  <textarea
                    maxLength={2000}
                    className="lab-input mt-2"
                    value={courseDescription}
                    onChange={(event) => setCourseDescription(event.target.value)}
                    placeholder="What will your students learn?"
                  />
                </label>
                <button disabled={busy} className="lab-button justify-center disabled:opacity-40">
                  Create draft course
                  <Plus size={15} />
                </button>
              </form>
            )}
            {loading ? (
              <p>Loading your courses…</p>
            ) : !course ? (
              <div className="teacher-panel py-16 text-center">
                <GraduationCap size={36} className="mx-auto text-moss" />
                <h2 className="mt-5 font-display text-3xl">Your first course starts here.</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
                  Create a course, fill its library, and invite students when you're ready. Every
                  course starts as a private draft.
                </p>
                <button className="lab-button mt-6" onClick={() => setCreating(true)}>
                  Create my first course
                  <Plus size={16} />
                </button>
              </div>
            ) : (
              <>
                <section className="teacher-panel">
                  <div className="flex flex-wrap justify-between gap-5">
                    <div>
                      <span
                        className={`teacher-status ${course.status === "published" ? "is-live" : ""}`}
                      >
                        {course.status === "draft" ? "DRAFT · PRIVATE TO YOU" : "PUBLISHED COURSE"}
                      </span>
                      <h2 className="mt-4 font-display text-3xl">{course.title}</h2>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {course.description || "A new space for meaningful progress."}
                      </p>
                    </div>
                    <button
                      disabled={busy}
                      className="lab-button self-start disabled:opacity-40"
                      onClick={() => void changeCourse()}
                    >
                      {course.status === "draft"
                        ? "Publish & open enrollment"
                        : course.enrollment_open
                          ? "Close enrollment"
                          : "Open enrollment"}
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                  <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
                    {[
                      ["Students", roster.length],
                      ["Homework", assignments.length],
                      ["Course files", files.length],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <span className="text-xs text-muted-foreground">{label}</span>
                        <strong className="mt-1 block font-display text-3xl">{value}</strong>
                      </div>
                    ))}
                  </div>
                  <label className="mt-5 flex items-start gap-3 rounded-xl border border-line p-4 text-xs leading-6">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={Boolean(course.listed)}
                      disabled={busy}
                      onChange={() =>
                        void run(
                          async () => {
                            checkHub(
                              (
                                await hubDb()
                                  .from("classrooms")
                                  .update({ listed: !course.listed })
                                  .eq("id", course.id)
                              ).error,
                            );
                          },
                          course.listed
                            ? "Course removed from the directory. Enrolled students keep access."
                            : "Course will appear in the Student Hub when published with enrollment open.",
                        )
                      }
                    />
                    <span>
                      <strong className="block">List in the Student Hub course directory</strong>
                      Students can discover its title, description, and your teaching name. They
                      still need your course code to join.
                    </span>
                  </label>
                  {course.status === "published" && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-moss/8 p-4">
                      <div>
                        <p className="text-xs font-semibold text-moss">
                          {course.enrollment_open
                            ? "Share this course code with your students"
                            : "Enrollment is closed · current students keep access"}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          Students enter it in My Classroom.
                        </p>
                      </div>
                      <button
                        className="flex items-center gap-3 rounded-lg border border-moss/20 bg-paper px-4 py-2 font-mono font-semibold"
                        aria-label="Copy course code"
                        onClick={() =>
                          void navigator.clipboard.writeText(course.join_code).then(
                            () => setNotice("Course code copied."),
                            () => setNotice(`Course code: ${course.join_code}`),
                          )
                        }
                      >
                        {course.join_code}
                        <Copy size={14} />
                      </button>
                    </div>
                  )}
                </section>
                <section id="teacher-library" className="teacher-panel scroll-mt-24">
                  <div className="teacher-section-heading">
                    <div>
                      <span className="lab-eyebrow text-moss">01 / Collect</span>
                      <h2>Everything in its place.</h2>
                    </div>
                    <FolderOpen size={24} className="text-moss" />
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <label className="text-xs font-semibold">
                      Upload into folder
                      <input
                        className="lab-input mt-2"
                        maxLength={80}
                        value={fileFolder}
                        onChange={(event) => setFileFolder(event.target.value)}
                      />
                    </label>
                    <label
                      className={`teacher-upload ${busy ? "pointer-events-none opacity-40" : ""}`}
                    >
                      <Upload size={20} />
                      <span>
                        Attach a course file<small>PDF, Word, image or text · up to 15 MB</small>
                      </span>
                      <input
                        className="sr-only"
                        aria-label="Upload course file"
                        type="file"
                        accept={MATERIAL_ACCEPT}
                        disabled={busy}
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) void upload(file);
                          event.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
                    <input
                      aria-label="Search course files"
                      className="lab-input"
                      placeholder="Find a resource…"
                      value={fileSearch}
                      onChange={(event) => setFileSearch(event.target.value)}
                    />
                    <select
                      aria-label="File folder"
                      className="lab-input"
                      value={folderFilter}
                      onChange={(event) => setFolderFilter(event.target.value)}
                    >
                      {["All folders", ...new Set(files.map((file) => file.folder))].map(
                        (folder) => (
                          <option key={folder}>{folder}</option>
                        ),
                      )}
                    </select>
                    <select
                      aria-label="Sort course files"
                      className="lab-input"
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                    >
                      <option value="newest">Newest first</option>
                      <option value="name">Name A–Z</option>
                    </select>
                  </div>
                  <div className="mt-4 space-y-2">
                    {visibleFiles.map((file) => (
                      <FileRow
                        key={file.id}
                        file={file}
                        busy={busy}
                        onOpen={() =>
                          void openHubFile("classroom-materials", file.file_path).catch(() =>
                            setNotice("Could not open this file."),
                          )
                        }
                        onSave={async (title, folder) => {
                          await run(async () => {
                            checkHub(
                              (
                                await hubDb()
                                  .from("classroom_materials")
                                  .update({ title, folder })
                                  .eq("id", file.id)
                                  .eq("class_id", course.id)
                              ).error,
                            );
                          }, "File updated.");
                        }}
                      />
                    ))}
                    {!visibleFiles.length && (
                      <p className="py-5 text-center text-sm text-muted-foreground">
                        {files.length
                          ? "No files match your filters."
                          : "Your library is waiting for its first resource."}
                      </p>
                    )}
                  </div>
                </section>
                <section id="teacher-homework" className="teacher-panel scroll-mt-24">
                  <div className="teacher-section-heading">
                    <div>
                      <span className="lab-eyebrow text-tomato">02 / Put it into practice</span>
                      <h2>Work with a clear purpose.</h2>
                    </div>
                    <FileText size={24} className="text-tomato" />
                  </div>
                  <form onSubmit={publishHomework} className="mt-5 grid gap-4">
                    <label className="text-xs font-semibold">
                      Homework title
                      <input
                        required
                        minLength={3}
                        maxLength={150}
                        className="lab-input mt-2"
                        value={homeworkTitle}
                        onChange={(event) => setHomeworkTitle(event.target.value)}
                        placeholder="Sentence boundaries · practice & explain"
                      />
                    </label>
                    <label className="text-xs font-semibold">
                      Instructions
                      <textarea
                        required
                        maxLength={15000}
                        className="lab-input mt-2 min-h-28"
                        value={homeworkBody}
                        onChange={(event) => setHomeworkBody(event.target.value)}
                        placeholder="What should students complete, and how should they show their reasoning?"
                      />
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="text-xs font-semibold">
                        Due date
                        <input
                          className="lab-input mt-2"
                          type="datetime-local"
                          value={due}
                          onChange={(event) => setDue(event.target.value)}
                        />
                      </label>
                      <label className="text-xs font-semibold">
                        Points
                        <input
                          required
                          min={1}
                          max={1000}
                          className="lab-input mt-2"
                          type="number"
                          value={points}
                          onChange={(event) => setPoints(Number(event.target.value))}
                        />
                      </label>
                    </div>
                    <label className="text-xs font-semibold">
                      Attach a course resource
                      <select
                        className="lab-input mt-2"
                        value={attachment}
                        onChange={(event) => setAttachment(event.target.value)}
                      >
                        <option value="">No attachment</option>
                        {files.map((file) => (
                          <option key={file.id} value={file.id}>
                            {file.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      disabled={busy}
                      className="lab-button justify-center disabled:opacity-40"
                    >
                      {course.status === "draft" ? "Save homework to course" : "Assign to students"}
                      <ArrowUpRight size={15} />
                    </button>
                  </form>
                  <div className="mt-7 space-y-3 border-t border-line pt-5">
                    {assignments.map((assignment) => {
                      const questions = readClassDrill(assignment.instructions);
                      const responses = submissions.flatMap((submission) => {
                        if (submission.assignment_id !== assignment.id || !questions.length)
                          return [];
                        const response = classDrillResults(questions, submission.body);
                        return response ? [response] : [];
                      });
                      return (
                        <details key={assignment.id} className="rounded-xl border border-line p-4">
                          <summary className="cursor-pointer text-sm font-semibold">
                            {assignment.title}
                            <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                              {assignment.due_at
                                ? `Due ${new Date(assignment.due_at).toLocaleString()}`
                                : "No deadline"}{" "}
                              · {assignment.points} points ·{" "}
                              {
                                submissions.filter(
                                  (submission) => submission.assignment_id === assignment.id,
                                ).length
                              }{" "}
                              submissions
                            </span>
                          </summary>
                          {questions.length ? (
                            <ClassSkillReport
                              skills={summarizeClassSkills(
                                questions,
                                responses,
                                (question) => question.id,
                              )}
                              busy={busy}
                              courseTitle={course.title}
                              onAssign={(skill) => {
                                void assignSkillDrill(
                                  skill,
                                  assignment.id,
                                  questions.map((question) => question.id),
                                );
                              }}
                            />
                          ) : (
                            <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                              {assignment.instructions}
                            </p>
                          )}
                        </details>
                      );
                    })}
                    {!assignments.length && (
                      <p className="text-xs text-muted-foreground">
                        Your published homework and AI exams will appear here.
                      </p>
                    )}
                  </div>
                </section>
                <section id="teacher-announcements" className="teacher-panel scroll-mt-24">
                  <div className="teacher-section-heading">
                    <div>
                      <span className="lab-eyebrow text-moss">03 / Keep everyone connected</span>
                      <h2>A note to your students.</h2>
                    </div>
                    <Megaphone size={24} className="text-moss" />
                  </div>
                  <form
                    className="mt-5 grid gap-3"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void run(
                        async () => {
                          checkHub(
                            (
                              await hubDb().from("classroom_announcements").insert({
                                class_id: course.id,
                                teacher_id: user.id,
                                title: announcementTitle.trim(),
                                body: announcementBody.trim(),
                              })
                            ).error,
                          );
                          setAnnouncementTitle("");
                          setAnnouncementBody("");
                        },
                        course.status === "published"
                          ? "Announcement published to students."
                          : "Announcement saved for your course launch.",
                      );
                    }}
                  >
                    <input
                      aria-label="Announcement title"
                      required
                      minLength={3}
                      maxLength={150}
                      className="lab-input"
                      placeholder="Announcement title"
                      value={announcementTitle}
                      onChange={(event) => setAnnouncementTitle(event.target.value)}
                    />
                    <textarea
                      aria-label="Announcement message"
                      required
                      maxLength={15000}
                      className="lab-input min-h-24"
                      placeholder="What's happening in your course?"
                      value={announcementBody}
                      onChange={(event) => setAnnouncementBody(event.target.value)}
                    />
                    <button
                      disabled={busy}
                      className="lab-button justify-center disabled:opacity-40"
                    >
                      Post announcement
                      <ArrowUpRight size={15} />
                    </button>
                  </form>
                  {announcements.map((announcement) => (
                    <article key={announcement.id} className="mt-4 rounded-xl bg-butter/10 p-4">
                      <h3 className="text-sm font-semibold">{announcement.title}</h3>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-7">
                        {announcement.body}
                      </p>
                    </article>
                  ))}
                </section>
                <section id="teacher-roster" className="teacher-panel scroll-mt-24">
                  <div className="teacher-section-heading">
                    <div>
                      <span className="lab-eyebrow text-tomato">04 / Close the feedback loop</span>
                      <h2>Every student. A next step.</h2>
                    </div>
                    <Users size={24} className="text-tomato" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {roster.map((member) => (
                      <span
                        key={member.student_id}
                        className="rounded-full bg-moss/10 px-3 py-2 text-xs"
                      >
                        {names[member.student_id] || "Student"} · joined{" "}
                        {new Date(member.joined_at).toLocaleDateString()}
                      </span>
                    ))}
                    {!roster.length && (
                      <p className="text-sm text-muted-foreground">
                        Publish the course and share its code to invite your first students.
                      </p>
                    )}
                  </div>
                  <div className="mt-5 space-y-4">
                    {submissions.map((submission) => {
                      const assignment = assignments.find(
                        (item) => item.id === submission.assignment_id,
                      );
                      const questions = assignment ? readClassDrill(assignment.instructions) : [];
                      return (
                        <SubmissionFeedback
                          key={submission.id}
                          submission={
                            questions.length
                              ? {
                                  ...submission,
                                  body: classDrillResponseLabel(questions, submission.body),
                                }
                              : submission
                          }
                          studentName={names[submission.student_id] || "Student"}
                          assignmentTitle={
                            assignments.find((item) => item.id === submission.assignment_id)
                              ?.title || "Homework"
                          }
                          maxPoints={
                            assignments.find((item) => item.id === submission.assignment_id)
                              ?.points || 100
                          }
                          busy={busy}
                          onGrade={(score, feedback) =>
                            run(async () => {
                              checkHub(
                                (
                                  await hubDb().rpc("grade_classroom_submission", {
                                    _submission_id: submission.id,
                                    _score: score,
                                    _feedback: feedback,
                                  })
                                ).error,
                              );
                            }, "Feedback shared with the student.")
                          }
                        />
                      );
                    })}
                  </div>
                </section>
                <div id="teacher-questions" className="scroll-mt-24">
                  <CourseQuestions key={course.id} classId={course.id} user={user} teacherView />
                </div>
                <section id="teacher-drafts" className="teacher-panel scroll-mt-24">
                  <div className="teacher-section-heading">
                    <div>
                      <span className="lab-eyebrow text-moss">05 / Your draft studio</span>
                      <h2>A head start, with your judgment.</h2>
                    </div>
                    <Sparkles size={24} className="text-moss" />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Ask the assistant to generate an exam, write an announcement, or organize your
                    library. Every draft waits here for your review.
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {drafts.map((draft) => (
                      <button
                        key={draft.id}
                        onClick={() => setReview(draft)}
                        className="rounded-xl border border-line p-4 text-left hover:border-moss"
                      >
                        <span className="text-[10px] uppercase tracking-wider text-moss">
                          {draft.kind} · {draft.published_at ? "Published" : "Needs review"}
                        </span>
                        <strong className="mt-2 block font-display text-lg">{draft.title}</strong>
                        <span className="mt-3 block text-xs font-semibold">
                          {draft.published_at ? "View draft & answer key" : "Review draft"} ↗
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      )}
      <TeacherAssistant
        courseId={course?.id}
        files={files}
        onUpload={upload}
        onDraft={(draft) => {
          reload();
          setReview(draft);
        }}
      />
      {review && (
        <TeacherDraftReview
          draft={review}
          onClose={() => setReview(null)}
          onPublished={() => {
            reload();
            setNotice(
              review.kind === "sort"
                ? "File organization applied."
                : "Draft published to the course. Students see it once the course is published.",
            );
          }}
        />
      )}
    </PageShell>
  );
}

function FileRow({
  file,
  busy,
  onOpen,
  onSave,
}: {
  file: HubFile;
  busy: boolean;
  onOpen: () => void;
  onSave: (title: string, folder: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false),
    [title, setTitle] = useState(file.title),
    [folder, setFolder] = useState(file.folder);
  useEffect(() => {
    setTitle(file.title);
    setFolder(file.folder);
  }, [file.title, file.folder]);
  return (
    <div className="rounded-xl border border-line p-3">
      {editing ? (
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void onSave(title.trim(), folder.trim()).then(() => setEditing(false));
          }}
        >
          <input
            aria-label="File title"
            className="lab-input flex-1"
            required
            maxLength={150}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <input
            aria-label="Folder name"
            className="lab-input flex-1"
            required
            maxLength={80}
            value={folder}
            onChange={(event) => setFolder(event.target.value)}
          />
          <button disabled={busy} aria-label="Save file organization" className="lab-button">
            <Check size={14} />
          </button>
          <button type="button" className="text-xs underline" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-butter/20">
            <FileText size={18} />
          </span>
          <button onClick={onOpen} className="min-w-0 flex-1 text-left">
            <strong className="block truncate text-sm">{file.title}</strong>
            <small className="mt-1 block text-[11px] text-muted-foreground">{file.folder}</small>
          </button>
          <button onClick={() => setEditing(true)} className="text-xs font-semibold text-moss">
            Organize
          </button>
        </div>
      )}
    </div>
  );
}
function SubmissionFeedback({
  submission,
  studentName,
  assignmentTitle,
  maxPoints,
  busy,
  onGrade,
}: {
  submission: { id: string; body: string; score: number | null; feedback: string | null };
  studentName: string;
  assignmentTitle: string;
  maxPoints: number;
  busy: boolean;
  onGrade: (score: number, feedback: string) => Promise<boolean>;
}) {
  const [score, setScore] = useState(submission.score?.toString() ?? ""),
    [feedback, setFeedback] = useState(submission.feedback ?? "");
  return (
    <details className="rounded-xl border border-line p-4">
      <summary className="cursor-pointer text-sm font-semibold">
        {studentName} · {assignmentTitle}
        <span className="mt-1 block text-xs font-normal text-muted-foreground">
          {submission.score === null
            ? "Awaiting your feedback"
            : `${submission.score}/${maxPoints} points`}
        </span>
      </summary>
      <p className="mt-4 whitespace-pre-wrap text-sm leading-7">{submission.body}</p>
      <form
        className="mt-4 grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          void onGrade(Number(score), feedback);
        }}
      >
        <label className="text-xs">
          Score (out of {maxPoints})
          <input
            required
            className="lab-input mt-1"
            type="number"
            min={0}
            max={maxPoints}
            value={score}
            onChange={(event) => setScore(event.target.value)}
          />
        </label>
        <label className="text-xs">
          Feedback
          <textarea
            className="lab-input mt-1"
            maxLength={5000}
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
          />
        </label>
        <button disabled={busy} className="lab-button justify-center">
          Save feedback
          <Check size={15} />
        </button>
      </form>
    </details>
  );
}
