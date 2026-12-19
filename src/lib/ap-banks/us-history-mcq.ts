import type { ApBank } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP U.S. History Section I, Part A: 55 stimulus-based multiple-choice questions in sets of 3-4.
 * Every set shares one source (a public-domain primary source, a US government document, or a
 * short secondary-style summary written for Preplira) and covers the nine CED periods. Items test
 * the CED reasoning skills: sourcing and situation, claims and evidence, contextualization,
 * causation, comparison, and continuity and change. Wrong choices are real history that does not
 * fit the source.
 */

type Q = [skill: string, prompt: string, key: string, w1: string, w2: string, w3: string, why: string];
type Item = Omit<TrackQuestion, "id"> & { id: string };

let placed = 0;
/** Shorter wording for answer keys, so the key is not routinely the longest choice. */
const K: Record<string, string> = {
  "ush-columbus-1492-1": "He wrote for monarchs who funded the voyage and wanted labor and converts.",
  "ush-columbus-1492-2": "Rivalry among monarchies for trade, plus Catholic expansion after the Reconquista.",
  "ush-columbus-1492-3": "The encomienda, giving colonists Indigenous labor in return for religious instruction.",
  "ush-exchange-1": "Diseases traveled along trade routes ahead of European settlers.",
  "ush-exchange-2": "Population growth that expanded labor and trade networks across the Atlantic.",
  "ush-exchange-3": "Expansion of the transatlantic slave trade.",
  "ush-mayflower-1620-1": "They landed outside their patent’s territory and needed a framework of authority.",
  "ush-winthrop-1630-1": "unify the colonists around shared obligations and religious purpose.",
  "ush-winthrop-1630-3": "A belief in a special American mission to be a model for others.",
  "ush-edwards-1741-1": "The Great Awakening, a revival stressing emotional conversion.",
  "ush-edwards-1741-2": "Divisions among congregations and challenges to established ministers.",
  "ush-edwards-1741-3": "Benjamin Franklin, who stressed reason and natural law as guides to conduct.",
  "ush-equiano-1789-1": "persuading British readers to oppose the slave trade.",
  "ush-equiano-1789-2": "Growth of plantation agriculture producing tobacco, sugar and rice.",
  "ush-equiano-1789-3": "A law banned importation in 1808, though the domestic slave trade continued.",
  "ush-paine-1776-1": "persuade ordinary colonists to support independence.",
  "ush-paine-1776-2": "British taxes imposed after 1763 without colonial representation.",
  "ush-paine-1776-3": "It feared concentrated power but built a stronger, divided national government.",
  "ush-federalist10-1787-1": "A large republic with many interests hinders domination by one faction.",
  "ush-federalist10-1787-3": "Shays’ Rebellion and state debt disputes in the 1780s.",
  "ush-farewell-1796-1": "Avoiding entanglement in European conflicts.",
  "ush-farewell-1796-2": "Pressure to side with Britain or France in Europe’s wars.",
  "ush-northwest-1787-1": "created a path from territory to statehood.",
  "ush-northwest-1787-2": "The Wilmot Proviso of 1846",
  "ush-northwest-1787-3": "A republic needs an educated and virtuous citizenry.",
  "ush-monroe-1823-1": "Latin American independence and fear of European recolonization.",
  "ush-monroe-1823-2": "British naval power, serving British trade, deterred Europe.",
  "ush-jackson-1832-1": "Jackson portrayed the Bank as a tool of privileged wealth.",
  "ush-jackson-1832-2": "Expansion of the electorate for white men.",
  "ush-jackson-1832-3": "The Whigs, who backed federal economic development and criticized executive power.",
  "ush-worcester-1832-1": "The federal government, not the states, governs relations with tribes.",
  "ush-worcester-1832-2": "Jackson did not enforce the decision and pursued removal.",
  "ush-worcester-1832-3": "the spread of cotton farming and land hunger.",
  "ush-sentiments-1848-1": "show that women lacked rights the founding ideals promised.",
  "ush-sentiments-1848-2": "abolitionism and other reform movements.",
  "ush-sentiments-1848-3": "The Nineteenth Amendment, ratified in 1920.",
  "ush-osullivan-1845-1": "a providential justification for continental expansion.",
  "ush-osullivan-1845-3": "The Mexican Cession reopened the slavery extension debate.",
  "ush-douglass-1852-1": "use the nation’s celebration of liberty to expose slavery.",
  "ush-douglass-1852-2": "The Fugitive Slave Act of 1850",
  "ush-douglass-1852-3": "came to see the Constitution as an antislavery document.",
  "ush-stephens-1861-1": "Confederate leaders named slavery as their government’s foundation.",
  "ush-stephens-1861-2": "reflected the official outlook of the new government.",
  "ush-lincoln-1865-3": "set a conciliatory tone for reunion.",
  "ush-fourteenth-1868-1": "To reverse Dred Scott on citizenship.",
  "ush-fourteenth-1868-2": "Black Codes limiting the rights of freed people.",
  "ush-fourteenth-1868-3": "Court decisions narrowed federal enforcement and let segregation stand.",
  "ush-carnegie-1889-1": "The wealthy should use fortunes for the public good.",
  "ush-carnegie-1889-2": "Populists, who blamed industrial wealth on exploited workers.",
  "ush-carnegie-1889-3": "rapid industrialization that produced vast fortunes.",
  "ush-omaha-1892-1": "farmers’ distress over prices, debt and railroad rates.",
  "ush-omaha-1892-2": "rally farmers and laborers by dramatizing corruption.",
  "ush-omaha-1892-3": "Ideas like the income tax and direct election of senators later passed.",
  "ush-turner-1893-1": "westward settlement on free land shaped American democracy.",
  "ush-turner-1893-3": "It ignored Native peoples and the federal role in settlement.",
  "ush-plessy-1896-1": "Separation alone does not imply inferiority.",
  "ush-plessy-1896-2": "The dissent insisted on equality before the law; the majority stressed social perception.",
  "ush-plessy-1896-3": "Legal cover for Jim Crow laws until Brown.",
  "ush-corollary-1904-1": "It claimed a US right to intervene, not just warn Europe off.",
  "ush-corollary-1904-2": "US control of Dominican customs in 1905 to pay creditors.",
  "ush-corollary-1904-3": "America’s new imperial role after 1898.",
  "ush-1924-immigration-3": "They favored northern and western Europeans.",
  "ush-wilson-1917-3": "Laws restricted criticism of the war effort.",
  "ush-fdr-1933-2": "Roosevelt backed broad federal action; Hoover relied on voluntarism.",
  "ush-fdr-1933-3": "Lasting programs such as Social Security.",
  "ush-fourfreedoms-1941-2": "Liberty widened to include economic security.",
  "ush-fourfreedoms-1941-3": "America First, which opposed involvement in the war.",
  "ush-korematsu-1944-2": "Anti-Asian prejudice on the West Coast.",
  "ush-korematsu-1944-3": "The Civil Liberties Act of 1988.",
  "ush-truman-1947-1": "Britain’s withdrawal from Greece and Turkey.",
  "ush-truman-1947-2": "containing Soviet influence.",
  "ush-truman-1947-3": "The Marshall Plan.",
  "ush-brown-1954-1": "evidence that segregation harmed Black children.",
  "ush-brown-1954-2": "the NAACP’s legal campaign against segregation.",
  "ush-brown-1954-3": "Massive resistance, as at Little Rock in 1957.",
  "ush-eisenhower-1961-1": "the Cold War, which sustained a large defense industry.",
  "ush-eisenhower-1961-2": "was a former general who oversaw defense growth.",
  "ush-tonkin-1964-1": "gave the President broad war powers without a declaration.",
  "ush-tonkin-1964-2": "The War Powers Resolution of 1973.",
  "ush-tonkin-1964-3": "The domino theory about communism spreading.",
  "ush-civilrights-1964-3": "reached private businesses open to the public.",
  "ush-reagan-1981-2": "The Economic Recovery Tax Act of 1981.",
  "ush-reagan-1981-3": "Reagan sought a smaller federal role; Roosevelt expanded it.",
  "ush-clinton-1996-2": "The 1996 welfare reform act.",
  "ush-nafta-1993-2": "Factories moving to Mexico.",
};


/** Builds one stimulus set. The key rotates through the four positions. */
function set(p: TrackPassage, qs: Q[]): Item[] {
  return qs.map(([skill, prompt, key, w1, w2, w3, why], i) => {
    const at = (placed++ + i) % 4;
    const choices = [w1, w2, w3];
    const id = `${p.id}-${i + 1}`;
    const keyText = K[id] ?? key;
    choices.splice(at, 0, keyText);
    return { id, skill, prompt, choices, answer: at, explanation: why, passage: p };
  });
}

const SOURCE_NOTE = "Excerpt, abridged; spelling and punctuation modernized where noted.";

// ---------------------------------------------------------------- Period 1 (1491-1607)

const columbus: TrackPassage = {
  id: "ush-columbus-1492",
  title: "Christopher Columbus, ship's journal, October 1492",
  intro: "Written during his first voyage for the Spanish monarchs. Nineteenth-century English translation, abridged.",
  paragraphs: [
    "“They ought to be good servants and of quick intelligence, for I observe that they say very quickly whatever is said to them; and I believe that they would easily be made Christians, as it appeared to me that they had no religion.”",
  ],
};

const exchange: TrackPassage = {
  id: "ush-exchange",
  title: "The Columbian Exchange (secondary-style summary written for Preplira)",
  paragraphs: [
    "After 1492, plants, animals and diseases crossed the Atlantic in both directions. Maize, potatoes and manioc spread to Europe, Africa and Asia, where they supported larger populations; horses, cattle, sugar cane and wheat arrived in the Americas. Smallpox and measles, to which Indigenous Americans had no prior immunity, killed very large shares of the population in the Caribbean and on the mainland, often before sustained contact with Europeans reached the interior.",
  ],
};

// ---------------------------------------------------------------- Period 2 (1607-1754)

const mayflower: TrackPassage = {
  id: "ush-mayflower-1620",
  title: "The Mayflower Compact, 1620",
  intro: "Signed by adult men aboard the Mayflower before landing at Cape Cod. " + SOURCE_NOTE,
  paragraphs: [
    "“Having undertaken, for the glory of God, and advancement of the Christian faith, and honor of our king and country, a voyage to plant the first colony in the northern parts of Virginia; do by these presents solemnly and mutually in the presence of God and one another, covenant and combine ourselves together into a civil body politic, for our better ordering and preservation and furtherance of the ends aforesaid.”",
  ],
};

const winthrop: TrackPassage = {
  id: "ush-winthrop-1630",
  title: "John Winthrop, “A Model of Christian Charity,” 1630",
  intro: "A lay sermon written during the voyage of the Massachusetts Bay colonists. " + SOURCE_NOTE,
  paragraphs: [
    "“We must be knit together in this work as one man. We must entertain each other in brotherly affection. We must be willing to abridge ourselves of our superfluities, for the supply of others’ necessities. … For we must consider that we shall be as a city upon a hill. The eyes of all people are upon us.”",
  ],
};

const edwards: TrackPassage = {
  id: "ush-edwards-1741",
  title: "Jonathan Edwards, “Sinners in the Hands of an Angry God,” 1741",
  intro: "Preached to a congregation in Enfield, Connecticut. " + SOURCE_NOTE,
  paragraphs: [
    "“The God that holds you over the pit of hell, much as one holds a spider, or some loathsome insect, over the fire, abhors you, and is dreadfully provoked. … You hang by a slender thread, with the flames of divine wrath flashing about it.”",
  ],
};

const equiano: TrackPassage = {
  id: "ush-equiano-1789",
  title: "Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano, 1789",
  intro: "A formerly enslaved author describing his voyage across the Atlantic as a boy. Published in London.",
  paragraphs: [
    "“I was soon put down under the decks, and there I received such a salutation in my nostrils as I had never experienced in my life: with this, and the loudness of the noise, I became so sick and low that I was not able to eat, nor had I the least desire to taste any thing.”",
  ],
};

// ---------------------------------------------------------------- Period 3 (1754-1800)

const paine: TrackPassage = {
  id: "ush-paine-1776",
  title: "Thomas Paine, Common Sense, 1776",
  intro: "A pamphlet published in Philadelphia in January 1776.",
  paragraphs: [
    "“Society in every state is a blessing, but government, even in its best state, is but a necessary evil; in its worst state an intolerable one. … Government, like dress, is the badge of lost innocence; the palaces of kings are built on the ruins of the bowers of paradise.”",
  ],
};

const federalist: TrackPassage = {
  id: "ush-federalist10-1787",
  title: "James Madison, Federalist No. 10, 1787",
  intro: "A newspaper essay published in New York under the pen name “Publius.”",
  paragraphs: [
    "“Among the numerous advantages promised by a well-constructed Union, none deserves to be more accurately developed than its tendency to break and control the violence of faction. … Liberty is to faction what air is to fire, an aliment without which it instantly expires.”",
  ],
};

const farewell: TrackPassage = {
  id: "ush-farewell-1796",
  title: "George Washington, Farewell Address, 1796",
  intro: "Published in a Philadelphia newspaper at the end of his presidency.",
  paragraphs: [
    "“The great rule of conduct for us in regard to foreign nations is, in extending our commercial relations, to have with them as little political connection as possible. … It is our true policy to steer clear of permanent alliances with any portion of the foreign world.”",
  ],
};

const northwest: TrackPassage = {
  id: "ush-northwest-1787",
  title: "The Northwest Ordinance, 1787",
  intro: "Passed by the Confederation Congress to govern land north of the Ohio River.",
  paragraphs: [
    "“Religion, morality, and knowledge, being necessary to good government and the happiness of mankind, schools and the means of education shall forever be encouraged.”",
    "“There shall be neither slavery nor involuntary servitude in the said territory, otherwise than in the punishment of crimes whereof the party shall have been duly convicted.”",
  ],
};

// ---------------------------------------------------------------- Period 4 (1800-1848)

const monroe: TrackPassage = {
  id: "ush-monroe-1823",
  title: "President James Monroe, annual message to Congress, 1823",
  paragraphs: [
    "“The American continents, by the free and independent condition which they have assumed and maintain, are henceforth not to be considered as subjects for future colonization by any European powers. … We should consider any attempt on their part to extend their system to any portion of this hemisphere as dangerous to our peace and safety.”",
  ],
};

const jackson: TrackPassage = {
  id: "ush-jackson-1832",
  title: "President Andrew Jackson, veto message on the Bank of the United States, 1832",
  paragraphs: [
    "“It is to be regretted that the rich and powerful too often bend the acts of government to their selfish purposes. … When the laws undertake to add to these natural and just advantages artificial distinctions, to grant titles, gratuities, and exclusive privileges, to make the rich richer and the potent more powerful, the humble members of society—the farmers, mechanics, and laborers—… have a right to complain of the injustice of their Government.”",
  ],
};

const worcester: TrackPassage = {
  id: "ush-worcester-1832",
  title: "Chief Justice John Marshall, opinion in Worcester v. Georgia, 1832",
  paragraphs: [
    "“The Cherokee nation, then, is a distinct community, occupying its own territory, with boundaries accurately described, in which the laws of Georgia can have no force, and which the citizens of Georgia have no right to enter, but with the assent of the Cherokees themselves or in conformity with treaties, and with the acts of Congress.”",
  ],
};

const sentiments: TrackPassage = {
  id: "ush-sentiments-1848",
  title: "Declaration of Sentiments, Seneca Falls Convention, 1848",
  paragraphs: [
    "“We hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness. … The history of mankind is a history of repeated injuries and usurpations on the part of man toward woman, having in direct object the establishment of an absolute tyranny over her.”",
  ],
};

// ---------------------------------------------------------------- Period 5 (1844-1877)

const osullivan: TrackPassage = {
  id: "ush-osullivan-1845",
  title: "John L. O’Sullivan, editorial in the United States Magazine and Democratic Review, 1845",
  intro: "Written as the United States debated the annexation of Texas.",
  paragraphs: [
    "“Other nations have undertaken to intrude themselves … in a spirit of hostile interference against us, for the avowed object of thwarting our policy and hampering our power. … It is our manifest destiny to overspread the continent allotted by Providence for the free development of our yearly multiplying millions.”",
  ],
};

const douglass: TrackPassage = {
  id: "ush-douglass-1852",
  title: "Frederick Douglass, speech at Rochester, New York, July 5, 1852",
  intro: "Delivered to an audience organized by a local antislavery society.",
  paragraphs: [
    "“This Fourth of July is yours, not mine. You may rejoice, I must mourn. … What, to the American slave, is your Fourth of July? I answer: a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim.”",
  ],
};

const stephens: TrackPassage = {
  id: "ush-stephens-1861",
  title: "Alexander H. Stephens, speech in Savannah, Georgia, March 1861",
  intro: "Stephens was Vice President of the newly formed Confederate States of America.",
  paragraphs: [
    "“The new constitution has put at rest, forever, all the agitating questions relating to our peculiar institution—African slavery as it exists amongst us—the proper status of the negro in our form of civilization. … Our new government is founded upon exactly the opposite idea; its foundations are laid, its cornerstone rests, upon the great truth that the negro is not equal to the white man; that slavery—subordination to the superior race—is his natural and normal condition.”",
  ],
};

const lincoln: TrackPassage = {
  id: "ush-lincoln-1865",
  title: "President Abraham Lincoln, Second Inaugural Address, March 1865",
  paragraphs: [
    "“One-eighth of the whole population were colored slaves, not distributed generally over the Union, but localized in the southern part of it. These slaves constituted a peculiar and powerful interest. All knew that this interest was, somehow, the cause of the war. … With malice toward none, with charity for all, with firmness in the right as God gives us to see the right, let us strive on to finish the work we are in, to bind up the nation’s wounds.”",
  ],
};

const fourteenth: TrackPassage = {
  id: "ush-fourteenth-1868",
  title: "Fourteenth Amendment to the Constitution, Section 1, 1868",
  paragraphs: [
    "“All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.”",
  ],
};

// ---------------------------------------------------------------- Period 6 (1865-1898)

const carnegie: TrackPassage = {
  id: "ush-carnegie-1889",
  title: "Andrew Carnegie, “Wealth,” North American Review, 1889",
  intro: "Carnegie was a steel manufacturer. The essay is later known as “The Gospel of Wealth.”",
  paragraphs: [
    "“The problem of our age is the proper administration of wealth, so that the ties of brotherhood may still bind together the rich and poor in harmonious relationship. … The man who dies thus rich dies disgraced.”",
  ],
};

const omaha: TrackPassage = {
  id: "ush-omaha-1892",
  title: "Preamble to the Omaha Platform of the People’s (Populist) Party, 1892",
  paragraphs: [
    "“We meet in the midst of a nation brought to the verge of moral, political, and material ruin. Corruption dominates the ballot-box, the Legislatures, the Congress, and touches even the ermine of the bench. … The fruits of the toil of millions are badly stolen to build up colossal fortunes for a few.”",
  ],
};

const turner: TrackPassage = {
  id: "ush-turner-1893",
  title: "Frederick Jackson Turner, “The Significance of the Frontier in American History,” 1893",
  intro: "Read at a meeting of the American Historical Association in Chicago, three years after the Census Bureau reported that a continuous frontier line no longer existed.",
  paragraphs: [
    "“The existence of an area of free land, its continuous recession, and the advance of American settlement westward, explain American development. … The frontier is the line of most rapid and effective Americanization.”",
  ],
};

const plessy: TrackPassage = {
  id: "ush-plessy-1896",
  title: "Plessy v. Ferguson, 1896",
  paragraphs: [
    "Majority opinion (Justice Henry Brown): “We consider the underlying fallacy of the plaintiff’s argument to consist in the assumption that the enforced separation of the two races stamps the colored race with a badge of inferiority. If this be so, it is not by reason of anything found in the act, but solely because the colored race chooses to put that construction upon it.”",
    "Dissent (Justice John Marshall Harlan): “Our Constitution is color-blind, and neither knows nor tolerates classes among citizens. In respect of civil rights, all citizens are equal before the law.”",
  ],
};

// ---------------------------------------------------------------- Period 7 (1890-1945)

const rooseveltCorollary: TrackPassage = {
  id: "ush-corollary-1904",
  title: "President Theodore Roosevelt, annual message to Congress, 1904",
  paragraphs: [
    "“Chronic wrongdoing, or an impotence which results in a general loosening of the ties of civilized society, may in America, as elsewhere, ultimately require intervention by some civilized nation, and in the Western Hemisphere the adherence of the United States to the Monroe Doctrine may force the United States, however reluctantly, in flagrant cases of such wrongdoing or impotence, to the exercise of an international police power.”",
  ],
};

const twenties: TrackPassage = {
  id: "ush-1924-immigration",
  title: "The Immigration Act of 1924 (secondary-style summary written for Preplira)",
  paragraphs: [
    "In 1924 Congress limited annual immigration from each European country to two percent of the number of that nationality living in the United States in 1890, and it barred almost all immigration from Asia. Because the 1890 census predated most arrivals from southern and eastern Europe, the quotas sharply favored northern and western Europeans. Immigration from Canada and Latin America was not subject to the quotas.",
  ],
};

const wilson: TrackPassage = {
  id: "ush-wilson-1917",
  title: "President Woodrow Wilson, address to Congress asking for a declaration of war, April 2, 1917",
  paragraphs: [
    "“The present German submarine warfare against commerce is a warfare against mankind. … The world must be made safe for democracy. Its peace must be planted upon the tested foundations of political liberty. We have no selfish ends to serve. We desire no conquest, no dominion.”",
  ],
};

const fdr1933: TrackPassage = {
  id: "ush-fdr-1933",
  title: "President Franklin D. Roosevelt, First Inaugural Address, March 4, 1933",
  paragraphs: [
    "“This great Nation will endure as it has endured, will revive and will prosper. So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance. … Our greatest primary task is to put people to work.”",
  ],
};

const fourFreedoms: TrackPassage = {
  id: "ush-fourfreedoms-1941",
  title: "President Franklin D. Roosevelt, annual message to Congress, January 6, 1941",
  paragraphs: [
    "“In the future days, which we seek to make secure, we look forward to a world founded upon four essential human freedoms. The first is freedom of speech and expression—everywhere in the world. The second is freedom of every person to worship God in his own way—everywhere in the world. The third is freedom from want. … The fourth is freedom from fear.”",
  ],
};

const korematsu: TrackPassage = {
  id: "ush-korematsu-1944",
  title: "Justice Hugo Black, majority opinion in Korematsu v. United States, 1944",
  paragraphs: [
    "“Compulsory exclusion of large groups of citizens from their homes, except under circumstances of direst emergency and peril, is inconsistent with our basic governmental institutions. But when under conditions of modern warfare our shores are threatened by hostile forces, the power to protect must be commensurate with the threatened danger.”",
  ],
};

// ---------------------------------------------------------------- Period 8 (1945-1980)

const truman: TrackPassage = {
  id: "ush-truman-1947",
  title: "President Harry S. Truman, address to Congress, March 12, 1947",
  paragraphs: [
    "“I believe that it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures. I believe that we must assist free peoples to work out their own destinies in their own way. I believe that our help should be primarily through economic and financial aid which is essential to economic stability and orderly political processes.”",
  ],
};

const brown: TrackPassage = {
  id: "ush-brown-1954",
  title: "Chief Justice Earl Warren, opinion in Brown v. Board of Education, 1954",
  paragraphs: [
    "“We conclude that in the field of public education the doctrine of ‘separate but equal’ has no place. Separate educational facilities are inherently unequal. Therefore, we hold that the plaintiffs and others similarly situated for whom the actions have been brought are, by reason of the segregation complained of, deprived of the equal protection of the laws guaranteed by the Fourteenth Amendment.”",
  ],
};

const eisenhower: TrackPassage = {
  id: "ush-eisenhower-1961",
  title: "President Dwight D. Eisenhower, Farewell Address, January 17, 1961",
  paragraphs: [
    "“This conjunction of an immense military establishment and a large arms industry is new in the American experience. … In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.”",
  ],
};

const tonkin: TrackPassage = {
  id: "ush-tonkin-1964",
  title: "Joint Resolution of Congress (Gulf of Tonkin Resolution), August 1964",
  paragraphs: [
    "“Congress approves and supports the determination of the President, as Commander in Chief, to take all necessary measures to repel any armed attack against the forces of the United States and to prevent further aggression.”",
  ],
};

const civilRights: TrackPassage = {
  id: "ush-civilrights-1964",
  title: "Civil Rights Act of 1964, Title II, Section 201",
  paragraphs: [
    "“All persons shall be entitled to the full and equal enjoyment of the goods, services, facilities, privileges, advantages, and accommodations of any place of public accommodation, as defined in this section, without discrimination or segregation on the ground of race, color, religion, or national origin.”",
  ],
};

// ---------------------------------------------------------------- Period 9 (1980-present)

const reagan: TrackPassage = {
  id: "ush-reagan-1981",
  title: "President Ronald Reagan, First Inaugural Address, January 20, 1981",
  paragraphs: [
    "“In this present crisis, government is not the solution to our problem; government is the problem. … It is my intention to curb the size and influence of the Federal establishment and to demand recognition of the distinction between the powers granted to the Federal Government and those reserved to the States or to the people.”",
  ],
};

const clinton: TrackPassage = {
  id: "ush-clinton-1996",
  title: "President Bill Clinton, State of the Union Address, January 23, 1996",
  paragraphs: [
    "“We know big government does not have all the answers. We know there’s not a program for every problem. We have worked to give the American people a smaller, less bureaucratic government in Washington. And we have to give the American people one that lives within its means. The era of big government is over.”",
  ],
};

const nafta: TrackPassage = {
  id: "ush-nafta-1993",
  title: "The North American Free Trade Agreement (secondary-style summary written for Preplira)",
  paragraphs: [
    "The North American Free Trade Agreement, approved by Congress in 1993 and in force from 1994, removed most tariffs on goods moving among the United States, Canada and Mexico. Supporters, including President Bill Clinton and many Republicans in Congress, argued that larger markets would lower consumer prices and expand exports. Opponents, including many labor unions and some members of both parties, argued that manufacturers would move production to Mexico, where wages were lower.",
  ],
};

const bush: TrackPassage = {
  id: "ush-bush-2001",
  title: "President George W. Bush, address to a joint session of Congress, September 20, 2001",
  paragraphs: [
    "“Our war on terror begins with al Qaeda, but it does not end there. It will not end until every terrorist group of global reach has been found, stopped, and defeated. … Either you are with us, or you are with the terrorists.”",
  ],
};

// ---------------------------------------------------------------- Questions

export const US_HISTORY_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcqTemplates: [],
  mcq: [
    // ---- Period 1
    ...set(columbus, [
      [
        "Sourcing and situation",
        "Which of the following best explains why Columbus described the people he met in these terms?",
        "He was writing for monarchs who had financed the voyage and wanted evidence that the new lands offered labor and converts.",
        "He was preparing a guide for the islanders’ own leaders on how to negotiate with Spanish officials.",
        "He was warning the Spanish crown that the islanders were hostile and the voyage should not be repeated.",
        "He was arguing that the islanders already shared Spanish religious practices and needed no missionaries.",
        "A journal kept for the crown reflects what sponsors wanted to hear, so the remarks about servants and conversion serve the purpose of justifying further investment.",
      ],
      [
        "Contextualization",
        "Which of the following developments in Europe most directly encouraged Spanish sponsorship of voyages like this one?",
        "Rivalry among Atlantic monarchies for trade wealth, combined with the spread of Catholicism after the completion of the Reconquista.",
        "Demand by persecuted Protestants for a refuge from religious wars after the Reformation.",
        "A surplus of landless English farmers displaced by enclosure of common fields.",
        "Parliament’s repeal of the Navigation Acts, which opened the Atlantic to Spanish merchants.",
        "Spain emerged from the Reconquista in 1492 seeking trade routes and Christian converts; Protestant refugees, English enclosure and the Navigation Acts belong to other places or later times.",
      ],
      [
        "Continuity and change",
        "The attitude Columbus expresses toward the islanders most directly shaped which Spanish colonial institution?",
        "The encomienda, which gave colonists the right to Indigenous labor in exchange for supposed instruction in Christianity.",
        "The headright system, which gave land to settlers who paid for the passage of laborers.",
        "The Dominion of New England, which placed several colonies under a royal governor.",
        "The joint-stock company, which pooled investors’ funds for trading ventures in Virginia.",
        "Seeing the islanders as laborers and potential Christians underlay the encomienda; headrights, the Dominion and joint-stock companies were English institutions.",
      ],
    ]),
    ...set(exchange, [
      [
        "Causation",
        "Which of the following best explains why Indigenous populations sometimes declined steeply before Europeans reached the interior?",
        "Diseases moved along existing trade and travel routes ahead of European settlers.",
        "Spanish armies had already conquered every inland region by 1500.",
        "Indigenous communities abandoned farming after maize spread to Europe.",
        "European laws forbade Indigenous peoples from cultivating land near the coast.",
        "The passage says deaths came before sustained contact; infections spread person to person across Native networks, so the decline did not require conquest of the interior.",
      ],
      [
        "Continuity and change",
        "The movement of crops described in the passage most directly contributed to which development in the Atlantic world?",
        "Population growth in Europe, Africa and Asia that helped expand labor and trade networks across the Atlantic.",
        "A decline in demand for coerced labor in the Americas as new foods reduced profits.",
        "A decrease in European interest in the Americas once Old World crops proved unproductive there.",
        "The end of Indigenous farming in Mexico, which ended trade between the hemispheres.",
        "New American crops supported larger populations and more commerce; the other choices reverse that effect or invent a collapse of trade.",
      ],
      [
        "Developments and processes",
        "Which later development was most directly a response to the labor shortages caused by the population losses the passage describes?",
        "The expansion of the transatlantic slave trade to supply plantations in the Americas.",
        "The growth of town meetings in colonial New England.",
        "The religious revival known as the Great Awakening.",
        "The creation of the Freedmen’s Bureau after the Civil War.",
        "Planters and colonial authorities turned to enslaved Africans when Indigenous populations declined; town meetings, revivals and the Freedmen’s Bureau did not address labor supply in that way.",
      ],
    ]),

    // ---- Period 2
    ...set(mayflower, [
      [
        "Sourcing and situation",
        "Which of the following best explains why the signers wrote this agreement?",
        "They had landed outside the territory of their patent and needed a framework of authority for the new settlement.",
        "A royal governor had already been appointed, and the agreement was intended to limit his powers.",
        "They intended to declare independence from the English king before settling.",
        "Parliament required every colonial settlement to adopt a written compact before landing.",
        "The colonists landed north of their Virginia patent, so no existing charter governed them; they created an agreement among themselves while still professing loyalty to the king.",
      ],
      [
        "Claims and evidence",
        "Which of the following claims about colonial political culture is best supported by the passage?",
        "Colonists could found self-government on voluntary agreement while still acknowledging the monarch.",
        "Colonial settlers rejected monarchy and religion as bases for political authority.",
        "Colonial governments provided direct democracy for every adult resident, including servants and women.",
        "Church and state were being separated in the earliest colonial settlements.",
        "The text pairs consent among signers with honor to the king and the Christian faith; it says nothing about rejecting kings or including all residents.",
      ],
      [
        "Comparison",
        "Which later colonial document most resembles the Mayflower Compact in resting political authority on a voluntary agreement among colonists?",
        "The Fundamental Orders of Connecticut (1639)",
        "The Navigation Act of 1651",
        "The Proclamation of 1763",
        "The Stamp Act of 1765",
        "The Fundamental Orders were written by Connecticut settlers; the other three were imposed by English authorities.",
      ],
    ]),
    ...set(winthrop, [
      [
        "Sourcing and situation",
        "Winthrop most likely wrote this address in order to",
        "unify the colonists around shared obligations and a sense of religious purpose before settling.",
        "persuade Parliament to repeal laws against Puritan worship.",
        "announce the colony’s independence from the English crown.",
        "encourage the settlers to tolerate religious dissenters in the colony.",
        "Delivered on the voyage, the sermon urges mutual sacrifice and holds the colony up as an example; it is not addressed to Parliament and does not call for toleration.",
      ],
      [
        "Comparison",
        "Compared with the Quaker colony of Pennsylvania, the Massachusetts Bay Colony envisioned by Winthrop was more likely to",
        "seek a religiously uniform community organized around Puritan beliefs.",
        "welcome settlers of many faiths with guaranteed freedom of worship.",
        "base its economy on the export of tobacco grown by indentured servants.",
        "avoid close ties between church membership and political participation.",
        "Massachusetts Bay restricted voting to church members and punished dissenters; Pennsylvania under William Penn offered broad toleration.",
      ],
      [
        "Continuity and change",
        "The phrase “a city upon a hill” most directly anticipated which later theme in American political rhetoric?",
        "The belief that the United States has a special mission to serve as a model for other nations.",
        "The belief that the national government should avoid all foreign relationships.",
        "The belief that political authority comes only from established churches.",
        "The belief that economic equality should be guaranteed by law.",
        "Winthrop’s image of a community watched by the world was repeated by later leaders as a statement of American exceptionalism.",
      ],
    ]),
    ...set(edwards, [
      [
        "Developments and processes",
        "This sermon is most closely associated with which of the following developments?",
        "The Great Awakening, a revival that stressed emotional conversion and personal experience of faith.",
        "The Half-Way Covenant, which loosened requirements for church membership.",
        "The Salem witch trials, which ended with the colony’s charter being revoked.",
        "The Enlightenment, which stressed reason and natural law over divine judgment.",
        "Edwards was a leading preacher of the 1740s revival, which urged listeners to seek personal conversion.",
      ],
      [
        "Causation",
        "Which of the following was a long-term effect of the revivals led by preachers like Edwards?",
        "Divisions between “New Light” and “Old Light” congregations and a challenge to the authority of established ministers.",
        "A strengthened Church of England that gained members in every colony.",
        "A sharp decline in religious participation in New England.",
        "Passage of laws requiring every colonist to attend one official church.",
        "Revivals split congregations and encouraged ordinary people to question traditional clergy; they spread denominations rather than strengthening one church.",
      ],
      [
        "Comparison",
        "Which of the following colonial thinkers would most likely have disagreed with the emphasis of this sermon?",
        "Benjamin Franklin, who stressed reason, practical virtue and natural law as guides to conduct.",
        "John Winthrop, who held that God watches and judges the community’s behavior.",
        "George Whitefield, who preached to large crowds that sinners needed to be reborn.",
        "Anne Hutchinson, who taught that individuals could receive direct knowledge of divine grace.",
        "Franklin represented the Enlightenment emphasis on reason; Winthrop, Whitefield and Hutchinson all gave religious experience central importance.",
      ],
    ]),
    ...set(equiano, [
      [
        "Sourcing and situation",
        "Equiano’s decision to publish this account in London in 1789 most likely reflects his purpose of",
        "persuading British readers to oppose the slave trade by showing its human cost.",
        "advising ship owners on how to make slave voyages more profitable.",
        "recording West African history for Virginia planters.",
        "defending the slave trade as a path to Christian conversion.",
        "A formerly enslaved author describing the horror of the voyage to a British reading public was contributing to the abolitionist campaign.",
      ],
      [
        "Causation",
        "Which economic development created the demand for enslaved labor that the voyage described here served?",
        "The growth of labor-intensive plantation agriculture producing tobacco, sugar and rice for Atlantic markets.",
        "The spread of small family farms producing food for local consumption in New England.",
        "The expansion of factory textile production in northern cities.",
        "The development of the fur trade among Indigenous trappers in Canada.",
        "Plantation economies in the Caribbean and southern mainland colonies drove the demand for enslaved Africans.",
      ],
      [
        "Continuity and change",
        "Which of the following describes a later change in the slave trade involving the United States?",
        "A federal law took effect in 1808 banning further importation of enslaved people, though the domestic slave trade continued.",
        "The Emancipation Proclamation of 1863 ended the international slave trade.",
        "The Northwest Ordinance of 1787 ended slavery in every state.",
        "The Thirteenth Amendment in 1865 first prohibited the importation of enslaved Africans.",
        "The Constitution allowed Congress to ban importation after 1808, and Congress did, but slavery and the internal sale of people continued until the Civil War.",
      ],
    ]),

    // ---- Period 3
    ...set(paine, [
      [
        "Sourcing and situation",
        "The form and style of Common Sense suggest that Paine most likely intended to",
        "persuade ordinary colonists, in plain language, to support independence.",
        "advise members of Parliament on how to restore the empire’s unity.",
        "provide legal guidance for the drafting of state constitutions.",
        "present a scholarly argument to a small group of philosophers.",
        "A widely sold pamphlet written in direct language aimed at a broad public in early 1776 was meant to move colonists toward separation.",
      ],
      [
        "Causation",
        "Which of the following developments most directly made Paine’s argument persuasive to many colonists in 1776?",
        "British taxes and trade regulations imposed on the colonies after the Seven Years’ War without colonial representation in Parliament.",
        "The defeat of colonial militias in the French and Indian War.",
        "The Great Awakening’s division of congregations.",
        "Alexander Hamilton’s financial program, which assumed state debts.",
        "Colonial resentment of Parliament’s measures after 1763 prepared readers to accept that government by distant authority was oppressive.",
      ],
      [
        "Continuity and change",
        "How did the Constitution of 1787 reflect and depart from the attitude toward government expressed in the passage?",
        "It shared the fear of concentrated power but created a stronger national government divided into branches with checks on one another.",
        "It rejected any limits on government power in order to protect order.",
        "It created a single legislative body with no executive, as Paine recommended.",
        "It kept government weak by leaving most national authority to the states, as under the Articles.",
        "The framers distrusted unchecked power like Paine, yet they strengthened the central government and divided its powers; the Articles had been the weak model.",
      ],
    ]),
    ...set(federalist, [
      [
        "Claims and evidence",
        "Which of the following arguments does Madison make in this essay?",
        "A large republic containing many interests makes it harder for one faction to dominate.",
        "Small states are best able to control faction because citizens know one another.",
        "Liberty should be limited in order to eliminate every faction.",
        "A direct democracy is the form of government best able to prevent factions.",
        "Madison argued that a large republic, with many competing groups, would prevent any one faction from controlling government; he rejected small direct democracies as vulnerable to faction.",
      ],
      [
        "Sourcing and situation",
        "Madison most likely wrote this essay in order to",
        "convince voters in New York to ratify the Constitution.",
        "persuade Congress to revise the Articles of Confederation.",
        "convince Great Britain to recognize American independence.",
        "defend the right of state legislatures to nullify federal laws.",
        "Federalist essays were published in New York newspapers to build support for ratification during the state’s debate over the Constitution.",
      ],
      [
        "Contextualization",
        "Which of the following events before 1787 most directly encouraged the concern about faction expressed here?",
        "Shays’ Rebellion and disputes over debt and paper money in the states under the Articles of Confederation.",
        "The Whiskey Rebellion and the passage of the Alien and Sedition Acts.",
        "The Hartford Convention and the debate over the Embargo Act.",
        "The Nullification Crisis over the tariff.",
        "Unrest in the 1780s, such as Shays’ Rebellion, convinced many leaders that majorities in state legislatures could threaten property and order; the other events came later.",
      ],
    ]),
    ...set(farewell, [
      [
        "Developments and processes",
        "The advice Washington gives about foreign nations most directly reflects which of the following goals?",
        "Preserving the young nation’s independence and commerce by avoiding entanglement in European conflicts.",
        "Forming a permanent military alliance with France.",
        "Extending American control over Spanish Florida.",
        "Persuading Britain to share control of the Ohio Valley.",
        "Washington counseled commercial ties without permanent alliances so that the weak republic could stay out of European wars.",
      ],
      [
        "Contextualization",
        "The address was shaped most directly by which of the following?",
        "Pressure on Americans to side with Britain or revolutionary France in the wars that followed the French Revolution.",
        "The debate over the annexation of Texas.",
        "The war between Mexico and the United States.",
        "The Spanish-American War and the acquisition of the Philippines.",
        "In the 1790s Americans divided between pro-British Federalists and pro-French Republicans; Washington warned against such foreign attachments.",
      ],
      [
        "Continuity and change",
        "Which later policy most clearly departed from the principle expressed in the passage?",
        "Membership in the North Atlantic Treaty Organization in 1949.",
        "The Neutrality Acts of the 1930s.",
        "The Monroe Doctrine’s warning against European colonization in the Americas.",
        "The Embargo Act of 1807.",
        "NATO was a permanent peacetime military alliance with European states; the other policies sought to limit American involvement abroad.",
      ],
    ]),
    ...set(northwest, [
      [
        "Developments and processes",
        "The Northwest Ordinance was most significant because it",
        "established a process for governing western territories and admitting them as states on equal terms.",
        "gave the national government power to tax the states directly.",
        "created a national bank to manage western land sales.",
        "guaranteed that all new states would permit slavery.",
        "The ordinance set stages from territory to statehood, a precedent for expansion; it also banned slavery north of the Ohio River.",
      ],
      [
        "Continuity and change",
        "The question of slavery in western territories, addressed in the passage, remained contested in which later episode?",
        "The Wilmot Proviso of 1846, which proposed banning slavery in lands acquired from Mexico.",
        "The Alien and Sedition Acts of 1798.",
        "The Hartford Convention of 1814.",
        "The Tariff of Abominations of 1828.",
        "Congress again debated whether slavery could spread into new territories when Mexican land was acquired; the other episodes concerned civil liberties or trade policy.",
      ],
      [
        "Claims and evidence",
        "The provision on schools best supports which of the following claims about the founding generation?",
        "Many leaders believed a republic depended on an educated and virtuous citizenry.",
        "Leaders believed churches should control all public schooling.",
        "Leaders believed education should be limited to property owners.",
        "Leaders believed schooling was a matter for foreign governments to supply.",
        "Linking religion, morality and knowledge to good government reflects the republican idea that self-government requires informed citizens.",
      ],
    ]),

    // ---- Period 4
    ...set(monroe, [
      [
        "Contextualization",
        "Which of the following developments most directly prompted this statement?",
        "The independence movements in Latin America and fears of European efforts to restore colonial rule.",
        "The collapse of the Federalist Party after the Hartford Convention.",
        "The annexation of Texas and the war with Mexico.",
        "The completion of the Erie Canal.",
        "Spanish colonies had recently won independence, and European monarchies had considered helping Spain reclaim them.",
      ],
      [
        "Sourcing and situation",
        "Which of the following best explains why the policy could be enforced in the 1820s?",
        "British naval power, aligned with British trading interests, deterred European intervention in Latin America.",
        "The United States Navy was larger than any European fleet.",
        "European monarchies agreed to the policy in a treaty with the United States.",
        "Latin American nations formed a military alliance backed by American troops.",
        "The United States lacked the strength to enforce the message alone; Britain wanted open markets and its navy discouraged European interference.",
      ],
      [
        "Continuity and change",
        "Which later policy most directly expanded the principle in the passage to justify United States intervention in Latin America?",
        "The Roosevelt Corollary of 1904",
        "The Good Neighbor Policy of the 1930s",
        "The Truman Doctrine of 1947",
        "Wilson’s Fourteen Points of 1918",
        "The Roosevelt Corollary claimed a right to act as an international police power in the hemisphere; the Good Neighbor Policy renounced intervention.",
      ],
    ]),
    ...set(jackson, [
      [
        "Claims and evidence",
        "Which of the following claims is best supported by the passage?",
        "Jackson portrayed the Bank as an instrument of privilege that favored wealthy interests over ordinary workers.",
        "Jackson argued that a national bank was necessary to protect small farmers.",
        "Jackson argued that Congress lacked power to regulate commerce.",
        "Jackson argued that the wealthy should be taxed to fund public schools.",
        "He denounced special privileges that make “the rich richer” while farmers, mechanics and laborers receive none.",
      ],
      [
        "Contextualization",
        "Which of the following developments most directly supported Jackson’s appeal in this message?",
        "The expansion of the electorate as states dropped property requirements for white men.",
        "The extension of voting rights to women in several states.",
        "The passage of the Fifteenth Amendment.",
        "The decline of political parties after the Era of Good Feelings.",
        "By the 1830s more ordinary white men could vote, and Jackson built a coalition by appealing to them against elites.",
      ],
      [
        "Comparison",
        "Which group most likely opposed Jackson’s position on the Bank?",
        "The Whigs, who favored federal support for economic development and criticized his use of executive power.",
        "The Democratic Party, which wanted to preserve the national bank.",
        "The Anti-Federalists, who supported broad national economic powers.",
        "The Free Soil Party, which wanted the federal government to end slavery in the states.",
        "Whigs backed an active government that promoted commerce and condemned “King Andrew” for vetoing the recharter.",
      ],
    ]),
    ...set(worcester, [
      [
        "Claims and evidence",
        "Which of the following best states the principle in Marshall’s opinion?",
        "The federal government, not the states, holds authority over relations with Native nations.",
        "Native nations are subject to the laws of any state in which their land lies.",
        "Treaties with Native nations may be ignored by Congress at any time.",
        "State courts hold final authority to interpret treaties with Native nations.",
        "Marshall held that Georgia’s laws had no force in Cherokee territory because the relationship was governed by treaties and acts of Congress.",
      ],
      [
        "Causation",
        "Which of the following explains why the ruling did not prevent the removal of the Cherokee?",
        "President Jackson declined to enforce the decision, and his administration pursued removal under the Indian Removal Act.",
        "Congress repealed the treaties with the Cherokee shortly before the decision.",
        "Georgia’s state militia defeated the United States Army.",
        "The Supreme Court reversed the decision within a year.",
        "Jackson did not use federal power to protect the Cherokee, and the Treaty of New Echota later set the stage for the forced removal of the Trail of Tears.",
      ],
      [
        "Developments and processes",
        "Pressure for the removal of Native nations from the Southeast was most directly driven by",
        "the expansion of cotton cultivation and demand for land among white settlers.",
        "the discovery of gold in California in 1848.",
        "the ending of the Atlantic slave trade in 1808.",
        "the Missouri Compromise of 1820.",
        "Settlers sought fertile land for cotton; the other events came later or did not concern Southeast Native lands.",
      ],
    ]),
    ...set(sentiments, [
      [
        "Sourcing and situation",
        "By echoing the language of the Declaration of Independence, the authors most likely intended to",
        "show that women were denied the rights that the nation’s founding principles claimed for everyone.",
        "argue that the Declaration of Independence should be abandoned.",
        "claim that women already held equal rights under the Constitution.",
        "request that Britain restore colonial rule over women’s rights.",
        "Borrowing the Declaration’s form made their grievances part of the nation’s own ideals, forcing readers to confront the gap between principle and practice.",
      ],
      [
        "Contextualization",
        "The Seneca Falls Convention emerged most directly from",
        "the reform movements of the Second Great Awakening, including abolitionism, in which women gained organizing experience.",
        "the passage of the Nineteenth Amendment.",
        "the labor shortages caused by the Civil War.",
        "Progressive Era reforms regulating working hours.",
        "Women active in abolitionism and moral reform, some excluded from leadership, began to demand their own rights in the 1840s.",
      ],
      [
        "Continuity and change",
        "Which of the following describes the eventual fulfillment of the demand for voting rights?",
        "The Nineteenth Amendment in 1920 prohibited denying the vote on the basis of sex.",
        "The Fourteenth Amendment guaranteed women the vote in 1868.",
        "The Fifteenth Amendment extended the vote to women in 1870.",
        "The Civil Rights Act of 1964 first gave women the vote.",
        "National woman suffrage came only with the Nineteenth Amendment; the Reconstruction amendments did not extend voting rights to women.",
      ],
    ]),

    // ---- Period 5
    ...set(osullivan, [
      [
        "Sourcing and situation",
        "O’Sullivan’s argument is best understood as",
        "a justification of continental expansion as a providential mission.",
        "an argument for ending the annexation of Texas.",
        "a call for America to remain within its original borders.",
        "an appeal for the United States to join European alliances.",
        "The phrase links expansion to Providence and the nation’s growing population, offering a moral argument for annexation and settlement.",
      ],
      [
        "Contextualization",
        "The editorial was written in the context of",
        "debate over the annexation of Texas and competing claims to Oregon.",
        "the purchase of Alaska from Russia.",
        "the Spanish-American War.",
        "the passage of the Homestead Act.",
        "In 1845 expansionists argued for annexing Texas and securing Oregon, and he complains of foreign interference with those goals.",
      ],
      [
        "Causation",
        "Which of the following was the most direct result of the expansion O’Sullivan defended?",
        "The Mexican Cession reopened the question of slavery’s extension and deepened the sectional crisis.",
        "The end of debate over slavery in the territories.",
        "A decline in Southern support for further expansion.",
        "The immediate admission of all new territories as free states.",
        "Lands won from Mexico prompted fierce conflict over whether slavery would spread, leading to the Compromise of 1850 and later crises.",
      ],
    ]),
    ...set(douglass, [
      [
        "Sourcing and situation",
        "Douglass’s rhetorical strategy in this speech is to",
        "use the nation’s own celebration of liberty to expose the contradiction of slavery.",
        "argue that the Fourth of July should no longer be celebrated.",
        "urge enslaved people to wait patiently for freedom.",
        "defend the compromise that protected slavery in the states.",
        "He speaks to a free audience on a patriotic day and points out that its liberty excludes millions of people, making the hypocrisy plain.",
      ],
      [
        "Contextualization",
        "Which of the following developments heightened the urgency of Douglass’s message in 1852?",
        "The Fugitive Slave Act of 1850, which required Northerners to help return people who escaped slavery.",
        "The ratification of the Thirteenth Amendment.",
        "The Emancipation Proclamation.",
        "The Dred Scott decision.",
        "The stricter fugitive law of 1850 pulled Northern communities into enforcing slavery; the other items came after 1852.",
      ],
      [
        "Comparison",
        "Douglass’s views by the early 1850s differed from those of William Lloyd Garrison in that Douglass",
        "came to argue that the Constitution could be used as an antislavery document and pursued political action.",
        "believed that slavery should be preserved in the Southern states.",
        "rejected any role for newspapers in the antislavery cause.",
        "opposed the abolition of slavery in the District of Columbia.",
        "Garrison condemned the Constitution as proslavery and avoided voting; Douglass broke with him on that point.",
      ],
    ]),
    ...set(stephens, [
      [
        "Claims and evidence",
        "Which of the following claims is best supported by the passage?",
        "Confederate leaders openly identified slavery as the foundation of their new government.",
        "The Confederacy was founded mainly to defend tariffs on imported goods.",
        "The Confederate government intended to abolish slavery gradually.",
        "Southern leaders considered slavery to be a minor issue in the secession crisis.",
        "Stephens says the new government’s cornerstone is the idea that slavery is the natural condition of Black people, which contradicts later claims that slavery was a minor issue.",
      ],
      [
        "Sourcing and situation",
        "Stephens’s position as Vice President of the Confederacy most strongly suggests that this speech",
        "reflected the official outlook of the leaders who had just founded the new government.",
        "was a private note with no public influence.",
        "was an attempt to reconcile with the Union by dropping slavery.",
        "expressed the views of Northern critics of the Confederacy.",
        "A speech by the new government’s second-ranking officer, delivered publicly, shows how its leaders explained their purpose.",
      ],
      [
        "Causation",
        "Which of the following was the most immediate trigger for the secession of the first Southern states in 1860–1861?",
        "The election of Abraham Lincoln, whose party opposed the expansion of slavery into the territories.",
        "The Compromise of 1850.",
        "The passage of the Kansas-Nebraska Act.",
        "The ratification of the Fourteenth Amendment.",
        "South Carolina and others seceded after Lincoln’s victory; the Compromise and the Kansas-Nebraska Act came earlier and the Fourteenth Amendment later.",
      ],
    ]),
    ...set(lincoln, [
      [
        "Claims and evidence",
        "Which of the following claims is best supported by the passage?",
        "Lincoln identified slavery as the underlying cause of the war.",
        "Lincoln argued that tariffs caused the war.",
        "Lincoln claimed that the war would be short and easily won.",
        "Lincoln insisted that the South be punished harshly after the war.",
        "He states that slavery was “somehow, the cause of the war,” and his closing urges reconciliation rather than punishment.",
      ],
      [
        "Continuity and change",
        "Compared with Lincoln’s aims at the start of the war in 1861, the address reflects which change?",
        "The war aim had expanded from preserving the Union to ending slavery.",
        "The war aim had shifted from ending slavery to protecting it.",
        "The war aim had changed from reunion to recognition of Confederate independence.",
        "The war aim had moved from limited conflict to annexing Canada.",
        "In 1861 Lincoln emphasized restoring the Union; by 1865, emancipation and the coming Thirteenth Amendment had made ending slavery part of the war’s meaning.",
      ],
      [
        "Sourcing and situation",
        "The final sentence of the passage is best understood as an effort to",
        "set a conciliatory tone for the postwar reunification of the nation.",
        "announce the harsh terms of Reconstruction.",
        "declare the Confederacy a foreign nation.",
        "reject the Emancipation Proclamation.",
        "“Malice toward none” signals a lenient approach to reunion as victory neared.",
      ],
    ]),
    ...set(fourteenth, [
      [
        "Developments and processes",
        "Which of the following was a primary purpose of the amendment’s first sentence?",
        "To overturn the Dred Scott decision’s denial of citizenship to African Americans.",
        "To grant women the right to vote.",
        "To abolish slavery in the United States.",
        "To create the Freedmen’s Bureau.",
        "The citizenship clause defined citizenship by birth, overturning Dred Scott; the Thirteenth Amendment abolished slavery.",
      ],
      [
        "Contextualization",
        "The amendment was most directly a response to",
        "Black Codes passed in Southern states that limited the rights of freed people.",
        "Immigration restrictions passed in the 1920s.",
        "Jim Crow laws passed after Reconstruction ended.",
        "the Supreme Court’s decision in Brown v. Board of Education.",
        "Black Codes in 1865–66 prompted Congress to write national protection for citizenship and equal protection into the Constitution.",
      ],
      [
        "Continuity and change",
        "Which later development limited the amendment’s effect in the late nineteenth century?",
        "Supreme Court decisions that narrowed federal enforcement and allowed segregation laws to stand.",
        "Congress repealed the amendment in 1870.",
        "Southern states refused to ratify it, so it never took effect.",
        "The amendment was interpreted to apply only to formerly enslaved people in the Union states.",
        "Decisions such as the Civil Rights Cases and Plessy v. Ferguson weakened the amendment’s reach; the amendment was ratified and remained in force.",
      ],
    ]),

    // ---- Period 6
    ...set(carnegie, [
      [
        "Claims and evidence",
        "Which of the following best summarizes Carnegie’s argument?",
        "Wealthy individuals have a duty to use their fortunes for the public good during their lives.",
        "The government should redistribute wealth through high taxes.",
        "Workers should be given part ownership of every large company.",
        "Rich families should pass their wealth to their children.",
        "He argues that wealth should be administered for the community, and criticizes those who die rich as having failed their duty.",
      ],
      [
        "Comparison",
        "Which group would most likely have criticized the outlook of this passage?",
        "Populist and labor leaders who argued that industrial wealth rested on exploited workers and required government regulation.",
        "Social Darwinists who believed competition produced progress.",
        "Industrialists who defended the philanthropy of the wealthy.",
        "Conservative judges who defended freedom of contract.",
        "Populists and unions challenged the concentration of wealth and demanded regulation, rather than relying on voluntary philanthropy.",
      ],
      [
        "Contextualization",
        "The ideas in this passage developed in the context of",
        "rapid industrialization that created enormous fortunes alongside poverty and labor conflict.",
        "the agricultural economy of the colonial Chesapeake.",
        "the decline of manufacturing after World War I.",
        "the introduction of the New Deal.",
        "Steel and railroads built huge fortunes in the Gilded Age, raising questions about how wealth should be used.",
      ],
    ]),
    ...set(omaha, [
      [
        "Developments and processes",
        "The grievances expressed in the platform most directly reflect",
        "farmers’ frustration with falling crop prices, debt, and high railroad rates.",
        "the demands of industrial workers for a shorter workday only.",
        "the concerns of urban reformers about tenement housing.",
        "the opposition of Southern planters to Reconstruction.",
        "Populism grew among Southern and Western farmers hurt by falling prices, credit shortages and railroad charges.",
      ],
      [
        "Sourcing and situation",
        "The language of the preamble suggests it was written primarily to",
        "build a political coalition by dramatizing a crisis of corruption and inequality.",
        "persuade businesses to adopt the gold standard.",
        "explain the party’s support for the existing political establishment.",
        "defend the Supreme Court’s decisions on railroad regulation.",
        "Strong language about corruption and “colossal fortunes” was meant to rally farmers and laborers behind a third party.",
      ],
      [
        "Continuity and change",
        "Which of the following is an accurate assessment of the Populists’ long-term influence?",
        "Several Populist proposals, such as a graduated income tax and direct election of senators, were adopted in the early twentieth century.",
        "The Populist Party won the presidency in 1892 and enacted its platform.",
        "The Democratic Party rejected free silver in 1896.",
        "Populist ideas disappeared entirely after the 1890s.",
        "Although the party faded, the Sixteenth and Seventeenth Amendments carried out Populist-era demands.",
      ],
    ]),
    ...set(turner, [
      [
        "Claims and evidence",
        "Turner’s thesis most directly argues that",
        "westward settlement on free land shaped American democracy and character.",
        "industrial cities produced the most distinctive American institutions.",
        "European political traditions alone explained American government.",
        "the federal government planned westward expansion to promote democracy.",
        "He claims that the advance of settlement into free land, rather than European inheritance, explains American development.",
      ],
      [
        "Contextualization",
        "Turner’s essay was written soon after which of the following?",
        "The Census Bureau’s statement in 1890 that a continuous frontier line no longer existed.",
        "The Louisiana Purchase.",
        "The Mexican-American War.",
        "The passage of the Homestead Act.",
        "The 1890 census report prompted reflection on what the end of the frontier meant for the nation.",
      ],
      [
        "Comparison",
        "Which of the following is a criticism historians later made of Turner’s argument?",
        "It overlooked the experiences of Native Americans, Mexicans and Asians and the role of the federal government in western settlement.",
        "It overstated the role of the Atlantic coast in forming American identity.",
        "It gave too little importance to westward migration.",
        "It focused on industrial workers instead of farmers.",
        "Later scholars argued the frontier story ignored the people already living in the West and the federal land policies and railroads that made settlement possible.",
      ],
    ]),
    ...set(plessy, [
      [
        "Claims and evidence",
        "The majority opinion’s reasoning rests on which argument?",
        "Separation does not by itself imply inferiority, which exists only if Black people choose to see it so.",
        "Segregation violates the Thirteenth Amendment.",
        "State governments lack power to regulate railroad cars.",
        "Congress must enforce integration in all public places.",
        "The majority said the law did not stamp a badge of inferiority; any such meaning came from the interpretation of the colored race.",
      ],
      [
        "Comparison",
        "How does the dissent differ from the majority?",
        "The dissent reads the Constitution as guaranteeing equality before the law regardless of race, while the majority treats separation as a matter of social perception.",
        "The dissent defends state power to segregate; the majority rejects it.",
        "The dissent argues the case should be decided by Congress; the majority argues it is a state matter.",
        "The dissent supports segregation on railroads; the majority opposes it.",
        "Harlan insisted on a color-blind Constitution; the majority upheld Louisiana’s law as reasonable.",
      ],
      [
        "Continuity and change",
        "The Plessy decision most directly led to which of the following?",
        "Constitutional cover for Jim Crow segregation laws until the Court overturned the doctrine in 1954.",
        "The immediate integration of Southern schools.",
        "The passage of the Civil Rights Act of 1875.",
        "The end of voting restrictions on African Americans in the South.",
        "The “separate but equal” rule supported segregation laws across the South until Brown v. Board of Education.",
      ],
    ]),

    // ---- Period 7
    ...set(rooseveltCorollary, [
      [
        "Comparison",
        "How did the policy in this passage differ from the Monroe Doctrine?",
        "It claimed a right for the United States itself to intervene in Latin America, while Monroe’s message warned others away.",
        "It prohibited the United States from interfering in Latin America.",
        "It invited European nations to protect their investments.",
        "It limited American power to the continental United States.",
        "Monroe’s doctrine was a warning against European colonization; the corollary asserted a United States police power in the hemisphere.",
      ],
      [
        "Developments and processes",
        "Which of the following is an example of the policy in action?",
        "The United States taking control of Dominican customs revenue in 1905 to pay European creditors.",
        "The United States withdrawing its forces from the Caribbean in 1900.",
        "The signing of the Treaty of Versailles.",
        "The adoption of the Marshall Plan.",
        "Managing Dominican customs was meant to prevent European intervention over debts, an exercise of “international police power.”",
      ],
      [
        "Contextualization",
        "The attitude toward foreign affairs in this passage most directly reflects",
        "the United States’ new role as an imperial power after the Spanish-American War.",
        "isolationism after World War I.",
        "the principle of neutrality that Washington advised.",
        "the Cold War policy of containment.",
        "After 1898 the United States held Caribbean and Pacific possessions and acted as a regional power, which the corollary expressed.",
      ],
    ]),
    ...set(twenties, [
      [
        "Causation",
        "Which of the following best explains the passage of the law?",
        "Nativism and anxiety about radicals after World War I and the Red Scare.",
        "Labor shortages that required more workers from Asia.",
        "Concern that immigration from Canada was too high.",
        "A desire to increase the number of southern and eastern European immigrants.",
        "The quotas used an 1890 base to reduce arrivals from southern and eastern Europe, reflecting postwar nativism.",
      ],
      [
        "Continuity and change",
        "Which earlier law most closely resembles the Asian provision of this law?",
        "The Chinese Exclusion Act of 1882",
        "The Homestead Act of 1862",
        "The Naturalization Act of 1790",
        "The Immigration and Nationality Act of 1965",
        "The Chinese Exclusion Act also barred a group of Asian immigrants on the basis of national origin.",
      ],
      [
        "Claims and evidence",
        "The passage best supports which claim about the quotas?",
        "They favored immigrants from northern and western Europe.",
        "They limited immigration from Mexico and Canada.",
        "They gave equal access to all nationalities.",
        "They increased Asian immigration.",
        "Using the 1890 census as the baseline favored groups that were already numerous before the later wave of arrivals.",
      ],
    ]),
    ...set(wilson, [
      [
        "Contextualization",
        "Which of the following events most directly led Wilson to ask for war?",
        "Germany’s resumption of unrestricted submarine warfare against ships in the Atlantic.",
        "The sinking of the Maine in Havana harbor.",
        "The attack on Pearl Harbor.",
        "The Zimmermann telegram’s rejection by Mexico.",
        "Wilson cites submarine warfare against commerce as “warfare against mankind”; the Maine and Pearl Harbor belong to other wars.",
      ],
      [
        "Sourcing and situation",
        "Wilson’s statement that “we have no selfish ends to serve” most likely served to",
        "frame American entry as a moral mission in order to unify a divided public.",
        "announce plans for territorial expansion.",
        "request a loan from Britain.",
        "propose neutrality in the conflict.",
        "Many Americans had favored staying out, so Wilson cast the war as defending democracy rather than pursuing conquest.",
      ],
      [
        "Developments and processes",
        "Which of the following was a domestic consequence of American entry into the war?",
        "Laws such as the Espionage and Sedition Acts restricted criticism of the war effort.",
        "The repeal of the draft.",
        "A wave of new labor laws that barred strikes forever.",
        "The expansion of free speech protections.",
        "Congress passed laws in 1917–18 punishing dissent, and the Committee on Public Information promoted support for the war.",
      ],
    ]),
    ...set(fdr1933, [
      [
        "Contextualization",
        "Which of the following conditions most directly shaped the speech?",
        "A banking crisis and unemployment near twenty-five percent during the Great Depression.",
        "A postwar boom in consumer spending.",
        "The nation’s entry into World War II.",
        "A budget surplus after tax cuts.",
        "In March 1933 banks were failing and a quarter of workers were unemployed; Roosevelt sought to restore confidence.",
      ],
      [
        "Comparison",
        "How did Roosevelt’s approach differ from that of Herbert Hoover?",
        "Roosevelt favored extensive federal action to provide relief and recovery, while Hoover relied mainly on voluntary cooperation and limited intervention.",
        "Roosevelt opposed federal regulation of banks, while Hoover supported it.",
        "Roosevelt favored balancing the budget by cutting every program, while Hoover favored spending.",
        "Roosevelt rejected any federal role in employment.",
        "Hoover emphasized voluntarism and local relief; Roosevelt’s “put people to work” promised direct federal programs.",
      ],
      [
        "Continuity and change",
        "Which of the following was a lasting effect of the New Deal?",
        "A permanent expansion of the federal government’s role, including Social Security and federal deposit insurance.",
        "The elimination of the Federal Reserve.",
        "A constitutional requirement for balanced budgets.",
        "The transfer of all relief programs to the states.",
        "Programs like Social Security and the FDIC became enduring features of national policy.",
      ],
    ]),
    ...set(fourFreedoms, [
      [
        "Sourcing and situation",
        "In January 1941 the speech was most likely intended to",
        "prepare the public for aid to Britain and other nations resisting the Axis, despite isolationist opposition.",
        "announce the declaration of war on Germany.",
        "defend a policy of strict neutrality.",
        "ask Congress to end the New Deal.",
        "Roosevelt, while the United States was still neutral, framed support for Britain, soon to be Lend-Lease, as defense of freedoms.",
      ],
      [
        "Continuity and change",
        "Which of the following does the inclusion of “freedom from want” most directly show?",
        "An expansion of the definition of liberty to include economic security, linked to the New Deal.",
        "A rejection of government responsibility for economic welfare.",
        "A return to laissez-faire economics.",
        "An argument that economic concerns were unrelated to freedom.",
        "Freedom from want carried the New Deal’s idea of economic security into a statement of American war aims.",
      ],
      [
        "Comparison",
        "Which group would most likely have opposed the policy suggested by this speech?",
        "The America First Committee, which argued that the United States should avoid involvement in the war.",
        "The Committee to Defend America by Aiding the Allies.",
        "Military leaders preparing for conflict.",
        "Supporters of the Lend-Lease Act.",
        "America First opposed aiding Britain and intervention; the other groups supported aid to the Allies.",
      ],
    ]),
    ...set(korematsu, [
      [
        "Claims and evidence",
        "The Court’s reasoning in the passage relies primarily on",
        "deference to the military’s judgment of the dangers of war.",
        "a finding that Japanese Americans had committed sabotage.",
        "the guarantee of equal protection in the Fourteenth Amendment.",
        "an argument that the exclusion violated due process.",
        "The majority said that the power to protect must match the threatened danger, giving great weight to military necessity.",
      ],
      [
        "Contextualization",
        "In addition to military claims, which longstanding factor contributed to the exclusion policy?",
        "Anti-Asian prejudice on the West Coast, seen earlier in laws such as the alien land laws and the exclusion acts.",
        "The spread of the Red Scare after World War I.",
        "The growth of unions among Japanese American workers.",
        "The Great Migration of Black southerners.",
        "Decades of discrimination against Asian immigrants on the West Coast helped make mass removal politically acceptable.",
      ],
      [
        "Continuity and change",
        "How did the United States later address this policy?",
        "The Civil Liberties Act of 1988 formally apologized and provided redress payments to survivors.",
        "The Supreme Court reversed the decision in 1946.",
        "Congress awarded land grants to those interned.",
        "The policy was never publicly examined.",
        "In 1988 Congress acknowledged the injustice and offered an apology and compensation.",
      ],
    ]),

    // ---- Period 8
    ...set(truman, [
      [
        "Contextualization",
        "Which of the following developments most directly led to this request?",
        "Britain’s announcement that it could no longer support the governments of Greece and Turkey.",
        "The Soviet Union’s detonation of an atomic bomb.",
        "The division of Germany into two states.",
        "The outbreak of the Korean War.",
        "Britain’s withdrawal from the eastern Mediterranean in 1947 prompted American aid; the other events came later.",
      ],
      [
        "Developments and processes",
        "The policy described here is most closely associated with",
        "containment of Soviet influence.",
        "isolationism.",
        "rollback of communism by force.",
        "détente with the Soviet Union.",
        "Supporting free peoples resisting pressure from outside powers was an expression of containment.",
      ],
      [
        "Continuity and change",
        "Which of the following was a related policy that followed the passage?",
        "The Marshall Plan, which provided economic aid to rebuild Western Europe.",
        "The Dawes Plan of 1924.",
        "The Lend-Lease Act of 1941.",
        "The Open Door notes of 1899.",
        "The Marshall Plan carried out the idea that economic aid would stabilize countries against communist pressure.",
      ],
    ]),
    ...set(brown, [
      [
        "Developments and processes",
        "The Court’s decision in this case was based in part on",
        "evidence that segregation harmed the educational and psychological development of Black children.",
        "an argument that segregation violated the Tenth Amendment.",
        "a finding that Southern schools were equal in quality.",
        "the Commerce Clause.",
        "The Court relied on social science and the idea that separate facilities are inherently unequal under the Fourteenth Amendment.",
      ],
      [
        "Contextualization",
        "The case resulted most directly from",
        "the NAACP’s legal campaign to challenge segregation in public education.",
        "protests by the Student Nonviolent Coordinating Committee.",
        "the Montgomery bus boycott.",
        "the March on Washington.",
        "NAACP lawyers led by Thurgood Marshall brought the cases; the other events took place later in the 1950s and 1960s.",
      ],
      [
        "Causation",
        "Which of the following was a response to the decision in the South?",
        "Massive resistance, including the Little Rock crisis of 1957, which required federal intervention.",
        "Voluntary desegregation across all Southern states.",
        "The immediate integration of every school district.",
        "A constitutional amendment overturning the decision.",
        "Many Southern officials resisted, and Eisenhower sent troops to protect Black students in Little Rock.",
      ],
    ]),
    ...set(eisenhower, [
      [
        "Contextualization",
        "The conditions described in the passage were most directly the result of",
        "the Cold War, which led the United States to maintain a large peacetime military and defense industry.",
        "World War I, which ended with demobilization.",
        "the Great Depression, which limited government spending.",
        "the Vietnam War, which began after the speech.",
        "Cold War competition led to a permanent arms industry that Eisenhower, who had presided over it, warned about, and Sputnik intensified the race.",
      ],
      [
        "Sourcing and situation",
        "Eisenhower’s background gives the warning particular weight because he",
        "was a former general and wartime commander who had overseen the growth of defense spending.",
        "was a business leader who profited from defense contracts.",
        "was a critic of the military who had never served.",
        "was a member of Congress opposed to the Cold War.",
        "A five-star general warning against military influence was an unusual and credible voice.",
      ],
      [
        "Developments and processes",
        "Which of the following events most directly raised American defense and education spending in the late 1950s?",
        "The Soviet launch of Sputnik in 1957, which led to the National Defense Education Act.",
        "The Marshall Plan.",
        "The Berlin Airlift.",
        "The Camp David Accords.",
        "Sputnik prompted a rush to compete with the Soviet Union in science, education and weapons technology.",
      ],
    ]),
    ...set(tonkin, [
      [
        "Developments and processes",
        "The resolution was significant because it",
        "gave the President broad authority to expand American military involvement in Vietnam without a declaration of war.",
        "formally declared war on North Vietnam.",
        "ended American involvement in Southeast Asia.",
        "required the President to seek approval before using force.",
        "The resolution allowed “all necessary measures,” and President Johnson used it to escalate the war.",
      ],
      [
        "Causation",
        "Which of the following was a later reaction in Congress to the way the resolution was used?",
        "The War Powers Resolution of 1973, which limited the President’s ability to commit troops without Congress.",
        "A declaration of war against North Vietnam.",
        "The repeal of the draft in 1964.",
        "The creation of the Department of Defense.",
        "Doubts about presidential war-making led Congress to pass the War Powers Resolution over Nixon’s veto.",
      ],
      [
        "Contextualization",
        "The resolution reflected which Cold War assumption?",
        "The belief in the domino theory that the loss of one nation to communism would lead to the loss of others.",
        "The belief that communism posed no threat in Asia.",
        "The belief that diplomacy with China was sufficient.",
        "The belief that the United States should withdraw from Asia.",
        "American leaders feared that communist advances in Vietnam would spread across Southeast Asia.",
      ],
    ]),
    ...set(civilRights, [
      [
        "Developments and processes",
        "Congress based this provision primarily on its power to",
        "regulate interstate commerce, reaching businesses that served the public.",
        "amend the Constitution.",
        "regulate religion.",
        "control state elections.",
        "The Court upheld Title II in Heart of Atlanta Motel v. United States under the Commerce Clause.",
      ],
      [
        "Contextualization",
        "The passage of the law was most directly encouraged by",
        "the Birmingham campaign, the March on Washington, and President Kennedy’s assassination.",
        "the Montgomery bus boycott.",
        "the Brown decision.",
        "the Vietnam War.",
        "Public pressure from 1963 marches and Johnson’s appeal to honor Kennedy’s legacy helped pass the act.",
      ],
      [
        "Comparison",
        "Compared with the Brown decision, Title II",
        "applied to private businesses open to the public, not only public schools.",
        "applied only to public schools.",
        "was a court decision rather than a statute.",
        "regulated only voting.",
        "Brown concerned state-run schools; Title II reached privately owned restaurants, hotels and theaters.",
      ],
    ]),

    // ---- Period 9
    ...set(reagan, [
      [
        "Contextualization",
        "Which of the following conditions most directly supported Reagan’s message?",
        "Stagflation in the 1970s and public frustration with the growth of federal programs.",
        "A budget surplus.",
        "The Great Depression.",
        "The success of détente.",
        "High inflation, unemployment and distrust of government after Vietnam and Watergate helped conservative arguments for smaller government.",
      ],
      [
        "Developments and processes",
        "Which policy was an example of the approach described?",
        "The Economic Recovery Tax Act of 1981, which cut income tax rates.",
        "The Social Security Act of 1935.",
        "The Great Society’s Medicare program.",
        "The creation of the Environmental Protection Agency.",
        "Large tax cuts and deregulation were central to Reagan’s program of reducing federal influence.",
      ],
      [
        "Comparison",
        "How does this message differ from Franklin Roosevelt’s First Inaugural Address?",
        "Reagan sought to reduce the federal role, while Roosevelt used the crisis to expand it.",
        "Both leaders proposed expanding the federal government to address economic crisis.",
        "Both leaders opposed federal involvement in the economy.",
        "Reagan called for more regulation, while Roosevelt called for less.",
        "Roosevelt promised federal action to put people to work; Reagan blamed government for economic problems.",
      ],
    ]),
    ...set(clinton, [
      [
        "Contextualization",
        "Which of the following events most directly prompted this statement?",
        "The Republican victory in the 1994 midterm elections and shifts toward conservative ideas.",
        "The impeachment of the president.",
        "The end of the Cold War.",
        "The September 11 attacks.",
        "After Republicans took Congress in 1994, Clinton moved toward the center to preserve his political standing.",
      ],
      [
        "Developments and processes",
        "Which law passed later in 1996 reflects the same outlook?",
        "The Personal Responsibility and Work Opportunity Act, which ended the federal entitlement to welfare.",
        "The Medicare Act of 1965.",
        "The Civil Rights Act of 1964.",
        "The Americans with Disabilities Act of 1990.",
        "Welfare reform limited benefits and added work requirements, matching Clinton’s “smaller government” theme.",
      ],
      [
        "Continuity and change",
        "The statement shows which long-term trend in American politics?",
        "The influence of conservative critiques of government even on a Democratic president.",
        "A decline in Republican support.",
        "The collapse of the two-party system.",
        "A consensus to expand the New Deal.",
        "A Democratic leader adopting Reagan-era language shows how conservative ideas shifted the political center.",
      ],
    ]),
    ...set(nafta, [
      [
        "Claims and evidence",
        "Which of the following claims is best supported by the passage?",
        "The debate over NAFTA did not follow strict party lines.",
        "Only Democrats supported NAFTA.",
        "Only Republicans opposed NAFTA.",
        "No union leaders opposed it.",
        "The passage says supporters included Clinton and many Republicans, and opponents included members of both parties.",
      ],
      [
        "Causation",
        "Which of the following was a concern among opponents?",
        "That manufacturers would relocate to Mexico to take advantage of lower wages.",
        "That tariffs would rise.",
        "That consumer prices would increase.",
        "That exports would decline.",
        "Opponents feared lost American factory jobs as companies moved production south of the border.",
      ],
      [
        "Continuity and change",
        "The agreement was part of which broader trend?",
        "The expansion of globalization and reduction of trade barriers after the Cold War.",
        "A return to protective tariffs.",
        "The growth of isolationism.",
        "The collapse of free-market policy.",
        "NAFTA reflected the post-Cold War push for open markets and global trade integration.",
      ],
    ]),
    ...set(bush, [
      [
        "Sourcing and situation",
        "The address was intended primarily to",
        "build support for a broad military and diplomatic campaign against terrorism.",
        "propose a ceasefire with al Qaeda.",
        "limit American involvement abroad.",
        "announce the end of the war in Iraq.",
        "Speaking to Congress and the nation nine days after the attacks, Bush described an open-ended campaign and asked other states to take sides.",
      ],
      [
        "Developments and processes",
        "Which of the following followed from this address?",
        "The invasion of Afghanistan, the USA PATRIOT Act, and the creation of the Department of Homeland Security.",
        "The end of the Cold War.",
        "The Gulf War of 1991.",
        "The Camp David Accords.",
        "The government went to war in Afghanistan and passed domestic security measures after the 2001 attacks.",
      ],
      [
        "Comparison",
        "Which earlier American policy most resembles the framing of the passage?",
        "The Truman Doctrine, which treated the Cold War as a global struggle requiring open-ended commitments.",
        "Washington’s Farewell Address, which warned against foreign entanglements.",
        "The Monroe Doctrine, which limited American activity to the hemisphere.",
        "The Neutrality Acts of the 1930s.",
        "Both Truman and Bush defined a worldwide ideological or security struggle and asked other nations to align with the United States.",
      ],
    ]),
  ],
};
