import { formatMathNotation } from "@/components/MathNotation";
import type { ExamQuestion } from "@/lib/exam-bank";
import { wrongChoiceReason } from "@/lib/choice-review";

export function ChoiceReview({
  question,
  picked,
}: {
  question: ExamQuestion;
  picked: string | undefined;
}) {
  const correct = Number(question.answer);
  const render = (text: string) => (question.section === "math" ? formatMathNotation(text) : text);
  return (
    <section className="mt-4 border-t border-line pt-3">
      <h3 className="text-sm font-semibold">Match the Mistake</h3>
      <ul className="mt-2 space-y-2 text-sm">
        {question.choices.map((choice, index) => (
          <li key={index} className="rounded-lg border border-line px-3 py-2">
            <p>
              <strong>{"ABCD"[index]}. </strong>
              {render(choice)}
              {index === correct && <span className="ml-2 font-semibold text-moss">Correct</span>}
              {picked === String(index) && (
                <span className="ml-2 text-xs text-muted-foreground">Your choice</span>
              )}
            </p>
            {index !== correct && (
              <p className="mt-1 text-xs text-muted-foreground">
                {render(wrongChoiceReason(question, index) ?? "")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
