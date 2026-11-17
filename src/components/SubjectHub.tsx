import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Calculator, FileText, ExternalLink } from "lucide-react";
import { PageShell } from "./PageShell";
import { LESSONS } from "@/lib/lessons";
import { QuestionBank } from "@/routes/question-bank";
export function SubjectHub({ subject }: { subject: "rw" | "math" }) {
  const english = subject === "rw";
  const domains = english
    ? [
        "Craft & Structure",
        "Information & Ideas",
        "Standard English Conventions",
        "Expression of Ideas",
      ]
    : ["Algebra", "Advanced Math", "Problem-Solving & Data Analysis", "Geometry & Trigonometry"];
  return (
    <PageShell
      kicker={english ? "The English Hub" : "The Math Hub"}
      title={english ? "Read closely. Write clearly." : "See the pattern. Solve with purpose."}
      intro={
        english
          ? "Every Reading & Writing lesson, exam option, and practice resource—together in one focused space."
          : "Your Math workspace: concepts, Desmos, practice questions, and exam preparation in one place."
      }
    >
      <section className={`rounded-3xl p-7 md:p-9 ${english ? "bg-tomato/8" : "bg-moss/10"}`}>
        <div className="flex items-start justify-between gap-5">
          <div>
            <span className="lab-eyebrow text-moss">One subject. A clear route forward.</span>
            <h2 className="mt-4 font-display text-3xl">
              {english
                ? "Build the skill. Then test it."
                : "From the first equation to the final module."}
            </h2>
          </div>
          {english ? (
            <BookOpen size={36} className="shrink-0 text-tomato" />
          ) : (
            <Calculator size={36} className="shrink-0 text-moss" />
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/mock-exam"
            search={{ mode: subject, style: "standard" }}
            className="lab-button"
          >
            {english ? "Reading & Writing exam" : "Math exam"}
            <span className="text-[9px]">FREE</span>
            <ArrowUpRight size={15} />
          </Link>
          <a href="#subject-bank" className="lab-button-secondary">
            Practice this subject
          </a>
          <Link to={english ? "/learn" : "/math-lab"} className="lab-button-secondary">
            {english ? "Explore lessons" : "Open Math & Desmos"}
          </Link>
          {english && (
            <Link to="/vocab" className="lab-button-secondary">
              Study vocab
            </Link>
          )}
        </div>
      </section>
      <section className="mt-8">
        <span className="lab-eyebrow text-tomato">Your skill map</span>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {domains.map((domain, index) => (
            <a key={domain} href="#subject-bank" className="lab-card p-5 hover:border-moss">
              <span className="font-mono text-[10px] text-moss">0{index + 1}</span>
              <h3 className="mt-3 text-sm font-semibold">{domain}</h3>
              <p className="mt-3 text-xs text-muted-foreground">Find focused practice below ↘</p>
            </a>
          ))}
        </div>
      </section>
      {english && (
        <section className="mt-10">
          <h2 className="font-display text-3xl">The complete English lesson shelf.</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {LESSONS.map((lesson) => (
              <Link
                key={lesson.slug}
                to="/lesson/$slug"
                params={{ slug: lesson.slug }}
                className="lab-card p-5 hover:border-tomato"
              >
                <span className="text-[10px] text-tomato">
                  {lesson.category} · {lesson.minutes} min
                </span>
                <h3 className="mt-2 font-display text-xl">{lesson.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{lesson.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <section className="mt-9 grid gap-3 sm:grid-cols-2">
        <Link className="lab-card p-6" to="/real-exams">
          <FileText className="text-tomato" size={22} />
          <h2 className="mt-3 font-display text-2xl">Your practice exam shelf</h2>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">
            Free non-adaptive exams and Pro adaptive simulations, all inside Preplira.
          </p>
        </Link>
        <Link
          className="lab-card p-6"
          to="/mock-exam"
          search={{ mode: subject, style: "adaptive" }}
        >
          <Calculator className="text-moss" size={22} />
          <h2 className="mt-3 font-display text-2xl">Adaptive practice · Pro</h2>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">
            A second module that responds to your first-module performance, with detailed review.
          </p>
        </Link>
      </section>
      <section id="subject-bank" className="mt-10 scroll-mt-28">
        <h2 className="mb-5 font-display text-3xl">{english ? "English" : "Math"} question bank</h2>
        <QuestionBank key={subject} embedded initialSection={subject} />
      </section>
    </PageShell>
  );
}
