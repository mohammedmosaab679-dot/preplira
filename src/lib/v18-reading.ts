import { v8Items, type V8Row } from "./v8-items";

/**
 * Original reading questions for realism v18. Each passage follows a structure the pool used
 * rarely: a chronology, a problem and its failed fixes, two cases compared, an anecdote that leads
 * to a general claim, a result that came out null, or a definition tested by a counterexample.
 * Wrong choices restate real details from the passage but miss what the question asks.
 */
const PURPOSE = "Which choice best states the main purpose of the text?";
const STRUCTURE = "Which choice best describes the overall structure of the text?";
const MAIN = "Which choice best states the main idea of the text?";
const INFER = "Which choice most logically completes the text?";
const SUPPORT = "Which choice is most strongly supported by the information in the text?";

const rows: V8Row[] = [
  [
    "structure",
    "a",
    "In 1858 the city of Merrow dug its first sewer, a brick tunnel that carried waste straight into the river. Twenty years later, when the river had become too foul to fish, engineers moved the outlet a mile downstream. In 1902 a second town grew up around the new outlet and petitioned the state, which ordered the sewage diverted into settling ponds. The ponds overflowed in heavy rain, and in 1931 Merrow finally built a plant that treated the water before releasing it. Each solution, the city's historian notes, worked until someone lived where its problem had been sent.",
    STRUCTURE,
    "It traces a sequence of remedies, each prompted by the shortcomings of the last, and ends with a remark that explains the pattern.",
    "It describes a problem that engineers misunderstood for decades and identifies the single error responsible for their failures.",
    "It contrasts the city's early approach to sewage with a later one and argues that the earlier approach was the more practical.",
    "It presents the history of a city's sewers as evidence that state governments were slower than cities to address pollution.",
    "Each fix moves the problem until it reaches someone new; the last sentence names that pattern.",
  ],
  [
    "structure",
    "a",
    "Night-blooming jasmine in the hothouse at Kerr was losing its flowers before they opened. The gardener first suspected the soil and replaced it; the buds kept falling. She then raised the humidity, which made no difference, and moved the plants nearer the glass, which made matters worse. Only when she began recording the hour at which buds fell did she notice that every loss followed a night on which the heating had switched off at midnight. The plants, it turned out, were not short of anything in particular. They were being chilled for a few hours at the moment the flowers most needed warmth.",
    STRUCTURE,
    "It presents a problem, recounts several attempted remedies that failed, and then describes how a closer observation revealed its cause.",
    "It presents a problem, explains why a common remedy for it is harmful, and recommends a different remedy that the gardener later adopted.",
    "It describes a plant's requirements, shows how each was tested in turn, and concludes that the plant's needs cannot be fully predicted.",
    "It compares several possible causes of a problem and argues that they combined to produce an effect that none could produce alone.",
    "Three failed fixes are followed by recorded timing that exposes the real cause.",
  ],
  [
    "structure",
    "a",
    "Two villages on the same lake have fished it for centuries, and both depend on the same species of whitefish. In Osen, the catch is shared by drawing lots each spring for the right to fish particular coves. In Lind, any family may fish anywhere, but only on alternate days. Outsiders who expect one system to have exhausted the lake are disappointed: surveys show the fish equally abundant on both shores. What the two rules share, the anthropologist Mirja Holm points out, is not their method but their effect. Each guarantees that no one can take fish at every place on every day.",
    STRUCTURE,
    "It describes two different arrangements, notes that their outcomes are alike, and then identifies what accounts for the similarity.",
    "It describes two different arrangements, shows that one of them has proved more effective, and then explains why outsiders overlook it.",
    "It describes how one village's arrangement developed out of the other's and then traces the effects of the change on the fish.",
    "It describes an arrangement that outsiders have criticized, summarizes the criticism, and then presents evidence that answers it.",
    "Two rules, the same result, and a shared principle that explains it.",
  ],
  [
    "structure",
    "a",
    "When the town of Breck installed its first traffic light in 1928, a reporter stood at the corner for an afternoon and counted the drivers who obeyed it. Of 211, he wrote, 140 stopped on red; the rest slowed, looked about them, and drove on. The reporter's tally is easy to read as a portrait of a lawless age. Historian Agnes Pyle reads it differently. A red light, she observes, was then a request without a history, and drivers who slowed and looked were not defying it so much as deciding, case by case, what it could possibly mean. Obedience to signals, in her account, was not discovered but learned.",
    PURPOSE,
    "To use an early observation to argue that people came to obey traffic signals only gradually, as their meaning became settled",
    "To use an early observation to show that drivers in the 1920s were less careful than modern drivers are on the same roads",
    "To explain why the first traffic signals in a town were placed at corners where few drivers chose to obey them",
    "To argue that a reporter's count of drivers was too small to support any conclusion about how drivers behaved",
    "Pyle reads the count as drivers working out what a new signal meant; obedience was learned.",
  ],
  [
    "central",
    "a",
    "Many people find that a tune they dislike will not leave them alone, and psychologists have long wondered why. One explanation held that such tunes are simply the most repetitive ones. To test it, researcher Lena Okafor asked volunteers to rate songs and then report, over the following week, which ones they could not stop hearing. Repetition, she found, predicted almost nothing. What did predict a song's persistence was whether its melody broke off in an unusual place, leaving a phrase unresolved. The mind, Okafor suggests, keeps returning to a tune not because it has heard it often but because it is still waiting for the tune to finish.",
    MAIN,
    "A study suggested that a tune stays in mind because it leaves a melody unresolved, not because it is heard often.",
    "A study suggested that people remember disliked tunes better than liked ones, because disliked tunes are more repetitive.",
    "A study confirmed that repetition makes a tune persist, although only when the tune ends in an unusual place.",
    "A study showed that volunteers could not reliably report which songs they kept hearing over the course of a week.",
    "Repetition predicted almost nothing; unresolved melodies did.",
  ],
  [
    "central",
    "a",
    "A dictionary of 1920 defines a forest as land covered mostly by trees. By that definition, the mangrove swamps along the southern coast are forests, and so are the citrus orchards inland. Ecologist Taro Bjorn finds the result revealing. An orchard has more trees per acre than many swamps do, yet no ecologist would treat the two as the same kind of place: the orchard's trees are a single age and species, planted in rows and cleared of everything beneath them. Bjorn argues that a definition built only on what covers the ground misses what makes a forest a forest, which is the variety of living things that the trees make room for.",
    MAIN,
    "Bjorn uses an example to argue that a forest should be defined by the life it supports rather than by the trees that cover it.",
    "Bjorn uses an example to argue that orchards should be classified as forests because they contain more trees than many swamps.",
    "Bjorn argues that dictionaries from the early twentieth century defined many natural features less precisely than modern ones do.",
    "Bjorn argues that mangrove swamps should not be called forests because their trees grow too far apart to cover the ground.",
    "The orchard counterexample shows that tree cover alone cannot define a forest.",
  ],
  [
    "inference",
    "a",
    "Archaeologists working at a hill fort found that its outer wall had been built in two stages: a lower course of fitted stones and, above it, a rougher course of rubble. A coin sealed beneath the rubble was minted in a year when the region is known to have been at peace for a generation. Because the rubble required far less skill to lay than the fitted stones did, ___",
    INFER,
    "the upper course may have been added in haste by less skilled builders, though no attack was expected.",
    "the upper course was probably built during a war, when skilled builders were too busy elsewhere to work on the fort.",
    "the coin must have been placed beneath the rubble long after the upper course was completed by its builders.",
    "the fitted stones were probably laid after the rubble, since skilled work usually follows the rougher work.",
    "The coin dates the rubble to a peaceful period, so haste or lack of skill, not war, is the likelier explanation.",
  ],
  [
    "inference",
    "a",
    "A city expected that lowering bus fares would bring more riders, so for one year it cut fares in half on six routes and left fares unchanged on six similar routes. Ridership rose by about the same amount on all twelve routes. A transit planner noted that during the same year, the city had also extended the hours of every route by two hours each evening. If the planner's observation is relevant, the results of the experiment suggest that ___",
    INFER,
    "the longer hours, rather than the lower fares, may account for most of the rise in ridership.",
    "the lower fares increased ridership more on the six routes than the longer hours did.",
    "the six routes with unchanged fares were used mostly by riders who travel in the evening.",
    "the city should have lowered fares on all twelve routes to measure the effect of the change.",
    "Equal rises on both sets of routes point to the change they shared: longer hours.",
  ],
  [
    "inference",
    "a",
    "Some birds that nest on cliffs lay eggs shaped like pears, pointed at one end, and for a century it was said that the shape keeps an egg from rolling off a ledge: a pointed egg, when pushed, swings in a tight circle. Biologist Saoirse Lund measured how such eggs actually roll and found that the circle is far too wide to save an egg near an edge. She did find, however, that a pear-shaped egg rests with more of its surface on the rock, which spreads its weight when an adult bird stands on it. Lund's findings suggest that the shape of these eggs is better explained by ___",
    INFER,
    "the protection it gives against breaking under pressure than by the way the eggs roll.",
    "the narrow ledges on which the birds nest than by any effect of the eggs' weight.",
    "the way the eggs swing in a tight circle when they are pushed near a ledge.",
    "the need of adult birds to turn their eggs often while they are incubating them.",
    "Rolling was ruled out; spreading weight under a standing adult was supported.",
  ],
  [
    "evidence-text",
    "a",
    "Children who learn to read early tend to have parents who read aloud to them, and many people conclude that being read to causes early reading. Psychologist Imani Clarke suspects that the relationship partly runs the other way: children who show an early interest in letters may simply ask to be read to more often. To distinguish the two explanations, she plans to observe families in which a parent has agreed to read aloud each evening for a fixed time, whatever the child asks.",
    "Which finding from Clarke's study, if true, would most directly weaken the claim that being read to causes early reading?",
    "Children read to for the fixed time each evening learned to read no earlier than children of similar interest who were not.",
    "Children read to for the fixed time each evening asked their parents to read aloud more often than they had before.",
    "Children who showed early interest in letters learned to read earlier than children who did not, whether or not they were read to.",
    "Children whose parents read to them for the fixed time enjoyed being read to more than children whose parents did not.",
    "If fixed reading, not chosen by the child, produced no earlier reading, the causal claim is weakened.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nWhen a city plants trees along a street, nearby shops tend to see more customers. Urban planners usually explain the effect by comfort: shade makes people willing to walk farther and linger longer, and lingering shoppers spend more.\n\nText 2\nEconomist Rafael Diop compared streets where trees had been planted with similar streets where planting had been approved but delayed for several years. Sales rose on the planted streets within months, before the young trees cast enough shade to cool anyone. Diop suspects that shoppers respond less to the shade itself than to what fresh planting signals: that a street is cared for, and that its shops are likely to stay open.",
    "Based on the texts, how would Diop (Text 2) most likely respond to the planners' explanation in Text 1?",
    "He would agree that planting trees brings more customers but question whether shade is the reason, since sales rose before the trees gave shade.",
    "He would agree that shade is the main reason for the rise in sales but argue that it takes several years for that shade to have any effect.",
    "He would argue that planting trees has no effect on the number of customers, since sales also rose on the streets where planting was delayed.",
    "He would argue that shoppers linger longer on shaded streets but spend less there, because they are drawn by comfort rather than by the shops.",
    "Diop accepts the sales effect but rejects shade as its cause, since sales rose before there was shade.",
  ],
  [
    "structure",
    "s",
    "For most of its history, the corner bakery on Hale Street opened at five in the morning. Its owner, Ruth Abeyta, tried closing until seven to give her staff more sleep, expecting to lose her early customers. Instead, the line simply formed later, and sales did not change. Abeyta concluded that her customers had been coming early not because they needed bread at dawn but because that was when the bakery opened.",
    PURPOSE,
    "To describe a change that revealed the real reason customers had been arriving early",
    "To explain why a bakery decided to give its staff more time to sleep each day",
    "To show that many early customers stopped visiting a bakery after it changed its hours",
    "To argue that bakeries should open later in the morning than they usually do",
    "The later opening showed that customers came early only because the bakery did.",
  ],
];

export const V18_READING = v8Items("reading", rows, "v18");
