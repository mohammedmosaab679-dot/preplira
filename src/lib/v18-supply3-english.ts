import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 16 of realism v18: more hard English supply in the pattern the review has accepted most
 * often (screening, nurse staffing, soda tax, dog walking): the passage gives real figures or
 * findings, the key combines them correctly, and every wrong choice reuses one of those real
 * figures or findings in the wrong role: the wrong denominator, an unweighted average, a count read
 * as a rate, a subgroup ignored, a measure read as exact, or a residual erased. Difficulty review:
 * bike lanes, local drivers, hospitals and highway retain advanced; the other eight are standard.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";

const rows: V8Row[] = [
  [
    "inference",
    "s",
    "A city mailed a survey about its public parks to 2,000 randomly chosen residents, and 30 percent of them returned it. Of those who responded, 80 percent said they were satisfied with the parks, a figure the parks department highlighted in its annual report. Because people who use the parks often were especially likely to respond, the department then telephoned a random sample of the residents who had not returned the survey; of those reached, 55 percent said they were satisfied. Treating the telephone sample as typical of everyone who did not respond, the share of all 2,000 residents who are satisfied with the parks is probably ___",
    INFER,
    "about 62 percent, since the residents who did not respond make up most of those surveyed.",
    "about 67 percent, roughly halfway between the responders’ figure and the telephone figure.",
    "about 80 percent, the share of satisfied residents among those who returned the survey.",
    "about 55 percent, the share of satisfied residents found by the telephone follow-up.",
    "Weighting each group by its size gives 0.3 × 80 + 0.7 × 55 ≈ 62 percent. A simple average treats the two groups as equal in size, and either figure alone describes only one group.",
  ],
  [
    "inference",
    "a",
    "In the five years after a city built a network of protected bike lanes, the number of cyclists killed in traffic crashes each year rose from an average of 10 to an average of 14. A local newspaper reported the rise under the headline “Bike Lanes Fail to Make Cycling Safer.” Over the same period, however, counts taken at dozens of locations across the city showed that the number of trips made by bicycle roughly tripled, and city planners attribute much of that growth to the new lanes. Taken together, these figures suggest that the risk of being killed on any single bicycle trip in the city ___",
    INFER,
    "probably fell by roughly half, even though the yearly number of cyclists killed rose.",
    "probably rose by about 40 percent, like the yearly number of cyclists killed in crashes.",
    "probably stayed about the same, since the deaths and the number of trips both increased.",
    "probably tripled along with the number of trips, since more trips meant more chances to crash.",
    "Deaths per trip went from 10 per T trips to 14 per 3T, or about 4.7 per T: a drop of roughly half. A 40 percent rise counts deaths without trips; deaths and trips did not rise in proportion.",
  ],
  [
    "inference",
    "a",
    "After a series of crashes at a busy rural intersection, a county report noted that 75 percent of the drivers involved in crashes there over the past three years lived in the county, and it proposed a safety campaign aimed at local drivers. A traffic engineer then pointed to a separate count of all vehicles passing through the intersection, which found that about 90 percent of the drivers using it were county residents, many of them commuting to jobs in the county seat. Considering both figures, the engineer concluded that, compared with drivers from outside the county, county residents using the intersection were ___",
    INFER,
    "less likely to be involved in a crash there, even though they were most of the drivers involved.",
    "more likely to be involved in a crash there, since they made up 75 percent of the drivers involved.",
    "about as likely to be involved in a crash there, since they made up most of both groups counted.",
    "involved in three times as many crashes there, since 75 percent is three times 25 percent.",
    "Residents were 90 percent of the drivers but only 75 percent of those in crashes, so they crashed less often than their share of traffic; outsiders, 10 percent of traffic, were 25 percent of crash drivers. Counts of crashes alone ignore how many drivers each group has.",
  ],
  [
    "inference",
    "s",
    "A medieval manuscript of sermons has long been dated to about 1200 on the basis of its handwriting, which resembles that of other manuscripts from that period. Radiocarbon tests on its parchment, which measure when the animals whose skins were used died, recently gave a date between 1150 and 1210. But historian Ines Varga has noticed that one of the sermons quotes, word for word, a treatise known to have been written in 1225. Parchment was costly, and scribes sometimes wrote on sheets that had been prepared and stored years earlier. These findings suggest that the manuscript ___",
    INFER,
    "was probably copied after 1225, possibly on parchment that had been prepared well before then.",
    "was probably copied between 1150 and 1210, the range of dates given by the radiocarbon tests.",
    "was probably copied around 1200, since the handwriting and the radiocarbon date both point there.",
    "was probably the source from which the author of the 1225 treatise took the passage it quotes.",
    "A sermon quoting a 1225 treatise cannot have been copied before 1225; the radiocarbon date tells when the parchment was made, which stored sheets could predate. Handwriting dates are approximate, and the passage says the sermon quotes the treatise, not the reverse.",
  ],
  [
    "inference",
    "s",
    "Residents of a farming town became alarmed when tests found an industrial solvent in their wells, and many blamed a factory that opened upstream in 2015. Town records show that the solvent first appeared in the town’s deep wells, which draw water from hundreds of feet underground, in 2012, and in its shallow wells in 2016. Geologists note that a spill at the surface typically reaches shallow wells within months but takes many years to seep down to the deep layer, and no other source of the solvent near the town has yet been identified. These findings suggest that the factory ___",
    INFER,
    "may account for the solvent in the shallow wells but probably not for the solvent in the deep wells.",
    "probably accounts for the solvent in both the shallow and the deep wells, since it lies upstream.",
    "probably contaminated the deep wells first and then, four years later, the shallow wells as well.",
    "cannot be linked to the solvent in either kind of well, since the solvent appeared before 2015.",
    "Solvent in deep wells in 2012 predates the factory and would take years to seep down, so it needs another source; shallow wells, reached within months, were contaminated after the factory opened. The early deep-well date rules out only the deep wells.",
  ],
  [
    "evidence-text",
    "s",
    "Speakers of Tarvi, a language spoken in both the cities and the villages of a mountainous region, increasingly place verbs before their objects, reversing the language’s traditional order. The new order now appears in both speech and writing, though it remains rarer in formal writing. Linguist Hana Osei argues that the shift comes from city dwellers’ daily contact with a national language that uses verb-before-object order. Other linguists suggest that the shift is simply a change between generations, with each younger generation favoring the new order wherever it lives. Osei notes that Tarvi speakers in the cities are, on average, considerably younger than those in the villages.",
    "Which finding, if true, would most directly support Osei’s argument?",
    "Among speakers of the same age, city dwellers use the new order far more than villagers, and young and old villagers use it about equally.",
    "Younger Tarvi speakers use the new order more often than older speakers do, both in the region’s cities and in its villages as well.",
    "City dwellers use the new order more often than villagers do when Tarvi speakers of all ages are counted together in a single group.",
    "Many Tarvi words for modern technology have been borrowed directly from the national language over the past several decades, in cities and villages alike.",
    "Comparing speakers of the same age removes the cities’ younger population, and no age difference among villagers argues against a generational shift. An age gradient everywhere supports the rival, a raw city-village gap mixes place with age, and borrowed words concern vocabulary.",
  ],
  [
    "evidence-text",
    "s",
    "A dating app advertises that 60 percent of couples who met through it were still together five years later, compared with 50 percent of couples who met in other ways, and it credits its matching system, which pairs users according to their answers to a long questionnaire about their values and habits. A sociologist reviewing the figures points out that couples who met through the app were, on average, older when they met than couples in the comparison group, which was drawn from a national survey of all couples who met during the same years.",
    "Which finding, if true, would most directly weaken the app’s claim?",
    "Among couples who met at the same age, those who met through the app stayed together about as often as those who met in other ways.",
    "Among all couples, those who met when they were older stayed together more often than those who met when they were younger.",
    "Among couples who met through the app, those whose questionnaire answers matched most closely stayed together the longest.",
    "Couples who met through the app reported being more satisfied with their relationships after five years than other couples did.",
    "Comparing couples who met at the same age removes the age difference and leaves no advantage for the app. That older couples last longer shows age could matter but not that it explains the gap; closer matches lasting longer and greater satisfaction favor the app.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nA state report found that 4 percent of the patients admitted to Valley Hospital died during their stay, compared with 3 percent at nearby Ridge Hospital. The report’s authors concluded that patients receive better care at Ridge.\n\nText 2\nAnalyst Priya Nair notes that Valley, the region’s only trauma center, admits most of the region’s critically injured and severely ill patients. Sorting patients by severity, she found that among the most seriously ill, 8 percent died at Valley and 10 percent at Ridge; among all other patients, 1 percent died at Valley and 1.5 percent at Ridge.",
    "Based on the texts, how would Nair (Text 2) most likely respond to the conclusion in Text 1?",
    "She would say that Valley’s patients fared better in each severity group, so its higher overall rate reflects its sicker patients.",
    "She would say that Valley gives worse care to its most seriously ill patients but gives better care to all of its other patients.",
    "She would say that Valley’s higher overall rate reflects the larger number of patients that it admits each year than Ridge does.",
    "She would say that the two hospitals give care of about the same quality, since their overall rates differ by just one point.",
    "Valley’s death rate is lower within both severity groups; its overall rate is higher because more of its patients are seriously ill. It does better, not worse, with the sickest, and the overall rates are percentages, so the number of patients does not explain them.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nIn a survey of 500 university students, those who reported using laptops during lectures had lower average exam scores than those who took notes by hand. The students were drawn from twelve different courses. The researchers conclude that taking notes on a laptop impairs learning.\n\nText 2\nPsychologist Daniel Brooks randomly assigned students in several lecture courses to take notes either by hand or on laptops. Among students whose laptops could reach the internet, laptop users scored lower than those writing by hand. Among students whose laptops had internet access blocked during lectures, the two groups scored about the same.",
    "Based on the texts, how would Brooks (Text 2) most likely respond to the conclusion in Text 1?",
    "He would say that the lower scores may come from going online during lectures rather than from typing notes on a laptop.",
    "He would say that laptops have no effect on students’ learning, whether or not the students can reach the internet in class.",
    "He would say that students who choose to use laptops in lectures are probably weaker students than those who write by hand.",
    "He would say that typing notes on a laptop leads students to learn less than writing them by hand does in every setting.",
    "With internet blocked, laptop and handwritten notes did equally well, so the deficit appears only when students can go online. Laptops did lower scores with internet access, Brooks assigned students at random rather than studying who chooses laptops, and typing alone did no harm.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nTwo years after fishing was banned within a marine reserve, divers counted nearly twice as many grouper inside the reserve as before the ban. The researchers conclude that the reserve increased the region’s grouper population.\n\nText 2\nMarine biologist Lucía Ferrer tagged grouper both inside the reserve and in the surrounding waters, where fishing continued. Over the same two years, many grouper tagged outside the reserve moved into it, and counts in the surrounding waters fell by roughly as many fish as counts inside the reserve rose. Most of the tagged fish that entered the reserve stayed there for the rest of the study.",
    "Based on the texts, how would Ferrer (Text 2) most likely respond to the conclusion in Text 1?",
    "She would say that the reserve may have drawn grouper in from nearby rather than increasing their total number in the region.",
    "She would say that the reserve reduced the total number of grouper in the region by drawing them away from fished waters.",
    "She would say that grouper left the reserve for the surrounding waters, so the divers’ counts inside it were far too high.",
    "She would say that the reserve doubled the grouper population both inside its boundaries and in the waters around it.",
    "Fish moved into the reserve and outside counts fell by about as much as inside counts rose, so the total may not have changed. Nothing shows a regional decline, the movement ran into the reserve rather than out, and the surrounding waters lost fish.",
  ],
  [
    "central",
    "s",
    "Fifty companies in a city volunteered for a six-month trial of a four-day workweek. Pay stayed the same, and most of the companies cut meetings to fit their work into four days. Afterward, their employees reported, on average, 20 percent less burnout than before the trial. Company records, which do not depend on how employees describe themselves, showed that sick days fell by 8 percent over the same period. The researchers who ran the trial caution that companies willing to volunteer may have been unusually well managed, and that employees hoping to keep the shorter week may have described themselves favorably.",
    MAIN,
    "The trial was followed by less reported burnout and fewer sick days, though volunteering and self-reports may overstate its effect.",
    "The trial reduced burnout by 20 percent among the employees of the companies that took part, as the employees themselves reported.",
    "Company records show that the trial reduced employees’ burnout by 8 percent, much less than the employees themselves reported.",
    "The trial’s apparent benefits came from good management at the participating companies rather than from the shorter week itself.",
    "Both measures improved, but the self-reports may be inflated and the volunteers may differ, so the size and cause of the effect are uncertain. Twenty percent is a self-report, sick days are not a burnout measure, and management is a caution, not a finding.",
  ],
  [
    "central",
    "a",
    "When a new highway reached the town of Millbrook in 1995, jobs in the town grew by 25 percent over the following decade, and local officials have long credited the highway, pointing to the distribution warehouses built beside its exit. Economists studying the region found that Granton, a nearby town of similar size and industries that the highway bypassed, saw its jobs grow by 15 percent over the same decade. The two towns lie in the same river valley, about thirty miles apart, and Granton kept its old two-lane road. Millbrook’s mayor has called the highway the most important public project in the town’s history. They also found that several of the firms that expanded in Millbrook had moved there from neighboring towns along the highway, where jobs fell as a result.",
    MAIN,
    "The highway likely added some jobs in Millbrook, but fewer than its 25 percent growth implies, partly by drawing jobs from nearby towns.",
    "The highway increased the number of jobs in the region by about 10 percent, the gap between the two towns’ rates of job growth.",
    "The highway increased jobs in Millbrook by about 25 percent over the decade after it reached the town, as officials have claimed.",
    "The highway did not affect jobs in Millbrook, since a similar town that it bypassed also gained many jobs during that same decade.",
    "Granton’s 15 percent suggests that some of Millbrook’s growth might have occurred without the highway, and some of the rest moved from nearby towns, so the highway’s gain is smaller and partly a shift. The 10-point gap is not a regional effect, and Granton’s growth does not erase it.",
  ],
];

export const V18_SUPPLY3_ENGLISH = v8Items("supply3", rows, "v18");
