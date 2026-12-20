import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
const credit = "1 point: ";
const source = "Secondary summaries written for Preplira practice";
type Task = [prompt: string, criterion: string, sample: string];
function short(title: string, text: string, a: Task, b: Task, c: Task) {
  const id = "wh-saq-" + frq.length;
  frq.push({
    id,
    title,
    part: "Short answer",
    skill: "Historical analysis",
    ...(text ? { stimulus: { id, title, intro: source, paragraphs: [text] } } : {}),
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
  "Historian A emphasizes the spread of fast-ripening rice. Historian B points to boats waiting to unload at crowded canal markets.",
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
  "One interpretation attributes conversion to commercial advantage. Another emphasizes the appeal of teachers who used local languages and customs.",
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
  "A historian plots safe-conduct stations on a map. A second map marks plague outbreaks near caravan and shipping routes in the fourteenth century.",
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
  "A reconstruction of a Portuguese chart around 1520 marks defended harbors from Mozambique to Goa and Malacca but leaves most interiors blank.",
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
  "A diagram of a daimyo household shows one residence in a domain and another in Edo, where close relatives remain even when the lord departs.",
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
  "A schematic compares a sailing route around southern Africa with a steam route through Suez. Only the second marks regular fueling stops.",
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
  "A wartime poster reconstruction shows a woman operating a lathe while a soldier in the distance waits for ammunition.",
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
  "One historian explains Chinese Communist victory through peasant support. Another emphasizes the Nationalist government's economic failures during the civil war.",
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
  "A trade map assigns a shirt’s cotton to India, spinning to China, sewing to Bangladesh and retailing to France.",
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
            intro: source,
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
    "Manila customs accounts, late sixteenth century. Officials register silver arriving from Mexico and departing in payment for silk carried by Chinese traders.",
    "Ming fiscal reforms, late sixteenth century. Officials consolidate numerous obligations into payments assessed in silver, requiring households to obtain metal through markets.",
    "Viceroy Toledo’s administrative arrangements, Peru, 1570s. Officials assign highland provinces rotating quotas of adult men for work at Potosí and prescribe wages.",
    "Composite reconstruction of an Andean village petition to a colonial magistrate, seventeenth century. Leaders seeking a smaller quota describe neglected fields and families paying substitutes.",
    "Mining accounts from the Zacatecas region, seventeenth century. Operators offer advances and shares of ore to attract workers to northern settlements.",
    "Potosí payroll patterns, seventeenth century. More highly paid voluntary workers perform specialized underground tasks alongside lower-paid draft workers.",
    "Market activity in Potosí, seventeenth century. Indigenous women sell prepared food and drink to migrants living away from their home communities.",
  ],
);

essay(
  "Colonial infrastructure",
  "Evaluate how far railway construction in Asia and Africa between 1850 and 1914 served imperial interests at the expense of local populations.",
  "Steam industry increased European demand for raw materials after mechanization raised factory output. Railways chiefly privileged imperial security and export profits, but the degree of harm depended on who could use the lines. British guarantees (1) put financial risks on Indian revenues. A commercial lobby advocating expansion (2) measured success in cheaper cotton precisely because its audience owned mills, leaving cultivator returns unexamined. The strategic route to Uganda (3) and forced construction in the Congo (4) show that the benefits of faster transport could rest on immediate losses of autonomy and life. Outside these cases, Russia's Trans-Siberian Railway enabled settler migration into Siberia, intensifying competition for Indigenous lands. Yet Indian passengers (5) appropriated routes for pilgrimage. Gandhi's criticism (6) sought to undermine confidence in colonial modernity, explaining his emphasis on political control despite this popular use. The Ottoman appeal (7) likewise shows how religious travel could finance a competing project of state integration. The decisive inequality lay in who selected routes and bore risks, even where ordinary travelers benefited.",
  [
    "Indian railway guarantees, 1850s. Private British investors receive a minimum return, with shortfalls charged against Indian public revenue.",
    "Reconstruction of a Manchester cotton association appeal to British legislators, 1860s. Promoters urge links to inland cotton districts to reduce freight costs and dependence on American suppliers.",
    "British parliamentary discussions of the Uganda Railway, 1890s. Advocates emphasize access from the coast to Lake Victoria and the defense of British influence inland.",
    "Matadi–Léopoldville construction, 1890s. Coercive recruitment and dangerous conditions accompany construction of a line bypassing cataracts on the lower Congo.",
    "Indian passenger traffic, late nineteenth century. Third-class travelers crowd services to major pilgrimage centers, creating seasonal peaks.",
    "M. K. Gandhi, Hind Swaraj, 1909. Addressing advocates of Indian self-rule, Gandhi argues that railway movement strengthens British control and speeds the spread of disease.",
    "Hejaz Railway fundraising appeals, early twentieth century. Ottoman authorities solicit donations from Muslims beyond the empire by stressing easier pilgrimage to Medina.",
  ],
);

essay(
  "War and political belonging",
  "Evaluate the extent to which participation in the First World War changed demands for political rights in colonial societies through 1939.",
  "Before 1914 educated colonial elites already petitioned imperial legislatures for representation. War broadened the constituency for such claims and supplied a powerful language of obligation, although earlier grievances often determined their content. Indian recruitment appeals (1) made imperial loyalty a bargaining resource. As a minister seeking continued cooperation during war, Montagu promised gradual change (2), leaving timing in British hands. The Rowlatt Acts subsequently extended emergency powers in peacetime, helping transform frustration into mass protest. Egyptian wartime requisitions (3) also made rural families receptive to a movement initially led by professionals (4). The Vietnamese petition (5) used legal equality to address victorious powers publicly committed to national rights. Its moderate terms reflect the audience at Paris and cannot establish the outer limits of nationalist ambition. Chinese protesters (6) instead interpreted the peace as a betrayal of wartime contributions. Senegalese citizenship legislation (7) demonstrates that concessions could reinforce narrow distinctions. War thus made rights claims more widely persuasive without making their fulfillment equally likely.",
  [
    "Indian recruiting speeches, 1918. Nationalist supporters of enlistment argue that accepting military obligations will strengthen claims to political partnership.",
    "Edwin Montagu’s announcement to the House of Commons, 1917. The secretary of state describes progressive development of responsible government in India within the empire.",
    "Egyptian villages, 1916–1918. Requisitions of animals and recruitment for labor corps place demands on households already facing rising prices.",
    "Wafd mobilization, Egypt, 1919. After British authorities exile nationalist delegates seeking a hearing abroad, strikes and demonstrations extend from urban centers into rural districts.",
    "Petition presented under the name Nguyen Ai Quoc at Paris, 1919. Vietnamese activists seek legal protections, press freedoms and representation before French institutions.",
    "May Fourth demonstrations, Beijing, 1919. Students protest the transfer of German privileges in Shandong to Japan despite Chinese support for the Allied cause.",
    "France’s Four Communes legislation, 1916. Citizenship for eligible inhabitants of Senegal’s four communes and their descendants is tied to military obligations while most colonial subjects remain outside this settlement.",
  ],
);

essay(
  "Food security after independence",
  "Evaluate the extent to which agricultural modernization increased economic independence in Asia between 1950 and 1990.",
  "Rapid population growth after improvements in public health pressed governments to secure food supplies. New agriculture reduced dependence on imported grain more successfully than it removed foreign or domestic constraints on farming. American wheat shipments (1) show the vulnerability India faced. Mexican breeding work (2) and Philippine research (3) provided international knowledge that supported Punjab's productivity gains (4). A research institute dependent on support for breeding had reason to publicize experimental yields under reliable irrigation (3), making them poor estimates for rain-fed regions. India's public procurement system also guaranteed minimum support prices for major cereals, reducing the risk of adopting expensive seeds. Still, the borrowing described by growers (5) shifted dependence toward creditors. As applicants seeking debt relief they stressed hardship, yet the energy shock (6) independently explains why costs could rise even with good yields. Indonesia's achievement (7) required continuing public subsidies. National control over food supplies therefore increased while dependence on energy markets and unequal access to credit limited autonomy for many households.",
  [
    "United States food assistance to India, 1960s. Grain shipments under Public Law 480 become particularly important during consecutive poor harvests.",
    "Mexican wheat research, 1950s and 1960s. International teams develop short-stemmed varieties and send seed to South Asian researchers for local trials.",
    "International Rice Research Institute, Philippines, 1960s. Reports for supporters highlight high yields of IR8 in experimental plots supplied with water and fertilizer.",
    "Indian Punjab, late 1960s to 1980s. A graph of wheat harvests climbs more rapidly than the line for cultivated area as irrigation and improved seed spread.",
    "Composite reconstruction of a smallholders’ petition for debt relief, northern India, 1970s. Growers explain that buying pumps on credit requires regular payments even after a failed crop.",
    "Asian fertilizer markets after 1973. Rising international energy costs increase the expense of producing and importing nitrogen fertilizers.",
    "Indonesia, mid-1980s. The government celebrates rice self-sufficiency following investments in irrigation, subsidized inputs and agricultural extension.",
  ],
);

export const WORLD_HISTORY_FRQ: Partial<ApBank> = { frq };
