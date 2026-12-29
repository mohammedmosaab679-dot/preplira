import { createFileRoute } from "@tanstack/react-router";
import { PracticePill } from "@/components/track/PracticePill";
import { TrackFrame, TrackPageTitle } from "@/components/track/TrackFrame";
import { TrackQuestionBank } from "@/components/track/TrackQuestionBank";
import type { EstSubjectId } from "@/lib/est/blueprint";
import { EST_READY_SUBJECTS, estName, isEstReady, loadEstBank } from "@/lib/est/load";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/est/bank")({
  validateSearch: (search: Record<string, unknown>): { subject?: EstSubjectId } =>
    isEstReady(search["subject"]) ? { subject: search["subject"] } : {},
  head: () => ({
    meta: pageMeta(
      "EST Question Bank by Subject and Difficulty | Preplira",
      "Browse EST I and EST II questions by topic and difficulty, save the ones you want to repeat and read an explanation for every answer.",
    ),
  }),
  component: EstBank,
});

function EstBank() {
  const { subject = EST_READY_SUBJECTS[0] } = Route.useSearch();
  const navigate = Route.useNavigate();
  if (!subject) return null;
  return (
    <TrackFrame homeTo="/est" tagline="EST practice · Standard is free">
      <TrackQuestionBank
        track="est"
        area={subject}
        areaLabel={estName(subject)}
        topicLabel="Topic"
        load={loadEstBank}
        header={
          <>
            <TrackPageTitle
              kicker="EST question bank"
              title={`${estName(subject)} question bank`}
              intro="Filter by topic and difficulty, save questions, or build your own set."
            />
            <div className="mb-6 flex flex-wrap gap-2">
              {EST_READY_SUBJECTS.map((id) => (
                <PracticePill
                  key={id}
                  active={id === subject}
                  onClick={() => void navigate({ search: { subject: id }, resetScroll: false })}
                >
                  {estName(id)}
                </PracticePill>
              ))}
            </div>
          </>
        }
      />
    </TrackFrame>
  );
}
