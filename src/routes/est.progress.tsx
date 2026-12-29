import { createFileRoute } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { TrackProgress } from "@/components/track/TrackProgress";
import { NO_INDEX } from "@/lib/seo";

export const Route = createFileRoute("/est/progress")({
  head: () => ({ meta: [{ title: "EST Progress | Preplira" }, NO_INDEX] }),
  component: () => (
    <TrackFrame homeTo="/est" tagline="EST practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="EST progress"
          title="Your EST progress."
          intro="Every EST set you finish, with accuracy by subject."
        />
        <TrackProgress track="est" startTo="/est/practice" startLabel="Start EST practice →" />
      </TrackSection>
    </TrackFrame>
  ),
});
