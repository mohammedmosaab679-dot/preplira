import type { ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Realism v26 English, batch A: Command of Evidence, Cross-Text and multi-step Inference rows. Codex's
 * v25 review kept exactly these kinds as advanced (the item needs a comparison or a second step, not one
 * detail), so v26 writes more of them. Every wrong choice is one named flaw: reversed direction, a rival
 * explanation that the finding supports, an overreach, or a true but unrelated detail. Labels are
 * proposals for Codex's review.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  // ---------- Command of Evidence ----------
  [
    "evidence-text",
    "a",
    `Marine ecologist Nia Okoye proposes that fish became more numerous on the reef at Tamar Bay between 2018 and 2022 because the local council banned net fishing there in 2019. Okoye's divers counted fish along the same forty transects, each fifty meters long, in both years and recorded an average of 310 fish per transect in 2018 and 540 in 2022. She argues that with the nets gone, fewer fish were caught before they could breed, so the population grew. Okoye acknowledges that fish numbers on any reef rise and fall with ocean temperature, food supply, and the survival of young fish, none of which her survey measured. She plans to publish the counts as evidence that the ban worked and to recommend similar bans at other bays along the coast.`,
    "Which finding, if true, would most directly weaken Okoye's proposal?",
    "At Ketu Bay, a similar reef forty kilometers away where net fishing was never restricted, counts also rose by about 70 percent over the same four years.",
    "At Tamar Bay, counts rose more in the reef zones that wardens patrolled most often than in the zones they patrolled least often during the years after the ban began.",
    "Net-fishing catches at Tamar Bay fell by about 70 percent after the ban took effect, and the remaining catches were mostly of fish too small to breed.",
    "The 2022 survey was carried out by a larger team of divers than the 2018 survey, though both teams counted along the same forty transects.",
    "Okoye credits the ban for the rise, so a reef with no ban showing the same rise suggests that something else, such as temperature or food, produced it. More fish in heavily patrolled zones and a drop in net catches both fit her explanation, and a larger team of divers does not change the counts per transect, which are the figures she compares.",
  ],
  [
    "evidence-text",
    "s",
    `Linguist Petra Voss has found that speakers of the Maren dialect in the harbor town of Kell drop the final consonant from many words, saying "ca" for "cat," while speakers in the surrounding villages keep it in most words. She hypothesizes that the pattern began in Kell and spread outward as traders and sailors carried it along the roads, rather than arising separately in each village. Voss recorded fifty speakers in each of twelve villages and measured how often each speaker dropped final consonants in a standard list of two hundred words. She predicts that if her hypothesis is correct, the rate of dropped consonants in a village should reflect how much contact that village has had with Kell, not how large the village is or how old its speakers are.`,
    "Which finding, if true, would most directly support Voss's hypothesis?",
    "The rate of dropped final consonants fell steadily from village to village as the distance by road from Kell grew, among villages of every size.",
    "The largest villages dropped final consonants more often than the smallest villages did, and they also had the most speakers under thirty.",
    "Final consonants have been lost independently in many languages around the world, including several that have never had any contact with each other.",
    "Sailors from Kell speak a different dialect at home than the one they use when they trade with the villages, according to the villages' older residents.",
    "Voss predicts that dropping tracks contact with Kell rather than village size or speaker age, and a steady fall with road distance, in villages of every size, is exactly that pattern. The finding about the largest villages points to size and youth as the cause, the finding about unrelated languages shows only that such losses can arise separately, and the sailors' home dialect says nothing about the villages' rates.",
  ],
  [
    "evidence-text",
    "s",
    `In Odalys Renn's novel The Weaver of Carrow Street, the narrator, Marta, tells readers early on that she took in her cousin's children out of duty and that she harbors no affection for the household she keeps. A critic argues that Marta is an unreliable guide to her own motives: the novel lets readers see, in what she does when she believes no one is watching, that she cares for the children more than she will say. The critic notes that Renn rarely lets Marta describe her own feelings directly, so that readers must judge them from her actions, and that the novel's drama depends on the distance between what Marta claims and what she does.`,
    "Which quotation from The Weaver of Carrow Street most effectively illustrates the critic's claim?",
    `"It was duty, nothing more," Marta said, and then she sat up past midnight beside the youngest child's bed, rewarming the broth each time it cooled.`,
    `"It was duty, nothing more," Marta said, and she repeated the words to the neighbors, the priest, and the child's teacher until none of them asked again.`,
    `Marta rose before dawn each day to scrub the steps and bake the week's bread, and the neighbors said that no household on the street was kept so well.`,
    `The children called her "Aunt," and she let them, though she told the priest that she would sooner they used the plainer word "cousin."`,
    "The claim needs two parts: Marta's stated indifference and an action that contradicts it. Only the quotation in which she calls it duty and then sits up past midnight rewarming the child's broth gives both. One alternative repeats her denial with no contradicting act, one shows hard work that duty could explain, and one shows her correcting a word without any evident warmth.",
  ],
  [
    "evidence-text",
    "a",
    `Historian Gil Moreau argues that the Harrow letters, a bundle of twelve letters said to have been written by a wool merchant in 1788, were actually forged in the 1830s. His main evidence is the paper: under magnification, each sheet carries a watermark of a crowned shield with the initials "T.B.," a mark that matches the paper of the Barlow mill, which opened in 1831. Moreau reasons that a merchant writing in 1788 could not have used paper from a mill that did not yet exist. He adds that the letters' handwriting is consistent from one letter to the next, as one forger's hand would be, though he admits that a careful clerk might also have copied them all. Moreau intends to submit his findings to the county archive.`,
    "Which finding, if true, would most directly weaken Moreau's argument that the letters were forged in the 1830s?",
    "Records show that a mill in a neighboring county used a crowned shield with the initials “T.B.” on its paper from 1779, before the Barlow mill opened.",
    "Records show that the Barlow mill sold most of its paper to booksellers and printers in the 1830s, and little of it to individual merchants, according to its surviving sales ledgers.",
    "Records show that other letters known to be genuine from 1788 are written on paper without any watermark at all, which was common in that decade.",
    "Records show that the wool merchant named in the letters died in 1802 and left several account books that are held in the county archive.",
    "Moreau's case depends on the claim that a T.B. watermark could only come from the Barlow mill, which opened in 1831. If another mill used the same mark from 1779, the watermark fits an 1788 letter equally well. The finding about sales to booksellers and the finding about unmarked genuine paper leave the watermark's date untouched, and the merchant's death in 1802 says nothing about the paper.",
  ],
  // ---------- Cross-Text Connections ----------
  [
    "cross-text",
    "s",
    `Text 1\nSleep researcher Dr. Amara Osei argues that high schools should start the day later, at 8:45 a.m. instead of 7:30. Teenagers' body clocks run late, she notes, so a 7:30 start asks many students to be alert when their bodies are still set for sleep. In a pilot at four schools, students who began class at 8:45 reported sleeping about forty minutes more per night, and Osei concludes that a later start will improve students' learning.\n\nText 2\nEducation researcher Dr. Luis Prado has examined the same four schools. He confirms that students slept more and that attendance rose by 3 percent after the later start, but he found that students' test scores and course grades did not differ from those of the previous year. Prado does not oppose the later start, but he argues that the pilot's evidence shows benefits to students' rest and attendance more clearly than benefits to learning.`,
    "Based on the texts, how would Prado (Text 2) most likely respond to Osei's conclusion that a later start will improve students' learning?",
    "He would say that the pilot shows students sleeping and attending more but does not show learning gains, since scores and grades stayed the same.",
    "He would say that the later start should be abandoned, because it raised attendance without raising students' scores or their course grades in the pilot's first year.",
    "He would say that Osei is mistaken that students slept more, since attendance rose by only 3 percent and test scores did not change.",
    "He would say that Osei's conclusion is well supported, because students who slept forty minutes more also attended class more often.",
    "Prado accepts Osei's sleep and attendance findings but notes that scores and grades did not move, so the evidence shows benefit to rest and attendance, not clearly to learning. He does not call for abandoning the change, so the abandonment choice overreaches; he confirms the added sleep, so the doubt-about-sleep choice contradicts him; and the agreement choice treats attendance as proof of learning.",
  ],
  [
    "cross-text",
    "s",
    `Text 1\nArt historian Dr. Helena Voigt argues that the painting known as "The Lantern Seller" was made by the seventeenth-century master Jan Doorne. Chemical analysis shows that its blue robe is painted with natural ultramarine, an expensive pigment made from ground lapis lazuli that Doorne is known to have used in his documented works. Voigt reasons that the same costly pigment in the same place on the canvas, a robe, is strong evidence that the painting is by Doorne and not by an imitator.\n\nText 2\nConservator Rahul Mehta agrees that the robe contains natural ultramarine but notes that many painters of the period bought the pigment from the same Venetian suppliers whenever a patron paid for it. Mehta adds that a forger working a century later would also have had to use natural ultramarine to match the colors of the period. He does not claim that the painting is not by Doorne.`,
    "Based on the texts, how would Mehta (Text 2) most likely respond to Voigt's reasoning about the pigment?",
    "He would say that the pigment is consistent with Doorne's authorship but does not distinguish him from other painters, so the evidence is weaker than Voigt suggests.",
    "He would say that the pigment shows the painting is not by Doorne, since many other painters of the period bought it from the same Venetian suppliers, and so the robe must be a later addition.",
    "He would say that Voigt's analysis is flawed, because natural ultramarine cannot be identified by the chemical tests she applied to the robe.",
    "He would say that Voigt is right that Doorne alone could afford natural ultramarine, and that the robe therefore proves the painting's date.",
    "Mehta accepts that the pigment is there and is consistent with Doorne, yet points out that many painters used it and a later forger would have needed it too, so it cannot single out Doorne. He explicitly does not claim that Doorne did not paint it, he does not dispute her tests, and he says the pigment was not unique to Doorne.",
  ],
  [
    "cross-text",
    "s",
    `Text 1\nEcologist Dr. Sana Whitlock argues that reintroducing wolves to the Calder Valley in 1996 restored its stream banks. Before the wolves, she reports, elk grazed freely along the water and kept young willows from growing; after the wolves arrived, elk avoided the open banks where they could be ambushed, willows returned, and the roots steadied the banks. Whitlock concludes that the wolves were the main cause of the recovery of the banks.\n\nText 2\nHydrologist Dr. Tomas Ferreira does not dispute that elk spend less time on the open banks since the wolves arrived. But he points out that the valley also went through its wettest decade on record between 1998 and 2008, and that willows grow back quickly in wet years even where elk graze. Ferreira argues that the wolves may have helped, but that the data cannot show how much of the recovery they caused.`,
    "Based on the texts, how would Ferreira (Text 2) most likely respond to Whitlock's conclusion that the wolves were the main cause of the recovery of the banks?",
    "He would say that the elk's change in behavior is real but that heavy rainfall offers a second explanation, so the wolves' share of the recovery is uncertain.",
    "He would say that the wolves had no effect on the elk, because the willows grew back during years when rainfall was far above its usual level in the decade after they arrived.",
    "He would say that Whitlock is correct that willows steadied the banks, and that the wettest decade on record only strengthens her conclusion.",
    "He would say that the banks have not recovered, because elk still graze along the open water when the valley receives heavy rainfall.",
    "Ferreira grants that elk avoid the open banks yet adds that a very wet decade could also have brought the willows back, so he doubts how much credit the wolves deserve. He does not say the wolves had no effect, he does not treat the rain as support for Whitlock, and he never claims that the banks failed to recover.",
  ],
  // ---------- Inferences (second step needed) ----------
  [
    "inference",
    "s",
    `On rocky shores, acorn barnacles live in a band high on the rocks, while mussels cover the rocks below. Barnacles survive hours of exposure to air that mussels cannot, which might suggest that barnacles simply cannot live lower down. But ecologist Dr. Imani Cole tested this by clearing mussels from patches of the lower zone. Within a year, barnacles had settled on the cleared patches and grown there as well as they grew higher up, even though the patches were underwater most of the day. On patches where the mussels were left in place, no barnacles settled. Cole concluded that mussels crowd barnacles out of the lower zone, not that the barnacles are unable to live there. If a severe storm permanently stripped the mussels from a long stretch of shore, the range of the barnacles on that stretch would most likely ___`,
    INFER,
    "extend downward into the lower zone, because competition from the mussels, not their own limits, had kept them out of it.",
    "remain confined to the high band, because barnacles survive only where they are exposed to air for many hours each day.",
    "shrink in the high band, because the removal of the mussels would let predators reach barnacles that had been protected by them.",
    "extend downward only on the cleared patches Cole studied, because the storm would not have removed mussels from any other stretch.",
    "Cole's patches show that barnacles grew well in the lower zone once the mussels were gone, so a storm that removes the mussels should let the barnacles spread down. The confinement choice repeats the idea Cole's results rule out. The predator choice invents a protective role for the mussels that the text never mentions, and the patches-only choice mistakes the experiment's size for a limit on the barnacles.",
  ],
  [
    "inference",
    "s",
    `The orchid Angraecum vesper holds its nectar at the bottom of a spur nearly thirty centimeters long, and on the island of Veyra it is pollinated only by a hawk moth whose tongue is about as long as the spur. On the neighboring island of Sarn, the same hawk moth disappeared about twenty years ago, yet botanist Dr. Kenji Moreau found that the orchid population there had not shrunk: it produced seeds at nearly the same rate as on Veyra. He also found that the Sarn orchids' spurs were on average eight centimeters shorter and that the flowers were being visited by a short-tongued bee that cannot reach the bottom of a long spur. Because only flowers whose spurs the bee could reach were likely to be pollinated there, Moreau concluded that the loss of the moth had most likely ___`,
    INFER,
    "led over generations to the survival of orchids with shorter spurs, since those were the flowers the remaining pollinator could use.",
    "caused the orchids to lengthen their spurs, since the bee that replaced the moth has a tongue that is longer than the moth's.",
    "had no effect on the orchids' spurs on either island, since the orchids produce seeds on Sarn at nearly the same rate as they do on Veyra.",
    "reduced the number of orchids on Sarn, since the plants there can no longer be pollinated by any insect now that the moth has gone.",
    "Seed production stayed high on Sarn, the spurs there are shorter, and the bee can reach only short spurs, so over generations the plants that survived to set seed would be the shorter-spurred ones. The lengthening choice contradicts the bee's short tongue; the no-effect choice treats a steady seed rate as proof that nothing changed, though the spurs did; and the reduced-numbers choice contradicts the report that the population has not shrunk.",
  ],
  [
    "inference",
    "a",
    `The hot spring at Brill Crag, which is fed by water rising from deep underground, cooled from 62 to 49 degrees Celsius in the month after a nearby quarry began blasting. Geologist Dr. Lena Okafor suspects that the blasting opened fractures in the rock that now let cold shallow groundwater seep into the spring's channel and mix with the deep hot water. The deep water carries dissolved chloride and silica, while the shallow groundwater contains almost none of either. Okafor tested the idea by measuring the spring's chloride, which had fallen by about a third since the blasting began. Her team took each sample from the same point in the channel on a morning of similar weather, and the quarry's schedule had not changed. If her explanation is correct, a measurement of the spring's dissolved silica made at the same time would most likely show that the silica ___`,
    INFER,
    "had fallen by roughly a third as well, since mixing in cold groundwater dilutes everything the deep water carries.",
    "had risen, since the blasting would have exposed fresh rock that dissolves silica into the water as it passes through the new fractures.",
    "had stayed the same, since silica comes from the deep water and the cold groundwater adds none of it.",
    "had fallen far more than the chloride, since silica dissolves more readily in hot water than chloride does.",
    "If cold groundwater with no chloride or silica is mixing into a spring whose deep water carries both, the mixing should dilute both by the same proportion, so silica should be down by roughly a third like the chloride. The risen-silica choice invents a new source; the unchanged choice forgets that adding water that has no silica lowers the share of silica in the mixture; and the far-greater-fall choice has no basis, since dilution acts on both dissolved substances alike.",
  ],
];

export const V26_A_ENGLISH: ExamQuestion[] = v8Items("a", rows, "v26");
