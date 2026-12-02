import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 8 of realism v18: long English passages whose wrong choices are close. Each wrong choice
 * uses something the passage really says and fails on one point only — a claim made too strong,
 * an order reversed, a condition dropped, or a role misread. Reviewed standard: the alternatives
 * still expose those errors without enough close competition to justify advanced.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  [
    "inference",
    "s",
    "Researchers studying a population of songbirds found that females that nested in dense shrubs raised more chicks to fledging than females that nested in open trees. Nests in shrubs were raided by predators less often than nests in trees were. Shrub nests were also built, on average, about two weeks earlier in the season, when the caterpillars that parents feed to their chicks are most plentiful. In nearly every pair the researchers observed, a female that chose a shrub also began nesting early. These findings suggest that ___",
    INFER,
    "the data do not establish whether lower predation alone explains the shrub nesters’ greater success, since nesting time also differed.",
    "protection from predators does not add to the shrub nesters’ success, since their advantage is fully explained by early nesting.",
    "early nesting is the main reason that shrub nesters raised more chicks, although protection from predators also helped them do so.",
    "females nesting in open trees would raise as many chicks as shrub nesters do if they began nesting two weeks earlier in the season.",
    "Shelter and early timing occur together, so the data cannot separate them; the other choices rank or rule out one cause the study never isolated.",
  ],
  [
    "evidence-text",
    "s",
    "Linguist Hana Mori argues that speakers of a mountain dialect have kept an old verb ending not because their region was isolated, as is often assumed, but because the ending marks a distinction that the standard language lacks: it shows whether the speaker witnessed an event or only heard about it from others. Mori notes that other old forms that marked no such distinction disappeared from the dialect long ago, even in its most remote villages, and she concludes that usefulness, not isolation, explains which old forms survived.",
    "Which finding, if true, would most directly support Mori’s conclusion?",
    "Young speakers who have dropped most other features of the dialect still use the old ending when reporting events they only heard about.",
    "Speakers of the dialect describe the old ending as old-fashioned but say that they keep using it mainly out of loyalty to their region.",
    "Several other isolated mountain dialects have also kept old verb endings that the standard language around them lost long ago.",
    "The standard language has developed its own ways to show that a speaker only heard about an event, such as adding the word “apparently.”",
    "Keeping the ending specifically for hearsay while dropping other old features supports Mori’s usefulness account. The finding does not prove the speakers’ motive or rule out every role for regional loyalty.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nMany urban planners argue that adding bicycle lanes to busy streets reduces traffic congestion. Once drivers have a safe route, the argument goes, some of them will switch to cycling, and the cars they leave behind will no longer crowd the roads at rush hour.\n\nText 2\nTransportation researcher Dalia Ferreira found that new bicycle lanes did draw some commuters out of their cars in the cities she studied, but only where the lanes formed a connected network; isolated lanes attracted few new cyclists. Even in cities with connected networks, she reports, the road space freed by commuters who switched was soon taken up by other drivers, and congestion changed little.",
    "Based on the texts, how would Ferreira (Text 2) most likely respond to the planners’ argument in Text 1?",
    "She would agree that bicycle lanes can draw drivers onto bicycles but doubt that this reduces congestion, since other drivers fill the space.",
    "She would accept the argument for cities where bicycle lanes form a connected network but reject it for cities where the lanes are isolated.",
    "She would reject the argument because drivers do not switch to cycling, even when they have a safe and connected route that they can use.",
    "She would accept the argument but add that the drop in congestion takes much longer to appear in cities where the lanes are isolated.",
    "Connected lanes do draw cyclists, but freed space is “soon taken up by other drivers”; the network condition concerns switching, not congestion.",
  ],
  [
    "central",
    "s",
    "Economic historians once held that the rise in British wages during the eighteenth and nineteenth centuries followed from the mechanization of the textile industry. More recent accounts reverse the order. Wages in Britain, they argue, were already unusually high relative to the price of coal and of capital before the first spinning machines appeared, and it was this combination that made the machines worth adopting there: a device that saved labor paid for itself faster where labor was expensive and the energy to run it was cheap. On this view, mechanization was less a cause of high wages than a response to them.",
    "Which choice best states the main idea of the text?",
    "Recent accounts explain Britain’s mechanization as a response to high wages and cheap energy, reversing the earlier causal account.",
    "Recent accounts hold that machines raised British wages only after cheap coal had made the machines less costly to operate there.",
    "Recent accounts hold that British wages rose because coal was cheap and that machines had little effect on the textile industry.",
    "Recent accounts hold that labor-saving machines were adopted wherever wages were high, whatever energy and capital cost there.",
    "High wages plus cheap coal and capital made labor-saving machines pay; the others keep the old order, invent effects, or drop the energy condition.",
  ],
  [
    "structure",
    "s",
    "For decades, astronomers assumed that Saturn’s rings formed along with the planet itself, about 4.5 billion years ago. Measurements made by the Cassini spacecraft in 2017, however, showed that the rings are remarkably free of the dark dust that steadily falls on objects throughout the solar system, which suggests that they may be no more than a few hundred million years old. Some researchers have objected that the rings might clean themselves, shedding dust faster than it collects. Whether any such process could be efficient enough to keep very old rings looking so new remains under debate.",
    "Which choice best describes the function of the third sentence in the overall structure of the text?",
    "It raises a way in which the evidence described in the second sentence might still be consistent with the view that the rings are old.",
    "It presents evidence that contradicts the measurements described in the second sentence and shows that the rings are very old after all.",
    "It explains how dust falling on the rings is removed, which confirms the conclusion drawn from the measurements in the second sentence.",
    "It gives a reason to doubt that the Cassini measurements were accurate, since the rings may have shed some of their dust before 2017.",
    "Self-cleaning would let clean rings be old, so it reopens the older view; it doubts the inference from the measurements, not their accuracy.",
  ],
];

export const V18_CLOSE_CHOICES = v8Items("close", rows, "v18");
