import { createFileRoute } from "@tanstack/react-router";
import { ExamAiLab } from "@/components/track/ai/ExamAiLab";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { aiSearch } from "@/lib/exam-ai/tools";
import { loadEstBank } from "@/lib/est/load";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/est/ai")({
  validateSearch: (search: Record<string, unknown>) => aiSearch("est", search),
  head: () => ({
    meta: pageMeta(
      "EST AI Tutor for EST I and EST II | Preplira",
      "Ask an AI tutor about EST Literacy, Math, Biology, Chemistry or Physics, get hints, drill your mistakes and build a study plan.",
    ),
  }),
  component: EstAi,
});

function EstAi() {
  const { subject = "literacy", tool = "chat" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <TrackFrame homeTo="/est" tagline="EST practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="EST AI tools"
          title="AI help that knows your subject"
          intro="Chat is free every month. Pro adds question help, mistake drills, study plans and your own PDFs. One AI allowance covers every exam on Preplira."
        />
        <ExamAiLab
          exam="est"
          subject={subject}
          tool={tool}
          loadBank={loadEstBank}
          onChange={(search) => void navigate({ search, resetScroll: false, replace: true })}
        />
      </TrackSection>
    </TrackFrame>
  );
}
