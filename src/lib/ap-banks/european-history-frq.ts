import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
const id = () => `euh-frq-${frq.length + 1}`;

/** Short answer: a source and three tasks, one point each. Sources are invented for Preplira practice. */
function saq(
  title: string,
  source: string,
  a: [string, string],
  b: [string, string],
  c: [string, string],
) {
  const i = id();
  frq.push({
    id: i,
    title,
    part: "Short answer",
    skill: "Short answer",
    stimulus: { id: i, title, paragraphs: [`${source} Source written for Preplira practice.`] },
    parts: [a, b, c].map(([prompt, sample], k) => ({
      label: "ABC"[k]!,
      prompt,
      guide: ["1 point: a correct, specific response that answers the task."],
      sample,
    })),
  });
}

saq(
  "Humanist education",
  "“Reading the ancients in their own tongue teaches us to judge, not merely to repeat. A ruler who knows history will not be ruled by flatterers.” Italian humanist, 1400s.",
  [
    "Identify one way the passage reflects the ideas of Renaissance humanism.",
    "It values study of classical texts in the original languages as a guide to judgment.",
  ],
  [
    "Explain one way the printing press contributed to the spread of humanist ideas.",
    "Printing made classical and humanist books cheaper, so many more readers could obtain them.",
  ],
  [
    "Explain one way that humanism and the Protestant Reformation were connected.",
    "Humanist study of original texts led reformers to question church teaching and to read scripture directly.",
  ],
);
saq(
  "Silver and prices",
  "A table shows Spanish silver imports rising from 200 tons a year in 1500 to 2,700 tons a year in 1590 and a threefold rise in Castilian prices.",
  [
    "Identify one economic effect shown by the table.",
    "The rising money supply caused inflation, with prices rising about threefold.",
  ],
  [
    "Explain one way Spain used its American wealth.",
    "Spain used much of the silver to finance wars and to import goods rather than building industry.",
  ],
  [
    "Explain one way colonial wealth changed economic relationships in Europe.",
    "Atlantic trade shifted power toward countries on the Atlantic, such as the Dutch and English, that built commerce.",
  ],
);
saq(
  "A reformer’s pamphlet",
  "“Faith alone justifies; scripture alone guides. The pope has no power to sell forgiveness, and every believer may read God’s word in the common tongue.” German pamphlet, 1520s.",
  [
    "Identify one belief expressed that differed from Catholic teaching.",
    "The pamphlet teaches justification by faith alone and rejects the sale of indulgences.",
  ],
  [
    "Explain one way political leaders influenced the course of the Reformation.",
    "German princes protected Lutheranism, which let reform survive and spread in their territories.",
  ],
  [
    "Explain one way the Catholic Church responded to the Protestant challenge.",
    "It held the Council of Trent, which reaffirmed doctrine and reformed clerical discipline, and it founded the Jesuits.",
  ],
);
saq(
  "Religious settlement",
  "A treaty states that each ruler may choose Lutheranism or Catholicism for his territory, and subjects who disagree may emigrate.",
  [
    "Identify the principle that the treaty expresses.",
    "It expresses the principle that the ruler decides the religion of his territory.",
  ],
  [
    "Explain one limitation of the settlement.",
    "It excluded Calvinists, so conflict remained, and it later helped lead to wider war.",
  ],
  [
    "Explain one way the Peace of Westphalia later changed the arrangement.",
    "It recognized Calvinism and affirmed the sovereignty of the German states within the empire.",
  ],
);
saq(
  "The Sun King",
  "A courtier’s diary reports that the king’s daily routine, from rising to bed, is a public ceremony attended by great nobles, and that he governs with ministers of common birth.",
  [
    "Identify one way the diary shows Louis XIV strengthening royal power.",
    "He drew nobles to court ceremony so they depended on him and left their local power bases.",
  ],
  [
    "Explain one economic policy of absolutist France.",
    "Colbert’s mercantilism promoted manufacturing and tariffs to increase exports and royal revenue.",
  ],
  [
    "Explain one way absolutism in France differed from constitutionalism in England.",
    "French kings ruled without an effective parliament, while English monarchs had to share power with Parliament.",
  ],
);
saq(
  "Newton and reason",
  "An essay of 1730 claims that the laws that govern the planets can be known by mathematics, and that society, too, can be improved by reason rather than by tradition.",
  [
    "Identify one way the passage reflects the Scientific Revolution.",
    "It credits mathematical laws and observation as the way to know nature.",
  ],
  [
    "Explain one way Enlightenment thinkers applied scientific reasoning to society.",
    "They tried to discover natural laws of politics and economics, such as Smith’s market laws.",
  ],
  [
    "Explain one way the Enlightenment challenged traditional authority.",
    "Writers such as Voltaire criticized the church and divine-right monarchy using reason and demanded toleration.",
  ],
);
saq(
  "The Third Estate",
  "A list of grievances from a village in 1789 asks that all pay taxes equally, that feudal dues cease, and that the Estates General vote by head.",
  [
    "Identify one grievance of the Third Estate shown here.",
    "They wanted an end to tax privilege and feudal dues.",
  ],
  [
    "Explain one reason the king called the Estates General.",
    "The state faced a fiscal crisis from debt after costly wars, and he needed new taxes.",
  ],
  [
    "Explain one way the Revolution changed French society by 1791.",
    "The Assembly abolished feudal privileges and issued the Declaration of the Rights of Man.",
  ],
);
saq(
  "Napoleon’s empire",
  "A proclamation of 1808 states that the Napoleonic Code now governs the conquered kingdom, that nobles lose legal privilege, and that all merchants must follow the blockade of British trade.",
  [
    "Identify one way Napoleon spread revolutionary principles.",
    "The Code guaranteed legal equality and ended feudal privilege in conquered lands.",
  ],
  [
    "Explain one reason the blockade of British trade failed.",
    "Smuggling and resistance to the cost of the policy made it hard to enforce.",
  ],
  [
    "Explain one way French rule encouraged nationalism in other lands.",
    "Occupation and heavy demands produced resentment, and resistance in Spain and Germany fostered national feeling.",
  ],
);
saq(
  "Factory conditions",
  "A parliamentary report of 1833 describes children working thirteen hours in textile mills and sleeping near the machines.",
  [
    "Identify one effect of industrialization shown in the report.",
    "Factories brought long hours and harsh working conditions, including child labor.",
  ],
  [
    "Explain one government response to such conditions.",
    "Parliament passed Factory Acts that limited hours and ages and created inspectors.",
  ],
  [
    "Explain one way workers responded.",
    "Workers formed trade unions and joined movements such as Chartism to win political and economic rights.",
  ],
);
saq(
  "Unification",
  "A letter of 1862 from a Prussian minister declares that the great questions of the age will be decided not by speeches and votes but by iron and blood.",
  [
    "Identify the policy the passage reflects.",
    "It reflects Realpolitik, the use of power and force for national goals.",
  ],
  [
    "Explain one way Bismarck used war to unify Germany.",
    "Wars against Denmark, Austria and France created a North German Confederation and then the German Empire.",
  ],
  [
    "Explain one way Italian unification differed from German unification.",
    "Italian unification involved Piedmont’s diplomacy and popular volunteers such as Garibaldi, while Prussia relied on its army.",
  ],
);
saq(
  "The Great War’s settlement",
  "A treaty of 1919 requires Germany to accept responsibility for the war, pay reparations and limit its army, while President Wilson’s plan had promised self-determination.",
  [
    "Identify one term of the treaty that caused German resentment.",
    "The war guilt clause and reparations were seen as humiliating.",
  ],
  [
    "Explain one way the settlement contributed to later instability.",
    "Economic burdens and national humiliation helped extremist movements gain support in Germany.",
  ],
  [
    "Explain one way the principle of self-determination shaped the new map.",
    "New states such as Poland and Czechoslovakia were created from the old empires.",
  ],
);
saq(
  "The Iron Curtain",
  "A speech of 1946 warns that an iron curtain has descended across the Continent and that Eastern European capitals lie within a Soviet sphere.",
  [
    "Identify one way the Soviet Union extended control after 1945.",
    "It installed communist governments in Eastern European states occupied by its army.",
  ],
  [
    "Explain one Western response to Soviet expansion.",
    "The United States offered the Marshall Plan and the Truman Doctrine, and formed NATO.",
  ],
  [
    "Explain one factor that contributed to the end of Soviet control in Eastern Europe.",
    "Reform under Gorbachev, economic stagnation and protest movements such as Solidarity weakened the system.",
  ],
);

/** Document-based question: invented documents with a prompt and a seven-point guide. */
function dbq(title: string, prompt: string, docs: [string, string][], sample: string) {
  const i = id();
  frq.push({
    id: i,
    title,
    part: "Document-based question",
    skill: "Document-based question",
    stimulus: {
      id: i,
      title,
      paragraphs: [
        prompt,
        ...docs.map(
          ([who, text], k) => `Document ${k + 1} (${who}; written for Preplira practice): ${text}`,
        ),
      ],
    },
    parts: [
      {
        label: "Essay",
        prompt: `Write an essay that responds to the prompt: ${prompt}`,
        guide: [
          "1 point: responds with a historically defensible thesis.",
          "1 point: contextualizes the topic with relevant broader historical developments.",
          "1 point: uses the content of at least three documents.",
          "1 point: uses the content of at least six documents.",
          "1 point: supports an argument with evidence from at least three documents.",
          "1 point: uses additional specific evidence beyond the documents.",
          "1 point: explains the point of view, purpose, situation or audience of at least three documents.",
          "1 point: demonstrates a complex understanding through nuance or connections.",
        ],
        sample,
      },
    ],
  });
}

dbq(
  "Atlantic trade and European states",
  "Evaluate the extent to which trade in the Atlantic world changed European societies between 1500 and 1700.",
  [
    [
      "a Spanish official’s report",
      "Each year the fleet carries silver that pays the king’s soldiers, yet the price of bread in Seville has doubled.",
    ],
    [
      "a Dutch merchant’s letter",
      "We have sold shares in the voyage to thirty investors, and so the loss of one ship will not ruin any single man.",
    ],
    [
      "a Portuguese priest’s sermon",
      "The coasts of Africa are filled with merchants, and many in this kingdom grow rich on the sale of captives.",
    ],
    [
      "an English pamphlet",
      "Our sugar from the islands has become so common that even the laborer sweetens his drink.",
    ],
    [
      "a French minister’s memorandum",
      "The kingdom must send out ships and require its colonies to trade with us alone, or we will enrich our rivals.",
    ],
    [
      "a Spanish colonist’s petition",
      "The Indians die in the mines by thousands, and we ask the crown for more laborers from Africa.",
    ],
  ],
  "Atlantic trade changed European societies greatly. Silver caused inflation in Spain, joint-stock companies spread financial risk in the Netherlands, and mercantilist policy pushed states such as France to regulate trade, though much of the traditional social order remained, so change was extensive but uneven.",
);
dbq(
  "Reform and religious conflict",
  "Evaluate the extent to which the Reformation transformed political life in Europe between 1517 and 1648.",
  [
    [
      "a German prince’s edict",
      "The territory shall follow the faith of its prince, and the bishop’s courts are no longer to hear our subjects’ causes.",
    ],
    [
      "a Catholic cardinal’s letter",
      "The heretics seize church lands and call it reform; let the council reaffirm the faith and train priests properly.",
    ],
    [
      "a Huguenot noble’s memoir",
      "We are told to attend mass or leave the kingdom, but our consciences belong to God, not to the king.",
    ],
    [
      "an English statute",
      "The king is the supreme head of the church within this realm, and no foreign power shall hear appeals.",
    ],
    [
      "a peasant’s petition",
      "We ask only that the gospel be preached and that our lords not demand more labor than before.",
    ],
    [
      "a soldier’s account of the war",
      "Whole villages are burned; there is no difference now between Catholic and Protestant lands, only ruin.",
    ],
  ],
  "The Reformation changed politics by letting princes and kings take control of religion, as in Germany and England, and by causing wars such as the Thirty Years’ War, but the Peace of Westphalia showed that states, not religion, were becoming the basis of political order.",
);
dbq(
  "Enlightenment and revolution",
  "Evaluate the extent to which Enlightenment ideas caused the French Revolution of 1789.",
  [
    [
      "a philosophe’s essay",
      "Authority that rests on force alone has no right to command; the people alone can give consent.",
    ],
    [
      "a noble’s diary",
      "The new books are read in every salon, and even the ladies speak of liberty.",
    ],
    [
      "a royal minister’s report",
      "The treasury is empty and the privileged orders refuse to pay what they owe.",
    ],
    [
      "a village’s list of grievances",
      "Let the feudal dues cease and let the taxes fall equally upon all.",
    ],
    [
      "a National Assembly declaration",
      "Sovereignty resides in the nation, and men are born free and equal in rights.",
    ],
    [
      "a bishop’s warning",
      "These doctrines of equality will unsettle the altar and the throne alike.",
    ],
  ],
  "Enlightenment ideas gave the revolutionaries a language of rights and consent, but financial crisis and grievances about privilege were equally important causes, so ideas shaped the Revolution more than they started it.",
);
dbq(
  "Industrial society",
  "Evaluate the extent to which industrialization changed the lives of ordinary people in Britain between 1780 and 1850.",
  [
    [
      "a mill owner’s letter",
      "The machines turn out cloth at a tenth the old cost, and the hands I employ earn regular wages.",
    ],
    [
      "a parliamentary report",
      "The children stand thirteen hours at the frame, and many are lame by the age of fifteen.",
    ],
    [
      "a hand weaver’s petition",
      "The power loom has taken our livelihood, and our families are now at the mercy of the parish.",
    ],
    [
      "a physician’s survey",
      "In the courts of the new town, fifty persons share a single privy, and fever never leaves them.",
    ],
    [
      "a Chartist handbill",
      "The working man has no vote, though he pays the taxes that support the state.",
    ],
    [
      "an economist’s lecture",
      "Competition and the division of labor have raised the wealth of the nation beyond all precedent.",
    ],
  ],
  "Industrialization changed ordinary lives greatly by creating factory labor, urban crowding and new demands for political rights, although some gained higher wages and cheaper goods, so the effects were deep but unequal.",
);
dbq(
  "Cold War Europe",
  "Evaluate the extent to which the Cold War shaped the political and economic development of Europe between 1945 and 1991.",
  [
    [
      "a U.S. aid statement",
      "Our aim is the revival of a working economy so that free institutions may exist.",
    ],
    [
      "a Soviet newspaper editorial",
      "The capitalist powers have formed a military bloc against the peace-loving peoples.",
    ],
    [
      "a West German chancellor’s speech",
      "Only integration with the Western community will secure our freedom and our prosperity.",
    ],
    [
      "a Polish worker’s declaration",
      "We demand an independent trade union and the right to strike.",
    ],
    [
      "a Czech reformer’s program",
      "Socialism must be given a human face, with freedom of speech and of press.",
    ],
    [
      "a Soviet leader’s address",
      "We need openness and restructuring if our country is to move forward.",
    ],
  ],
  "The Cold War strongly shaped Europe by dividing it into two blocs, with American aid helping Western recovery and integration, while Eastern Europe was subordinated to Moscow until reform and protest brought change, but internal forces also mattered.",
);

/** Long essay: a prompt with a six-point guide. */
function leq(title: string, prompt: string, sample: string) {
  const i = id();
  frq.push({
    id: i,
    title,
    part: "Long essay",
    skill: "Long essay",
    parts: [
      {
        label: "Essay",
        prompt,
        guide: [
          "1 point: responds with a historically defensible thesis that establishes a line of reasoning.",
          "1 point: describes a broader historical context relevant to the prompt.",
          "1 point: provides specific examples of evidence relevant to the topic.",
          "1 point: uses specific evidence to support an argument in response to the prompt.",
          "1 point: uses historical reasoning such as causation or comparison to frame the argument.",
          "1 point: demonstrates a complex understanding through nuance, corroboration or qualification.",
        ],
        sample,
      },
    ],
  });
}

leq(
  "Absolutism and constitutionalism",
  "Evaluate the extent to which absolutism or constitutionalism best describes European states in the seventeenth century.",
  "France under Louis XIV shows absolutism, with royal ministers and a court that tamed the nobles, while England after the Glorious Revolution limited the crown through Parliament; therefore both existed, with their outcomes depending on conflicts over taxes and religion.",
);
leq(
  "The Scientific Revolution",
  "Evaluate the extent to which the Scientific Revolution changed European thought between 1550 and 1750.",
  "The Scientific Revolution changed thought by replacing the Earth-centered view with the Copernican model, by promoting experiment and mathematical law as in Bacon and Newton, and by encouraging the Enlightenment, though religious belief remained strong.",
);
leq(
  "Nationalism",
  "Evaluate the extent to which nationalism changed European politics between 1815 and 1914.",
  "Nationalism unified Italy and Germany and challenged the Habsburg and Ottoman empires, but conservative powers resisted until the revolutions and wars of 1848 to 1871 changed the map; hence its effect was large but gradual.",
);
leq(
  "The causes of the First World War",
  "Evaluate the relative importance of alliance systems, nationalism and imperial rivalry as causes of the First World War.",
  "Nationalism in the Balkans started the crisis, but the alliance system turned a regional crisis into a general war, while imperial and naval rivalry had long increased tension; thus alliances were the most important in widening the conflict.",
);
leq(
  "The Cold War and Europe",
  "Evaluate the extent to which the Cold War shaped European integration between 1945 and 1992.",
  "The Cold War encouraged Western integration through the Marshall Plan and the Coal and Steel Community, which tied France and Germany together, though economic goals and fear of another European war were also important, so the Cold War was a major but not sole cause.",
);

export const EUROPEAN_HISTORY_FRQ: Partial<ApBank> = { frq };
