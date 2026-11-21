import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { PastPaperArchive } from "@/components/PastPaperArchive";
import { CreditRules } from "@/components/CreditRules";
import { ExamLibrary } from "@/components/ExamLibrary";
export const Route = createFileRoute("/real-exams")({
  component: RealExams,
  head: () => ({ meta: [{ title: "Practice Exams | Preplira" }] }),
});
function RealExams() {
  return (
    <PageShell
      kicker="The practice exam shelf"
      title="Your exam shelf. Your next step."
      intro="Take 1,000 free non-adaptive practice tests inside Preplira, including 200 New Questions exams whose questions appear in no other test. Choose from 200 Pro adaptive options. The other practice sets share a question bank, so questions can repeat between them."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/mock-exam" search={{ style: "adaptive" }} className="teacher-panel">
          <span className="lab-eyebrow text-tomato">Pro · Preplira original</span>
          <h2 className="mt-3 font-display text-2xl">Take an adaptive mock</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Full SAT, Reading & Writing, and Math sittings with saved work and detailed review.
            These are original practice exams, not official SAT scores.
          </p>
        </Link>
        <Link to="/december-outlook" className="teacher-panel bg-moss/8">
          <span className="lab-eyebrow text-moss">Free · December preparation</span>
          <h2 className="mt-3 font-display text-2xl">The December study outlook</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            A free, source-based revision plan. Study priorities and a useful final-week routine,
            without promises about unreleased questions.
          </p>
        </Link>
      </div>
      <CreditRules />
      <ExamLibrary />
      <PastPaperArchive />
    </PageShell>
  );
}
