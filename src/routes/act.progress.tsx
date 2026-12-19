import { createFileRoute } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { TrackProgress } from "@/components/track/TrackProgress";
import { NO_INDEX } from "@/lib/seo";

export const Route = createFileRoute("/act/progress")({
  head: () => ({ meta: [{ title: "ACT Progress | Preplira" }, NO_INDEX] }),
  component: () => (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="ACT progress"
          title="Your ACT progress."
          intro="Every ACT set you finish on this browser, with accuracy by section."
        />
        <TrackProgress track="act" startTo="/act/practice" startLabel="Start ACT practice →" />
      </TrackSection>
    </TrackFrame>
  ),
});
