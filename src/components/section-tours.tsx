import {
  BookOpen,
  Calculator,
  Check,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Landmark,
  MessageCircle,
  PenLine,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { ACT2_SUBJECTS } from "@/lib/act2/subjects";
import { actFormsForSeries } from "@/lib/act-meta";

const at = (n: number) => ({ "--i": n, "--n": n }) as CSSProperties;

function Orbit({ labels, icon }: { labels: readonly string[]; icon: ReactNode }) {
  return (
    <div className="cv-orbit">
      <i className="cv-ring" />
      <i className="cv-ring cv-ring--mid" />
      <i className="cv-ring cv-ring--inner" />
      <div className="cv-orbit-spin">
        {labels.map((label, n) => (
          <div key={label} className="cv-orbit-arm" style={at(n)}>
            <div className="cv-orbit-seat">
              <span className="cv-chip">{label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="cv-emblem">{icon}</div>
    </div>
  );
}

function Cards({
  cards,
}: {
  cards: readonly { icon: ReactNode; title: string; tags: readonly string[] }[];
}) {
  return (
    <div className="cv-fan">
      {cards.map((card, n) => (
        <article key={card.title} className="cv-card" style={at(n)}>
          {card.icon}
          <b>{card.title}</b>
          <div className="cv-tags">
            {card.tags.map((tag, i) => (
              <span key={tag} style={at(i)}>
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function ExamWindow({ title, clock }: { title: string; clock: string }) {
  return (
    <div className="cv-window">
      <header>
        <span>{title}</span>
        <strong className="cv-clock">{clock}</strong>
      </header>
      <div className="cv-module-bar">
        <i />
      </div>
      <span className="cv-line" />
      <span className="cv-line cv-line--short" />
      <ol>
        {["A", "B", "C", "D"].map((letter, i) => (
          <li key={letter} style={at(i)} className={i === 1 ? "is-picked" : ""}>
            <b>{letter}</b>
            <span className="cv-line" />
            {i === 1 && <Check size={16} />}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Progress({ first, second }: { first: [string, string]; second: [string, string] }) {
  const line = "M6 130L66 112L126 118L186 78L246 62L314 22";
  return (
    <div className="cv-insight">
      <div className="cv-chart">
        <small>Your progress</small>
        <svg viewBox="0 0 320 150">
          <path className="cv-grid" d="M0 30H320M0 75H320M0 120H320" />
          <path className="cv-area" d={`${line}V150H6Z`} />
          <path className="cv-draw" d={line} pathLength={1} />
          <circle className="cv-peak" cx="314" cy="22" r="6" />
        </svg>
      </div>
      <div className="cv-bubble">
        <MessageCircle size={17} />
        <span>
          <b>{first[0]}</b>
          {first[1]}
        </span>
      </div>
      <div className="cv-plan">
        <ClipboardCheck size={17} />
        <span>
          <b>{second[0]}</b>
          {second[1]}
        </span>
      </div>
    </div>
  );
}

export type SectionScene = {
  /** Picks the sky colours of the matching welcome scene. */
  id: "intro" | "skills" | "exam" | "hub" | "insight";
  kicker: string;
  title: string;
  body: string;
  visual: ReactNode;
};
export type SectionTour = { name: string; done: string; scenes: readonly SectionScene[] };

const act1Tests = actFormsForSeries(1) + actFormsForSeries(2);

/** Short tours shown the first time someone opens the ACT or AP section. */
export const SECTION_TOURS: Record<"act" | "ap", SectionTour> = {
  act: {
    name: "Welcome to ACT practice",
    done: "Start ACT practice",
    scenes: [
      {
        id: "intro",
        kicker: "Welcome to ACT",
        title: "Your whole ACT, in one place.",
        body: "Practice every section, take full timed tests and study for the subject tests.",
        visual: (
          <Orbit labels={["English", "Math", "Reading", "Science"]} icon={<PenLine size={44} />} />
        ),
      },
      {
        id: "skills",
        kicker: "Practice",
        title: "Work on one section",
        body: "Open Practice in the menu and choose a section, or mix them all in one set. Every answer comes with an explanation.",
        visual: (
          <Cards
            cards={[
              { icon: <BookOpen size={20} />, title: "English", tags: ["Grammar", "Style"] },
              { icon: <Calculator size={20} />, title: "Math", tags: ["Algebra", "Trig"] },
              { icon: <FlaskConical size={20} />, title: "Science", tags: ["Data", "Experiments"] },
            ]}
          />
        ),
      },
      {
        id: "exam",
        kicker: "ACT 1",
        title: "Take a full test",
        body: `ACT 1 has ${act1Tests} full tests, timed section by section. No question appears in two tests.`,
        visual: <ExamWindow title="Section 1 · English" clock="35:00" />,
      },
      {
        id: "hub",
        kicker: "ACT 2",
        title: "Prepare for subject tests",
        body: "ACT 2 has full tests in Math 1, Math 2, Biology and Chemistry, with study notes for each one.",
        visual: (
          <Orbit
            labels={ACT2_SUBJECTS.map((subject) => subject.name)}
            icon={<FlaskConical size={44} />}
          />
        ),
      },
      {
        id: "insight",
        kicker: "Progress",
        title: "See what to fix next",
        body: "Progress keeps your finished sets. Learn explains scoring, strategies and what to bring on test day.",
        visual: (
          <Progress
            first={["Explanations", "See why each answer is right"]}
            second={["Test-day checklist", "Ready in Learn"]}
          />
        ),
      },
    ],
  },
  ap: {
    name: "Welcome to AP practice",
    done: "Start AP practice",
    scenes: [
      {
        id: "intro",
        kicker: "Welcome to AP",
        title: "Every AP subject. Aim for the 5.",
        body: "Practice questions, full exams and score guides for your AP courses.",
        visual: (
          <Orbit
            labels={["Sciences", "Math", "History", "English"]}
            icon={<GraduationCap size={44} />}
          />
        ),
      },
      {
        id: "skills",
        kicker: "Subjects",
        title: "Find your course",
        body: "Each subject page shows its units and exam format, with practice that matches the course.",
        visual: (
          <Cards
            cards={[
              { icon: <FlaskConical size={20} />, title: "Biology", tags: ["Cells", "Genetics"] },
              {
                icon: <Calculator size={20} />,
                title: "Calculus AB",
                tags: ["Limits", "Integrals"],
              },
              { icon: <Landmark size={20} />, title: "U.S. History", tags: ["Sources", "Essays"] },
            ]}
          />
        ),
      },
      {
        id: "exam",
        kicker: "Exams",
        title: "Practice the real format",
        body: "Open Exams, pick a subject and a test number. Exams are timed and include multiple-choice and free-response parts.",
        visual: <ExamWindow title="Section I · Multiple choice" clock="1:30:00" />,
      },
      {
        id: "insight",
        kicker: "Scores",
        title: "Know where you stand",
        body: "Check your written answers with the scoring guide, see an estimated AP score and follow your results in Progress.",
        visual: (
          <Progress
            first={["Scoring guide", "Check each point you earned"]}
            second={["Study plan", "Month by month in Learn"]}
          />
        ),
      },
    ],
  },
};
