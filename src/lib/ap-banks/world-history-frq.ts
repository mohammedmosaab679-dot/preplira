import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
const credit = "1 point: ";
type Task = [prompt: string, criterion: string, sample: string];
function short(title: string, text: string, a: Task, b: Task, c: Task) {
  const id = "wh-saq-" + frq.length;
  frq.push({
    id,
    title,
    part: "Short answer",
    skill: "Historical analysis",
    ...(text ? { stimulus: { id, title, paragraphs: [text] } } : {}),
    parts: [a, b, c].map(([prompt, criterion, sample], i) => ({
      label: "abc"[i]!,
      prompt,
      guide: [credit + criterion],
      sample,
    })),
  });
}

short(
  "Urban growth in Song China",
  "Historical interpretations written for Preplira practice · Kaifeng and the lower Yangzi, c. 1000–1120. The first interpretation treats the growth of cities as a consequence of larger agricultural surpluses and emphasizes that farms had to feed more people who made their living outside agriculture. The second points to the costs of transport and storage. On this view, production in a distant district was of limited help to merchants if they could not bring grain to market cheaply and reliably.",
  [
    "Identify one difference in the explanations.",
    "Distinguish agricultural supply from distribution.",
    "A stresses increased production while B emphasizes the circulation of goods.",
  ],
  [
    "Explain one development supporting A.",
    "Connect an agricultural change to urban provisioning.",
    "Champa rice permitted multiple harvests in suitable regions, feeding more people outside farming.",
  ],
  [
    "Explain how one state project supports B.",
    "Relate transport infrastructure to urban markets.",
    "Maintaining the Grand Canal made bulk shipment of southern grain to northern cities cheaper.",
  ],
);

short(
  "Islam in the Indian Ocean",
  "Historical interpretations written for Preplira practice · Indian Ocean ports, c. 1200–1500. One interpretation attributes adoption of Islam among merchants to advantages of working with partners who recognized a common code of conduct, methods of settling disputes, and long-distance contacts. A second interpretation considers the role of teachers able to communicate religious ideas to people outside those commercial circles. It emphasizes the choices of local audiences and asks why the practices adopted might differ between coastal towns even where visiting merchants came from similar backgrounds.",
  [
    "Describe one difference between these interpretations.",
    "Contrast material incentives with cultural accommodation.",
    "The commercial interpretation stresses access to partners while the other stresses religious communication.",
  ],
  [
    "Explain one way trade encouraged conversion before 1500.",
    "Show how shared beliefs facilitated a transaction.",
    "Adopting Islamic commercial norms helped port merchants settle disputes with visiting Muslim traders.",
  ],
  [
    "Explain one example supporting the second interpretation.",
    "Link local cultural forms to religious teaching.",
    "Sufi teachers in South Asia used vernacular poetry to communicate devotion beyond Arabic-speaking circles.",
  ],
);

short(
  "Mongol integration",
  "Map descriptions written for Preplira practice · Central Asia and Black Sea ports, c. 1250–1350. The first map depicts chains of stations at which approved travelers could draw supplies, spaced along routes between settlements and grasslands. The second shows recorded outbreaks around caravan and shipping routes in the fourteenth century. Several of the towns on the second map also have stations nearby on the first. Neither map identifies travelers who were infected, and the plague map includes no estimate for settlements without surviving records.",
  [
    "Identify one political practice represented by the first map.",
    "Name a policy facilitating protected travel.",
    "Mongol authorities issued tablets guaranteeing assistance to accredited travelers.",
  ],
  [
    "Explain one mechanism linking the maps.",
    "Describe how regular travel spread disease.",
    "Infected rodents and fleas could travel with grain cargoes between trading settlements.",
  ],
  [
    "Explain one limitation of using these maps to prove causation.",
    "Explain a confounder or evidence gap.",
    "Large towns attracted both travelers and chroniclers, so better reporting could exaggerate disease along routes.",
  ],
);

short(
  "Authority in the Andes and Mesoamerica, 1450–1520",
  "",
  [
    "Identify one feature shared by Inca and Mexica rule.",
    "Describe a shared instrument of rule.",
    "Both empires required subject communities to provide resources for imperial elites.",
  ],
  [
    "Explain one difference in how they mobilized resources.",
    "Contrast labor drafts with deliveries in kind.",
    "Inca households rotated through state projects while Mexica officials commonly assessed towns in specified goods.",
  ],
  [
    "Explain how geography shaped one imperial institution.",
    "Connect terrain to an administrative adaptation.",
    "Deep Andean valleys obstructed movement, so officials mobilized communities to maintain suspension bridges for couriers.",
  ],
);

short(
  "Oceanic expansion",
  "Chart reconstruction written for Preplira practice · Western Indian Ocean and Strait of Malacca, c. 1520. A series of symbols along the coast marks fortified positions near Mozambique, at Goa and farther east at Malacca. Notes beside the maritime routes identify ports where cargo could be unloaded or inspected. No similar symbols appear inland. The design emphasizes locations familiar to Portuguese pilots and represents opportunities for intervention at sea. It supplies no counts of ships sailing between ports outside that network.",
  [
    "Identify one commercial objective suggested by the chart.",
    "Identify a trade route or commodity sought.",
    "The forts aimed to capture profits from the Asian spice trade.",
  ],
  [
    "Explain one technique used to pursue that objective.",
    "Connect a coercive maritime policy to revenue.",
    "Armed ships demanded cartaz passes from merchants, channeling traffic toward Portuguese customs stations.",
  ],
  [
    "Explain why the chart may exaggerate Portuguese power.",
    "Show how unrepresented actors constrained control.",
    "Gujarati merchants could use alternative routes, so marking forts does not demonstrate control of all shipments.",
  ],
);

short(
  "Tokugawa government",
  "Diagram description written for Preplira practice · Edo and the Japanese domains, c. 1650–1750. The diagram places a daimyo’s domain residence at one end of a road and a second family residence in Edo at the other. Arrows mark recurring movements of a lord and his attendants. A separate line identifies relatives who stay in Edo as the procession departs. The diagram shows lodging sites along the road as well as the two residences, but gives no figures for the expense of traveling or keeping a household at either end.",
  [
    "Identify the political arrangement depicted.",
    "Name or describe alternate attendance.",
    "The shogunate required lords to alternate residence between Edo and their domains.",
  ],
  [
    "Explain how this arrangement constrained rebellion.",
    "Explain the cost or hostage mechanism.",
    "Maintaining two residences consumed resources that lords might otherwise have invested in private armies.",
  ],
  [
    "Explain one commercial consequence.",
    "Relate regular processions to market development.",
    "Traveling retinues purchased meals and lodging, sustaining inns along major highways.",
  ],
);

short(
  "Labor after emancipation, 1830–1914",
  "",
  [
    "Describe one change in legal status following emancipation in the British Caribbean.",
    "Identify a new legal freedom.",
    "Formerly enslaved people could no longer be legally sold as personal property.",
  ],
  [
    "Explain one way planters maintained access to inexpensive labor.",
    "Connect recruitment to plantation demand.",
    "Recruiting Indian indentured workers under multiyear contracts reduced estates’ exposure to local wage demands.",
  ],
  [
    "Explain one cultural consequence of this recruitment.",
    "Link migration to a named cultural practice.",
    "Indian migrants established temples in Trinidad, making Hindu festivals a lasting part of island life.",
  ],
);

short(
  "Steam and empire",
  "Route schematic written for Preplira practice · Britain and the Indian Ocean, c. 1870–1890. One line rounds southern Africa, connecting ports where vessels sailing toward India could seek provisions or wait for favorable conditions. A second passes from the Mediterranean through Suez to Aden before continuing east. Regular planned fuel stops distinguish the route identified with steam. Both routes could carry people and cargo. The schematic emphasizes timing and distance, while omitting data about fares, the different speeds of ships, and the number of passengers on individual journeys.",
  [
    "Identify the resource required at most nineteenth-century fueling stops.",
    "Identify the main steamship fuel.",
    "The stations stored coal to fire the ships’ boilers.",
  ],
  [
    "Explain how the route affected British policy.",
    "Relate a strategic decision to the India route.",
    "Britain bought canal shares to protect its interest in faster communication with India.",
  ],
  [
    "Explain a distinct effect of steam transport on migration.",
    "Connect cost or reliability to human movement.",
    "Predictable crossings allowed recruiters to move large groups of contract workers on scheduled voyages.",
  ],
);

short(
  "Women and industrial war",
  "Poster reconstruction written for Preplira practice · Britain, c. 1916. A woman wearing work clothes operates a lathe in the foreground of a factory scene. Beyond her, a soldier waits beside a stack of ammunition boxes, some of them empty. Light and a clear view of the controls direct the eye to her hands. The imagined design gives much more space to the worker than to the soldier and appeals to civilians who might be considering whether to enter factory employment. It contains no actual wartime slogan.",
  [
    "Identify the intended action of the poster’s civilian audience.",
    "Identify industrial recruitment.",
    "The poster urges women to take up munitions factory work.",
  ],
  [
    "Explain one reason a belligerent government might sponsor this image in 1916.",
    "Relate conscription or attrition to labor demand.",
    "Mass enlistment removed experienced men just as trench warfare consumed shells in enormous quantities.",
  ],
  [
    "Explain why this source cannot establish permanent changes in gender roles.",
    "Distinguish recruitment from postwar experience.",
    "Recruitment propaganda presents desired conduct, whereas demobilization often brought pressure to relinquish jobs to veterans.",
  ],
);

short(
  "Paths to independence, 1945–1975",
  "",
  [
    "Identify one method used by Indian nationalists to challenge British authority.",
    "Describe an organized nationalist tactic.",
    "Congress activists organized boycotts of imported cloth to challenge British economic power.",
  ],
  [
    "Explain one reason the Algerian struggle took a different course.",
    "Connect settler interests to prolonged warfare.",
    "A large politically influential settler population resisted losing privileges, obstructing negotiations and intensifying armed conflict.",
  ],
  [
    "Explain one postindependence economic challenge common to both states.",
    "Link colonial structures to development constraints.",
    "Colonial investment favored particular export sectors, leaving both governments to finance diversification with limited industrial capital.",
  ],
);

short(
  "Land and revolution",
  "Historical interpretations written for Preplira practice · Northern China and major Nationalist-held cities, c. 1946–1949. One historian emphasizes mobilization in the countryside, where the behavior of local officials and the distribution of land could determine whether villagers aided armies in their district. The second explains the result through the growing difficulty of maintaining allegiance in cities controlled by the Nationalist government. Workers and salaried families faced rapid changes in what their earnings could buy. Both interpretations address the same outcome but look for its explanation in different constituencies.",
  [
    "Identify one difference in causal emphasis.",
    "Distinguish rural mobilization from regime weakness.",
    "One stresses Communist organizing while the other stresses collapsing confidence in Nationalist rule.",
  ],
  [
    "Explain one policy supporting the rural interpretation.",
    "Connect redistribution to political support.",
    "Redistributing landlord holdings gave poor farmers a material interest in defending Communist victories.",
  ],
  [
    "Explain one development supporting the economic interpretation.",
    "Show how inflation weakened the Nationalists.",
    "Printing currency to finance war eroded salaried urban families’ purchasing power and loyalty.",
  ],
);

short(
  "Global manufacturing since 1970",
  "Supply-chain map description written for Preplira practice · South and East Asia and France, c. 1990–2010. Arrows trace one hypothetical shirt from cotton production in India to spinning in China, sewing in Bangladesh and sale in France. The intermediate arrows represent shipments of materials or partly finished goods, while the last represents exports sold to retailers. The route illustrates how a purchase in one place may trigger work in several others. It shows neither what firms pay the people doing the work nor how retail revenue is distributed.",
  [
    "Identify the economic arrangement illustrated.",
    "Describe segmented international production.",
    "Separate stages of one manufacturing chain occur in several countries.",
  ],
  [
    "Explain one transportation change that facilitated the arrangement.",
    "Connect standardization to shipping costs.",
    "Standard containers transfer between rail and ship without repacking, reducing the cost of repeated border crossings.",
  ],
  [
    "Explain one limitation of this map for evaluating development.",
    "Specify a missing welfare measure and why it matters.",
    "The map omits wages, so growing exports might conceal stagnant living standards for garment workers.",
  ],
);

function essay(title: string, prompt: string, sample: string, documents?: string[]) {
  const id = "wh-essay-" + frq.length;
  const part = documents ? "Document-based question" : "Long essay";
  const guide = [
    "Defend a specific judgment about degree or relative importance in response to the prompt.",
    "Connect a wider historical process to the problem posed.",
    ...(documents
      ? [
          "Accurately describe relevant material from at least three numbered sources.",
          "Use at least four sources as evidence for claims in the argument.",
          "Explain how the purpose, audience, perspective or circumstances of two sources affect their value for your argument.",
          "Develop a relevant example beyond the documents and separate from the opening context.",
        ]
      : [
          "Identify at least two specific examples relevant to the question.",
          "Use at least two specific examples to substantiate the argument.",
          "Organize the explanation around causation, comparison or change over time as appropriate.",
        ]),
    "Develop a qualification by weighing conflicting evidence, interacting causes or differences across regions.",
  ];
  frq.push({
    id,
    title,
    part,
    skill: "Argumentation",
    ...(documents
      ? {
          stimulus: {
            id,
            title,
            paragraphs: documents.map((d, i) => "Document " + (i + 1) + ". " + d),
          },
        }
      : {}),
    parts: [{ label: "Essay", prompt, guide: guide.map((line) => credit + line), sample }],
  });
}

essay(
  "Merchants and rulers",
  "Evaluate the extent to which states determined the growth of long-distance commerce across Afro-Eurasia from 1200 to 1450.",
  "Growing cities demanded distant luxuries and reliable food supplies. Rulers made large corridors safer, but merchants usually determined how far their benefits reached. Mongol relay stations reduced official travel times and Yuan paper currency simplified some transactions in China. Neither guaranteed credit across political boundaries. In the Indian Ocean, Muslim merchant communities used common legal traditions and family connections to arrange advances across ports. Monsoon schedules gave these communities months to build trust. The distinction was less clear in Mali, where taxation of caravan trade financed protection while royal pilgrimage advertised the very markets on which revenue depended. States amplified exchange most where independent networks already linked producers and buyers.",
);

essay(
  "Integrating imperial elites",
  "Evaluate the extent to which Ottoman and Mughal methods of securing elite loyalty differed from 1450 to 1750.",
  "Conquest by gunpowder armies created realms too large for rulers to govern through relatives alone. Both dynasties tied advancement to service, but Ottoman palace recruitment more often broke inherited ties while Mughal alliances employed them. The devshirme removed boys from Christian families and trained them for service dependent on the sultan. Akbar instead married into Rajput houses and offered their leaders imperial ranks, turning regional prestige into an asset. Yet mansabdars could receive transferable jagirs, limiting permanent local power much as Ottoman timar assignments conditioned revenue on service. Their recruitment strategies diverged more than their fiscal methods because both needed to prevent commanders from becoming independent.",
);

essay(
  "Machines and households",
  "Evaluate how far industrialization changed family work patterns between 1750 and 1900.",
  "Under putting-out systems, merchants supplied materials while families divided spinning and weaving around agricultural tasks. Mechanization transferred control over time to employers more decisively than it ended dependence on family earnings. Lancashire mills concentrated powered machinery and imposed shifts that separated production from domestic routines. In Japan, daughters recruited to silk mills lived away from farms, yet remittances helped maintain rural households. British factory legislation later restricted children’s hours, making age a stronger boundary between school and paid work. These changes affected textile districts unevenly. Where families continued finishing goods at home for factories, industrial demand actually sustained older arrangements even as mills disciplined their own employees.",
);

essay(
  "Decolonization and development",
  "Evaluate the relative importance of Cold War rivalry and domestic priorities in shaping development policies in newly independent states from 1945 to 1980.",
  "Colonial transport networks often connected mines or plantations to ports while leaving domestic markets fragmented. National governments consequently sought economic independence alongside sovereignty. Domestic priorities generally selected projects while rivalry shaped the available financing. India used five-year plans to promote heavy industry and obtained Soviet help at Bhilai while also securing Western assistance for other steel plants. Egypt pursued irrigation and electricity through the Aswan High Dam before Soviet support replaced withdrawn Western financing. Nationalizing the Suez Canal supplied an alternative source of income but triggered military intervention. Thus competition offered bargaining room when patrons could be substituted, yet narrowed autonomy when control of strategic assets threatened older powers.",
);

essay(
  "Silver and labor",
  "Evaluate the extent to which global demand for silver transformed labor in Spanish America from 1550 to 1750.",
  "Conquest gave Spain access to established tribute networks, but Asian demand made distant mining districts pivotal to colonial labor. Manila shipments and Chinese tax obligations (1, 2) helped sustain demand. The greatest change was the scale of labor mobilization, not a uniform transition to wages. Toledo's quotas (3) connected villages to extraction. A reformer charged with raising royal income had reason to present regular quotas as orderly, obscuring the household costs that petitioners stressed (4). Communities seeking relief had an incentive to emphasize losses, but the recorded purchase of replacement labor explains how even households staying behind paid for mining. Mercury amalgamation, developed in Mexico in the sixteenth century, made lower-grade ores profitable and expanded demand for processing labor. Yet wage hiring in Zacatecas (5) and specialist earnings alongside drafted crews in Potosí (6) show that employers also competed for skills. Food sellers (7) found opportunities precisely because draft migration concentrated consumers. Markets and coercion expanded together, with costs falling disproportionately on tributary villages.",
  [
    "Historical summary written for Preplira practice · Manila, Philippines. Manila customs accounts, late sixteenth century. Officials register silver arriving from Mexico and departing in payment for silk carried by Chinese traders. The entries distinguish the arrival of coined silver from subsequent cargo sales. They are designed to account for declared trade rather than trace the uses of individual coins after they leave port. A close fit between entry seasons and sailings suggests dependence on the ocean crossing. The figures would miss some informal trades that were never presented for official assessment.",
    "Historical summary written for Preplira practice · Ming China. Ming fiscal reforms, late sixteenth century. Officials consolidate numerous obligations into payments assessed in silver, requiring households to obtain metal through markets. The conversion made the metal useful for meeting obligations in places that did not produce silver. A household could sell grain, cloth, or labor to acquire the amount owed. The form of assessment therefore fostered links between the government’s demand for revenue and private demand for imported metal, although the machinery of collection still varied from place to place.",
    "Historical summary written for Preplira practice · Potosí and colonial Peru. Viceroy Toledo’s administrative arrangements, Peru, 1570s. Officials assign highland provinces rotating quotas of adult men for work at Potosí and prescribe wages. The assignments divide the burden among communities and set the duty as a rotation rather than a permanent assignment of every worker to the mine. An official responsible for regular deliveries would be especially interested in whether each district supplied enough people. The rules establish an expected schedule and rate of pay, without showing whether officials met either requirement in practice.",
    "Reconstruction written for Preplira practice · Andean highlands. A hypothetical Andean village petition to a colonial magistrate, seventeenth century. Leaders seeking a smaller quota describe neglected fields and families paying substitutes. The petitioners argue that sending away several workers during the same season leaves fewer people to tend crops. They count expenses incurred by families buying replacements as part of the cost of fulfilling the quota. Their purpose is to obtain relief from officials, so they describe the consequences for subsistence at greater length than any opportunities workers may have obtained in town.",
    "Historical summary written for Preplira practice · Zacatecas, New Spain. Mining accounts from the Zacatecas region, seventeenth century. Operators offer advances and shares of ore to attract workers to northern settlements. A new shipment of equipment is valuable only if people can be found to work with it. Advances secured part of a worker’s future labor, while an allowance of ore gave experienced workers a reason to remain through difficult periods. The account describes the operator’s costs, leaving open how debts and changes in the value of ore affected workers’ own decisions.",
    "Historical summary written for Preplira practice · Potosí, Upper Peru. Potosí payroll patterns, seventeenth century. More highly paid voluntary workers perform specialized underground tasks alongside lower-paid draft workers. Pay entries separate groups even when their members work at the same mine. Specialized tasks require training and command terms that a regular quota alone does not secure. In such a comparison, the payroll is evidence that the mine used several labor arrangements at once. It has less to say about the work families performed away from the mine to support absent laborers.",
    "Historical summary written for Preplira practice · Potosí, Upper Peru. Market activity in Potosí, seventeenth century. Indigenous women sell prepared food and drink to migrants living away from their home communities. A concentration of people with limited household contacts created demand for services not supplied by the mine. Food sellers met miners near living quarters and routes to work. Their presence reveals economic opportunities that followed the movement of labor, even when the workers themselves had not chosen to migrate. These transactions were distinct from the wages listed in owners’ accounts.",
  ],
);

essay(
  "Colonial infrastructure",
  "Evaluate how far railway construction in Asia and Africa between 1850 and 1914 served imperial interests at the expense of local populations.",
  "Steam industry increased European demand for raw materials after mechanization raised factory output. Railways chiefly privileged imperial security and export profits, but the degree of harm depended on who could use the lines. British guarantees (1) put financial risks on Indian revenues. A commercial lobby advocating expansion (2) measured success in cheaper cotton precisely because its audience owned mills, leaving cultivator returns unexamined. The strategic route to Uganda (3) and forced construction in the Congo (4) show that the benefits of faster transport could rest on immediate losses of autonomy and life. Outside these cases, Russia's Trans-Siberian Railway enabled settler migration into Siberia, intensifying competition for Indigenous lands. Yet Indian passengers (5) appropriated routes for pilgrimage. Gandhi's criticism (6) sought to undermine confidence in colonial modernity, explaining his emphasis on political control despite this popular use. The Ottoman appeal (7) likewise shows how religious travel could finance a competing project of state integration. The decisive inequality lay in who selected routes and bore risks, even where ordinary travelers benefited.",
  [
    "Historical summary written for Preplira practice · British India. Indian railway guarantees, 1850s. Private British investors receive a minimum return, with shortfalls charged against Indian public revenue. The arrangement shifts some risk of low traffic away from shareholders. It also gives the firms an incentive to put money into construction before local demand is known. An investor considering the terms would compare the return with other investments, while an official looking after Indian revenue would need to account for obligations extending well beyond a single construction season.",
    "Reconstruction written for Preplira practice · Manchester and Westminster. A hypothetical Manchester cotton association appeal to British legislators, 1860s. Promoters urge links to inland cotton districts to reduce freight costs and dependence on American suppliers. The promoters describe how heavy inland freight charges increase the price paid by the mill. They present quicker movement from growing districts to coastal ports as an answer to supply interruptions. They address legislators able to promote construction, making dependable quantities and costs to British consumers more prominent than the share of a higher cotton price that might reach cultivators.",
    "Historical summary written for Preplira practice · British East Africa. British parliamentary discussions of the Uganda Railway, 1890s. Advocates emphasize access from the coast to Lake Victoria and the defense of British influence inland. The proposed line reaches inland waters without the delay of carrying every load over footpaths. Supporters discuss how a reliable connection would change the time needed to move officials, supplies, and troops. Their case treats the reach of administration as a benefit independent of early passenger revenue, while critics could still ask who would pay to accomplish these strategic purposes.",
    "Historical summary written for Preplira practice · Lower Congo. Matadi–Léopoldville construction, 1890s. Coercive recruitment and dangerous conditions accompany construction of a line bypassing cataracts on the lower Congo. Rock cutting and moving materials create hazards where the existing river route cannot take boats through the falls. Workers come from different districts and have limited ability to decide where they will be sent for the next tasks. A map of the completed railway shows the time saved carrying freight but gives little indication of the burdens experienced during construction.",
    "Historical summary written for Preplira practice · British India. Indian passenger traffic, late nineteenth century. Third-class travelers crowd services to major pilgrimage centers, creating seasonal peaks. The movement of passengers does not mirror the schedule for cotton or other goods. Travel rises around religious observances, when travelers from different districts may converge on the same town. Crowding indicates that passengers found uses for the route beyond its original commercial purpose. It also makes fares and carriage conditions relevant to judging who could benefit most from the railway.",
    "Primary-source excerpt with context written for Preplira practice · India and South Africa. M. K. Gandhi argues in Hind Swaraj that railways “have also increased the frequency of famines” by changing where merchants can sell grain. He argues that faster movement allows grain to flow toward more profitable markets, challenging the assumption that improved transport automatically serves people who live along the tracks. His wider argument about self-rule treats technology as part of a political system. Source: Gandhi, Hind Swaraj, chapter IX, 1909, English edition translated by Gandhi, 1910.",
    "Historical summary written for Preplira practice · Ottoman Arabia. Hejaz Railway fundraising appeals, early twentieth century. Ottoman authorities solicit donations from Muslims beyond the empire by stressing easier pilgrimage to Medina. Fundraising emphasizes travel connected to a shared religious practice instead of dividends from freight. The appeal reaches donors who live beyond Ottoman borders and would have little direct stake in trains carrying local produce. Its emphasis on pilgrimage helps explain why officials cultivated broad religious loyalties, even though they could also expect the line to assist communication and strengthen their authority in Arabia.",
  ],
);

essay(
  "War and political belonging",
  "Evaluate the extent to which participation in the First World War changed demands for political rights in colonial societies through 1939.",
  "Before 1914 educated colonial elites already petitioned imperial legislatures for representation. War broadened the constituency for such claims and supplied a powerful language of obligation, although earlier grievances often determined their content. Indian recruitment appeals (1) made imperial loyalty a bargaining resource. As a minister seeking continued cooperation during war, Montagu promised gradual change (2), leaving timing in British hands. The Rowlatt Acts subsequently extended emergency powers in peacetime, helping transform frustration into mass protest. Egyptian wartime requisitions (3) also made rural families receptive to a movement initially led by professionals (4). The Vietnamese petition (5) used legal equality to address victorious powers publicly committed to national rights. Its moderate terms reflect the audience at Paris and cannot establish the outer limits of nationalist ambition. Chinese protesters (6) instead interpreted the peace as a betrayal of wartime contributions. Senegalese citizenship legislation (7) demonstrates that concessions could reinforce narrow distinctions. War thus made rights claims more widely persuasive without making their fulfillment equally likely.",
  [
    "Historical summary written for Preplira practice · British India. Indian recruiting speeches, 1918. Nationalist supporters of enlistment argue that accepting military obligations will strengthen claims to political partnership. The appeal treats military participation as something Indian leaders could cite when requesting concessions. It tells potential supporters that making sacrifices in an imperial war increases an obligation to share political responsibility in peacetime. The reasoning reveals a public strategy used by advocates of enlistment and leaves open what they privately considered an acceptable timetable for changes to political rights.",
    "Primary-source excerpt with context written for Preplira practice · Westminster, Britain, 1917. Montagu announced a policy of “the gradual development of self-governing institutions, with a view to the progressive realisation of responsible government in India as an integral part of the British Empire.” The statement anticipates constitutional change but does not specify immediate transfer of authority. Source: UK Parliament, House of Commons Debates, “India (Government Policy),” Westminster, 20 August 1917, vol. 97, cols. 1695–97.",
    "Historical summary written for Preplira practice · Rural Egypt. Egyptian villages, 1916–1918. Requisitions of animals and recruitment for labor corps place demands on households already facing rising prices. Animal transport and human labor are both needed to sustain military activity. When requisitions reach an agricultural household, they reduce the resources available for fieldwork as well as increasing the distance some men must travel to work. A record of how many animals or laborers were obtained would reveal mobilization totals more clearly than its losses to individual rural families.",
    "Historical summary written for Preplira practice · Egypt. Wafd mobilization, Egypt, 1919. After British authorities exile nationalist delegates seeking a hearing abroad, strikes and demonstrations extend from urban centers into rural districts. The delegates had tried to present a case for national independence at the end of the war. Once the authorities blocked their plans and removed leading figures, action included disruption of transport and work as well as appeals by urban political societies. The breadth of the demonstrations suggests that the movement acquired support far beyond the people who originally drafted its demands.",
    "Historical summary written for Preplira practice · Paris, France. Petition presented under the name Nguyen Ai Quoc at Paris, 1919. Vietnamese activists seek legal protections, press freedoms and representation before French institutions. The petition seeks reforms that French political institutions could enact, including civil freedoms and remedies against arbitrary treatment. It does not demand immediate transfer of sovereignty. The audience includes international delegates being asked to take political claims seriously after the war, which helps explain the emphasis on legal principles. Document paraphrased from “Claims of the Annamite People,” Paris, 1919.",
    "Historical summary written for Preplira practice · Beijing, China. May Fourth demonstrations, Beijing, 1919. Students protest the transfer of German privileges in Shandong to Japan despite Chinese support for the Allied cause. Protesters argue that the disposition of Shandong disregards the interests of people whose government backed the victorious side. City demonstrations become a way to criticize both the terms made abroad and officials thought too willing to accept them. The protests show how participation in an international conflict could raise expectations without yielding the diplomatic influence participants hoped to exercise.",
    "Historical summary written for Preplira practice · Senegal, French West Africa. France’s Four Communes legislation, 1916. Citizenship for eligible inhabitants of Senegal’s four communes and their descendants is tied to military obligations while most colonial subjects remain outside this settlement. The statute concerns Saint-Louis, Gorée, Rufisque and Dakar rather than every French-controlled territory in West Africa. Its recognition of citizenship responds to an existing dispute over status, and the associated duty to serve in uniform gives the government a wartime interest in resolution. The territorial distinction makes it possible for a concession to one group to leave inequalities affecting nearby populations intact.",
  ],
);

essay(
  "Food security after independence",
  "Evaluate the extent to which agricultural modernization increased economic independence in Asia between 1950 and 1990.",
  "Rapid population growth after improvements in public health pressed governments to secure food supplies. New agriculture reduced dependence on imported grain more successfully than it removed foreign or domestic constraints on farming. American wheat shipments (1) show the vulnerability India faced. Mexican breeding work (2) supplied expertise behind Punjab’s wheat gains (4), while Philippine research (3) extended analogous methods to rice. A research institute dependent on support for breeding had reason to publicize experimental yields under reliable irrigation (3), making them poor estimates for rain-fed regions. India's public procurement system also guaranteed minimum support prices for major cereals, reducing the risk of adopting expensive seeds. Still, the borrowing described by growers (5) shifted dependence toward creditors. As applicants seeking debt relief they stressed hardship, yet the energy shock (6) independently explains why costs could rise even with good yields. Indonesia's achievement (7) required continuing public subsidies. National control over food supplies therefore increased while dependence on energy markets and unequal access to credit limited autonomy for many households.",
  [
    "Historical summary written for Preplira practice · India and the United States. United States food assistance to India, 1960s. Grain shipments under Public Law 480 become particularly important during consecutive poor harvests. Emergency deliveries relieve shortages when domestic supply and demand are badly out of balance. Indian policymakers still depend on shipments being available at the necessary scale and on terms acceptable to the supplying government. An account of deliveries provides evidence for the gap filled by foreign grain but does not by itself establish the effectiveness of Indian research or farm programs.",
    "Historical summary written for Preplira practice · Mexico and South Asia. Mexican wheat research, 1950s and 1960s. International teams develop short-stemmed varieties and send seed to South Asian researchers for local trials. The program selects for plants that can support heavier heads of grain under more intensive cultivation. Sending seed abroad makes it possible to test how performance changes with local soil, water, disease and temperature. Seed transfer alone is not sufficient to predict yield in every destination, but it places material developed abroad in the hands of researchers adapting it to national conditions.",
    "Historical summary written for Preplira practice · Los Baños, Philippines. International Rice Research Institute, Philippines, 1960s. Reports for supporters highlight high yields of IR8 in experimental plots supplied with water and fertilizer. Researchers describe the preparation and care of the experimental plots to show the conditions under which the varieties do well. Interim reports demonstrate the technical possibility of a higher harvest. They offer less evidence about the ability of a household farming outside a well supplied district to reproduce the result with its available fertilizer, water and access to credit.",
    "Historical summary written for Preplira practice · Punjab, India. Indian Punjab, late 1960s to 1980s. In a schematic description, the line for wheat harvests climbs more rapidly than the line for cultivated area as irrigation and improved seed spread. The qualitative comparison shows harvests rising faster than cultivated hectares, so production growth cannot be attributed to land expansion alone. The two lines do not isolate whether changes in seed, water or fertilizer contributed most. Nor do they indicate whether the gains accrued to the same kinds of cultivators who bore the initial expense of introducing the new practices.",
    "Reconstruction written for Preplira practice · Northern India. A hypothetical smallholders’ petition for debt relief, northern India, 1970s. Growers explain that buying pumps on credit requires regular payments even after a failed crop. Petitioners describe the recurring costs of equipment and energy alongside the payments on loans used to purchase a pump. They address officials who could alter terms of repayment and therefore focus on the consequences of poor seasons. Their situation suggests that higher potential output did not shield a family from risk where production depended on a package of costly inputs.",
    "Historical summary written for Preplira practice · Asian import markets. Asian fertilizer markets after 1973. Rising international energy costs increase the expense of producing and importing nitrogen fertilizers. Gas and other energy inputs enter the production process as well as the cost of shipping fertilizer to markets. A price rise can strain the budgets of governments that subsidize fertilizers or increase the direct cost to growers if the subsidy does not absorb it. In neither case does developing locally adapted seed make the country independent of energy price fluctuations.",
    "Historical summary written for Preplira practice · Indonesia. Indonesia, mid-1980s. The government celebrates rice self-sufficiency following investments in irrigation, subsidized inputs and agricultural extension. Public announcements highlight increased rice production and the resulting reduction in dependence on imported grain. Agricultural policy joins a better supply of water with extension programs and help paying for inputs. Official celebration draws attention to an achievement of output while leaving the recurring budgetary commitments and the distribution of benefits among farming households to be assessed separately.",
  ],
);

export const WORLD_HISTORY_FRQ: Partial<ApBank> = { frq };
