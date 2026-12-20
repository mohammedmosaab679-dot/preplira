import type { ApBank, ApFrq } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/*
 * AP English Language and Composition free response: the synthesis essay, the rhetorical analysis
 * essay and the argument essay, each scored out of 6 (thesis 0-1, evidence and commentary 0-4,
 * sophistication 0-1). Synthesis sources are invented for Preplira practice. Rhetorical analysis
 * passages are public-domain speeches and essays published before 1931. Argument prompts are
 * original claims or short public-domain quotations.
 */

const SYNTH = "Synthesis essay";
const RHET = "Rhetorical analysis essay";
const ARG = "Argument essay";
const NOTE = "The sources below were written for Preplira practice.";

type Src = [label: string, text: string];

function essay(
  id: string,
  part: string,
  skill: string,
  title: string,
  stimulus: TrackPassage | undefined,
  intro: string,
  task: string,
  guide: [string, string, string, string, string, string],
  sample: string,
): ApFrq {
  return {
    id,
    skill,
    title,
    part,
    ...(stimulus ? { stimulus } : {}),
    intro,
    parts: [{ label: "Essay", prompt: task, guide, sample }],
  };
}

const sources = (id: string, title: string, srcs: Src[]): TrackPassage => ({
  id,
  title,
  intro: NOTE,
  paragraphs: srcs.map(([label, text]) => `${label}. ${text}`),
});

/** Scoring guide shared by the three types; each line names the row and what earns the point. */
const synthGuide = (thesis: string, ev: string, com: string): [string, string, string, string, string, string] => [
  `1 point (Thesis): defends a defensible position on the issue rather than restating the prompt. ${thesis}`,
  "1 point (Evidence and commentary): cites at least three of the sources and links each to the argument, not merely summarizing them.",
  `1 point (Evidence and commentary): the evidence is specific and drawn from several sources. ${ev}`,
  `1 point (Evidence and commentary): explains how the evidence supports the line of reasoning rather than leaving it to speak for itself. ${com}`,
  "1 point (Evidence and commentary): the commentary is consistent and links the sources together into one developing argument.",
  "1 point (Sophistication): shows a nuanced understanding of the issue, for example by acknowledging a competing source or limit, or by writing with a vivid and persuasive style.",
];

const rhetGuide = (thesis: string, ev: string, com: string): [string, string, string, string, string, string] => [
  `1 point (Thesis): states a defensible interpretation of the rhetorical choices and their purpose. ${thesis}`,
  "1 point (Evidence and commentary): gives specific textual evidence of at least two rhetorical choices.",
  `1 point (Evidence and commentary): the evidence is specific and quoted or closely paraphrased. ${ev}`,
  `1 point (Evidence and commentary): explains how the choices contribute to the writer’s purpose or message. ${com}`,
  "1 point (Evidence and commentary): the explanation is consistent across the essay and describes the effect of the choices on the audience.",
  "1 point (Sophistication): shows an understanding of the rhetorical situation, such as occasion, audience or tension, or handles a subtlety in the passage.",
];

const argGuide = (thesis: string, ev: string, com: string): [string, string, string, string, string, string] => [
  `1 point (Thesis): takes a defensible position that responds to the prompt. ${thesis}`,
  "1 point (Evidence and commentary): gives specific evidence from history, literature, science, current events or personal knowledge.",
  `1 point (Evidence and commentary): the evidence is specific, not general. ${ev}`,
  `1 point (Evidence and commentary): explains the reasoning that links the evidence to the claim. ${com}`,
  "1 point (Evidence and commentary): the commentary is consistent and the line of reasoning develops across the essay.",
  "1 point (Sophistication): shows a nuanced understanding of the issue, for example by qualifying the claim, exploring a tension or counterargument, or writing with a vivid and persuasive style.",
];

const SYNTH_TASK =
  "Write an essay that synthesizes material from at least three of the sources and develops your position on the question. Use the sources to support your argument; do not merely summarize them. Cite each source you use by its letter or by a descriptive label.";


const synthesis: ApFrq[] = [
  essay(
    "eng-synth-four-day-week",
    SYNTH,
    "Synthesis",
    "The four-day school week",
    sources("eng-synth-four-day-week", "The four-day school week: six sources", [
      ["Source A (letter from a rural superintendent, 2023)", "“We moved to four days because we could not fill three teaching posts and could no longer afford the bus routes for a fifth. Our families told us the choice was between a four-day week and a smaller school. I do not pretend that the fifth day was worthless; I say only that a school with fewer days and its full staff served our children better than a school with five days and a rotating set of substitutes.”"],
      ["Source B (table described in words)", "A table compares four districts that adopted a four-day week. Absences fell in all four, from an average of 9.4 per student to 7.1. Reading scores were flat in three districts and fell slightly in one. The share of families reporting new childcare costs ranged from 22 percent in the smallest district to 48 percent in the largest, and the average added cost was about $60 a month."],
      ["Source C (op-ed by a parent who works night shifts)", "“On Fridays my daughter is home alone from eight until I wake at two. The district says that a four-day week brings families together. It brings together the families who have someone at home. Mine is not one of them, and the district did not ask.”"],
      ["Source D (summary of a teacher survey)", "Of 310 teachers in four-day districts, 71 percent said the shorter week reduced their stress and 64 percent said they used the free day for lesson planning. Yet 58 percent said that Monday lessons spent time reviewing material from the previous week, and 40 percent said the longer days left students too tired to learn in the final period."],
      ["Source E (research summary)", "A review of studies found that the length of the school year has a stronger effect on learning than the length of the school day, and that low-income students lose more from lost instructional time than their peers do. The review cautioned that most studies were of small rural districts and might not apply to a city."],
      ["Source F (statement from a school board member)", "“Whatever the test scores say, the four-day week lets small districts keep their best teachers. A district that loses its science teacher to a neighboring town with a higher salary loses the science program. The question is not whether five days are better than four, but whether four days with a good teacher are better than five without one.”"],
    ]),
    "Some districts have moved from a five-day to a four-day school week. Read the six sources and consider the evidence about its effects on students, families and schools.",
    `Using the sources, ${SYNTH_TASK.replace("the question", "the question: should districts adopt a four-day school week?")}`,
    synthGuide(
      "A strong thesis commits to adopting, rejecting or conditionally adopting the four-day week and gives a line of reasoning.",
      "Examples include the absence figures and added childcare costs in the table, the retention of teachers in Sources A and F, or the instructional-time findings in Source E.",
      "A strong response explains, for example, why small rural districts benefit from keeping staff while families without home care bear a hidden cost.",
    ),
    "Districts should adopt a four-day week only where they cannot otherwise keep qualified teachers, and then only with support for the families that the change burdens. The sources show that the benefits are real but narrow, while the costs fall on a different group.\n\nThe strongest case for the change is staffing. The rural superintendent in Source A reports that his district could not fill three teaching posts, and the board member in Source F makes the same point: a district that loses its science teacher loses its science program. If so, the choice is not between five days and four but between four days with a full staff and five days with substitutes. Source B supports the claim that students do not suffer greatly, since absences fell in all four districts and reading scores were flat in three. Yet that is the evidence most easily overread. Source E warns that most studies concern small rural districts, so the findings may not travel to cities, and that instructional time matters most for low-income students.\n\nThe costs are less visible but real. The table in Source B shows that between 22 and 48 percent of families took on new childcare costs of about sixty dollars a month, and the share was highest in the largest district. The parent in Source C shows what the average conceals: a child left alone on Fridays because her mother works nights. The district’s claim that the shorter week brings families together describes only families with someone at home. Teachers, too, report mixed results in Source D, since lesson planning and lower stress are offset by Monday review and tired students in the last period.\n\nThe sources therefore support a conditional answer. Where the alternative is losing the staff who teach the courses, a four-day week is a defensible trade. But it is a trade, and a district that makes it owes something to those who pay: a Friday program for children without care, and a promise to restore the fifth day if scores fall. A policy defended as a sacrifice by the district should not be quietly paid for by the families.",
  ),
  essay(
    "eng-synth-fare-free-transit",
    SYNTH,
    "Synthesis",
    "Fare-free public transit",
    sources("eng-synth-fare-free-transit", "Fare-free public transit: six sources", [
      ["Source A (city transit agency report, 2022)", "“Fares cover 14 percent of our operating cost. Collecting them costs us about 3 cents of every dollar collected, and fare disputes account for a large share of incidents between drivers and riders. Eliminating fares would require the city to replace about $28 million a year in revenue.”"],
      ["Source B (table described in words)", "A table compares three small cities that eliminated fares for two years. In the first city, ridership rose 38 percent; in the second, 21 percent; in the third, 9 percent. In the first two, about a third of the new trips replaced walking or cycling, and in the third, about a fifth replaced car trips. Operating costs per rider fell in two of the three cities."],
      ["Source C (letter from a retired bus driver)", "“Without fares, the buses filled with people who had nowhere else to be warm. I was glad of it, but the drivers were not trained for what that meant, and we were cut by hours when the money ran short. A bus is not a shelter, and a city that treats it as one is cheating both the riders and the drivers.”"],
      ["Source D (opinion column)", "“A fare is a toll on the poor. A household that spends 25 dollars a week to reach work is paying a tax that the commuter who drives free of charge is not. We would not charge citizens to enter the library or to walk in the park; we should not charge them to get to the places where their lives happen.”"],
      ["Source E (economist’s memo)", "“Free service raises ridership but does not by itself reduce traffic, because many new riders are people who would otherwise have walked. If the aim is to lower emissions, spending the same money on more frequent service on existing routes may carry more drivers out of their cars than waiving fares.”"],
      ["Source F (survey summary)", "In a survey of 2,000 riders, 62 percent said they would ride more often if fares were removed, 55 percent said they would ride more if buses came every ten minutes rather than every twenty, and 71 percent said they would be willing to pay a small fare for a clean, frequent service."],
    ]),
    "A growing number of cities have considered eliminating bus and train fares. Read the six sources and consider the effects of fare-free transit.",
    `Using the sources, ${SYNTH_TASK.replace("the question", "the question: should a city eliminate fares on its public transit system?")}`,
    synthGuide(
      "A strong thesis takes a clear position, which may be conditional, on whether a city should eliminate fares.",
      "Examples include the funding gap in Source A, the ridership figures and what the new trips replaced in the table, or the survey about frequency.",
      "A strong response explains how the evidence bears on the argument, for example why a rise in ridership does not by itself show a gain for the environment or the poor.",
    ),
    "Cities should not eliminate fares across the board; they should spend the same money on more frequent service and on reduced fares for those who need them. The sources show that free fares are popular and fair in principle, but that they buy less than they seem to.\n\nThe argument for free service rests on fairness. The columnist in Source D calls a fare a toll on the poor, noting that a household spending 25 dollars a week to reach work pays what a free-driving commuter does not. The agency in Source A admits that fares cover only 14 percent of its cost and that collecting them is wasteful and a source of disputes. If the revenue is small and the burden falls on the poor, the case for abolishing fares seems strong.\n\nBut the evidence on what free fares accomplish is thinner. The table in Source B shows ridership rising in all three cities, but in two of them about a third of the new trips replaced walking and cycling, and only in the third did a fifth replace car trips. The economist in Source E draws the conclusion: free fares raise ridership without necessarily reducing traffic. Meanwhile the city must find 28 million dollars a year, and Source C shows what happens when the money runs short, when hours are cut and drivers must manage riders who treat the bus as a shelter. The survey in Source F points to a better use of the money, since more riders would ride more often if buses came every ten minutes than if fares were waived, and most would pay a small fare for a clean and frequent service.\n\nThe sources therefore point to a middle course. Fairness is a real claim, but it is better met by a low-income fare discount than by a subsidy that also helps the commuter who could afford to pay. The money saved can buy the frequency that riders say they want. A fare is a price, and a price is not unjust when the service it buys is good enough to be worth it.",
  ),
  essay(
    "eng-synth-remote-work",
    SYNTH,
    "Synthesis",
    "Remote work and the downtown",
    sources("eng-synth-remote-work", "Remote work and the downtown: six sources", [
      ["Source A (newspaper editorial)", "“A quiet downtown at noon is not a sign of decline; it is a sign that the city has stopped asking its workers to cross it twice a day for no reason. The question is what the downtown is for once the commuting stops.”"],
      ["Source B (table described in words)", "A table shows office occupancy in four cities between 2019 and 2023. In 2019 each stood near full capacity. By 2023, occupancy was 52 percent in the first city, 47 percent in the second, 39 percent in the third and 61 percent in the fourth. Retail sales near office towers fell between 18 and 34 percent over the same period, while sales in residential neighborhoods rose between 6 and 15 percent."],
      ["Source C (interview with a café owner)", "“I opened beside an office tower because eight hundred people walked past my door every morning. Now I get perhaps two hundred. I am moving to a neighborhood where people live, and I will probably do better there. But who will be in the tower?”"],
      ["Source D (survey summary)", "In a survey of 1,500 workers who had switched to remote work, 78 percent said they were more productive, 69 percent said they valued the saved commuting time, and 41 percent said they felt less connected to colleagues. Younger workers were more likely to report that they had missed informal mentoring."],
      ["Source E (urban planner’s report)", "“Downtowns that depended on a single use, office work, are the most vulnerable. Those with housing, schools and cultural venues have lost far less. Converting vacant offices to apartments is possible, but the floor plates of many towers are too deep for windows to reach the center of each unit, and the cost can approach that of new construction.”"],
      ["Source F (tax assessor’s note)", "“Office towers supply about a third of this city’s property tax. If their value falls by a third, the city must either raise rates on homeowners or cut services. The shift is gradual, but it is already visible in the assessments.”"],
    ]),
    "Many workers now do their jobs from home at least part of the week, and downtown business districts have changed. Read the six sources and consider the effects of remote work on cities.",
    `Using the sources, ${SYNTH_TASK.replace("the question", "the question: how should cities respond to the decline of the traditional downtown office district?")}`,
    synthGuide(
      "A strong thesis proposes how cities should respond and rests on more than a general claim that cities will adapt.",
      "Examples include the occupancy and retail figures in the table, the mixed-use finding of the planner, or the tax assessor’s warning.",
      "A strong response explains why the evidence leads to the response proposed, for example why a mix of housing and venues protects a downtown that office work alone cannot.",
    ),
    "Cities should respond to the decline of the office downtown by making it a place where people live as well as work, and should do so quickly, because the budget consequences are already arriving. The sources suggest that the downtown that depended on a single use is the one most at risk.\n\nThe evidence of decline is plain. According to the table in Source B, office occupancy in the four cities fell to between 39 and 61 percent of its former level, and retail sales near the towers dropped by up to a third. The café owner in Source C, who lost three quarters of his morning customers, puts a human face on the numbers. Yet the same table shows sales in residential neighborhoods rising, and the café owner expects to do better where people live. The editorial in Source A is therefore correct that a quiet noon is not a death. The activity has moved, and the question is whether the downtown can follow it.\n\nThe planner’s report in Source E supplies a direction: downtowns with housing, schools and cultural venues lost far less than those given over to offices. But the report also warns that converting a deep tower to apartments can cost as much as new construction. That caution matters, because Source F shows the stakes. If towers supply a third of the city’s property tax and fall in value by a third, homeowners or services will bear the loss. The delay in action therefore has a price.\n\nThe survey in Source D adds a point that planners often neglect. Workers like remote work, but 41 percent feel less connected and younger workers miss mentoring. A downtown that offers cafés, studios and shared workspaces could meet that need, giving remote workers a reason to come in a few days a week. The answer, then, is not to fight the change or to mourn it, but to rebuild the center around the people who have left it, and to start with the buildings that can be converted most cheaply.",
  ),
  essay(
    "eng-synth-historic-buildings",
    SYNTH,
    "Synthesis",
    "Historic preservation and housing",
    sources("eng-synth-historic-buildings", "Historic preservation and housing: six sources", [
      ["Source A (statement of a preservation society)", "“A city is the sum of its buildings. Take away the nineteenth-century warehouses and the cornices on Fourth Street, and you take away the reason a visitor, or a resident, feels that the city has a past. Once demolished, a building cannot be returned.”"],
      ["Source B (table described in words)", "A table compares three neighborhoods. The oldest, a protected historic district, has 3,100 homes and a median rent of $2,350. A neighboring district, rezoned for apartment buildings in 2015, has added 1,900 homes and has a median rent of $1,780. The third, where building was limited by a height cap, has added 240 homes and a median rent of $2,060."],
      ["Source C (letter from a young teacher)", "“I grew up in this city and teach in its schools, and I cannot afford to live in it. I love the old buildings, but I am tired of being told that a cornice matters more than a family’s ability to live here.”"],
      ["Source D (architect’s essay)", "“It is a false choice. Most of the buildings that deserve protection are small in number. The rest of a historic district can accommodate new buildings of a compatible size, and the most successful examples keep the façade while adding units behind it.”"],
      ["Source E (economic analysis)", "“Restricting new construction in desirable districts raises prices, because the same number of homes must be shared among more people who want them. Yet the effect of preservation rules alone is modest compared with that of height limits and parking requirements that apply across the whole city.”"],
      ["Source F (resident survey)", "Among 800 residents of a protected district, 83 percent said the historic character was the main reason they lived there, 54 percent opposed new apartment buildings on their street, and 61 percent supported new housing near transit stations if the façades of older buildings were kept."],
    ]),
    "Cities that want to build more housing often face a conflict with efforts to protect historic buildings. Read the six sources and consider how the two goals can be balanced.",
    `Using the sources, ${SYNTH_TASK.replace("the question", "the question: to what extent should historic preservation rules limit the construction of new housing?")}`,
    synthGuide(
      "A strong thesis states how far preservation rules should yield and does not merely restate that there are two sides.",
      "Examples include the rent comparison in the table, the architect’s distinction between buildings that deserve protection and the rest, or the survey support for housing near transit.",
      "A strong response explains how a source supports the position, for example why the neighborhood that added homes has lower rents or why compromise is plausible given residents’ views.",
    ),
    "Preservation rules should protect a small number of truly significant buildings and give way elsewhere, because the sources show that blanket restrictions make housing more expensive without being necessary to protect a city’s character.\n\nThe case for preservation is not trivial. The society in Source A is right that a demolished building cannot be returned, and the survey in Source F shows that 83 percent of residents of a protected district chose it for its historic character. Yet that survey also contains the seeds of a compromise: 61 percent of the same residents supported new housing near transit if the façades were kept. Even those who prize the past, in other words, do not insist on freezing it.\n\nThe costs of freezing are visible in Source B. The protected district, with 3,100 homes, has a median rent of $2,350, while the neighborhood rezoned for apartments added 1,900 homes and has a median rent of $1,780. The neighborhood with a height cap, which added only 240, falls between the two. The economic analysis in Source E explains why: restricting construction raises prices, since the same number of homes is shared among more people. The teacher in Source C is the person behind the figures, someone who teaches the city’s children and cannot live in it.\n\nStill, Source E also cautions that preservation rules alone matter less than height limits and parking requirements, so a city that only loosens preservation will not solve the shortage. The architect in Source D supplies the practical answer. A few buildings deserve protection, and the rest of a district can take new buildings of compatible size, often keeping the façade while adding units behind it. A city should therefore designate carefully, protect what is irreplaceable, allow the rest to grow, and reform the wider rules that raise rents. Preserving the cornice and housing the teacher are goals that can be met together.",
  ),
  essay(
    "eng-synth-service-requirement",
    SYNTH,
    "Synthesis",
    "Required community service",
    sources("eng-synth-service-requirement", "Required community service: six sources", [
      ["Source A (school board policy summary)", "The district requires 40 hours of community service for graduation. Students may serve at approved organizations and must submit a signed log. In the first year, 94 percent of seniors completed the requirement, and the district reports that 112 local organizations received volunteer help."],
      ["Source B (table described in words)", "A table summarizes a follow-up study of former students. Among those required to serve, 46 percent volunteered at least once in the following five years; among a comparison group not required, 39 percent did. Among students who described their service as “meaningful,” the figure was 63 percent; among those who called it “a chore,” 31 percent."],
      ["Source C (essay by a student)", "“I spent forty hours stacking chairs at a church. Nobody told me why it mattered, and nobody checked whether I did. I signed my own log. If the aim was to teach me to care, it taught me instead to be sure the paperwork was in order.”"],
      ["Source D (editorial by a nonprofit director)", "“When a high school sends us fifty students at once, we need a plan for each of them. But the ones who come because they must often turn out to be the ones who return. A requirement opens the door; it is for us to make the room worth entering.”"],
      ["Source E (philosopher’s argument, adapted)", "“To compel a person to give is to change the character of the gift. A society that wishes its young people to be generous should not require them to pretend. Yet a society may rightly require them to learn the habits, as it requires them to learn to read, and trust that the motive will follow.”"],
      ["Source F (parent survey summary)", "In a survey of 600 parents, 72 percent supported a service requirement, 58 percent said that it was hard for their children to find hours that fit around work and sports, and 33 percent said that students from families with cars had more choices of where to serve."],
    ]),
    "Some school districts require students to complete community service in order to graduate. Read the six sources and consider the effects of such requirements.",
    `Using the sources, ${SYNTH_TASK.replace("the question", "the question: should schools require community service for graduation?")}`,
    synthGuide(
      "A strong thesis takes a position, possibly conditional, on whether the requirement should exist and in what form.",
      "Examples include the follow-up figures in the table, the student’s account of stacking chairs, or the parent survey on transportation.",
      "A strong response explains how the evidence supports the position, for example why meaningful service predicts later volunteering while a required chore does not.",
    ),
    "Schools should require community service, but only if they design the requirement so that service is meaningful and available to every student. The sources show that a requirement can lead to lasting volunteering, but only when it is more than paperwork.\n\nThe case for requiring is practical. The nonprofit director in Source D observes that students who come because they must are often the ones who return, and the table in Source B bears this out, if modestly: 46 percent of required students volunteered later, against 39 percent of the comparison group. The philosopher in Source E offers the principle behind it. A society may require habits, as it requires reading, and trust that the motive will follow. Source A shows that the requirement can be met on a large scale, with 94 percent of seniors finishing and 112 organizations helped.\n\nBut the same evidence shows that the benefit depends on how service is experienced. In Source B, 63 percent of students who found their service meaningful volunteered later, compared with 31 percent of those who called it a chore, a gap larger than the difference between required and unrequired students. The student in Source C is a case of the chore: she stacked chairs for forty hours, was never told why it mattered, and signed her own log. A requirement without purpose or supervision teaches, in her words, to be sure the paperwork is in order. The parents in Source F identify a second flaw, since 58 percent report difficulty finding hours and 33 percent say students with cars have more choices.\n\nThe requirement is therefore worth keeping, but its worth lies in the details. Schools should place students in service that has a clear purpose, check that it is done, and provide transportation so that the choice is not a privilege of families with cars. If they do, the requirement will function as the nonprofit director hopes, opening a door to a room worth entering; if not, it will simply teach students to fill out forms.",
  ),
];

const passage = (id: string, title: string, intro: string, paragraphs: string[]): TrackPassage => ({
  id,
  title,
  intro,
  paragraphs,
});

const RHET_TASK = (who: string, aim: string) =>
  `Write an essay that analyzes the rhetorical choices ${who} makes to ${aim}. Support your analysis with specific evidence from the passage. Do not merely summarize the passage.`;

const rhetorical: ApFrq[] = [
  essay(
    "eng-rhet-lincoln-second-inaugural",
    RHET,
    "Rhetorical analysis",
    "Lincoln, Second Inaugural Address",
    passage(
      "eng-rhet-lincoln-second-inaugural",
      "Abraham Lincoln, Second Inaugural Address, 1865 (public domain)",
      "Lincoln delivered this address on March 4, 1865, as the Civil War neared its end. The passage is the final paragraph.",
      [
        "With malice toward none, with charity for all, with firmness in the right as God gives us to see the right, let us strive on to finish the work we are in, to bind up the nation’s wounds, to care for him who shall have borne the battle and for his widow and his orphan, to do all which may achieve and cherish a just and lasting peace among ourselves and with all nations.",
      ],
    ),
    "Read the passage carefully. Write an essay that analyzes the rhetorical choices Lincoln makes to persuade his audience to reunite the nation.",
    RHET_TASK("Lincoln", "persuade his audience to reunite the nation"),
    rhetGuide(
      "A strong thesis names the purpose (to promote reconciliation and shared duty) and links it to choices such as parallel structure, inclusive diction and the call to action.",
      "Examples include the parallelism of “with malice toward none, with charity for all,” the inclusive “let us,” the images of binding wounds, or the list of those to be cared for.",
      "A strong response explains, for example, how the long single sentence builds toward the goal of peace, or how the pairing of firmness with charity avoids both vengeance and weakness.",
    ),
    "In the closing sentence of his Second Inaugural, Lincoln persuades a divided nation to choose reconciliation over revenge. He does so by balancing severity with mercy, by joining speaker and audience in a shared task, and by building a single long sentence toward a hopeful end.\n\nThe passage begins with parallel phrases, “with malice toward none, with charity for all,” whose matched rhythm makes generosity sound like a principle rather than a favor. The language is absolute: “none” and “all.” For an audience about to emerge from four years of killing, the words forbid the vengeance that victory might invite. Lincoln does not, however, ask for softness. The next phrase, “with firmness in the right as God gives us to see the right,” keeps the moral conviction that justified the war while admitting that human sight of the right is limited. The qualification “as God gives us to see” tempers pride, and the effect is to make his charity credible, since it comes from someone who is certain but not self-righteous.\n\nThen he turns to action. “Let us strive on to finish the work we are in” makes the audience co-workers, and the first-person plural includes the North and, by implication, the South. The verbs, “bind up,” “care for,” “achieve and cherish,” are physical and domestic, and the image of binding the nation’s wounds treats the country as a body to be healed. By naming “him who shall have borne the battle and … his widow and his orphan,” Lincoln gives the abstract goal a human face and reminds those still angry that mourning is common to both sides.\n\nThe sentence itself, long and unbroken, enacts the task. It piles clause upon clause until it arrives at “a just and lasting peace,” and the reader, carried along, reaches the goal without pause. Lincoln’s rhetoric thus makes forgiveness feel not like surrender but like the obvious completion of the work.",
  ),
  essay(
    "eng-rhet-douglass-fourth-of-july",
    RHET,
    "Rhetorical analysis",
    "Douglass, “What to the Slave Is the Fourth of July?”",
    passage(
      "eng-rhet-douglass-fourth-of-july",
      "Frederick Douglass, “What to the Slave Is the Fourth of July?” 1852 (public domain)",
      "Douglass, who had escaped from slavery, delivered this speech to an audience of abolitionists in Rochester, New York, on July 5, 1852. The passage is from the middle of the speech.",
      [
        "What, to the American slave, is your 4th of July? I answer: a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license; your national greatness, swelling vanity; your sounds of rejoicing are empty and heartless; your denunciation of tyrants, brass fronted impudence; your shouts of liberty and equality, hollow mockery; your prayers and hymns, your sermons and thanksgivings, with all your religious parade and solemnity, are, to him, mere bombast, fraud, deception, impiety, and hypocrisy—a thin veil to cover up crimes which would disgrace a nation of savages.",
      ],
    ),
    "Read the passage carefully. Write an essay that analyzes the rhetorical choices Douglass makes to convey his message to his audience.",
    RHET_TASK("Douglass", "convey his message about the Fourth of July to his audience"),
    rhetGuide(
      "A strong thesis connects the choices to Douglass’s purpose of making his audience confront the contradiction between American ideals and slavery.",
      "Examples include the opening question and answer, the repeated “your,” the pairing of each celebration with a harsh opposite, the shift to the vocabulary of fraud and hypocrisy, and the final comparison.",
      "A strong response explains why turning the audience’s own celebrations against them forces them to see the holiday from the position of the enslaved.",
    ),
    "In this passage Douglass forces an audience of celebrants to see their national holiday from the position of the enslaved. He accomplishes this through a question that shifts perspective, a relentless list of reversals, and an escalating vocabulary of accusation.\n\nHe begins by asking, “What, to the American slave, is your 4th of July?” The question displaces the audience from their comfortable position, for it assumes the holiday means something different to the enslaved, and the immediate answer, “I answer,” makes Douglass the spokesman for those not present. The word “your” recurs throughout, dividing the speaker’s community from the audience’s and implying that the celebration belongs to others. The audience, who expect a patriotic address, find themselves addressed as a party to injustice.\n\nThe heart of the passage is a series of balanced pairs. Each of the audience’s proud terms, “celebration,” “liberty,” “greatness,” “rejoicing,” “shouts of liberty and equality,” is matched with a damning one: “sham,” “unholy license,” “swelling vanity,” “empty and heartless,” “hollow mockery.” The parallelism makes the reversal almost mechanical. The more the audience values a thing, the more savagely Douglass inverts it, and the accumulation gives the effect of a verdict rather than an opinion. He includes even their “prayers and hymns,” which targets the churchgoing listeners in the room and suggests that religious pretension compounds the offense.\n\nThe diction escalates until the last clause, in which hypocrisy is a “thin veil” over “crimes which would disgrace a nation of savages.” The final comparison uses the audience’s own vocabulary for the uncivilized against them, so that a nation proud of its civilization is called less civilized than those it despises. Douglass’s anger is controlled, and the control is what makes it persuasive. By holding America to its own ideals he leaves his listeners no ground on which to disagree.",
  ),
  essay(
    "eng-rhet-gettysburg",
    RHET,
    "Rhetorical analysis",
    "Lincoln, Gettysburg Address",
    passage(
      "eng-rhet-gettysburg",
      "Abraham Lincoln, Gettysburg Address, 1863 (public domain)",
      "Lincoln spoke at the dedication of a national cemetery for Union soldiers killed at Gettysburg, Pennsylvania, in November 1863. The passages are the opening and the close.",
      [
        "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.",
        "Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure.",
        "… it is rather for us to be here dedicated to the great task remaining before us—that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion—that we here highly resolve that these dead shall not have died in vain—that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.",
      ],
    ),
    "Read the passage carefully. Write an essay that analyzes the rhetorical choices Lincoln makes to give meaning to the soldiers’ deaths and to the continuing war.",
    RHET_TASK("Lincoln", "give meaning to the soldiers’ deaths and to the continuing war"),
    rhetGuide(
      "A strong thesis explains how the speech places the war and the dead in the context of the founding ideal.",
      "Examples include the opening “four score and seven years ago,” the birth imagery, the shift from “they” to “we,” and the triple parallelism of “of the people, by the people, for the people.”",
      "A strong response explains how the choices turn a memorial into a call to action for the living.",
    ),
    "In the opening and closing of the Gettysburg Address, Lincoln turns a ceremony of mourning into a statement of purpose for the living. He does this by tying the war to the nation’s founding, by using imagery of birth and endurance, and by shifting the focus from the dead to the audience’s duty.\n\nThe address begins not with the battle but with “four score and seven years ago,” an archaic phrasing that lends the occasion solemnity and sets the war against the backdrop of the founding. The nation is “conceived in Liberty” and “dedicated to the proposition that all men are created equal.” By describing the republic as conceived and dedicated, Lincoln gives it a birth and a purpose, so that the war becomes a test of whether such a thing “can long endure.” The soldiers who died are thus made defenders of an idea, not casualties of a quarrel.\n\nBy the end, the grammar has changed. The opening is in the past tense, about “our fathers,” but the closing is a series of dashes, each beginning with “that,” in which the audience, “we,” are the actors: “we take increased devotion,” “we here highly resolve.” The repeated “that” clauses build a chain of obligations, and the pace quickens toward the final sentence. Lincoln also declines to claim the ground for himself or the living: elsewhere in the speech he says the world will “little note” what is said, which makes the dead, not the speaker, the real consecration. Here, the humility directs attention to the task.\n\nThe last line, “government of the people, by the people, for the people,” uses a triple parallel in which a single preposition changes, a form that is easy to remember and rhythmic enough to feel like a creed. The phrase “new birth of freedom” returns to the opening’s birth imagery and makes the end of the war a second founding. In the space of a few sentences Lincoln has made the audience feel that to grieve rightly is to finish the work.",
  ),
  essay(
    "eng-rhet-emerson-self-reliance",
    RHET,
    "Rhetorical analysis",
    "Emerson, “Self-Reliance”",
    passage(
      "eng-rhet-emerson-self-reliance",
      "Ralph Waldo Emerson, “Self-Reliance,” 1841 (public domain)",
      "Emerson published this essay in the first series of his Essays. The passage is from the middle of the essay.",
      [
        "Society everywhere is in conspiracy against the manhood of every one of its members. Society is a joint-stock company, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater. The virtue in most request is conformity. Self-reliance is its aversion. It loves not realities and creators, but names and customs.",
        "Whoso would be a man must be a nonconformist. He who would gather immortal palms must not be hindered by the name of goodness, but must explore if it be goodness. Nothing is at last sacred but the integrity of your own mind.",
      ],
    ),
    "Read the passage carefully. Write an essay that analyzes the rhetorical choices Emerson makes to persuade his readers to value independence of thought.",
    RHET_TASK("Emerson", "persuade his readers to value independence of thought"),
    rhetGuide(
      "A strong thesis connects the choices (metaphor, aphorism, diction of conflict) to the aim of persuading readers to resist conformity.",
      "Examples include the “conspiracy” and “joint-stock company” metaphors, the short declarative sentences, the contrast between realities and names, and the closing aphorism.",
      "A strong response explains how the economic metaphor makes conformity seem a bad bargain, or how the compressed aphorisms give the claims an air of authority.",
    ),
    "In this passage Emerson persuades his readers to prize independence of thought by portraying conformity as both a conspiracy and a bad bargain. His method relies on bold metaphor, short declarative sentences, and a closing aphorism that elevates the individual mind above every convention.\n\nHe opens with an accusation, “Society everywhere is in conspiracy against the manhood of every one of its members.” The word “conspiracy” makes social pressure sinister and deliberate, and “everywhere” and “every one” leave no refuge. The claim is deliberately extreme, so that readers who think themselves free feel the force of the charge. Emerson then converts the conspiracy into commerce: society is “a joint-stock company” in which members agree, “for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater.” The business metaphor is shrewd because it appeals to his audience’s practical sense. It says that conformity is an exchange, in which one gets security and pays with the self, and the image of the “eater” reduces the shareholder to an appetite, as if comfort had cost him his dignity.\n\nThe sentences that follow are short and flat: “The virtue in most request is conformity. Self-reliance is its aversion.” The brevity reads like a ruling, and the ironic phrase “in most request” notes that society values what is merely in demand. The sentence “It loves not realities and creators, but names and customs” sets living things against empty labels, and presents the nonconformist as one who prefers the real to the conventional.\n\nThe passage ends with aphorisms: “Whoso would be a man must be a nonconformist” and “Nothing is at last sacred but the integrity of your own mind.” The archaic “whoso” lends a prophetic note, and “sacred” borrows religious authority for the individual conscience. Emerson thus replaces the claims of society with a higher claim, and his reader, flattered and challenged at once, is led to think that independence is not rebellion but loyalty to something greater.",
  ),
  essay(
    "eng-rhet-thoreau-walden",
    RHET,
    "Rhetorical analysis",
    "Thoreau, Walden",
    passage(
      "eng-rhet-thoreau-walden",
      "Henry David Thoreau, Walden, 1854 (public domain)",
      "In this chapter, Thoreau explains why he chose to live in a cabin at Walden Pond near Concord, Massachusetts.",
      [
        "I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practise resignation, unless it was quite necessary. I wanted to live deep and suck out all the marrow of life, to live so sturdily and Spartan-like as to put to rout all that was not life, to cut a broad swath and shave close, to drive life into a corner, and reduce it to its lowest terms.",
      ],
    ),
    "Read the passage carefully. Write an essay that analyzes the rhetorical choices Thoreau makes to explain and justify his decision to live at Walden Pond.",
    RHET_TASK("Thoreau", "explain and justify his decision to live at Walden Pond"),
    rhetGuide(
      "A strong thesis names the purpose (to justify a withdrawal as a pursuit of fuller life) and connects it to the choices of diction and imagery.",
      "Examples include the first-person “I wished,” the repetition of “life,” the physical images of marrow, a swath and a corner, and the reversal of the common view of the woods as an escape.",
      "A strong response explains how the verbs and images turn withdrawal into intensity rather than retreat.",
    ),
    "In this passage Thoreau justifies leaving the village for the woods by presenting it not as an escape but as a pursuit of intensity. He relies on a sequence of first-person statements of purpose, a repeated focus on the word “life,” and a series of vigorous physical images.\n\nThe passage opens with a purpose clause, “I went to the woods because I wished to live deliberately,” and Thoreau lets the reason precede any description of the woods. The word “deliberately” reverses the audience’s expectations, for a man who retreats to a cabin might be thought to be fleeing the world; Thoreau instead claims that the world he left was the thoughtless one. The fear that follows, “not, when I came to die, discover that I had not lived,” makes the choice urgent, and the dread of an unlived life, which most readers share, gives his oddity a universal motive.\n\nThe repetition of “life” throughout the passage sharpens the point. “I did not wish to live what was not life, living is so dear” is a compact paradox, with the word “life” used twice in different senses, one the mere continuing of habits and the other the full experience. The qualification that he does not wish to “practise resignation” distances him from the ascetic, and it presents the Walden experiment as an act of appetite, not of denial.\n\nThe last sentence is a train of physical images: to “suck out all the marrow of life,” to “cut a broad swath and shave close,” to “drive life into a corner.” The language of eating, mowing and hunting makes the abstract goal tangible, and the active verbs convey strength. The terms “sturdily and Spartan-like” explain that the discipline is the means to the fullness. By the end, Thoreau has persuaded the reader that the cabin is not a rejection of living but a way of seizing it, and that the village, not the woods, was the place of retreat.",
  ),
];

const ARG_TASK =
  "Write an essay that argues your position on the claim. Use specific evidence from your reading, experience or observation to develop your argument.";

const argument: ApFrq[] = [
  essay(
    "eng-arg-consistency",
    ARG,
    "Argument",
    "Emerson on consistency",
    undefined,
    "Ralph Waldo Emerson wrote in “Self-Reliance” (1841, public domain): “A foolish consistency is the hobgoblin of little minds, adored by little statesmen and philosophers and divines.” Consider the relationship between consistency and good judgment.",
    `${ARG_TASK} In your essay, defend, challenge or qualify the claim that consistency can be a fault.`,
    argGuide(
      "A strong thesis addresses the word “foolish” and does not simply agree or disagree with consistency in general.",
      "Examples include historical figures who changed their minds, scientific revision, or consistent principles that proved valuable.",
      "A strong response explains why the change or constancy in the example was wise or foolish, rather than naming the example only.",
    ),
    "Emerson is right that a foolish consistency is a fault, but the adjective matters: the wise person is consistent in principles and flexible in conclusions. Clinging to a position because one has held it is a vanity, but changing positions without a reason is no virtue either.\n\nThe history of science shows the cost of foolish consistency. For two centuries after Copernicus, many astronomers kept adjusting the old earth-centered models with ever more elaborate epicycles, since to abandon the framework seemed to abandon their life’s work. The adjustment preserved their consistency and lost the truth. The scientists who eventually accepted the new model did not lack discipline; they valued the evidence over their earlier selves, which is the habit that makes progress possible.\n\nPolitical leaders show the same lesson in the other direction. Abraham Lincoln’s early statements on slavery were cautious, and he promised not to interfere where it existed. By 1863 he had issued the Emancipation Proclamation. Critics called him inconsistent, yet the change reflected a deeper constancy, a commitment to the Union and to the principle of the Declaration, applied to changing circumstances. His conclusions shifted because his principles did not.\n\nThat distinction answers Emerson’s critics. If consistency means loyalty to one’s deepest commitments, honesty, justice, the pursuit of truth, then it is the root of character, and a person who abandons these for convenience is not flexible but unprincipled. If it means defending every earlier opinion, it is Emerson’s hobgoblin. The mind that is “little” confuses the two, and the mind that is large can say, “I was wrong,” without ceasing to be itself.\n\nConsistency is therefore not a fault in itself, but it is a foolish one when it protects pride instead of principle. Emerson’s sentence is a warning against the second, and a wise reader should accept it without throwing out the first.",
  ),
  essay(
    "eng-arg-convenience",
    ARG,
    "Argument",
    "Convenience and capability",
    undefined,
    "Modern technology has made many tasks easier, from navigating with a map to calculating a tip. Some argue that each convenience also takes away a skill that people once had.",
    `${ARG_TASK} In your essay, defend, challenge or qualify the claim that technological convenience makes people less capable.`,
    argGuide(
      "A strong thesis takes a position that goes beyond naming advantages and disadvantages.",
      "Examples include navigation tools and spatial memory, calculators in mathematics classes, or the printing press and memory.",
      "A strong response explains what is gained and what is lost, and why the balance falls as the writer claims.",
    ),
    "Technological convenience does make people less capable of the specific tasks it replaces, but it often makes them more capable overall, because it frees attention for harder work. The real danger is not convenience but the loss of skills on which we still depend when the technology fails.\n\nConsider navigation. Studies of people who rely on satellite directions find that they form weaker mental maps of their city than those who find routes themselves, and anyone who has watched a driver follow instructions into a dead end knows the result. In that narrow sense the claim is true. The skill has been outsourced, and the person is less capable of finding the way without the device.\n\nYet history suggests that the loss is often a trade. Socrates, in Plato’s Phaedrus, feared that writing would destroy memory, and he was right that few of us can recite long poems as the Greeks did. But writing allowed people to build on the thoughts of others without having to memorize them, and the result was philosophy, science and law. The memory lost was exchanged for a capability far larger. Calculators likewise cost students some mental arithmetic, but they allow a ninth-grader to solve problems in physics that once required years of tedious computation.\n\nThe qualification is that a trade is wise only if the technology is reliable and if the person understands what it does. A pilot who relies on autopilot and loses the ability to fly by hand is dangerous when the system fails, which is why airlines require pilots to practice manual landings. The same principle applies to students and drivers: use the convenience, but keep the underlying skill alive on purpose.\n\nConvenience, then, does not make people less capable in general. It changes what they are capable of, and the responsibility lies with us to choose which skills to keep.",
  ),
  essay(
    "eng-arg-least-government",
    ARG,
    "Argument",
    "Thoreau on government",
    undefined,
    "In “Resistance to Civil Government” (1849, public domain), Henry David Thoreau writes: “‘That government is best which governs least;’ and I heartily accept it.” Consider what government should and should not do.",
    `${ARG_TASK} In your essay, defend, challenge or qualify the claim that the best government is the one that governs least.`,
    argGuide(
      "A strong thesis defines what “best” and “governs least” mean for the argument.",
      "Examples include public health measures, infrastructure, regulation of industry, civil liberties, or historical overreach.",
      "A strong response explains how the example shows that government action helps or harms, and why.",
    ),
    "The best government is not the one that governs least but the one that governs wisely: it does few things, but it does the essential ones well, and it leaves alone what it cannot improve. Thoreau’s maxim is a good warning about overreach and a poor description of good government.\n\nThoreau had reason to distrust the government of his day, which supported slavery and waged a war of conquest against Mexico. When a government lends its power to injustice, the less it governs, the less harm it does. History offers many such cases: the Fugitive Slave Act forced citizens in free states to assist in returning people to bondage, and the government’s reach, in that case, was an instrument of cruelty.\n\nBut the same history shows what a minimal government cannot do. In the nineteenth century, cities with no public water systems suffered cholera outbreaks that killed thousands. John Snow’s mapping of the 1854 London epidemic led to the closing of a single pump, an act of public authority that saved lives no individual could have saved alone. Similarly, no private citizen can build a national system of roads, protect the purity of food, or enforce a contract against a larger rival. Where problems are collective, a government that does little leaves the weak unprotected.\n\nThe difference lies in the kind of action. A government that protects rights, such as the right to speak and the right to be free from force, and supplies what only collective effort can provide, is doing what governments are for. One that dictates private belief or serves the interests of the powerful governs too much, however small it is. Quantity of governing is the wrong measure.\n\nThoreau’s maxim should therefore be revised: the best government governs only as much as justice and common need require, and no more. That standard may in some times call for less, and in others for more.",
  ),
  essay(
    "eng-arg-tradition-change",
    ARG,
    "Argument",
    "Tradition and change",
    undefined,
    "Communities often defend their traditions as sources of identity and continuity. Others argue that traditions must change in order to survive. Written for Preplira practice.",
    `${ARG_TASK} In your essay, defend, challenge or qualify the claim that the best way to preserve a tradition is to allow it to change.`,
    argGuide(
      "A strong thesis addresses the tension between preserving and changing and does not treat the two as unrelated.",
      "Examples include languages, religious practices, crafts, festivals, literary forms, or institutions that adapted or declined.",
      "A strong response explains what was preserved and what changed in the example and why the outcome supports the position.",
    ),
    "The best way to preserve a tradition is to allow it to change, provided the change keeps faith with the purpose the tradition serves. A practice that cannot adapt becomes a museum piece, while one that changes without regard to its purpose becomes something else.\n\nLanguage is the clearest example. Latin, which stopped changing when it became the language of scholarship and the Church, survives as a subject of study and ceremony but not as a speech anyone is born to. English, by contrast, has absorbed words from Norse, French and dozens of other languages, and has changed its grammar so much that Chaucer is hard to read. Yet nobody would say English has ceased to exist. The language that changed continued to belong to its speakers, and the one that was fixed became a monument.\n\nCrafts and festivals show the same pattern. The tradition of Japanese woodblock printing declined when the industry that supported it vanished, and it survives today because modern artists adapted the technique to new subjects and markets while keeping the methods of carving and printing by hand. The Mexican Day of the Dead, once a local observance, has spread across the world by adopting new forms of art and public celebration, and its central meaning, honoring the dead in the company of the living, remains.\n\nThere is a limit. A tradition altered so thoroughly that its purpose is lost has not been preserved. The commercialized festival that retains costumes but no longer honors what it commemorates is a cautionary case. The test of a good change is whether those who practice it still recognize the point of their inheritance.\n\nPreservation therefore does not mean keeping every detail intact. It means handing on the purpose of a practice in a form each generation can use, and that requires allowing the form to change.",
  ),
  essay(
    "eng-arg-travel-prejudice",
    ARG,
    "Argument",
    "Twain on travel",
    undefined,
    "Mark Twain wrote in The Innocents Abroad (1869, public domain): “Travel is fatal to prejudice, bigotry, and narrow-mindedness.” Consider whether experience of other places changes the way people think.",
    `${ARG_TASK} In your essay, defend, challenge or qualify the claim that travel is fatal to prejudice.`,
    argGuide(
      "A strong thesis responds to the strong word “fatal” and decides how far the claim holds.",
      "Examples include accounts by travelers, tourism that reinforces stereotypes, exchange programs, or people who stayed at home yet were open-minded.",
      "A strong response explains why a particular kind of travel or traveler changes or fails to change attitudes.",
    ),
    "Travel can weaken prejudice, but it does not “kill” it, as Twain claims, because what matters is not the distance covered but how the traveler meets the people and places he finds. Travel opens a door; whether anyone walks through it depends on the traveler.\n\nTwain’s own career supports his claim in part. He began as a Missouri newspaperman with the assumptions of his region, and his experience on the Mississippi, in the West and abroad, allowed him to see the cruelty of slavery and the hypocrisy of the societies that justified it. In Huckleberry Finn, the journey down the river brings a white boy to see the humanity of Jim. The experience of encountering real people in new settings dissolved a prejudice he had absorbed without thought.\n\nBut Twain’s own book The Innocents Abroad shows the other side. His fellow pilgrims on the steamship Quaker City travel to Europe and the Holy Land and, for the most part, return with their opinions unchanged, complaining that the food is bad and that the natives are dirty. They had seen the world but looked at it through the assumptions they brought. Modern tourism provides parallels: a traveler who stays in a resort, eats at familiar chains and sees a place only through a bus window may leave with prejudices intact and even confirmed by selected sights.\n\nSo the condition is contact. Exchange students who live with families, volunteers who work beside local people, and travelers who must depend on strangers for help have many chances to see the foreigner as an individual. A person who stays at home but reads widely and listens carefully can also overcome prejudice, which shows that travel is not the only road.\n\nTwain’s sentence is therefore true as an aspiration and false as a law. Travel is fatal to prejudice only for those who let it be.",
  ),
];

export const ENGLISH_LANGUAGE_FRQ: Partial<ApBank> = {
  frq: [...synthesis, ...rhetorical, ...argument],
};
