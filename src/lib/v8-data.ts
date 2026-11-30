import type { ExamFigure, ExamQuestion } from "./exam-bank";
import { v8Items, type V8Row } from "./v8-items";

/**
 * Original data questions for realism v8. Every wrong choice also reads the display accurately
 * or plausibly, so a student has to decide which comparison the claim actually needs.
 */
type Row = [string, ...(string | number)[]];
const table = (title: string, columns: string[], ...rows: Row[]): ExamFigure => ({
  kind: "table",
  title,
  columns,
  rows: rows.map(([label, ...values]) => ({ label, values })),
});
const bars = (title: string, ...entries: [string, number][]): ExamFigure => ({
  kind: "bars",
  title,
  bars: entries.map(([label, value]) => ({ label, value })),
});

const COMPLETE = (display: "table" | "graph") =>
  `Which choice most effectively uses data from the ${display} to complete the statement?`;
const SUPPORT = (display: "table" | "graph", target: string) =>
  `Which choice best describes data from the ${display} that support ${target}?`;
const WEAKEN = (display: "table" | "graph", target: string) =>
  `Which choice best describes data from the ${display} that weaken ${target}?`;

type DataItem = {
  level: "s" | "a";
  figure: ExamFigure;
  passage: string;
  prompt: string;
  choices: [string, string, string, string];
  why: string;
};

const items: DataItem[] = [
  {
    level: "a",
    figure: table(
      "Seedling survival after one year (%)",
      ["Site", "Fenced", "Unfenced"],
      ["Ridge", 71, 64],
      ["Slope", 58, 31],
      ["Valley floor", 66, 22],
      ["Streambank", 80, 24],
    ),
    passage:
      "Foresters planting oaks in a river catchment fenced half of the seedlings at each of four sites to keep deer away. Deer rarely climb to the ridge, where there is little water, but they graze heavily at the lower sites. The foresters hypothesized that fencing would do little for seedlings in places that deer seldom visit and much more for seedlings elsewhere, whatever the other conditions at a site might be.",
    prompt: SUPPORT("table", "the foresters' hypothesis"),
    choices: [
      "On the ridge, survival differed by only 7 percentage points between fenced and unfenced seedlings, whereas at each of the other sites it differed by at least 27 points.",
      "On the ridge, 71 percent of fenced seedlings survived, which is a higher rate than that of the fenced seedlings on either the slope or the valley floor.",
      "At the streambank, 80 percent of fenced seedlings survived, which is the highest rate recorded for any group of seedlings at any of the four sites.",
      "On the slope, the valley floor, and the streambank, fewer than a third of unfenced seedlings survived, even though fenced seedlings on the ridge fared better.",
    ],
    why: "The hypothesis concerns the size of the fencing effect, so the fenced–unfenced gap must be compared across sites (7 versus 27, 44 and 56).",
  },
  {
    level: "a",
    figure: table(
      "Mean recall (words out of 40)",
      ["Study method", "After 5 minutes", "After 1 week"],
      ["Rereading", 29, 12],
      ["Highlighting", 27, 13],
      ["Self-testing", 24, 21],
      ["Summarizing", 26, 17],
    ),
    passage:
      "Students often judge a study method by how well they remember material right after using it. Psychologist Ines Halvorsen argues that this is a mistake, because the method that seems best immediately may be the one that serves students worst later on. To illustrate, she had four groups of volunteers learn the same list of words by different methods and tested each group twice.",
    prompt: SUPPORT("table", "Halvorsen's argument"),
    choices: [
      "The group that reread had the highest recall after five minutes but the lowest after one week.",
      "The group that tested themselves had the lowest recall after five minutes of any group studied.",
      "All four groups recalled fewer words after one week than they had recalled after five minutes.",
      "The group that summarized recalled more words after one week than the group that highlighted.",
    ],
    why: "Only the rereading comparison shows the immediately best method becoming the worst.",
  },
  {
    level: "a",
    figure: table(
      "Books borrowed per resident per year",
      ["Branch", "Before", "After"],
      ["Northgate", 4.1, 5.0],
      ["Millbrook", 6.3, 7.1],
      ["Harbor", 3.2, 4.1],
      ["Elm Park*", 5.0, 5.9],
    ),
    passage:
      "When a city library ended fines for overdue books at three of its branches, borrowing at those branches rose. A council member concluded that ending the fines had caused the increase. The city had left fines in place at a fourth branch, Elm Park (marked with an asterisk in the table), because its computer system could not be changed that year. Borrowing at all four branches was recorded for the year before and the year after the change.",
    prompt: WEAKEN("table", "the council member's conclusion"),
    choices: [
      "Borrowing rose by 0.9 book per resident at Elm Park, about as much as it rose at the branches that had ended fines.",
      "Borrowing at Millbrook, which ended fines, rose from 6.3 to 7.1 books per resident, the highest level at any branch.",
      "Borrowing at Elm Park before the change was 5.0 books per resident, higher than it was at Northgate or at Harbor.",
      "Borrowing at Harbor after the change was 4.1 books per resident, the lowest level of any branch in that year.",
    ],
    why: "A comparable rise where fines remained suggests something other than ending fines caused the increase.",
  },
  {
    level: "a",
    figure: table(
      "Beetles captured per trap",
      ["Trap color", "Open meadow", "Forest edge"],
      ["Yellow", 48, 19],
      ["White", 31, 20],
      ["Blue", 22, 37],
      ["Black", 9, 18],
    ),
    passage:
      "Entomologists commonly use yellow traps to estimate how many pollinating beetles live in an area, on the assumption that yellow attracts more beetles than other colors do. Researcher Olamide Cross set traps of four colors both in an open meadow and along the edge of a forest. She concluded that the usual assumption should not be applied without regard to habitat, noting that ___",
    prompt: COMPLETE("table"),
    choices: [
      "yellow traps captured the most beetles in the meadow, but blue traps captured the most along the forest edge.",
      "yellow traps captured more beetles in the meadow than traps of any other color captured in either habitat.",
      "black traps captured fewer beetles than traps of any other color, both in the meadow and along the edge.",
      "white traps captured 31 beetles in the meadow but only 20 beetles along the edge of the nearby forest.",
    ],
    why: "The most attractive color changes with habitat, which is the reason not to generalize.",
  },
  {
    level: "s",
    figure: bars(
      "Average commute by city district (minutes)",
      ["Old Town", 18],
      ["Riverside", 24],
      ["Hillcrest", 37],
      ["Airport", 33],
      ["Lakeview", 26],
    ),
    passage:
      "A planner proposed extending a city's tram line to Hillcrest, claiming that its residents would benefit most because they already spend more time commuting than residents of any other district. A colleague noted that the claim about commuting was accurate but that the proposal should also consider the Airport district, where ___",
    prompt: COMPLETE("graph"),
    choices: [
      "the average commute is 33 minutes, only 4 minutes shorter than in Hillcrest.",
      "the average commute is 37 minutes, which is longer than in any other district.",
      "the average commute is 24 minutes, about 13 minutes shorter than in Hillcrest.",
      "the average commute is 33 minutes, 4 minutes longer than it is in Hillcrest.",
    ],
    why: "Airport's 33 minutes is the next longest after Hillcrest's 37.",
  },
  {
    level: "a",
    figure: table(
      "Coral cover at three reefs (%)",
      ["Year", "Reef A", "Reef B", "Reef C"],
      ["2008", 42, 38, 40],
      ["2012", 21, 37, 19],
      ["2016", 24, 36, 33],
      ["2020", 25, 35, 41],
    ),
    passage:
      "In 2010 a marine heat wave struck a chain of islands. Biologists monitoring three reefs distinguish resistance, the ability of a reef to endure a disturbance with little loss, from recovery, the ability to regain what was lost. Reefs that are often described simply as healthy, they point out, may excel at one and not at the other. Reef C, for example, showed strong recovery but little resistance, since ___",
    prompt: COMPLETE("table"),
    choices: [
      "its coral cover fell from 40 percent to 19 percent between 2008 and 2012 but had reached 41 percent by 2020.",
      "its coral cover stayed within a few percentage points of its 2008 level in each year that the reef was surveyed.",
      "its coral cover in 2020 was 41 percent, which was higher than the cover at either of the other two reefs that year.",
      "its coral cover fell from 42 percent to 21 percent between 2008 and 2012 and had reached only 25 percent by 2020.",
    ],
    why: "Little resistance means a large loss (40→19) and strong recovery means regaining it (41).",
  },
  {
    level: "a",
    figure: table(
      "Share of newspaper space (%)",
      ["Subject", "1890", "1910", "1930"],
      ["Politics", 34, 30, 25],
      ["Commerce", 29, 22, 14],
      ["Sports", 4, 13, 21],
      ["Serial fiction", 12, 15, 11],
      ["Other", 21, 20, 29],
    ),
    passage:
      "It has been said that sports coverage in a certain city's newspapers grew at the expense of fiction, as publishers abandoned the serial novels that had once drawn readers. Media historian Renata Osei examined how much space the papers devoted to each subject in three years. She argues that the growth of sports coverage before 1910, at least, cannot have come at the expense of fiction.",
    prompt: SUPPORT("table", "Osei's argument"),
    choices: [
      "Between 1890 and 1910, the share of space given to sports rose by 9 percentage points while the share given to serial fiction rose by 3 points.",
      "Between 1910 and 1930, the share of space given to sports rose by 8 percentage points while the share given to serial fiction fell by 4 points.",
      "Between 1890 and 1930, the share of space given to commerce fell by 15 percentage points, more than the share of any other subject declined.",
      "In 1890, the share of space given to serial fiction was 12 percent, three times as large as the 4 percent share that was given to sports.",
    ],
    why: "Fiction grew along with sports before 1910. The 1910–1930 comparison concerns a different period.",
  },
  {
    level: "a",
    figure: table(
      "Average yield (tonnes per hectare)",
      ["Wheat variety", "Wet years", "Dry years"],
      ["Corvan", 6.8, 2.1],
      ["Dessel", 5.9, 3.0],
      ["Ilmari", 5.1, 4.4],
      ["Tansy", 4.8, 3.9],
    ),
    passage:
      "Agronomist Yusuf Adan advises farmers in regions where rainfall is unpredictable. The variety with the highest yield in a good year, he warns, is rarely the one that he recommends, since a farmer with no savings must survive a bad year in order to enjoy a good one. For such farmers he recommends the variety whose yield varies least between wet and dry years. Of the varieties in the table, he would therefore recommend ___",
    prompt: COMPLETE("table"),
    choices: [
      "Ilmari, whose yield is only 0.7 tonne per hectare lower in dry years than in wet years.",
      "Corvan, whose yield in wet years is 6.8 tonnes per hectare, the highest in the table.",
      "Tansy, whose yield is 0.9 tonne per hectare lower in dry years than it is in wet years.",
      "Dessel, whose yield is 3.0 tonnes per hectare in dry years, higher than that of Corvan.",
    ],
    why: "Differences are 4.7, 2.9, 0.7 and 0.9; Ilmari's is the least.",
  },
  {
    level: "a",
    figure: table(
      "Participants choosing the larger reward (%)",
      ["Delay", "Ages 6–8", "Ages 9–11", "Adults"],
      ["1 day", 62, 78, 91],
      ["1 week", 35, 64, 88],
      ["1 month", 14, 41, 83],
    ),
    passage:
      "Participants of different ages were offered either a small reward at once or a larger one after a delay. Developmental psychologist Hana Sørensen claims that the groups differ not simply in how often they choose to wait but in how strongly the length of the wait affects their choice. That younger children are less likely to wait in general, she observes, would be shown by any single row of the table. Her own claim depends on comparing rows.",
    prompt: SUPPORT("table", "Sørensen's own claim"),
    choices: [
      "As the delay lengthened from one day to one month, the share of those waiting fell by 48 percentage points among the youngest group but by only 8 points among adults.",
      "When the delay was one month, 14 percent of the youngest group chose the larger reward, as compared with 41 percent of the older children and 83 percent of adults.",
      "At every delay, adults were more likely than the children in either group to choose the larger reward, and the older children were more likely to do so than the younger.",
      "As the delay lengthened from one day to one month, the share of participants who chose the larger reward became smaller in all three of the age groups that were studied.",
    ],
    why: "Sensitivity to delay requires comparing the size of the decline across groups.",
  },
  {
    level: "a",
    figure: table(
      "Pottery fragments by layer",
      ["Layer (deepest first)", "Local clay", "Imported clay"],
      ["1", 210, 12],
      ["2", 184, 15],
      ["3", 60, 14],
      ["4", 33, 13],
    ),
    passage:
      "At a hilltop settlement, imported pottery makes up 5 percent of the fragments in the deepest layer and 28 percent of those in the highest. An early report inferred that trade with distant regions had expanded over time. Archaeologist Camille Nduka argues that this inference is unwarranted. A rising percentage, she cautions, need not reflect an increase in the thing that is being measured.",
    prompt: SUPPORT("table", "Nduka's argument"),
    choices: [
      "The number of imported fragments was nearly the same in every layer, while the number of local fragments fell from 210 to 33.",
      "The number of imported fragments was smaller than the number of local fragments in each of the four layers that were excavated.",
      "The number of imported fragments was greatest in layer 2, in which 184 fragments of pottery made from local clay were also found.",
      "The number of local fragments fell sharply between layers 2 and 3, which suggests that the settlement's population was declining.",
    ],
    why: "Imports stayed at 12–15, so the percentage rose only because local pottery declined.",
  },
  {
    level: "s",
    figure: bars(
      "Nests with surviving chicks (%)",
      ["No cover", 22],
      ["Grass cover", 41],
      ["Shrub cover", 58],
      ["Artificial cover", 57],
    ),
    passage:
      "Ornithologists wondered whether ground-nesting birds choose sites under shrubs because shrubs provide food or because they hide nests from predators. They built artificial covers that concealed nests as well as shrubs do but supplied no food. They concluded that concealment is enough to explain the advantage of nesting under shrubs, since ___",
    prompt: COMPLETE("graph"),
    choices: [
      "nests under artificial cover succeeded almost as often as nests under shrubs did.",
      "nests under shrub cover succeeded more than twice as often as nests with no cover.",
      "nests under grass cover succeeded less often than nests under artificial cover did.",
      "nests with no cover succeeded less often than nests that had any of the other covers.",
    ],
    why: "Equal success without food (57 versus 58) isolates concealment.",
  },
  {
    level: "a",
    figure: table(
      "Survey of 400 visitors",
      ["Gallery", "Visitors entering", "Median stay (min)"],
      ["Portraits", 372, 3],
      ["Textiles", 118, 14],
      ["Armor", 296, 6],
      ["Prints", 95, 11],
    ),
    passage:
      "A museum planning to expand one gallery ranked its galleries by the number of visitors who entered each. Curator Solomon Bright objects that the ranking rewards location, since some galleries lie on the only route to the café, and he proposes ranking galleries by how long visitors choose to remain. He points out that the two measures lead to opposite conclusions about the portrait gallery, which ___",
    prompt: COMPLETE("table"),
    choices: [
      "was entered by more visitors than any other gallery but held them for the shortest time.",
      "was entered by 372 of the 400 visitors, many more than entered either textiles or prints.",
      "held its visitors for a median of 3 minutes, half as long as the armor gallery held them.",
      "was entered by fewer visitors than the textile gallery but held them for a longer time.",
    ],
    why: "Opposite conclusions: first by entries (372) and last by stay (3).",
  },
  {
    level: "a",
    figure: table(
      "Average reaction time (milliseconds)",
      ["Condition", "Experts", "Novices"],
      ["Real positions", 410, 690],
      ["Random positions", 680, 700],
    ),
    passage:
      "Chess experts can spot a threatened piece far faster than novices can. One explanation is that experts simply have quicker perception or better general memory. Another is that experience has taught them patterns that recur in actual games. Cognitive scientist Marta Keller showed both groups positions taken from real games as well as positions in which the same pieces had been placed at random, and she concluded that the second explanation is the better one.",
    prompt: SUPPORT("table", "Keller's conclusion"),
    choices: [
      "Experts were 280 milliseconds faster than novices with real positions but only 20 milliseconds faster with random ones.",
      "Experts took an average of 410 milliseconds with real positions, the fastest average time recorded for either group.",
      "Novices took about the same amount of time with real positions as with random ones, differing by only 10 milliseconds.",
      "Both experts and novices took longer, on average, with random positions than with positions that came from real games.",
    ],
    why: "A general speed or memory advantage would persist with random boards; instead it nearly disappears.",
  },
  {
    level: "a",
    figure: table(
      "Energy use and floor area",
      ["Building", "Energy (MWh/year)", "Floor area (m²)"],
      ["Library", 640, 8000],
      ["Gymnasium", 450, 3000],
      ["Science hall", 1500, 10000],
      ["Residence", 560, 7000],
    ),
    passage:
      "A university decided to renovate the building that uses energy least efficiently and selected the science hall, which uses more energy in a year than any other building on campus. An engineer argued that the decision confused total use with efficiency. Measured by energy used per square meter of floor, she noted, the science hall and the gymnasium are equally inefficient, each using ___",
    prompt: COMPLETE("table"),
    choices: [
      "0.15 MWh per square meter, nearly twice as much as the library or the residence uses.",
      "0.08 MWh per square meter, about half as much as the library or the residence uses.",
      "0.15 MWh per square meter, although the gymnasium uses more energy in total each year.",
      "more than 1,000 MWh per year, which is nearly twice as much as the library uses per year.",
    ],
    why: "450/3000 = 1500/10000 = 0.15; library and residence are each 0.08.",
  },
  {
    level: "a",
    figure: table(
      "Words newly recorded in a dictionary, by origin",
      ["Decade", "French", "Japanese", "Spanish"],
      ["1950s", 88, 24, 47],
      ["1970s", 61, 45, 58],
      ["1990s", 40, 71, 63],
      ["2010s", 37, 69, 85],
    ),
    passage:
      "Lexicographers tracking loanwords in English report that French, long the chief modern source, has given way to other languages. A popular article summarized their findings by saying that Japanese had replaced French as the leading source of new loanwords and has held that position ever since. A lexicographer responded that the article was right about the 1990s but that its summary had since become out of date.",
    prompt: SUPPORT("table", "the lexicographer's response"),
    choices: [
      "Japanese was the source of more new words than French or Spanish in the 1990s, but Spanish was the source of more in the 2010s.",
      "Japanese was the source of 71 new words in the 1990s, whereas French had been the source of 88 new words during the 1950s.",
      "French was the source of fewer new words in each decade, while Spanish was the source of more new words in each decade.",
      "Spanish was the source of more new words than Japanese in the 1950s and 1970s, as well as in the decade of the 2010s.",
    ],
    why: "The response confirms Japanese leadership in the 1990s and denies that it has continued.",
  },
  {
    level: "a",
    figure: table(
      "Survival of two bacterial strains (%)",
      ["Temperature (°C)", "Strain K", "Strain R"],
      ["20", 96, 95],
      ["30", 93, 94],
      ["40", 90, 61],
      ["50", 34, 12],
    ),
    passage:
      "Strain K of a bacterium makes a protein that strain R lacks, and microbiologists suspected that the protein protects cells from heat. A student examining the results argued that the protein must protect cells at every temperature, since strain K survives better at 50°C. The student's supervisor replied that the protein appears to matter only once heat becomes stressful and that even then it offers limited protection.",
    prompt: SUPPORT("table", "both parts of the supervisor's reply"),
    choices: [
      "The strains survived about equally well at 20°C and 30°C, and although strain K fared better at 40°C and 50°C, only 34 percent of it survived at 50°C.",
      "The strains survived about equally well at 20°C and 30°C, but strain R's survival fell to 61 percent at 40°C while strain K's remained at 90 percent.",
      "Strain K survived better than strain R at both 40°C and 50°C, and its survival at 40°C was nearly as high as its survival had been at 20°C.",
      "Strain R's survival fell at each increase in temperature, whereas strain K's survival stayed above 90 percent until the temperature reached 50°C.",
    ],
    why: "Both parts are needed: no difference at mild temperatures, and only 34% survival with the protein at 50°C.",
  },
  {
    level: "a",
    figure: table(
      "Plays staged by a theater company",
      ["Decade", "New plays", "Revivals", "Average run (nights)"],
      ["1920s", 41, 12, 9],
      ["1930s", 27, 25, 15],
      ["1940s", 16, 22, 26],
      ["1950s", 15, 8, 48],
    ),
    passage:
      "A history of a theater company attributes its declining output of new plays to a loss of nerve: beginning in the 1930s, it says, the company took refuge in revivals of familiar works. Theater scholar Nkechi Barlow does not deny that the account suits the 1930s. But by the 1950s, she argues, something else must explain the company's small number of new plays, namely that any production that succeeded was kept on the stage for so long that few others were needed.",
    prompt: SUPPORT("table", "Barlow's argument about the 1950s"),
    choices: [
      "In the 1950s, the company staged fewer revivals than in any other decade shown, while its average run of 48 nights was longer than in any other decade.",
      "In the 1950s, the company staged 15 new plays, fewer than in any other decade shown and little more than a third of the number staged in the 1920s.",
      "Between the 1920s and the 1930s, the number of new plays fell from 41 to 27, while the number of revivals staged by the company rose from 12 to 25.",
      "Between the 1930s and the 1940s, the average run of the company's plays rose from 15 to 26 nights, while the number of revivals fell from 25 to 22.",
    ],
    why: "Few revivals in the 1950s rules out refuge in familiar works, and the 48-night runs support the alternative.",
  },
  {
    level: "a",
    figure: table(
      "Water in a reservoir",
      ["Year", "Rainfall (mm)", "Level on Oct. 1 (% full)"],
      ["2015", 610, 78],
      ["2016", 590, 74],
      ["2017", 640, 63],
      ["2018", 655, 55],
    ),
    passage:
      "When a reservoir fell to barely half of its capacity, officials blamed a run of unusually dry years. Hydrologist Tarek Boutros disputed the explanation. Over the period in question, he said, the decline in the reservoir cannot be explained by a decline in rain, and the more likely cause was the growing amount of water withdrawn by farms upstream.",
    prompt: WEAKEN("table", "the officials' explanation"),
    choices: [
      "Between 2016 and 2018, annual rainfall rose from 590 to 655 millimeters while the reservoir's level fell from 74 to 55 percent.",
      "Between 2015 and 2016, annual rainfall fell from 610 to 590 millimeters while the reservoir's level fell from 78 to 74 percent.",
      "Between 2015 and 2018, the reservoir's level fell from 78 percent to 55 percent of its capacity, declining in each of the years.",
      "Annual rainfall was lower in 2016 than in any other year shown, although the level of the reservoir was lowest in 2018 instead.",
    ],
    why: "Rising rainfall with falling water contradicts dryness as the cause; the 2015–16 figures would fit the officials' account.",
  },
  {
    level: "a",
    figure: table(
      "Recognition of birdsong by apprentices (%)",
      ["Training", "Familiar birds", "Unfamiliar birds"],
      ["None", 22, 20],
      ["Recordings only", 85, 34],
      ["Field walks only", 68, 52],
      ["Both", 88, 71],
    ),
    passage:
      "Ornithologist Delphine Marsh trains apprentices to identify birds by ear. Recordings, she finds, are the quickest way to teach a fixed list of songs, yet she refuses to rely on them alone. Her reason is that an apprentice should be able to recognize the songs of individual birds that were not part of the training, which vary from one valley to the next, and that this ability depends on practice in the field. The figures in the table, which she collected over ten seasons, support her refusal: ___",
    prompt: COMPLETE("table"),
    choices: [
      "apprentices trained with recordings only identified 85 percent of familiar birds but only 34 percent of unfamiliar ones, well below those trained only in the field.",
      "apprentices trained with recordings only identified 85 percent of familiar birds, a larger share than was identified by apprentices who were trained only in the field.",
      "apprentices trained by both methods identified 88 percent of familiar birds, slightly more than was identified by apprentices who were trained with recordings only.",
      "apprentices who received no training identified 20 percent of unfamiliar birds and 22 percent of familiar ones, fewer than apprentices who had any kind of training.",
    ],
    why: "The reason concerns unfamiliar birds, where recordings alone (34) fall short of field walks (52).",
  },
  {
    level: "s",
    figure: bars(
      "Average time to complete a maze (seconds)",
      ["Day 1", 94],
      ["Day 2", 61],
      ["Day 3", 48],
      ["Day 4", 46],
      ["Day 5", 45],
    ),
    passage:
      "Researchers recorded how long it took mice to complete a maze on five consecutive days. They described the mice's improvement as rapid at first and then nearly complete, observing that ___",
    prompt: COMPLETE("graph"),
    choices: [
      "average time fell by 46 seconds between day 1 and day 3 but by only 3 seconds between day 3 and day 5.",
      "average time fell by 33 seconds between day 1 and day 2 but rose by 13 seconds between day 2 and day 3.",
      "average time was 45 seconds on day 5, which was less than half of what it had been on the first day.",
      "average time fell by about the same amount on each day from the first day of the study until the last.",
    ],
    why: "94−48 = 46 and 48−45 = 3 show early improvement followed by a plateau.",
  },
  {
    level: "a",
    figure: table(
      "Letters in a merchant's archive",
      ["Language", "Letters received", "Letters sent"],
      ["Genoese", 312, 298],
      ["Arabic", 187, 11],
      ["Greek", 96, 88],
      ["Catalan", 54, 61],
    ),
    passage:
      "The archive of a fourteenth-century merchant in Genoa preserves letters in four languages, along with copies of those he sent. An early cataloger concluded that the merchant could write in all four. Historian Samira Feld considers the conclusion sound for three of the languages but believes that the merchant probably employed a translator to read letters in the remaining one and replied to their authors in some other language.",
    prompt: SUPPORT("table", "Feld's view"),
    choices: [
      "The merchant received 187 letters in Arabic but sent only 11, whereas the numbers received and sent in each of the other languages were similar.",
      "The merchant received 312 letters in Genoese, the largest number in any language, and sent 298, also the largest number in any language.",
      "The merchant sent 61 letters in Catalan but received only 54, making it the only language in which he sent more letters than he received.",
      "The merchant received more letters in Arabic than in either Greek or Catalan, although he sent more letters in each of those two languages.",
    ],
    why: "Feld's view needs one language out of balance (Arabic) and the other three balanced.",
  },
  {
    level: "a",
    figure: table(
      "Wing length of moths (mm)",
      ["Population", "Raised in the wild", "Raised in the laboratory"],
      ["Lowland", 31, 32],
      ["Foothill", 28, 32],
      ["Mountain", 24, 25],
    ),
    passage:
      "Moths of a single species have shorter wings at higher elevations. Entomologist Paavo Rinne raised moths from three populations in identical laboratory conditions in order to learn whether the differences are inherited or result from the conditions in which the moths develop. He found that the answer is not the same for every population: the short wings of mountain moths appear to be inherited, whereas those of foothill moths appear to result from conditions. The data support his account of both populations, since ___",
    prompt: COMPLETE("table"),
    choices: [
      "in the laboratory, the wings of foothill moths were as long as those of lowland moths, while the wings of mountain moths remained much shorter.",
      "in the wild, the wings of foothill moths were shorter than those of lowland moths, and the wings of mountain moths were shorter than those of both.",
      "in the laboratory, the wings of mountain moths were 1 millimeter longer than in the wild, and those of lowland moths were also 1 millimeter longer.",
      "in the laboratory, moths from each of the populations had wings that were longer than the wings of moths from the same population in the wild.",
    ],
    why: "Shared conditions erase the foothill difference (32 = 32) but not the mountain one (25).",
  },
  {
    level: "a",
    figure: table(
      "Response to a letter asking for donations",
      ["Version", "People giving (%)", "Average gift ($)", "Raised per 100 letters ($)"],
      ["Plain", 4, 50, 200],
      ["With photograph", 7, 30, 210],
      ["With matching offer", 6, 55, 330],
      ["With deadline", 9, 20, 180],
    ),
    passage:
      "A charity tested four versions of a letter and was pleased to find that mentioning a deadline more than doubled the share of people who gave. Before adopting the deadline, however, its treasurer examined the results more closely and advised against doing so. The share of people giving, she pointed out, is not what pays for the charity's work, and the success of the letter that mentioned a deadline was misleading because ___",
    prompt: COMPLETE("table"),
    choices: [
      "the gifts it attracted were so small that it raised less money per 100 letters than even the plain version.",
      "the gifts it attracted were smaller than those attracted by the version that contained a photograph instead.",
      "it persuaded 9 percent of people to give, a larger share than was persuaded by any other version tested.",
      "the version with a matching offer attracted the largest average gift of any of the versions that were tested.",
    ],
    why: "Despite the 9% rate, small gifts left it with $180 per 100 letters, below plain's $200.",
  },
  {
    level: "a",
    figure: table(
      "Bat activity near turbines (passes per night)",
      ["Wind speed (m/s)", "Passes", "Turbine output (% of maximum)"],
      ["Under 3", 58, 0],
      ["3 to 5", 41, 9],
      ["5 to 7", 12, 35],
      ["Over 7", 4, 82],
    ),
    passage:
      "Wind turbines kill bats that fly among the moving blades. Because stopping turbines altogether would be costly, biologist Ewa Lindqvist proposes stopping them only when wind speeds are below 5 meters per second. Turbine operators worry that any restriction would greatly reduce the amount of power they can produce. Lindqvist maintains that her proposal would protect most bats while sacrificing little power.",
    prompt: SUPPORT("table", "Lindqvist's claim"),
    choices: [
      "Most bat passes occurred at speeds below 5 meters per second, at which turbines produced no more than 9 percent of their maximum output.",
      "Most bat passes occurred at speeds below 5 meters per second, whereas only 4 passes per night were recorded at speeds over 7 meters per second.",
      "Turbines produced 82 percent of their maximum output at speeds over 7 meters per second and 35 percent at speeds from 5 to 7 meters per second.",
      "Bat passes fell from 58 to 41 per night as wind speeds rose, while output of the turbines rose from zero to 9 percent of its maximum.",
    ],
    why: "The claim has two parts, bats protected and little power lost; only this choice addresses both.",
  },
  {
    level: "a",
    figure: table(
      "Uses of a verb form in a city's speech (%)",
      ["Birth decade", "Recorded in 1975", "Recorded in 2015"],
      ["1910s", 8, "—"],
      ["1930s", 15, 16],
      ["1950s", 31, 33],
      ["1970s", "—", 52],
      ["1990s", "—", 74],
    ),
    passage:
      "When younger speakers use a verb form more often than older ones do, two explanations are possible. The form may be spreading, as each generation adopts it more fully than the last; or it may be a habit of youth that speakers abandon as they age. Linguist Dario Fontana had recordings of the same city made forty years apart. He concluded that the form was spreading and was not simply being abandoned with age.",
    prompt: SUPPORT("table", "Fontana's conclusion that the form was not being abandoned with age"),
    choices: [
      "Speakers born in the 1950s used the form about as often in 2015 as speakers born in that decade had in 1975.",
      "Speakers born in the 1950s used the form about twice as often as speakers born in the 1930s did in 1975.",
      "Speakers born in the 1990s used the form more often in 2015 than did speakers born in any earlier decade.",
      "Speakers born in the 1930s used the form less often in 2015 than did speakers born in the 1950s and 1970s.",
    ],
    why: "If speakers abandoned the form with age, the same birth group's use would fall between 1975 and 2015; it held at 31–33%.",
  },
  {
    level: "a",
    figure: table(
      "Two methods of estimating a seal population",
      ["Beach", "Counted from shore", "Counted from aircraft"],
      ["North Spit", 120, 126],
      ["Gull Point", 88, 91],
      ["Cannery Cove", 45, 97],
      ["Outer Bar", 210, 214],
    ),
    passage:
      "Biologists counted seals on four beaches both from the shore and, on the same mornings, from an aircraft. Finding that the aircraft's totals were higher, one biologist proposed multiplying every future shore count by the same amount to correct it. A colleague objected that the difference arose almost entirely at one beach, where boulders conceal seals from observers on the shore, and that applying a single correction to all of the beaches would introduce errors where there had been few.",
    prompt: SUPPORT("table", "the colleague's objection"),
    choices: [
      "The two counts differed by 52 seals at Cannery Cove but by no more than 6 at any of the other beaches.",
      "The count from the aircraft was higher than the count from shore at each of the four beaches surveyed.",
      "The count from shore at Cannery Cove was 45, which was lower than the count at any of the other beaches.",
      "The two counts differed by 6 seals at North Spit, twice as many as the number by which they differed at Gull Point.",
    ],
    why: "The objection rests on the discrepancy being confined to one beach.",
  },
];

const rows: V8Row[] = items.map(({ level, passage, prompt, choices, why }) => [
  "evidence-data",
  level,
  passage,
  prompt,
  ...choices,
  why,
]);
export const V8_DATA: ExamQuestion[] = v8Items("data", rows).map((q, index) => ({
  ...q,
  figure: items[index]!.figure,
}));
