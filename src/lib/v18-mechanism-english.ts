import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 11 of realism v18, built to the round 10 review's specification. In each passage two
 * mechanisms predict the same overall trend but different subgroup or timing patterns, and the
 * findings that tell them apart are stated in separate sentences. The key infers which mechanism
 * the combined pattern favors. The closest wrong choice is compatible with every stated
 * observation and explains part of the pattern, but rests on one unsupported causal or scope
 * assumption that only the combined findings expose. No wrong choice contradicts a sentence, and
 * no stem names what the key must contain. Labels are proposals for the difficulty review.
 */
const INFER = "Which choice most logically completes the text?";

const rows: V8Row[] = [
  [
    "inference",
    "a",
    "When a city began charging drivers a daily fee to enter its downtown, retail sales at downtown stores fell by about 4 percent over the following year. Business owners blamed the fee, arguing that shoppers who had once driven downtown were now staying away. City economists pointed out that the same year brought a slowdown across the regional economy. Figures later released by the state showed that sales at shopping malls in the region’s suburbs, where no fee applied, also fell by about 4 percent that year. A separate survey found that downtown stores selling furniture, appliances, and other goods that shoppers usually carry home by car saw declines no larger than those of downtown stores selling small items. These findings suggest that ___",
    INFER,
    "the regional slowdown, rather than the fee, more likely accounts for most of the decline in sales at the downtown stores.",
    "the fee did not change how shoppers traveled downtown, since sales of goods carried home by car did not fall the most.",
    "many shoppers who once drove downtown began shopping at suburban malls instead, where they did not have to pay the fee.",
    "the fee and the regional slowdown each reduced sales at the downtown stores by roughly the same amount over that year.",
    "Equal declines where no fee applied and no extra decline for car-carried goods both point to the slowdown; a shift to the suburbs would have raised mall sales.",
  ],
  [
    "inference",
    "a",
    "Over the past decade, the number of lake trout in a large northern lake has fallen by more than half. The lake’s water has warmed steadily since the 1990s, and warmer water can stress trout, which need cold water to thrive. In 2015, anglers first reported catching a predatory fish not native to the lake. Annual surveys show that the trout population held steady until 2016 and then dropped sharply over the following two years. The surveys also show that the decline was as steep in the lake’s deep central basin, where the water has stayed cold, as in the shallow bays, where the water has warmed the most. Taken together, these findings suggest that ___",
    INFER,
    "the arrival of the predator accounts for the pattern of the trout’s decline better than the steady warming of the lake does.",
    "warming made the lake hospitable to the predator, which then caused the trout to decline sharply in the years after 2015.",
    "warming water reduced the trout mainly in the shallow bays, where most of the trout in the lake lived before the decline.",
    "the predator and the warming together caused a steady decline in the trout that began when the lake first started to warm.",
    "A sudden drop after 2016, equally steep in cold deep water, fits a new predator, not gradual warming; that warming let the predator in is possible but unshown.",
  ],
  [
    "evidence-text",
    "a",
    "Several school districts that moved their high schools’ starting time from 7:30 to 8:30 in the morning saw students’ grades rise the following year. Grades were compared for the same courses, taught by the same teachers, in the years before and after the change. Researcher Amara Osei argues that the gain arose mainly because students slept more and so learned more effectively throughout the school day. Others have suggested that the later start mattered chiefly because fewer students arrived late to, or skipped, their first class of the day, which many had often missed under the earlier schedule.",
    "Which finding, if true, would most directly support Osei’s argument?",
    "Grades rose about as much in afternoon classes as in first-period classes, the ones that students had most often missed before.",
    "Students at the later-starting schools reported sleeping about 45 minutes more each night than they had before the change.",
    "Attendance in first-period classes rose sharply after the change, while attendance later in the school day stayed the same.",
    "Grades rose the most in first-period classes, in which arriving late had been most common among students before the change.",
    "Sleep would help all day, attendance mainly the first class; equal afternoon gains favor sleep. More sleep alone fits both accounts.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nWhen a regional hospital with the area’s first cardiac unit opened in 2005, deaths from heart disease in the surrounding county began to fall. County health officials credit the hospital, noting that patients having heart attacks no longer had to be driven two hours to the nearest cardiac unit.\n\nText 2\nAnalyst Pedro Salas examined the county’s death records more closely. Deaths from heart disease, he found, had started falling around 2001, four years before the hospital opened, and they continued to fall at about the same rate afterward. The decline was also just as steep in the county’s northern towns, which are no closer to the new hospital than to the old one, as in the towns near the new hospital.",
    "Based on the texts, how would Salas (Text 2) most likely respond to the officials’ claim in Text 1?",
    "He would say that the decline more likely reflects some change affecting the whole county that was under way before the hospital opened.",
    "He would say that the new hospital has contributed nothing to the care of patients having heart attacks in the towns located near it.",
    "He would say that the decline would have been steeper if the new hospital had been built closer to the county’s northern towns.",
    "He would say that the hospital caused the decline, but that the decline was then made larger by some other change in the county.",
    "An unchanged rate from before 2005 and equal declines far from the hospital point to a countywide cause; whether care improved is a separate question.",
  ],
];

export const V18_MECHANISM_ENGLISH = v8Items("mechanism", rows, "v18");
