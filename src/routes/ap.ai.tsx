import { createFileRoute } from "@tanstack/react-router";
import { ExamAiLab } from "@/components/track/ai/ExamAiLab";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { aiSearch } from "@/lib/exam-ai/tools";
import { AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { loadApBank } from "@/lib/track-bank";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/ai")({
  validateSearch: (search: Record<string, unknown>) => aiSearch("ap", search),
  head: () => ({
    meta: pageMeta(
      "AP AI Tutor for Every Course | Preplira",
      "Ask an AI tutor about your AP course, get hints, drill your mistakes and build a study plan that fits the way each AP exam works.",
    ),
  }),
  component: ApAi,
});

const load = (slug: string) =>
  AP_READY_SUBJECTS.some((ready) => ready === slug) ? loadApBank(slug) : Promise.resolve([]);

function ApAi() {
  const { subject = "biology", tool = "chat" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP AI tools"
          title="AI help that knows your subject"
          intro="Chat is free every month. Pro adds question help, mistake drills, study plans and your own PDFs. One AI allowance covers every exam on Preplira."
        />
        <ExamAiLab
          exam="ap"
          subject={subject}
          tool={tool}
          loadBank={load}
          onChange={(search) => void navigate({ search, resetScroll: false, replace: true })}
        />
      </TrackSection>
    </TrackFrame>
  );
}
