/** Free teacher Hub allowance, shared over a rolling 24-hour window. */
export const AI_DAILY_LIMIT = 10;
/** Shared across student Pro AI tools for each subscription billing period. */
export const AI_MONTHLY_LIMIT = 30;
/** Free plan: AI chatbot allowance per UTC calendar month. */
export const FREE_AI_MONTHLY_LIMIT = 20;
/**
 * Free plan, whole site: units of free chatbot use per UTC day, shared by every free account.
 * Keeps the OpenAI bill predictable if free use spikes; Pro is not affected. The Worker
 * variable FREE_AI_DAILY_SITE_LIMIT overrides it without a code change.
 */
export const FREE_AI_DAILY_SITE_LIMIT = 100;

/** A chat with a long history sends more to the model, so it uses two units instead of one. */
export function chatCost(messages: { content: string }[]) {
  const characters = messages.reduce((total, message) => total + message.content.length, 0);
  return messages.length > 6 || characters > 3000 ? 2 : 1;
}

/** Pro-only AI tools, each with its own message for students without Pro. */
export const PRO_ONLY_TOOL_MESSAGES: Record<string, string> = {
  "mistake-lab":
    "Mistake Lab is part of Pro. Upgrade to turn the questions you miss into targeted practice drills.",
  "review-plan":
    "Your AI study plan is part of Pro. Upgrade to get a weekly plan built from your own results.",
  "diagnostic-analysis":
    "AI diagnostic analysis is part of Pro. Upgrade to see which skills your diagnostic says to work on first.",
  "question-assistant":
    "The Question Assistant is part of Pro. Upgrade to ask the AI about any practice question and your answer.",
  "ap-grader":
    "AI grading of free-response answers is part of Pro. Upgrade to have your AP answers scored against the guidelines.",
  "track-tutor":
    "The ACT and AP tutor is part of Pro. Upgrade to have the AI explain any question you missed.",
  "pdf-exam":
    "Turning a PDF into a digital exam is part of Pro. Upgrade to practice your own papers with real timing and review.",
};
