import type { ApBank } from "../ap-forms";

const mcq: ApBank["mcq"] = [];
type Case = [title: string, account: string, ...answers: [string, string, string, string, string]];
// Each comparison cluster supplies historically grounded foils. The clause after
// each bar explains the connection and doubles as feedback for a near miss.
function cluster(stems: [string, string, string, string], cases: Case[]) {
  for (const [i, [title, account, ...keys]] of cases.entries()) {
    const id = "wh-" + (mcq.length / 5 + 1);
    const passage = {
      id,
      title,
      intro: "Secondary account written for Preplira practice",
      paragraphs: [account],
    };
    keys.forEach((key, k) => {
      const others = [1, 2, 3, 4].filter((n) => n !== ((k + i) % 4) + 1);
      const rows = [i, ...others.map((n) => (i + n) % 5)];
      const answer = (mcq.length + i * 2) % 4;
      const foil = cases[rows[1]!]!;
      const distractor = foil[k + 2]!.split("|")[0]!;
      rows.push(...rows.splice(0, (4 - answer) % 4));
      const choices = rows.map((n) => cases[n]![k + 2]!.split("|")[0]!);
      const link = foil[k + 2]!.split("|")[1]!;
      mcq.push({
        id: id + "-" + k,
        passage,
        skill: [
          "Contextualization",
          "Claims and evidence",
          "Causation",
          "Historical reasoning",
          "Comparison",
        ][k]!,
        prompt: (
          stems[k] ??
          "Which development offers the closest historical parallel to the process described in {}?"
        ).replace("{}", title),
        choices,
        answer,
        explanation:
          (k === 4 ? "“" + choices[answer] + "” is the closest parallel. " : "") +
          key.split("|")[1] +
          ". By contrast, “" +
          distractor +
          "” fits " +
          foil[0] +
          ". " +
          link +
          ".",
      });
    });
  }
}

cluster(
  [
    "Which development most directly sustained the governing practice described in {}?",
    "Which additional finding would best corroborate the account of {}?",
    "Which group gained influence most directly through the institution central to {}?",
    "Which conclusion about political integration does {} best support?",
  ],
  [
    [
      "Song China",
      "A household might pay for a son's schooling through years of failed attempts to enter government. Successful relatives helped establish academies, even far from the capital.",
      "Expansion of examinations in the classics|Literary testing made education a route to office",
      "Lists of graduates by home district|Graduate registers reveal the geographic reach of recruitment",
      "Educated landed families|Land income financed lengthy preparation",
      "Shared learning connected local elites to the court|Provincial scholars pursued a common official curriculum",
      "Korean civil service examinations|Both rewarded mastery of canonical literature",
    ],
    [
      "Delhi under the sultans",
      "Commanders received rights to collect revenue in assigned districts. The ruler could transfer a commander without moving the cultivators whose payments supported his troops.",
      "Allocation of iqta revenues|An iqta financed service through assigned collections",
      "Orders reassigning district receipts|Transfers show that fiscal rights depended on the ruler",
      "Military revenue holders|District receipts supported commanders and their retainers",
      "Conditional grants tied soldiers to a central patron|Transfers limited the conversion of assignments into hereditary domains",
      "Ottoman timar assignments|Both exchanged access to tax revenues for mounted military service",
    ],
    [
      "Inca highland rule",
      "Households sent rotating crews to repair roads and fill storehouses. Provincial officials recorded obligations on knotted cords and drew provisions for armies on the move.",
      "Adaptation of communal labor duties|The state expanded reciprocal work obligations into imperial service",
      "Tallies of workers supplied by kin groups|Rotating crews were recruited through local communities",
      "Supervisors of the mit’a|Officials coordinated rotating provincial work forces",
      "Labor service integrated regions without coin taxes|Crews supplied transport and provisions directly",
      "Corvée construction of roads in France|Both compelled subjects to supply labor for public works",
    ],
    [
      "Mexica expansion",
      "Victorious armies frequently departed after securing promises of regular deliveries. Local dynasties remained while cotton mantles and cacao traveled to the lake capital.",
      "Growth of the Triple Alliance|Allied city states imposed deliveries on conquered towns",
      "Painted lists of goods owed by towns|Pictorial assessments recorded obligations in kind",
      "Tribute collectors at subject courts|Local dynasties needed intermediaries to supervise deliveries",
      "Indirect control could coexist with local kingship|Conquered rulers retained office while surrendering goods",
      "Early Ottoman retention of tributary Balkan princes|Both sustained conquest through payments from subordinate dynasties",
    ],
    [
      "Mali under Mansa Musa",
      "A royal journey through Cairo distributed gold in spectacular quantities. Visitors from North Africa subsequently found patrons for scholarship in towns along the Niger.",
      "Taxation of trans-Saharan commerce|Access to gold trading routes financed royal patronage",
      "Endowments for scholars in Timbuktu|Support for learning would leave records of gifts",
      "Muslim jurists in commercial towns|Court patronage sustained scholars trained in Islamic law",
      "Pilgrimage projected royal authority beyond state borders|Royal generosity advertised wealth to other Muslim courts",
      "Buddhist patronage by rulers of Srivijaya|Both converted wealth from trade into prestige within a transregional faith",
    ],
  ],
);

cluster(
  [
    "Which condition most directly made the connections in {} profitable?",
    "Which evidence would most strengthen the claim that {} involved sustained contact?",
    "Which development was most directly encouraged by the exchanges in {}?",
    "Which source would best reveal the costs hidden by this account of {}?",
  ],
  [
    [
      "Kilwa in the fourteenth century",
      "Coral houses contained imported porcelain alongside locally made cooking pots. Captains who came for gold from the interior often waited months before sailing home.",
      "Seasonal reversals of Indian Ocean winds|Predictable monsoons facilitated return voyages",
      "Arabic loanwords in coastal Bantu speech|Borrowing in everyday language indicates repeated interaction",
      "Growth of Swahili merchant communities|Long stays encouraged settlement and intermarriage",
      "Accounts of porters on inland gold routes|Porters bore the burden of moving cargo to the coast",
      "Arab trading settlements in Calicut|Both connected resident foreign merchants to local societies through maritime exchange",
    ],
    [
      "Mongol caravan routes",
      "An envoy crossing several khanates could present a tablet to obtain fresh horses. Herders near stations had to furnish animals even during seasons of poor pasture.",
      "Imperial protection of overland relays|Recognized credentials reduced delays across steppe territories",
      "Station registers recording repeated foreign missions|Recurring missions show the relay served continuing traffic",
      "Faster transmission of diplomatic intelligence|Changing mounts expedited the movement of messages",
      "Petitions about requisitions of remounts|Forced contributions depleted the herds of pastoral families",
      "Inca chasqui stations|Both maintained relay networks to move official messages rapidly",
    ],
    [
      "Saharan salt caravans",
      "Merchants pooled loads at desert margins and hired guides who knew the distance between wells. Salt slabs acquired far greater value on reaching the southern savanna.",
      "Use of camel saddles for bulky freight|Camels could carry heavy loads across dry stretches",
      "Multigenerational contracts linking oasis merchants|Family partnerships across generations imply durable exchange",
      "Growth of markets along the Sahel|Savanna towns served as points of redistribution",
      "Burial records from desert salt mines|Mortality among miners indicates costs of extracting slabs",
      "Caravans crossing the Arabian desert|Both relied on specialized pack transport between scarce watering points",
    ],
    [
      "Hanseatic Baltic shipping",
      "Representatives of northern towns negotiated privileges for warehouses abroad. Cargoes of wax and timber moved west while manufactured cloth went east.",
      "Cooperation among autonomous trading towns|Joint bargaining protected access to foreign ports",
      "Successive renewals of privileges at Novgorod|Repeated concessions indicate a continuing Baltic presence",
      "Expansion of German merchant quarters abroad|Protected depots attracted resident trading agents",
      "Complaints by local guilds about foreign monopolies|Exclusive privileges threatened competing urban craftspeople",
      "Italian trading enclaves in Constantinople|Both used negotiated commercial privileges to maintain warehouses abroad",
    ],
    [
      "Southeast Asian spice ports",
      "Cloves grown on a few islands changed hands repeatedly before reaching Gujarat. Brokers in the straits assembled cargoes for ships arriving from several seas.",
      "Concentration of spice cultivation in the Moluccas|Restricted production increased the value of redistribution",
      "Successive layers of warehouses at Malacca|Rebuilding depots suggests enduring demand for transshipment",
      "Rise of entrepôts controlling narrow sea passages|Strait ports linked regional shipping circuits",
      "Debts recorded by clove growers to island brokers|Grower accounts reveal dependence on advances from middlemen",
      "Aden at the Red Sea entrance|Both profited from concentrating maritime exchange near a strategic passage",
    ],
  ],
);

cluster(
  [
    "Which broader political development best explains {}?",
    "Which finding would most clearly reinforce the interpretation presented in {}?",
    "Which tension was most likely to result from the policy in {}?",
    "Which strategy of legitimation is most evident in {}?",
  ],
  [
    [
      "Ottoman palace service",
      "Boys recruited from Christian households in the Balkans were converted and trained. Some reached the highest offices despite lacking ties to old Turkish lineages.",
      "Expansion of the devshirme|The levy supplied the palace with dependent recruits",
      "Biographies of Balkan-born grand viziers|Their careers would document advancement through palace training",
      "Competition between palace servants and hereditary warriors|New appointees challenged established military families",
      "Creating an elite personally beholden to the sovereign|Training and promotion depended on the sultan",
      "Mamluk recruitment of military slaves|Both trained outsiders to staff elite military institutions",
    ],
    [
      "Safavid Iran",
      "The court invited scholars from Arab lands to teach a doctrine unfamiliar to many subjects. Friday worship increasingly distinguished the shah's realm from its western rival.",
      "Establishment of Twelver Shiism|Safavid confessional policy distinguished Iran from Sunni Ottoman neighbors",
      "Stipends to jurists from southern Lebanon|Imported Shiite scholarship helped institutionalize the new orthodoxy",
      "Resistance among Sunni communities to enforced conversion|New religious requirements threatened existing congregations",
      "Making confessional identity a boundary of loyalty|Public worship distinguished the shah’s subjects from rivals",
      "State enforcement of Anglican worship in Tudor England|Both used official worship to mark political allegiance against religious rivals",
    ],
    [
      "Akbar’s court",
      "Rajput leaders retained local standing while receiving ranks in imperial service. A levy on non-Muslims was abolished and religious disputants received invitations to court.",
      "Mughal incorporation of Hindu aristocrats|Rajput alliances broadened the ruling coalition",
      "Rank rolls listing both Hindu and Muslim officers|Mixed appointments demonstrate incorporation in practice",
      "Criticism from defenders of exclusive Islamic privilege|Removing differential taxation challenged religious distinctions",
      "Building alliances across religious divisions|Honor and rank rewarded cooperation across confessional lines",
      "Ottoman recognition of Orthodox church authorities|Both won cooperation by respecting the traditions of conquered populations",
    ],
    [
      "Qing patronage in Inner Asia",
      "The emperor appeared in different ceremonial dress before different audiences. Tibetan Buddhist dignitaries received costly gifts even as civil officials performed Confucian rites.",
      "Manchu expansion into Mongol territories|Conquest brought diverse Buddhist constituencies under Qing rule",
      "Imperial inscriptions in Tibetan and Mongolian|Multilingual dedications address distinct frontier audiences",
      "Disputes over imperial supervision of reincarnations|Patronage gave the court leverage over clerical succession",
      "Presenting different sacred roles to different peoples|The dynasty tailored its rites to several political traditions",
      "Mongol patronage of several religious traditions|Both cultivated different spiritual authorities within a heterogeneous realm",
    ],
    [
      "Versailles under Louis XIV",
      "Great nobles competed over who might hand the monarch his garments. Access to these intimate ceremonies could influence the distribution of pensions.",
      "Consolidation of Bourbon absolutism|The crown concentrated aristocratic life around the household",
      "Pension rolls linked to attendance at royal rituals|Rewards would show the material significance of etiquette",
      "Rivalry over precedence among resident nobles|Ceremonial proximity could bring financial advantages",
      "Turning aristocratic competition into dependence on royal favor|Courtiers competed for distinctions controlled by the monarch",
      "Tokugawa alternate attendance|Both required costly participation at a political center to discipline nobles",
    ],
  ],
);

cluster(
  [
    "Which commercial system most directly shaped {}?",
    "Which record would best establish the scale of the exchange in {}?",
    "Which consequence followed most directly from the pattern in {}?",
    "Which factor best explains the particular vulnerability of participants in {}?",
  ],
  [
    [
      "Potosí after 1570",
      "Villages had to supply workers for a mountain settlement far above the tree line. Refiners mixed crushed ore with mercury, and officials stamped bars before shipment.",
      "Spanish colonial silver extraction|Crown officials supervised refining and taxed bullion",
      "Assay registers of the royal mint|Certified weights measure metal entering legal circulation",
      "Disruption of Andean village agriculture|Rotational drafts removed farmers from home",
      "Compulsory recruitment through the colonial mita|Community quotas limited workers’ freedom to refuse",
      "Colonial mercury production at Huancavelica|Both exploited drafted Andean workers to sustain bullion production",
    ],
    [
      "Manila in the seventeenth century",
      "Ships from Acapulco unloaded coin that dealers exchanged for silk brought by junks. A delayed arrival could immobilize merchants for a whole season.",
      "Transpacific galleon commerce|American bullion paid for Asian manufactures",
      "Customs returns for silk cargoes bound for Mexico|Cargo values measure the eastbound trade",
      "Increased availability of silver in Ming markets|Chinese silk merchants carried payments home",
      "Dependence on a small annual fleet|Losing a sailing delayed settlement of accounts",
      "Silver shipments from Europe to Asian markets around Africa|Both balanced purchases of Asian goods with imported bullion",
    ],
    [
      "Brazilian sugar districts",
      "Coastal mills ran through the night during harvest. Owners borrowed against future shipments to purchase captives arriving from Angola.",
      "Atlantic plantation slavery|Enslaved Africans supplied coerced labor for export estates",
      "Bills of sale at slave landing ports|Transactions document the volume of forced migration",
      "Expansion of slave raiding in west central Africa|Planters financed continuing demand for captives",
      "Legal treatment of people as transferable property|Sale separated enslaved workers from family networks",
      "Barbadian cane estates|Both relied on enslaved Africans and capital-intensive sugar processing",
    ],
    [
      "Banda in the 1620s",
      "After a violent conquest, a chartered company divided orchards among European leaseholders. Growers had to deliver the entire nutmeg harvest to company agents.",
      "Dutch corporate monopoly|The VOC used armed power to restrict spice sales",
      "Company ledgers of deliveries from leased orchards|Mandatory purchases concentrated records of nutmeg production",
      "Displacement of independent island traders|Exclusive contracts closed alternative channels of sale",
      "A single armed buyer setting producer prices|Military control deprived growers of competing bids",
      "Dutch restrictions on clove cultivation in Ambon|Both used naval violence to maintain exclusive spice supplies",
    ],
    [
      "New France and the Great Lakes",
      "Canoes carried pelts to river posts where iron goods awaited experienced hunters. Traders relied on kinship ties to negotiate passage through Indigenous territories.",
      "North American fur trading alliances|Exchange depended on Indigenous suppliers of beaver skins",
      "Inventories of hides entering Montreal|River shipments record the flow of pelts",
      "Intensified competition over inland hunting grounds|European demand increased the commercial value of game",
      "Local depletion of valuable animal populations|Intensive trapping forced longer journeys for pelts",
      "Siberian expansion by Russian fur traders|Both drew distant hunting peoples into commercial networks supplying pelts",
    ],
  ],
);

cluster(
  [
    "Which process best accounts for the change in {}?",
    "Which evidence would most directly test the proposed mechanism in {}?",
    "Which longer-term outcome is most closely associated with {}?",
    "Which comparison best illustrates a similar mechanism to {}?",
  ],
  [
    [
      "Central Mexico after contact",
      "Descriptions of abandoned fields appear beside reports of fevers with skin eruptions. Some communities suffered severe losses before European armies reached them.",
      "Introduction of Old World pathogens|Smallpox spread ahead of direct conquest",
      "Burial peaks along routes of epidemic transmission|Mortality patterns can track contagion independently of battles",
      "Shortages of tributary labor in New Spain|Mortality reduced the surviving workforce",
      "Measles outbreaks among Pacific islanders|Both involved infections entering relatively isolated populations",
      "Hawaiian mortality after sustained European contact|Both experienced major losses from imported infections",
    ],
    [
      "Southern China under the Qing",
      "New settlements spread onto slopes too dry for flooded paddies. Local gazetteers increasingly mentioned sweet potatoes and maize among the foods of poorer households.",
      "Diffusion of American food crops|New staples tolerated marginal upland soils",
      "Crop lists matched to elevations of new villages|Altitude reveals whether cultivation spread beyond rice lands",
      "Population pressure on upland forests|New cultivation brought clearing on mountain slopes",
      "Adoption of cassava in central Africa|An American staple expanded subsistence options abroad",
      "Expansion of potato farming in Ireland|Both expanded food production through an American crop suited to difficult soils",
    ],
    [
      "Pampas communities",
      "Travelers described riders pursuing animals over distances formerly difficult to cover on foot. Herds descended from animals that had escaped colonial settlements.",
      "The spread of Eurasian livestock|Introduced horses reproduced beyond colonial control",
      "Changes in horse remains at Indigenous camps|Bones provide evidence for adoption of riding animals",
      "Greater mobility of independent hunting peoples|Mounted groups could hunt and travel farther",
      "Equestrian hunting on the North American Plains|Introduced mounts extended the range of hunters",
      "Use of horses among the Comanche|Both transformed overland mobility through adoption of introduced animals",
    ],
    [
      "Caribbean religious life",
      "On feast days enslaved worshippers gathered under the patronage of Catholic saints. Drumming and the names invoked in private linked participants to several African traditions.",
      "Religious recombination in the African diaspora|Forced migrants adapted ritual traditions to Christian settings",
      "Comparisons of island chants with West African liturgies|Shared invocations can establish ritual continuities",
      "Formation of distinctive Afro-Atlantic faiths|Communities created religious forms through selective adaptation",
      "Blending of Andean rites with Catholic festivals|Local practices survived within introduced Christian celebrations",
      "Development of Candomblé in Brazil|Both preserved African ritual traditions under Catholic colonial authority",
    ],
    [
      "Atlantic island woodlands",
      "Maps show wooded valleys becoming cane fields. Estate accounts record timber purchases for boiling houses even as trees disappear near the mills.",
      "Conversion of forest to export monoculture|Cane production demanded both cleared land and fuel",
      "Charcoal deposits dated to mill expansion|Industrial burning links woodland loss to sugar processing",
      "Increased soil erosion on cleared estates|Removing forest cover exposed soil to runoff",
      "Clearance for coffee estates in Brazil|Export cultivation displaced established forest ecosystems",
      "Clearing of Javanese forests for export plantations|Both converted woodland into commercial agricultural estates",
    ],
  ],
);

cluster(
  [
    "Which political current best situates {}?",
    "Which demand would most directly advance the aims described in {}?",
    "Which division most complicated the coalition in {}?",
    "Which development most clearly shows the limits of the movement in {}?",
  ],
  [
    [
      "France in 1789",
      "Deputies insisted that voting by separate orders let privileged minorities defeat representatives of most inhabitants. They claimed authority to speak for the entire nation.",
      "Enlightenment theories of popular sovereignty|National representation challenged hereditary political privilege",
      "Counting individual deputies’ votes|Voting by head broke the collective veto of privileged estates",
      "Conflict between property holders and urban wage earners|Food prices divided popular militants from prosperous reformers",
      "Property qualifications for active citizenship in 1791|Wealth restricted participation despite claims of national sovereignty",
      "The Cádiz Cortes asserting national sovereignty|Both located political authority in a representative national assembly",
    ],
    [
      "Saint-Domingue in the 1790s",
      "Free men of color invoked rights proclaimed in Paris. Enslaved insurgents went further, challenging the very labor system that had enriched some of those petitioners.",
      "Radicalization of Atlantic emancipation struggles|Insurgents extended equality to people held in bondage",
      "Permanent abolition of plantation slavery|Emancipation attacked the legal basis of forced ownership",
      "Conflicting interests of freedpeople and proprietors of color|Some free families owned the very workers demanding liberation",
      "Coercive cultivation rules under Toussaint Louverture|Former slaves still faced restrictions on leaving estates",
      "The Jamaican Baptist War|Both mobilized enslaved workers against plantation bondage",
    ],
    [
      "Spanish America after 1808",
      "With the legitimate monarch displaced, councils in American cities claimed powers formerly exercised by royal appointees. Locally born landowners frequently dominated the councils.",
      "Creole claims to self-government|The Napoleonic crisis opened offices to colonial elites",
      "Transfer of authority from peninsular officials to local juntas|Local councils displaced metropolitan administrators",
      "Fear of rural Indigenous mobilization among estate owners|Elite leaders worried that rebellion would threaten landholding",
      "Survival of hacienda hierarchies after independence|Constitutional change left large estates intact",
      "Brazilian independence under Pedro I|Both transferred power to locally based elites without dismantling estate society",
    ],
    [
      "Frankfurt in 1848",
      "Delegates from dozens of states debated whether the territory of a proposed nation should include the German-speaking lands of the Habsburg monarchy.",
      "Liberal nationalism in central Europe|Delegates sought constitutional unity across dynastic borders",
      "A common parliament for German states|A legislature would give institutional form to national unity",
      "Disagreement over inclusion of Austria|A multilingual empire complicated linguistic definitions of territory",
      "Prussian refusal of the assembly’s imperial crown|Royal opposition defeated parliamentary unification",
      "The movement for Italian unification|Both sought to unite politically divided speakers of related dialects",
    ],
    [
      "British Chartism",
      "Workers collected signatures in factory districts and sent enormous petitions to Westminster. They argued that men paid wages should have an effective voice in making laws.",
      "Working-class campaigns for parliamentary reform|Industrial workers sought representation beyond the propertied electorate",
      "Payment of members of Parliament|Salaries would allow working men to serve in office",
      "Disputes over moral force and physical force|Chartists differed over whether petitions alone could win reform",
      "Rejection of the mass petition of 1842|Parliament resisted immediate extension of voting rights",
      "Suffrage campaigns by British trade unions|Both pursued parliamentary influence for wage earners",
    ],
  ],
);

cluster(
  [
    "Which development most directly enabled {}?",
    "Which evidence would best test the claim about production in {}?",
    "Which change in social relations was most directly linked to {}?",
    "Which historical argument does {} best illustrate?",
  ],
  [
    [
      "Lancashire cotton mills",
      "A single engine drove shafts on several floors. Overseers fined workers who arrived after the gates closed, even when they had completed their previous day's quota.",
      "Coal-powered mechanization|Steam engines could drive many machines from one installation",
      "Output per spindle before and after steam conversion|Spindle productivity measures the effect of mechanical power",
      "Loss of household control over working hours|Coordinated machinery imposed a common schedule",
      "Factories made synchronized time a form of discipline|Gate penalties enforced attendance independent of output",
      "Clock regulation in New England textile mills|Both subordinated workers’ daily schedules to mechanized production",
    ],
    [
      "Meiji silk reeling",
      "A model establishment at Tomioka employed foreign instructors. Young women returned home with skills that other establishments sought to imitate.",
      "State sponsorship of technology transfer|The government imported expertise to demonstrate industrial techniques",
      "Employment histories of trained reelers|Their next workplaces reveal how techniques spread",
      "Emergence of female industrial wage labor in rural Japan|Reeling drew daughters of farming households into mills",
      "Public investment could accelerate private imitation|Model plants distributed expertise beyond state enterprises",
      "Russian recruitment of Western shipbuilders under Peter I|Both imported expertise through state-sponsored demonstration and training",
    ],
    [
      "Russian rail workshops in the 1890s",
      "Government orders for locomotives rose alongside borrowing in Paris. New industrial districts emerged where officials directed construction of trunk lines.",
      "Foreign lending backed by imperial policy|French capital helped finance state railway expansion",
      "Bond proceeds matched to rolling stock contracts|Financial records connect borrowing to equipment orders",
      "Concentration of metalworkers in railway towns|Repair shops gathered skilled labor at transport nodes",
      "External capital helped agrarian empires industrialize|Borrowing financed heavy industry before broad domestic prosperity",
      "British railway investment in Argentina|Both drew on foreign capital to extend national transport networks",
    ],
    [
      "Bengal weavers under company rule",
      "Agents advanced money for cloth but restricted recipients from selling to rival buyers. Looms remained in village homes despite tighter supervision.",
      "Monopsonistic procurement by the East India Company|Exclusive advances bound producers to company purchasers",
      "Contracts specifying penalties for independent sales|Enforcement clauses document restrictions on bargaining",
      "Increasing dependence of artisans on commercial agents|Debt constrained weavers’ ability to choose customers",
      "Commercial control could deepen without factory machinery|Household producers lost autonomy while retaining their looms",
      "Merchant advances to European cottage spinners|Both gave merchants leverage over dispersed household producers",
    ],
    [
      "Egyptian industry under Muhammad Ali",
      "Officials bought agricultural output at controlled prices. Revenues supported arsenals and textile works that supplied a growing conscript army.",
      "Fiscal monopolies financing military modernization|State control of crop surpluses funded military workshops",
      "Treasury transfers from crop purchases to arsenals|Budget flows establish how military production was financed",
      "Subordination of peasant producers to state buyers|Controlled purchase prices diverted rural surpluses",
      "Military demand could drive industrial experiments|Army provisioning gave state workshops a guaranteed customer",
      "Ottoman state armament factories|Both directed manufacturing toward the needs of a modernizing army",
    ],
  ],
);

cluster(
  [
    "Which motive best explains the intervention in {}?",
    "Which evidence would most directly support the account of coercion in {}?",
    "Which response was most closely connected to {}?",
    "Which interpretation of imperial power finds the strongest support in {}?",
  ],
  [
    [
      "The Congo Free State",
      "An official measured a district's success by the weight of wild rubber delivered. Villagers abandoned gardens for weeks to meet demands backed by armed sentries.",
      "Profiting from demand for pneumatic tires|Industrial uses made wild rubber highly valuable",
      "Testimony about hostages taken for missed quotas|Captivity forced households to deliver latex",
      "An international campaign against Leopold’s administration|Reports of abuses mobilized humanitarian reformers",
      "Concessionary extraction could undermine food security|Rubber collection diverted labor from subsistence",
      "Forced rubber collection in the Putumayo|Both used brutal sanctions to compel forest extraction",
    ],
    [
      "China after the first Opium War",
      "Foreign merchants acquired permanent access to designated ports. Later agreements allowed their consuls to hear cases involving their own nationals.",
      "Securing privileged markets through naval pressure|British victories forced wider access for foreign traders",
      "Treaty clauses imposed following bombardment|Military defeat explains acceptance of unequal terms",
      "Attempts to modernize Qing arsenals and shipyards|Naval defeats exposed deficiencies in military technology",
      "Informal empire could restrict judicial sovereignty|Consular jurisdiction removed foreigners from local courts",
      "Extraterritorial rights under Japan’s unequal treaties|Both removed foreigners from ordinary domestic jurisdiction",
    ],
    [
      "British occupation of Egypt",
      "London intervened after an officers’ movement challenged a government supervised by foreign creditors. British troops stayed near a canal vital to communications with India.",
      "Protection of a strategic route to South Asia|Control of Suez shortened imperial communications",
      "Orders for troops to seize canal installations|Military occupation secured passage through the waterway",
      "Growth of Egyptian nationalism around demands for evacuation|Continued occupation mobilized opponents of British control",
      "Strategic interests could prolong supposedly temporary occupation|The canal gave Britain a continuing incentive to station troops",
      "British control of Aden|Both secured stations on the maritime route to India",
    ],
    [
      "French Algeria",
      "Communal lands passed into private hands after surveys and legal changes. European families established vineyards on productive terrain while displaced cultivators worked seasonally.",
      "Acquiring farmland for permanent European settlement|Vineyards provided income for settler households",
      "Confiscation decrees following the Kabylia uprising|Punitive seizures transferred land from local communities",
      "Rural resistance to settler appropriation|Land loss threatened the livelihoods of cultivating families",
      "Property law could entrench a colonial minority|Individual titles eased transfer of communal land to settlers",
      "European appropriation of Kenya’s highlands|Both transferred fertile farmland to immigrant settlers",
    ],
    [
      "Indian Ocean indenture",
      "Recruiters promised wages overseas to villagers in northern India. In Mauritius a worker leaving an estate before the end of a contract risked criminal punishment.",
      "Replacing plantation labor after emancipation|Sugar producers sought bound workers after slavery ended",
      "Court records of prosecutions for desertion|Criminal penalties curtailed freedom to change employers",
      "Demands by Indian reformers to end overseas indenture|Reports of abusive contracts fueled abolition campaigns",
      "Contract migration could preserve compulsory labor practices|Fixed terms backed by prosecution constrained nominally free workers",
      "Chinese contract migration to Cuban sugar estates|Both used binding contracts to move labor across oceans",
    ],
  ],
);

cluster(
  [
    "What most directly explains the pressures described in {}?",
    "Which source would best corroborate the account in {}?",
    "Which consequence followed most directly from {}?",
    "Which broader claim about conflict does {} best support?",
  ],
  [
    [
      "British India during the Great War",
      "Village headmen received recruitment targets. Families who supplied soldiers sometimes obtained land, even while rising prices made military pay less attractive.",
      "Manpower demands of industrial warfare|European fronts required enormous replacements",
      "District enlistment totals beside records of land grants|Paired records show whether recruits received promised rewards",
      "Expanded claims to political rights based on imperial service|Wartime sacrifice strengthened demands for concessions",
      "Empires mobilized soldiers through local patronage|Headmen distributed rewards in return for service",
      "French recruitment of West African soldiers|Both tapped colonial populations for manpower on distant fronts",
    ],
    [
      "Petrograd in February 1917",
      "Bread queues lengthened as transport broke down. Women textile workers called others into the streets and soldiers ordered to disperse crowds joined them.",
      "Wartime disruption of urban provisioning|Military transport priorities aggravated food shortages",
      "Garrison diaries describing refusals to fire|Soldier testimony would establish defections",
      "Collapse of Romanov authority|Loss of military obedience deprived the tsar of enforcement",
      "Supply crises could turn strikes into revolutions|Bread protests spread to the forces defending the regime",
      "German naval mutinies in 1918|Both turned wartime discontent into a challenge to monarchical authority",
    ],
    [
      "Germany during the Depression",
      "Factory closures multiplied while governments increasingly relied on presidential decrees. A party promising national revival gained votes in districts where established parties lost support.",
      "Withdrawal of American credit after 1929|German recovery had depended on foreign loans",
      "Local election returns paired with unemployment series|Matched records test the relationship between hardship and voting",
      "Breakdown of parliamentary rule under the Nazis|Electoral gains facilitated Hitler’s appointment and consolidation",
      "Economic insecurity could weaken democratic institutions|Political polarization accompanied rising unemployment and emergency rule",
      "Erosion of Austrian parliamentary government in the 1930s|Both experienced authoritarian consolidation during economic crisis",
    ],
    [
      "Japanese rule in Manchuria",
      "After an explosion on a railway in 1931, officers rapidly occupied nearby cities. A new regime headed by a former emperor directed mineral output toward Japanese factories.",
      "Resource ambitions of Japanese military leaders|Coal and iron supported expansion of heavy industry",
      "Kwantung Army directives to mining companies|Military orders would document control of raw materials",
      "Japan’s departure from the League of Nations|International criticism of the occupation prompted withdrawal",
      "Puppet governments could conceal territorial aggression|A nominal ruler masked Japanese military dominance",
      "Italian conquest of Ethiopia|Both exposed the weakness of collective security against expansionist powers",
    ],
    [
      "Occupied Poland during the Holocaust",
      "Officials confined Jewish families to overcrowded districts and catalogued their belongings. Deportation trains later carried entire communities to killing centers.",
      "Nazi racial antisemitism|Persecution targeted ancestry under an ideology of racial hierarchy",
      "Transport lists matched to extermination camp records|Linked records trace deportees to killing sites",
      "Destruction of centuries-old Jewish communities in eastern Europe|Systematic murder devastated entire populations",
      "Modern bureaucracies could organize genocide|Registration and train scheduling enabled mass killing",
      "Deportation of Armenians under Ottoman wartime rule|Both used organized forced removal as an instrument of mass destruction",
    ],
  ],
);

cluster(
  [
    "Which development provides the most immediate context for {}?",
    "Which record would best reveal the priorities of the actors in {}?",
    "Which outcome is most directly associated with {}?",
    "Which argument about sovereignty does {} most strongly support?",
  ],
  [
    [
      "Bandung in 1955",
      "Newly independent governments met alongside countries with longer diplomatic histories. Delegates condemned colonialism despite disagreements about military cooperation with Washington.",
      "Emergence of Afro-Asian diplomatic solidarity|Decolonization gave former colonies independent international voices",
      "Conference drafts debating peaceful coexistence|Drafts expose bargaining over relations between rival blocs",
      "Preparation for later nonaligned cooperation|Consultation created links among states seeking diplomatic autonomy",
      "Postcolonial cooperation could cross alliance lines|Participants included both Western partners and neutralists",
      "Group of 77 negotiations over trade|Both sought collective leverage for developing countries in international institutions",
    ],
    [
      "Partition of British India",
      "A boundary commission worked under intense time pressure. Villages learned which side of a frontier they occupied only after independence celebrations had begun.",
      "Breakdown of negotiations over a united federation|Competing visions of political safeguards led to partition",
      "Commission maps annotated with religious census figures|Demographic majorities shaped territorial assignments",
      "Mass displacement across Punjab and Bengal|New frontiers and communal violence drove migration",
      "Imperial withdrawal could generate new minority crises|Drawing religious borders left vulnerable populations on both sides",
      "Population exchanges following the Greco-Turkish War|Both displaced communities as new political boundaries hardened religious distinctions",
    ],
    [
      "Cuba in October 1962",
      "American aircraft photographed launch installations. Negotiations between Washington and Moscow produced a settlement without the island government having an equal voice.",
      "Soviet deployment of nuclear missiles near Florida|Launch facilities threatened the strategic balance",
      "Executive committee debates on a naval quarantine|Internal discussions reveal calculations about escalation",
      "Creation of a direct Washington–Moscow communications link|The confrontation exposed dangers of delayed communication",
      "Superpower bargaining could marginalize smaller allies|Cuban leaders had little control over missile removal",
      "Superpower negotiations over strategic arms limits|Both managed nuclear danger through direct bilateral bargaining",
    ],
    [
      "Algeria after 1954",
      "Guerrillas operated from rural bases while urban networks struck colonial targets. Settler organizations opposed negotiations even when metropolitan support for war weakened.",
      "Armed struggle against French settler rule|Nationalists challenged a regime sustained by European settlers",
      "FLN instructions concerning urban operations|Internal orders would clarify guerrilla strategy",
      "Mass departure of pieds-noirs in 1962|Independence ended privileged settler control",
      "Settler interests could diverge from metropolitan policy|Colonists resisted concessions accepted in Paris",
      "The war for independence in Portuguese Angola|Both involved armed campaigns against European rule in settler colonies",
    ],
    [
      "South Africa in the 1980s",
      "Township organizations coordinated boycotts while unions organized stoppages. Overseas activists urged pension funds to sell investments in companies operating under racial segregation.",
      "Resistance to apartheid minority government|Political exclusion mobilized Black workers and communities",
      "Union minutes discussing consumer boycotts|Organizers’ debates reveal how workplace and township strategies converged",
      "Negotiations culminating in multiracial elections in 1994|Domestic pressure and isolation helped force political reform",
      "Transnational activism could reinforce domestic liberation campaigns|Divestment complemented internal strikes and boycotts",
      "Overseas fundraising for Irish independence|Both enlisted foreign supporters to reinforce domestic political campaigns",
    ],
  ],
);

cluster(
  [
    "Which innovation contributed most directly to the pattern in {}?",
    "Which indicator would best measure the change described in {}?",
    "Which unequal effect would a historian most reasonably investigate in {}?",
    "Which argument about globalization is best supported by {}?",
  ],
  [
    [
      "East Asian electronics since 1980",
      "A device designed in California incorporated chips fabricated in Taiwan and components assembled in coastal China. Managers timed shipments to keep inventories low.",
      "Computerized coordination of supply chains|Digital scheduling linked specialized plants across borders",
      "Foreign value added in manufactured exports|Imported components reveal fragmentation of production",
      "Wage gaps between assembly workers and design engineers|Firms separated low-paid assembly from highly rewarded design",
      "Production networks could disperse while design remained concentrated|Several economies supplied one product controlled from California",
      "Automotive supply chains spanning Mexico and the United States|Both distributed stages of manufacturing across national boundaries",
    ],
    [
      "Punjab during the Green Revolution",
      "Harvests on irrigated farms grew rapidly as farmers adopted short-stemmed wheat. Dealers extended loans for pumps and fertilizers against land pledged as security.",
      "Breeding fertilizer-responsive cereal varieties|Short stems supported heavier grain heads",
      "Grain yield per irrigated hectare|Yield isolates productivity from acreage expansion",
      "Debt exposure among small cultivators|Input purchases put mortgaged farms at risk",
      "Agricultural technology could magnify differences in access to capital|Collateral determined who could afford complementary inputs",
      "Irrigated high-yield rice cultivation in the Philippines|Both required farmers to invest in inputs alongside improved seed",
    ],
    [
      "International smallpox campaigns",
      "Local teams reported suspected cases to a coordinating office. Teams then protected contacts around each outbreak, even in states whose governments opposed each other diplomatically.",
      "Heat-stable freeze-dried vaccines|Stable supplies made immunization feasible in remote districts",
      "Confirmed infections by district over time|Surveillance tracks interruption of transmission",
      "Gaps in health coverage between remote and urban populations|Distance affected access to field teams",
      "Technical cooperation could survive Cold War rivalry|Adversaries supported a common eradication effort",
      "International campaigns against polio|Both coordinated immunization across borders to interrupt viral transmission",
    ],
    [
      "West African popular music abroad",
      "Musicians recorded in European cities while relatives circulated inexpensive copies back home. Performers adapted local dance rhythms to sounds popular among migrant audiences.",
      "Portable cassette recording|Cheap duplication allowed music to circulate outside major labels",
      "Distribution of recordings across diaspora markets|Sales and copies trace circulation between migrant communities",
      "Differences in royalties between artists and overseas distributors|Copied music could circulate without compensating performers",
      "Cultural exchange could create hybrid genres|Artists recombined local rhythms with overseas influences",
      "Caribbean influences on British popular music|Both used migration and recordings to carry musical forms between continents",
    ],
    [
      "Pacific island climate diplomacy",
      "Governments with little industrial output presented projections of saltwater entering wells and inundating farmland. Their negotiators demanded assistance from long-industrialized countries.",
      "Satellite monitoring of sea level|Global measurements support estimates of coastal exposure",
      "Changes in salinity of freshwater lenses|Rising salt concentration measures intrusion into drinking supplies",
      "Disparities between historical emissions and adaptation costs|Small emitters face costly damage from rising seas",
      "Environmental interdependence could generate claims for compensation|Delegates linked distant industrial activity to local losses",
      "Negotiations over loss and damage at UN climate conferences|Both pressed industrial powers to share costs borne by vulnerable countries",
    ],
  ],
);

export const WORLD_HISTORY_MCQ: Partial<ApBank> = { mcq };
