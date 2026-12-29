import { createFileRoute } from "@tanstack/react-router";
import { ExamAiLab } from "@/components/track/ai/ExamAiLab";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { aiSearch } from "@/lib/exam-ai/tools";
import type { ActPracticeArea } from "@/lib/act-topics";
import { loadActBank } from "@/lib/track-bank";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/ai")({
  validateSearch: (search: Record<string, unknown>) => aiSearch("act", search),
  head: () => ({
    meta: pageMeta(
      "ACT AI Tutor for Every Subject | Preplira",
      "Ask an AI tutor about ACT English, Math, Reading, Science, Biology or Chemistry, get hints, drill your mistakes and build a study plan.",
    ),
  }),
  component: ActAi,
});

const load = (area: string) => loadActBank(area as ActPracticeArea);

function ActAi() {
  const { subject = "english", tool = "chat" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="ACT AI tools"
          title="AI help that knows your subject"
          intro="Chat is free every month. Pro adds question help, mistake drills, study plans and your own PDFs. One AI allowance covers every exam on Preplira."
        />
        <ExamAiLab
          exam="act"
          subject={subject}
          tool={tool}
          loadBank={load}
          onChange={(search) => void navigate({ search, resetScroll: false, replace: true })}
        />
      </TrackSection>
    </TrackFrame>
  );
}
