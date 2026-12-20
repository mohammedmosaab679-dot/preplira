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
    "Sixty volunteers aged 18 to 22 at one university signed consent forms and were randomly assigned to sleep eight hours or four hours. Next morning each tried to recall a list of 40 words studied the evening before. The eight hour group recalled a mean of 27 words (SD 4) and the four hour group a mean of 19 (SD 4). Participants were recruited through campus flyers and received course credit. All slept in the laboratory, where staff woke the four hour group early. Each word list was presented once on a screen at 9 p.m., and recall was tested at 9 a.m. by a scorer who did not know each person’s group. Participants were told they could leave at any time. The researchers noted that the short sleep group also reported feeling more irritable, and that only one night of sleep was studied.",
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
    "Researchers surveyed 500 adults from several regions about weekly exercise and rated mood on a 0 to 50 scale, higher being better. Responses were anonymous. The correlation between weekly exercise hours and mood score was +0.35. Participants were recruited through community notices and an online panel, and ranged in age from 18 to 70. Each reported the hours spent in moderate or vigorous activity during the past seven days and then completed ten mood items, which were summed into the 0 to 50 score. No names or addresses were collected, and participants could skip any item. The researchers cautioned that the survey was completed once, that activity was not measured with devices, and that income and health were not recorded.",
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
    "Forty-eight fifth graders from one school, with parental permission, were randomly assigned to hear praise for effort or praise for intelligence after a puzzle. Each then worked on an unsolvable puzzle. Effort-praised children persisted a median of 9 minutes and intelligence-praised children a median of 6 minutes. Each child was tested individually by the same adult during a school day. After a solvable puzzle, the child heard one scripted sentence of praise chosen by a random number table, then received a puzzle that had no solution and could stop whenever they wished. A second adult, unaware of which praise had been given, timed each child. Afterward every child was told the puzzle could not be solved and then completed an easy one. The researchers noted that persistence was measured only once.",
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
    "Eighty adult volunteers who gave consent completed a proofreading task with their phone either on the desk or in another room, decided by coin flip. The phone-present group found a mean of 14 of 25 errors and the absent group a mean of 18. The difference was statistically significant (p < .05). Participants were debriefed. Participants were recruited through a local newspaper notice and paid for their time. Each was tested alone in the same room with the same two page passage and a ten minute limit. Phones in the desk condition were silenced and placed face down. A research assistant who did not know the condition counted the errors found. At the end, participants rated how often they had thought about their phones, and were told the purpose of the study. The researchers noted that only one kind of task was used.",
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
    "Observers in a public library recorded whether people helped pick up books that a confederate dropped, either when one bystander or five bystanders were nearby. No names were recorded. Help came in 60 percent of one-bystander trials and 22 percent of five-bystander trials across 100 trials each. Trials ran on weekday afternoons over six weeks. The confederate followed the same script, dropping a stack of books near seated or passing adults, and waited fifteen seconds for help. A second researcher seated nearby counted the bystanders and recorded whether anyone picked up a book. The number present was not arranged by the researchers in every trial, since some trials used whoever happened to be there. No one was approached afterward. The researchers noted that busier hours tended to have more people present.",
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
    "Researchers randomly assigned 90 ninth graders to review 40 foreign words either on four separate days or in one session of equal total length. Two weeks later the spaced group recalled 71 percent of the words and the single session group 48 percent.",
    "Over one semester, two biology classes taught by the same teacher covered identical material. One took a short ungraded quiz each week and the other reread its notes for the same time. On a shared final exam the quiz class averaged 9 points higher.",
    "A survey of 800 high school students asked which study habit led to the best results. A majority, 64 percent, chose studying intensively the night before a test, although the survey did not measure any grades.",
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
    "A district moved its high school start from 7:30 to 8:30. In sleep diaries completed by 600 students before and after the change, average nightly sleep on school nights rose by 45 minutes. No comparison district was studied.",
    "In a laboratory study, 50 volunteers aged 15 to 17 completed the same computer attention task at 8 a.m. on one day and 10 a.m. on another, in random order. They made significantly more errors at the earlier time.",
    "Administrative records from one high school showed average daily attendance of 90 percent in the year before it delayed its start and 94 percent in the year after. The school also added a free breakfast program that year.",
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
    "Preschool children who enjoyed drawing were randomly assigned to be promised a prize for drawing or to receive none. Two weeks later, observers recorded that the promised prize group spent less free play time drawing.",
    "A school offered prizes for each book logged during one term. Across 300 students, logged books rose during the program. Three months after the prizes ended, the average had returned to its earlier level.",
    "Sixth grade classes either chose their own books or read assigned titles for eight weeks. On a questionnaire afterward, students who chose reported greater enjoyment of reading than students who were assigned books.",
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
    "Forty adults walked for 20 minutes in a park on one day and along a busy road on another, in random order. Saliva samples showed lower cortisol, a stress hormone, after the park walk than after the road walk.",
    "A survey compared 60 neighborhoods in one city. Residents of neighborhoods with more park space reported knowing and visiting more neighbors, after the researchers accounted for differences in average household income.",
    "Among 2,000 adults surveyed, those living within 300 meters of a park reported exercising on more days per week than those living farther away. The researchers noted that active people may choose to live near parks.",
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
    "Blindfolded volunteers pulled a rope either alone or while believing several others were pulling with them, although they were in fact alone each time. A gauge showed weaker pulls when they believed others were helping.",
    "Teachers randomly assigned 40 student teams to receive one shared grade or separate grades for named roles. Teams with separate graded roles completed more of the project’s required tasks by the deadline.",
    "In interviews with 120 students who had worked in groups for a shared grade, most said that one or two members had usually done the majority of the work while others contributed little.",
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
