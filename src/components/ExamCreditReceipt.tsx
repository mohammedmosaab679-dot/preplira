import { useQueryClient } from "@tanstack/react-query";
import { creditStoreKey } from "@/hooks/use-credit-store";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { claimExamCredits } from "@/lib/exam-credits.functions";
import { claimReferral } from "@/lib/referrals.functions";
import { INVITEE_CREDITS, forgetReferral, keepReferral, pendingReferral } from "@/lib/referrals";
import { CreditToken } from "./CreditToken";
import { examQuestions, type ExamState } from "@/lib/exam-engine";
export function ExamCreditReceipt({ exam }: { exam: ExamState }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const claim = useServerFn(claimExamCredits);
  const claimInvite = useServerFn(claimReferral);
  const [inviteBonus, setInviteBonus] = useState(false);
  const [receipt, setReceipt] = useState<number | null>(null),
    [error, setError] = useState(""),
    [retry, setRetry] = useState(0);
  useEffect(() => {
    if (!user || exam.stage !== 5) return;
    let active = true;
    setReceipt(null);
    setError("");
    void claim({
      data: {
        mode: exam.mode ?? "full",
        seed: exam.seed,
        adaptive: exam.adaptive !== false,
        startedAt: exam.startedAt,
        answers: exam.answers,
        questionIds: examQuestions(exam).map((q) => q.id),
      },
    })
      .then((result) => {
        if (result.awarded > 0)
          void queryClient.invalidateQueries({ queryKey: creditStoreKey(user.id) });
        if (active) setReceipt(result.awarded);
        // A friend's invite pays out once this student has finished a practice test.
        const referrer = pendingReferral();
        if (referrer)
          void claimInvite({ data: { referrer } })
            .then((outcome) => {
              if (!keepReferral(outcome)) forgetReferral();
              if (outcome === "rewarded") {
                void queryClient.invalidateQueries({ queryKey: creditStoreKey(user.id) });
                if (active) setInviteBonus(true);
              }
            })
            .catch(() => undefined);
      })
      .catch(() => {
        if (active)
          setError(
            "Exam credits could not be confirmed. You can retry without receiving duplicate credits.",
          );
      });
    return () => {
      active = false;
    };
  }, [user?.id, exam.startedAt, retry]);
  return (
    <div className="mt-5 rounded-xl border border-moss/30 bg-moss/10 p-4 text-sm" role="status">
      {!user ? (
        <span>
          Sign in to claim credits for this completed exam.{" "}
          <Link to="/auth" search={{ returnTo: "/mock-exam" }} className="font-semibold underline">
            Sign in →
          </Link>
        </span>
      ) : error ? (
        <span>
          {error}{" "}
          <button className="font-semibold underline" onClick={() => setRetry((n) => n + 1)}>
            Retry
          </button>
        </span>
      ) : receipt === null ? (
        "Checking your exam credits…"
      ) : (
        <span>
          <CreditToken className="mr-1 inline-block size-5 align-middle" />
          <strong>{receipt} credits earned for this exam.</strong> This is the saved receipt;
          reopening this result does not award it again.
          {inviteBonus && (
            <strong className="mt-2 block">
              +{INVITEE_CREDITS} bonus credits for joining through a friend's invite.
            </strong>
          )}
        </span>
      )}
    </div>
  );
}
