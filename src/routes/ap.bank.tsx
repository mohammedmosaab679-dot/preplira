import { createFileRoute } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle } from "@/components/track/TrackFrame";
import { TrackQuestionBank } from "@/components/track/TrackQuestionBank";
import { AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { getApSubject } from "@/lib/ap-content";
import { loadApBank } from "@/lib/track-bank";
import { pageMeta } from "@/lib/seo";

const nameOf = (slug: string) => getApSubject(slug)?.name ?? slug;
const SUBJECTS = [...AP_READY_SUBJECTS].sort((a, b) => nameOf(a).localeCompare(nameOf(b)));

export const Route = createFileRoute("/ap/bank")({
  validateSearch: (search: Record<string, unknown>): { subject?: string } =>
    SUBJECTS.some((slug) => slug === search["subject"])
      ? { subject: search["subject"] as string }
      : {},
  head: () => ({
    meta: pageMeta(
      "AP Question Bank by Subject and Unit | Preplira",
      "A question bank for each AP subject, sorted by unit. Search, save and practice original questions with an explanation for every answer.",
    ),
  }),
  component: ApBank,
});

function ApBank() {
  const { subject } = Route.useSearch();
  const navigate = Route.useNavigate();
  const slug = subject ?? SUBJECTS[0]!;
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackQuestionBank
        track="ap"
        area={slug}
        areaLabel={`AP ${nameOf(slug)}`}
        topicLabel="Unit"
        load={loadApBank}
        header={
          <TrackPageTitle
            kicker="AP question bank"
            title={`AP ${nameOf(slug)} question bank`}
            intro="Filter by unit, save questions, or build your own set."
          />
        }
        subjectPicker={
          <label className="min-w-0 text-sm font-semibold">
            Subject
            <select
              value={slug}
              onChange={(event) =>
                void navigate({ search: { subject: event.target.value }, resetScroll: false })
              }
              className="mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring"
            >
              {SUBJECTS.map((item) => (
                <option key={item} value={item}>
                  AP {nameOf(item)}
                </option>
              ))}
            </select>
          </label>
        }
      />
    </TrackFrame>
  );
}
