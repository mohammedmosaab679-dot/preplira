import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 6 of realism v18: English reasoning, reviewed as standard difficulty. These questions
 * combine text details or distinguish evidence for competing claims, but explicit signposting
 * and readily eliminated distractors keep them below hard digital-SAT demand.
 * The literary passage is original prose and is not attributed to any published work.
 */
const INFER = "Which choice most logically completes the text?";

const literary: V8Row[] = [
  [
    "inference",
    "s",
    "In the following text, a narrator recalls his first job, at a print shop.\n\nMr. Okafor never once told me that I had set a page of type badly. He would read my proof in silence, lay it on the corner of his desk, and then, an hour or so later, ask whether I had noticed how the morning light fell across the composing stones—how, if a man stood just so, every raised letter threw a small shadow that made its faults plain. I learned to stand just so. By the end of that first winter I could find my own mistakes before he ever picked up a proof, and he had still said nothing at all about them.",
    "Based on the text, what can most reasonably be inferred about Mr. Okafor’s remarks about the light?",
    "They were an indirect way of teaching the narrator to catch errors that Mr. Okafor had already seen in his work.",
    "They reflected Mr. Okafor’s habit of changing the subject whenever he was too displeased with the work to discuss it.",
    "They show that Mr. Okafor cared more about the beauty of the shop than about the accuracy of the pages being set.",
    "They suggest that Mr. Okafor could not find the narrator’s mistakes himself and needed the narrator to locate them.",
    "He reads the proof, says nothing, then points out how to see the letters’ faults; the narrator learns to find his mistakes before Okafor checks.",
  ],
];

const rows: V8Row[] = [
  [
    "inference",
    "s",
    "Ecologists studying a lake into which an invasive mussel has spread found that its water has become markedly clearer, because the mussels filter out the floating algae that once clouded it. The clearer water lets sunlight reach the lake bottom, where rooted plants have since spread across the shallows, and several fish species that shelter and feed among such plants have grown more abundant. The lake’s open-water fish, however, feed mainly on tiny drifting animals that themselves graze on algae, and the mussels now consume much of the algae on which those grazers depend. Taken together, these findings suggest that the spread of the mussels is likely to ___",
    INFER,
    "shift the lake’s fish toward species of the plant-filled shallows and away from those that feed in open water.",
    "reduce the number of fish of every species in the lake, since the algae at the base of its food web are declining.",
    "benefit the lake’s fish overall, since the plants spreading across the shallows now feed the drifting animals.",
    "be reversed once rooted plants grow dense enough in the shallows to keep sunlight from reaching the algae again.",
    "Plants help the fish of the shallows while lost algae starve the grazers that open-water fish eat, so the mix shifts; not every species declines.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nMany historians have argued that the printing press transformed European science chiefly by making books cheaper. Once a single press could produce hundreds of copies of a treatise, the argument runs, far more people could read the work of far more authors, and new ideas spread faster than they ever had before.\n\nText 2\nHistorian Elizabeth Eisenstein stressed a different consequence. Because every copy of a printed edition was identical, scholars in distant cities could refer to the same diagram on the same page and detect errors that generations of hand copying had silently multiplied. For Eisenstein, printing mattered less for spreading texts widely than for fixing them in place, which allowed knowledge to accumulate through correction.",
    "Based on the texts, how would Eisenstein (Text 2) most likely respond to the argument in Text 1?",
    "She would say that it neglects how identical copies, not simply more numerous ones, let scholars correct and build on earlier work.",
    "She would say that it exaggerates how cheap printed books were, since few scholars outside the universities could afford to buy them.",
    "She would agree with it, adding that printing also let new ideas reach scholars in distant cities faster than hand copying had.",
    "She would reject it, arguing that printed editions actually contained more errors than the hand-copied manuscripts they replaced.",
    "Eisenstein says printing mattered “less for spreading texts widely than for fixing them”: identical copies allowed correction to accumulate.",
  ],
  [
    "evidence-text",
    "s",
    "Many flowers close at night and reopen in the morning. Botanist Ana Ruiz hypothesizes that in one group of related wildflowers, nighttime closing evolved mainly to keep pollen dry, since pollen soaked by dew can burst and become useless. A colleague proposes instead that closing evolved to keep out nocturnal insects that eat pollen without carrying it from flower to flower. The two researchers agree that the flowers’ pollen is valuable to them and that it is often lost when the flowers are left open.",
    "Which finding, if true, would most directly support Ruiz’s hypothesis over her colleague’s?",
    "Species of the group from dewy habitats close at night more often than those from dry habitats with as many pollen-eating insects.",
    "Flowers of the group that researchers keep open at night have less usable pollen by morning than flowers allowed to close normally.",
    "Nocturnal insects that eat pollen are active in most of the habitats where members of this group of wildflowers commonly grow.",
    "Flowers of the group tend to reopen noticeably later on mornings when the dew is heavy than on mornings when the dew is light.",
    "The habitat comparison links closing to dew while holding insect abundance constant. Lost usable pollen in open flowers fits both hypotheses; later reopening is consistent with dew protection but does not separate the explanations as directly.",
  ],
  [
    "central",
    "s",
    "Philosophers have long debated whether a perfect copy of a painting is worth less than the original. If the two are visually indistinguishable, some argue, any difference in value must reflect mere snobbery. Philosopher Nelson Goodman disagreed. Even if no one can now tell the two apart by looking, he argued, the knowledge that one of them is a copy can direct a viewer to look more closely, training the eye to notice differences that may become perceptible in time. On this account, the fact that the pictures are known to differ is itself aesthetically relevant, because it shapes how they are seen.",
    "Which choice best states the main idea of the text?",
    "Goodman held that knowing a picture is a copy can matter aesthetically even if no one can yet see how it differs from the original.",
    "Goodman held that trained viewers can always tell a copy from its original, so the claim that the two look identical is simply false.",
    "Goodman held that copies are worth less than originals mainly because collectors believe that originals are rarer and so more valuable.",
    "Goodman held that differences in value between copies and originals will vanish once viewers have trained their eyes to look closely.",
    "The copy cannot “now” be told apart, yet knowing it is a copy shapes how it is seen; Goodman does not say viewers always can, and he rejects snobbery.",
  ],
  [
    "inference",
    "s",
    "Medieval European world maps known as mappae mundi often placed Jerusalem at their center, put Paradise at the top in the far east, and filled distant regions with scenes from scripture and legend. Modern readers have sometimes taken these features as evidence that the maps’ makers knew little geography. Yet the same monasteries that produced mappae mundi also copied itineraries—ordered lists of towns, river crossings, and the distances between them—that pilgrims relied on to travel accurately across Europe. This suggests that the makers of mappae mundi ___",
    INFER,
    "likely meant the maps to present a religious understanding of the world rather than to guide travelers.",
    "likely drew on the pilgrims’ itineraries to correct the positions of the towns that appear on the maps.",
    "likely knew less about geography than the pilgrims who carried the itineraries that monasteries copied.",
    "likely stopped producing the maps once pilgrims found that the itineraries were more useful for travel.",
    "Accurate itineraries show that practical geographic information was available in the same monasteries. This weakens the ignorance explanation and supports a religious purpose for the maps, without proving what each mapmaker personally knew.",
  ],
  [
    "structure",
    "s",
    "For decades, the decline of the Classic Maya cities in the ninth century was attributed to drought, and sediment cores from nearby lakes do record several severe dry periods at that time. But the cities did not fail all at once: some in the south were already in decline before the driest years, while several in the north, where rainfall was lower to begin with, flourished during them. Archaeologists now increasingly argue that drought acted on societies already strained by warfare and political rivalry, so that its effects depended on how each city was governed.",
    "Which choice best describes the overall structure of the text?",
    "It presents an explanation and evidence for it, notes a pattern that the explanation alone cannot account for, and describes a revised view.",
    "It presents an explanation and evidence against it, notes a pattern that supports a rival explanation, and describes why that rival failed.",
    "It presents an explanation and evidence for it, notes a pattern confirming that explanation, and describes how it was extended to other regions.",
    "It presents two competing explanations, notes evidence that favors the first of them, and then describes how archaeologists combined the two.",
    "Drought is supported by the cores, but uneven timing and northern success need more than drought; the revised view adds warfare and governance.",
  ],
];

export const V18_HARD_ENGLISH = [
  ...v8Items("hard-literary", literary, "v18"),
  ...v8Items("hard", rows, "v18"),
];
