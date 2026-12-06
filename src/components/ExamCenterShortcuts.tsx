import { Link } from "@tanstack/react-router";
import { CalendarDays, FileText, FileUp, Gauge, Library, Mountain, Timer, Zap } from "lucide-react";
import type { ReactNode } from "react";

function Tile({
  icon,
  title,
  note,
  pro,
  children,
}: {
  icon: ReactNode;
  title: string;
  note: string;
  pro?: boolean;
  children: (content: ReactNode) => ReactNode;
}) {
  return children(
    <>
      <span className="text-tomato" aria-hidden="true">
        {icon}
      </span>
      <span className="min-w-0">
        <strong className="block text-sm">
          {title}
          {pro && <span className="ml-1.5 text-[10px] font-bold text-tomato">PRO</span>}
        </strong>
        <span className="block text-xs leading-5 text-muted-foreground">{note}</span>
      </span>
    </>,
  );
}

const tile =
  "flex items-start gap-3 rounded-2xl border border-line bg-card p-4 text-left transition-colors hover:border-tomato";

/** One simple grid at the top of the Exam Center: every exam tool, one click away. */
export function ExamCenterShortcuts() {
  return (
    <nav aria-label="Exam tools" className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Tile
        icon={<Zap size={20} />}
        title="Quick start"
        note="A free test you haven't seen, in one click"
      >
        {(content) => (
          <a href="#quick-start" className={tile}>
            {content}
          </a>
        )}
      </Tile>
      <Tile
        icon={<FileText size={20} />}
        title="Pick a practice test"
        note="Full SAT, English or Math, by number"
      >
        {(content) => (
          <Link to="/mock-exam" search={{ mode: "full" }} hash="exam-simulator" className={tile}>
            {content}
          </Link>
        )}
      </Tile>
      <Tile
        icon={<Gauge size={20} />}
        title="Adaptive tests"
        note="Module 2 adapts like the real SAT; 1–50 free"
      >
        {(content) => (
          <Link
            to="/mock-exam"
            search={{ style: "adaptive" }}
            hash="exam-simulator"
            className={tile}
          >
            {content}
          </Link>
        )}
      </Tile>
      <Tile
        icon={<Mountain size={20} />}
        title="Hard Module 2"
        note="Train for 700+ on the harder module"
        pro
      >
        {(content) => (
          <a href="#module-two" className={tile}>
            {content}
          </a>
        )}
      </Tile>
      <Tile
        icon={<FileUp size={20} />}
        title="PDF to exam"
        note="Your own PDF as a test, Rain or question bank"
        pro
      >
        {(content) => (
          <a href="#pdf-exam" className={tile}>
            {content}
          </a>
        )}
      </Tile>
      <Tile
        icon={<Timer size={20} />}
        title="Test-day rehearsal"
        note="Practise the real test-day routine"
      >
        {(content) => (
          <a href="#test-day-rehearsal" className={tile}>
            {content}
          </a>
        )}
      </Tile>
      <Tile
        icon={<Library size={20} />}
        title="Practice exams & papers"
        note="Browse every free test"
      >
        {(content) => (
          <Link to="/real-exams" className={tile}>
            {content}
          </Link>
        )}
      </Tile>
      <Tile
        icon={<CalendarDays size={20} />}
        title="December forecast"
        note="A free test built from recent SATs"
      >
        {(content) => (
          <Link to="/december-outlook" className={tile}>
            {content}
          </Link>
        )}
      </Tile>
    </nav>
  );
}
