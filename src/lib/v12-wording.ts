import type { ExamQuestion } from "./exam-bank";
import type { RwType } from "./realism-audit";

/**
 * Wording for realism v12. Older questions keep their content and answers but use the standard SAT
 * phrasing, and the weakest ones are retired. Earlier versions are not affected.
 */

/** Paraphrased classics and fables, padded vocabulary items, and early untyped items. */
export const retiredInV12 = (q: ExamQuestion, type: RwType) =>
  /^reviewed-rw-source-.*-reading/.test(q.id) ||
  /^public-rw-/.test(q.id) ||
  /^reviewed-rw-(walton|raveloe|buck-snow|baronetage|nesbit|walden)/.test(q.id) ||
  /^rw-vocabulary-/.test(q.id) ||
  (/^rw-q-/.test(q.id) && ["structure", "central", "evidence-text"].includes(type));

const CONVENTIONS =
  "Which choice completes the text so that it conforms to the conventions of Standard English?";
const TRANSITION = "Which choice completes the text with the most logical transition?";
const WORD = "Which choice completes the text with the most logical and precise word or phrase?";
const EFFECTIVE =
  "Which choice most effectively uses relevant information from the notes to accomplish this goal?";
const GOALS: Record<string, string> = {
  emphasizes: "emphasize",
  explains: "explain",
  warns: "warn",
  presents: "present",
};

function stem(prompt: string, type: RwType) {
  if (type === "boundaries" || type === "form") return CONVENTIONS;
  if (type === "transition") return TRANSITION;
  if (type === "words" && /most logical and precise word/.test(prompt)) return WORD;
  let text = prompt.replace(/\bthe passage\b/g, "the text").replace(/\bThe passage\b/g, "The text");
  if (type === "synthesis") {
    const best = /^Which choice best (emphasizes|explains|warns|presents) (.+)\?$/.exec(text);
    if (best) return `The student wants to ${GOALS[best[1]!]} ${best[2]}. ${EFFECTIVE}`;
    const contrast = /^Which choice best uses the notes to (.+)\?$/.exec(text);
    if (contrast) return `The student wants to ${contrast[1]}. ${EFFECTIVE}`;
    return text.replace(/Which choice best (uses the notes|accomplishes this goal)\?/, EFFECTIVE);
  }
  if (/^(Which choice best states|What is) the main idea( of the (text|passage))?\?$/.test(text))
    return "Which choice best states the main idea of the text?";
  if (/^(Which choice best states|What is) the central (idea|development).*\?$/.test(text))
    return "Which choice best states the main idea of the text?";
  if (/^What is the main purpose of the text\?$/.test(text))
    return "Which choice best states the main purpose of the text?";
  if (/^Which choice best describes the (overall )?structure( of the text)?\?$/.test(text))
    return "Which choice best describes the overall structure of the text?";
  let m = /^What is the (?:main )?function of (.+?)(?: in the text)?\?$/.exec(text);
  m ??= /^What function does (.+?) serve(?: in the text)?\?$/.exec(text);
  m ??= /^What role does (.+?) (?:play|serve)(?: in the text)?\?$/.exec(text);
  m ??= /^What is the role of (.+?)(?: in the text)?\?$/.exec(text);
  if (m)
    return / in the account /.test(m[1]!)
      ? `Which choice best describes the role of ${m[1]}?`
      : `Which choice best describes the function of ${m[1]} in the text as a whole?`;
  m = /^What is the main purpose of (.+)\?$/.exec(text);
  if (m) return `Which choice best states the main purpose of ${m[1]}?`;
  m = /^What does (.+) primarily (?:accomplish|illustrate)\?$/.exec(text);
  if (m) return `Which choice best describes the function of ${m[1]} in the text as a whole?`;
  m = /^Which inference about (.+) is best supported.*\?$/.exec(text);
  if (m) return `Based on the text, what is most likely true about ${m[1]}?`;
  if (
    !/underlined/.test(text) &&
    /^Which (inference|conclusion|statement|claim) is (best|most strongly|most directly) supported/.test(
      text,
    )
  )
    return "Which choice is most strongly supported by the information in the text?";
  if (/^Which statement follows most logically from the findings\?$/.test(text))
    return "Which choice is most strongly supported by the information in the text?";
  text = text.replace(
    /^Which (additional |experimental )?(finding|result|observation|discovery|evidence)( from [^,?]*?)? would\b/,
    (_, extra = "", noun, source = "") => `Which ${extra}${noun}${source}, if true, would`,
  );
  if (type === "cross-text" && /^How would/.test(text))
    text = `Based on the texts, ${text[0]!.toLowerCase()}${text.slice(1)}`;
  return text;
}

/** Standard wording for one question; the answer and the meaning of every choice stay the same. */
export function standardWording(q: ExamQuestion, type: RwType): ExamQuestion {
  let passage = q.passage.replace(/_{3,}/g, "___");
  let choices = q.choices;
  if (type === "transition" && choices.every((c) => /^[\p{L}’' ]+$/u.test(c))) {
    // The comma after a transition belongs to the choices, as on the real test.
    if (/___,/.test(passage)) {
      passage = passage.replace("___,", "___");
      choices = choices.map((c) => `${c},`);
    }
  }
  if (type === "synthesis")
    passage = passage.replace(
      /^(A student took these notes:|A student researching (.+?) records these notes:|Notes:)/,
      (_, _all, topic) =>
        `While researching ${topic ?? "a topic"}, a student has taken the following notes:`,
    );
  passage = passage.replace(
    /^The following text is adapted from an original (short story|novel)\. /,
    "",
  );
  return { ...q, passage, choices, prompt: stem(q.prompt, type) };
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** Math wording: reduced ratios, thousands separators and one clear setup for a confusing problem. */
export function mathWordingV12(q: ExamQuestion): ExamQuestion {
  const tidy = (text: string) =>
    text
      .replace(
        /\$(\d{4,6})(?![\d,])(?!\.\d{3})/g,
        (_, n) => `$${Number(n).toLocaleString("en-US")}`,
      )
      .replace(/\bratio (\d+):(\d+)\b/g, (all, a, b) => {
        const k = gcd(Number(a), Number(b));
        return k > 1 ? `ratio ${Number(a) / k}:${Number(b) / k}` : all;
      })
      .replace(/(^| )(\d{1,2})\/(\d{1,2})(?= (?:of|units apart))/g, (all, lead, a, b) => {
        const k = gcd(Number(a), Number(b));
        if (k < 2) return all;
        return Number(b) === k
          ? `${lead}${Number(a) / k}`
          : `${lead}${Number(a) / k}/${Number(b) / k}`;
      })
      .replace(/\bwill be 2 times as old\b/g, "will be twice as old")
      .replace(/\b2 times as (old|long|much|many)\b/g, "twice as $1");
  let prompt = q.prompt;
  const machines =
    /^Machine A already processed (\d+) parts and processes (\d+) more per minute\. Machine B already processed \d+ parts and processes \d+ more per minute\. How many minutes elapse before B has processed exactly twice as many parts as A if B instead starts with (\d+) parts and processes (\d+) more per minute\?$/.exec(
      prompt,
    );
  if (machines)
    prompt = `Machine A has already processed ${machines[1]} parts and processes ${machines[2]} more each minute. Machine B has already processed ${machines[3]} parts and processes ${machines[4]} more each minute. After how many minutes will machine B have processed exactly twice as many parts in total as machine A?`;
  return { ...q, prompt: tidy(prompt), explanation: tidy(q.explanation) };
}
/** Families outside the public SAT content, left out of v12. */
export const OUT_OF_SCOPE_V12 = new Set([
  "v9-affine-addition-identity",
  "v9-replaced-observation-spread",
]);
