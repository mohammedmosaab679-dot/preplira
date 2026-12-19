import type { ApBank, ApFrq, ApFrqPart } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/*
 * AP U.S. History free response: short answer (3 points), document-based question (7 points) and
 * long essay (6 points). All primary-source excerpts are public-domain US federal documents or texts
 * published before 1931 (or presidential addresses and congressional records); secondary-source
 * excerpts are invented for practice.
 */

const SAQ = "Short answer";
const DBQ_PART = "Document-based question";
const LEQ_PART = "Long essay";

const part = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({
  label,
  prompt,
  guide,
  sample,
});

type Doc = [source: string, text: string];

const docsPassage = (id: string, title: string, intro: string, docs: Doc[]): TrackPassage => ({
  id,
  title,
  intro,
  paragraphs: docs.flatMap(([source, text], i) => [`Document ${i + 1}. ${source}`, text]),
});

function saq(
  id: string,
  skill: string,
  title: string,
  stimulus: TrackPassage | undefined,
  intro: string | undefined,
  a: [string, string[], string],
  b: [string, string[], string],
  c: [string, string[], string],
): ApFrq {
  return {
    id,
    skill,
    title,
    part: SAQ,
    ...(stimulus ? { stimulus } : {}),
    ...(intro ? { intro } : {}),
    parts: [part("a", ...a), part("b", ...b), part("c", ...c)],
  };
}

const src = (id: string, title: string, intro: string, paragraphs: string[]): TrackPassage => ({
  id,
  title,
  intro,
  paragraphs,
});

type Essay = {
  thesis: string;
  context: string;
  evidence: string;
  analysis: string;
};

function dbq(
  id: string,
  skill: string,
  title: string,
  prompt: string,
  stimulus: TrackPassage,
  hints: { thesis: string; context: string; beyond: string; sourcing: string; complex: string },
  sample: Essay,
): ApFrq {
  return {
    id,
    skill,
    title,
    part: DBQ_PART,
    stimulus,
    intro: `Write a developed essay. ${prompt}`,
    parts: [
      part(
        "Thesis",
        "State a defensible thesis that answers the question and sets out a line of reasoning.",
        [
          `1 point: responds to the prompt with a historically defensible thesis that establishes a line of reasoning and does not merely restate the prompt. ${hints.thesis}`,
        ],
        sample.thesis,
      ),
      part(
        "Contextualization",
        "Describe the broader historical situation that frames the question.",
        [
          `1 point: describes a broader historical context relevant to the prompt, in more than a phrase or reference. ${hints.context}`,
        ],
        sample.context,
      ),
      part(
        "Evidence",
        "Use the documents, and evidence beyond them, to support your argument.",
        [
          "1 point: accurately describes (rather than merely quotes) the content of at least three documents to address the topic of the prompt.",
          "1 point: supports an argument in response to the prompt using the content of at least six documents.",
          `1 point: uses at least one additional piece of specific historical evidence, beyond the documents, relevant to the argument. ${hints.beyond}`,
        ],
        sample.evidence,
      ),
      part(
        "Analysis and reasoning",
        "Explain how the sources’ point of view, purpose, situation or audience bear on your argument, and show complexity.",
        [
          `1 point: for at least three documents, explains how or why the point of view, purpose, historical situation, or audience is relevant to an argument. ${hints.sourcing}`,
          `1 point: demonstrates a complex understanding of the historical development by corroborating, qualifying, or modifying the argument using evidence that supports different perspectives. ${hints.complex}`,
        ],
        sample.analysis,
      ),
    ],
  };
}

type LeqHints = {
  thesis: string;
  context: string;
  evidence: [string, string];
  reasoning: string;
  complex: string;
};

function leq(
  id: string,
  skill: string,
  title: string,
  prompt: string,
  h: LeqHints,
  sample: Essay,
): ApFrq {
  return {
    id,
    skill,
    title,
    part: LEQ_PART,
    intro: `Write a developed essay. ${prompt}`,
    parts: [
      part(
        "Thesis",
        "State a defensible thesis that answers the question and sets out a line of reasoning.",
        [
          `1 point: responds to the prompt with a historically defensible thesis that establishes a line of reasoning. ${h.thesis}`,
        ],
        sample.thesis,
      ),
      part(
        "Contextualization",
        "Describe the broader historical situation that frames the question.",
        [`1 point: describes a broader historical context relevant to the prompt. ${h.context}`],
        sample.context,
      ),
      part(
        "Evidence",
        "Support your argument with specific historical evidence.",
        [
          `1 point: provides specific examples of evidence relevant to the topic of the prompt. ${h.evidence[0]}`,
          `1 point: uses specific historical evidence to support an argument in response to the prompt. ${h.evidence[1]}`,
        ],
        sample.evidence,
      ),
      part(
        "Analysis and reasoning",
        "Use historical reasoning to frame the argument and show complexity.",
        [
          `1 point: uses historical reasoning (${skill.toLowerCase()}) to frame or structure an argument that addresses the prompt. ${h.reasoning}`,
          `1 point: demonstrates a complex understanding by corroborating, qualifying, or modifying the argument. ${h.complex}`,
        ],
        sample.analysis,
      ),
    ],
  };
}

/* ------------------------------------------------------------------ Short answer */

const SHORT_ANSWER: ApFrq[] = [
  saq(
    "ushf-saq-columbian-exchange",
    "Interpretation of a secondary source",
    "SAQ: The Columbian Exchange",
    src(
      "ushf-saq-columbian-exchange-s",
      "Secondary source",
      "Marguerite Hale, The Atlantic Crossing: Plants, Animals, and Peoples after 1492 (a historian’s book, 2009).",
      [
        "The movement of crops, animals, and diseases across the Atlantic after 1492 did not simply add new goods to old economies. Maize and potatoes fed growing populations in Europe and Africa, while smallpox and measles killed so many Native Americans that whole societies were unable to resist European settlement. The exchange tied together four continents, and its human costs fell most heavily on those who had never been party to the bargain.",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE claim about the Columbian Exchange made in the excerpt.",
      [
        "1 point: identifies a claim made in the excerpt, such as that crops from the Americas increased food supplies in the Eastern Hemisphere, that Old World diseases devastated Native populations, or that the exchange linked four continents and imposed unequal human costs.",
      ],
      "The author claims that Old World diseases such as smallpox killed so many Native Americans that their societies could not resist European settlement.",
    ],
    [
      "Describe ONE historical development between 1491 and 1607 that supports the author’s argument.",
      [
        "1 point: describes a specific development, such as epidemics that weakened the Aztec Empire during the Spanish conquest of Mexico, the spread of horses and livestock to the Americas, or the adoption of maize and potatoes in Europe and Africa.",
      ],
      "Smallpox swept through Tenochtitlan in 1520 and killed many Aztecs, which helped Cortés and his Native allies defeat the empire the next year.",
    ],
    [
      "Explain ONE way the Columbian Exchange affected the development of labor systems in the Atlantic world between 1492 and 1650.",
      [
        "1 point: explains a connection, such as that population collapse among Native Americans, together with demand for sugar and other crops, increased reliance on enslaved Africans in the Caribbean and Brazil, or that the encomienda system was replaced by other forms of forced labor.",
      ],
      "Because disease reduced the Native workforce on Spanish and Portuguese plantations, colonists imported enslaved Africans to grow sugar, expanding the transatlantic slave trade.",
    ],
  ),
  saq(
    "ushf-saq-winthrop",
    "Interpretation of a primary source",
    "SAQ: New England colonies",
    src(
      "ushf-saq-winthrop-s",
      "Primary source",
      "John Winthrop, “A Model of Christian Charity,” 1630.",
      [
        "“We must consider that we shall be as a city upon a hill. The eyes of all people are upon us. So that if we shall deal falsely with our God in this work we have undertaken, and so cause Him to withdraw His present help from us, we shall be made a story and a byword through the world.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE belief about the purpose of the Massachusetts Bay colony expressed in the excerpt.",
      [
        "1 point: identifies a belief, such as that the colony was a religious undertaking, that it would serve as a model for others, or that its success depended on obedience to God.",
      ],
      "Winthrop believed the colony was a covenant with God and a model community whose success or failure would be watched by the world.",
    ],
    [
      "Describe ONE way Puritan beliefs shaped the political or social organization of New England colonies in the 1600s.",
      [
        "1 point: describes an example, such as church membership requirements for voting in Massachusetts, town meetings and congregational governance, laws enforcing religious conformity, or an emphasis on literacy and Bible reading.",
      ],
      "Puritans built tightly knit towns governed by town meetings and a church-centered community, and in Massachusetts only church members could vote.",
    ],
    [
      "Explain ONE way in which Puritan colonies differed from the Chesapeake colonies in the 1600s.",
      [
        "1 point: explains a difference with a reason, such as that New England settled in family groups with religious motives and diversified small farms, while Chesapeake colonies centered on tobacco, indentured servants, and profit-seeking, with a more dispersed settlement pattern.",
      ],
      "New England colonists came as families seeking religious reform and lived in compact towns, whereas the Chesapeake relied on tobacco and indentured labor and spread out along rivers.",
    ],
  ),
  saq(
    "ushf-saq-awakening-enlightenment",
    "Comparison",
    "SAQ: Religion and ideas in colonial America",
    undefined,
    "Answer (a), (b), and (c).",
    [
      "Identify ONE way the First Great Awakening influenced colonial society in the mid-1700s.",
      [
        "1 point: identifies an influence, such as the growth of evangelical denominations, challenges to established clergy and authority, or increased unity across colonies through traveling preachers.",
      ],
      "The Great Awakening spread evangelical denominations and encouraged ordinary colonists to question the authority of established ministers.",
    ],
    [
      "Identify ONE way Enlightenment ideas influenced colonial political thought in the mid-1700s.",
      [
        "1 point: identifies an influence, such as natural rights and government by consent drawn from Locke, or ideas of reason, balanced government, and the rights of citizens in colonial pamphlets and assemblies.",
      ],
      "Enlightenment thinkers like John Locke taught colonists that people have natural rights and that government rests on the consent of the governed.",
    ],
    [
      "Explain ONE way in which the Great Awakening and the Enlightenment together contributed to colonial resistance to British authority.",
      [
        "1 point: explains a shared contribution, such as both questioning traditional hierarchy and inherited authority, encouraging public debate and reliance on individual judgment, and creating a common colonial outlook that made resistance to Parliament and the Crown seem justified.",
      ],
      "Both movements challenged inherited authority, so colonists who learned to doubt established ministers also found it easier to doubt distant royal and parliamentary power.",
    ],
  ),
  saq(
    "ushf-saq-declaration-grievances",
    "Interpretation of a primary source",
    "SAQ: Independence",
    src(
      "ushf-saq-declaration-s",
      "Primary source",
      "Declaration of Independence, 1776.",
      [
        "“He has erected a multitude of New Offices, and sent hither swarms of Officers to harass our People, and eat out their substance. He has kept among us, in times of peace, Standing Armies without the Consent of our legislatures.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE grievance against the king stated in the excerpt.",
      [
        "1 point: identifies a grievance, such as the creation of new offices and officers who burdened colonists, or the maintenance of standing armies in peacetime without colonial legislative consent.",
      ],
      "The authors complain that the king kept standing armies among the colonists in peacetime without the consent of their legislatures.",
    ],
    [
      "Describe ONE British policy between 1763 and 1775 that colonists criticized in ways similar to the excerpt.",
      [
        "1 point: describes a policy, such as the stationing of troops after the French and Indian War, the Quartering Act, the creation of customs boards and admiralty courts, or the enforcement of the Navigation Acts.",
      ],
      "After 1763 Britain kept a large army in North America and passed the Quartering Act, requiring colonies to house and supply troops.",
    ],
    [
      "Explain ONE way the American Revolution changed political life in the United States by 1800.",
      [
        "1 point: explains a change, such as the creation of republican state constitutions, the end of established colonial hierarchy in some states, written constitutions with limited government, or the spread of ideas of equality and popular sovereignty.",
      ],
      "Revolutionaries wrote state constitutions based on popular sovereignty, which replaced royal governors with elected officials and made republican government the national model.",
    ],
  ),
  saq(
    "ushf-saq-market-revolution",
    "Interpretation of a secondary source",
    "SAQ: The market revolution",
    src(
      "ushf-saq-market-s",
      "Secondary source",
      "Daniel Whitcomb, Roads, Rivers, and Rails: Commerce in the Young Republic (a historian’s book, 1998).",
      [
        "Between 1815 and 1850, improvements in transportation and manufacturing drew the farm household into a national market. Families that had once made most of what they used began to sell wheat, cloth, and cheese for cash and to buy goods made elsewhere. Prosperity grew, but so did dependence on distant prices, and the gains were unevenly shared among regions and classes.",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE change in American economic life described in the excerpt.",
      [
        "1 point: identifies a change, such as farm households moving from household production toward selling crops for cash and buying manufactured goods, or growing dependence on distant markets and prices.",
      ],
      "The excerpt says farm families shifted from making their own goods to selling crops for cash and buying manufactured goods in a national market.",
    ],
    [
      "Describe ONE development between 1815 and 1850 that contributed to the change you identified.",
      [
        "1 point: describes a development, such as the Erie Canal and other canals, steamboats, early railroads, turnpikes, or the growth of textile mills and the factory system.",
      ],
      "The Erie Canal, completed in 1825, lowered the cost of shipping western crops to eastern cities and drew farmers into the national market.",
    ],
    [
      "Explain ONE way the market revolution created unequal results for different groups of Americans.",
      [
        "1 point: explains an unequal result, such as factory workers facing low wages and long hours while owners profited, the expansion of cotton production deepening slavery in the South, or women mill workers earning less than men.",
      ],
      "Cotton demand from northern and British mills expanded slavery in the South, so the market revolution brought wealth to some while enslaved people suffered more.",
    ],
  ),
  saq(
    "ushf-saq-seneca-falls",
    "Interpretation of a primary source",
    "SAQ: Antebellum reform",
    src(
      "ushf-saq-seneca-s",
      "Primary source",
      "Declaration of Sentiments, Seneca Falls Convention, 1848.",
      [
        "“We hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE way the authors of the excerpt adapted an earlier document or idea to make their argument.",
      [
        "1 point: identifies an adaptation, such as modeling the text on the Declaration of Independence, or extending the principle of equality and natural rights to women.",
      ],
      "The authors reworded the Declaration of Independence to declare that all men and women are created equal.",
    ],
    [
      "Describe ONE social or economic development of the early 1800s that encouraged women to organize for reform.",
      [
        "1 point: describes a development, such as the Second Great Awakening encouraging women’s moral leadership, the ideology of separate spheres, women’s participation in abolitionism and temperance, or expanding education for women.",
      ],
      "Women active in the abolitionist movement, such as the Grimké sisters, were barred from speaking and then began demanding their own rights.",
    ],
    [
      "Explain ONE way the women’s rights movement of the 1840s and 1850s was connected to another reform movement of the period.",
      [
        "1 point: explains a connection, such as the movement growing out of abolitionism after Elizabeth Cady Stanton and Lucretia Mott were excluded from the 1840 World Anti-Slavery Convention, or sharing leaders, tactics, and moral arguments with abolition and temperance.",
      ],
      "Stanton and Mott were shut out of the World Anti-Slavery Convention in 1840, which led them toward organizing the Seneca Falls Convention to press for women’s rights.",
    ],
  ),
  saq(
    "ushf-saq-douglass",
    "Interpretation of a primary source",
    "SAQ: Slavery and abolition",
    src(
      "ushf-saq-douglass-s",
      "Primary source",
      "Frederick Douglass, “What to the Slave Is the Fourth of July?” 1852.",
      [
        "“This Fourth of July is yours, not mine. You may rejoice, I must mourn. To drag a man in fetters into the grand illuminated temple of liberty, and call upon him to join you in joyous anthems, were inhuman mockery and sacrilegious irony.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE point Douglass makes about the nation’s ideals in the excerpt.",
      [
        "1 point: identifies a point, such as that the nation’s celebration of liberty ignores enslaved people, or that celebrating independence while permitting slavery is hypocritical.",
      ],
      "Douglass argues that celebrating liberty on the Fourth of July is hypocritical while millions of people remain enslaved.",
    ],
    [
      "Describe ONE way abolitionists worked to end slavery between 1830 and 1860.",
      [
        "1 point: describes an action, such as publishing newspapers like The Liberator, forming the American Anti-Slavery Society, assisting fugitives through the Underground Railroad, petitioning Congress, or organizing lectures featuring formerly enslaved speakers.",
      ],
      "William Lloyd Garrison published The Liberator and helped found the American Anti-Slavery Society to demand immediate abolition.",
    ],
    [
      "Explain ONE way supporters of slavery responded to abolitionism between 1830 and 1860.",
      [
        "1 point: explains a response, such as the proslavery argument that slavery was a positive good, the gag rule in the House of Representatives, restrictions on mailing abolitionist literature, or tougher slave codes and the Fugitive Slave Act.",
      ],
      "Southern leaders defended slavery as a positive good and persuaded the House to adopt a gag rule that blocked antislavery petitions.",
    ],
  ),
  saq(
    "ushf-saq-reconstruction",
    "Continuity and change",
    "SAQ: Reconstruction",
    undefined,
    "Answer (a), (b), and (c).",
    [
      "Identify ONE way the Reconstruction Amendments changed the legal status of African Americans.",
      [
        "1 point: identifies a change, such as the Thirteenth Amendment ending slavery, the Fourteenth Amendment defining citizenship and guaranteeing equal protection, or the Fifteenth Amendment prohibiting denial of the vote on account of race.",
      ],
      "The Fourteenth Amendment made African Americans citizens and guaranteed all citizens equal protection of the laws.",
    ],
    [
      "Describe ONE way white Southerners resisted Reconstruction between 1865 and 1877.",
      [
        "1 point: describes a way, such as passing Black Codes, using violence through the Ku Klux Klan and similar groups, using economic coercion on sharecroppers, or opposing Republican state governments.",
      ],
      "Southern legislatures passed Black Codes that restricted freedpeople’s labor and movement, and the Klan used violence against Black voters and Republicans.",
    ],
    [
      "Explain ONE reason Reconstruction ended in 1877.",
      [
        "1 point: explains a reason, such as declining Northern commitment as economic depression and corruption scandals shifted attention, Supreme Court decisions narrowing federal protection, Democratic regaining of Southern state governments, or the Compromise of 1877 removing federal troops.",
      ],
      "After the Compromise of 1877 resolved the disputed election, federal troops left the South, which allowed Democrats to take control of the last Republican state governments.",
    ],
  ),
  saq(
    "ushf-saq-chinese-exclusion",
    "Interpretation of a primary source",
    "SAQ: Immigration in the Gilded Age",
    src(
      "ushf-saq-exclusion-s",
      "Primary source",
      "Chinese Exclusion Act, 1882.",
      [
        "“Whereas, in the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof: Therefore, Be it enacted … That from and after the expiration of ninety days next after the passage of this act, and until the expiration of ten years next after the passage of this act, the coming of Chinese laborers to the United States be, and the same is hereby, suspended.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE restriction placed on immigration by the excerpt.",
      [
        "1 point: identifies a restriction, such as suspending the immigration of Chinese laborers for ten years.",
      ],
      "The law suspended the coming of Chinese laborers to the United States for ten years.",
    ],
    [
      "Describe ONE factor in the late 1800s that led to demands for restrictions like those in the excerpt.",
      [
        "1 point: describes a factor, such as economic competition with workers in the West, anti-Chinese violence and organizing by labor groups, racist nativism, or the depression of the 1870s.",
      ],
      "White workers in California blamed Chinese laborers for low wages during the depression of the 1870s and lobbied for exclusion.",
    ],
    [
      "Explain ONE way immigrants to the United States between 1880 and 1900 influenced American urban life.",
      [
        "1 point: explains an influence, such as the growth of ethnic neighborhoods and tenement districts, the rise of political machines that relied on immigrant voters, a large industrial labor force, or nativist reactions and settlement houses.",
      ],
      "Millions of immigrants from southern and eastern Europe crowded into cities and supplied factory labor, while political machines won their votes by offering jobs and services.",
    ],
  ),
  saq(
    "ushf-saq-chief-joseph",
    "Interpretation of a primary source",
    "SAQ: Western expansion",
    src(
      "ushf-saq-joseph-s",
      "Primary source",
      "Chief Joseph (Nez Perce), surrender speech as recorded by an army officer, 1877.",
      [
        "“Hear me, my chiefs! I am tired; my heart is sick and sad. From where the sun now stands I will fight no more forever.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE conclusion about the conflict that the speaker expresses in the excerpt.",
      [
        "1 point: identifies a conclusion, such as that the Nez Perce can no longer continue to fight the U.S. Army, or that the speaker is exhausted and surrenders.",
      ],
      "Chief Joseph says his people are worn out and he will stop fighting the United States.",
    ],
    [
      "Describe ONE way the federal government pursued policies toward Native Americans in the West between 1865 and 1890.",
      [
        "1 point: describes a policy, such as confining tribes to reservations, using the army to enforce removal, the Dawes Act breaking up tribal lands, or boarding schools meant to assimilate children.",
      ],
      "Through the Dawes Act of 1887, the government divided reservation land into individual allotments and sold the rest, weakening tribal landholding.",
    ],
    [
      "Explain ONE way the decline of the buffalo and western settlement changed Native American societies.",
      [
        "1 point: explains an effect, such as the loss of the Plains peoples’ economic and cultural base, the loss of the ability to remain independent of reservations, or increased dependence on federal rations.",
      ],
      "With the buffalo nearly wiped out by hunters and railroads, Plains peoples lost their main food source and had to rely on reservation rations.",
    ],
  ),
  saq(
    "ushf-saq-plessy",
    "Comparison",
    "SAQ: Segregation",
    src(
      "ushf-saq-plessy-s",
      "Primary sources",
      "Plessy v. Ferguson, U.S. Supreme Court, 1896.",
      [
        "Majority opinion (Justice Brown): “If one race be inferior to the other socially, the Constitution of the United States cannot put them upon the same plane.”",
        "Dissent (Justice Harlan): “Our Constitution is color-blind, and neither knows nor tolerates classes among citizens.”",
      ],
    ),
    "Using the excerpts, answer (a), (b), and (c).",
    [
      "Identify ONE difference between the majority opinion and the dissent in how they interpret the Constitution.",
      [
        "1 point: identifies a difference, such as the majority holding that law cannot change social inequality while the dissent holds that the Constitution forbids legal distinctions between citizens based on race.",
      ],
      "The majority says the Constitution cannot erase social differences, while Harlan says it does not allow classes among citizens based on race.",
    ],
    [
      "Describe ONE way segregation was established in the South between 1877 and 1900.",
      [
        "1 point: describes a way, such as the passage of Jim Crow laws separating public facilities, poll taxes and literacy tests that disfranchised Black voters, or the use of violence and lynching to enforce racial control.",
      ],
      "Southern states used poll taxes and literacy tests to keep Black citizens from voting and passed Jim Crow laws separating the races in public places.",
    ],
    [
      "Explain ONE way African Americans responded to segregation in the early 1900s.",
      [
        "1 point: explains a response, such as founding the NAACP in 1909, organizing legal challenges, advocating self-help as Booker T. Washington did, or migrating north in the Great Migration.",
      ],
      "African Americans formed the NAACP in 1909 to challenge segregation in court, and many moved north during the Great Migration for jobs and fewer restrictions.",
    ],
  ),
  saq(
    "ushf-saq-progressive-muckrakers",
    "Interpretation of a secondary source",
    "SAQ: The Progressive Era",
    src(
      "ushf-saq-muckrakers-s",
      "Secondary source",
      "Eleanor Marsh, Exposing the Gilded Age: Journalism and Reform (a historian’s book, 2004).",
      [
        "The muckrakers did not invent the problems they exposed, but they made them impossible to ignore. Magazine articles about tainted food, corrupt city bosses, and child labor reached millions of middle-class readers who had never set foot in a tenement or a packing plant. Public outrage translated into legislation more often at the state level than in Washington, and many reforms left large exclusions in place.",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE claim the author makes about the muckrakers.",
      [
        "1 point: identifies a claim, such as that muckrakers made existing problems visible to a large middle-class audience, or that their reporting led to reforms, mostly at the state level.",
      ],
      "The author claims muckrakers exposed existing problems to millions of middle-class readers and so turned public outrage into reform.",
    ],
    [
      "Describe ONE specific reform of the early 1900s that resulted from muckraking.",
      [
        "1 point: describes a reform, such as the Meat Inspection Act and Pure Food and Drug Act of 1906 following Upton Sinclair’s The Jungle, state child labor laws, or municipal reforms attacking political machines after Lincoln Steffens’s writings.",
      ],
      "After Upton Sinclair’s The Jungle described unsanitary meatpacking, Congress passed the Meat Inspection Act and Pure Food and Drug Act in 1906.",
    ],
    [
      "Explain ONE way in which Progressive reforms of the early 1900s were limited.",
      [
        "1 point: explains a limitation, such as the exclusion of African Americans from many reforms and the acceptance of segregation, the failure to end child labor nationally until later, reforms that mainly served middle-class interests, or restrictions on immigrants.",
      ],
      "Many progressives accepted segregation, so reforms did little to help African Americans, whose rights were left to the NAACP and other groups.",
    ],
  ),
  saq(
    "ushf-saq-wilson-fourteen",
    "Interpretation of a primary source",
    "SAQ: World War I and its aftermath",
    src(
      "ushf-saq-wilson-s",
      "Primary source",
      "President Woodrow Wilson, address to Congress (the Fourteen Points), January 1918.",
      [
        "“A general association of nations must be formed under specific covenants for the purpose of affording mutual guarantees of political independence and territorial integrity to great and small states alike.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE goal of U.S. foreign policy expressed in the excerpt.",
      [
        "1 point: identifies a goal, such as creating an international organization to guarantee the independence and territorial integrity of nations and prevent future wars.",
      ],
      "Wilson wanted an association of nations that would guarantee the independence and territory of all states, large and small.",
    ],
    [
      "Describe ONE reason the United States entered World War I in 1917.",
      [
        "1 point: describes a reason, such as German unrestricted submarine warfare that sank American ships, the Zimmermann Telegram, economic ties to the Allies, or Wilson’s aim to make the world safe for democracy.",
      ],
      "Germany resumed unrestricted submarine warfare in 1917 and the Zimmermann Telegram proposed a German-Mexican alliance, pushing the United States into the war.",
    ],
    [
      "Explain ONE reason the Senate refused to approve the Treaty of Versailles in 1919–1920.",
      [
        "1 point: explains a reason, such as fears that membership in the League of Nations would drag the United States into foreign wars (Article X), a desire to protect congressional war powers, opposition from Republican reservationists led by Henry Cabot Lodge, or Wilson’s refusal to compromise.",
      ],
      "Senators led by Lodge feared that the League’s Article X would force America into foreign wars without a vote by Congress, and Wilson refused compromise.",
    ],
  ),
  saq(
    "ushf-saq-containment",
    "Causation",
    "SAQ: The early Cold War",
    undefined,
    "Answer (a), (b), and (c).",
    [
      "Identify ONE way the United States pursued the policy of containment between 1947 and 1953.",
      [
        "1 point: identifies a way, such as the Truman Doctrine aiding Greece and Turkey, the Marshall Plan, the Berlin Airlift, the creation of NATO, or military action in Korea.",
      ],
      "The Truman Doctrine sent military and economic aid to Greece and Turkey to stop the spread of communism.",
    ],
    [
      "Describe ONE way the Cold War affected domestic politics in the United States between 1947 and 1960.",
      [
        "1 point: describes an effect, such as the Loyalty Program and HUAC hearings, McCarthyism and fears of communist infiltration, the Smith Act prosecutions, or increased defense spending and education legislation after Sputnik.",
      ],
      "Fear of communist spies led to congressional investigations by HUAC and the accusations of Senator Joseph McCarthy, which damaged many careers.",
    ],
    [
      "Explain ONE way the Korean War reflected the Cold War strategy of the United States.",
      [
        "1 point: explains a connection, such as the U.S. sending troops under the United Nations to prevent communist North Korea from taking South Korea, showing the commitment to containment in Asia and a limited war that avoided direct fighting with the Soviet Union.",
      ],
      "The United States led a UN force to stop North Korea’s invasion of South Korea, applying containment in Asia while limiting the war to avoid fighting the Soviet Union directly.",
    ],
  ),
  saq(
    "ushf-saq-suburbs",
    "Interpretation of a secondary source",
    "SAQ: Postwar prosperity",
    src(
      "ushf-saq-suburbs-s",
      "Secondary source",
      "Raymond Keller, Homes for Heroes: The Making of Suburban America (a historian’s book, 2011).",
      [
        "After 1945, government-backed mortgages and cheap, mass-produced housing put homeownership within reach of millions of families. Suburbs spread outward along new highways, and the automobile became the center of daily life. But the same policies that lifted many white families into the middle class often excluded Black families through discriminatory lending and restrictive covenants, leaving cities with a shrinking tax base.",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE argument the author makes about postwar suburbanization.",
      [
        "1 point: identifies an argument, such as that government-backed mortgages made homeownership accessible to many families, or that suburban growth was unequal because discriminatory practices excluded Black families.",
      ],
      "The author argues that suburbanization helped many white families but excluded Black families through discriminatory lending.",
    ],
    [
      "Describe ONE federal policy of the 1940s and 1950s that contributed to the growth of suburbs.",
      [
        "1 point: describes a policy, such as the GI Bill’s low-interest home loans, Federal Housing Administration and Veterans Administration mortgage insurance, or the Federal-Aid Highway Act of 1956.",
      ],
      "The Federal-Aid Highway Act of 1956 funded the interstate system, making it easy for suburban residents to commute by car to city jobs.",
    ],
    [
      "Explain ONE way suburban growth after 1945 affected American cities.",
      [
        "1 point: explains an effect, such as a declining tax base and urban decay as white residents and businesses left, deepening racial segregation by neighborhood, or the growth of shopping malls and a car-centered economy that drew commerce from downtowns.",
      ],
      "As white families moved to suburbs, cities lost tax revenue and businesses, leaving poorer, segregated urban neighborhoods with fewer resources.",
    ],
  ),
  saq(
    "ushf-saq-eisenhower-farewell",
    "Interpretation of a primary source",
    "SAQ: The Cold War economy",
    src(
      "ushf-saq-ike-s",
      "Primary source",
      "President Dwight D. Eisenhower, Farewell Address, January 1961.",
      [
        "“In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex. The potential for the disastrous rise of misplaced power exists and will persist.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE concern Eisenhower expresses in the excerpt.",
      [
        "1 point: identifies a concern, such as that the military-industrial complex could gain unwarranted influence over government decisions.",
      ],
      "Eisenhower warns that the military-industrial complex could gain unwarranted influence in government.",
    ],
    [
      "Describe ONE development between 1945 and 1960 that led to the growth of the military-industrial complex.",
      [
        "1 point: describes a development, such as sustained high defense spending during the Cold War, the arms race and nuclear weapons programs, the National Security Act of 1947, or the growth of defense contractors and research funded by the federal government.",
      ],
      "Cold War defense budgets and the nuclear arms race gave large defense contractors steady government contracts and made them powerful.",
    ],
    [
      "Explain ONE way in which Cold War tensions influenced American society in the 1950s other than through the economy.",
      [
        "1 point: explains an influence, such as anticommunist suspicion and the Red Scare, civil defense drills and fear of nuclear war, the space race and federal support for science education, or civil rights arguments framed by U.S. image abroad.",
      ],
      "After the Soviet launch of Sputnik in 1957, Congress passed the National Defense Education Act to increase science and math education to compete with the Soviet Union.",
    ],
  ),
  saq(
    "ushf-saq-reagan-inaugural",
    "Interpretation of a primary source",
    "SAQ: The conservative turn",
    src(
      "ushf-saq-reagan-s",
      "Primary source",
      "President Ronald Reagan, First Inaugural Address, January 1981.",
      [
        "“In this present crisis, government is not the solution to our problem; government is the problem.”",
      ],
    ),
    "Using the excerpt, answer (a), (b), and (c).",
    [
      "Identify ONE belief about the role of the federal government expressed in the excerpt.",
      [
        "1 point: identifies a belief, such as that the federal government had become too large or was itself the cause of economic problems.",
      ],
      "Reagan believed that the federal government was itself a cause of the nation’s problems rather than their solution.",
    ],
    [
      "Describe ONE development of the 1970s that contributed to the rise of conservatism.",
      [
        "1 point: describes a development, such as stagflation and the energy crisis, distrust of government after Vietnam and Watergate, opposition to busing and affirmative action, the growth of the evangelical Christian right, or the tax revolt exemplified by Proposition 13.",
      ],
      "Stagflation and the energy crisis of the 1970s left many Americans doubting that federal programs could fix the economy.",
    ],
    [
      "Explain ONE way Reagan’s policies in the 1980s reflected the view in the excerpt.",
      [
        "1 point: explains a policy, such as cutting income tax rates, deregulating industry, reducing domestic spending and social programs, or increasing military spending while resisting new federal programs.",
      ],
      "The Economic Recovery Tax Act of 1981 cut income tax rates sharply, reflecting the belief that less government and lower taxes would stimulate growth.",
    ],
  ),
];

/* ------------------------------------------------------------------ Document-based */

const DOCUMENT_BASED: ApFrq[] = [
  dbq(
    "ushf-dbq-ratification",
    "Argumentation",
    "DBQ: Ratifying the Constitution",
    "Evaluate the extent to which supporters and opponents of the Constitution disagreed about how to balance national authority and liberty between 1781 and 1791.",
    docsPassage(
      "ushf-dbq-ratification-s",
      "Documents 1–7",
      "Use at least six documents. Each excerpt is shortened.",
      [
        [
          "Articles of Confederation, Article II, 1781",
          "“Each state retains its sovereignty, freedom and independence, and every power, jurisdiction and right, which is not by this Confederation expressly delegated to the United States, in Congress assembled.”",
        ],
        [
          "George Washington, letter to John Jay, August 1786",
          "“We have probably had too good an opinion of human nature in forming our Confederation.”",
        ],
        [
          "Preamble to the Constitution, 1787",
          "“We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.”",
        ],
        [
          "James Madison, Federalist No. 10, November 1787",
          "“Among the numerous advantages promised by a well-constructed Union, none deserves to be more accurately developed than its tendency to break and control the violence of faction.”",
        ],
        [
          "Thomas Jefferson, letter to James Madison, December 1787",
          "“A bill of rights is what the people are entitled to against every government on earth, general or particular, and what no just government should refuse, or rest on inference.”",
        ],
        [
          "James Madison, Federalist No. 51, February 1788",
          "“If men were angels, no government would be necessary. … Ambition must be made to counteract ambition.”",
        ],
        [
          "Patrick Henry, speech to the Virginia ratifying convention, June 1788",
          "“What right had they to say, We, the people? … Who authorized them to speak the language of, We, the people, instead of, We, the States?”",
        ],
      ],
    ),
    {
      thesis:
        "Example: both sides valued liberty but disagreed about whether it was safer under a stronger national government or a limited, state-centered one.",
      context:
        "Examples: weaknesses of the Confederation (no power to tax, debts, interstate trade disputes); Shays’ Rebellion; republican fear of concentrated power after the Revolution.",
      beyond:
        "Examples: Shays’ Rebellion, the Great Compromise, the Three-Fifths Compromise, the Massachusetts ratifying convention’s recommended amendments, the Bill of Rights.",
      sourcing:
        "Examples: Washington as a nationalist general writing privately; Henry as a state-power advocate speaking to persuade delegates; Jefferson writing from Paris without taking part in the Convention; Madison writing to persuade New York voters.",
      complex:
        "Examples: acknowledges that Federalists also feared tyranny and ultimately accepted a Bill of Rights, showing the debate narrowed to how to protect liberty.",
    },
    {
      thesis:
        "Although both camps claimed to defend liberty, Federalists argued that a stronger national government was needed to protect it from faction and disorder, while Anti-Federalists insisted that a distant, consolidated government would endanger liberty unless limited by explicit guarantees.",
      context:
        "After the Revolution, the Articles of Confederation left a weak Congress that could not tax or regulate commerce. Debts, trade quarrels among the states, and Shays’ Rebellion in Massachusetts (1786–1787) convinced many leaders that the republic was fragile, while many citizens, wary of monarchy after the war with Britain, feared any concentrated power.",
      evidence:
        "Document 1 shows the Articles left sovereignty with the states, and Document 2 shows Washington admitting the Confederation was flawed. Documents 4 and 6 show Madison arguing that a large republic and divided powers check faction and ambition. In opposition, Document 7 shows Henry attacking the words “We, the people” as consolidation, and Document 5 shows Jefferson demanding a bill of rights. Beyond the documents, the Great Compromise at Philadelphia balanced large and small states, and the Bill of Rights adopted in 1791 answered critics.",
      analysis:
        "Washington’s 1786 letter, written privately by a retired general who would preside at the Convention, reflects a nationalist alarmed by disorder, so he may stress the Confederation’s faults. Henry, defending state power before ratifying delegates, was trying to persuade, which explains his alarm about consolidation. Jefferson wrote from Paris, outside the Convention, so he focused on rights rather than structure. Together these sources show that Federalists such as Madison also feared tyranny, and the Bill of Rights shows the opposition shaped the outcome, so the disagreement concerned means more than ends.",
    },
  ),
  dbq(
    "ushf-dbq-mexican-war",
    "Argumentation",
    "DBQ: Expansion and the Mexican–American War",
    "Evaluate the extent to which debates over the Mexican–American War revealed disagreements among Americans about the nation’s expansion between 1845 and 1849.",
    docsPassage("ushf-dbq-mexwar-s", "Documents 1–7", "Use at least six documents. Each excerpt is shortened.", [
      [
        "John L. O’Sullivan, “Annexation,” United States Magazine and Democratic Review, 1845",
        "“… the fulfilment of our manifest destiny to overspread the continent allotted by Providence for the free development of our yearly multiplying millions.”",
      ],
      [
        "President James K. Polk, message to Congress on war with Mexico, May 1846",
        "“Mexico has passed the boundary of the United States, has invaded our territory and shed American blood upon the American soil.”",
      ],
      [
        "Wilmot Proviso, amendment proposed in the House of Representatives, August 1846",
        "“Provided, That, as an express and fundamental condition to the acquisition of any territory from the Republic of Mexico by the United States, … neither slavery nor involuntary servitude shall ever exist in any part of said territory.”",
      ],
      [
        "Senator John C. Calhoun, speech in the Senate, January 1848",
        "“We have never dreamt of incorporating into our Union any but the Caucasian race—the free white race. To incorporate Mexico, would be the very first instance of the kind of incorporating an Indian race.”",
      ],
      [
        "Treaty of Guadalupe Hidalgo, Article IX, February 1848",
        "“The Mexicans who, in the territories aforesaid, shall not preserve the character of citizens of the Mexican Republic, … shall be incorporated into the Union of the United States, and be admitted at the proper time … to the enjoyment of all the rights of citizens of the United States.”",
      ],
      [
        "Congressman Abraham Lincoln, letter to William Herndon, February 1848",
        "“Allow the President to invade a neighboring nation, whenever he shall deem it necessary to repel an invasion, and you allow him to do so, whenever he may choose to say he deems it necessary for such purpose—and you allow him to make war at pleasure.”",
      ],
      [
        "Henry David Thoreau, “Resistance to Civil Government,” 1849",
        "“… the present Mexican war is the work of comparatively a few individuals using the standing government as their tool; for, in the outset, the people would not have consented to this measure.”",
      ],
    ]),
    {
      thesis:
        "Example: Americans agreed that expansion would continue but argued over its justification, its constitutional process, and whether it should spread slavery or include Mexican people.",
      context:
        "Examples: annexation of Texas in 1845, westward migration and Oregon, the idea of Manifest Destiny, the Second Party System and the growing slavery controversy.",
      beyond:
        "Examples: annexation of Texas, the Oregon Treaty of 1846, the Compromise of 1850, the Free-Soil Party, the Bear Flag Revolt, the Gadsden Purchase.",
      sourcing:
        "Examples: O’Sullivan as an expansionist Democratic editor; Polk justifying a war he had provoked; Calhoun speaking as a Southern senator defending slavery; Lincoln writing as a Whig congressman opposing a Democratic president; Thoreau writing as a moral critic and tax resister.",
      complex:
        "Examples: notes that opposition came from different motives (Whig constitutional concerns, antislavery, racial exclusion) and that both supporters and opponents were divided internally.",
    },
    {
      thesis:
        "The war showed that Americans shared a desire to expand but disagreed about its justification, its executive direction, and above all whether new territory would extend slavery and incorporate Mexicans, so expansion divided the nation along regional and party lines.",
      context:
        "By 1845 the annexation of Texas, western migration, and the idea of Manifest Destiny had made expansion popular, while the slavery issue made every new acquisition politically explosive.",
      evidence:
        "Document 1 presents expansion as a providential mission and Document 2 shows Polk framing war as defense of American soil. Document 3 shows Northern members seeking to bar slavery from conquered land, and Document 4 shows Calhoun opposing the incorporation of Mexicans for racial reasons. Document 6 shows Lincoln questioning presidential war powers, and Document 7 shows Thoreau describing the war as the work of a few. Beyond the documents, the Compromise of 1850 attempted to settle whether the new territories would be slave or free, and Free-Soil politics emerged in 1848.",
      analysis:
        "O’Sullivan, a Democratic editor, wrote to promote annexation, so his claim of divine sanction is partly propaganda. Polk, in a war message to Congress, had a purpose of winning votes for war, so his claim that blood was shed on American soil should be read with caution. Lincoln, a Whig congressman, attacked a Democratic president’s power, while Thoreau, a moral critic, objected to the war as a tool of slavery. Although supporters and critics differed, even Calhoun and Wilmot supporters cared mainly about slavery’s future, so the conflict over expansion was really about slavery.",
    },
  ),
  dbq(
    "ushf-dbq-gilded-age",
    "Argumentation",
    "DBQ: Responses to industrial capitalism",
    "Evaluate the extent to which Americans disagreed about how to respond to the economic changes of the Gilded Age between 1877 and 1900.",
    docsPassage("ushf-dbq-gilded-s", "Documents 1–7", "Use at least six documents. Each excerpt is shortened.", [
      [
        "Knights of Labor, Preamble and Declaration of Principles, 1878",
        "“The alarming development and aggressiveness of great capitalists and corporations, unless checked, will inevitably lead to the pauperization and hopeless degradation of the toiling masses.”",
      ],
      [
        "Henry George, Progress and Poverty, 1879",
        "“The association of poverty with progress is the great enigma of our times.”",
      ],
      [
        "Interstate Commerce Act, 1887",
        "“All charges made for any service rendered or to be rendered in the transportation of passengers or property … shall be reasonable and just; and every unjust and unreasonable charge for such service is prohibited and declared to be unlawful.”",
      ],
      [
        "Andrew Carnegie, “Wealth,” North American Review, 1889",
        "“The problem of our age is the proper administration of wealth, so that the ties of brotherhood may still bind together the rich and poor in harmonious relationship.”",
      ],
      [
        "Sherman Antitrust Act, 1890",
        "“Every contract, combination in the form of trust or otherwise, or conspiracy, in restraint of trade or commerce among the several States, or with foreign nations, is hereby declared to be illegal.”",
      ],
      [
        "Omaha Platform of the People’s (Populist) Party, 1892",
        "“The fruits of the toil of millions are boldly stolen to build up colossal fortunes for a few, unprecedented in the history of mankind.”",
      ],
      [
        "William Jennings Bryan, “Cross of Gold” speech, 1896",
        "“You shall not press down upon the brow of labor this crown of thorns, you shall not crucify mankind upon a cross of gold.”",
      ],
    ]),
    {
      thesis:
        "Example: Americans agreed that industrialization had created great wealth and great inequality, but they disagreed about whether private philanthropy, government regulation, or collective action by workers and farmers should address its problems.",
      context:
        "Examples: rapid industrialization, the rise of trusts and railroads, the depression of the 1890s, the Long Depression, immigration and urbanization, labor conflicts such as Haymarket and Pullman.",
      beyond:
        "Examples: the Pullman Strike, the Homestead Strike, Haymarket, the Grange and Granger laws, Munn v. Illinois, the Panic of 1893, the election of 1896, Social Darwinism.",
      sourcing:
        "Examples: Carnegie writing as a steel magnate defending the wealthy; the Populists as indebted farmers; Bryan campaigning for the Democratic nomination; Congress passing laws under public pressure.",
      complex:
        "Examples: notes that even Carnegie and the reformers shared concern about inequality, that early regulatory laws were weakly enforced, and that Populist and labor demands later shaped Progressive reforms.",
    },
    {
      thesis:
        "Americans widely recognized the inequalities of industrial capitalism but disagreed sharply over the remedy: industrialists such as Carnegie favored voluntary philanthropy, while workers, farmers, and many politicians demanded regulation and collective action by government and unions.",
      context:
        "After the Civil War, railroads, steel, and oil created huge corporations and fortunes, while recurring depressions, falling farm prices, and harsh factory conditions fueled unrest, culminating in strikes at Haymarket in 1886 and Pullman in 1894.",
      evidence:
        "Documents 1 and 6 show workers and farmers condemning the power of corporations. Document 4 shows Carnegie proposing that the wealthy manage their fortunes voluntarily, whereas Documents 3 and 5 show Congress adopting regulation of railroads and trusts. Documents 2 and 7 present George’s critique of poverty amid progress and Bryan’s defense of labor and silver. Beyond the documents, the Pullman Strike of 1894, which federal troops and an injunction broke, shows how government often sided with business.",
      analysis:
        "Carnegie, a steel owner, had an interest in persuading readers that great fortunes were socially beneficial, so his essay defends the system that enriched him. The Populist platform and Bryan’s speech came from indebted farmers and political campaigners who wanted to mobilize voters, so their language is intentionally stark. The Interstate Commerce Act and Sherman Act, passed by Congress in response to public pressure, show that opposition to corporate power had reached lawmakers, although weak enforcement meant limited change. Taken together, critics and defenders of industrial capitalism shared worries about inequality, but they differed on whether the cure lay in private responsibility or public power.",
    },
  ),
  dbq(
    "ushf-dbq-new-deal",
    "Argumentation",
    "DBQ: The federal government and the Great Depression",
    "Evaluate the extent to which Americans disagreed about the proper role of the federal government in responding to the Great Depression between 1928 and 1936.",
    docsPassage("ushf-dbq-newdeal-s", "Documents 1–7", "Use at least six documents. Each excerpt is shortened.", [
      [
        "Herbert Hoover, campaign speech, New York, October 1928",
        "“… we were challenged with a peacetime choice between the American system of rugged individualism and a European philosophy of diametrically opposed doctrines—doctrines of paternalism and state socialism.”",
      ],
      [
        "Herbert Hoover, campaign speech, New York, October 1932",
        "“This campaign is more than a contest between two men. It is more than a contest between two parties. It is a contest between two philosophies of government.”",
      ],
      [
        "Franklin D. Roosevelt, First Inaugural Address, March 1933",
        "“This great Nation will endure as it has endured, will revive and will prosper. So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself. … Our greatest primary task is to put people to work.”",
      ],
      [
        "Tennessee Valley Authority Act, May 1933",
        "“An Act To improve the navigability and to provide for the flood control of the Tennessee River; to provide for reforestation and the proper use of marginal lands in the Tennessee Valley; to provide for the agricultural and industrial development of said valley …”",
      ],
      [
        "National Labor Relations (Wagner) Act, Section 7, July 1935",
        "“Employees shall have the right to self-organization, to form, join, or assist labor organizations, to bargain collectively through representatives of their own choosing, and to engage in concerted activities, for the purpose of collective bargaining or other mutual aid or protection.”",
      ],
      [
        "Social Security Act, preamble, August 1935",
        "“An Act to provide for the general welfare by establishing a system of Federal old-age benefits, and by enabling the several States to make more adequate provision for aged persons, blind persons, dependent and crippled children, maternal and child welfare, public health, and the administration of their unemployment compensation laws …”",
      ],
      [
        "Franklin D. Roosevelt, campaign speech, Madison Square Garden, October 1936",
        "“We know now that Government by organized money is just as dangerous as Government by organized mob.”",
      ],
    ]),
    {
      thesis:
        "Example: Americans disagreed over whether the federal government should limit itself to protecting individual enterprise or take an active role in providing economic security, with the New Deal shifting policy toward the latter.",
      context:
        "Examples: the stock market crash of 1929, bank failures and 25 percent unemployment, the Hoover administration’s emphasis on voluntarism and limited relief, the 1932 election.",
      beyond:
        "Examples: the Bank Holiday and Emergency Banking Act, the CCC, AAA, NRA, FDIC, Huey Long’s Share Our Wealth plan, Father Coughlin, the Supreme Court’s decisions against the NRA, the court-packing plan.",
      sourcing:
        "Examples: Hoover and Roosevelt as presidential candidates speaking to voters in New York; statutes expressing congressional action; Roosevelt’s 1936 speech reflecting an election-year attack on business opponents.",
      complex:
        "Examples: notes that the New Deal faced criticism from both the right (Liberty League) and the left (Long, Townsend), and that Hoover also expanded federal action through the RFC.",
    },
    {
      thesis:
        "Americans fundamentally disagreed over whether the federal government should limit itself to protecting individual enterprise, as Hoover argued, or act directly to provide jobs, labor rights, and economic security, as Roosevelt and Congress did after 1933.",
      context:
        "The stock market crash of 1929 and the bank failures that followed left roughly a quarter of workers unemployed by 1933, discrediting the voluntarism of the Hoover administration and setting the stage for the 1932 election.",
      evidence:
        "Documents 1 and 2 show Hoover defending “rugged individualism” against what he called paternalism. Document 3 shows Roosevelt promising to put people to work, and Documents 4, 5, and 6 show new federal commitments to development, union rights, and old-age security. Document 7 shows Roosevelt attacking business opponents of these policies. Beyond the documents, the Civilian Conservation Corps provided public works jobs, and the Supreme Court’s decision against the NRA in 1935 and Huey Long’s Share Our Wealth program show disagreement over how far to go.",
      analysis:
        "Hoover’s campaign speeches were meant to defend his record and warn voters about an expanded government, so they present the choice in stark ideological terms. Roosevelt’s 1933 address sought to restore confidence in a frightened public, while his 1936 Madison Square Garden speech was a campaign attack designed to rally voters against business critics. The statutes in Documents 4–6, passed by a Congress responding to economic collapse, show that the debate resulted in lasting policy, not just rhetoric. Yet the New Deal was attacked from both the right and the left, and Hoover himself had used the Reconstruction Finance Corporation, so the argument was about how far government should go, not whether it should act at all.",
    },
  ),
  dbq(
    "ushf-dbq-civil-rights",
    "Argumentation",
    "DBQ: The federal government and civil rights",
    "Evaluate the extent to which the role of the federal government in the struggle for racial equality changed between 1948 and 1965.",
    docsPassage("ushf-dbq-civilrights-s", "Documents 1–7", "Use at least six documents. Each excerpt is shortened.", [
      [
        "President Harry S. Truman, Executive Order 9981, July 1948",
        "“It is hereby declared to be the policy of the President that there shall be equality of treatment and opportunity for all persons in the armed services without regard to race, color, religion or national origin.”",
      ],
      [
        "Brown v. Board of Education, U.S. Supreme Court, 1954",
        "“We conclude that in the field of public education the doctrine of ‘separate but equal’ has no place. Separate educational facilities are inherently unequal.”",
      ],
      [
        "Declaration of Constitutional Principles (the Southern Manifesto), signed by 101 members of Congress, March 1956",
        "“We regard the decision of the Supreme Court in the school cases as a clear abuse of judicial power. It climaxes a trend in the Federal judiciary undertaking to legislate, in derogation of the authority of Congress, and to encroach upon the reserved rights of the States and the people.”",
      ],
      [
        "President Dwight D. Eisenhower, radio and television address on Little Rock, September 1957",
        "“Mob rule cannot be allowed to override the decisions of our courts.”",
      ],
      [
        "President John F. Kennedy, radio and television address on civil rights, June 1963",
        "“We are confronted primarily with a moral issue. It is as old as the Scriptures and is as clear as the American Constitution.”",
      ],
      [
        "Civil Rights Act, Title II, July 1964",
        "“All persons shall be entitled to the full and equal enjoyment of the goods, services, facilities, privileges, advantages, and accommodations of any place of public accommodation … without discrimination or segregation on the ground of race, color, religion, or national origin.”",
      ],
      [
        "Voting Rights Act, Section 2, August 1965",
        "“No voting qualification or prerequisite to voting, or standard, practice, or procedure shall be imposed or applied by any State or political subdivision to deny or abridge the right of any citizen of the United States to vote on account of race or color.”",
      ],
    ]),
    {
      thesis:
        "Example: the federal government moved from limited, mostly executive and judicial action to active legislative enforcement of equality, but the shift followed pressure from activists and was resisted by Southern officials.",
      context:
        "Examples: Cold War competition for global opinion, the Great Migration and Black military service in World War II, the NAACP’s legal strategy, segregation under Jim Crow laws.",
      beyond:
        "Examples: the Montgomery Bus Boycott, sit-ins, Freedom Rides, the Birmingham campaign, the March on Washington, Selma, the Civil Rights Act of 1957, Cooper v. Aaron.",
      sourcing:
        "Examples: Truman acting as commander in chief; the justices writing a unanimous opinion; Southern members of Congress opposing the Court’s decision; Eisenhower, reluctant on desegregation, forced to act by defiance; Kennedy responding to Birmingham protests.",
      complex:
        "Examples: notes that federal action followed grassroots protest, that the government was often reluctant, and that enforcement of the laws remained uneven after 1965.",
    },
    {
      thesis:
        "Between 1948 and 1965 the federal government moved from limited executive and judicial steps to broad legislation guaranteeing equal access and voting rights, but this change was driven by civil rights activism and met organized resistance from Southern officials, so the shift was real but uneven.",
      context:
        "After World War II, Black veterans and activists pressed for rights at home, the NAACP pursued court challenges to segregation, and Cold War competition made racial discrimination an embarrassment to the United States abroad.",
      evidence:
        "Document 1 shows Truman ordering equal treatment in the armed services, and Document 2 shows the Supreme Court rejecting segregation in public schools. Document 3 shows Southern members of Congress rejecting that decision, while Document 4 shows Eisenhower sending federal enforcement behind court orders at Little Rock. Documents 5, 6, and 7 show Kennedy calling civil rights a moral issue and Congress prohibiting discrimination in public accommodations and in voting. Beyond the documents, the Montgomery Bus Boycott and the Selma marches of 1965 pushed leaders and Congress to act.",
      analysis:
        "Truman’s order, issued as commander in chief and under pressure from Black leaders threatening protest before the 1948 election, applied only to the military. The Southern Manifesto was signed by Southern legislators who wanted to rally voters and states against the ruling, so it shows organized resistance. Eisenhower, who was cautious about desegregation, acted in 1957 because defiance of a federal court threatened federal authority rather than from a commitment to civil rights, and Kennedy’s 1963 speech followed the Birmingham protests, showing pressure from activists. Therefore, the government’s role expanded, but largely in reaction to grassroots movements, and resistance and uneven enforcement continued after 1965.",
    },
  ),
];

/* ------------------------------------------------------------------ Long essay */

const LONG_ESSAY: ApFrq[] = [
  leq(
    "ushf-leq-french-indian-war",
    "Causation",
    "LEQ: Origins of colonial resistance",
    "Evaluate the extent to which the aftermath of the French and Indian War (1754–1763) was the main cause of colonial resistance to British rule in the 1760s and 1770s.",
    {
      thesis:
        "Example: argues that British attempts after 1763 to tax and control the colonies were the main cause, or that deeper ideas of rights were as important.",
      context:
        "Examples: salutary neglect and mercantilism before 1763, Anglo-French rivalry, the expense of the war and Britain’s debt.",
      evidence: [
        "Examples: the Proclamation of 1763, Sugar Act, Stamp Act, Townshend Acts, Tea Act.",
        "Examples: the Stamp Act Congress, boycotts, the Boston Massacre, the Boston Tea Party, the Intolerable Acts, committees of correspondence.",
      ],
      reasoning:
        "Examples: connects British debt and new imperial policy to colonial objections about taxation without representation.",
      complex:
        "Examples: weighs the role of Enlightenment ideas, colonial self-government habits, and the Great Awakening against British policy, or notes that the removal of the French threat reduced colonial need for British protection.",
    },
    {
      thesis:
        "The war’s aftermath was the main cause of colonial resistance because Britain’s effort to pay for it by taxing and tightening control of the colonies broke a long habit of self-government, although colonial political ideas determined how colonists chose to resist.",
      context:
        "Before 1763 Britain practiced salutary neglect, and the colonies governed themselves through assemblies. The French and Indian War ended French power in North America but left Britain deeply in debt and eager to reorganize its empire.",
      evidence:
        "The Proclamation of 1763 barred settlement west of the Appalachians, and the Sugar Act and Stamp Act taxed colonists directly. Protests by the Stamp Act Congress and the Sons of Liberty forced repeal of the Stamp Act, and the Townshend duties produced boycotts. The Boston Massacre, the Tea Act and Boston Tea Party, and the Intolerable Acts then led to the First Continental Congress.",
      analysis:
        "The war caused resistance by creating the debt that led Parliament to tax colonists who had never been taxed that way, which made “no taxation without representation” a rallying cry. However, resistance also drew on Enlightenment ideas of natural rights and on the colonial tradition of self-government, and the end of the French threat meant colonists needed British protection less. So the war’s aftermath triggered resistance, while colonial ideas and experience shaped it.",
    },
  ),
  leq(
    "ushf-leq-market-revolution",
    "Continuity and change over time",
    "LEQ: The market revolution",
    "Evaluate the extent to which the market revolution transformed American society between 1800 and 1848.",
    {
      thesis:
        "Example: argues that transportation and manufacturing changed economic life and social roles significantly while slavery and agriculture remained central.",
      context:
        "Examples: the Embargo and War of 1812 encouraging domestic manufacturing, the cotton gin, westward migration, the Era of Good Feelings.",
      evidence: [
        "Examples: the Erie Canal, steamboats, Lowell textile mills, the telegraph, immigration.",
        "Examples: urban growth, wage labor, the cult of domesticity, expansion of slavery, continued importance of family farming.",
      ],
      reasoning:
        "Examples: compares conditions before and after, identifying both change and continuity.",
      complex:
        "Examples: shows that change varied by region, class, and gender, or that the market revolution both increased opportunity and deepened inequality and slavery.",
    },
    {
      thesis:
        "The market revolution transformed American society by linking regions through trade, creating wage labor and cities, and reshaping gender roles, but it also deepened continuities, since most Americans still farmed and the economy depended more heavily on slavery.",
      context:
        "After the War of 1812, Americans promoted internal improvements and domestic manufacturing, while the cotton gin made cotton the leading export of the South and western settlement expanded.",
      evidence:
        "The Erie Canal in 1825 and steamboats lowered shipping costs and tied the West to eastern markets. Textile mills at Lowell hired young women as wage workers, and cities such as New York grew rapidly with immigration. The ideal of domesticity encouraged middle-class women to focus on home and family, while the slave population grew as cotton spread across the Deep South.",
      analysis:
        "Compared with 1800, the economy by 1848 relied on cash, wages, and distant markets, which changed work and family life. Yet continuity was strong: most Americans still lived on farms, and slavery expanded rather than faded, because Northern mills depended on Southern cotton. The changes also unevenly affected groups, bringing opportunity to some and hardship to wage workers and enslaved people.",
    },
  ),
  leq(
    "ushf-leq-sectional-conflict",
    "Causation",
    "LEQ: Road to the Civil War",
    "Evaluate the extent to which the expansion of slavery into the western territories caused the sectional conflict between 1846 and 1861.",
    {
      thesis:
        "Example: argues that slavery’s expansion was the central cause of conflict, while weighing other factors such as economics, party collapse, or states’ rights.",
      context:
        "Examples: territorial gains from the Mexican–American War, the Missouri Compromise, Manifest Destiny, differing Northern and Southern economies.",
      evidence: [
        "Examples: the Wilmot Proviso, the Compromise of 1850 and Fugitive Slave Act, the Kansas–Nebraska Act, Bleeding Kansas.",
        "Examples: the Dred Scott decision, the Lincoln–Douglas debates, John Brown’s raid, the election of 1860 and secession.",
      ],
      reasoning:
        "Examples: explains how each territorial dispute intensified distrust and destroyed compromise.",
      complex:
        "Examples: considers nativism, the collapse of the Whig Party and rise of the Republicans, economic differences, and states’ rights, and explains why the slavery question made these factors more important.",
    },
    {
      thesis:
        "The expansion of slavery into the territories was the main cause of sectional conflict because every new territorial question forced the nation to decide whether slavery would spread, destroying compromises and the national parties that supported them, although economic and political changes intensified the divide.",
      context:
        "The Mexican Cession of 1848 added enormous territory, reopening the question settled earlier by the Missouri Compromise, at a time when Northern and Southern economies and populations were diverging.",
      evidence:
        "The Wilmot Proviso, though never enacted, divided Congress along sectional lines. The Compromise of 1850 included a harsh Fugitive Slave Act that angered the North, and the Kansas–Nebraska Act of 1854 repealed the Missouri Compromise line and led to violence in Kansas. The Dred Scott decision of 1857 denied Congress power to bar slavery from territories, and Lincoln’s election in 1860 triggered Southern secession.",
      analysis:
        "Each territorial dispute eroded trust and removed room for compromise, which produced the cause-and-effect chain leading to secession. Other factors mattered: the Whig Party collapsed and the Republican Party formed around opposition to slavery’s spread, while economic differences and appeals to states’ rights gave Southern leaders arguments. However, these factors were bound to the issue of slavery’s extension, so it remained the central cause.",
    },
  ),
  leq(
    "ushf-leq-reconstruction",
    "Continuity and change over time",
    "LEQ: Reconstruction and its limits",
    "Evaluate the extent to which Reconstruction (1865–1877) changed the political, economic, and social position of African Americans in the South.",
    {
      thesis:
        "Example: argues that Reconstruction brought significant legal and political change but left economic dependence and ended with the return of white control.",
      context:
        "Examples: the end of the Civil War and emancipation, Presidential Reconstruction, the Freedmen’s Bureau, the political conflict between Johnson and Congress.",
      evidence: [
        "Examples: the Thirteenth, Fourteenth, and Fifteenth Amendments; the Freedmen’s Bureau; Black officeholders such as Hiram Revels; Black churches and schools.",
        "Examples: Black Codes, sharecropping, the Ku Klux Klan, the Compromise of 1877, Redeemer governments.",
      ],
      reasoning:
        "Examples: compares the position of African Americans in 1865 with 1877 and identifies what changed and what persisted.",
      complex:
        "Examples: shows that political gains were not matched by land redistribution, or that the amendments later served as the basis for twentieth-century civil rights.",
    },
    {
      thesis:
        "Reconstruction produced real legal, political, and social change for African Americans by ending slavery and bringing them citizenship, votes, and institutions, but it left them economically dependent and ended with the return of white rule, so the change was significant yet incomplete.",
      context:
        "Emancipation at the end of the Civil War left four million formerly enslaved people free but without land or political rights, and Congress clashed with President Johnson over how to rebuild the South.",
      evidence:
        "The Thirteenth, Fourteenth, and Fifteenth Amendments ended slavery, defined citizenship and equal protection, and protected voting rights, while African Americans such as Hiram Revels held office and built churches and schools with help from the Freedmen’s Bureau. But Black Codes restricted freedpeople, sharecropping tied many to debt, and the Ku Klux Klan used terror, and the Compromise of 1877 ended federal enforcement.",
      analysis:
        "Compared with 1865, African Americans in 1877 had legal freedom, political experience, and independent institutions, which were major changes. Yet continuity in landownership and white economic power meant most remained poor and dependent, and Redeemer governments soon reversed political gains. The amendments, however, remained in the Constitution and later became the foundation for civil rights movements, showing that Reconstruction’s changes were limited at the time but lasting in principle.",
    },
  ),
  leq(
    "ushf-leq-industrial-workers",
    "Continuity and change over time",
    "LEQ: Industrialization and workers",
    "Evaluate the extent to which industrialization changed the lives of American workers between 1870 and 1900.",
    {
      thesis:
        "Example: argues that industrialization changed the nature of work and led to labor organization, while many workers, especially women and farmers, faced continuities in hardship.",
      context:
        "Examples: the growth of railroads and steel, large corporations and trusts, mass immigration and urbanization after the Civil War.",
      evidence: [
        "Examples: factory work and the division of labor, long hours and unsafe conditions, tenement housing, child labor.",
        "Examples: the Knights of Labor, the American Federation of Labor, the Haymarket affair, the Homestead and Pullman strikes.",
      ],
      reasoning:
        "Examples: compares work and daily life before and after industrialization, identifying changes and continuities.",
      complex:
        "Examples: shows variation by gender, race, and region, or notes that many workers remained in agriculture or domestic service and that unions won few lasting gains before 1900.",
    },
    {
      thesis:
        "Industrialization changed workers’ lives by moving them into large factories with long hours, low pay, and little control, and it prompted the growth of labor organizations, though it left continuities for farm laborers and domestic workers and unions won few lasting gains by 1900.",
      context:
        "After the Civil War, railroads and steel created national markets and giant corporations, while millions of immigrants and rural migrants crowded into cities looking for jobs.",
      evidence:
        "Factory owners divided tasks so unskilled workers could be paid little, and workers faced dangerous machinery, long hours, and child labor while living in crowded tenements. Workers responded by joining the Knights of Labor and the American Federation of Labor and striking at Haymarket in 1886, Homestead in 1892, and Pullman in 1894, which were often broken by troops or court orders.",
      analysis:
        "Before industrialization, many craftsmen and farmers controlled the pace of their own work, whereas factory labor imposed discipline set by owners, which was a major change. Yet continuity persisted: many Americans, including most African Americans in the South and many women, remained farm laborers or domestic servants, and employers’ power over workers stayed strong because unions lacked legal protection.",
    },
  ),
  leq(
    "ushf-leq-progressive-reform",
    "Causation",
    "LEQ: Progressive Era reform",
    "Evaluate the extent to which Progressive reformers succeeded in addressing the problems of industrial society between 1900 and 1920.",
    {
      thesis:
        "Example: argues that Progressives achieved significant regulatory and political reforms but failed to address racial inequality and left some problems unresolved.",
      context:
        "Examples: the problems of the Gilded Age (corruption, monopolies, urban poverty), the work of muckrakers and the settlement house movement.",
      evidence: [
        "Examples: the Pure Food and Drug Act and Meat Inspection Act, trust-busting, the Federal Reserve Act, the FTC and Clayton Act.",
        "Examples: the Sixteenth through Nineteenth Amendments, direct primaries, initiative and referendum, state labor laws, settlement houses.",
      ],
      reasoning:
        "Examples: evaluates the effects of reforms by comparing the results with their goals.",
      complex:
        "Examples: shows that reforms often favored the middle class, ignored African Americans and immigrants, or encouraged restrictive measures such as Prohibition and immigration limits.",
    },
    {
      thesis:
        "Progressive reformers succeeded in building a regulatory government and expanding democracy, but their reforms left industrial power largely intact and ignored or even reinforced racial and class inequality.",
      context:
        "By 1900, rapid industrialization had produced monopolies, political machines, unsafe workplaces, and crowded cities, which muckrakers and settlement workers such as Jane Addams brought to public attention.",
      evidence:
        "Congress passed the Pure Food and Drug Act and the Meat Inspection Act in 1906, the Clayton Act and Federal Trade Commission in 1914, and the Federal Reserve Act in 1913. Amendments adopted the income tax, direct election of senators, Prohibition, and women’s suffrage, and states passed direct primaries and workplace laws.",
      analysis:
        "These reforms achieved their goals of regulating industry and widening democracy, which makes the movement a success judged by its aims. However, the Progressives focused on middle-class concerns, accepted segregation under Wilson, and supported Prohibition and immigration limits that targeted immigrants, so they did not address many of the problems of the poor and minorities. Therefore the movement’s success was substantial but selective.",
    },
  ),
  leq(
    "ushf-leq-wwii-home-front",
    "Continuity and change over time",
    "LEQ: World War II and American society",
    "Evaluate the extent to which World War II changed the lives of women and African Americans in the United States between 1941 and 1950.",
    {
      thesis:
        "Example: argues that the war created new economic and political opportunities that began long-term change while postwar pressures limited many of those gains.",
      context:
        "Examples: the Great Depression’s effects, labor shortages from wartime mobilization, discrimination in defense industries and the armed forces.",
      evidence: [
        "Examples: women entering war industries, Executive Order 8802 and the Fair Employment Practices Committee, the Double V campaign, the migration of Black Americans to defense centers.",
        "Examples: the Detroit riot of 1943, postwar layoffs of women, the GI Bill’s uneven benefits, Truman’s Executive Order 9981 in 1948.",
      ],
      reasoning:
        "Examples: compares conditions before the war with those afterward, identifying both change and continuity.",
      complex:
        "Examples: shows that women’s work changed but domestic ideals returned after the war, or that wartime activism by African Americans laid the foundation for later civil rights efforts.",
    },
    {
      thesis:
        "World War II changed the lives of women and African Americans by opening jobs and strengthening demands for equality, but postwar social expectations and discrimination limited those gains, so the war was more a beginning than a transformation.",
      context:
        "After a decade of depression, mobilization created labor shortages and demand for workers, while the nation fought fascism abroad but kept segregation and discrimination at home.",
      evidence:
        "Millions of women took jobs in defense plants, and A. Philip Randolph’s March on Washington threat won Executive Order 8802, barring discrimination in defense industries. African Americans launched the Double V campaign and migrated to cities with war jobs, but they faced violence such as the Detroit riot of 1943. After the war, many women were pushed out of industry, the GI Bill’s benefits were unevenly available to Black veterans, and in 1948 Truman ordered the integration of the armed forces.",
      analysis:
        "Compared with 1941, women had experience in industrial work and African Americans had stronger organizations and national attention, which were real changes. However, postwar culture stressed domestic roles for women, and Black veterans still faced segregation, so continuity limited the change. The wartime activism nevertheless prepared the ground for the civil rights movement and the later women’s movement.",
    },
  ),
  leq(
    "ushf-leq-cold-war-domestic",
    "Causation",
    "LEQ: The Cold War at home",
    "Evaluate the extent to which the Cold War shaped American domestic life between 1947 and 1963.",
    {
      thesis:
        "Example: argues that the Cold War shaped politics, the economy, education, and civil rights, while other forces such as postwar prosperity also mattered.",
      context:
        "Examples: the end of World War II, the Soviet Union’s emergence as a rival, the atomic bomb and the spread of communism in Eastern Europe and China.",
      evidence: [
        "Examples: the Loyalty Program, HUAC, McCarthyism, the Smith Act trials, defense spending, civil defense drills.",
        "Examples: the Interstate Highway Act of 1956 (justified by defense), the National Defense Education Act of 1958, the space race, civil rights as a Cold War image problem.",
      ],
      reasoning:
        "Examples: explains how Cold War fears caused specific changes in politics, the economy, and culture.",
      complex:
        "Examples: considers that postwar prosperity, the baby boom, suburbanization, and the civil rights movement had causes independent of the Cold War, or that anticommunism limited as well as expanded reform.",
    },
    {
      thesis:
        "The Cold War strongly shaped American domestic life by fueling anticommunist politics, a permanent defense economy, and federal investment in education and infrastructure, although prosperity and the civil rights movement had causes beyond it.",
      context:
        "After World War II, the Soviet Union’s control of Eastern Europe, the Soviet atomic bomb, and the communist victory in China made many Americans fear communist expansion and subversion.",
      evidence:
        "Truman’s loyalty program, the HUAC hearings, and Senator McCarthy’s accusations produced a Red Scare that ruined careers. Defense spending stayed high, the Interstate Highway Act of 1956 was justified partly for defense, and after Sputnik in 1957 Congress passed the National Defense Education Act. Civil rights advocates and leaders also argued that segregation hurt America’s image in the competition for world opinion.",
      analysis:
        "Cold War fears caused anticommunist repression and made defense and science priorities for the federal government, shaping the economy and schools. Yet other forces mattered: postwar prosperity and the baby boom produced suburbs and consumerism, and the civil rights movement grew from Black activism over decades, with the Cold War only adding pressure. So the Cold War was a major but not sole influence.",
    },
  ),
];

export const US_HISTORY_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [...SHORT_ANSWER, ...DOCUMENT_BASED, ...LONG_ESSAY],
  frqTemplates: [],
};
