import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 17 of realism v18: hard English supply with the rhetorical and literary breadth the round
 * 16 review asked for. The structure and function questions follow the accepted copies exemplar:
 * every choice describes the same moves in the passage, and they differ only in the role assigned
 * to them (an apparent objection that turns out consistent, an alternative a study is built to test
 * rather than one already ruled out, a cost that explains a switch rather than a change). The
 * figure-based items keep the accepted pattern of real figures put in the wrong role. Difficulty review:
 * bleeding rates, staged traffic changes, curriculum comparison and corrected population retain
 * advanced; the other eight are standard.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";
const OVERALL = "Which choice best describes the overall structure of the text?";

const rows: V8Row[] = [
  [
    "structure",
    "s",
    "Economist Lena Park argues that her city’s rule requiring large minimum lot sizes for new houses has raised home prices by limiting how many homes can be built. In the five years after the rule took effect, the number of new homes built in the city actually rose. Park notes, however, that construction rose much faster in neighboring cities without the rule, where demand for housing grew at a similar pace, and that most of her city’s new homes went up on the few large parcels that the rule did not affect. On this evidence, she concludes that the rule held construction below what it would otherwise have been.",
    "Which choice best describes the function of the second sentence in the overall structure of the text?",
    "It presents a fact that seems to undercut Park’s argument, which the rest of the text shows to be consistent with it.",
    "It presents a fact that Park uses as direct evidence that the rule has limited the number of homes built in the city.",
    "It presents a fact that leads Park to narrow her argument so that it applies only to the city’s few large parcels.",
    "It presents a fact that the text treats as decisive evidence against Park’s argument that the rule raised prices.",
    "A rise in construction looks like a problem for the claim that the rule limited building, but faster growth elsewhere and building only where the rule did not apply show it fits. The sentence is not her evidence, does not narrow her claim, and is not left standing against her.",
  ],
  [
    "structure",
    "s",
    "For decades, art historians attributed the striking brightness of many Dutch landscape paintings made after 1650 to a new public taste for cheerful scenes. Conservator Anika Roos examined the paintings’ layers of paint under magnification. Many of the earlier landscapes, she found, had originally been just as bright: their blues had been made with smalt, a pigment that turns gray over the centuries, while later painters had switched to more stable blues for reasons of cost. The change that historians had read as a shift in taste, Roos argues, is largely a difference in how the paintings have aged.",
    OVERALL,
    "It presents a long-held explanation for a difference between paintings, then offers evidence that the difference is largely an effect of aging.",
    "It presents a long-held explanation for a difference between paintings, then offers evidence that the difference reflected painters’ costs.",
    "It presents a long-held explanation for a difference between paintings, then offers evidence confirming a new taste for cheerful scenes.",
    "It describes a method of examining old paintings closely, then explains how that method has changed the way conservators restore them.",
    "Historians’ taste explanation is replaced: earlier paintings were as bright but their smalt grayed with age. Cost explains why painters switched pigments, not why the paintings now differ; the evidence does not confirm the taste account, and restoration is never discussed.",
  ],
  [
    "structure",
    "s",
    "Ecologist Tomasz Wrona reports that the return of wolves to a mountain valley was followed by a sharp rise in the number of beaver dams along its streams. Wrona suspects that the wolves, by keeping elk away from the streams, allowed the willows that beavers eat to recover. He acknowledges that the valley also had several unusually wet years during the same period, which can favor willows directly. To separate the two possibilities, his team is now comparing willow growth along streams where elk still gather with growth along streams that elk now avoid, all of which received the same amount of rain.",
    "Which choice best describes the function of the third sentence in the overall structure of the text?",
    "It raises an alternative explanation that the study described in the final sentence is designed to test.",
    "It raises a finding that leads Wrona to give up his view that the wolves allowed the willows to recover.",
    "It presents more evidence that the willows recovered because the elk had begun to avoid the streams.",
    "It raises an alternative explanation that the final sentence shows to have already been ruled out.",
    "Wet years offer a rival cause of the willows’ recovery, and the comparison of streams with equal rain is set up to separate the two. The study is under way, so the rival is being tested, not already ruled out; Wrona keeps his view; and rain is not evidence for the elk account.",
  ],
  [
    "structure",
    "s",
    "Many readers have taken the narrator of Elsa Varga’s novel The Orchard to be a stand-in for Varga herself, since both grew up on fruit farms and both left for the city at seventeen. Critic Jonas Hale points out that Varga’s letters describe her childhood farm as cheerful and prosperous, while the narrator’s farm is bleak and failing, and that the novel’s city chapters bear little resemblance to Varga’s own early years there. Rather than reading the novel as a disguised memoir, Hale suggests, readers might see Varga imagining the life she could have had if her family’s fortunes had gone the other way.",
    OVERALL,
    "It presents a common reading of a novel, notes evidence that complicates it, and then proposes a different reading of the novel.",
    "It presents a common reading of a novel, notes evidence that supports it, and then extends that reading to the novelist’s letters.",
    "It presents a common reading of a novel, notes evidence that complicates it, and then concludes the novel is not about farm life.",
    "It describes a novelist’s early life, compares it with her letters, and then explains why she left her family’s farm at seventeen.",
    "The memoir reading rests on shared facts; the letters and city chapters show differences; Hale offers an imagined alternate life instead. The evidence cuts against the common reading, the novel is still about a farm, and the text never explains why Varga left.",
  ],
  [
    "inference",
    "a",
    "In a review of hospital records, patients given a newer blood-thinning drug had 30 serious bleeding events over a year, compared with 20 among patients given an older drug. Some doctors took the figures as a warning about the newer drug. The newer drug, however, was given to about 3,000 patients during that year and the older drug to about 1,000. The reviewers also noted that doctors had tended to prescribe the newer drug to younger patients, who are less prone to bleeding than older patients are, whichever drug they take. These figures suggest that the newer drug ___",
    INFER,
    "was linked to a lower rate of bleeding than the older drug, though its patients’ youth may explain part of that difference.",
    "was linked to about 50 percent more bleeding than the older drug, since its patients had 30 serious bleeding events and not 20.",
    "was linked to a lower rate of bleeding than the older drug, a difference that comes entirely from its being the safer drug.",
    "was linked to about the same rate of bleeding as the older drug once the younger age of its patients is taken into account.",
    "Thirty events among 3,000 patients is 1 percent; 20 among 1,000 is 2 percent, so the newer drug’s rate was lower. Its patients were younger, so some of the gap may come from age. Counts ignore group sizes, and nothing shows the age difference erases or fully explains the gap.",
  ],
  [
    "inference",
    "a",
    "Hoping to reduce crashes, a city lowered speed limits on its main roads in June and installed speed cameras on the same roads in September. Compared with the year before, crashes on those roads fell by 5 percent from June through August and by 25 percent from September through December. Transportation analysts note that in the previous year, and in each of the five years before that, the two periods had seen about the same number of crashes, and that traffic volume on the roads did not change. Police enforcement on those roads also stayed the same all year. These figures suggest that ___",
    INFER,
    "the cameras probably did more to reduce crashes than the lower speed limits did by themselves.",
    "the lower speed limits probably reduced crashes on the city’s main roads by about 25 percent.",
    "the two changes together probably reduced crashes on the main roads by about 30 percent.",
    "the cameras probably had no effect, since crashes had begun to fall before they were installed.",
    "With only the lower limits in place crashes fell 5 percent; once cameras were added they fell 25 percent, and the two periods normally match, so the cameras likely did more. The 25 percent includes both changes, the figures are not additive, and the earlier 5 percent drop does not erase the later one.",
  ],
  [
    "evidence-text",
    "s",
    "A program that helps new companies get started reports that 70 percent of the companies it has accepted were still in business five years later, compared with 40 percent of all new companies in the region. The program credits its mentoring and its connections with investors. An economist points out that the program accepts only companies that are already earning money from customers when they apply, and that companies with paying customers survive more often than other new companies do. Each year the program receives far more qualified applications than it has room to accept and chooses among them by lottery.",
    "Which finding, if true, would most directly weaken the program’s claim?",
    "Companies already earning money that applied but lost the lottery survived about as often as the companies the program accepted.",
    "Companies that applied while not yet earning money survived much less often than the companies that the program accepted did.",
    "Companies in the program that received the most mentoring and the most investor contacts survived at the highest rates of all.",
    "Most of the companies the program accepted were founded by people who had started other companies before applying to it.",
    "The lottery makes qualified applicants who lost a suitable comparison group for accepted companies, so similar survival weakens the claimed program benefit. Weaker non-earning applicants differ in both ways; mentoring dose favors the program; founders’ experience is a different, unmeasured difference.",
  ],
  [
    "cross-text",
    "a",
    "Text 1\nIn the three years after the Ridgeway school district adopted a new mathematics curriculum, its students’ average score on the state mathematics test rose by 10 points. Ridgeway serves about 9,000 students in twelve schools. The curriculum emphasizes solving multistep word problems in small groups, and teachers received a week of training before it began. District officials credit the curriculum and have urged other districts to adopt it.\n\nText 2\nAnalyst Mei Tanaka points out that the state shortened its mathematics test and changed its format during those same three years. Over that period, average scores in the state’s other districts, none of which used the new curriculum, rose by 7 points. Tanaka found no other differences between Ridgeway and those districts that might explain the gap.",
    "Based on the texts, how would Tanaka (Text 2) most likely respond to the officials’ claim in Text 1?",
    "She would say that most of the rise likely reflects the changes to the test, though the curriculum may account for a few points.",
    "She would say that the curriculum raised Ridgeway students’ scores by about 10 points, as the district’s officials have claimed.",
    "She would say that the curriculum had no effect, since scores in districts without it rose during the same three years as well.",
    "She would say that the curriculum would raise scores by about 3 points in every district in the state that chose to adopt it.",
    "Other districts rose 7 points with the changed test alone, so most of Ridgeway’s 10 likely came from the test; the 3-point gap may reflect the curriculum. The full 10 ignores the test change, the other districts’ rise does not erase the gap, and one district does not show the gain elsewhere.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nOver the past twenty years, the number of people diagnosed each year with a certain type of thyroid cancer in one country has roughly tripled. Health writer Omar Haddad calls the trend an epidemic and urges research into what is causing so many more people to develop the disease.\n\nText 2\nEndocrinologist Sara Lindqvist notes that during the same twenty years, the yearly number of deaths from that type of cancer has not changed. Nearly all of the additional diagnoses, she found, involve very small tumors detected by ultrasound scans that doctors began ordering routinely for other reasons, tumors that in most patients never grow or cause symptoms.",
    "Based on the texts, how would Lindqvist (Text 2) most likely respond to Haddad’s claim in Text 1?",
    "She would say that the rise in diagnoses may reflect more detection of small tumors rather than more people developing dangerous cancers.",
    "She would say that the cancer has become much less deadly over the past twenty years because of improvements in the way it is treated.",
    "She would say that the number of people who have this type of thyroid cancer has tripled, though most of their tumors are too small to find.",
    "She would say that doctors should stop ordering ultrasound scans for other reasons, since those scans led to the rise in diagnoses.",
    "Unchanged deaths and extra diagnoses that are almost all small, scan-found tumors point to more detection, not more disease. Better treatment is never mentioned, the tumors are being found rather than missed, and she makes no recommendation about scans.",
  ],
  [
    "central",
    "a",
    "Archaeologists once estimated that an ancient city had about 50,000 residents by counting its houses and assuming six people per house, a figure that was widely cited in textbooks. A later team reexamined the evidence. Remains of hearths and storage jars suggested that households averaged closer to four people. The team also found that roughly a tenth of the buildings counted as houses had been workshops in which no one lived. Even so, the team notes, the city remained among the largest of its region and period, since nearby cities’ estimates had relied on the same six-person assumption.",
    MAIN,
    "Revised household size and the count of workshops suggest the city held closer to 30,000 people, though still large for its region.",
    "Revised household size suggests that the city held about 33,000 people, two-thirds of the earlier estimate of its total population.",
    "Excluding the workshops suggests that the city held about 45,000 people, a tenth fewer than the earlier estimate of its population.",
    "Revised evidence suggests that the city was no larger than the other cities of its region and period, contrary to the earlier view.",
    "About 8,300 buildings, 90 percent of them homes, at four people each gives about 30,000; the city stayed large relative to neighbors estimated the same way. Each partial figure applies one correction but not the other, and the passage says the city remained among the largest.",
  ],
];

/** Original literary passages: every choice follows the story, differing only in the role given. */
const literary: V8Row[] = [
  [
    "structure",
    "s",
    "Each evening Ilse’s father read the newspaper aloud at dinner, announcing prices, storms, and elections in the same unhurried voice, and Ilse and her brothers had long since stopped listening. One night in March he paused partway through an article, folded the paper, and set it beside his plate, and for the rest of the meal he talked instead about the orchard, the weather, and the price of new fence posts. Her mother glanced once at the folded paper and said nothing. Ilse noticed, as she cleared the table, that the article he had not finished was about the closing of the mill where he had worked for twenty years.",
    "Which choice best describes the function of the final sentence in the overall structure of the text?",
    "It reveals a likely reason for the break in routine that the preceding sentences describe without explaining.",
    "It explains why Ilse and her brothers had long since stopped listening to their father’s evening readings.",
    "It reveals that Ilse’s father had decided to stop reading the newspaper aloud at dinner from then on.",
    "It confirms that Ilse’s father had read the whole article to himself before setting the newspaper aside.",
    "The father’s unexplained halt and change of subject are followed by the detail that the unfinished article concerned his mill’s closing, suggesting why. The sentence does not explain the children’s inattention, establish future readings, or say whether he read the whole article silently.",
  ],
  [
    "structure",
    "s",
    "The new teacher, Mr. Abara, began the term by asking each student to name a book that they had disliked. Hands went up slowly at first, then quickly; by the end of the hour the board was crowded with titles, some of them books he had assigned to earlier classes. He copied the list into his notebook without comment and erased the board. Some of the students exchanged glances, and one asked whether the list would be graded; he said only that it would not. Three weeks later, when he handed out the first reading of the year, the students recognized it at once: it was the book that had appeared on the board more often than any other.",
    OVERALL,
    "It describes an unusual classroom request and its result, then reveals a later choice that uses that result in an unexpected way.",
    "It describes an unusual classroom request and its result, then reveals a later choice made to spare the students the books they disliked.",
    "It describes a teacher’s first lesson, then explains why he chose to assign the book his earlier classes had liked the most.",
    "It describes an unusual classroom request and its result, then shows the students refusing to read the book that he assigned.",
    "The list of disliked books leads, unexpectedly, to the most disliked one becoming the first assignment. He does not avoid their dislikes, the earlier classes’ likes are never mentioned, and the students only recognize the book.",
  ],
];

export const V18_SUPPLY4_ENGLISH = v8Items("supply4", rows, "v18");
export const V18_LITERARY_SUPPLY4 = v8Items("literary-supply4", literary, "v18");
