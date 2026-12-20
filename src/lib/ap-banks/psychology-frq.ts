import type { ApBank, ApFrq, ApFrqPart } from "../ap-forms";

/*
 * AP Psychology free response in the two formats of the exam: the article analysis question
 * (read a short research summary, then identify its design, variables, and results) and the
 * evidence-based question (use concepts from the course to build an argument from evidence).
 * Every study below is invented for Preplira practice; the numbers are not real results.
 */

type Part = [prompt: string, guide: string, sample: string];

const mkParts = (parts: Part[]): ApFrqPart[] =>
  parts.map(([prompt, guide, sample], i) => ({
    label: String.fromCharCode(65 + i),
    prompt,
    guide: [`1 point: ${guide}`],
    sample,
  }));

function article(id: string, title: string, summary: string, parts: Part[]): ApFrq {
  return {
    id: `psy-frq-${id}`,
    skill: "Article analysis",
    title,
    intro: `${summary} (This study was written for Preplira practice; the results are invented.)`,
    parts: mkParts(parts),
  };
}

function evidence(id: string, title: string, scenario: string, parts: Part[]): ApFrq {
  return {
    id: `psy-frq-${id}`,
    skill: "Evidence-based question",
    title,
    intro: scenario,
    parts: mkParts(parts),
  };
}

const ARTICLES: ApFrq[] = [
  article(
    "sleep-memory",
    "Sleep and recall of word lists",
    "Researchers wanted to know whether sleeping after learning affects memory. They recruited 80 college students and randomly assigned half to sleep for eight hours after studying 40 word pairs and half to stay awake for eight hours. Both groups were then tested on recall of the pairs. Students who slept recalled an average of 31 pairs, and students who stayed awake recalled 23 pairs. The researchers concluded that sleep helps consolidate memory.",
    [
      [
        "Identify the research method used in the study.",
        "Identifies an experiment.",
        "An experiment, because participants were randomly assigned to conditions that the researchers manipulated.",
      ],
      [
        "Identify the independent variable and the dependent variable.",
        "Identifies sleep versus staying awake as the independent variable and the number of pairs recalled as the dependent variable.",
        "The independent variable is whether the students slept, and the dependent variable is the number of word pairs recalled.",
      ],
      [
        "Explain how random assignment strengthens the conclusion of the study.",
        "Explains that random assignment makes the groups equivalent at the start, so differences are attributed to the independent variable.",
        "Random assignment spreads individual differences evenly across the groups, so the difference in recall is more likely caused by sleep.",
      ],
      [
        "Describe the results of the study.",
        "Describes that the sleep group recalled more pairs (31) than the awake group (23).",
        "Students who slept recalled more word pairs, 31 on average, than students who stayed awake, who recalled 23.",
      ],
      [
        "Explain one limitation of the study that limits generalization of the results.",
        "Explains a limitation such as use of college students only, a single type of task, or artificial laboratory conditions.",
        "Only college students were studied, so the results may not apply to children or older adults.",
      ],
      [
        "Explain how the hippocampus is related to the conclusion that sleep helps consolidate memory.",
        "Explains that the hippocampus is involved in forming and consolidating new explicit memories.",
        "The hippocampus helps transfer new explicit memories into long-term storage, and sleep may support that process.",
      ],
      [
        "Describe one ethical consideration the researchers would need to address in this study.",
        "Describes informed consent, the right to withdraw, confidentiality, or safe conditions for sleep deprivation.",
        "The students must give informed consent and be allowed to withdraw, since staying awake for eight hours may be unpleasant.",
      ],
    ],
  ),
  article(
    "praise-motivation",
    "Rewards and children’s drawing",
    "Researchers observed 60 preschool children who enjoyed drawing. Children were randomly assigned to one of three conditions: a group promised a certificate for drawing, a group given an unexpected certificate after drawing, and a group given no reward. Two weeks later, the researchers secretly watched how much time the children spent drawing during free play. The group promised a certificate spent an average of 5 minutes drawing, the unexpected-certificate group spent 12 minutes, and the no-reward group spent 13 minutes.",
    [
      [
        "Identify the operational definition of interest in drawing used in this study.",
        "Identifies the amount of time spent drawing during free play.",
        "Interest was operationally defined as the minutes spent drawing in free play.",
      ],
      [
        "Identify the independent variable and the dependent variable.",
        "Identifies the type of reward condition as the independent variable and time spent drawing as the dependent variable.",
        "The independent variable is the reward condition, and the dependent variable is the time spent drawing.",
      ],
      [
        "Explain the purpose of the no-reward group.",
        "Explains that it is a control group providing a baseline for comparison.",
        "The no-reward group shows how much children draw without any reward, so the effects of the other conditions can be compared against it.",
      ],
      [
        "Describe the results of the study.",
        "Describes that the promised-reward group drew far less than the other two groups, which were similar.",
        "The promised-certificate group drew least, at 5 minutes, while the unexpected-reward and no-reward groups drew about 12 and 13 minutes.",
      ],
      [
        "Explain the results using the concept of intrinsic motivation or the overjustification effect.",
        "Explains that a promised reward shifts attention to the reward and reduces intrinsic interest.",
        "Promising a reward for a task already enjoyed made the reward the reason for drawing, which reduced intrinsic motivation, as predicted by the overjustification effect.",
      ],
      [
        "Explain why the researchers watched the children secretly.",
        "Explains that secret observation reduces demand characteristics or reactivity.",
        "If the children knew they were watched, they might change their behavior to please the adults, so secret observation gives a more natural measure.",
      ],
      [
        "Describe a way that a teacher could apply the results to the classroom.",
        "Describes a plausible application, such as using unexpected praise instead of promised rewards for tasks students already enjoy.",
        "A teacher could give surprise praise after enjoyable activities instead of promising prizes in advance.",
      ],
    ],
  ),
  article(
    "bystander-chat",
    "Helping in an online chat room",
    "Researchers wanted to learn whether the number of people present affects willingness to help. One hundred twenty participants entered a chat room and believed they were talking with either one other person or with five others. During the chat, one of the other users (a confederate) typed that he was having a medical emergency and asked for help. In the one-other condition, 80 percent of participants sent for help within two minutes. In the five-others condition, 35 percent sent for help within two minutes.",
    [
      [
        "Identify the research method used in this study.",
        "Identifies an experiment.",
        "This is an experiment, since the number of others was manipulated.",
      ],
      [
        "Identify the independent variable and the dependent variable.",
        "Identifies the number of other people believed to be present as the independent variable and whether participants sent for help as the dependent variable.",
        "The independent variable is how many others were believed to be present, and the dependent variable is whether participants sent for help.",
      ],
      [
        "Describe the results of the study.",
        "Describes that 80 percent helped when one other was present and 35 percent when five others were present.",
        "Eighty percent helped when they believed one other was present, compared with 35 percent when they believed five others were present.",
      ],
      [
        "Explain the results using a social psychology concept.",
        "Explains diffusion of responsibility or the bystander effect.",
        "With more people present, each person feels less responsible, a diffusion of responsibility known as the bystander effect.",
      ],
      [
        "Explain why the researchers used a confederate in the study.",
        "Explains that a confederate allows control over the emergency so that all participants experience the same event.",
        "A confederate lets the researchers present the same emergency to every participant, so differences in helping can be attributed to the independent variable.",
      ],
      [
        "Identify one ethical issue in the procedure and explain how researchers could address it.",
        "Identifies deception or distress and explains debriefing or other protections.",
        "Participants were deceived about the emergency, which the researchers should address by debriefing them afterward and explaining that no one was in danger.",
      ],
      [
        "Explain one reason that the results may not generalize to emergencies in person.",
        "Explains that online anonymity or lack of physical presence may differ from face-to-face situations.",
        "In an online chat room people are anonymous and cannot see the victim, so responses may differ from those in real face-to-face emergencies.",
      ],
    ],
  ),
  article(
    "twin-anxiety",
    "Genes and anxiety in twins",
    "Researchers studied 400 pairs of twins to learn whether anxiety is influenced by genes. They interviewed each twin and diagnosed anxiety disorders. Among 200 pairs of identical twins, both twins had an anxiety disorder in 54 pairs. Among 200 pairs of fraternal twins, both twins had an anxiety disorder in 24 pairs.",
    [
      [
        "Identify the research method used in this study.",
        "Identifies a twin study (correlational or natural experiment).",
        "A twin study, which compares identical and fraternal twins and is a correlational method.",
      ],
      [
        "Calculate the concordance rate for identical twins and for fraternal twins.",
        "Gives 27 percent for identical and 12 percent for fraternal twins.",
        "Identical: 54 of 200 is 27 percent. Fraternal: 24 of 200 is 12 percent.",
      ],
      [
        "Describe what the results suggest about the role of genes in anxiety.",
        "Describes that higher concordance in identical twins suggests a genetic contribution.",
        "Identical twins share all their genes and show higher concordance than fraternal twins, which suggests that genes contribute to anxiety.",
      ],
      [
        "Explain why the results do not show that anxiety is caused only by genes.",
        "Explains that concordance for identical twins is far below 100 percent, so environment also matters.",
        "Even identical twins agree in only 27 percent of pairs, so environmental factors must also play a role.",
      ],
      [
        "Explain how the researchers could use an adoption study to learn more.",
        "Explains comparing adopted children with biological and adoptive relatives.",
        "An adoption study would compare adopted children’s anxiety with that of their biological parents and their adoptive parents to separate genetic and environmental effects.",
      ],
      [
        "Describe one way in which the neurotransmitter serotonin is related to anxiety.",
        "Describes that low serotonin activity or medications that increase it are linked to anxiety and mood disorders.",
        "Medications that raise serotonin levels in the synapse are used to reduce anxiety, which suggests a role for serotonin.",
      ],
      [
        "Explain one limitation of using a diagnosis from interviews as the measure of anxiety.",
        "Explains subjectivity or bias in interviews or diagnosis.",
        "Interviewers may judge symptoms differently, so the diagnoses may have limited reliability.",
      ],
    ],
  ),
  article(
    "stereotype-test",
    "Stereotype threat and test performance",
    "Researchers recruited 100 students with equal math ability. They randomly assigned half to read a statement before a math test saying that students from one group generally score lower on the test. The other half read that the test was equally fair to all groups. The students who read the first statement scored an average of 61 percent, and those who read the second statement scored 74 percent. The researchers suggested that reminding people of a negative stereotype can lower performance.",
    [
      [
        "Identify the independent variable and the dependent variable.",
        "Identifies the statement that was read as the independent variable and the math test score as the dependent variable.",
        "The independent variable is the statement that students read, and the dependent variable is their math score.",
      ],
      [
        "Describe the results of the study.",
        "Describes that the stereotype-reminder group scored lower (61 percent) than the fair-test group (74 percent).",
        "Students who read the stereotype statement scored 61 percent, lower than the 74 percent of students who read that the test was fair.",
      ],
      [
        "Identify the psychological term for the effect that the researchers suggested.",
        "Identifies stereotype threat.",
        "The effect that the researchers suggested is called stereotype threat.",
      ],
      [
        "Explain how anxiety could account for the results.",
        "Explains that fear of confirming a stereotype creates anxiety that interferes with performance.",
        "Worry about confirming the stereotype raises anxiety and uses up attention, which lowers performance on a difficult test.",
      ],
      [
        "Explain how random assignment is important in this study.",
        "Explains that it makes groups equivalent at the start.",
        "Random assignment ensures that the groups did not differ in ability beforehand, so the statement is the likely cause of the difference.",
      ],
      [
        "Describe one way in which a school could reduce stereotype threat.",
        "Describes a plausible approach such as affirming students’ abilities, using a growth mindset message, or removing identity reminders.",
        "A school could remind students that abilities can grow with effort, which reduces fear about confirming a stereotype.",
      ],
      [
        "Explain one ethical concern about this study.",
        "Explains deception, distress, or the need for debriefing.",
        "Telling students that their group scores lower may cause distress or deceive them, so they need to be debriefed.",
      ],
    ],
  ),
  article(
    "exercise-mood",
    "Exercise and symptoms of depression",
    "Researchers recruited 90 adults with mild depression. They randomly assigned one third to an eight-week program of supervised aerobic exercise, one third to a program of group stretching classes, and one third to a waiting list. Symptoms were measured with a questionnaire at the beginning and the end. The average symptom score fell by 40 percent for the exercise group, 22 percent for the stretching group, and 6 percent for the waiting-list group.",
    [
      [
        "Identify the independent variable and the dependent variable.",
        "Identifies the type of program as the independent variable and the change in depression score as the dependent variable.",
        "The independent variable is the program type, and the dependent variable is the change in the symptom score.",
      ],
      [
        "Identify the control group in the study and explain its purpose.",
        "Identifies the waiting-list group and explains that it shows change without treatment.",
        "The waiting-list group is the control group, and it shows how symptoms change without any program.",
      ],
      [
        "Describe the results of the study.",
        "Describes that exercise lowered symptoms most (40 percent), stretching less (22), and waiting list least (6).",
        "The exercise group improved the most at 40 percent, followed by stretching at 22 percent and the waiting-list group at 6 percent.",
      ],
      [
        "Explain one reason for including the stretching group.",
        "Explains that it controls for attention, social contact, or expectations of improvement.",
        "The stretching group controls for the social contact and attention of a program, so the extra improvement for exercise is not just due to joining a group.",
      ],
      [
        "Explain how a biological factor may account for the benefit of exercise.",
        "Explains endorphins, neurotransmitter changes, or neurogenesis.",
        "Exercise can increase endorphins and serotonin activity, which may improve mood.",
      ],
      [
        "Describe one limitation of the use of a self-report questionnaire.",
        "Describes bias, social desirability, or inaccuracy.",
        "Participants may report improvement because they expect it, so self-report may overstate change.",
      ],
      [
        "Describe how a cognitive therapist would approach depression differently.",
        "Describes changing negative thinking patterns.",
        "A cognitive therapist would help patients identify and replace negative thoughts that sustain depression rather than increase activity.",
      ],
    ],
  ),
];

const EVIDENCE: ApFrq[] = [
  evidence(
    "evidence-memory",
    "Evidence-based question: improving study habits",
    "A school counselor wants to advise students on how to prepare for final exams. The counselor has read the following research findings: (1) Students who practice recalling information from memory remember more a week later than students who reread notes; (2) Students who study in several short sessions over a week remember more than students who study in one long session; (3) Students who sleep after studying recall more than students who stay awake.",
    [
      [
        "Use evidence from the research findings to describe one study habit that the counselor should recommend, and explain how it connects to a concept in memory (such as the testing effect, the spacing effect or consolidation).",
        "Identifies a recommended habit from the findings and connects it to the correct memory concept.",
        "The counselor should recommend practice testing, because retrieving information strengthens memory, which is the testing effect.",
      ],
      [
        "Use evidence from the findings to describe a second study habit and explain how it is supported by a different concept.",
        "Describes a second, different habit with evidence and a different concept.",
        "Spacing study over several days improved recall, which reflects the spacing effect, since distributed practice creates more retrieval opportunities.",
      ],
      [
        "Use evidence from the findings to explain how the counselor’s advice about sleep is supported.",
        "Explains that sleep after studying improves recall, linked to consolidation in the hippocampus.",
        "Students who slept after studying recalled more because memories are consolidated during sleep.",
      ],
      [
        "Explain how the counselor could address the argument that rereading notes is the most efficient strategy.",
        "Explains that rereading creates familiarity but weaker recall than retrieval, according to the evidence.",
        "Rereading feels easy but led to lower recall than practice testing, so it is less effective for learning.",
      ],
      [
        "Explain how the counselor could apply the principle of encoding specificity to the exam.",
        "Explains that recall is better when study conditions match test conditions.",
        "Studying in conditions similar to the exam room, such as without background music, gives better retrieval cues.",
      ],
      [
        "Describe one limitation of relying on these findings for advice.",
        "Describes a limitation such as differing students, tasks or short-term measures.",
        "The findings may not apply to every kind of material or student, so the counselor should note their limits.",
      ],
      [
        "Identify one other piece of evidence that would help the counselor decide which strategy to recommend.",
        "Identifies relevant additional evidence, such as a long-term test or a comparison across ages.",
        "Evidence from a test given a month later would show whether the strategies work over the long term.",
      ],
    ],
  ),
  evidence(
    "evidence-learning",
    "Evidence-based question: behavior change in a classroom",
    "A teacher wants to increase the number of students who turn in homework on time. A researcher reports: (1) In a trial classroom, students received a sticker for every on-time assignment, and on-time submission rose from 55 percent to 85 percent; (2) When stickers stopped, on-time submission dropped to 60 percent within three weeks; (3) In a second classroom, students watched older classmates who turned in assignments on time being praised by the teacher, and submission rose from 55 percent to 72 percent.",
    [
      [
        "Identify the type of learning illustrated in the first finding and explain how the finding supports it.",
        "Identifies operant conditioning (positive reinforcement) and explains that the stickers increased the behavior.",
        "The first finding illustrates operant conditioning, specifically positive reinforcement, since the stickers increased the behavior of turning homework in on time.",
      ],
      [
        "Explain what the second finding shows about the behavior after reinforcement ended.",
        "Explains extinction or that behavior decreases without reinforcement.",
        "The behavior declined after the stickers stopped, which is extinction.",
      ],
      [
        "Identify the type of learning illustrated in the third finding and explain how it supports the type.",
        "Identifies observational learning (vicarious reinforcement) and explains that students imitated rewarded models.",
        "The third finding shows observational learning, since students saw classmates reinforced with praise and imitated them.",
      ],
      [
        "Explain how the teacher could use a variable-ratio schedule to keep the behavior from declining.",
        "Explains giving rewards unpredictably after varying numbers of responses.",
        "A variable-ratio schedule, such as rewarding after an unpredictable number of on-time assignments, keeps the behavior steady and resists extinction.",
      ],
      [
        "Explain a concern about relying on rewards that is related to intrinsic motivation.",
        "Explains the overjustification effect.",
        "External rewards can reduce students’ intrinsic interest in doing the work, which is the overjustification effect.",
      ],
      [
        "Use evidence to argue which approach the teacher should use for long-term change.",
        "Uses evidence from the findings to support a choice.",
        "The third approach is better for lasting change because it did not rely on a reward that ends, but it raised submission by less, so a mixture of approaches may work best.",
      ],
      [
        "Describe one way in which the teacher could use negative reinforcement for the same goal.",
        "Describes removing an aversive consequence in exchange for the target behavior.",
        "Students who turn in all homework on time could be excused from a weekly quiz, so that avoiding the quiz reinforces the behavior.",
      ],
    ],
  ),
  evidence(
    "evidence-prejudice",
    "Evidence-based question: reducing conflict between groups",
    "Leaders at a school want to reduce conflict between two student groups that rarely interact. Researchers provide the following evidence: (1) When the groups competed in a tournament with prizes, hostility rose; (2) When the groups worked together on a task that neither could finish alone, hostility fell; (3) Students who reported a close friend in the other group held less negative views of that group; (4) Students who believed that group members were all the same reported more negative views.",
    [
      [
        "Use evidence from the findings to explain how competition affected the relationship between the groups.",
        "Explains that competition for prizes increased hostility.",
        "Competing in a tournament raised hostility, since groups competing for limited resources favor their own group.",
      ],
      [
        "Identify the concept illustrated by the second finding and explain how it supports the use of that approach.",
        "Identifies superordinate goals and explains that shared goals promote cooperation.",
        "The second finding illustrates superordinate goals, which unite groups to work toward a common aim and reduce hostility.",
      ],
      [
        "Explain how the third finding supports the contact hypothesis.",
        "Explains that positive contact between groups reduces prejudice.",
        "Having a close friend in the other group is positive contact, which the contact hypothesis predicts will reduce prejudice.",
      ],
      [
        "Identify the concept illustrated in the fourth finding and explain how it relates to prejudice.",
        "Identifies stereotyping and explains that it leads to negative views.",
        "The fourth finding illustrates stereotyping, in which seeing all members of a group as alike supports prejudice.",
      ],
      [
        "Describe a program the leaders could use that applies two of the findings.",
        "Describes a plausible program combining two findings.",
        "The leaders could create mixed teams that must cooperate on a project, which applies superordinate goals and promotes friendships across groups.",
      ],
      [
        "Explain one reason why contact between groups might fail to reduce prejudice.",
        "Explains a condition such as unequal status, competition, or lack of support.",
        "If the contact is competitive or the groups are unequal in status, contact may increase tensions.",
      ],
      [
        "Explain how ingroup bias could affect the program’s success.",
        "Explains that favoring one’s own group may reduce cooperation.",
        "Students may favor their own group and discount outsiders, which could limit the program’s effect unless the groups are mixed.",
      ],
    ],
  ),
  evidence(
    "evidence-stress",
    "Evidence-based question: coping with stress before exams",
    "A health teacher is designing a workshop on stress. Researchers report: (1) Students who rated their exam as a challenge rather than a threat had lower heart rates during the test; (2) Students who exercised three times a week reported lower stress than those who did not; (3) Students who stayed up late to study reported more illness during exams; (4) Students who learned relaxation techniques had lower blood pressure during the exam.",
    [
      [
        "Identify the concept of stress appraisal reflected in the first finding and explain how it relates to the stress response.",
        "Identifies cognitive appraisal and explains that interpreting an event as a challenge reduces the stress response.",
        "The first finding reflects cognitive appraisal, since viewing the test as a challenge rather than a threat reduced physiological arousal.",
      ],
      [
        "Describe how exercise could reduce stress, using the second finding.",
        "Describes that exercise improves mood and reduces stress, possibly through endorphins.",
        "Students who exercised reported less stress, perhaps because exercise releases endorphins that improve mood.",
      ],
      [
        "Explain how the third finding relates to the immune system.",
        "Explains that stress and lost sleep can weaken immune function.",
        "Chronic stress and a lack of sleep may suppress immune function, which could explain greater illness.",
      ],
      [
        "Explain how the fourth finding illustrates a way to reduce the stress response, using the sympathetic or parasympathetic nervous system.",
        "Explains that relaxation activates the parasympathetic system, which calms the body.",
        "Relaxation techniques activate the parasympathetic nervous system, which lowers blood pressure and heart rate.",
      ],
      [
        "Describe one example of problem-focused coping that students could use.",
        "Describes a plan to address the stressor.",
        "Making a study schedule so that material is covered in time is problem-focused coping.",
      ],
      [
        "Describe one example of emotion-focused coping that students could use.",
        "Describes managing feelings rather than the stressor.",
        "Talking with a friend to feel supported is emotion-focused coping.",
      ],
      [
        "Explain how the general adaptation syndrome predicts the effect of prolonged stress on health.",
        "Explains the exhaustion stage and increased vulnerability to illness.",
        "In the exhaustion stage, prolonged stress depletes resources, which increases vulnerability to illness.",
      ],
    ],
  ),
  evidence(
    "evidence-development",
    "Evidence-based question: caregiving and child development",
    "A child-care center director reviews research on early development. Findings: (1) Infants whose caregivers responded promptly to their cries were more likely to explore a room when the caregiver was present and to be comforted when the caregiver returned; (2) Monkeys raised with a soft cloth surrogate approached it when frightened, even when a wire surrogate provided food; (3) Children whose parents set clear limits and explained rules showed greater self-control; (4) Children raised in a language-rich environment had larger vocabularies at age three.",
    [
      [
        "Identify the attachment style indicated in the first finding and explain how the evidence supports your answer.",
        "Identifies secure attachment and uses exploring and comfort on return as evidence.",
        "The infants show secure attachment, since they explored with the caregiver present and were comforted upon her return.",
      ],
      [
        "Explain how the second finding challenges the idea that attachment is based mainly on feeding.",
        "Explains that contact comfort mattered more than food, as in Harlow’s research.",
        "The monkeys went to the soft cloth surrogate rather than the one that fed them, which shows that contact comfort is more important than feeding.",
      ],
      [
        "Identify the parenting style shown in the third finding and explain how the evidence supports it.",
        "Identifies authoritative parenting and links it to limits plus explanation.",
        "The parents are authoritative, since they set clear limits and explain the reasons for rules.",
      ],
      [
        "Explain how the fourth finding supports the role of environment in development.",
        "Explains that exposure to language influences vocabulary growth.",
        "Children in language-rich homes learned more words, which shows that environment affects language development.",
      ],
      [
        "Describe how Vygotsky’s concept of the zone of proximal development could be applied by the center.",
        "Describes scaffolding tasks slightly above the child’s current ability.",
        "Staff could scaffold tasks that children cannot yet do alone, offering hints that are gradually reduced.",
      ],
      [
        "Explain one limitation of drawing conclusions about human attachment from the monkey study.",
        "Explains that findings from animals may not generalize to humans.",
        "Monkeys differ from humans, so the results may not apply directly to human infants.",
      ],
      [
        "Use evidence from the findings to recommend one practice for the center and explain it.",
        "Recommends a practice supported by findings with explanation.",
        "Caregivers should respond promptly and warmly to children, as the first finding shows this supports secure attachment and exploration.",
      ],
    ],
  ),
  evidence(
    "evidence-therapy",
    "Evidence-based question: choosing a treatment",
    "A clinic reviews studies of treatments for panic disorder. Findings: (1) Patients who received exposure to bodily sensations in a safe setting reported fewer panic attacks after twelve weeks; (2) Patients given a medication that raises serotonin activity reported fewer attacks, but attacks often returned after the drug was stopped; (3) Patients who talked about childhood experiences without other methods showed little change in attacks; (4) Patients who also learned to challenge thoughts such as “this means I’m dying” showed the greatest improvement.",
    [
      [
        "Identify the type of therapy in the first finding and explain how it helps reduce panic.",
        "Identifies exposure (behavior) therapy and explains extinction of fear.",
        "This is exposure therapy, which reduces panic as feared sensations are experienced safely so that the fear response is extinguished.",
      ],
      [
        "Explain how the second finding illustrates the biological approach to treatment.",
        "Explains that the medication changes neurotransmitter activity.",
        "The drug raises serotonin activity, a biological change, but the effect lasted only while the drug was used.",
      ],
      [
        "Identify the type of therapy in the third finding and explain why it might be less effective for panic.",
        "Identifies psychodynamic therapy and explains it targets unconscious conflict rather than current symptoms.",
        "This is psychodynamic therapy, which focuses on unconscious conflicts, so it may not address the learned fear responses and thoughts involved in panic.",
      ],
      [
        "Identify the type of therapy in the fourth finding and explain how it works.",
        "Identifies cognitive therapy (or cognitive-behavioral therapy) and explains replacing catastrophic thoughts.",
        "This is cognitive-behavioral therapy, which helps patients replace catastrophic thoughts with more realistic ones.",
      ],
      [
        "Use evidence to argue which treatment the clinic should recommend first.",
        "Argues for a treatment supported by evidence.",
        "The clinic should recommend cognitive-behavioral therapy first, since it produced the greatest improvement and addresses thoughts and behavior.",
      ],
      [
        "Explain one advantage of combining medication with therapy.",
        "Explains benefits such as quick symptom relief plus lasting skills.",
        "Medication can reduce symptoms quickly while therapy teaches skills that last after the drug is stopped.",
      ],
      [
        "Describe one ethical consideration when providing treatment for panic disorder.",
        "Describes informed consent, confidentiality, or risks of medication.",
        "Patients must give informed consent and be told about possible side effects of medication.",
      ],
    ],
  ),
];

export const PSYCHOLOGY_FRQ: Partial<ApBank> = {
  frq: [...ARTICLES, ...EVIDENCE],
};
