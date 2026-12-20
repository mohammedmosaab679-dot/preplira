import type { ApBank, ApFrq, ApFrqPart } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/*
 * AP European History free response: short answer (3 points), document-based question (7 points)
 * and long essay (6 points). Stimulus excerpts are either brief, attributed passages from widely
 * translated public-domain works or text written for Preplira practice; invented sources are
 * labeled as such.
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

type P3 = [prompt: string, guide: string, sample: string];

function saq(id: string, skill: string, title: string, intro: string, a: P3, b: P3, c: P3): ApFrq {
  return {
    id: `eur-frq-${id}`,
    part: SAQ,
    skill,
    title,
    intro,
    parts: [a, b, c].map(([prompt, guide, sample], i) =>
      part(String.fromCharCode(65 + i), prompt, [`1 point: ${guide}`], sample),
    ),
  };
}

function dbq(
  id: string,
  title: string,
  stimulus: TrackPassage,
  prompt: string,
  sample: string,
): ApFrq {
  return {
    id: `eur-frq-${id}`,
    part: DBQ_PART,
    skill: "Document-based question",
    title,
    stimulus,
    parts: [
      part(
        "Essay",
        `${prompt} In your essay, you must: respond to the prompt with a historically defensible thesis; describe a broader historical context; use the content of at least three documents; use at least one additional piece of specific evidence beyond the documents; explain how the point of view, purpose, historical situation or audience of at least three documents is relevant; and use evidence to support, qualify or modify an argument.`,
        [
          "1 point: Thesis that makes a historically defensible claim that responds to the prompt and establishes a line of reasoning.",
          "1 point: Contextualization that describes a broader historical context relevant to the prompt.",
          "1 point: Document use that accurately describes the content of at least three documents.",
          "1 point: Document use that supports an argument with the content of at least four documents.",
          "1 point: Outside evidence that provides one additional specific piece of evidence not found in the documents.",
          "1 point: Sourcing that explains the point of view, purpose, situation or audience for at least three documents.",
          "1 point: Complexity that demonstrates a sophisticated argument, such as explaining nuance, corroboration or qualification across evidence.",
        ],
        sample,
      ),
    ],
  };
}

function leq(id: string, skill: string, title: string, prompt: string, sample: string): ApFrq {
  return {
    id: `eur-frq-${id}`,
    part: LEQ_PART,
    skill,
    title,
    parts: [
      part(
        "Essay",
        `${prompt} Develop an argument that responds to the prompt, using specific historical evidence and reasoning about continuity, change, causation or comparison as the prompt requires.`,
        [
          "1 point: Thesis that makes a historically defensible claim that responds to the prompt.",
          "1 point: Contextualization that describes a broader historical context relevant to the prompt.",
          "1 point: Evidence that provides specific, relevant examples that address the topic of the prompt.",
          "1 point: Evidence that supports an argument in response to the prompt using specific and relevant examples.",
          "1 point: Analysis that uses historical reasoning (comparison, causation or continuity and change) to frame or structure an argument.",
          "1 point: Complexity that demonstrates a sophisticated understanding, such as qualifying or modifying the argument using diverse evidence.",
        ],
        sample,
      ),
    ],
  };
}

const SAQS: ApFrq[] = [
  saq(
    "saq-printing",
    "Renaissance and Exploration",
    "The printing press",
    "Written for Preplira practice. Historians have debated how much the printing press changed European society after 1450. Some stress that it spread new ideas quickly; others note that most people could not read and that censorship and cost limited its effect.",
    [
      "Identify one way in which printing contributed to the spread of Renaissance humanism.",
      "Identifies a way, such as making classical texts cheaper or spreading humanist writings across regions.",
      "Printing made editions of classical authors cheaper and more widely available, so humanist ideas reached readers far from Italy.",
    ],
    [
      "Identify one way in which printing contributed to the Protestant Reformation.",
      "Identifies a way, such as circulating Luther’s pamphlets or Bibles in the vernacular.",
      "Printers circulated Luther’s German pamphlets to thousands of readers within months.",
    ],
    [
      "Explain one reason why the effect of printing on ordinary people was limited in the fifteenth century.",
      "Explains a limit such as low literacy, the cost of books, or censorship.",
      "Most peasants could not read, and books were still expensive, so printing mainly reached townspeople and elites.",
    ],
  ),
  saq(
    "saq-silver",
    "Renaissance and Exploration",
    "Silver and the price revolution",
    "Written for Preplira practice. After 1550, large shipments of silver from Spanish America entered the European economy, and prices rose across the Continent over the next century.",
    [
      "Identify one way in which silver imports affected prices in Europe.",
      "Identifies inflation, rising prices, or the price revolution.",
      "A larger supply of silver coin raised demand and caused prices to rise throughout Europe.",
    ],
    [
      "Identify one group in Europe that benefited from the inflation of this period and explain why.",
      "Identifies a group such as merchants or debtors and explains the benefit.",
      "Merchants gained because the prices of the goods they sold rose faster than their costs.",
    ],
    [
      "Explain one way in which the silver trade connected Europe to Asia.",
      "Explains that silver flowed to Asia, especially China, to pay for goods like silk and porcelain.",
      "European merchants used American silver to buy Asian spices, silk and porcelain, which tied the continents together.",
    ],
  ),
  saq(
    "saq-reformation",
    "Age of Reformation",
    "Causes of reform",
    "Written for Preplira practice. In the early sixteenth century, critics in several regions attacked church practices such as the sale of indulgences and the wealth of some clergy.",
    [
      "Identify one criticism that reformers made of the Catholic church before 1520.",
      "Identifies a criticism such as indulgences, clerical corruption, or pluralism.",
      "Reformers criticized the sale of indulgences as a way for the church to raise money.",
    ],
    [
      "Identify one political factor that helped Protestant reform survive in the German lands.",
      "Identifies a factor such as princes’ protection or the weakness of the emperor.",
      "Princes such as Frederick of Saxony protected reformers, which kept them from being silenced.",
    ],
    [
      "Explain one way in which the Catholic Reformation responded to Protestantism.",
      "Explains a response such as the Council of Trent, the Jesuits, or the Inquisition.",
      "The Council of Trent reaffirmed doctrine and ended some abuses, while the Jesuits educated and led missions.",
    ],
  ),
  saq(
    "saq-wars-religion",
    "Age of Reformation",
    "The wars of religion",
    "Written for Preplira practice. Between 1559 and 1648, religious conflict combined with political rivalries in France, the Netherlands, and the German lands.",
    [
      "Identify one way in which religion and politics were linked in the French wars of religion.",
      "Identifies a link such as noble factions aligned with Catholic or Huguenot sides.",
      "Noble families used the Catholic and Huguenot causes to compete for power at the royal court.",
    ],
    [
      "Identify one outcome of the Edict of Nantes.",
      "Identifies limited toleration for French Protestants and an end to the wars.",
      "It gave the Huguenots limited rights to worship and ended the civil wars.",
    ],
    [
      "Explain one way in which the Peace of Westphalia changed the political order of Europe.",
      "Explains that it recognized state sovereignty or reduced the authority of the emperor.",
      "It confirmed that princes controlled their states, which weakened the emperor and supported sovereign states.",
    ],
  ),
  saq(
    "saq-absolutism",
    "Absolutism and Constitutionalism",
    "Louis XIV and royal power",
    "Written for Preplira practice. Louis XIV, who ruled France from 1643 to 1715, strengthened royal authority by reforming the army, appointing intendants and building a palace at Versailles.",
    [
      "Identify one way in which Louis XIV reduced the independence of the French nobility.",
      "Identifies a way such as requiring nobles to attend Versailles or using intendants.",
      "He required nobles to live at Versailles, where he could watch them and reward loyalty.",
    ],
    [
      "Identify one economic policy associated with Louis XIV’s minister Colbert.",
      "Identifies mercantilist policies such as tariffs or support for manufacturing.",
      "Colbert supported French manufacturing and placed tariffs on foreign goods.",
    ],
    [
      "Explain one way in which the English experience in the seventeenth century differed from France’s.",
      "Explains that England limited royal power through Parliament and a Bill of Rights.",
      "In England, Parliament won limits on the monarch, while in France the king’s power grew.",
    ],
  ),
  saq(
    "saq-sci-rev",
    "Scientific, Philosophical, and Political Developments",
    "The Scientific Revolution",
    "Written for Preplira practice. Between 1543 and 1687, scholars including Copernicus, Galileo, and Newton changed ideas about the universe.",
    [
      "Identify one way in which Galileo’s work challenged traditional authority.",
      "Identifies telescope observations that contradicted Aristotle or supported Copernicus.",
      "Galileo’s telescope showed moons around Jupiter, which challenged the idea that everything circled the Earth.",
    ],
    [
      "Identify one change in method associated with Francis Bacon or René Descartes.",
      "Identifies empiricism (Bacon) or deductive reasoning and doubt (Descartes).",
      "Bacon urged careful observation and experiment as the basis for knowledge.",
    ],
    [
      "Explain one way in which scientific societies supported the spread of new knowledge.",
      "Explains that societies sponsored experiments and published results.",
      "The Royal Society published reports of experiments, which let scholars share and test results.",
    ],
  ),
  saq(
    "saq-enlightenment",
    "Scientific, Philosophical, and Political Developments",
    "The Enlightenment and politics",
    "Written for Preplira practice. Enlightenment writers such as Locke, Montesquieu, and Rousseau debated the nature of government and the rights of individuals.",
    [
      "Identify one idea about government associated with John Locke.",
      "Identifies natural rights, consent of the governed, or the right of revolution.",
      "Locke argued that government rests on the consent of the governed and must protect natural rights.",
    ],
    [
      "Identify one way in which Enlightenment ideas influenced an eighteenth-century ruler.",
      "Identifies enlightened absolutism, such as Catherine the Great or Frederick the Great.",
      "Frederick the Great promoted religious toleration while keeping his own authority.",
    ],
    [
      "Explain one limit on the influence of Enlightenment ideas before 1789.",
      "Explains limits such as censorship, serfdom, or the survival of absolutism.",
      "Serfdom survived in eastern Europe, so reform rarely changed the lives of peasants.",
    ],
  ),
  saq(
    "saq-fr-rev",
    "Conflict, Crisis, and Reaction in the Late 18th Century",
    "The French Revolution",
    "Written for Preplira practice. Between 1789 and 1799, French revolutionaries abolished privileges, declared rights and executed the king, and later faced war and internal conflict.",
    [
      "Identify one cause of the French Revolution of 1789.",
      "Identifies a cause such as fiscal crisis, social inequality, or Enlightenment ideas.",
      "The monarchy’s debts after costly wars forced Louis XVI to call the Estates-General.",
    ],
    [
      "Identify one change made by the National Assembly in 1789.",
      "Identifies abolition of feudal privileges, the Declaration of the Rights of Man, or a new constitution.",
      "The Assembly abolished feudal privileges and issued the Declaration of the Rights of Man.",
    ],
    [
      "Explain one way in which war affected the course of the revolution.",
      "Explains that war led to radicalization, the Terror, or the end of the monarchy.",
      "War with Austria and Prussia fueled fear of traitors, which helped bring the Terror.",
    ],
  ),
  saq(
    "saq-industrial",
    "Industrialization and Its Effects",
    "Industrial change",
    "Written for Preplira practice. In the nineteenth century, industrialization spread from Britain to the Continent, transforming work, family life and politics.",
    [
      "Identify one way in which the factory system changed the nature of work.",
      "Identifies a change such as fixed hours, discipline, or the separation of home and workplace.",
      "Factory work was governed by the clock and by supervisors rather than by family or seasons.",
    ],
    [
      "Identify one response by governments to the problems of industrial cities.",
      "Identifies public health measures, sanitation, or factory laws.",
      "Governments built sewers and set rules for water supply to reduce disease in cities.",
    ],
    [
      "Explain one way in which industrialization influenced the rise of socialism.",
      "Explains that exploitation of workers and class divisions led to socialist ideas.",
      "Harsh conditions and class division convinced socialists that workers needed to organize or overthrow capitalism.",
    ],
  ),
  saq(
    "saq-nationalism",
    "19th-Century Perspectives and Political Developments",
    "Nationalism and unification",
    "Written for Preplira practice. In the nineteenth century, nationalists in Italy and the German states sought to create unified states, while multinational empires faced demands from minority groups.",
    [
      "Identify one way in which nationalism challenged the Habsburg monarchy.",
      "Identifies demands from Hungarians, Czechs, Slavs or other groups for autonomy.",
      "Hungarians and Czechs demanded more autonomy, which threatened the unity of the empire.",
    ],
    [
      "Identify one factor that contributed to German unification under Prussia.",
      "Identifies Prussian military power, the Zollverein, or Bismarck’s diplomacy.",
      "Prussia’s army and Bismarck’s diplomacy defeated Austria and France, leading to a united empire.",
    ],
    [
      "Explain one difference between the unification of Italy and of Germany.",
      "Explains a difference, such as Piedmont’s reliance on diplomacy and volunteers versus Prussia’s military power.",
      "Italy combined Piedmont’s diplomacy with Garibaldi’s volunteers, while Prussia unified Germany through war.",
    ],
  ),
  saq(
    "saq-ww1",
    "20th-Century Global Conflicts",
    "Causes of the First World War",
    "Written for Preplira practice. In 1914, a crisis in the Balkans led within weeks to a war involving most of Europe’s great powers.",
    [
      "Identify one long-term cause of the First World War.",
      "Identifies a cause such as the alliance system, imperial rivalry, militarism, or nationalism.",
      "The alliance system divided Europe into two blocs, which turned a regional crisis into a general war.",
    ],
    [
      "Identify one effect of the First World War on the European economy.",
      "Identifies effects such as debt, destruction, inflation, or the shift of financial power to the United States.",
      "The war left European states with heavy debts, many owed to the United States.",
    ],
    [
      "Explain one way in which the peace settlement after 1919 contributed to later instability.",
      "Explains a way, such as harsh terms on Germany, new states, or the absence of the United States.",
      "The reparations and war guilt clause angered Germans and helped extremist parties gain support.",
    ],
  ),
  saq(
    "saq-coldwar",
    "Cold War and Contemporary Europe",
    "Cold War division",
    "Written for Preplira practice. After 1945, Europe was divided between a Western bloc led by the United States and an Eastern bloc led by the Soviet Union.",
    [
      "Identify one way in which the Marshall Plan influenced Western Europe.",
      "Identifies economic recovery, reduced appeal of communism, or closer ties with the United States.",
      "American aid helped rebuild factories and trade, which reduced support for communist parties.",
    ],
    [
      "Identify one way in which the Soviet Union maintained control over Eastern Europe.",
      "Identifies the Warsaw Pact, military force, or communist governments.",
      "The Soviets used the Warsaw Pact and military force to keep communist governments in power.",
    ],
    [
      "Explain one way in which economic cooperation changed Western Europe between 1950 and 1990.",
      "Explains the growth of the EEC or common market and its effects on trade and peace.",
      "The European Economic Community lowered trade barriers, which encouraged growth and tied former enemies together.",
    ],
  ),
];

const DBQS: ApFrq[] = [
  dbq(
    "dbq-industrial-workers",
    "DBQ: Factory work and reform",
    docsPassage(
      "eur-frq-dbq-industrial-workers",
      "Factory work in Britain, 1820–1850",
      "Documents 1, 2, 3 and 5 were written for Preplira practice; they are invented to illustrate the kinds of sources historians use.",
      [
        [
          "A mill owner’s letter to a committee of the House of Commons, 1832 (invented)",
          "Our hands begin at six in the morning and stop at seven at night. The children are fed and lodged and learn their letters on Sunday. Any limit on their hours would ruin our trade against the mills of the Continent, and the parents would suffer for the loss of the children’s wages.",
        ],
        [
          "A mill worker’s testimony, 1832 (invented)",
          "I was put to the mill at nine years old. If we were late, we were beaten with a strap. My sister was injured by the machinery and sent away without pay. We are tired at the end of the day, and have no time to learn or to rest.",
        ],
        [
          "A physician’s report on housing in a manufacturing town, 1842 (invented)",
          "In the courts where the workers live, a single tap supplies two hundred persons, and the drains run into the street. Fever is constant, and the death rate among the children is double that of the neighboring country parishes.",
        ],
        [
          "Karl Marx and Friedrich Engels, The Communist Manifesto, 1848",
          "The history of all hitherto existing society is the history of class struggles.",
        ],
        [
          "A report of a factory inspector, 1850 (invented)",
          "Since the passage of the Act, the hours of women and young persons in the mills have been reduced. The masters complained at first, but I find that output has not fallen, and that the children are in better health and many attend school in the evening.",
        ],
      ],
    ),
    "Evaluate the extent to which industrialization improved or worsened the lives of workers in Britain in the period 1820 to 1850.",
    "Industrialization worsened the lives of most workers in the early decades, though reform by 1850 began to improve conditions. In the context of the Industrial Revolution and rapid urbanization, Document 1 shows owners defending long hours, while Document 2 shows workers describing beatings and injury; the mill owner’s purpose of resisting regulation makes his claim about children’s education self-serving. Document 3 reveals that crowded housing produced disease, and Document 5 shows that after the Factory Act of 1833 hours fell without a loss of output, which qualifies the view that reform was impossible. Outside evidence such as the Ten Hours campaign and the Chartist movement shows that workers organized for change. Although Marx in Document 4 saw class conflict, reformers in Parliament acted to limit the worst abuses.",
  ),
  dbq(
    "dbq-enlightenment-women",
    "DBQ: The Enlightenment and the position of women",
    docsPassage(
      "eur-frq-dbq-enlightenment-women",
      "Debates about women and reason, 1750–1800",
      "Document 3 is a short excerpt of a published work; Documents 1, 2, 4 and 5 were written for Preplira practice and are invented to illustrate typical views.",
      [
        [
          "A salon hostess’s letter to a friend, c. 1765 (invented)",
          "My Tuesday suppers bring together the first minds of Paris. Writers read their pages aloud, and I confess that I often decide which of them will be heard. Yet when they publish, it is the gentlemen whose names appear on the title page.",
        ],
        [
          "A professor’s lecture on the education of girls, c. 1770 (invented)",
          "Nature fashioned woman for the household and for the care of children. A little music and religion, and the keeping of accounts, is all the learning that can be useful to her, and more would only turn her from her duties.",
        ],
        [
          "Mary Wollstonecraft, A Vindication of the Rights of Woman, 1792",
          "I do not wish them to have power over men; but over themselves.",
        ],
        [
          "A petition from women of a French town to the National Assembly, 1789 (invented)",
          "We, who pay taxes and keep shops, ask that the schools of the realm be opened to our daughters, and that the laws no longer treat us as minors through our whole lives.",
        ],
        [
          "A newspaper editorial, 1793 (invented)",
          "Let the women remember that the Republic asks of them virtue, the raising of citizens and the blessing of the home. When women meet in clubs and debate in the streets, they neglect the duties that nature has given them.",
        ],
      ],
    ),
    "Evaluate the extent to which Enlightenment ideas changed views about the role of women in European society in the second half of the eighteenth century.",
    "Enlightenment ideas changed some views about women, but the change was limited. In the context of the Enlightenment’s emphasis on reason and natural rights, thinkers such as Wollstonecraft in Document 3 argued that women, being rational, deserved education and self-rule, and the petition in Document 4 shows that women of the middle class applied the language of rights to their own situation. Yet the professor in Document 2 and the editorial in Document 5 show that many men still insisted on separate spheres, and the editor’s purpose was to restrain women after the radical phase of the revolution. Document 1 shows that salons gave women influence behind the scenes, though they were denied public credit. Outside evidence such as Olympe de Gouges’s declaration and the closing of women’s political clubs in 1793 supports the argument that reason was applied unevenly.",
  ),
  dbq(
    "dbq-cold-war-europe",
    "DBQ: Europe in the early Cold War",
    docsPassage(
      "eur-frq-dbq-cold-war-europe",
      "The division of Europe, 1946–1955",
      "Document 1 is a brief excerpt from a public speech; Documents 2 to 5 were written for Preplira practice and are invented.",
      [
        [
          "Winston Churchill, speech at Fulton, Missouri, 1946",
          "From Stettin in the Baltic to Trieste in the Adriatic, an iron curtain has descended across the Continent.",
        ],
        [
          "A Western European finance minister’s radio address, 1948 (invented)",
          "Our factories lie idle for want of coal and machines, and the people have been hungry for three winters. The American offer of credit and supplies will allow us to rebuild if we agree to plan our recovery together with our neighbors.",
        ],
        [
          "A Soviet newspaper editorial, 1948 (invented)",
          "The so-called aid is a means by which the American monopolies seek to enslave Europe. The peoples of the democratic states will refuse to become dependents of Wall Street, and will strengthen the bonds of economic cooperation among themselves.",
        ],
        [
          "A West Berlin resident’s diary, 1948 (invented)",
          "Every few minutes another aircraft passes overhead with flour and coal. The Russians believe that we will give in for want of bread. They do not know us. The children wave to the pilots, who drop sweets on small parachutes.",
        ],
        [
          "A treaty summary, 1955 (invented)",
          "The states signing this treaty agree that an armed attack on one of them in Europe shall be considered an attack on all, and that their forces shall be placed under a joint command in the event of such an attack.",
        ],
      ],
    ),
    "Evaluate the extent to which economic cooperation, rather than military alliance, shaped the division of Europe in the period 1946 to 1955.",
    "Both economic cooperation and military alliances shaped the division of Europe, but the economic programs came first and gave the alliances meaning. In the context of the postwar devastation and the emerging Cold War, Churchill in Document 1 described a political division that was already forming. Document 2 shows that Western governments saw American aid as essential to rebuild, while Document 3 shows the Soviet view that the plan was a form of domination, a response that led to Comecon. Document 4 reveals that the Berlin blockade turned the economic and political contest into a crisis in which the West defended its position by airlift, and the diarist’s point of view as a resident shows determination. Document 5 shows military integration afterward, yet NATO, founded in 1949, and the Warsaw Pact of 1955 followed from the earlier divisions. The Marshall Plan therefore preceded and enabled the military blocs.",
  ),
  dbq(
    "dbq-reformation-spread",
    "DBQ: The spread of Protestant reform",
    docsPassage(
      "eur-frq-dbq-reformation-spread",
      "Reform and its supporters, 1517–1556",
      "All documents were written for Preplira practice and are invented to illustrate the kinds of sources historians use.",
      [
        [
          "A printer’s advertisement, Nuremberg, 1521 (invented)",
          "Now available in German at a price that any craftsman may afford: the new sermon on faith and works. The first printing sold out in a week, and we have set the type again for a second.",
        ],
        [
          "A German prince’s letter to the emperor, 1524 (invented)",
          "I cannot in conscience compel my subjects to hear the old doctrine when the Scripture teaches otherwise, and I trust that your Majesty will see that the order of my lands, and the lands of the church within them, are best entrusted to my care.",
        ],
        [
          "A cathedral canon’s letter to the pope, 1525 (invented)",
          "In the towns the pamphlets are read aloud in taverns and in markets, and many who cannot read are persuaded by those who can. The rabble have taken the preachers’ words to mean that they owe no dues to their lords.",
        ],
        [
          "A peasant’s list of grievances, 1525 (invented)",
          "We ask that each village choose its own pastor, that the tithe of grain be used for the poor, and that serfdom be ended, since Christ has freed all people by his blood. If any of these demands is against Scripture, we will withdraw it.",
        ],
        [
          "A Jesuit’s report to his superior, 1556 (invented)",
          "In the schools we have founded, the sons of nobles and merchants learn Latin and the catechism together. In the cities of this province, many families that had turned toward the new teaching have returned to the old church.",
        ],
      ],
    ),
    "Evaluate the extent to which political and social factors, rather than religious beliefs alone, explain the spread of Protestant reform in the period 1517 to 1555.",
    "Political and social factors were at least as important as belief in the spread of Protestantism. In the context of weak imperial authority and long-standing criticism of the church, Document 1 shows that the printing press made reform ideas available at low cost, and Document 3 shows that pamphlets were read aloud, so even those who could not read took part. Document 2 shows a prince’s interest in controlling church lands, which suggests political motives, though his stated purpose of conscience complicates the claim. The peasants in Document 4 used religion to demand social change, which Luther rejected in the Peasants’ War, and the canon in Document 3 feared that reform threatened social order. Document 5 shows that the Catholic Reformation used schools to win families back. Outside evidence such as the Peace of Augsburg confirms that princes decided religion for their lands.",
  ),
];

const LEQS: ApFrq[] = [
  leq(
    "leq-renaissance",
    "Renaissance and Exploration",
    "Long essay: Italian city-states and the Renaissance",
    "Evaluate the extent to which economic and political conditions in the Italian city-states explain the emergence of the Renaissance between 1400 and 1550.",
    "The Renaissance emerged in Italy largely because of commercial wealth and competitive politics, though classical heritage mattered too. In the context of the late medieval revival of trade, cities such as Venice and Florence grew rich from trade and banking. The Medici family used banking profits to patronize artists such as Botticelli, and merchants who ruled republics valued civic education, which gave rise to civic humanism. Rivalry among city-states, including Milan and the papacy, led rulers to compete for prestige through art and architecture. The fall of Constantinople in 1453 brought Greek scholars to Italy, adding to existing interest in antiquity. Although the ruins of Rome and classical texts provided models, wealth made patronage possible, so economic conditions were the most important cause.",
  ),
  leq(
    "leq-absolutism",
    "Absolutism and Constitutionalism",
    "Long essay: Absolutism and constitutionalism",
    "Compare the development of royal power in France and England in the seventeenth century.",
    "France and England both faced conflicts over taxation and religion, but they moved in opposite directions. In the context of the religious wars and the rise of the state, France under Louis XIV centralized authority through intendants, a standing army and the court at Versailles, which tamed the nobles after the Fronde. In England, the Stuart kings sought to rule without Parliament, which led to civil war, the execution of Charles I in 1649, and later the Glorious Revolution and Bill of Rights of 1689. Both states used the church to support authority, and both expanded armies and taxation. However, English political culture and the strength of Parliament, supported by merchants and gentry, limited the monarch, while in France the Estates-General was not called after 1614. Thus similar pressures produced different outcomes.",
  ),
  leq(
    "leq-rev-1848",
    "19th-Century Perspectives and Political Developments",
    "Long essay: The revolutions of 1848",
    "Evaluate the extent to which the revolutions of 1848 changed European politics in the period 1848 to 1871.",
    "The revolutions of 1848 failed in the short term but changed European politics in the long term. In the context of the conservative order created at Vienna in 1815, economic hardship and liberal and nationalist demands produced uprisings in France, the German states, Italy and the Habsburg lands. The Frankfurt Parliament collapsed when the Prussian king refused the crown, and Austrian forces crushed revolts in Hungary and Italy. Yet serfdom was ended in the Habsburg lands, and Louis Napoleon was elected in France. After 1848, conservatives such as Bismarck and Cavour adopted nationalism and used force and diplomacy to unite Germany and Italy by 1871. Therefore the revolutions discredited romantic liberal methods, while their aims were pursued by other means.",
  ),
  leq(
    "leq-ww2-causes",
    "20th-Century Global Conflicts",
    "Long essay: Causes of the Second World War",
    "Evaluate the relative importance of economic crisis and diplomatic failure as causes of the Second World War in Europe.",
    "Both economic crisis and diplomatic failure contributed, but diplomatic failure made war likely once the crisis had brought aggressive regimes to power. In the context of the postwar settlement and the Great Depression, mass unemployment in Germany weakened the Weimar Republic and helped Hitler gain power in 1933. The Treaty of Versailles created grievances that the Nazis exploited. However, the decisions of other states allowed Hitler to expand: the League of Nations failed to stop Japan and Italy, Britain and France followed appeasement at Munich in 1938, and the Soviet Union signed a pact with Germany in 1939. Economic crisis created the regimes, but without strong responses to remilitarization, the Rhineland and Czechoslovakia, war might have been avoided.",
  ),
];

export const EUROPEAN_HISTORY_FRQ: Partial<ApBank> = {
  frq: [...SAQS, ...DBQS, ...LEQS],
};
