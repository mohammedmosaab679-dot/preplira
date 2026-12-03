import { v8Items, type V8Row } from "./v8-items";

/**
 * Round 18 of realism v18: rhetorical and literary hard English written to the round 17 review's
 * guidance. No signal word or closing sentence states the answer; the reader must supply an unstated
 * step (that a borrowed verb is built from a borrowed noun, that a careful account combined two
 * birds, that an aunt's understatement is deliberate). Every choice describes a plausible
 * relationship in the passage and differs in purpose, viewpoint or implication; the closest rival
 * reuses a real detail (lost skill, careless observers, effects versus motives). Four figure-based
 * items keep the accepted pattern. Labels are proposals for the difficulty review.
 */
const INFER = "Which choice most logically completes the text?";
const MAIN = "Which choice best states the main idea of the text?";

const rows: V8Row[] = [
  [
    "structure",
    "s",
    "In 1838 the naturalist Edmund Hale published a description of the song of the marsh warbler that ran to four pages. A clergyman by profession, he spent nearly every spring morning in the marshes near his parish. He recorded the song’s pitch against a tuning fork, timed its phrases with a pocket watch, and noted how it changed between dawn and dusk across two full summers. Later observers who used his account to identify warblers in the field often found that the birds they heard matched only half of it. Recordings made a century later showed that the birds Hale had studied belonged to two species that share the same marshes and look nearly identical, and that his four pages combined the songs of both.",
    "Which choice best describes the main purpose of the text?",
    "To show how a meticulous description could still mislead because it rested on an error about what was being described",
    "To argue that Hale’s methods of recording birdsong were too crude to produce a description that observers could rely on",
    "To explain how recordings made a century later allowed scientists to tell apart two species that look nearly identical",
    "To suggest that later observers misused Hale’s description by applying it to the wrong birds when they were in the field",
    "Hale’s careful methods produced an account that misled because it merged two species’ songs. His methods were precise rather than crude, the recordings are the means of discovery rather than the subject, and the observers heard real warblers; the fault lay in the description.",
  ],
  [
    "structure",
    "s",
    "Linguist Ruth Okonkwo has observed that when one language borrows from another, it tends to take words for things well before it takes words for actions. English, for example, adopted the nouns tea and coffee from other languages centuries before it adopted any of their verbs. Japanese might seem to break the pattern, since it took dozens of English verbs, among them to sabotage and to date, within a few decades of sustained contact. In Japanese, though, such words are formed by attaching suru, meaning “to do,” to the borrowed word: sabotāju suru is, literally, “to do sabotage.”",
    "Which choice best describes the function of the discussion of Japanese in the text?",
    "It considers an apparent counterexample and supplies a detail suggesting that it in fact fits the pattern.",
    "It presents a counterexample that the text concedes the observed pattern of borrowing cannot account for.",
    "It offers a second example, alongside English, of a language that borrowed its nouns before its verbs.",
    "It explains why Japanese adopted English verbs sooner than other languages have adopted foreign verbs.",
    "Japanese seems to borrow verbs quickly, but the borrowed word is used as a noun with “to do” added, so what was borrowed is a thing-word. The text does not concede an exception, never shows Japanese’s order of borrowing, and makes no comparison with other languages.",
  ],
  [
    "inference",
    "s",
    "The editors of a new dictionary of a regional language disagreed about the word kova. Older speakers use it to mean a harbor; younger speakers use it for any place where people wait, such as a bus stop or a station platform. One editor wanted to list only the older meaning, so that the dictionary would preserve the language’s traditional vocabulary. Another wanted to list only the newer meaning, so that the dictionary would help learners understand the speech they would actually hear. The final entry lists both meanings and marks the older one as used chiefly by speakers over sixty. Each editor could accept this entry because ___",
    INFER,
    "it kept the traditional meaning on record while also explaining the meaning that learners will mostly hear.",
    "it adopted each editor’s proposal in full by listing both of the meanings that the editors had argued for.",
    "it treated the older meaning as standard while marking the newer one as an informal use to be discouraged.",
    "it showed that older and younger speakers use the word kova with the same meaning in different settings.",
    "Listing both meanings preserves the old one, serving the first editor’s aim, and records the current one, serving the second’s. Neither proposal was adopted in full, since each wanted only one meaning; the newer meaning is not discouraged; and the two meanings differ.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nHistorian Daniel Moreau argues that a national civil service law passed in the 1880s, which required many government clerks to be hired by competitive examination rather than appointed as political favors, was the work of reformers who persuaded lawmakers that examinations would produce more competent officials. They were right, he adds: within two decades, records show, errors in government accounts had fallen sharply.\n\nText 2\nHistorian Clara Wendt agrees that clerks hired by examination proved more competent. She notes, though, that the law passed only weeks after the governing party lost an election, and that the law protected clerks already in office, most of them that party’s appointees, from being dismissed.",
    "Based on the texts, how would Wendt (Text 2) most likely respond to Moreau’s argument in Text 1?",
    "She would accept his account of what the law achieved but question his account of why lawmakers passed it.",
    "She would question his account of what the law achieved but accept his account of why lawmakers passed it.",
    "She would accept his account of why the law passed and add evidence that the governing party wanted reform.",
    "She would argue that the fall in errors came from causes other than hiring clerks by competitive examination.",
    "Wendt grants the gain in competence but points to timing and to the protection of the losing party’s appointees as a motive. She disputes the why, not the what; her evidence suggests self-interest, not a wish for reform; and she credits the examinations.",
  ],
  [
    "inference",
    "s",
    "A drug was tested on 20,000 patients undergoing a common surgery. Among patients given the drug, about 1 in every 1,000 developed a rare but serious complication, compared with about 2 in every 1,000 among patients given a placebo, and the drug’s maker advertised that it “cuts the risk in half.” The trial also found that about 5 percent of patients given the drug had side effects, most often several days of nausea, compared with 1 percent of those given the placebo. These results suggest that for every 1,000 surgical patients given the drug, it would ___",
    INFER,
    "prevent about one serious complication while causing side effects, such as nausea, in about forty additional patients.",
    "prevent serious complications in about half of the patients, while causing side effects in about forty additional patients.",
    "prevent about fifty serious complications while causing side effects, such as nausea, in about forty additional patients.",
    "prevent about one serious complication while causing side effects, such as nausea, in about five additional patients.",
    "The complication falls from 2 to 1 per 1,000, so one is prevented; side effects rise from 1 to 5 percent, or 40 more per 1,000. “Half” describes the relative risk, not half the patients; fifty mixes in the percentage; and five per 1,000 misreads 5 percent.",
  ],
  [
    "cross-text",
    "s",
    "Text 1\nParish burial records from a medieval English town show that the average age at death of its residents was about 30. Historian Alan Price concludes that life in the town was so harsh that few of its people lived much past 40.\n\nText 2\nDemographer Fatima Rahman examined the same records more closely. About a third of the children born in the town, she found, died before the age of five. Residents who survived to the age of twenty, however, most often died in their fifties or sixties, and a good number lived into their seventies, records of their weddings and property showing them active well into later life.",
    "Based on the texts, how would Rahman (Text 2) most likely respond to Price’s conclusion in Text 1?",
    "She would say that the low average age reflects deaths in early childhood rather than short lives for adults.",
    "She would say that most of the town’s adults died in their thirties, as the average age at death suggests.",
    "She would say that the town’s burial records were too incomplete to give an accurate average age at death.",
    "She would say that adults in the medieval town lived about as long, on average, as adults today live.",
    "Many deaths before five pull the average down, while adults who reached twenty usually lived to their fifties or sixties. The average does not describe adult lifespans, she used the same records without faulting them, and nothing compares the town with today.",
  ],
  [
    "evidence-text",
    "s",
    "In 2016 a city planted shade trees along forty of its residential streets. Over the next five summers, average afternoon temperatures on those streets fell by about 2.5°C compared with the summers before planting. City officials credited the trees. A climate scientist cautioned that the city as a whole had several unusually cool summers during the same period, and that the planted streets had been chosen partly because residents had petitioned for them, so they may differ from other streets in other ways. The city has temperature records for all of its residential streets going back to 2010.",
    "Which finding, if true, would most directly support the officials’ claim?",
    "Over the same summers, temperatures on the planted streets fell about 2°C more than on similar streets that received no trees.",
    "Over the five summers after planting, the city’s average afternoon temperature in summer was lower than in the summers before.",
    "In the summers after planting, the planted streets were about 2°C cooler in the afternoon than the streets with no new trees.",
    "Residents of the planted streets reported in surveys that their streets felt noticeably cooler in the summers after planting.",
    "Comparing changes over the same summers accounts for shared weather and fixed differences between streets, giving stronger support than a post-planting level comparison; it does not rule out different trends between streets. A citywide drop fits the weather, a single-time difference may predate the trees, and reports are not temperatures.",
  ],
  [
    "central",
    "a",
    "Students who joined a voluntary after-school tutoring program at a high school raised their grade averages by half a point over a year, compared with a rise of 0.2 points among students who did not join. The program met twice a week. The school cited the difference as evidence of the program’s value. Researchers then noticed that students who joined had already been improving faster than other students during the previous year. When they compared participants with nonparticipants whose grades had been rising at the same rate before the program began, participants gained about 0.1 point more over the year.",
    MAIN,
    "The program may have raised grades slightly, but much less than the raw comparison suggests, since joiners were already improving.",
    "The program raised participants’ grade averages by about 0.3 point, the difference between participants’ and others’ gains.",
    "The program had no effect on grades, since the students who joined had already been improving before the program began that year.",
    "Students who were already improving chose to join the program because they had heard from other students that its tutoring was effective.",
    "Matching on earlier improvement shrinks the gap from 0.3 to 0.1 point, so a small effect may remain while the raw comparison overstates the evidence for a benefit. The raw gap ignores that, the matched gap does not erase the effect, and joiners’ reasons are never given.",
  ],
];

/** Original literary passages: the answer depends on an unstated inference about viewpoint. */
const literary: V8Row[] = [
  [
    "inference",
    "s",
    "My aunt Rosalind always described her garden as “a modest patch, really nothing at all,” and she said it again the first time I visited her, waving a gloved hand toward the window as if to apologize. The garden covered nearly two acres. It had a gardener who came three days a week, a greenhouse heated through the winter, and a long border of roses that had twice been photographed for a magazine, framed copies of which hung in her front hall. When I praised the roses, she shrugged and said that anyone could grow them. Based on the text, the narrator most likely regards the aunt’s description of her garden as ___",
    INFER,
    "a deliberate understatement that the aunt did not expect her listeners to take literally.",
    "a sign that the aunt had not noticed how large and well kept her garden had become.",
    "a sincere expression of the aunt’s dissatisfaction with the garden’s roses and border.",
    "an attempt by the aunt to hide the cost of the gardener and greenhouse from her family.",
    "The aunt hangs the magazine photographs in her hall and employs a gardener, so she knows the garden’s scale; calling it nothing is modesty for show. She is not unaware, her shrug is not dissatisfaction, and nothing suggests she is hiding costs.",
  ],
  [
    "inference",
    "s",
    "When I was nine, my grandfather took me fishing at the reservoir every Saturday morning, and for years I believed that fishing was what he loved most. He caught almost nothing and never seemed to mind. He spent most of each morning untangling my line, baiting my hook, and listening to me explain whatever I had learned at school that week, and he always let me carry the bucket home, empty or not. Only after he died did my mother tell me that before I was born, he had not gone fishing in thirty years. The narrator now most likely believes that her grandfather ___",
    INFER,
    "went fishing chiefly to spend time with her rather than for the sake of the fishing itself.",
    "had lost much of his skill at fishing during the thirty years in which he had not gone fishing.",
    "had kept his love of fishing a secret from the narrator’s mother for most of his adult life.",
    "had been disappointed by how little the narrator enjoyed fishing with him at the reservoir.",
    "He took up fishing only once she was born, spent the mornings on her rather than on catching fish, and did not mind empty buckets, so she now sees the trips as being about her. The thirty years explain neither poor catches nor a secret, and her enjoyment is never in doubt.",
  ],
];

export const V18_SUPPLY5_ENGLISH = v8Items("supply5", rows, "v18");
export const V18_LITERARY_SUPPLY5 = v8Items("literary-supply5", literary, "v18");
