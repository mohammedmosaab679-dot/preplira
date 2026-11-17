import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Calculator, FileText, ExternalLink } from "lucide-react";
import { PageShell } from "./PageShell";
import { LESSONS } from "@/lib/lessons";
import { PUBLIC_DOMAIN_READING } from "@/lib/public-domain-reading";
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
      {english ? (
        <section className="lab-card mt-9 p-6" aria-labelledby="public-domain-reading">
          <BookOpen className="text-tomato" size={22} />
          <h2 id="public-domain-reading" className="mt-3 font-display text-2xl">
            Public-domain reading practice
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Practice with {PUBLIC_DOMAIN_READING.length} published excerpts, including fiction and
            nonfiction by Jane Austen, Frederick Douglass, and Henry David Thoreau. Each comes with
            an original SAT-style question and an explanation.
          </p>
          <Link
            to="/practice"
            search={{ view: "bank", ids: PUBLIC_DOMAIN_READING.map((q) => q.id).join(",") }}
            className="lab-button-secondary mt-4"
          >
            Open the reading set <ArrowUpRight size={15} />
          </Link>
        </section>
      ) : (
        <section className="lab-card mt-9 p-6" aria-labelledby="hard-quiz-pdf">
          <FileText className="text-tomato" size={22} />
          <h2 id="hard-quiz-pdf" className="mt-3 font-display text-2xl">
            Hard Math practice quiz
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Erik Jacobsen’s 42-question worksheet includes worked solutions and was written for the
            older paper SAT. Use it for extra practice between digital mocks.
          </p>
          <a
            className="lab-button-secondary mt-4"
            href="/resources/erik-jacobsen-hard-math-quiz.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Open the PDF
          </a>
          <p className="mt-4 text-xs text-muted-foreground">
            PDF by Erik Jacobsen, erikthered.com. The PDF and its credited question adaptations are
            available under{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">
              CC BY-SA 3.0
            </a>
            .
          </p>
        </section>
      )}
      <section id="subject-bank" className="mt-10 scroll-mt-28">
        <h2 className="mb-5 font-display text-3xl">{english ? "English" : "Math"} question bank</h2>
        <QuestionBank key={subject} embedded initialSection={subject} />
      </section>
    </PageShell>
  );
}
