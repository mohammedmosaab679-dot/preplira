import { useState } from "react";
import { AiUsageMeter } from "@/components/AiUsageMeter";
import { LoginGate } from "@/components/PageShell";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { useAuth } from "@/hooks/use-auth";
import { aiProfile, aiProfiles, type AiExam } from "@/lib/exam-ai/profile";
import type { BankItem } from "@/lib/track-bank";
import { PracticePill } from "../PracticePill";
import { ExamChat } from "./ExamChat";
import { MistakeDrills } from "./MistakeDrills";
import { PdfPractice } from "./PdfPractice";
import { QuestionHelp } from "./QuestionHelp";
import { QuickCheck } from "./QuickCheck";
import { StudyPlan } from "./StudyPlan";
import type { AiTool } from "@/lib/exam-ai/tools";

const TOOLS = {
  chat: { label: "Chat", free: true, view: ExamChat, pro: "" },
  question: {
    label: "Question help",
    free: false,
    view: QuestionHelp,
    pro: "Pro gives a hint, a full explanation or a check of your own work for any question you type or photograph.",
  },
  check: { label: "Quick check", free: true, view: QuickCheck, pro: "" },
  mistakes: {
    label: "Mistake drills",
    free: false,
    view: MistakeDrills,
    pro: "Pro explains what went wrong in a question you missed and writes new ones on the same skill.",
  },
  plan: {
    label: "Study plan",
    free: false,
    view: StudyPlan,
    pro: "Pro builds a day-by-day plan from your own results in this subject.",
  },
  pdf: {
    label: "My PDFs",
    free: false,
    view: PdfPractice,
    pro: "Pro turns your own practice PDF into a timed or untimed set with explanations.",
  },
} as const satisfies Record<AiTool, unknown>;

/** Every AI tool for one ACT, AP or EST subject, on one page and one shared allowance. */
export function ExamAiLab({
  exam,
  subject,
  tool,
  onChange,
  loadBank,
}: {
  exam: AiExam;
  subject: string;
  tool: AiTool;
  onChange: (next: { subject: string; tool: AiTool }) => void;
  loadBank: (subject: string) => Promise<BankItem[]>;
}) {
  const { user, loading } = useAuth();
  const [used, setUsed] = useState(0);
  const profiles = aiProfiles(exam);
  const profile = aiProfile(exam, subject) ?? profiles[0]!;
  const { view: View, free, label, pro } = TOOLS[tool];
  if (loading) return <p className="text-sm">Checking your account…</p>;
  if (!user) return <LoginGate what="use the AI tools" returnTo={`/${exam}/ai`} />;
  const view = (
    <View
      key={`${user.id}-${profile.id}-${tool}`}
      exam={exam}
      profile={profile}
      userId={user.id}
      loadBank={loadBank}
      onUsed={() => setUsed((count) => count + 1)}
    />
  );
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className="text-sm font-semibold">
          Subject
          <select
            className="lab-input mt-2"
            value={profile.id}
            onChange={(event) => onChange({ subject: event.target.value, tool })}
          >
            {profiles.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <AiUsageMeter refreshKey={used} />
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="AI tool">
        {(Object.keys(TOOLS) as AiTool[]).map((id) => (
          <PracticePill
            key={id}
            active={id === tool}
            onClick={() => onChange({ subject: profile.id, tool: id })}
          >
            {TOOLS[id].label}
          </PracticePill>
        ))}
      </div>
      {free ? (
        view
      ) : (
        <ProFeatureGate title={`${label} is included in Pro.`} description={pro}>
          {view}
        </ProFeatureGate>
      )}
    </div>
  );
}
