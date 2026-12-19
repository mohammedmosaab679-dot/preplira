import type { ApBank } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP U.S. History Section I, Part A, second pool: stimulus sets of 4 questions on public-domain
 * primary sources from periods 2-5 (1607-1877). Each source is quoted from a work published before
 * 1931 or from a U.S. federal document. Items test sourcing and situation, causation, comparison,
 * continuity and change, and contextualization. Wrong choices are real history that does not fit
 * the source.
 */

type Q = [skill: string, prompt: string, key: string, w1: string, w2: string, w3: string, why: string];
type Item = Omit<TrackQuestion, "id"> & { id: string };

let placed = 0;

/** Shorter wording for answer keys, so the key is not routinely the longest choice. */
const K: Record<string, string> = {
  "ush2-fundamental-1639-2": "Land opened by the Pequot War and Puritan unrest.",
  "ush2-fundamental-1639-3": "forming a government by written agreement.",
  "ush2-fundamental-1639-4": "State constitutions drafted after 1776.",
  "ush2-franklin-1751-1": "fear that Germans would keep their own culture.",
  "ush2-franklin-1751-2": "show the colonies’ growth would benefit Britain.",
  "ush2-franklin-1751-3": "Cheap land, large families and immigration.",
  "ush2-bacon-1676-1": "frontier settlers ignored by the governor’s circle.",
  "ush2-bacon-1676-2": "Frontier wars, cheap tobacco and landless former servants.",
  "ush2-bacon-1676-4": "The Carolina Regulators of the 1760s.",
  "ush2-proclamation-1763-1": "limit frontier conflict with Native peoples after the war.",
  "ush2-proclamation-1763-2": "Britain’s gains from France in 1763.",
  "ush2-proclamation-1763-3": "Speculators and settlers resented the western limit.",
  "ush2-declaration-1776-1": "Britain had violated their rights as English subjects.",
  "ush2-declaration-1776-2": "British troops stationed in the colonies after 1763.",
  "ush2-declaration-1776-4": "It gave Congress the power to raise and fund armies.",
  "ush2-virginia-statute-1786-1": "end state support for an established church.",
  "ush2-virginia-statute-1786-2": "Enlightenment ideas about reason and conscience.",
  "ush2-virginia-statute-1786-4": "separated civil rights from church membership.",
  "ush2-constitution-1787-1": "a compromise that shielded slavery without naming it.",
  "ush2-constitution-1787-4": "Congress’s 1808 ban on the slave trade.",
  "ush2-jefferson-bank-1791-2": "Hamilton’s case for implied powers.",
  "ush2-jefferson-bank-1791-3": "the formation of the first party system.",
  "ush2-sedition-1798-1": "the Quasi-War with France and partisan conflict.",
  "ush2-sedition-1798-2": "Republican newspaper editors and Adams’s critics.",
  "ush2-sedition-1798-4": "The Sedition Act of 1918, in wartime.",
  "ush2-jefferson-inaugural-1801-2": "Washington’s Farewell Address on alliances.",
  "ush2-jefferson-inaugural-1801-4": "The Louisiana Purchase of 1803.",
  "ush2-jefferson-holmes-1820-1": "debate over admitting Missouri.",
  "ush2-jefferson-holmes-1820-2": "a slaveholder who found slavery unjust but feared ending it.",
  "ush2-garrison-1831-2": "The Second Great Awakening’s reform spirit.",
  "ush2-garrison-1831-4": "Efforts to block abolitionist mail and petitions.",
  "ush2-calhoun-1837-1": "defend slavery against abolitionist petitions.",
  "ush2-calhoun-1837-3": "Organized abolitionism and Nat Turner’s revolt.",
  "ush2-calhoun-1837-4": "deeper sectional division.",
  "ush2-thoreau-1849-1": "the Mexican War and slavery’s expansion.",
  "ush2-thoreau-1849-2": "transcendentalist faith in individual conscience.",
  "ush2-thoreau-1849-3": "one person’s protest accepting punishment.",
  "ush2-polk-1846-1": "persuade Congress that Mexico had begun the war.",
  "ush2-polk-1846-2": "the annexation of Texas and a boundary dispute.",
  "ush2-polk-1846-4": "slavery’s spread into the Mexican Cession.",
  "ush2-dredscott-1857-1": "the framers excluded Black people from citizenship.",
  "ush2-dredscott-1857-2": "Republicans gained strength by opposing the ruling.",
  "ush2-dredscott-1857-3": "The Fourteenth Amendment.",
  "ush2-emancipation-1863-2": "Black men could enlist in the Union forces.",
  "ush2-emancipation-1863-3": "The war grew from saving the Union to ending slavery.",
  "ush2-emancipation-1863-4": "It made Confederate recognition by Britain less likely.",
  "ush2-thirteenth-1865-2": "ended slavery everywhere, including the border states.",
  "ush2-thirteenth-1865-4": "Union victory had broken the Confederacy.",
};

/** Builds one stimulus set. The key rotates through the four positions. */
function set(p: TrackPassage, qs: Q[]): Item[] {
  return qs.map(([skill, prompt, key, w1, w2, w3, why], i) => {
    const at = (placed++ + 1) % 4;
    const choices = [w1, w2, w3];
    const id = `${p.id}-${i + 1}`;
    choices.splice(at, 0, K[id] ?? key);
    return { id, skill, prompt, choices, answer: at, explanation: why, passage: p };
  });
}

const fundamental: TrackPassage = {
  id: "ush2-fundamental-1639",
  title: "Fundamental Orders of Connecticut, 1639",
  intro: "Adopted by the settlers of Windsor, Hartford and Wethersfield. Excerpt, abridged.",
  paragraphs: [
    "“Forasmuch as it hath pleased Almighty God by the wise disposition of his divine providence so to order and dispose of things that we the inhabitants and residents of Windsor, Hartford and Wethersfield are now cohabiting and dwelling in and upon the river of Connecticut and the lands thereunto adjoining; … well knowing where a people are gathered together the word of God requires that to maintain the peace and union of such a people there should be an orderly and decent government established according to God, … we do therefore associate and conjoin ourselves to be as one public State or Commonwealth.”",
  ],
};

const franklin: TrackPassage = {
  id: "ush2-franklin-1751",
  title: "Benjamin Franklin, “Observations Concerning the Increase of Mankind,” 1751",
  intro: "A pamphlet written in Philadelphia and printed in Boston in 1755. Excerpt, abridged.",
  paragraphs: [
    "“There is in short, no bound to the prolific nature of plants or animals, but what is made by their crowding and interfering with each other’s means of subsistence. … Why should the Palatine boors be suffered to swarm into our settlements, and by herding together establish their language and manners to the exclusion of ours?”",
  ],
};

const bacon: TrackPassage = {
  id: "ush2-bacon-1676",
  title: "Nathaniel Bacon, “Declaration of the People of Virginia,” 1676",
  intro: "Issued during an armed uprising against Governor William Berkeley. Excerpt, abridged.",
  paragraphs: [
    "“For having upon specious pretenses of public works raised great unjust taxes upon the commonalty for the advancement of private favorites and other sinister ends, but no visible effects in any measure adequate; … for having protected, favored, and emboldened the Indians against His Majesty’s loyal subjects, never contriving, requiring, or appointing any effectual means or ways to suppress, but rather hindering, our proceedings.”",
  ],
};

const proclamation: TrackPassage = {
  id: "ush2-proclamation-1763",
  title: "Royal Proclamation of 1763",
  intro: "Issued by King George III after the Treaty of Paris ended the Seven Years’ War. Excerpt, abridged.",
  paragraphs: [
    "“And whereas it is just and reasonable, and essential to our interest, and the security of our colonies, that the several nations or tribes of Indians with whom we are connected, and who live under our protection, should not be molested or disturbed in the possession of such parts of our dominions and territories as, not having been ceded to or purchased by us, are reserved to them, or any of them, as their hunting grounds.”",
  ],
};

const declaration: TrackPassage = {
  id: "ush2-declaration-1776",
  title: "Declaration of Independence, list of grievances, 1776",
  intro: "Adopted by the Second Continental Congress against King George III. Excerpt, abridged.",
  paragraphs: [
    "“He has kept among us, in times of peace, standing armies without the consent of our legislatures. … For imposing taxes on us without our consent: For depriving us in many cases, of the benefits of trial by jury.”",
  ],
};

const virginiaStatute: TrackPassage = {
  id: "ush2-virginia-statute-1786",
  title: "Virginia Statute for Religious Freedom, 1786",
  intro: "Drafted by Thomas Jefferson and enacted by the Virginia General Assembly. Excerpt, abridged.",
  paragraphs: [
    "“Be it enacted by the General Assembly, that no man shall be compelled to frequent or support any religious worship, place, or ministry whatsoever, nor shall be enforced, restrained, molested, or burthened in his body or goods, nor shall otherwise suffer on account of his religious opinions or belief.”",
  ],
};

const constitution: TrackPassage = {
  id: "ush2-constitution-1787",
  title: "United States Constitution, Article I, Sections 2 and 9, 1787",
  intro: "Provisions written at the Philadelphia convention. Excerpt, abridged.",
  paragraphs: [
    "“Representatives and direct taxes shall be apportioned among the several states … according to their respective numbers, which shall be determined by adding to the whole number of free persons, … and excluding Indians not taxed, three fifths of all other persons. … The migration or importation of such persons as any of the states now existing shall think proper to admit, shall not be prohibited by the Congress prior to the year one thousand eight hundred and eight.”",
  ],
};

const bank: TrackPassage = {
  id: "ush2-jefferson-bank-1791",
  title: "Thomas Jefferson, opinion on the constitutionality of a national bank, 1791",
  intro: "Written for President Washington while serving as Secretary of State. Excerpt, abridged.",
  paragraphs: [
    "“I consider the foundation of the Constitution as laid on this ground: that ‘all powers not delegated to the United States, by the Constitution, nor prohibited by it to the states, are reserved to the states or to the people.’ To take a single step beyond the boundaries thus specially drawn around the powers of Congress, is to take possession of a boundless field of power, no longer susceptible of any definition.”",
  ],
};

const sedition: TrackPassage = {
  id: "ush2-sedition-1798",
  title: "Sedition Act, Section 2, 1798",
  intro: "Passed by a Federalist-controlled Congress and signed by President John Adams. Excerpt, abridged.",
  paragraphs: [
    "“If any person shall write, print, utter or publish … any false, scandalous and malicious writing or writings against the government of the United States, or either house of the Congress of the United States, or the President of the United States, with intent to defame … or to bring them … into contempt or disrepute; … then such person, being thereof convicted before any court of the United States having jurisdiction thereof, shall be punished by a fine not exceeding two thousand dollars, and by imprisonment not exceeding two years.”",
  ],
};

const inaugural1801: TrackPassage = {
  id: "ush2-jefferson-inaugural-1801",
  title: "Thomas Jefferson, First Inaugural Address, 1801",
  intro: "Delivered in Washington after the disputed presidential election of 1800. Excerpt, abridged.",
  paragraphs: [
    "“Let us, then, fellow-citizens, unite with one heart and one mind. … Every difference of opinion is not a difference of principle. We have called by different names brethren of the same principle. We are all republicans, we are all federalists. … Peace, commerce, and honest friendship with all nations, entangling alliances with none.”",
  ],
};

const holmes: TrackPassage = {
  id: "ush2-jefferson-holmes-1820",
  title: "Thomas Jefferson, letter to John Holmes, April 22, 1820",
  intro: "A private letter written from Monticello during the congressional debate over Missouri.",
  paragraphs: [
    "“But this momentous question, like a fire bell in the night, awakened and filled me with terror. I considered it at once as the knell of the Union. … We have the wolf by the ear, and we can neither hold him, nor safely let him go. Justice is in one scale, and self-preservation in the other.”",
  ],
};

const garrison: TrackPassage = {
  id: "ush2-garrison-1831",
  title: "William Lloyd Garrison, “To the Public,” The Liberator, January 1, 1831",
  intro: "The opening editorial of an abolitionist newspaper published in Boston.",
  paragraphs: [
    "“I am aware that many object to the severity of my language; but is there not cause for severity? I will be as harsh as truth, and as uncompromising as justice. On this subject, I do not wish to think, or speak, or write, with moderation. … I am in earnest—I will not equivocate—I will not excuse—I will not retreat a single inch—and I will be heard.”",
  ],
};

const calhoun: TrackPassage = {
  id: "ush2-calhoun-1837",
  title: "Senator John C. Calhoun, speech on the reception of abolition petitions, 1837",
  intro: "Delivered in the United States Senate by a senator from South Carolina. Excerpt, abridged.",
  paragraphs: [
    "“I hold that in the present state of civilization, where two races of different origin, and distinguished by color, and other physical differences, as well as intellectual, are brought together, the relation now existing in the slaveholding States between the two, is, instead of an evil, a good—a positive good.”",
  ],
};

const thoreau: TrackPassage = {
  id: "ush2-thoreau-1849",
  title: "Henry David Thoreau, “Resistance to Civil Government,” 1849",
  intro: "An essay based on a lecture given in Concord, Massachusetts. Excerpt, abridged.",
  paragraphs: [
    "“I think that we should be men first, and subjects afterward. It is not desirable to cultivate a respect for the law, so much as for the right. … Under a government which imprisons any unjustly, the true place for a just man is also a prison.”",
  ],
};

const polk: TrackPassage = {
  id: "ush2-polk-1846",
  title: "President James K. Polk, war message to Congress, May 11, 1846",
  intro: "Delivered after an armed clash between U.S. and Mexican troops north of the Rio Grande. Excerpt, abridged.",
  paragraphs: [
    "“The cup of forbearance had been exhausted even before the recent information from the frontier of the Del Norte. But now, after reiterated menaces, Mexico has passed the boundary of the United States, has invaded our territory and shed American blood upon the American soil. She has proclaimed that hostilities have commenced, and that the two nations are now at war.”",
  ],
};

const taney: TrackPassage = {
  id: "ush2-dredscott-1857",
  title: "Chief Justice Roger B. Taney, opinion of the Court in Dred Scott v. Sandford, 1857",
  intro: "Describing the views he attributed to the framers of the Constitution. Excerpt, abridged.",
  paragraphs: [
    "“They had for more than a century before been regarded as beings of an inferior order, and altogether unfit to associate with the white race, either in social or political relations; and so far inferior, that they had no rights which the white man was bound to respect.”",
  ],
};

const emancipation: TrackPassage = {
  id: "ush2-emancipation-1863",
  title: "President Abraham Lincoln, Emancipation Proclamation, January 1, 1863",
  intro: "Issued as an executive order during the Civil War. Excerpt, abridged.",
  paragraphs: [
    "“All persons held as slaves within any State or designated part of a State, the people whereof shall then be in rebellion against the United States, shall be then, thenceforward, and forever free; and the Executive Government of the United States, including the military and naval authority thereof, will recognize and maintain the freedom of such persons.”",
  ],
};

const thirteenth: TrackPassage = {
  id: "ush2-thirteenth-1865",
  title: "Thirteenth Amendment to the Constitution, Section 1, 1865",
  intro: "Ratified in December 1865.",
  paragraphs: [
    "“Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.”",
  ],
};

export const US_HISTORY_MCQ_2: Partial<Pick<ApBank, "mcq">> = {
  mcq: [
    ...set(fundamental, [
      [
        "Sourcing and situation",
        "The opening of the Fundamental Orders most clearly reflects the settlers’ belief that",
        "government is legitimate when a people form it by mutual agreement under God.",
        "authority over the colony must come from Parliament and royal officials.",
        "only members of the Church of England could hold political office.",
        "the king should appoint governors for each town in the valley.",
        "The settlers say they “associate and conjoin” themselves, joining religious duty with self-government by covenant rather than royal appointment.",
      ],
      [
        "Causation",
        "Which development most directly encouraged settlers to move to the Connecticut River valley in the 1630s?",
        "Puritan dissatisfaction with Massachusetts Bay and land opened by the Pequot War.",
        "A Spanish threat in Florida that required a northern buffer colony.",
        "The discovery of gold along the river in the early 1630s.",
        "A royal order that sent English convicts to settle New England.",
        "Settlers wanted land and greater local control, and the defeat of the Pequot in 1637 removed a major barrier to settlement along the river.",
      ],
      [
        "Comparison",
        "Like the Mayflower Compact, the Fundamental Orders show colonists",
        "creating a government by written agreement among themselves.",
        "accepting a proprietor’s control over all town land.",
        "following rules set directly by Parliament in London.",
        "rejecting religion as a basis for civil law.",
        "Both documents are covenants through which settlers organized themselves, though Connecticut’s was a fuller plan of government for towns along a river.",
      ],
      [
        "Continuity and change",
        "Which later development best continued the tradition of self-government seen in this document?",
        "The writing of state constitutions by elected delegates after 1776.",
        "The Navigation Acts of the 1660s regulating colonial trade.",
        "The creation of the Dominion of New England in 1686.",
        "The Stamp Act of 1765 taxing printed materials.",
        "State constitutions drafted by representatives of the people continued the idea that governments rest on written agreements, while the other items extended imperial control.",
      ],
    ]),
    ...set(franklin, [
      [
        "Sourcing and situation",
        "Franklin’s reference to “Palatine boors” most directly reflects",
        "worry that German immigrants would keep their own language and customs.",
        "a British plan to draft German settlers into the royal army.",
        "a German demand for independence in Pennsylvania in 1751.",
        "a colonial law that banned all immigration from Germany.",
        "Thousands of German-speaking settlers entered Pennsylvania in the 1700s, and Franklin worried about cultural separation from English colonists.",
      ],
      [
        "Sourcing and situation",
        "Franklin’s argument about population most likely was intended to",
        "show that the colonies were growing rapidly in ways that benefited the empire.",
        "call for colonial independence from Britain in the near future.",
        "persuade Parliament to close the Atlantic to colonial trade.",
        "argue that colonial land was nearly exhausted by settlement.",
        "Franklin used population reasoning to show the colonies’ rapid growth and value to Britain, not to attack British rule in 1751.",
      ],
      [
        "Causation",
        "Which factors best explain the rapid growth of the colonial population in the mid-1700s?",
        "High birth rates, abundant land and continuing immigration.",
        "A halt to all European immigration after the year 1700.",
        "Laws that ended indentured servitude in every colony.",
        "Strict limits on marriage in most colonial settlements.",
        "Cheap land encouraged early marriage and large families, and settlers kept arriving from Europe, so population roughly doubled every generation.",
      ],
      [
        "Continuity and change",
        "Franklin’s anxiety about newcomers is most similar to which later development?",
        "Nativist hostility toward Irish and German Catholic immigrants in the 1840s and 1850s.",
        "Passage of the Homestead Act of 1862, which granted land to settlers.",
        "Planter fear of slave revolts after Nat Turner’s rebellion in 1831.",
        "The Louisiana Purchase of 1803 and the Lewis and Clark expedition.",
        "Suspicion of immigrants who seemed culturally different recurred in the nativist movement and the Know-Nothing party before the Civil War.",
      ],
    ]),
    ...set(bacon, [
      [
        "Sourcing and situation",
        "Bacon’s grievances most clearly reflect the resentment of",
        "frontier colonists who felt ignored by wealthy planters near the governor.",
        "enslaved Africans seeking freedom in the Virginia tidewater.",
        "merchants angry about the Navigation Acts of the 1660s.",
        "Puritan ministers opposed to the Anglican Church.",
        "Bacon complained about taxes and the governor’s policy toward Native peoples, speaking for frontier settlers who wanted land and protection.",
      ],
      [
        "Causation",
        "Which conditions contributed to the rebellion Bacon led?",
        "Conflicts with Native peoples, falling tobacco prices and many landless former servants.",
        "A dispute over the creation of an Anglican bishop in Virginia.",
        "French conquest of Virginia’s coast and the loss of Jamestown.",
        "A parliamentary tax on tea imported into the colony.",
        "Frontier violence, hard economic times in the tobacco colony and a restless class of poor freedmen made many settlers willing to rebel.",
      ],
      [
        "Continuity and change",
        "Which change in Chesapeake labor is often linked to the fears raised by uprisings like Bacon’s?",
        "A gradual shift from indentured servants to enslaved Africans.",
        "A turn from tobacco to wheat as the colony’s main crop.",
        "The permanent end of the headright system in Virginia.",
        "A ban on African labor throughout the Chesapeake.",
        "Planters feared the discontent of poor white former servants and increasingly relied on enslaved Africans, whose labor could be controlled for life.",
      ],
      [
        "Comparison",
        "Which later movement most resembled Bacon’s Rebellion in its frontier grievances?",
        "The Regulator movements in the Carolina backcountry in the 1760s.",
        "The Hartford Convention of 1814 and its demands on Congress.",
        "The Seneca Falls Convention of 1848 and its demand for rights.",
        "The Nullification Crisis of 1832 over the tariff.",
        "Backcountry settlers in the Carolinas, like Bacon’s followers, complained that eastern elites ignored their needs and failed to provide protection.",
      ],
    ]),
    ...set(proclamation, [
      [
        "Sourcing and situation",
        "The Proclamation of 1763 was most likely issued in order to",
        "reduce costly conflicts with Native peoples after the Seven Years’ War.",
        "open all western land to unrestricted colonial settlement.",
        "punish colonists for destroying tea in Boston Harbor.",
        "recognize Native nations as fully independent powers.",
        "After Pontiac’s War, Britain wanted to avoid expensive frontier fighting by regulating settlement and land purchases.",
      ],
      [
        "Causation",
        "Which development most directly set the stage for this proclamation?",
        "Britain’s acquisition of French land east of the Mississippi River in 1763.",
        "The repeal of the Navigation Acts by Parliament.",
        "The adoption of the Declaration of Independence in Philadelphia.",
        "The passage of the Northwest Ordinance by Congress.",
        "Britain’s victory over France brought large new western lands that raised the question of how to govern them and handle Native peoples.",
      ],
      [
        "Comparison",
        "How did many colonists most likely react to the proclamation?",
        "Many land speculators and settlers resented the limit on western expansion.",
        "They welcomed the ban on land purchases as a protection for their farms.",
        "They treated it as a sign that Britain wanted to leave North America.",
        "They ignored it because no one had settled west of the Appalachians.",
        "Colonists who had fought for the Ohio country, and speculators like George Washington, saw the line as a barrier to land they expected to claim.",
      ],
      [
        "Sourcing and situation",
        "The phrase “who live under our protection” suggests that the British government",
        "claimed authority over Native nations while treating them as peoples with whom treaties were needed.",
        "regarded Native nations as fully equal to the Crown in every respect.",
        "intended to remove Native peoples from all of North America.",
        "had no policy at all toward Native nations after the war.",
        "The text pairs claims of Crown sovereignty with recognition of tribal hunting grounds that could be ceded only by purchase.",
      ],
    ]),
    ...set(declaration, [
      [
        "Sourcing and situation",
        "These grievances most clearly reflect the colonists’ belief that",
        "the Crown and Parliament had violated their rights as English subjects.",
        "the colonies should be governed by a hereditary nobility.",
        "religious toleration was destroying public order in the colonies.",
        "Britain had failed to defend the colonies in the Seven Years’ War.",
        "The charges about armies, taxes and juries claim that Britain broke traditional English rights, which the colonists used to justify separation.",
      ],
      [
        "Contextualization",
        "The complaint about standing armies is best understood in the context of",
        "the stationing and quartering of British troops in the colonies after 1763.",
        "Spanish raids on the southern frontier during the 1760s.",
        "militia training laws passed by the Continental Congress.",
        "the Confederation Congress’s plan to build a national navy.",
        "After the Seven Years’ War Britain kept troops in America, and the Quartering Act and the Boston garrison angered colonists.",
      ],
      [
        "Sourcing and situation",
        "The Declaration’s list of grievances was most likely written to",
        "justify separation to the world and win foreign support, especially from France.",
        "persuade the king to restore royal authority in the colonies.",
        "provide a detailed plan for the structure of a new government.",
        "gain the support of Loyalists in the thirteen colonies.",
        "The list gave reasons for rebellion that European powers, including France, could weigh before offering aid.",
      ],
      [
        "Continuity and change",
        "How did the Constitution of 1787 respond to the concern about standing armies?",
        "It gave Congress, not the president, the power to raise and fund armies.",
        "It banned all armies in time of peace across the nation.",
        "It allowed each state to keep a permanent army of its own.",
        "It let the president raise troops without congressional approval.",
        "The framers addressed fear of military power by placing control over the army’s creation and funding in the elected legislature.",
      ],
    ]),
    ...set(virginiaStatute, [
      [
        "Sourcing and situation",
        "The statute’s main purpose was to",
        "end government support for an established church in Virginia.",
        "make the Anglican Church the official religion of the state.",
        "require church attendance on Sundays for all residents.",
        "ban religious meetings held by dissenting congregations.",
        "Compulsory support for a ministry had favored the Anglican Church, and the statute ended that compulsion and any penalty for belief.",
      ],
      [
        "Causation",
        "Which intellectual influence most shaped the argument of the statute?",
        "Enlightenment ideas about reason, conscience and natural rights.",
        "Mercantilist ideas about colonial trade and manufacturing.",
        "The Puritan idea of a covenanted religious community.",
        "The Social Gospel movement’s concern for urban poverty.",
        "Jefferson wrote from Enlightenment ideas that belief cannot be forced and that individuals hold natural rights of conscience.",
      ],
      [
        "Continuity and change",
        "Which later provision most directly built on the principle in this statute?",
        "The religion clauses of the First Amendment.",
        "The three-fifths clause of the Constitution.",
        "The Sedition Act of 1798 and its penalties.",
        "The Missouri Compromise of 1820 and its line.",
        "Madison, who helped pass the statute, later wrote the First Amendment’s bar on an established church and on limits to free exercise.",
      ],
      [
        "Comparison",
        "Unlike seventeenth-century Massachusetts Bay, the statute",
        "separated civil rights from membership in or support for any church.",
        "required citizens to share a single religious doctrine.",
        "limited the right to vote to full church members.",
        "gave ministers control over the courts and schools.",
        "Massachusetts Bay tied civic life to church membership, while the Virginia statute treated religion as a private matter of conscience.",
      ],
    ]),
    ...set(constitution, [
      [
        "Sourcing and situation",
        "The wording of these clauses, which avoid the words “slave” and “slavery,” most likely reflects",
        "a compromise that protected slavery while keeping the word out of the text.",
        "unanimous agreement among delegates that slavery would end quickly.",
        "a desire to extend the slave trade indefinitely under federal law.",
        "the framers’ plan to abolish slavery in the western territories.",
        "Delegates from both regions needed the document ratified, so it protected slavery’s interests in indirect language that hid the word.",
      ],
      [
        "Causation",
        "The three-fifths clause was adopted mainly because",
        "Southern states wanted enslaved people counted to gain seats in the House.",
        "Northern states wanted to reduce the representation of free Black citizens.",
        "the Confederation Congress had already settled the ratio by treaty.",
        "enslaved people were to be given the vote in Southern states.",
        "Southern delegates sought to count enslaved people for representation, and Northern delegates accepted a partial count as a compromise.",
      ],
      [
        "Continuity and change",
        "Which later development most directly ended the three-fifths provision?",
        "The Fourteenth Amendment’s rule that representation counts the whole number of persons.",
        "The Missouri Compromise of 1820 dividing the Louisiana Purchase.",
        "The Compromise of 1850 admitting California as a free state.",
        "The Kansas-Nebraska Act of 1854 and popular sovereignty.",
        "The Fourteenth Amendment replaced the clause by apportioning representatives according to the whole number of persons in each state.",
      ],
      [
        "Contextualization",
        "The date set in the importation clause is best understood in light of",
        "the 1808 ban on importing slaves, though the domestic slave trade grew.",
        "the end of slavery in the South in the early nineteenth century.",
        "the rapid decline in the enslaved population after 1808.",
        "a federal plan to resettle freed people in Africa after 1808.",
        "Congress banned the African slave trade in 1808 as the clause allowed, yet cotton agriculture expanded the internal trade in enslaved people.",
      ],
    ]),
    ...set(bank, [
      [
        "Sourcing and situation",
        "Jefferson’s argument about the national bank rests on",
        "a strict reading that limits federal power to the powers listed.",
        "the belief that Congress may do whatever promotes the general welfare.",
        "a claim that the states should have no powers of their own.",
        "approval of Hamilton’s financial program as a whole.",
        "He cites the reserved powers principle to argue the Constitution does not list a power to charter a bank, so Congress lacks it.",
      ],
      [
        "Comparison",
        "Which position most directly opposed Jefferson’s view?",
        "Hamilton’s argument that the necessary and proper clause allowed implied powers.",
        "Madison’s belief that the states should nullify any federal law.",
        "Washington’s call to avoid foreign alliances.",
        "Adams’s support for the Sedition Act of 1798.",
        "Hamilton defended the bank as a means to carry out enumerated powers over taxes and commerce, favoring a broad reading.",
      ],
      [
        "Causation",
        "Disputes like this one most directly contributed to",
        "the formation of the first party system of Federalists and Democratic-Republicans.",
        "the end of the Articles of Confederation in 1787.",
        "the Louisiana Purchase of 1803.",
        "the Missouri Compromise of 1820.",
        "Disagreement over federal power and Hamilton’s program hardened into competing parties led by Hamilton and Jefferson in the 1790s.",
      ],
      [
        "Continuity and change",
        "Which later Supreme Court decision most directly rejected Jefferson’s reasoning?",
        "McCulloch v. Maryland (1819), which upheld a national bank under implied powers.",
        "Dred Scott v. Sandford (1857), which limited Congress in the territories.",
        "Plessy v. Ferguson (1896), which upheld segregation.",
        "Worcester v. Georgia (1832), which protected Cherokee lands.",
        "Chief Justice Marshall held that Congress could create a bank as a necessary and proper means, adopting Hamilton’s broad reading.",
      ],
    ]),
    ...set(sedition, [
      [
        "Contextualization",
        "The Sedition Act is best understood in the context of",
        "fear of French influence during the Quasi-War and bitter partisan conflict.",
        "the debate over the Louisiana Purchase in the early 1800s.",
        "the Panic of 1819 and the first major depression.",
        "the Nullification Crisis over the tariff of 1828.",
        "Federalists passed it during an undeclared naval conflict with France, fearing foreign sympathizers and the Republican press.",
      ],
      [
        "Sourcing and situation",
        "Prosecutions under this law were directed mainly at",
        "Democratic-Republican newspaper editors and critics of the Adams administration.",
        "Federalist newspaper editors who opposed the president.",
        "French diplomats working in the capital.",
        "Loyalists remaining from the Revolutionary era.",
        "The law covered false writings against the government, and Federalist officials used it against Republican editors and critics.",
      ],
      [
        "Causation",
        "Which response to the Sedition Act most directly followed?",
        "The Virginia and Kentucky Resolutions, which argued states could judge federal laws.",
        "The Hartford Convention, which met in New England in 1814.",
        "The Missouri Compromise, which settled a dispute over slavery.",
        "The chartering of the Bank of the United States.",
        "Madison and Jefferson wrote resolutions for state legislatures claiming the Act violated the First Amendment and the states’ authority.",
      ],
      [
        "Comparison",
        "Which later law most resembles the Sedition Act in limiting criticism of the government?",
        "The Sedition Act of 1918, passed during the First World War.",
        "The Fugitive Slave Act of 1850 on runaways.",
        "The Homestead Act of 1862 on western land.",
        "The Pendleton Act of 1883 on civil service.",
        "Both laws punished expression critical of the government during periods of foreign danger, which tested the First Amendment.",
      ],
    ]),
    ...set(inaugural1801, [
      [
        "Sourcing and situation",
        "Jefferson’s statement that “we are all republicans, we are all federalists” was most likely meant to",
        "calm partisan bitterness after a hard-fought election.",
        "promise to appoint only Republicans to federal office.",
        "announce the end of the Federalist Party’s existence.",
        "call for a new constitutional convention in the capital.",
        "After the heated election of 1800, which went to the House of Representatives, Jefferson tried to ease fears of reprisals.",
      ],
      [
        "Continuity and change",
        "Jefferson’s foreign-policy statement most clearly continued the advice of",
        "Washington’s Farewell Address warning against entangling alliances.",
        "the Monroe Doctrine on European colonies in the Americas.",
        "Theodore Roosevelt’s Corollary on intervention in Latin America.",
        "the Truman Doctrine on aid to Greece and Turkey.",
        "Washington had urged avoiding permanent alliances, and Jefferson adopted nearly the same phrase for his own policy.",
      ],
      [
        "Contextualization",
        "The election of 1800 is often called a “revolution” because it",
        "marked the first peaceful transfer of power between opposing parties.",
        "ended slavery in the District of Columbia and in the territories.",
        "established the electoral college as a method of choosing presidents.",
        "gave Congress control over the appointment of Supreme Court justices.",
        "Power passed from Federalists to Republicans by vote and without violence, which showed the new system could survive party conflict.",
      ],
      [
        "Causation",
        "Which action by Jefferson’s administration most challenged his own strict view of federal power?",
        "The Louisiana Purchase of 1803, which lacked a clear constitutional basis.",
        "The repeal of the whiskey excise tax on frontier farmers.",
        "The reduction of the national debt through spending cuts.",
        "The cut in the size of the army and navy.",
        "Jefferson doubted the Constitution authorized buying territory yet agreed to the purchase, an example of practical needs shaping his policy.",
      ],
    ]),
    ...set(holmes, [
      [
        "Sourcing and situation",
        "The “fire bell in the night” most directly refers to the",
        "congressional dispute over admitting Missouri as a slave state.",
        "Hartford Convention of New England Federalists.",
        "uprising led by Nat Turner in Virginia.",
        "Supreme Court decision in the Dred Scott case.",
        "The letter was written during the 1820 debate over Missouri, which raised the question of slavery’s expansion and alarmed Jefferson.",
      ],
      [
        "Sourcing and situation",
        "Jefferson’s point of view in this letter is best described as that of",
        "a slaveholder who saw slavery as unjust but feared the consequences of ending it.",
        "an abolitionist demanding the immediate emancipation of all enslaved people.",
        "a Northern manufacturer opposed to the spread of slavery.",
        "a Southern planter who defended slavery as a positive good.",
        "By saying “justice is in one scale, and self-preservation in the other,” he admits the moral problem yet stresses the danger to white Southerners.",
      ],
      [
        "Causation",
        "Which terms were part of the compromise that settled the Missouri dispute?",
        "Missouri entered as a slave state, Maine as a free state, and slavery was barred north of 36°30′.",
        "Missouri entered as a free state and slavery was banned in all territories.",
        "Slavery was allowed in all territories if settlers voted for it.",
        "The Union was divided into northern and southern republics.",
        "The Missouri Compromise kept the balance of slave and free states and drew a line across the Louisiana Purchase.",
      ],
      [
        "Continuity and change",
        "Which later law most directly overturned the line drawn in 1820?",
        "The Kansas-Nebraska Act of 1854.",
        "The Compromise of 1850 on California.",
        "The Homestead Act of 1862 on western land.",
        "The Wade-Davis Bill of 1864 on Reconstruction.",
        "The Kansas-Nebraska Act let settlers decide the slavery question and repealed the Missouri Compromise line, renewing sectional conflict.",
      ],
    ]),
    ...set(garrison, [
      [
        "Sourcing and situation",
        "Garrison’s language most clearly reflects the goals of",
        "abolitionists who demanded the immediate end of slavery.",
        "colonization advocates seeking gradual resettlement of freed people.",
        "moderate reformers who favored compensation for slaveholders.",
        "Free Soilers seeking only to halt slavery’s expansion.",
        "He rejects “moderation” and promises uncompromising language, the stance of immediatists who broke with gradual emancipation plans.",
      ],
      [
        "Contextualization",
        "Which broader movement most helped inspire abolitionists like Garrison?",
        "The religious revival and reform spirit of the Second Great Awakening.",
        "The Enlightenment skepticism of the 1700s toward organized religion.",
        "The Social Darwinism of the Gilded Age.",
        "The Progressive movement’s concern with trusts.",
        "Many abolitionists saw slavery as a sin and drew moral energy from revival preaching and other antebellum reform efforts.",
      ],
      [
        "Comparison",
        "Garrison’s position differed most clearly from that of the American Colonization Society because he",
        "rejected resettlement abroad and insisted that Black Americans be freed and remain citizens.",
        "supported sending freed people to Liberia over time.",
        "defended slavery as a positive good for both races.",
        "favored the enforcement of the Fugitive Slave Act.",
        "Garrison condemned colonization as a way to protect slavery, while the Society promoted sending free Black people to Africa.",
      ],
      [
        "Causation",
        "Which response in the South most directly followed the growth of abolitionist publications?",
        "Efforts to block abolitionist mail and to silence petitions to Congress.",
        "State laws that ended slavery by gradual emancipation.",
        "A ban on the export of cotton to Britain.",
        "The adoption of the Wilmot Proviso by Southern legislatures.",
        "Southerners feared antislavery pamphlets, which led to mail censorship and the House gag rule on petitions in the 1830s.",
      ],
    ]),
    ...set(calhoun, [
      [
        "Sourcing and situation",
        "Calhoun delivered this speech most likely to",
        "defend slavery against abolitionist petitions presented to the Senate.",
        "propose a gradual end to slavery in the Southern states.",
        "argue for the protection of Native lands from removal.",
        "support the colonization of freed people in Africa.",
        "The speech responded to petitions against slavery and argued that the institution was beneficial, which served Southern political goals.",
      ],
      [
        "Continuity and change",
        "How does Calhoun’s claim differ from the view many Southern leaders held in the late 1700s?",
        "He called slavery a positive good rather than a necessary evil.",
        "He supported ending the slave trade in 1808 by federal law.",
        "He favored emancipation by state law over time.",
        "He believed slavery should be banned in the territories.",
        "Founding-era Southerners like Jefferson spoke of slavery as an evil they could not end, whereas Calhoun defended it as beneficial.",
      ],
      [
        "Contextualization",
        "Which development of the 1830s most helped provoke defenses like this one?",
        "The rise of organized abolitionism and Nat Turner’s rebellion.",
        "The Panic of 1857 and the collapse of Northern banks.",
        "The Dred Scott decision of the Supreme Court.",
        "The Kansas-Nebraska Act and the violence in Kansas.",
        "Turner’s 1831 revolt and Garrison’s movement alarmed slaveholders and moved them to justify slavery openly.",
      ],
      [
        "Causation",
        "Defenses of slavery like this one most directly contributed to",
        "deeper sectional division, as Southerners saw slavery as central to their society.",
        "support for gradual emancipation across the South.",
        "the end of the Whig Party in the 1830s.",
        "a national consensus on the future of slavery.",
        "By presenting slavery as a permanent good, leaders hardened Southern positions and widened the gap with Northern critics.",
      ],
    ]),
    ...set(thoreau, [
      [
        "Contextualization",
        "Thoreau’s essay was most directly influenced by his opposition to",
        "the Mexican-American War and the expansion of slavery.",
        "the Bank War between Jackson and Biddle.",
        "the Alien and Sedition Acts of the 1790s.",
        "the Panic of 1819 and the resulting depression.",
        "Thoreau refused to pay a poll tax in protest of slavery and the war with Mexico, and the essay explained his act.",
      ],
      [
        "Sourcing and situation",
        "Thoreau’s essay is best understood as an expression of",
        "transcendentalist emphasis on individual conscience over government authority.",
        "Federalist support for a strong central government.",
        "the Social Gospel’s call to improve city life.",
        "Manifest Destiny’s faith in a national mission.",
        "Transcendentalists valued conscience and self-reliance, and Thoreau argued that the individual’s sense of right outranked the law.",
      ],
      [
        "Comparison",
        "Unlike South Carolina’s nullification in 1832, Thoreau’s protest was",
        "an individual’s moral resistance accepting punishment, not a state’s claim to void federal law.",
        "a state’s constitutional claim to cancel a federal law.",
        "backed by an armed uprising against the government.",
        "a proposal that Massachusetts leave the Union.",
        "Nullification claimed state sovereignty over federal law, while Thoreau accepted jail to stress personal moral duty.",
      ],
      [
        "Continuity and change",
        "Which later leaders most directly drew on Thoreau’s ideas of civil disobedience?",
        "Mohandas Gandhi and Martin Luther King Jr.",
        "Andrew Carnegie and John D. Rockefeller.",
        "Theodore Roosevelt and William Howard Taft.",
        "Joseph McCarthy and Richard Nixon.",
        "Gandhi and King both cited Thoreau when they built nonviolent campaigns on breaking unjust laws and accepting the penalty.",
      ],
    ]),
    ...set(polk, [
      [
        "Sourcing and situation",
        "Polk most likely used the phrase “American blood upon the American soil” in order to",
        "persuade Congress that Mexico had started the war and justify a declaration.",
        "ask Congress to open peace talks with the Mexican government.",
        "propose the annexation of the Oregon country.",
        "defend the Texas annexation treaty before the Senate.",
        "Polk needed Congress, which holds the power to declare war, to see the clash as an invasion of U.S. territory by Mexico.",
      ],
      [
        "Causation",
        "The dispute over where the border lay arose most directly from",
        "the annexation of Texas and disagreement over the Nueces and the Rio Grande.",
        "the Louisiana Purchase and its unclear western limits.",
        "the Gadsden Purchase and the southern railroad route.",
        "the Oregon Treaty with Great Britain.",
        "Mexico claimed the Nueces River as the boundary, but Texas and then the United States claimed land to the Rio Grande.",
      ],
      [
        "Comparison",
        "Which group most strongly challenged Polk’s version of events?",
        "Whig critics, including Abraham Lincoln, who questioned whether the clash occurred on American soil.",
        "Southern Democrats who opposed all expansion.",
        "New England Federalists of the early republic.",
        "Populists in the Midwest in the 1890s.",
        "Whigs saw the war as a pretext for expansion and demanded to know the exact spot, and Lincoln introduced the “spot resolutions.”",
      ],
      [
        "Continuity and change",
        "The result of the war most directly renewed debate over",
        "whether slavery would spread into the lands taken from Mexico.",
        "the power of the national bank and its branches.",
        "the ratification of the Constitution by the states.",
        "the admission of Missouri to the Union.",
        "The Treaty of Guadalupe Hidalgo added California and the Southwest, and the Wilmot Proviso and later compromises centered on slavery there.",
      ],
    ]),
    ...set(taney, [
      [
        "Sourcing and situation",
        "Taney’s reasoning in this passage rests on the claim that",
        "the framers saw Black people as outside the political community.",
        "the Constitution guaranteed equal rights to all persons.",
        "Congress held broad power to end slavery in the territories.",
        "states could confer national citizenship on any resident.",
        "Taney said the framers viewed Black Americans as inferior and not part of the “people,” so they could not be citizens.",
      ],
      [
        "Causation",
        "The Court’s decision most directly resulted in which political consequence?",
        "Republicans grew in strength by opposing the ruling and the spread of slavery.",
        "The Whig Party regained control of Congress in 1858.",
        "The Missouri Compromise was strengthened and extended.",
        "Northern states ended their personal liberty laws.",
        "The ruling that Congress could not bar slavery from the territories angered many Northerners and fed the new Republican Party.",
      ],
      [
        "Comparison",
        "Which later provision most directly overturned Taney’s holding on citizenship?",
        "The Citizenship Clause of the Fourteenth Amendment.",
        "The Missouri Compromise of 1820.",
        "The Kansas-Nebraska Act of 1854.",
        "The Compromise of 1850.",
        "The Fourteenth Amendment declared that all persons born or naturalized in the United States are citizens, reversing the Dred Scott holding.",
      ],
      [
        "Contextualization",
        "The decision should be understood in the context of",
        "sectional conflict over slavery in the territories during the 1850s.",
        "the charter debate over the Second Bank of the United States.",
        "the entry of the United States into the First World War.",
        "the negotiation of the Jay Treaty with Britain.",
        "Taney’s ruling came amid the struggle over Kansas and the Compromise of 1850, and it tried to settle slavery in favor of the South.",
      ],
    ]),
    ...set(emancipation, [
      [
        "Sourcing and situation",
        "The proclamation applied only to areas “in rebellion” most likely because Lincoln",
        "acted as commander in chief under war powers and wished to keep the loyal border states.",
        "wanted to leave slavery in place in the Confederacy.",
        "lacked any support among Northerners in 1863.",
        "feared a British invasion of the Northern states.",
        "He justified the order as a war measure against rebel states, so it did not reach loyal Delaware, Kentucky, Maryland and Missouri.",
      ],
      [
        "Causation",
        "Which result of the proclamation most directly helped the Union war effort?",
        "Black men were allowed to enlist in the Union army and navy.",
        "The Confederacy surrendered within weeks of the order.",
        "Britain declared war on the Confederate government.",
        "The border states seceded from the Union in protest.",
        "The order opened enlistment to Black soldiers, and about 180,000 served, adding manpower and moral force to the Union cause.",
      ],
      [
        "Continuity and change",
        "Which change in the purpose of the Civil War is best shown by this document?",
        "The war expanded from restoring the Union to include ending slavery.",
        "The war moved from ending slavery to restoring the Union only.",
        "The war shifted to a fight over tariffs and banks.",
        "The war became a conflict over the annexation of Texas.",
        "Lincoln first stressed preserving the Union, but this order made emancipation a Union war aim.",
      ],
      [
        "Contextualization",
        "Which international effect did Lincoln’s order help produce?",
        "It made recognition of the Confederacy by Britain and France less likely.",
        "It led Britain to blockade Northern ports in retaliation.",
        "It caused France to join the Union in the war.",
        "It ended the Union naval blockade of Southern ports.",
        "By tying the Union to the end of slavery, the proclamation made it harder for antislavery Britain and France to aid the Confederacy.",
      ],
    ]),
    ...set(thirteenth, [
      [
        "Sourcing and situation",
        "The exception for punishment of crime later allowed Southern states to",
        "use convict leasing and vagrancy laws to control Black laborers.",
        "restore slavery by constitutional amendment.",
        "send freed people to Liberia at public expense.",
        "give land to freed people in the former Confederacy.",
        "Black Codes and convict leasing used criminal charges to force Black workers into labor, using the amendment’s exception.",
      ],
      [
        "Continuity and change",
        "Compared with the Emancipation Proclamation, the Thirteenth Amendment",
        "ended slavery throughout the United States, including the border states.",
        "freed only slaves in areas under Confederate control.",
        "gave citizenship to all freed people born in the country.",
        "guaranteed freed people the right to vote in every state.",
        "The Proclamation covered only rebel areas, while the amendment banned slavery everywhere, including loyal border states.",
      ],
      [
        "Causation",
        "Which development most directly led Congress to pass the Civil Rights Act of 1866?",
        "The Black Codes enacted by Southern states.",
        "The Panic of 1873 and the long depression.",
        "The Compromise of 1877 ending Reconstruction.",
        "The Dawes Act and the allotment of Native lands.",
        "Southern states passed laws limiting freed people’s rights, which led Congress to define citizenship and equal protection in 1866.",
      ],
      [
        "Contextualization",
        "The amendment was ratified at a time when",
        "Union victory in the Civil War had destroyed the Confederacy’s ability to protect slavery.",
        "Southern states controlled both houses of Congress.",
        "the Union was still fighting a large Confederate army.",
        "the Supreme Court had just upheld slavery in the territories.",
        "Ratification came in December 1865 after the Confederacy’s defeat, with the former Confederate states required to approve it.",
      ],
    ]),
  ],
};
