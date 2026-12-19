import { createFileRoute } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { TrackProgress } from "@/components/track/TrackProgress";
import { NO_INDEX } from "@/lib/seo";

export const Route = createFileRoute("/ap/progress")({
  head: () => ({ meta: [{ title: "AP Progress | Preplira" }, NO_INDEX] }),
  component: () => (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP progress"
          title="Your AP progress."
          intro="Every AP set you finish on this browser, with accuracy by subject."
        />
        <TrackProgress track="ap" startTo="/ap/practice" startLabel="Start AP practice →" />
      </TrackSection>
    </TrackFrame>
  ),
});
