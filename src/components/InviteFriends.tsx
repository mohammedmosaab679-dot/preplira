import { useState } from "react";
import { Gift } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { INVITEE_CREDITS, REFERRER_CREDITS, inviteLink } from "@/lib/referrals";

/** A student's personal invite link: both get credits once the friend finishes a practice test. */
export function InviteFriends({ className = "" }: { className?: string }) {
  const { user } = useAuth();
  const [status, setStatus] = useState("");
  if (!user) return null;
  const userId = user.id;
  async function share() {
    const link = inviteLink(userId, window.location.origin);
    const text = "I'm practicing for the SAT on Preplira. It's free:";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Preplira", text, url: link });
        return;
      }
      await navigator.clipboard.writeText(link);
      setStatus("Link copied.");
    } catch {
      setStatus(inviteLink(userId, window.location.origin));
    }
  }
  return (
    <section className={`lab-card p-5 ${className}`} aria-labelledby="invite-friends-title">
      <h2 id="invite-friends-title" className="flex items-center gap-2 font-display text-xl">
        <Gift size={18} aria-hidden="true" /> Invite a friend
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        When a friend joins with your link and finishes their first practice test, you get{" "}
        {REFERRER_CREDITS} credits and they get {INVITEE_CREDITS}. Up to 10 friends a month.
      </p>
      <button type="button" className="lab-button mt-4" onClick={() => void share()}>
        Share your invite link
      </button>
      {status && (
        <p role="status" className="mt-3 break-all text-sm">
          {status}
        </p>
      )}
    </section>
  );
}
