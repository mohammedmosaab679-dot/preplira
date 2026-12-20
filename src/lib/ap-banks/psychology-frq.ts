import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];

function add(
  part: string,
  title: string,
  paragraphs: string[],
  tasks: [label: string, prompt: string, points: string[], sample: string][],
) {
  const id = `psy-frq-${frq.length + 1}`;
  frq.push({
    id,
    title,
    part,
    skill: part,
    stimulus: { id, title, paragraphs },
    parts: tasks.map(([label, prompt, points, sample]) => ({
      label,
      prompt,
      guide: points.map((p) => `1 point: ${p}`),
      sample,
    })),
  });
}

type Study = {
  title: string;
  summary: string;
  method: [string, string];
  variable: [string, string];
  statistic: [string, string, string];
  ethics: [string, string];
  general: [string, string];
  argument: [string, string, string];
};

function article(s: Study) {
  add(
    "Article Analysis Question",
    s.title,
    [`${s.summary} Study invented for Preplira practice.`],
    [
      [
        "A",
        "Identify the research method used in the study.",
        [`Identifies ${s.method[0]}.`],
        s.method[1],
      ],
      [
        "B",
        `State the operational definition of ${s.variable[0]}.`,
        ["Gives the measurable definition used in the study."],
        s.variable[1],
      ],
      [
        "C",
        `Describe what ${s.statistic[0]} indicates in this study.`,
        [`Explains that ${s.statistic[1]}.`],
        s.statistic[2],
      ],
      [
        "D",
        "Identify one ethical guideline the researchers applied.",
        [`Identifies ${s.ethics[0]}.`],
        s.ethics[1],
      ],
      [
        "E",
        "Explain the extent to which the findings can be generalized, using specific evidence.",
        [`Explains a limit or strength based on ${s.general[0]}.`],
        s.general[1],
      ],
      [
        "F",
        `Explain how the results support or refute this claim: ${s.argument[0]}`,
        [
          "Takes a position consistent with the results.",
          "Supports it with evidence from the study and links it to a psychological concept.",
        ],
        `${s.argument[1]} ${s.argument[2]}`,
      ],
    ],
  );
}

article({
  title: "Sleep and word recall",
  summary:
    "Sixty volunteers aged 18 to 22 at one university signed consent forms and were randomly assigned to sleep eight hours or four hours. Next morning each tried to recall a list of 40 words studied the evening before. The eight hour group recalled a mean of 27 words (SD 4) and the four hour group a mean of 19 (SD 4).",
  method: [
    "an experiment",
    "It is an experiment, because participants were randomly assigned to conditions.",
  ],
  variable: [
    "memory",
    "Memory was defined as the number of the 40 studied words a participant recalled.",
  ],
  statistic: [
    "the standard deviation of 4",
    "scores typically varied about four words from the group mean",
    "Recall scores in each group usually fell about four words from that group’s average.",
  ],
  ethics: ["informed consent", "The volunteers signed consent forms before taking part."],
  general: [
    "the sample of young university students",
    "Results may not apply to older adults or children because every participant was aged 18 to 22 at one university.",
  ],
  argument: [
    "sleep helps consolidate new memories.",
    "The results support the claim.",
    "Participants who slept longer recalled eight more words on average, consistent with consolidation during sleep.",
  ],
});
article({
  title: "Exercise and reported mood",
  summary:
    "Researchers surveyed 500 adults from several regions about weekly exercise and rated mood on a 0 to 50 scale, higher being better. Responses were anonymous. The correlation between weekly exercise hours and mood score was +0.35.",
  method: [
    "a correlational study",
    "It is a correlational study, since no variable was manipulated.",
  ],
  variable: ["mood", "Mood was defined as a participant’s score on the 0 to 50 scale."],
  statistic: [
    "the correlation of +0.35",
    "there is a positive relationship of modest strength",
    "People reporting more exercise tended to report better mood, though the relationship is modest.",
  ],
  ethics: [
    "confidentiality through anonymous responses",
    "The survey answers were collected anonymously, which protected each participant’s privacy.",
  ],
  general: [
    "a large sample from several regions that relied on self-report",
    "The broad sample helps generalization, but self-reports may be inaccurate and volunteers may differ from others.",
  ],
  argument: [
    "exercising causes people to feel happier.",
    "The results do not establish this claim.",
    "A correlation cannot show cause; better mood could lead to more exercise, or health could influence both.",
  ],
});
article({
  title: "Praise and persistence",
  summary:
    "Forty-eight fifth graders from one school, with parental permission, were randomly assigned to hear praise for effort or praise for intelligence after a puzzle. Each then worked on an unsolvable puzzle. Effort-praised children persisted a median of 9 minutes and intelligence-praised children a median of 6 minutes.",
  method: ["an experiment", "This is an experiment with random assignment to two kinds of praise."],
  variable: [
    "persistence",
    "Persistence was the number of minutes a child worked on the unsolvable puzzle.",
  ],
  statistic: [
    "the median of 9 minutes",
    "half of the effort group persisted longer than nine minutes and half less",
    "Nine minutes is the middle persistence time in the effort-praised group.",
  ],
  ethics: [
    "parental permission for minors",
    "The researchers obtained permission from parents before testing children.",
  ],
  general: [
    "a small sample of one age group at one school",
    "The findings may not extend to other ages or schools, since all were fifth graders from one school.",
  ],
  argument: [
    "the kind of praise children receive affects how long they keep trying.",
    "The results support the claim.",
    "Random assignment and the three minute gap suggest effort praise increased persistence, consistent with a growth mindset.",
  ],
});
article({
  title: "Phones and attention",
  summary:
    "Eighty adult volunteers who gave consent completed a proofreading task with their phone either on the desk or in another room, decided by coin flip. The phone-present group found a mean of 14 of 25 errors and the absent group a mean of 18. The difference was statistically significant (p < .05). Participants were debriefed.",
  method: [
    "an experiment",
    "It is an experiment because a coin flip assigned participants to conditions.",
  ],
  variable: [
    "attention",
    "Attention was measured as the number of the 25 errors a participant found.",
  ],
  statistic: [
    "p < .05",
    "a difference this large would be unlikely if chance alone were at work",
    "The gap between the groups is unlikely to have occurred by chance.",
  ],
  ethics: ["debriefing", "Participants were debriefed about the study after completing it."],
  general: [
    "adult volunteers doing a proofreading task",
    "The effect may differ for other tasks or for people who did not volunteer.",
  ],
  argument: [
    "a nearby phone divides attention even when unused.",
    "The results support the claim.",
    "The phone-present group found four fewer errors, consistent with limited attentional resources.",
  ],
});
article({
  title: "Waiting room kindness",
  summary:
    "Observers in a public library recorded whether people helped pick up books that a confederate dropped, either when one bystander or five bystanders were nearby. No names were recorded. Help came in 60 percent of one-bystander trials and 22 percent of five-bystander trials across 100 trials each.",
  method: [
    "a field experiment",
    "It is a field experiment, with the number of bystanders varied in a natural setting.",
  ],
  variable: ["helping", "Helping was defined as a bystander picking up the dropped books."],
  statistic: [
    "the 22 percent figure",
    "help occurred in 22 of every 100 five-bystander trials",
    "In only about one in five trials with five people did anyone help.",
  ],
  ethics: [
    "protection of privacy by recording no names",
    "No identifying information was collected about the people observed.",
  ],
  general: [
    "one library setting and one kind of small emergency",
    "Results may not apply to serious emergencies or other places.",
  ],
  argument: [
    "the presence of others reduces an individual’s likelihood of helping.",
    "The results support the claim.",
    "Helping fell sharply with more bystanders, consistent with diffusion of responsibility.",
  ],
});

type Evidence = {
  title: string;
  question: string;
  sources: [string, string, string];
  claim: string;
  first: [string, string];
  second: [string, string];
};

function evidence(e: Evidence) {
  add(
    "Evidence-Based Question",
    e.title,
    e.sources.map((s, i) => `Source ${i + 1}: ${s} (Invented for Preplira practice.)`),
    [
      [
        "A",
        `Propose a specific, defensible claim that answers: ${e.question}`,
        ["States a defensible claim that answers the question."],
        e.claim,
      ],
      [
        "B(i)",
        "Support your claim with one piece of evidence from a source, citing it.",
        ["Gives accurate, relevant evidence from a cited source."],
        e.first[0],
      ],
      [
        "B(ii)",
        "Explain how that evidence supports your claim, using a psychological concept.",
        ["Names a relevant concept.", "Applies it to link the evidence to the claim."],
        e.first[1],
      ],
      [
        "C(i)",
        "Support your claim with a second piece of evidence from a different source.",
        ["Gives accurate, relevant evidence from a different cited source."],
        e.second[0],
      ],
      [
        "C(ii)",
        "Explain the second evidence using a different psychological concept.",
        ["Names a different concept.", "Applies it to link the evidence to the claim."],
        e.second[1],
      ],
    ],
  );
}

evidence({
  title: "Spacing study sessions",
  question: "Should schools encourage students to spread out their study?",
  sources: [
    "Students who reviewed vocabulary on four days recalled 71 percent; those who studied once for the same total time recalled 48 percent.",
    "A class that took weekly low-stakes quizzes scored 9 points higher on the final than a class that reread notes.",
    "A survey found that 64 percent of students believe cramming works best.",
  ],
  claim: "Schools should encourage spaced study because it produces better long-term retention.",
  first: [
    "Source 1 shows 71 percent recall with spaced review against 48 percent with one session.",
    "The spacing effect explains this: returning to material after delays strengthens long-term memory.",
  ],
  second: [
    "Source 2 shows weekly quizzes raised final scores by 9 points.",
    "The testing effect means that retrieving information strengthens memory more than rereading it.",
  ],
});
evidence({
  title: "Later school start times",
  question: "Should high schools start later in the morning?",
  sources: [
    "After a district delayed its start by an hour, students reported 45 more minutes of sleep each night.",
    "Teenagers tested at 8 a.m. made more reaction time errors than at 10 a.m.",
    "Attendance rose from 90 percent to 94 percent in the year after a later start.",
  ],
  claim: "High schools should start later because it improves adolescents’ sleep and functioning.",
  first: [
    "Source 1 reports 45 more minutes of sleep after the later start.",
    "Adolescent circadian rhythms shift later, so a later start fits their natural sleep timing.",
  ],
  second: [
    "Source 2 reports more errors at 8 a.m. than at 10 a.m.",
    "Sleep deprivation reduces attention, which slows and disrupts responses early in the day.",
  ],
});
evidence({
  title: "Rewards for reading",
  question: "Should schools pay students for each book they read?",
  sources: [
    "Children who received prizes for drawing later drew less in free time than children who received none.",
    "A reading program with prizes raised books logged during the program but not three months after it ended.",
    "Students who chose their own books reported greater enjoyment than students assigned titles.",
  ],
  claim:
    "Schools should not rely on payments for reading because the gains do not last and interest can suffer.",
  first: [
    "Source 1 shows rewarded children drew less afterward.",
    "The overjustification effect occurs when outside rewards weaken intrinsic motivation.",
  ],
  second: [
    "Source 2 shows logged books did not stay high after prizes ended.",
    "Extinction explains that behavior maintained by reinforcement declines when the reinforcement stops.",
  ],
});
evidence({
  title: "Green space and stress",
  question: "Should cities add more parks to improve residents’ health?",
  sources: [
    "After a 20 minute park walk, participants’ stress hormone levels were lower than after a walk beside traffic.",
    "Neighborhoods with more parks have residents who report more friendships with neighbors.",
    "A survey found that residents within 300 meters of a park exercise more often.",
  ],
  claim: "Cities should add parks because access to them is likely to benefit health.",
  first: [
    "Source 1 shows lower stress hormones after the park walk.",
    "Lower cortisol reflects reduced activation of the body’s stress response.",
  ],
  second: [
    "Source 2 links parks with more neighborly friendships.",
    "Social support buffers stress and is associated with better health.",
  ],
});
evidence({
  title: "Group work in class",
  question: "Should teachers grade group projects with individual accountability?",
  sources: [
    "In a rope pulling task, individuals pulled less hard when they believed others were pulling too.",
    "Teams whose members had separate graded roles completed more of their tasks than teams given one shared grade.",
    "Students working in groups with shared grades reported that one or two members often did most of the work.",
  ],
  claim: "Teachers should include individual accountability so that every member contributes.",
  first: [
    "Source 1 shows individuals exert less effort in a group.",
    "Social loafing occurs when personal effort cannot be identified.",
  ],
  second: [
    "Source 2 shows separate roles led to more completed tasks.",
    "Diffusion of responsibility falls when each person is clearly answerable for a part.",
  ],
});

export const PSYCHOLOGY_FRQ: Partial<ApBank> = { frq };
