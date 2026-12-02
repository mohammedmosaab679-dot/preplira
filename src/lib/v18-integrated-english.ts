import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 10 of realism v18: long English questions that require combining evidence from separate
 * parts of a passage to choose between two plausible explanations. Each close wrong choice fits
 * one piece of the evidence but not another piece stated elsewhere, so only a reader who holds
 * both pieces together reaches the key. Labels are proposals for the difficulty review.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  [
    "inference",
    "a",
    "In the sediment of a highland lake, the layers laid down between about 1,200 and 1,000 years ago contain far less charcoal than the older and younger layers do. Charcoal in such lakes comes mostly from fires that farmers set to clear land, though some falls after lightning ignites dry forest. Pollen preserved in the same layers shows that cereal crops were grown around the lake throughout the period, and tree pollen does not increase, as it would if abandoned fields had returned to forest. Tree rings from the region record an unusually long run of wet summers during those same two centuries. Taken together, these findings suggest that the drop in charcoal ___",
    INFER,
    "more likely reflects fewer fires burning in wetter conditions than any decline in the farming carried on around the lake.",
    "reflects farmers leaving the land around the lake, so that forest gradually reclaimed fields once cleared by burning.",
    "shows that farmers around the lake stopped burning their fields and began clearing land by other means in that period.",
    "indicates that lightning, rather than farmers, caused most of the fires recorded in the older and younger layers.",
    "Pollen shows farming continued with no return of forest, and tree rings show wet summers, so fewer fires in wet weather fits both; abandonment fits only the charcoal.",
  ],
  [
    "evidence-text",
    "a",
    "In the year after a city’s public libraries stopped charging fines for late returns, the number of children’s books borrowed from its branches rose by 30 percent over the previous year. Library officials credited families who had previously stayed away for fear of fines. A trustee suggested instead that existing borrowers, no longer worried about fines, simply checked out more books on each visit. In the same year, the libraries also extended their weekend hours at most branches, which some staff members believe drew in new visitors on their own.",
    "Which finding, if true, would most strongly support the officials’ explanation over both the trustee’s explanation and the extended hours?",
    "Most of the rise came from newly registered cardholders, and it was as large at branches whose hours did not change as at branches with longer hours.",
    "Most of the rise came from newly registered cardholders, most of whom made their first visit on a weekend during the newly extended library hours.",
    "Existing cardholders borrowed no more books per visit than before, and the rise was largest at branches where the weekend hours had been extended.",
    "The rise was about the same at branches with and without longer hours, and most of it came from cardholders who had already borrowed books often.",
    "Only new borrowers fit the officials, and only an equal rise where hours did not change rules out the longer hours; each other choice favors a rival.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nA team of public health researchers compared neighborhoods across a large city and found that children in neighborhoods with more street trees were less likely to be diagnosed with asthma. The researchers suggested that trees improve children’s health by filtering pollutants from the air.\n\nText 2\nEpidemiologist Leah Moran notes that tree pollen can itself trigger asthma attacks in some children. In her own analysis of the same city, the link between street trees and lower asthma rates disappeared once she accounted for household income: wealthier neighborhoods had both more trees and less exposure to traffic and industrial pollution.",
    "Based on the texts, how would Moran (Text 2) most likely respond to the suggestion in Text 1?",
    "She would argue that the pattern may not reflect any effect of trees, since it could arise from other differences between wealthier and poorer neighborhoods.",
    "She would argue that trees are more likely to worsen children’s asthma than to improve it, since tree pollen can trigger attacks in some children.",
    "She would argue that trees filter pollutants from the air effectively only in wealthier neighborhoods, where there is less pollution from traffic.",
    "She would argue that the pattern shows that traffic and industrial pollution, rather than trees or pollen, are the main cause of childhood asthma.",
    "Accounting for income removes the link, so the trees’ apparent benefit may reflect wealth; the pollen remark is an aside, and no causal ranking is shown.",
  ],
  [
    "central",
    "a",
    "Historian Tomás Reyes does not deny that the telegraph sped the spread of news in the nineteenth century; reports that once took weeks to cross an ocean could arrive within hours. Speed alone, he argues, did not change how newspapers covered distant events. For decades editors printed long, delayed letters from their own correspondents alongside brief telegraphed bulletins, and readers, judging from surviving letters to the editor, trusted the slower reports more. What changed coverage, Reyes contends, was the later rise of news agencies that sold the same telegraphed stories to hundreds of papers, which made brief, uniform reports the norm.",
    "Which choice best states the main idea of the text?",
    "Reyes holds that the telegraph’s speed changed coverage less than the later practice of selling identical reports to many papers.",
    "Reyes holds that readers’ trust in slow, detailed reports led editors to delay printing telegraphed bulletins for several decades.",
    "Reyes holds that news agencies made coverage uniform by using the telegraph’s speed to reach hundreds of newspapers at once.",
    "Reyes holds that telegraphed bulletins and correspondents’ letters served different purposes, so editors printed both of them.",
    "Speed is conceded but said not to have changed coverage; agencies selling the same stories did. Agencies used the telegraph, but the text credits the selling, not the speed.",
  ],
];

export const V18_INTEGRATED_ENGLISH = v8Items("integrated", rows, "v18");
