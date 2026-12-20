import type { ApBank } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP English Language and Composition Section I, reading half: sets of six questions on one
 * nonfiction passage each. All passages are original, written for Preplira practice, in the voices
 * of essays, speeches, letters and journalism. Items test the CED skill categories: rhetorical
 * situation, claims and evidence, reasoning and organization, and style.
 */

type Skill = "S" | "E" | "O" | "T";
type Q = [skill: Skill, prompt: string, key: string, w1: string, w2: string, w3: string, why: string];
type Item = Omit<TrackQuestion, "id"> & { id: string };

const SKILLS: Record<Skill, string> = {
  S: "Rhetorical situation",
  E: "Claims and evidence",
  O: "Reasoning and organization",
  T: "Style",
};
const NOTE = "Written for Preplira practice.";

/** Shorter wording for answer keys, so the key is not routinely the longest choice. */
const K: Record<string, string> = {
  "letters-1": "urge readers to keep a slower form of writing",
  "letters-2": "account for the candor of letters by contrast",
  "letters-4": "move the reader from the gain to its cost",
  "letters-5": "conceding the value of speed before limiting it",
  "letters-6": "adds that long letters benefit the writer too",
  "library-1": "persuade the council that the room is worth its cost",
  "library-3": "arguing that ambition depends on seeing others succeed",
  "library-4": "a figure for the room as open possibility",
  "library-5": "recasting the request as an economic investment",
  "library-6": "recast the choice as a test of the town’s values",
  "flood-2": "give documentary support to the town’s suspicion",
  "flood-3": "gently ironic, hinting at growing resentment",
  "flood-4": "the damage, to the relief work, to the question of cause",
  "flood-5": "local residents with a stake in the recovery",
  "walking-1": "defend a practice others see as wasteful",
  "walking-2": "turning the neighbors’ criticism back on them",
  "walking-3": "that a task narrows what attention takes in",
  "walking-4": "the woodpecker at the dead elm",
  "walking-6": "calm acceptance that needs no agreement",
  "start-times-1": "ground the argument in a familiar scene",
  "start-times-2": "that later starts bring better sleep and health",
  "start-times-3": "granting their force but reclassifying them",
  "start-times-5": "expose an inconsistency in how we treat teenagers",
  "start-times-6": "the purpose of schooling, reframing the question",
  "forecast-1": "show why percentage forecasts are honest",
  "forecast-2": "explaining why early forecasts were vague",
  "forecast-4": "used vagueness to avoid being proved wrong",
  "forecast-5": "correct a common intuition about errors",
  "forecast-6": "generalizes to how people treat experts",
  "failure-1": "break from the usual rosy graduation advice",
  "failure-3": "signal a turn from pain to unexpected value",
  "failure-4": "the lessons about his friends and his confidence",
  "failure-5": "rejects a platitude but keeps a positive point",
  "failure-6": "urge the graduates to risk failure",
  "arts-letter-2": "her own thirty-four years of teaching",
  "arts-letter-3": "redefining the arts as builders of attention",
  "arts-letter-4": "state a view she means to rebut",
  "arts-letter-5": "narrow her objection so she is not dismissed",
  "railway-time-1": "show how a practical need created a standard",
  "railway-time-2": "show a town’s reluctance to give up local time",
  "railway-time-3": "an account of change, with resistance",
  "railway-time-4": "grant the anecdote’s charm, then give its meaning",
  "railway-time-6": "show how natural a human convention can seem",
  "street-trees-1": "argue that unequal shade is a health problem",
  "street-trees-2": "that canopy tracks income and segregation",
  "street-trees-3": "a reframing that raises the stakes",
  "street-trees-5": "slow payoff versus quick political credit",
  "street-trees-6": "turns from diagnosis to recommendations",
  "translation-1": "show the problem through an example",
  "translation-2": "a metaphor for lifeless literal accuracy",
  "translation-4": "that words rarely match one for one",
  "translation-5": "a paradox widening what faithfulness means",
  "translation-6": "reasoned discussion ending in a personal judgment",
  "noise-1": "show that we tune out constant sound",
  "noise-3": "a figure that borrows accounting language",
  "noise-4": "rejecting an extreme before proposing regulation",
  "noise-5": "end with a wry link between anecdote and society",
  "noise-6": "wryly resigned about the city’s superficial fixes",
  "lighthouse-2": "unused to company and formally polite",
  "lighthouse-3": "his daily ritual of cleaning the lens",
  "lighthouse-4": "his daily labor to his bond with distant ships",
  "lighthouse-5": "a wry admission that the ships fill his nights",
  "suffrage-speech-1": "show persistence while setting up her rebuttals",
  "suffrage-speech-2": "a series of objections, each answered",
  "suffrage-speech-3": "that women’s toil refutes the tenderness claim",
  "suffrage-speech-4": "a maxim exposing the objection’s flaw",
  "suffrage-speech-6": "a challenge to the audience’s conscience",
  "handwriting-1": "qualify a well-known study’s usual lesson",
  "handwriting-2": "warn against a hasty inference",
  "handwriting-3": "that replications gave mixed results",
  "handwriting-5": "draw a broader lesson about effort",
  "handwriting-6": "ask what a method demands, not how efficient",
  "common-pasture-1": "challenge a popular conclusion with real cases",
  "common-pasture-2": "real cases of commons managed without ruin",
  "common-pasture-4": "a contrast limiting the parable’s authority",
  "common-pasture-5": "strengthen credibility by admitting limits",
  "common-pasture-6": "a measured call to examine influential ideas",
  "maps-1": "urge critical reading of maps’ aims and omissions",
  "maps-3": "a paradox that previews the essay’s theme",
  "maps-4": "a transition stating a principle from the example",
  "maps-5": "that what a map omits can shape understanding",
  "maps-6": "a reversal showing the blank was a human choice",
};

let placed = 0;
const items: Item[] = [];

/** Builds one reading set; the key rotates through the four positions across the bank. */
function set(id: string, title: string, intro: string, paragraphs: string[], qs: Q[]) {
  const passage: TrackPassage = { id: `eng-r-${id}`, title, intro: `${intro} ${NOTE}`, paragraphs };
  qs.forEach(([skill, prompt, key, w1, w2, w3, why], i) => {
    const at = (placed + i * 3 + Math.floor(placed / 4)) % 4;
    const choices = [w1, w2, w3];
    const answerText = K[`${id}-${i + 1}`] ?? key;
    choices.splice(at, 0, answerText);
    items.push({
      id: `eng-r-${id}-${i + 1}`,
      skill: SKILLS[skill],
      passage,
      prompt,
      choices,
      answer: at,
      explanation: why,
    });
    placed += 1;
  });
}

// ---------------------------------------------------------------- set 1
set(
  "letters",
  "On the Decline of the Letter",
  "An essay in the manner of a nineteenth-century periodical.",
  [
    "There was a time, within the memory of persons not yet old, when a family’s whole history lay in a drawer. It was not written as history; no one thought of it so. It was written as news, as thanks, as complaint, as the plain business of keeping one house in touch with another. Yet when the drawer was opened a generation later, the bundles tied in ribbon proved to contain more of the truth about a household than any chronicle could.",
    "The reason is that a letter is written to someone. A diarist addresses himself and may therefore flatter himself; a historian addresses posterity and may therefore pose. But the writer of a letter must reckon with a particular reader who knows the facts, who will notice an evasion, and whose affection or patience has to be secured by the next page. Under that pressure the writer becomes candid in spite of herself. She mentions the burnt loaf along with the engagement, the leaking roof along with the harvest.",
    "We are told, with some satisfaction, that the telegraph and the penny post have made correspondence more general than ever. I do not deny it. More messages pass daily than our grandfathers could have imagined. But observe what has been exchanged for this abundance. The telegram must be paid for by the word, and so it is stripped of everything that is not strictly news; it has no room for the burnt loaf. The hurried note, dashed off between engagements, is stripped of everything that is not strictly convenient. Each is faithful to its purpose, and each is useless to the future.",
    "I do not propose that we abolish the telegraph. I propose only that we keep, for those we love, one corner of our lives in which speed is not the first virtue. Let the quick matters go by wire; but let a letter be written now and then, at length and at leisure, by a person who has sat down on purpose. It will cost an evening. It will be worth, to some grandchild rummaging in a drawer, a good deal more than the evening cost.",
    "Nor is the benefit only to the reader of the future. The writer of a long letter finds, midway through the second sheet, that she thinks differently from the way she did at the first. The act of addressing another mind at length is a form of thinking, and those who abandon it will find that they have abandoned something besides a custom.",
  ],
  [
    ["S", "The author’s primary purpose in the essay is to", "urge readers to preserve a slower, fuller form of writing that the new technologies are crowding out", "defend the telegraph against critics who say it has damaged family life", "describe how a typical household stores its old correspondence", "argue that diaries and histories are less reliable than private letters", "The essay concedes the telegraph’s usefulness but spends its energy recommending leisurely letters, so its purpose is advocacy for that practice, not an attack on the new technology or a catalogue of storage habits."],
    ["O", "The second paragraph functions mainly to", "explain why letters tend to be candid by contrasting them with two other kinds of writing", "show that the diarist is less honest than the historian", "illustrate with a single example how families lost their histories", "introduce the objection that the author later rebuts", "The paragraph sets the letter against the diary and the history to account for its honesty; it does not rank diarist and historian, narrate a loss, or voice an objection."],
    ["E", "Which detail from the passage most directly supports the claim that letters preserve ordinary truths about households?", "the burnt loaf and the leaking roof mentioned alongside the engagement and the harvest", "the telegram’s being paid for by the word", "the bundles tied in ribbon found in the drawer", "the penny post’s spread of correspondence", "The loaf and the roof are the homely particulars a candid letter includes; the ribbon and the postage are circumstances of storage and delivery, not evidence of what letters reveal."],
    ["T", "In the third paragraph, “observe what has been exchanged for this abundance” most nearly serves to", "turn the reader from the gain in volume toward what the gain has cost", "reject the claim that more messages are now sent", "introduce a statistical comparison of past and present", "apologize for the writer’s earlier criticism", "The imperative redirects attention from the concession about volume to the loss, setting up the point about stripped content; it grants rather than denies the increase."],
    ["O", "The author’s argument in the fourth paragraph depends on which of the following moves?", "granting the value of fast communication before limiting its place in a person’s life", "denying that the telegraph serves any real purpose", "appealing to the authority of earlier generations", "predicting that the letter will soon disappear entirely", "The writer keeps quick matters for the wire while reserving one corner for letters, a concession followed by a limit; nothing there dismisses the telegraph or relies on forecasts."],
    ["T", "The final paragraph introduces a new claim that primarily", "extends the argument by suggesting that writing a long letter benefits the writer as well as the reader", "contradicts the earlier argument about the reader of the future", "shifts to a personal anecdote about a particular letter", "undermines the essay’s earlier appeal to posterity", "After stressing the future reader, the closing adds that the writer gains too, so the argument widens rather than reverses; no anecdote appears."],
  ],
);

// ---------------------------------------------------------------- set 2
set(
  "library",
  "The Reading Room",
  "A speech to a town council, in the manner of an early twentieth-century civic address.",
  [
    "Gentlemen of the Council, you have before you a request for money, and I will not pretend that it is a small one. The sum for the new reading room would build four hundred yards of paved road, and there is not a man in this chamber who has not been asked, this winter, to account for the state of the roads. I come, therefore, not to wave aside your hesitation but to ask that you weigh it against something that cannot be seen in a ledger.",
    "Consider who walks into the existing reading room, a single cold chamber over the grain exchange. In the last year its keeper counted nine thousand visits. Some of those who came were clerks improving their arithmetic in the evenings; some were the wives of mill hands, who read the newspapers there because they cannot afford to take one at home; and a great many were children, who stood, for there are only eleven chairs. A town that has put eleven chairs at the disposal of its children has made a statement about its priorities, whether it meant to or not.",
    "I know the objection. It is said that those who truly wish to learn will find a way, that books can be bought, that the ambitious will always manage. I answer that this is true only of those who already believe their ambition to be reasonable. A boy whose father drives a cart does not decide, one fine morning, to be an engineer; he must first see that such a thing is done by people like him. The reading room is where he sees it. It is, if you will allow me, a room in which the question “Why not I?” can be asked without cost.",
    "Nor is the matter merely one of charity. A road carries goods, but a reader carries ideas, and ideas, once brought into a town, are the one cargo that is never used up by the carrying. The mill owners among you know very well that the foreman who can read a drawing is worth two who cannot. The reading room will be a cheaper school than any you could found, and it will teach those who have no leisure for any other.",
    "I do not ask you to choose between the road and the room. I ask you to consider which of the two the town will be proud, in fifty years, to have built first.",
  ],
  [
    ["S", "The speaker’s primary rhetorical purpose is to", "persuade the council that the benefits of a reading room justify its cost despite competing needs", "accuse the council of neglecting the town’s roads", "report the findings of a survey of library use", "inspire the audience to donate private funds to the library", "He acknowledges the cost and the road problem, then argues the room is worth more; he does not blame the council, merely report numbers, or ask for private donations."],
    ["E", "The speaker uses the detail about “eleven chairs” primarily to", "dramatize how inadequate the present facility is for the children who depend on it", "prove that the present reading room is rarely visited", "suggest that the keeper is careless in managing the room", "compare the library with the grain exchange below it", "Pairing nine thousand visits with eleven chairs shows demand outrunning provision, a pointed contrast; the figure on visits actually shows heavy use, not rare visits."],
    ["O", "In the third paragraph, the speaker responds to the objection that the ambitious will find a way by", "arguing that ambition itself often depends on seeing that people like oneself can succeed", "denying that books can be purchased by ordinary families", "agreeing that the objection is correct and then withdrawing the request", "citing a legal obligation of the council to educate children", "The reply grants some truth then limits it: only those who already think ambition reasonable will persist, so a place to see examples matters; the speaker never concedes the whole point."],
    ["T", "The phrase “a room in which the question ‘Why not I?’ can be asked without cost” is best described as", "a figurative description that presents the library as a space of possibility for the poor", "a literal account of how the room is administered", "an allusion to a famous speech on education", "a rhetorical question directed at a council member", "The line is metaphorical in that the room is not literally a place where a question is asked; it condenses the argument about aspiration for those without means."],
    ["O", "The fourth paragraph shifts the argument by", "recasting the request from an act of charity into an investment that benefits the town’s economy", "abandoning the appeal to the poor for an appeal to the wealthy’s pity", "restating the objection that the cost is too high", "conceding that roads are more important than ideas", "The speaker moves from fairness to usefulness, arguing a foreman who reads is worth more; the appeal is to self-interest, not pity, and roads are not ranked above ideas."],
    ["T", "The speaker’s closing sentence primarily serves to", "reframe the decision as a lasting judgment about the town’s values rather than a choice between two expenses", "withdraw the request for funds in favor of the road", "predict that the road will be built regardless", "offer a compromise that splits the sum between two projects", "He explicitly refuses the either-or and raises the question of what the town will be proud of in fifty years, shifting the frame to long-term values; there is no compromise offered."],
  ],
);

// ---------------------------------------------------------------- set 3
set(
  "flood",
  "After the Water Went Down",
  "A newspaper report in the manner of an 1890s river-town daily.",
  [
    "MILLBROOK, Thursday. The river that rose over its banks on Monday night went back to them on Wednesday, and the town it left behind is a long grey smear of mud, drowned cellars and furniture standing in the road to dry. By the count of the relief committee, one hundred and twelve families have lost the whole of their ground floors, and thirty-one have nothing above the waterline worth the name of a home.",
    "The committee, which sat for the first time on Tuesday in the Methodist schoolroom, has done its work with a promptness that the town’s older citizens say they have not seen since the fire of ’78. Mr. Alder, the mill’s paymaster, announced on Wednesday that the company would advance a week’s wages to every hand regardless of whether the mill could yet be reopened. This was received, a person present reports, in a silence that was not ungrateful but was not quite cheerful either, since the same company’s dam, built three years ago above the town against the advice of the old engineer, is generally believed to have made the flood worse.",
    "That belief is not confined to the lower streets. Mr. Dunstan, who keeps the hardware shop on Mill Lane and who is by no means a man given to complaint, said yesterday that he had warned the directors in writing in the spring of the previous year. He showed this reporter a copy of the letter. It is brief and courteous and predicts, in so many words, “a rising of the water above the lower bridge in any wet season.” The directors have not, as of this writing, answered inquiries.",
    "Meanwhile the work of the town goes on. A kitchen has been established in the Odd Fellows’ hall, where Mrs. Ferris and eleven other women cooked, by the committee’s reckoning, nine hundred meals on Wednesday alone. Boys of the high school, released from lessons by the principal, carried bedding up from the low streets in handcarts. A barber named Hollis, whose shop was spared, has put his two chairs at the disposal of anyone who wishes a shave and has declined payment from all.",
    "It will be a month, the committee estimates, before the last cellar is dry, and longer before the mill’s great wheel turns again. Whether the town will turn, in that month, from relief to reckoning is a question on which opinion is already forming in the kitchen of the Odd Fellows’ hall, where the cooks, as they stir, have been heard to discuss the dam rather more freely than the soup.",
  ],
  [
    ["S", "The reporter’s approach to the paymaster’s announcement is best described as", "reporting the company’s generosity while noting a reason the town’s response was restrained", "praising Mr. Alder as the hero of the flood relief", "implying that the wage advance was a bribe to prevent lawsuits", "treating the announcement as unrelated to the flood’s causes", "The report credits the advance and then explains the muted reaction by the dam; it neither lionizes Alder nor accuses him of bribery, and it ties the matter directly to the flood’s cause."],
    ["E", "The reporter’s inclusion of Mr. Dunstan’s letter primarily serves to", "give documentary support to the town’s suspicion about the dam", "show that Mr. Dunstan is a man who often complains", "demonstrate the directors’ willingness to answer criticism", "provide a technical description of the dam’s construction", "A courteous, dated warning predicting the exact danger gives the rumor evidence; the passage calls Dunstan unlikely to complain and notes the directors have not answered."],
    ["T", "The description of the cooks who “discuss the dam rather more freely than the soup” is best characterized as", "gently ironic, suggesting resentment is growing under the surface of the relief effort", "openly hostile toward the women who are working in the kitchen", "purely descriptive, with no implication beyond the literal talk", "a humorous aside meant to lighten an otherwise grave report", "The comparison with the soup hints that blame is stirring in the community without stating it outright, an understated irony rather than hostility, pure description or simple comedy."],
    ["O", "The report’s structure moves from", "the extent of the damage to the community’s organized response, the question of cause, and a look ahead", "a history of the dam to the personal losses of its victims", "an analysis of the mill’s finances to a call for rebuilding", "the testimony of one witness to a general conclusion about floods", "Damage, relief work, the dam controversy and the closing anticipation appear in that order; the passage contains no financial analysis or history of the dam."],
    ["S", "Which of the following best describes the intended audience of the report?", "residents and neighbors of the river town who have a stake in the recovery and the dispute", "engineers who design dams for manufacturing companies", "distant readers unfamiliar with the town’s geography", "company directors seeking guidance on public relations", "References to Mill Lane, the Odd Fellows’ hall and “the fire of ’78” assume local knowledge, pointing to a community readership rather than outsiders or specialists."],
    ["T", "The sentence listing “mud, drowned cellars and furniture standing in the road to dry” primarily establishes", "a concrete, unsparing picture of the damage that makes the later numbers vivid", "the reporter’s lack of sympathy for the victims", "a cheerful tone that contrasts with the facts", "a technical explanation of how floods spread", "The sensory details give the figures that follow human weight; the tone is sober, not cheerful, and the sentence does not explain flood mechanics."],
  ],
);

// ---------------------------------------------------------------- set 4
set(
  "walking",
  "Four Hours Without a Destination",
  "An essay in the tradition of the American nature essay.",
  [
    "I have a rule, which I keep imperfectly, of spending four hours of each day out of doors with no object in view. I do not mean exercise, which has an object, nor botany, which has another. I mean walking in the sense in which a person walks who has agreed not to arrive. When I tell my neighbors of this rule they are polite about it, as people are about the harmless eccentricities of the idle, and I do not blame them. Four hours is a large fraction of a working day.",
    "Yet I notice that the objections come most strongly from those who spend a great deal of time on errands that accomplish nothing. A man who has driven nine miles to sign a paper he has not read has no right to look sternly at one who has sauntered nine miles to look at a swamp. Both have consumed a morning; only one has been permitted to see anything.",
    "For that is the point of the exercise. The eye, when it is bound to an errand, becomes a servant of the errand. It reports the road and the clock, and shuts out the rest, as a clerk shuts out all but the figures in his ledger. Let the errand be taken away, and the eye turns, slowly at first and then eagerly, to the things it had been forbidden to notice: the way the light is laid, in October, in long yellow bars between the trunks; the several kinds of silence that belong to different groves; the habits of a woodpecker who returns every day to the same dead elm.",
    "I do not claim that these observations are useful. If I did, I should have given them an object, and the whole virtue of the walk would be gone. I claim only that a life in which they are never made is a poorer life than it knows, and that the poverty is of a particular kind: it does not feel like poverty. Nobody who has never noticed a woodpecker misses him. That is precisely what makes the loss so difficult to argue against, and so easy to suffer.",
    "I return home at the end of these hours with nothing to show. My neighbors, who see me come up the road empty-handed, take it for confirmation of their opinion. I let them. It is a modest satisfaction to carry about one’s riches where no one can find them.",
  ],
  [
    ["S", "The author’s primary rhetorical aim in the essay is to", "defend a practice that others consider wasteful by showing what it makes possible", "offer a practical guide to the best walking routes in a region", "criticize neighbors who disagree with the author", "document the author’s work as a botanist", "He admits his practice looks idle then argues for the perception it allows; the essay is neither a guide, an attack on neighbors, nor a naturalist’s report."],
    ["O", "The second paragraph advances the argument by", "turning the neighbors’ criticism back on them through a comparison", "providing statistical evidence of the value of leisure", "introducing a counterargument that the author concedes", "describing a specific walk in chronological detail", "The man who drives nine miles to sign an unread paper is set beside the saunterer to expose the neighbors’ inconsistency; it is an argument by analogy, not statistics or narration."],
    ["T", "The comparison of the eye to a clerk (“as a clerk shuts out all but the figures in his ledger”) primarily conveys", "that attention narrowed by a task excludes everything not related to it", "that clerks are careless observers of the world around them", "that the eye grows weak through overwork", "that the author once worked as a clerk", "The simile is about selective attention: the task limits what is seen, just as the ledger limits the clerk’s view; it does not criticize clerks or give biography."],
    ["E", "Which detail from the third paragraph best illustrates what the “errandless” eye notices?", "the woodpecker that returns each day to the same dead elm", "the clock that governs the clerk’s attention", "the nine miles driven to sign a paper", "the neighbors’ polite response to the rule", "The woodpecker’s routine is one of the things freed attention catches; the clock, the drive and the neighbors belong to the errand-bound world the paragraph contrasts it with."],
    ["T", "The sentence “Nobody who has never noticed a woodpecker misses him” is best understood as", "a paradoxical remark showing why the loss of attention is hard to recognize", "a humorous digression with no bearing on the argument", "a literal claim about the rarity of woodpeckers", "an admission that the author’s argument is weak", "The line points out that you cannot miss what you have never known, explaining why the poverty described does not feel like poverty; it strengthens, not weakens, the argument."],
    ["S", "The final paragraph suggests the author’s attitude toward the neighbors’ opinion is one of", "calm, mildly ironic acceptance that does not require their agreement", "bitter resentment at being misunderstood", "eager hope of eventually persuading them", "indifference to everything outside the walks themselves", "He lets them keep their view and calls his riches a modest, hidden satisfaction, which is wry contentment rather than bitterness or an urge to convert them."],
  ],
);

// ---------------------------------------------------------------- set 5
set(
  "start-times",
  "Let Them Sleep",
  "A contemporary newspaper opinion column.",
  [
    "At 6:40 on a weekday morning, the parking lot of my local high school is already filling with yellow buses. The first bell is at 7:25. A fifteen-year-old who rides one of those buses has likely been awake since 5:50, which for a typical teenager is the equivalent, in biological terms, of being woken at four in the morning. We would never schedule surgeons or pilots that way. We do it to children, and then we are surprised when they nod off in second period.",
    "The science here is not new. Around puberty, the body’s internal clock shifts by about two hours, so that teenagers do not feel sleepy until roughly eleven at night and need nine hours to function well. A teenager forced to wake at 5:50 is therefore not lazy or undisciplined; she is being asked to do something her biology does not allow. Studies of districts that have moved their start times later find, consistently, that students sleep longer, are tardy less often, and report lower rates of depression. One widely cited review found a decline in car accidents among teenage drivers in a county that moved its first bell from 7:30 to 8:45.",
    "The objections are practical, and I take them seriously. A later morning means a later afternoon, which collides with sports practices, after-school jobs, and the care of younger siblings. Bus schedules, designed around three tiers of schools, would have to be rebuilt, at a cost that no superintendent welcomes. Those are real obstacles. But notice that every one of them is an argument about adult convenience, and that each can be solved with money or with schedules. A teenager’s sleep cannot be solved with money. It can only be given or withheld.",
    "I suspect that the true resistance is cultural. Many of us were raised to regard early rising as a virtue and sleep as a reward for work completed. It is an appealing idea, and it has the sanction of a thousand proverbs. But a proverb is not an experiment. The experiments, repeated in district after district, say that a school day beginning at 8:30 produces students who are healthier and more alert.",
    "If the point of a school is to educate, then the question of when the day begins is not a question of tradition. It is a question of whether the students are awake.",
  ],
  [
    ["S", "The columnist’s opening description of buses in the parking lot primarily serves to", "ground the argument in a familiar, concrete scene before introducing the issue", "criticize the school’s transportation department", "provide data about student attendance", "express nostalgia for the author’s own school days", "A vivid local image invites readers into the problem and sets up the claim about early hours; it is not a critique of the bus system, attendance data or nostalgia."],
    ["E", "Which claim in the second paragraph is supported by the columnist’s reference to a study of districts that moved their start times?", "that later start times are linked to better outcomes for students’ sleep and health", "that teenagers’ internal clocks shift by two hours", "that high school students are generally lazy", "that early start times improve academic performance", "The studies cited show longer sleep, fewer tardies and less depression after the change; the clock shift is stated as background and the idea that early starts help is opposed."],
    ["O", "The third paragraph handles opposing views by", "conceding that they are practical and then arguing they concern adult convenience rather than students’ needs", "dismissing them without acknowledging their force", "accepting them and withdrawing the proposal", "attributing them to a lack of scientific knowledge", "The writer grants the obstacles are real, then reclassifies them as solvable convenience issues versus a need that money cannot fix; he neither ignores nor yields to them."],
    ["T", "In the fourth paragraph, “a proverb is not an experiment” is best described as", "a concise contrast that discounts tradition as evidence in favor of tested findings", "an appeal to the authority of folk wisdom", "a literal statement about scientific method", "a joke aimed at the district’s superintendent", "The aphorism sets inherited sayings against empirical results, ranking the latter; it does not appeal to proverbs, define method or target an individual."],
    ["S", "The columnist’s comparison of teenagers to surgeons and pilots most clearly aims to", "provoke readers to see the inconsistency in how society treats the sleep of young people", "suggest that teenagers should be trained for demanding careers", "argue that surgeons and pilots need more sleep than students do", "demonstrate that teenagers are more skilled than adults", "The contrast highlights that we protect adults’ alertness but not children’s; it is not about careers, relative need or skill."],
    ["T", "The concluding sentences shift the argument’s focus to", "the fundamental purpose of schooling, which reframes the question as one of function rather than custom", "a personal account of the author’s own sleep habits", "the financial cost of rebuilding bus schedules", "a request that readers contact their school boards", "The close ties the schedule to the purpose of school (education) and dismisses tradition as the issue; money, personal anecdote and a call to contact officials do not appear."],
  ],
);

// ---------------------------------------------------------------- set 6
set(
  "forecast",
  "The Honest Forecast",
  "A magazine essay on weather prediction.",
  [
    "When the meteorologist says there is a forty percent chance of rain tomorrow, a surprising number of listeners conclude that she does not know. It is a natural reaction. We are accustomed to experts who tell us what will happen, and a number between zero and one hundred sounds like a way of refusing to say. Yet the percentage is not an evasion. It is the most honest sentence in the broadcast, and it took a century of argument to learn how to say it.",
    "In the 1860s the first public forecasters in Britain and the United States issued flat predictions: rain, fair, storm. Their errors were frequent and conspicuous, and the public mocked them. In the 1860s, the naval officer who had organized the British service was worn down by a season of newspaper ridicule. The lesson his successors drew was cautious: say less, and say it vaguely. For decades, forecasts were phrased in a deliberately fuzzy dialect of “unsettled” and “possible showers,” so that no one could be proved wrong.",
    "The modern probability forecast arrived in the middle of the twentieth century, when statisticians pointed out something that now seems obvious. A forecast that cannot be wrong cannot be useful, either. If a forecaster says “forty percent” on a hundred separate days, and it rains on about forty of them, then her forecasts are exactly as good as they can be, though on each particular day she is certain to be, in a sense, wrong: it either rained or it did not. What can be judged is the pattern, and a pattern can be checked.",
    "That last fact has a consequence that most of us have not absorbed. A forecaster who says “ten percent” and sees rain has not made a mistake; ten percent events are supposed to happen about one day in ten. Conversely, a forecaster who never predicts rain above fifty percent, however bad the sky looks, is not being careful. She is being useless, for her numbers carry no information that her listeners could use to decide whether to take an umbrella.",
    "The deeper lesson is not about weather. We demand of experts a certainty they cannot supply, and we punish the ones who admit to doubt. The forecasters, over a century and a half, have learned to say precisely how much they do not know. The rest of us might learn to hear it.",
  ],
  [
    ["S", "The author’s main purpose in the essay is to", "explain why probability forecasts are an honest and useful way to communicate uncertainty", "persuade readers that meteorologists are unreliable", "recount the biography of a nineteenth-century naval officer", "provide instructions for interpreting weather maps", "The essay opens with a misunderstanding and spends its length showing why percentages are honest and useful, extending to a general lesson; it defends rather than doubts forecasters."],
    ["O", "The second paragraph contributes to the essay’s development by", "providing a historical explanation for why forecasters long avoided precise statements", "contrasting British forecasting with American forecasting", "introducing the technical terminology used in the rest of the essay", "arguing that public ridicule is always deserved", "The ridicule-and-caution history explains the decades of vague phrasing that the modern percentage later replaced; the paragraph does not compare nations or define terms."],
    ["E", "The author’s example of a forecaster who says “forty percent” on a hundred days is used to show that", "a forecast can be judged by its record across many cases rather than by a single day", "forecasters are right most of the time", "single-day forecasts are always incorrect", "forty percent is the ideal prediction for rain", "The forty-in-a-hundred example shows that quality is measured over a pattern, since any single day looks right or wrong; it makes no claim about overall accuracy or an ideal number."],
    ["T", "The phrase “a deliberately fuzzy dialect of ‘unsettled’ and ‘possible showers’” suggests that early forecasters", "used vague language as a means of protecting themselves from criticism", "invented a new technical vocabulary to describe the weather precisely", "wrote primarily for a regional audience that spoke a dialect", "were uncertain about the meaning of the words they used", "“Deliberately” and the purpose clause (so that no one could be proved wrong) show the vagueness was a defense, not precision, regional speech or confusion."],
    ["O", "The fourth paragraph primarily serves to", "draw out a consequence of the earlier argument that corrects a common intuition about forecasting errors", "introduce a competing theory of probability", "provide a counterexample that weakens the claim in paragraph three", "summarize the history given in paragraphs two and three", "It follows the logic of the third paragraph to explain that a ten percent rain is not an error and that cautious forecasts can be useless, correcting a common intuition rather than contradicting the earlier claim."],
    ["T", "The final paragraph differs from the preceding ones in that it", "generalizes from forecasting to a broader claim about how people treat experts", "returns to the opening anecdote of the forty percent forecast", "abandons the essay’s argument in favor of a call to action", "introduces new historical evidence about the nineteenth century", "The close lifts the lesson beyond weather to our demand for certainty from experts; it neither retells the opening, issues a task, nor adds history."],
  ],
);

// ---------------------------------------------------------------- set 7
set(
  "failure",
  "What the Fall Teaches",
  "A commencement address to a graduating class of a small college.",
  [
    "Members of the graduating class, families, and faculty who have survived four years of my jokes in the corridor: I am told that a commencement speaker must give advice, and I have been trying for a month to think of any that I am sure of. I am sure of one thing. Some of you will fail, and sooner than you expect.",
    "I say this not to alarm you but because no one said it to me. When I stood where you are sitting, I was assured by a succession of distinguished persons that I could be anything I wished, and I believed them. I believed them right up to my third year after graduation, when the small magazine I had founded with two friends and every dollar we had went out of business on a Tuesday, and I discovered that nobody had told me what it feels like to be, at twenty-six, entirely wrong.",
    "What it feels like, I can now report, is not dramatic. It is not a thunderclap. It is a long quiet weekend in which you reread the same page of a newspaper and wonder why the people on the train look so unbothered. Failure, in my experience, rarely announces itself with a bang; it arrives as a series of small subtractions, each of which could be explained, until the sum cannot.",
    "But here is what I did not expect. The year after the magazine closed was the most educational of my life. I learned how to read a balance sheet, because I had to explain mine to a bank. I learned which of my friends would telephone and which would not, a lesson I recommend to nobody and cannot recommend against. And I learned, slowly, that the confidence I had mistaken for ability was only the absence of any test.",
    "So I will not tell you that failure is a gift. It is not; it is an expense, and the bill arrives all at once. I will tell you only that the expense is survivable, that it buys information available nowhere else, and that people who have paid it tend to be gentler, in the end, with those who owe the same. Go and attempt something large enough to fail at. Then come back, and tell the next graduating class what it cost.",
  ],
  [
    ["S", "The speaker’s opening remarks about the “distinguished persons” who gave him advice establish that he", "intends to depart from the usual optimistic advice given at commencements", "believes that distinguished persons give bad advice in general", "regrets not studying more during college", "was a dissatisfied student who did not attend ceremonies", "He contrasts what he was told with what he wished he had been told, signaling a corrective to graduation optimism; he does not condemn advisers wholesale or confess to academic regret."],
    ["T", "The sentence “Failure, in my experience, rarely announces itself with a bang; it arrives as a series of small subtractions” is notable for its use of", "an extended metaphor drawn from arithmetic to describe gradual loss", "a technical term from the business world", "a rhetorical question to challenge his audience", "a direct allusion to literary works about failure", "Subtractions and sum extend a single mathematical image across the sentence and the next clause; nothing in it is a question, allusion, or business jargon."],
    ["O", "The fourth paragraph begins with “But here is what I did not expect” in order to", "signal a turn from the pain of failure to the unexpected value it produced", "introduce an objection from an imagined listener", "return to the opening joke about his corridor", "change the topic from failure to friendship", "The phrase pivots from the quiet misery of the third paragraph to the benefits, so it marks a reversal in the argument; it does not voice an objection or switch topics."],
    ["E", "Which detail best supports the speaker’s claim that failure “buys information available nowhere else”?", "learning which friends would telephone and recognizing that confidence had only reflected the lack of any test", "the magazine’s having been founded with two friends", "the year following the magazine’s closure being the shortest of his life", "the commencement speaker’s duty to give advice", "The two lessons about friends and his own confidence are exactly the kind of knowledge he says failure supplied; the founding and the speaker’s duty are background, and the year was described as educational."],
    ["T", "By saying “I will not tell you that failure is a gift. It is not; it is an expense,” the speaker", "rejects a common platitude while keeping a positive conclusion about the value of failure", "contradicts his earlier statements about what he learned", "expresses bitterness that failure was costly", "suggests that students should avoid risk", "He refuses the cliché but still argues the expense is survivable and buys information, so the stance is qualified, not contradictory, bitter, or cautious."],
    ["S", "The closing imperative, “Go and attempt something large enough to fail at,” suggests that the speaker’s ultimate purpose is to", "encourage the graduates to take risks and to share what they learn", "warn them that most ventures are doomed", "offer them a plan to avoid failure after college", "ask them to repay the college for his education", "The command is an invitation to risk, with a return to report what it cost, so it encourages bold attempts; it does not predict doom, prevent failure, or ask for money."],
  ],
);

// ---------------------------------------------------------------- set 8
set(
  "arts-letter",
  "Letter to the Board of Education",
  "A letter from a retired music teacher, in the manner of an early twentieth-century public letter.",
  [
    "To the Gentlemen of the Board: I have read in this morning’s paper that the Board proposes, in the interest of economy, to discontinue the instruction in music and drawing in all the lower grades, and to apply the saving, which I understand to be some eleven hundred dollars, to the purchase of new arithmetic texts. I write as one who taught in the public schools of this city for thirty-four years, and I ask your patience for a few observations.",
    "I do not suppose that the Board acts from any dislike of the arts. I suppose, rather, that you regard them as ornaments, pleasant to have in prosperous years and the first to be put aside in lean ones. This is a reasonable notion, and it is mistaken. In thirty-four years I did not once meet a child who learned to sing in tune and was therefore worse at sums. I met a great many who were slow at their sums, and whose first confidence in themselves came, to their evident surprise, from the discovery that they could draw a horse or hold a part in a round.",
    "Consider what each of these exercises demands. To sing in a group requires that a child listen to the others, and attend to a signal, and hold her own line while the rest hold theirs. To draw requires that he look at a thing as it is and not as he has been told it looks. These are not ornaments. They are, if I may say so, the foundation of the very habits of attention on which the lessons in arithmetic depend.",
    "I should not wish to be thought to oppose the new texts. I have no doubt that they are excellent. But a book is of use only to a child who has been taught to attend to it, and attention is not taught by books alone. If the Board must save eleven hundred dollars, I would suggest that it save it in some quarter where a child’s habits of mind are not at stake.",
    "I remain, gentlemen, with all respect for your difficult office, your obedient servant.",
  ],
  [
    ["S", "The writer’s rhetorical stance toward the Board in the second paragraph is best described as", "respectful but firm, granting good intentions while challenging a premise", "hostile, accusing members of hating the arts", "deferential, accepting the Board’s reasoning completely", "sarcastic, mocking the Board’s economic concerns", "She assumes the Board means well yet calls its notion mistaken, a courteous disagreement; accusation, surrender, and mockery are all absent."],
    ["E", "The writer’s evidence in the second paragraph that arts do not harm learning consists primarily of", "her observations from thirty-four years of teaching", "results from a controlled study of students", "quotations from respected educators", "statistics from other cities’ schools", "She appeals to personal experience as a teacher (no child worse at sums for singing in tune); no study, quotation or statistics appears in the letter."],
    ["O", "The third paragraph advances the argument by", "redefining the arts as practices that build the attention that other subjects require", "listing the costs of music and drawing supplies", "narrating a single classroom incident", "comparing the Board’s decision with those of other cities", "She argues singing and drawing train listening and looking, the foundation of attention that arithmetic depends on; there is no list of costs, anecdote or comparison."],
    ["T", "The phrase “ornaments, pleasant to have in prosperous years” is used by the writer to", "state, in order to rebut, the view that the arts are decorative extras", "praise the arts for their beauty", "criticize wealthy citizens of the city", "describe the school’s physical decoration", "She names the Board’s assumed metaphor of arts as ornaments and then says it is mistaken, rebutting a view; the metaphor is not her own praise or a literal description."],
    ["S", "In the fourth paragraph, the writer’s disclaimer “I should not wish to be thought to oppose the new texts” primarily serves to", "narrow her objection so that the Board is less likely to dismiss her as an opponent of arithmetic", "withdraw her argument against the proposal", "admit that she has never read the new textbooks", "signal that the Board has wrongly accused her", "By conceding the books’ merits she limits her quarrel to the choice of what to cut, which makes her harder to dismiss; she does not retract or confess ignorance."],
    ["T", "The closing salutation (“your obedient servant”) is best understood as", "a formal convention that preserves courtesy despite the letter’s firm disagreement", "an indication that she accepts the Board’s decision", "an ironic dismissal of the Board’s authority", "a request for employment by the Board", "In letters of this period the phrase is a courteous formula that keeps the tone civil while she objects; it is not submission, irony or a job request."],
  ],
);

// ---------------------------------------------------------------- set 9
set(
  "railway-time",
  "How the Railways Taught Us the Hour",
  "An explanatory essay for general readers.",
  [
    "Until the middle of the nineteenth century, noon was a local affair. It happened when the sun stood highest in the sky over one’s own town, which meant that noon in Bristol arrived about ten minutes after noon in London, and noon in Exeter after that. Nobody found this inconvenient. A person walking or riding a horse did not travel fast enough to notice the difference, and the town clock, set from a sundial, was as good a clock as anyone required.",
    "The railways changed this, and they changed it in a manner nobody had intended. A railway company that published a timetable had to decide whose noon it would use. Where a line ran from London to the west, its trains might leave on London time and arrive on a clock that disagreed by a quarter of an hour. Stationmasters began to carry two watches. Passengers missed trains they had been told they could catch; trains were occasionally sent down the same single track in opposite directions by clerks who disagreed on the time.",
    "The solution that emerged was not imposed by a government. In the 1840s the companies began, one by one, to adopt the time of London for their own purposes, and to display it on station clocks, so that a traveler could consult a single hour. Local towns resisted. The citizens of Exeter, for a time, kept two minute hands on the cathedral clock, one for local time and one for the railway’s. It is a charming picture, and also a revealing one: it shows a community unwilling to give up what had been theirs.",
    "They did give it up, in the end, because the advantages of a single hour grew every year. A merchant who could rely on the train to arrive at three o’clock could plan around it; a letter posted in the morning could be counted on to arrive in the afternoon. The sun, which had set the hours of the town, was gradually replaced by a more convenient authority, one made by a company and maintained by a clerk.",
    "We rarely think of the hour as a human invention. It seems a part of the world, like gravity. But it is, in fact, an agreement, and a surprisingly recent one, made not for philosophical reasons but because two trains needed to share a track.",
  ],
  [
    ["S", "The author’s primary purpose in the essay is to", "explain how a practical need gave rise to a shared standard that people now take for granted", "argue that local time should be restored", "criticize railway companies for dismissing local custom", "describe how stationmasters organized their work", "The essay traces how the demands of schedules produced a common hour and ends by calling the hour an agreement; it neither urges restoring local time nor condemns companies."],
    ["E", "The example of the cathedral clock in Exeter with two minute hands is used to", "illustrate the community’s reluctance to abandon its own way of reckoning time", "show that clocks in the nineteenth century were unreliable", "prove that railway time was more accurate than local time", "suggest that Exeter’s citizens were ignorant of the new system", "The author calls the image revealing because it shows a community unwilling to give up what was theirs; the example concerns attitudes, not accuracy or ignorance."],
    ["O", "The third paragraph can best be described as", "an account of the gradual change from local time to a common standard, with an example of resistance", "an analysis of why trains collided", "a comparison between Bristol and Exeter", "a summary of the argument of the entire essay", "It narrates how companies adopted London time and notes resistance through the Exeter example; the collisions appear earlier, and no comparison of towns or overall summary is given."],
    ["T", "The sentence “It is a charming picture, and also a revealing one” serves to", "acknowledge the anecdote’s appeal while directing readers to its significance", "express disapproval of the people of Exeter", "introduce a counterargument to the author’s thesis", "ridicule the notion of two minute hands", "The sentence names the anecdote’s charm before turning to what it shows; the tone is warm, not disapproving, and it supports rather than opposes the thesis."],
    ["O", "The structure of the essay as a whole is best described as", "moving from a former state of affairs through the cause of change to a general reflection", "alternating between arguments for and against railway time", "beginning with a conclusion and then providing evidence for it", "presenting a series of unrelated anecdotes", "The essay begins with local noon, shows how railways forced a change, traces adoption and ends with a reflection on the hour; it does not alternate sides or ramble."],
    ["T", "In the final paragraph, the comparison of the hour to gravity is used to", "highlight how invisible and natural a human convention can come to seem", "show that time is as fixed as a law of physics", "argue that railway companies discovered a natural law", "mock those who believe in the hour", "The author says the hour seems a part of the world like gravity but is really an agreement, so the comparison exposes an illusion, not a literal equivalence."],
  ],
);

// ---------------------------------------------------------------- set 10
set(
  "street-trees",
  "The Shade We Do Not Plant",
  "A contemporary opinion essay on urban planning.",
  [
    "Walk through any large American city on a July afternoon, and you will notice that the temperature changes as you cross certain streets. It does not change because of a river or a hill. It changes because, on one side of the street, there are trees, and on the other there are not. On a summer day, the difference in surface temperature between a shaded block and a treeless one can exceed twenty degrees, and the gap is not distributed by chance.",
    "In city after city, researchers who have mapped tree cover over the past decade have found that it follows income and, in many places, the old lines of racial segregation. The wealthier blocks have more canopy; the poorer ones have more asphalt. Those who live on the hot blocks are more likely to be elderly, to work outdoors, and to lack air conditioning. When a heat wave arrives, they are the ones who go to the emergency room. A tree, in other words, is not an amenity. It is a piece of public health infrastructure that happens to be unevenly provided.",
    "Why has this been so hard to fix? Part of the answer is that trees do not announce their value. A new bridge is opened with a ribbon, and a new road is plowed with a flourish, but a sapling planted today will not shade a sidewalk for fifteen years, long after the official who approved it has left office. The incentives of electoral politics are poorly suited to an investment that pays out on a timescale of decades.",
    "There is also a quieter obstacle: maintenance. Planting a tree is cheap; keeping it alive through its first five summers is not. Cities that have launched ambitious planting campaigns have sometimes found that a third of the saplings died within a few years for want of watering. A program that counts the trees planted, rather than the trees alive, is measuring the wrong thing.",
    "None of this is an argument against planting. It is an argument for planting with an accountant’s patience: for funding care as well as saplings, for putting the first trees on the hottest blocks rather than the most visible ones, and for judging success by the shade a generation from now rather than the photograph taken at the ceremony.",
  ],
  [
    ["S", "The author’s primary purpose in the essay is to", "argue that unequal tree cover is a public-health problem that cities should address with better planning", "describe how trees reduce the temperature of the earth", "criticize cities for planting too many trees", "persuade readers to plant trees in their own yards", "The essay frames trees as infrastructure unevenly provided and recommends policy changes, so the purpose is a policy argument rather than a scientific description or a plea to homeowners."],
    ["E", "Which of the following details most directly supports the claim that tree cover is “not distributed by chance”?", "the findings that canopy follows income and the old lines of racial segregation", "the difference of twenty degrees between shaded and treeless blocks", "the fact that trees take fifteen years to shade a sidewalk", "the statement that a third of saplings die in some programs", "Correlation with income and old segregation lines is the evidence that the pattern has social causes; the other details concern temperature, timing or survival."],
    ["T", "The sentence “A tree, in other words, is not an amenity. It is a piece of public health infrastructure that happens to be unevenly provided” relies on", "a reclassification of the topic that raises its importance", "an analogy between trees and bridges", "a statistic that quantifies tree cover", "an appeal to the authority of researchers", "Calling a tree infrastructure instead of an amenity changes how the reader should value it; that is a reframing, not a comparison with bridges, a number or an appeal to experts."],
    ["O", "The third paragraph begins with a question in order to", "introduce the explanation for why the problem has persisted", "challenge the findings of the previous paragraph", "suggest that the problem cannot be solved", "shift to an entirely new topic", "The question opens an explanatory paragraph about political incentives, moving from description to causes; it does not dispute findings or abandon the topic."],
    ["T", "The contrast between a bridge “opened with a ribbon” and a sapling that will shade in fifteen years primarily emphasizes", "the mismatch between how political credit is awarded and how benefits from trees accumulate", "the superior engineering of bridges", "the author’s dislike of public ceremonies", "the high cost of planting saplings", "The ribbon image and the timeline show that visible quick projects earn credit while trees pay later, which explains the incentive problem; it is not about engineering, ceremonies or cost."],
    ["O", "The final paragraph differs from the rest of the essay in that it", "turns from diagnosing the problem to recommending specific practices", "returns to the opening image of a hot afternoon", "presents new evidence against tree planting", "restates the research findings in full", "After explaining causes, the closing paragraph offers recommendations (fund care, plant on the hottest blocks, judge by shade) so it shifts from diagnosis to prescription."],
  ],
);

// ---------------------------------------------------------------- set 11
set(
  "translation",
  "The Faithful Betrayal",
  "An essay on the art of translating literature.",
  [
    "The Italians have a proverb that translators are traitors, and it has the unusual distinction of being not only a pun in the original but also impossible to render without losing the pun. This is the first thing any translator learns: that the thing one wishes to carry across will not always survive the crossing, and that one must decide, in each sentence, what to leave on the bank.",
    "A beginner imagines that the task is a kind of substitution, that each word in the original has a counterpart, and that a patient person with a good dictionary can lay the one language over the other like a tracing. The beginner is quickly disabused. The French word that means “cozy” has no English equivalent, and the English “home” cannot be had in several languages that have words for the house, the family and the hearth, but no word that means all three at once.",
    "Yet the larger difficulty is not vocabulary. It is music. A sentence in the original is not only a meaning but a sound, a rhythm, a pattern of weight and speed that the writer chose for reasons that cannot be wholly stated. A translator who renders the meaning exactly and ignores the music has given the reader a corpse: all the parts are present, and no one is home.",
    "So the translator must choose, and the choice is rarely between a good rendering and a bad one. It is between two kinds of fidelity. One may remain close to the words and accept an English that sounds strange; or one may remain close to the effect and accept that some of the words will go. The first path produces a translation that is accurate and sometimes dead. The second produces one that is alive and sometimes inaccurate. Great translators have gone both ways, and the history of the art is largely a history of readers’ changing opinions about which of these betrayals is the more forgivable.",
    "I confess a preference. When I read a translation, I want to feel that I am hearing a voice, even if I suspect that the voice has been slightly altered. A text that I can admire but cannot hear seems to me to have failed in the one respect the original could not forgive.",
  ],
  [
    ["S", "The author’s opening reference to the Italian proverb primarily serves to", "introduce, through an example that illustrates its own claim, the difficulty of translation", "criticize Italian culture for distrusting translators", "demonstrate the author’s skill in speaking Italian", "argue that proverbs cannot be translated at all", "The proverb is a pun lost in translation, so it demonstrates the problem the essay treats; the author is not criticizing Italians, showing off, or ruling out all proverbs."],
    ["T", "The description of a translation that gets the meaning right but ignores the music as a corpse in which “no one is home” is best described as", "a metaphor that characterizes literal accuracy without style as lifeless", "a literal description of a faulty translation", "an allusion to a ghost story", "an acknowledgment that the writer’s own translations are lifeless", "The corpse image is figurative: all parts present but nothing alive, equating a meaning-only rendering with deadness; it is not literal, an allusion or autobiography."],
    ["O", "The fourth paragraph develops the essay’s argument by", "setting out two competing approaches and weighing what each loses", "refuting the claim that translation is possible", "listing several translators and their techniques", "providing a historical timeline of translation", "The paragraph contrasts closeness to words with closeness to effect, assigning each a loss, without citing translators or a timeline."],
    ["E", "The examples of “cozy” and “home” in the second paragraph primarily illustrate", "that vocabularies do not match one-for-one, so that a word-for-word approach fails", "that English is a richer language than French", "that translation is easier among related languages", "that the author prefers to translate from French", "The two cases show words with no exact counterpart, undermining the tracing model; they do not rank languages or show ease of translation."],
    ["T", "The phrase “two kinds of fidelity” is best understood as", "a paradox that redefines faithfulness to include more than one way of being true to a text", "a technical term from linguistics", "a statement that translators should be loyal to publishers", "an argument that fidelity does not matter", "Fidelity usually implies one standard; naming two shows faithfulness can be to words or to effect, redefining the concept without abandoning it."],
    ["S", "In the final paragraph, the author’s admission of a preference suggests that the essay is", "a reasoned discussion that ends with a personal judgment, openly acknowledged as such", "a purely objective report on translation methods", "an apology for earlier mistakes", "a rejection of the idea that translation has rules", "The author weighs both options and then states a preference in the first person, a personal conclusion; the essay is not neutral, apologetic, or rule-denying."],
  ],
);

// ---------------------------------------------------------------- set 12
set(
  "noise",
  "The Cost of Quiet",
  "A contemporary magazine essay.",
  [
    "In a house I once rented, I discovered that I could hear the refrigerator. It was not loud. It cycled on every twenty minutes or so with a low shudder, ran for ten minutes, and went quiet again. For a week I did not notice it. Then, one night, I did, and thereafter I could hear nothing else. This, I have since learned, is not a quirk of my temperament but an ordinary feature of the human ear: we are built to stop hearing what does not change, and we are also built to be disturbed when it stops.",
    "Our cities have been exploiting this faculty, with considerable ingenuity, for a century. The hum of traffic, the rumble of the subway, the whine of ventilation, all of which would drive a visitor from the countryside to distraction, are filtered out by their residents within weeks. The adaptation is a kind of mercy. But it is not free. Studies of children who attend schools beneath airport flight paths have found that they read less well than children in quieter districts, although they report no more annoyance and, when asked, say that they have stopped noticing the planes.",
    "That last detail seems to me the most disquieting. We usually measure the harm of noise by complaint, as though a nuisance that does not provoke objection must not exist. But the pilots’ children are not complaining, and their reading scores are lower anyway. The harm travels beneath awareness; it is, so to speak, a cost without a bill.",
    "I do not conclude from this that we should all retreat to the country, though some of us would doubtless be happier. I conclude that noise should be regulated the way we regulate other pollutants that we cannot see: by measurement, not by testimony. A city that measured sound near its schools, as it measures the air near its factories, would know things about its children that no survey of their opinions would ever reveal.",
    "As for the refrigerator, I eventually bought a small fan to run beside it. The fan made a different noise, a steady one, which I could ignore. It occurred to me, as I fell asleep, that this was also how the city had solved most of its problems.",
  ],
  [
    ["S", "The author’s anecdote about the refrigerator in the first paragraph serves primarily to", "introduce, through a personal experience, the idea that people stop noticing constant sounds", "mock the author’s landlord for providing a defective appliance", "provide evidence that noise has serious health effects", "suggest that the author is unusually sensitive to sound", "The story shows habituation, which sets up the essay’s argument; the author explicitly says it is an ordinary feature of the ear, not an unusual sensitivity or evidence of health damage."],
    ["E", "The study of children beneath flight paths is used to support which claim?", "that noise can harm people even when they do not report being bothered by it", "that schools should be built near airports", "that children are more sensitive to noise than adults are", "that airport noise is the worst form of urban noise", "The children read less well yet say they have stopped noticing the planes, so the study shows harm without complaint; it makes no comparison of age groups or kinds of noise."],
    ["T", "The author’s description of the harm as “a cost without a bill” is an example of", "a figure that makes an invisible harm concrete by borrowing the language of accounting", "a literal statement about the economics of noise", "an allusion to a work on economics", "an understatement that minimizes the harm", "The phrase borrows the vocabulary of billing to say that a cost exists yet no one demands payment; it intensifies rather than minimizes, and it is figurative."],
    ["O", "In the fourth paragraph, the author’s argument proceeds by", "dismissing an extreme response before proposing a more reasonable policy and justifying it", "repeating an earlier claim in different words", "introducing a counterexample to the study in the second paragraph", "recounting a personal story to illustrate a point", "He rejects retreating to the country, proposes regulation by measurement and compares it to pollution control; he does not repeat, rebut the study or tell a story."],
    ["S", "The final paragraph returns to the refrigerator in order to", "end with a wry observation that connects the personal anecdote to a larger comment on society", "provide a solution to the problem of urban noise", "criticize the author’s earlier remarks about the city", "suggest that fans are better than refrigerators", "The fan trades one ignorable sound for another, and the closing line says the city did the same with its problems, tying the anecdote to the argument with irony."],
    ["T", "The tone of the final sentence is best described as", "wryly resigned, implying that the city’s approach to its problems is superficial", "angry and accusatory toward city officials", "cheerfully optimistic about progress", "scholarly and detached", "The remark that the city solved most problems by substituting a tolerable noise for a harmful one is gently ironic and a little weary, not furious, upbeat or clinical."],
  ],
);

// ---------------------------------------------------------------- set 13
set(
  "lighthouse",
  "The Keeper of the Reef Light",
  "A feature article in the manner of an early twentieth-century illustrated magazine.",
  [
    "The visitor who climbs the one hundred and forty-two steps to the lamp room of the Skerry Reef light is received, at the top, by Mr. Anselm Pryor, who has kept the light for twenty-six years and who shakes hands as though he has been practicing for the occasion. He is a short man with a grey beard cut square, and he wears, on a summer afternoon, a heavy wool jersey that he says has never once been too warm.",
    "The light itself is a great lens of cut glass, taller than a man, which revolves once in twelve seconds on a bath of quicksilver. Mr. Pryor will not allow a visitor to touch it. He cleans it each morning with a chamois and a little spirit of wine, in a ritual that occupies the best part of an hour, and the visitor who watches him at it is struck by the tenderness of the performance. “It is a better servant than most men,” he says, “but it will not forgive being neglected.”",
    "The life of the keeper is more laborious than the public supposes. The lamp must be trimmed at sunset and watched through the night, the oil must be carried up in cans by hand, and the logbook must be written in a fair hand every four hours. During the great storm of last November, Mr. Pryor tells me, a sea broke over the gallery at a height of ninety feet and put out the lamp for the space of a minute, which he describes as the longest minute of his life. He relit it with a hand that, he says, was not wholly steady.",
    "What is most remarkable, to a visitor from the mainland, is the manner in which Mr. Pryor speaks of the ships he has never seen. He knows them only as lights, and he can name, from the pattern of their lamps at a distance of ten miles, the steamers of three lines. He has never met a captain. He says he does not wish to. “One would find them disappointing,” he remarks, “and then what would one do at night?”",
    "The light, I am told, will be fitted with an electric lamp within the decade, and Mr. Pryor will be given a pension. When I ask him whether he looks forward to it, he looks for some time at the lens, and then says that he supposes the men who come after him will find it easier.",
  ],
  [
    ["S", "The writer’s portrait of Mr. Pryor primarily serves to", "present a devoted, somewhat solitary craftsman whose work gives dignity to an obscure occupation", "criticize the dangerous conditions under which keepers work", "reveal the keeper’s resentment of the mainland", "provide an exact technical account of the lighthouse’s machinery", "Details of his tenderness toward the lens and his devotion paint a quiet dignity; the article does not complain of conditions, show resentment, or focus on mechanics."],
    ["T", "The sentence “shakes hands as though he has been practicing for the occasion” most clearly suggests that Mr. Pryor", "is unaccustomed to company and receives visitors with careful formality", "is insincere in welcoming visitors", "regularly trains for meetings with important guests", "has no interest in conversation", "The simile implies deliberate, slightly stiff politeness from a man who rarely meets people, rather than insincerity or indifference."],
    ["E", "Which detail best supports the idea that Mr. Pryor regards the lamp with affection?", "his daily cleaning of the lens with a chamois and spirit of wine, performed in a ritual", "his claim that the lens is a better servant than most men", "the fact that the lamp revolves once every twelve seconds", "the one hundred and forty-two steps to the lamp room", "The hour-long gentle ritual shows tenderness, as the writer remarks; the remark about service is a judgment on duty, and the other details are mechanical facts."],
    ["O", "The fourth paragraph shifts the focus of the article from", "the keeper’s daily labor to his curious relationship with the ships he serves", "the history of the lighthouse to its future", "the details of the storm to a description of the lens", "his personal history to a general survey of keepers", "After the physical work, the writer turns to how he knows ships only as lights and has never met a captain; the future comes in the final paragraph."],
    ["T", "Mr. Pryor’s remark “One would find them disappointing, and then what would one do at night?” is best interpreted as", "a wry admission that his imagined attachment to the ships gives meaning to his solitary hours", "a complaint about the poor manners of sea captains", "a threat to refuse to light the lamp", "proof that he does not care about the ships", "He prefers the ships he imagines because imagining fills his nights, a humorous but honest account of his motive; it is not a complaint, threat or lack of care."],
    ["S", "The article’s final paragraph, in which Mr. Pryor looks at the lens before answering, suggests that he", "feels ambivalent about the coming change and the end of the work he has devoted himself to", "is eager to retire and receive his pension", "is resentful of those who will replace him", "has doubts about the quality of the electric lamp", "His long look and his guarded answer about the men who will find it easier convey mixed feeling, loss and resignation; he neither embraces retirement nor expresses resentment."],
  ],
);

// ---------------------------------------------------------------- set 14
set(
  "suffrage-speech",
  "The Question of the Ballot",
  "A speech delivered to a public meeting, in the manner of a 1910s suffrage address.",
  [
    "Friends, I am asked a good deal, on my journeys, whether I am not weary of this question. I answer that I am, and that I shall go on being weary until it is answered. I do not enjoy standing in the rain outside a railway station with a bundle of leaflets. I do it because I have yet to hear an argument against the ballot for women that I could not also hear in the mouth of someone who had never thought about the matter at all.",
    "We are told that woman’s place is the home. I have no quarrel with the home. I have kept one for twenty years. But I notice that the gentlemen who say this do not mean that a woman should have no voice in the price of bread, the cleanliness of the milk, or the safety of the school in which her children sit all day. All these things are decided by votes, and a household cannot be said to be protected by those who are forbidden to vote on what enters it.",
    "We are told, again, that women are too tender for politics. I should like to meet the man who said so, and take him to the mill in which I worked as a girl of fourteen, where women of every age stood at looms for eleven hours at a stretch in a heat that no gentleman would have endured for ten minutes. If the world is willing to employ our strength it ought not to be astonished at our interest in the conditions under which it is employed.",
    "And we are told, finally, that if women are given the ballot they will vote as their husbands do, and so nothing will have changed. I find this the most curious of all. If it is true, then the ballot can do no harm, and our opponents may give it to us without fear. If it is false, then it is an argument for the ballot, since it proves that a woman has a mind of her own. A reason that can be turned about in this fashion is not a reason but a habit.",
    "I do not ask you tonight to love us. I ask only that you ask yourselves, honestly, which of the arguments you have heard you would be willing to say aloud to a woman who worked beside you in the mill.",
  ],
  [
    ["S", "The speaker’s opening remarks about being weary primarily serve to", "establish her persistence and credibility while introducing her challenge to opposing arguments", "ask the audience to feel sympathy for her hardships", "complain about the treatment she has received from the press", "suggest that she is ready to give up the cause", "She admits fatigue yet insists she will continue, which shows commitment and prepares her rebuttals; she is not asking for pity, protesting the press or quitting."],
    ["O", "The speech is organized primarily as", "a series of common objections, each answered in turn", "a chronological history of the suffrage movement", "an extended comparison between mills and homes", "a single narrative of one woman’s life", "Paragraphs begin “We are told…” and then answer each claim, so the structure is objection and reply; the speech has no timeline or single narrative."],
    ["E", "The speaker’s reference to her work in the mill is used to support the claim that", "the objection that women are too tender for politics is contradicted by the demands already placed on them", "factory work is harmful to women’s health", "women are better workers than men", "she is more qualified to speak than other suffragists", "The mill’s heat and hours are offered against the claim of tenderness; the speaker does not discuss health, relative skill or her superiority."],
    ["T", "In the fourth paragraph, the sentence “A reason that can be turned about in this fashion is not a reason but a habit” relies on", "an aphoristic conclusion that exposes the objection as self-contradictory", "a literal claim about the habits of voters", "an appeal to emotion rather than logic", "an anecdote about her husband", "The speaker shows the objection can be used for either side and sums it up in a compact maxim, a logical point, not a literal one, an emotional appeal or a story."],
    ["O", "The argument in the fourth paragraph can best be described as", "a dilemma: either the claim is true and harmless, or it is false and supports the cause", "an appeal to the authority of husbands", "a statistical argument", "an analogy to earlier reforms", "She grants each option in turn and shows both help her case; it is logical, not authoritative, numerical or analogical."],
    ["S", "The speaker’s final sentence shifts her appeal from reasoning to", "a challenge to the audience’s conscience that asks them to examine their own words", "a plea for charity", "an announcement of a future meeting", "a warning of political consequences", "Asking whether they would say these arguments to a woman beside them in the mill puts the audience’s integrity to the test, not a request for pity, a notice or a threat."],
  ],
);

// ---------------------------------------------------------------- set 15
set(
  "handwriting",
  "The Pen and the Keyboard",
  "A contemporary essay on writing and learning.",
  [
    "A few years ago, a group of psychologists asked students to listen to a lecture and take notes, some by hand and some on laptops. When the students were tested a week later, those who had written by hand answered conceptual questions markedly better. The laptop users had, on average, taken more notes. This was the puzzle: the group that had recorded more had understood less.",
    "The researchers’ explanation was simple, and a little unflattering. A fast typist can transcribe a lecture almost word for word, and transcription requires almost no thinking. A person writing by hand cannot keep up, and is therefore obliged to choose: to listen, to decide what matters, and to put it in her own words. The slowness of the pen, in other words, is not a defect but a filter.",
    "Before we conclude that laptops should be banned from classrooms, a few cautions are in order. The study was small, and later attempts to repeat it have given mixed results; in some, the advantage of handwriting nearly vanishes. The students in the original experiment were tested a week after the lecture, which says little about the more usual case, in which notes are consulted again and again before an examination. A person who types a complete record, reads it carefully twice, and quizzes herself may learn more than one who writes a sparse set of notes and never looks at them again.",
    "What the study shows, then, is not that handwriting is better but that effort is. The pen forces a particular kind of effort on its user. The keyboard permits it but does not require it, and a student who knows this can supply the discipline herself: by refusing to transcribe, by pausing to rephrase, by summarizing at the end of each section in a sentence of her own.",
    "I find this conclusion more useful than the headline. It places the responsibility not on the tool but on the person using it, and it suggests that the question to ask of any method of study is not “How efficient is it?” but “What does it make me do?”",
  ],
  [
    ["S", "The author’s main purpose in the essay is to", "examine a well-known study and arrive at a more qualified conclusion than the one usually drawn from it", "demonstrate that laptops should be banned from classrooms", "report the results of the author’s own experiment", "defend handwriting as a tradition worth preserving", "The author describes the study, adds cautions, and revises the lesson to effort; he rejects a ban and cites an existing study rather than his own."],
    ["O", "The third paragraph begins with “Before we conclude that laptops should be banned” in order to", "anticipate a hasty inference and introduce reasons for caution", "reject the findings of the researchers outright", "introduce a new study that contradicts the first", "propose a classroom policy", "The phrase warns against a tempting leap and begins the qualifications; the paragraph neither dismisses the findings nor introduces another study or policy."],
    ["E", "Which of the following details is used to qualify the findings of the original study?", "that attempts to repeat the study have given mixed results", "that laptop users took more notes", "that handwriting forces students to choose what matters", "that the students were tested on conceptual questions", "Mixed replications weaken confidence in the result; the other details are part of the original finding or its design (the one-week gap is raised as a limitation about usual cases, but replication is the direct qualifier)."],
    ["T", "The description of the researchers’ explanation as “a little unflattering” most likely refers to the fact that", "it suggests that fast note-takers may be recording without thinking", "it reveals flaws in the researchers’ methods", "it criticizes the psychologists’ funding", "it implies that students are lazy by nature", "The explanation says that transcription takes little thought, which is unflattering to those who pride themselves on thoroughness; it does not criticize the researchers or call students lazy by nature."],
    ["O", "The fourth paragraph develops the essay’s argument by", "drawing from the study a broader principle about effort that applies beyond handwriting", "summarizing the objections raised in the third paragraph", "offering a competing theory of learning", "returning to the opening puzzle", "The paragraph concludes that effort matters rather than the tool and suggests practices for keyboard users, a generalization; it does not merely summarize or return to the puzzle."],
    ["T", "The final sentence reframes the issue by", "replacing a question about efficiency with a question about the demands a method places on the learner", "criticizing students who use inefficient methods", "claiming that tools are irrelevant to learning", "abandoning the discussion of the original study", "He proposes asking what a method makes you do, shifting from efficiency to effort; he does not condemn students or say tools never matter."],
  ],
);

// ---------------------------------------------------------------- set 16
set(
  "common-pasture",
  "Whose Meadow Is It?",
  "A contemporary essay on shared resources.",
  [
    "Imagine a meadow open to every herder in a village. Each herder keeps a few cows, and each reasons as follows: if I add one more animal, I gain the full value of that animal, while the cost of the added grazing is shared among all the herders. The reasoning is sound for each of them, and the result, when all of them follow it, is a meadow grazed to dust. This parable, in one version or another, has been told in economics classrooms for more than half a century, and it is usually taken to prove that shared resources are doomed.",
    "The conclusion has been enormously influential. It has been used to justify the privatization of forests, the sale of fishing rights, and the division of communal land into private plots. It has the attractive simplicity of a mathematical proof, and, like a proof, it seems to leave no room for appeal.",
    "But the parable is a model, not a history, and when researchers set out to see how real communities manage their commons, they found something different. In Swiss alpine villages, where pastures have been shared for five hundred years, herders limit the number of cows each family may graze, and the rule is enforced not by a distant government but by neighbors who know one another. In Maine’s lobster fisheries, harbor gangs police their own waters, and a trap set outside the permitted area is likely to be found cut. The meadow, in these cases, did not turn to dust.",
    "What distinguishes the communities that succeed? The political scientist who documented many of them identified a handful of common features: clear boundaries about who may use the resource, rules that fit local conditions, a way for users to change the rules, and inexpensive means of settling disputes. None of these is magical. All of them depend on people who know each other and expect to go on knowing each other for a long time.",
    "That last condition is the important one, and it limits the lesson. The Swiss villagers can succeed because they are few and stable. A shared resource used by millions of strangers, the atmosphere for instance, has none of these features, and no parable will supply them. But the claim that shared resources must fail has been shown to be false, and a falsehood that has justified so many policies deserves to be examined with care.",
  ],
  [
    ["S", "The author’s main purpose in the essay is to", "challenge a widely accepted conclusion by showing it does not hold for many real communities", "defend the privatization of common land", "explain the history of the Swiss alpine villages", "demonstrate that no shared resource can ever be managed", "The essay presents the parable, then evidence that contradicts its universal conclusion, while noting limits; it does not defend privatization or claim all commons fail."],
    ["E", "The examples of Swiss villages and Maine lobster harbors serve to", "provide real cases in which communities have managed shared resources without destroying them", "prove that government regulation is unnecessary everywhere", "show that herders are more cooperative than fishermen", "illustrate the dangers of overgrazing", "These cases are counterexamples to the parable’s prediction; they do not prove regulation useless in general or compare herders and fishermen."],
    ["O", "The second paragraph prepares for the argument that follows by", "describing the influence of the parable so that its later challenge carries weight", "introducing statistical evidence for the parable", "refuting the idea that the parable is influential", "providing a definition of privatization", "By stressing how influential and seemingly unanswerable the parable is, the paragraph raises the stakes of the rebuttal that follows; it neither supports it with statistics nor denies its influence."],
    ["T", "The sentence “But the parable is a model, not a history” relies on", "a contrast that limits the authority of the parable by distinguishing it from evidence", "a pun on the word model", "a rhetorical question", "an appeal to the authority of historians", "The two-part contrast tells the reader a model is a simplification and not a record of what happened, which prepares the turn to evidence; it contains no pun or question."],
    ["O", "In the fifth paragraph, the author’s qualification that the lesson is limited serves to", "strengthen the credibility of the argument by acknowledging where its evidence does not apply", "weaken the claim that communities can manage shared resources", "contradict the evidence from Swiss villages", "introduce a new thesis about the atmosphere", "Admitting that large anonymous groups lack the needed features shows the author is not overclaiming, which boosts trust; it does not undercut the main claim or begin a new thesis."],
    ["T", "The phrase “a falsehood that has justified so many policies deserves to be examined with care” conveys", "a measured insistence that influential ideas should be tested rather than assumed", "anger at those who adopted the policies", "a call to abolish all existing policies", "doubt about whether the parable is false", "The sentence calls for scrutiny in a restrained manner (“deserves to be examined”), not fury or demolition, and it states the falsehood as established."],
  ],
);

// ---------------------------------------------------------------- set 17
set(
  "maps",
  "What the Map Leaves Out",
  "A contemporary essay on cartography.",
  [
    "A map is the most trusted form of lie. It shrinks a continent to the size of a table, flattens a sphere onto paper, and replaces the textures of the earth with lines and flat colors, and no one objects, because we understand that a map is a convenience and not a copy. But the very candor with which we accept these distortions can make us careless about the quieter ones, the choices about what to include and what to leave blank.",
    "Consider the familiar world map that hangs in classrooms. It uses a projection devised in the sixteenth century to help sailors hold a steady compass course, and it succeeds at that task superbly. A side effect is that regions near the poles are stretched enormously. Greenland appears as large as Africa, though Africa is about fourteen times larger. For generations, schoolchildren absorbed, without being told, the impression that the northern countries are larger than they are.",
    "No one set out to deceive them. The mapmaker had a purpose, the sailor’s, and a map that serves one purpose well will serve others badly. This is the first principle of reading a map: ask what it was made for.",
    "The second principle concerns silence. Every map must omit nearly everything, and the omissions are rarely neutral. The surveyors who mapped the American West in the nineteenth century recorded river routes, mineral deposits and railroad grades with great care and left unmarked the towns and trails of the people who already lived there. A map of that region, consulted by a prospective settler, would have suggested an empty land. The emptiness was not discovered by the map. It was drawn into it.",
    "Even the color of a map speaks. A territory shaded in a single bold tint reads as one unified place, and a border drawn as a firm black line reads as settled, though many borders have been argued over for centuries and are held in place by agreement and by force of habit. The reader who sees only the line sees a fact; the reader who knows how it was drawn sees a decision.",
    "I do not suggest that we distrust maps. I suggest that we read them as we read any other persuasive document: with gratitude for what they show, and with curiosity about what they have agreed not to say.",
  ],
  [
    ["S", "The author’s primary purpose in the essay is to", "encourage readers to read maps critically by considering their purposes and omissions", "demonstrate that maps are unreliable and should not be trusted", "explain how to read a compass", "criticize sixteenth-century sailors", "He urges reading maps with gratitude and curiosity, a critical but not distrustful stance; the essay is not a rejection of maps or a navigation lesson."],
    ["E", "The comparison of Greenland and Africa is used to support which claim?", "that a map’s distortions can create unintended impressions about the world", "that Greenland is larger than commonly believed", "that mapmakers purposely exaggerate the size of northern countries", "that sailors prefer maps that make Africa look small", "The size gap illustrates a side effect of the projection, a distortion that shapes impressions without anyone intending it; the author says no one set out to deceive."],
    ["T", "The opening description of a map as “the most trusted form of lie” is best characterized as", "a paradox that attracts attention and previews the essay’s concern with trust and distortion", "a literal accusation against mapmakers", "an understatement of the problems with maps", "a joke without relevance to the argument", "Pairing trust with lie is deliberately contradictory and sets up the theme; it is not a literal charge, an understatement or a throwaway joke."],
    ["O", "The third paragraph, which consists of three short sentences, functions as", "a brief transition that states a principle drawn from the preceding example", "a counterargument that the author rebuts later", "a conclusion for the whole essay", "an anecdote about a particular mapmaker", "The paragraph generalizes from the Greenland example (“ask what it was made for”) and leads into the second principle, so it works as a transition and statement of principle."],
    ["E", "The example of the surveyors of the American West primarily illustrates", "that what a map leaves unmarked can shape how a place is understood", "that nineteenth-century surveyors were careless", "that maps are most accurate when drawn for settlers", "that railroads were more important than towns", "The settler would read emptiness from the blank space, so omission itself persuades; the author does not call the surveyors careless or rank railroads above towns."],
    ["T", "The sentence “The emptiness was not discovered by the map. It was drawn into it” is effective because it", "uses a turn of phrase to show that the apparent absence was created by the mapmakers’ choices", "states a literal fact about the surveyors’ methods", "contradicts the author’s earlier claim that no one meant to deceive", "implies that the land really was empty", "The reversal of discovered and drawn highlights that the blank was a human decision; the author’s earlier remark concerned the sailors’ projection, and the sentence denies that the land was empty."],
  ],
);

export const ENGLISH_LANGUAGE_MCQ: Partial<ApBank> = { mcq: items };
