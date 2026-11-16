export type Option = {
  text: string;
  why: string;
};

export type Question = {
  passage: string;
  question: string;
  options: Option[];
  answer: number;
  skill: string;
};

export const QUESTIONS: Question[] = [
  {
    skill: "Standard English",
    passage:
      "The museum's new exhibit features artifacts from ancient Egypt, Greece, and ___ piece is accompanied by a detailed description.",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      {
        text: "Rome, each",
        why: "Wrong — a comma alone can't join two complete sentences. That's a comma splice, the most-tested boundary error.",
      },
      {
        text: "Rome; each",
        why: "Correct — both sides are complete sentences, and a semicolon is exactly the boundary that joins two independent clauses.",
      },
      {
        text: "Rome each",
        why: "Wrong — with no punctuation at all, the two sentences crash into each other (a run-on).",
      },
      {
        text: "Rome and each",
        why: "Wrong — both sides are independent clauses, so a coordinating conjunction such as 'and' needs a comma before it here.",
      },
    ],
    answer: 1,
  },
  {
    skill: "Craft & Structure",
    passage:
      "Biologist Lena Ortiz was skeptical of the new hypothesis at first, but after replicating the experiment three times with identical results, she became one of its most vocal advocates.",
    question:
      "Which choice best describes the function of the phrase 'most vocal advocates'?",
    options: [
      {
        text: "It emphasizes how completely Ortiz's position changed",
        why: "Correct — the passage sets up 'skeptical at first' and this phrase lands the reversal: from doubter to outspoken supporter.",
      },
      {
        text: "It suggests Ortiz was always supportive",
        why: "Wrong — it contradicts 'skeptical… at first.' Trap answers often flatten a change the text explicitly describes.",
      },
      {
        text: "It questions the validity of the experiment",
        why: "Wrong — nothing in the phrase casts doubt on the experiment; her advocacy comes from replicating it successfully.",
      },
      {
        text: "It introduces a counterargument",
        why: "Wrong — no opposing view is introduced; the phrase completes Ortiz's own transformation.",
      },
    ],
    answer: 0,
  },
  {
    skill: "Information & Ideas",
    passage:
      "In a study of urban trees, maples in park settings grew 40% faster than maples planted along streets, even though both received the same average rainfall.",
    question: "Which choice best states the main idea of the text?",
    options: [
      {
        text: "Maples require more rainfall than other urban trees",
        why: "Wrong — rainfall is ruled out ('the same average rainfall'), and no other tree species are compared.",
      },
      {
        text: "Street maples grow faster because of reflected heat",
        why: "Wrong — backwards on two counts: the park maples grew faster, and heat is never mentioned. Don't import outside facts.",
      },
      {
        text: "Growing conditions besides rainfall affected the maples' growth rates",
        why: "Correct — same rainfall, different growth, so something else about the settings drove the difference. It's the only choice fully supported.",
      },
      {
        text: "Park maples are a different species than street maples",
        why: "Wrong — the text calls both 'maples' and never suggests different species. This invents a detail.",
      },
    ],
    answer: 2,
  },
  {
    skill: "Standard English",
    passage:
      "The committee reviewed the proposals ___ selecting the design that balanced cost with durability.",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      {
        text: "carefully; ultimately",
        why: "Wrong — a semicolon needs a complete sentence after it, but 'ultimately selecting…' is a fragment with no subject.",
      },
      {
        text: "carefully, ultimately",
        why: "Correct — 'ultimately selecting…' is a participial phrase, and a comma is the right way to attach it to the main clause.",
      },
      {
        text: "carefully ultimately",
        why: "Wrong — the phrase needs punctuation to separate it from the main clause; without a comma it reads as a jumble.",
      },
      {
        text: "carefully. Ultimately",
        why: "Wrong — splitting here leaves 'Ultimately selecting the design…' as a sentence fragment with no subject.",
      },
    ],
    answer: 1,
  },
  {
    skill: "Words in Context",
    passage:
      "Though the critic's review was largely positive, her ______ remarks about the film's pacing suggested she found it sluggish.",
    question: "Which choice completes the text with the most logical and precise word?",
    options: [
      {
        text: "effusive",
        why: "Wrong — 'effusive' means overflowing with praise, which clashes with 'found it sluggish.'",
      },
      {
        text: "tepid",
        why: "Correct — 'tepid' means lukewarm, unenthusiastic. It fits the contrast: positive overall, but lukewarm about the pacing.",
      },
      {
        text: "glowing",
        why: "Wrong — 'glowing' is strongly positive, the opposite of what 'sluggish' implies. The word 'though' demands a contrast.",
      },
      {
        text: "candid",
        why: "Wrong — 'candid' means honest or frank; it doesn't signal criticism, so it doesn't explain why she found the pacing sluggish.",
      },
    ],
    answer: 1,
  },
  {
    skill: "Craft & Structure",
    passage:
      "Text 1: Rain gardens reduce runoff by absorbing stormwater where it falls. Text 2: While rain gardens help, engineered wetlands process far greater volumes of water during major storms.",
    question: "Based on the texts, how would the author of Text 2 most likely respond to Text 1?",
    options: [
      {
        text: "By agreeing that rain gardens are the best solution",
        why: "Wrong — 'while rain gardens help' is a concession, not an endorsement; the author immediately one-ups them with wetlands.",
      },
      {
        text: "By noting that rain gardens have limited capacity compared to wetlands",
        why: "Correct — Text 2 concedes rain gardens help but points out wetlands handle 'far greater volumes' — a capacity limitation.",
      },
      {
        text: "By arguing that stormwater cannot be managed",
        why: "Wrong — too extreme; the author offers wetlands as a better management tool, not a claim that management is impossible.",
      },
      {
        text: "By claiming rain gardens increase runoff",
        why: "Wrong — the opposite of what both texts say; rain gardens reduce runoff, just less than wetlands.",
      },
    ],
    answer: 1,
  },
];

