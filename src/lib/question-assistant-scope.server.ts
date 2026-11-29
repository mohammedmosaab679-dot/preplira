export const SAT_ONLY_MESSAGE =
  "I can help with SAT Math, Reading and Writing, and SAT-related Desmos questions. Please send a SAT practice question or a question about one of those skills.";

export function asksForProgramming(question: string, work: string) {
  const text = `${question}\n${work}`;
  // A reading passage can discuss programming without asking us to program.
  if (
    /\b(?:which choice|which statement|most nearly means|best describes|best supported|standard english)\b/i.test(
      question,
    ) &&
    !/^\s*(?:please\s+)?(?:write|create|generate|build|develop|debug|implement|execute|run|provide|give|make)\b/i.test(
      question,
    )
  )
    return false;
  return (
    /\b(?:write|create|generate|build|develop|debug|implement|execute|run|provide|give|make)\b[^.!?\n]{0,100}\b(?:python|javascript|typescript|html|css|sql|script|code|website|app|program|bot)\b/i.test(
      text,
    ) ||
    /\b(?:python|javascript|typescript|java|c\+\+)\s+(?:script|program)\s+(?:please|for me|that|to)\b/i.test(
      text,
    )
  );
}

export function containsProgrammingOutput(value: unknown): boolean {
  if (typeof value === "string")
    return /```|\b(?:def\s+\w+\s*\(|console\.log\s*\(|print\s*\(|(?:const|let|var)\s+\w+\s*=|import\s+(?:\w+\s+from|numpy|pandas|os\b|sys\b)|SELECT\s+.+\s+FROM\s+|CREATE\s+TABLE\s+)|<script\b|<!doctype\b/i.test(
      value,
    );
  if (Array.isArray(value)) return value.some(containsProgrammingOutput);
  if (value && typeof value === "object")
    return Object.values(value).some(containsProgrammingOutput);
  return false;
}
