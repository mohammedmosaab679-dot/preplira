import type { ExamQuestion } from "./exam-bank";
import { ALL_QUESTIONS } from "./question-bank";

const normalize = (text: string) => text.normalize("NFC").trim().replace(/\s+/g, " ");
const readingKey = (passage: string, prompt: string) =>
  normalize(passage) + "\n" + normalize(prompt);
const rationales = new Map(
  ALL_QUESTIONS.map((item) => [readingKey(item.passage, item.question), item.options]),
);

function numeric(text: string) {
  const raw = text.trim().replaceAll(",", "").replaceAll("−", "-");
  if (!/^-?\d+(\.\d+)?(?:\/-?\d+(?:\.\d+)?)?$/.test(raw)) return NaN;
  const [top = "", bottom = "1"] = raw.split("/");
  return Number(top) / Number(bottom);
}

export function wrongChoiceReason(question: ExamQuestion, index: number) {
  const choice = question.choices[index];
  const correct = question.choices[Number(question.answer)];
  if (choice === undefined || correct === undefined || index === Number(question.answer))
    return undefined;
  const authored = rationales
    .get(readingKey(question.passage, question.prompt))
    ?.find((option) => normalize(option.text) === normalize(choice));
  if (authored?.why) return authored.why;
  if (question.section === "math") {
    const [picked, target] = [numeric(choice), numeric(correct)];
    if (Number.isFinite(picked) && Number.isFinite(target) && target !== 0) {
      if (/\bdiameter\b/i.test(question.prompt) && picked * 2 === target)
        return "This is half the required diameter. Check whether you stopped at the radius.";
      if (/\bradius\b/i.test(question.prompt) && picked === target * 2)
        return "This is twice the required radius. Check whether you used the diameter.";
      if (picked === -target)
        return "This has the correct magnitude but the opposite sign. Check where the sign changes.";
      if (/\bpercent\b/i.test(question.prompt) && Math.abs(picked * 100 - target) < 0.000001)
        return "This is the decimal form of the required percent. Multiply by 100 to express it as a percent.";
    }
    return "Compare this value with the calculation below and check which step gives a different result.";
  }
  return "Compare this wording with the evidence or rule in the explanation below.";
}
