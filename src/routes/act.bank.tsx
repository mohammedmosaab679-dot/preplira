import { createFileRoute } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle } from "@/components/track/TrackFrame";
import { TrackQuestionBank } from "@/components/track/TrackQuestionBank";
import { PracticePill } from "@/components/track/PracticePill";
import { ACT_PRACTICE_AREAS, getActPracticeArea, type ActPracticeArea } from "@/lib/act-topics";
import { loadActBank } from "@/lib/track-bank";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/bank")({
  validateSearch: (search: Record<string, unknown>): { subject?: ActPracticeArea } => {
    const subject = getActPracticeArea(String(search["subject"] ?? ""))?.id;
    return subject ? { subject } : {};
  },
  head: () => ({
    meta: pageMeta(
      "ACT Question Bank by Subject and Difficulty | Preplira",
      "Browse ACT English, Math, Reading, Science, Math 1, Math 2, Biology and Chemistry questions by topic and difficulty, with an explanation for every answer.",
    ),
  }),
  component: ActBank,
});

const load = (area: string) => loadActBank(area as ActPracticeArea);

function ActBank() {
  const { subject } = Route.useSearch();
  const navigate = Route.useNavigate();
  const area = getActPracticeArea(subject ?? "english")!;
  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackQuestionBank
        track="act"
        area={area.id}
        areaLabel={`${area.test} ${area.name}`}
        topicLabel="Topic"
        load={load}
        header={
          <>
            <TrackPageTitle
              kicker="ACT question bank"
              title={`${area.name} question bank`}
              intro="Filter by topic and difficulty, save questions, or build your own set."
            />
            <div className="mb-6 grid gap-3">
              {(["ACT 1", "ACT 2"] as const).map((test) => (
                <div key={test} className="flex flex-wrap items-center gap-2">
                  <span className="w-14 text-sm font-semibold text-muted-foreground">{test}</span>
                  {ACT_PRACTICE_AREAS.filter((item) => item.test === test).map((item) => (
                    <PracticePill
                      key={item.id}
                      active={item.id === area.id}
                      onClick={() =>
                        void navigate({ search: { subject: item.id }, resetScroll: false })
                      }
                    >
                      {item.name}
                    </PracticePill>
                  ))}
                </div>
              ))}
            </div>
          </>
        }
      />
    </TrackFrame>
  );
}
