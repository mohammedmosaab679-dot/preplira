import type { ApBank } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

type Item = [
  prompt: string,
  key: string,
  distractors: [string, string, string],
  explanation: string,
  skill?: string,
];
const mcq: ApBank["mcq"] = [];

function addSet(passage: TrackPassage, items: Item[]) {
  items.forEach(([prompt, key, distractors, explanation, skill], index) => {
    // Rotate the authored order as well as the engine’s form-specific shuffle.
    const answer = (mcq.length + index) % 4;
    const choices = [...distractors];
    choices.splice(answer, 0, key);
    mcq.push({
      id: passage.id + "-" + index,
      passage,
      skill: skill ?? "Historical reasoning",
      prompt,
      choices,
      answer,
      explanation,
    });
  });
}

addSet(
  {
    id: "wh-1",
    title: "Song China",
    intro:
      "Secondary historical account written for Preplira practice · Lin’an and Jiangnan, c. 1150–1279",
    paragraphs: [
      "A household might pay for a son's schooling through years of failed attempts to enter government. Successful relatives helped establish academies, even far from the capital. A posting in the bureaucracy could repay years of costly schooling. Families bought printed editions of the classics and supported sons while they prepared written compositions. Rank ultimately depended on results recognized by officials in the capital. Wealthy candidates still enjoyed advantages, including tutors, books and freedom from agricultural work.",
    ],
  },
  [
    [
      "What change made an investment in printed classics useful to a family seeking office?",
      "Expanded civil examinations",
      [
        "Hereditary county offices",
        "Promotion following fiscal service",
        "Appointments obtained through family recommendation",
      ],
      "Study prepared candidates for centrally assessed written work. Buying books could not itself confer office.",
      "Contextualization",
    ],
    [
      "Which record would most directly reveal whether recruitment reached beyond the capital?",
      "Graduates listed by home district",
      ["Book prices in Lin’an", "Names of capital tutors", "Total taxes per province"],
      "Home districts track who entered the system, whereas book prices track the cost of preparation.",
      "Claims and evidence",
    ],
    [
      "Who could most readily absorb the costs of repeated attempts?",
      "Landed scholarly households",
      ["Prosperous tenant households", "Itinerant printing workers", "Village transport laborers"],
      "Land income paid for years of study even when candidates earned nothing by preparing.",
      "Historical reasoning",
    ],
    [
      "How did examination preparation connect provincial elites to the court?",
      "Through a curriculum recognized by central officials",
      [
        "Through service in a local lord’s cavalry",
        "Through the hereditary transfer of county offices",
        "Through subsidies for rural printing alone",
      ],
      "Locally educated men studied texts rewarded by the central government. Rural printing alone conferred no rank.",
      "Historical reasoning",
    ],
    [
      "Which qualification does access to tutors add to a claim about merit?",
      "Education costs still restricted entry",
      [
        "Instruction spread influence chiefly to commercial families",
        "Wealth nullified all examination results",
        "Fees set by exam officials were the main obstacle",
      ],
      "The cost of years without earnings favored households able to support candidates even without formal legal exclusions.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-2",
    title: "Delhi under the sultans",
    intro:
      "Secondary historical account written for Preplira practice · Delhi Sultanate, northern India, c. 1250–1350",
    paragraphs: [
      "Commanders received rights to collect revenue in assigned districts. The ruler could transfer a commander without moving the cultivators whose payments supported his troops. The districts supplied money and grain for mounted forces maintained by the recipients of the assignments. The sultan retained the right to shift those assignments, partly because long possession of a district could make an officer difficult to remove. Families working the land dealt with the revenue collector regardless of who commanded the troops.",
    ],
  },
  [
    [
      "Which arrangement gave commanders access to district receipts?",
      "Iqta assignments",
      [
        "Hereditary village ownership",
        "Permanent religious endowments",
        "Salaries paid directly from the central treasury",
      ],
      "Commanders acquired revenue rights conditional on service rather than permanent control of the fields.",
      "Contextualization",
    ],
    [
      "What would most clearly distinguish an assignment from hereditary property?",
      "Orders transferring receipts to new officers",
      [
        "Accounts of grain paid by tenants",
        "Lists of cavalry horses in districts",
        "Registers of fields under cultivation",
      ],
      "Grain receipts can occur under either system. Transfers show that collection rights remained revocable.",
      "Historical reasoning",
    ],
    [
      "Whose position relied most immediately on a district’s fiscal yield?",
      "The commander supporting cavalry",
      [
        "The cultivator holding a tenancy",
        "The court officer assigning districts",
        "The village headman dividing fields",
      ],
      "The commander used receipts to support troops while the cultivator owed a share regardless of the recipient.",
      "Historical reasoning",
    ],
    [
      "Why retain the right to move commanders?",
      "To limit entrenched bases of power",
      [
        "To lower the grain tax everywhere",
        "To redistribute manpower according to harvest conditions",
        "To eliminate the need for district officers",
      ],
      "Moving a commander prevented local clients and resources from becoming the firm foundation of an independent military household.",
      "Historical reasoning",
    ],
    [
      "What changed least after a routine reassignment?",
      "The cultivators’ liability for revenue",
      [
        "Control of the newly assigned receipts",
        "The destination of the receipts",
        "The assignment associated with the officer’s service",
      ],
      "The officeholder might change, but households continued to produce and surrender an assessed share to the new collector.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-3",
    title: "Inca highland rule",
    intro:
      "Secondary historical account written for Preplira practice · Andean highlands, c. 1450–1530",
    paragraphs: [
      "Households sent rotating crews to repair roads and fill storehouses. Provincial officials recorded obligations on knotted cords and drew provisions for armies on the move. Teams worked away from their home communities for fixed periods. The government used their labor to stock depots where travelers on state business could draw supplies. Kin groups helped choose the workers and distributed burdens among households. The travelers who took supplies from the depots did not pay with minted money.",
    ],
  },
  [
    [
      "What older practice made the rotating crews possible?",
      "Kin groups organizing communal work",
      [
        "Market towns hiring migrant labor",
        "Households exchanging access to pack animals",
        "Temples organizing deliveries of offerings",
      ],
      "Household obligations already organized by kinship could be enlarged to supply labor on an imperial scale without hiring it.",
      "Contextualization",
    ],
    [
      "Which record would best show how officials divided the burden?",
      "Work tallies broken down by community",
      [
        "Inventories of provisions consumed by armies",
        "Lists of road distances between depots",
        "Descriptions of fabrics worn by couriers",
      ],
      "Tallies by community show who supplied labor, whereas inventories track the results of service.",
      "Claims and evidence",
    ],
    [
      "Who was responsible for turning household obligations into crews?",
      "Overseers of the mit’a",
      ["Roadside merchants", "Visiting army couriers", "Llama breeders at market"],
      "Overseers converted obligations owed by communities into actual work crews. Couriers used the resulting infrastructure.",
      "Historical reasoning",
    ],
    [
      "What did stocked depots allow the state to do?",
      "Provision troops directly from labor and goods",
      [
        "Convert each work obligation into a cash wage",
        "Transfer the recruitment of laborers to traveling merchants",
        "Leave military provisioning to each soldier’s household",
      ],
      "Rotating crews stored provisions in kind, eliminating the need to pay those crews in currency before provisioning the army.",
      "Historical reasoning",
    ],
    [
      "Why did kin groups remain important under imperial expansion?",
      "They allocated service among households",
      [
        "They ended all provincial duties",
        "They replaced provincial officials at court",
        "They sold access to imperial roads",
      ],
      "The state mobilized people through existing intermediaries who could distribute a collective burden among member families.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-4",
    title: "Mexica expansion",
    intro:
      "Secondary historical account written for Preplira practice · Central Mexico, c. 1430–1519",
    paragraphs: [
      "Victorious armies frequently departed after securing promises of regular deliveries. Local dynasties remained while cotton mantles and cacao traveled to the lake capital. Subject towns did not all send the same products. Assessments reflected local production and the routes along which carriers could move goods. An imperial center could demand generous deliveries without putting a new government in every conquered town. Existing leaders might remain answerable both to local elites and to the collectors who traveled from the imperial capital.",
    ],
  },
  [
    [
      "Which political change helped impose the payments described?",
      "Military ascendancy of the Triple Alliance",
      [
        "Election of rulers by subject villages",
        "Unification of all markets under Tlaxcala",
        "Dissolution of the lake cities’ armies",
      ],
      "The lake alliance gained military leverage over towns whose rulers had to agree to make deliveries.",
      "Contextualization",
    ],
    [
      "What artifact would best establish differences in town assessments?",
      "Painted tribute lists by town",
      [
        "Plans of ceremonial precincts",
        "Lists of rulers’ marriages",
        "Measurements of causeway widths",
      ],
      "A town-by-town list shows which goods each place owed. A ceremonial plan cannot establish the assessments.",
      "Claims and evidence",
    ],
    [
      "Who directly mediated regular deliveries from towns?",
      "Collectors dealing with local rulers",
      [
        "Priests choosing palace festivals",
        "Warriors recruiting at the capital",
        "Farmers laying out lake gardens",
      ],
      "Collectors dealt with subject dynasties whose cooperation made repeated deliveries possible after the armies left.",
      "Historical reasoning",
    ],
    [
      "What does the survival of existing dynasties suggest?",
      "Tribute could be collected through indirect control",
      [
        "Conquered towns lost every local political institution",
        "Political autonomy meant exemption from delivery obligations",
        "Only territories surrounding the lake paid tribute",
      ],
      "Local rulers could keep office provided they supplied imperial demands, so continued kingship did not prove autonomy.",
      "Historical reasoning",
    ],
    [
      "Why might two conquered towns owe different goods?",
      "Their resources and transport differed",
      [
        "Both faced the same assessment but negotiated substitutes",
        "Imperial assessments ignored production",
        "The different dates of conquest fixed the assessments",
      ],
      "Assessments accounted for goods available locally and the ability to move them to the imperial center.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-5",
    title: "Mali under Mansa Musa",
    intro:
      "Secondary historical account written for Preplira practice · Mali and Cairo, c. 1324–1350",
    paragraphs: [
      "A royal journey through Cairo distributed gold in spectacular quantities. Visitors from North Africa subsequently found patrons for scholarship in towns along the Niger. The journey took the ruler through territories whose elites knew Mali chiefly through trade. He traveled with a large entourage and spent enough gold to attract lasting attention from writers in Cairo. The cost of travel demonstrated the court’s command of resources, while later connections with North African specialists strengthened towns already tied to desert routes.",
    ],
  },
  [
    [
      "What fiscal base made court spending on the pilgrimage possible?",
      "Revenue from trans-Saharan trade",
      [
        "Profits from supplying river transport within Mali",
        "Fees from coastal fishing fleets",
        "Taxation of agricultural estates near the Niger",
      ],
      "The court could draw revenue from gold and trade through the desert; Cairo was a destination rather than its fiscal base.",
      "Contextualization",
    ],
    [
      "What evidence would best test the claim about scholarship after the journey?",
      "Records of scholarly endowments",
      [
        "Lists of Cairo gold dealers",
        "Accounts of caravan fodder",
        "Maps showing the desert route",
      ],
      "Endowments would show institutions receiving sustained resources, while gold prices only measure part of the Cairo episode.",
      "Claims and evidence",
    ],
    [
      "Who would most directly benefit from royal support for scholarship?",
      "Jurists teaching in trading towns",
      [
        "Drovers supplying pilgrims’ mounts",
        "Goldsmiths converting coin to jewelry",
        "Boatmen transporting grain upriver",
      ],
      "Jurists received patronage for learning and teaching, while drovers gained chiefly from transporting the travelers.",
      "Historical reasoning",
    ],
    [
      "Why was spending in Cairo politically significant?",
      "It advertised royal resources to foreign elites",
      [
        "It redirected prestige toward Egyptian officials who hosted the ruler",
        "It signaled a shift in royal income from trade to pilgrimage revenues",
        "It made merchant families independent of Mali’s rulers",
      ],
      "Cairo’s elites could see wealth mobilized at great distance from Mali even though its government had no authority over Cairo.",
      "Historical reasoning",
    ],
    [
      "What does the episode show about pilgrimage?",
      "It could promote diplomatic visibility",
      [
        "It shifted investment toward markets maintained by foreign rulers",
        "It reinforced status primarily within the ruler’s own court",
        "It reduced the prestige of religious leaders who stayed home",
      ],
      "The journey and hospitality placed the ruler before foreign elites and writers without requiring territorial conquest.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-6",
    title: "Kilwa in the fourteenth century",
    intro:
      "Secondary historical account written for Preplira practice · Kilwa and the western Indian Ocean, c. 1300–1450",
    paragraphs: [
      "Coral houses contained imported porcelain alongside locally made cooking pots. Captains who came for gold from the interior often waited months before sailing home. Merchants could live in coastal towns between voyages rather than leave as soon as cargo changed hands. Foreign pottery in elite houses marked access to long trading routes, but most everyday food preparation still used local vessels. Inland contacts mattered as much as visiting ships because valuable exports had to be brought to the coast.",
    ],
  },
  [
    [
      "Why could a voyage require several months of residence?",
      "The monsoon reversed seasonally",
      [
        "Captains synchronized arrivals with local export seasons",
        "Ship captains had to wait for enough export cargo to assemble",
        "Caravans required extra time to collect gold from the interior",
      ],
      "Seasonal winds aided both legs of travel, so merchants had reason to wait for a predictable reversal.",
      "Contextualization",
    ],
    [
      "Which evidence suggests integration beyond the purchase of imports?",
      "Arabic loanwords in local Bantu speech",
      ["One intact porcelain bowl", "One log of a ship arriving", "A cache of unworked gold"],
      "Routine borrowing into speech indicates recurring social contact, while a bowl can travel without its maker or seller.",
      "Claims and evidence",
    ],
    [
      "What social outcome did long seasonal stays encourage?",
      "Settled Swahili merchant communities",
      [
        "Return voyages without local contacts",
        "Replacement of inland livelihoods with sailing",
        "Removal of local goods from households",
      ],
      "Waiting created time for residence and local partnerships, precisely the interactions a strategy of immediate return would discourage.",
      "Historical reasoning",
    ],
    [
      "Which source most directly fills a gap in the coastal evidence?",
      "Testimony of carriers moving inland gold to port",
      [
        "An inventory of porcelain in a merchant’s home",
        "A schedule of seasonal winds used by pilots",
        "A survey of coral masonry along Kilwa’s waterfront",
      ],
      "The carriers could describe labor behind the export trade that the surviving evidence from elite houses would overlook.",
      "Claims and evidence",
    ],
    [
      "What do imported and local vessels together support?",
      "Selective adoption amid commercial contact",
      [
        "Complete replacement of local pottery",
        "Isolation of wealthy coastal households",
        "Exclusive foreign residence in coral houses",
      ],
      "Local cookware survived beside imports, so goods acquired from abroad did not displace every household practice.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-7",
    title: "Mongol caravan routes",
    intro:
      "Secondary historical account written for Preplira practice · Mongol domains across Inner Asia, c. 1250–1350",
    paragraphs: [
      "An envoy crossing several khanates could present a tablet to obtain fresh horses. Herders near stations had to furnish animals even during seasons of poor pasture. A traveler accredited at court could draw food and animals at stations rather than negotiate a separate price at each stop. The network carried officials and messages over routes that crossed great distances between grazing grounds. The cost did not fall solely on the travelers or the court because nearby pastoral families supplied part of the stock.",
    ],
  },
  [
    [
      "What gave the tablet force beyond one locality?",
      "Recognition by Mongol authorities",
      [
        "Private ownership of pasture",
        "Routine purchase of horses in cash",
        "Local election of station keepers",
      ],
      "Recognized credentials invoked state authority at successive stations instead of requiring a new deal with each keeper.",
      "Contextualization",
    ],
    [
      "Which record would show sustained use for diplomacy?",
      "Registers of returning embassies",
      ["Lists of branded remounts", "Prices of oats at one station", "Maps of seasonal pastures"],
      "Recurring missions show that the same facilities regularly served diplomatic traffic, whereas remount counts only show capacity.",
      "Claims and evidence",
    ],
    [
      "What was the most immediate advantage to rulers?",
      "Earlier receipt of distant reports",
      [
        "Higher wool output per herd",
        "Ending disputes over grazing",
        "Fewer horses needed for all transport",
      ],
      "Fresh horses reduced delays and allowed rulers to learn of events sooner without changing pastoral production.",
      "Historical reasoning",
    ],
    [
      "Which source reveals an expense absent from an envoy’s account?",
      "Herders’ petitions about forced remount deliveries",
      [
        "An envoy’s list of the stations he passed",
        "A court official’s estimate of travel time",
        "A map of the routes used by the relays",
      ],
      "Petitions can reveal losses borne by providers. The envoy experiences the network mainly as a service.",
      "Claims and evidence",
    ],
    [
      "Why was the network a form of taxation?",
      "Provision obligations fell on households",
      [
        "All envoys traded goods at stations",
        "Traders purchased tablets from herders",
        "Courts paid families for every remount",
      ],
      "Families supplied resources by obligation rather than exclusively selling them on terms they chose.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-8",
    title: "Saharan salt caravans",
    intro:
      "Secondary historical account written for Preplira practice · Central Sahara and the Sahel, c. 1250–1500",
    paragraphs: [
      "Merchants pooled loads at desert margins and hired guides who knew the distance between wells. Salt slabs acquired far greater value on reaching the southern savanna. Heavy cargoes could repay the expense of provisioning a caravan because the same load brought different prices north and south of the desert. Traders hired people familiar with wells and rested pack animals along tested routes. At the southern edge, salt passed to dealers whose customers lived beyond the places reached by the original caravan.",
    ],
  },
  [
    [
      "What made the long haul of salt practicable?",
      "Camel transport between wells",
      [
        "River barges crossing dunes",
        "Salt processing at every camp",
        "Sedentary farming along the whole route",
      ],
      "Pack camels carried bulky loads along routes connecting known water points where river transport was impossible.",
      "Contextualization",
    ],
    [
      "Which evidence best demonstrates stable partnerships?",
      "Credit agreements renewed across generations",
      [
        "A guide’s itinerary for one crossing",
        "A one-day count of camels",
        "A single salt price at an oasis",
      ],
      "Renewals show repeat transactions over time while a single itinerary only establishes that a route existed.",
      "Claims and evidence",
    ],
    [
      "What function did the southern border markets serve?",
      "Redistribution into savanna networks",
      [
        "Extraction at desert mines",
        "Provision of Mediterranean shipping crews",
        "Extinguishing demand for imported salt",
      ],
      "Southern markets transferred salt to downstream dealers rather than serving primarily as places where it was dug.",
      "Historical reasoning",
    ],
    [
      "Which record best captures danger before caravan loading?",
      "Deaths recorded at desert mines",
      [
        "Warehousing charges at the southern market",
        "Agreements with merchants in the savanna",
        "Prices paid by dealers for finished slabs",
      ],
      "Mining casualties reveal the costs of extracting the cargo before the transport accounts begin.",
      "Claims and evidence",
    ],
    [
      "Why was desert expertise valuable?",
      "Water access constrained route selection",
      [
        "Traders could replenish water anywhere",
        "Guides could eliminate the costs of crossing",
        "Savanna customers controlled every desert well",
      ],
      "Knowledge of water sources reduced the likelihood that people and pack animals would run out of supplies.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-9",
    title: "Hanseatic Baltic shipping",
    intro:
      "Secondary historical account written for Preplira practice · Baltic and North Sea ports, c. 1350–1500",
    paragraphs: [
      "Representatives of northern towns negotiated privileges for warehouses abroad. Cargoes of wax and timber moved west while manufactured cloth went east. Northern merchants dealt with several rulers and city governments as ships moved among ports. They bargained as groups, using depots where resident agents received bulky products and stored imported cloth. Their privileges could outlast an individual merchant, but competing local producers and sellers had reasons to object to exemptions granted to outsiders.",
    ],
  },
  [
    [
      "What gave merchants leverage abroad?",
      "Joint bargaining by towns",
      [
        "A single Baltic monarchy",
        "Control of Baltic farmland",
        "Elimination of foreign port tolls everywhere",
      ],
      "Groups of towns could coordinate demands for protection although their members had no single ruler.",
      "Contextualization",
    ],
    [
      "Which discovery best shows privileges endured?",
      "Successive confirmations of a depot’s rights",
      [
        "A treaty granting one season’s access",
        "A local price list for imported cloth",
        "A manifest for the first voyage",
      ],
      "Renewals in different years show repeated official recognition. The original concession alone cannot establish persistence.",
      "Historical reasoning",
    ],
    [
      "What grew directly from protected warehouses?",
      "Resident quarters of foreign merchants",
      [
        "Village estates producing Baltic timber",
        "Independent armies of local artisans",
        "New dynasties ruling the trading towns",
      ],
      "Resident agents kept warehouses operating between sailings, creating enclaves in the host towns.",
      "Historical reasoning",
    ],
    [
      "Whose records could challenge the merchants’ account of benefits?",
      "Petitions by local guilds facing import competition",
      [
        "Correspondence from protected warehouse agents",
        "Accounts showing cloth sales by overseas dealers",
        "Lists of dues paid by visiting ship crews",
      ],
      "Merchants competing with the privileged agents could report forms of commercial exclusion invisible in warehouse accounts.",
      "Historical reasoning",
    ],
    [
      "Which feature made this commerce politically distinctive?",
      "Cooperation without unified territorial rule",
      [
        "Uniform rule by port officials",
        "Exchange entirely outside legal privileges",
        "Trade restricted to one sovereign’s subjects",
      ],
      "Negotiated privileges allowed coordination among autonomous towns without bringing them all into one territorial state.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-10",
    title: "Southeast Asian spice ports",
    intro:
      "Secondary historical account written for Preplira practice · Malacca and the Moluccas, c. 1400–1500",
    paragraphs: [
      "Cloves grown on a few islands changed hands repeatedly before reaching Gujarat. Brokers in the straits assembled cargoes for ships arriving from several seas. Local merchants made money from goods they had not grown. Clove cargoes arrived from farther east to be stored and combined with other products before ships continued west. Traders came in stages and could sell a consignment without crossing the whole ocean. The route depended on both the islands that raised cloves and the straits that concentrated traffic.",
    ],
  },
  [
    [
      "Why did brokers pay to assemble cargoes from the east?",
      "Cloves grew in a restricted island zone",
      [
        "Demand for spices rose in the main ports of Southeast Asia",
        "Spices declined in quality during extended storage",
        "Cultivation was spreading around the largest port markets",
      ],
      "A few growing islands supplied a product sought in many places, creating a role for people combining cargoes.",
      "Contextualization",
    ],
    [
      "Which evidence best establishes persistent transshipment?",
      "Rebuilt spice warehouses at the port",
      [
        "One grove of clove trees",
        "A single pilgrim’s itinerary",
        "An isolated shipment stranded by weather",
      ],
      "Successive warehouses show repeated investment in storage while a stranded cargo could represent one voyage.",
      "Claims and evidence",
    ],
    [
      "What locational advantage did the strait confer?",
      "It funneled regional shipping through a common market",
      [
        "It allowed rulers to eliminate demand for distant spices",
        "It placed Southeast Asian farms inside Gujarati territory",
        "It removed the need for storage between sailings",
      ],
      "Ships from different seas met at a junction where merchants could transfer cargo without growing it nearby.",
      "Historical reasoning",
    ],
    [
      "Which evidence most directly shows dependency among producers?",
      "Growers’ debts to spice brokers",
      [
        "Harbor fees collected from visiting captains",
        "Assets of warehouse owners in the strait",
        "Purchase orders sent by Gujarati merchants",
      ],
      "Debt records identify financial obligations of producers. Harbor accounts mainly track payments by shippers.",
      "Claims and evidence",
    ],
    [
      "What separates Malacca’s function from that of the growing islands?",
      "It concentrated exchange rather than cultivation",
      [
        "It grew all the cargoes it handled",
        "It confined commerce to nearby farms",
        "It sold spices only to resident growers",
      ],
      "The island plantations supplied cloves while merchants at the strait profited by collecting and redirecting shipments.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-11",
    title: "Ottoman palace service",
    intro:
      "Secondary historical account written for Preplira practice · Ottoman Balkans and Istanbul, c. 1450–1600",
    paragraphs: [
      "Boys recruited from Christian households in the Balkans were converted and trained. Some reached the highest offices despite lacking ties to old Turkish lineages. Recruiters selected boys in Christian villages, after which recruits learned Turkish and converted to Islam. Training separated the boys from the families through which provincial influence ordinarily passed. Their careers diverged. Many served in the infantry, while those selected for training inside the palace could reach administrative posts and command men with independent local standing.",
    ],
  },
  [
    [
      "What institution authorized recruiters to take youths from villages?",
      "The devshirme levy",
      ["The timar revenue grant", "The urban guild apprenticeship", "The Christian head tax"],
      "The levy brought boys into palace service. Holding a military revenue assignment did not itself require recruitment in Christian villages.",
      "Contextualization",
    ],
    [
      "Which source establishes that recruits reached the highest offices?",
      "Career records of Balkan-born palace officials",
      [
        "Lists of villages eligible for the levy",
        "Inventories of infantry weapons",
        "Palace menus and food purchases",
      ],
      "Career histories can track entry through promotion, which registers of eligible villages alone cannot show.",
      "Claims and evidence",
    ],
    [
      "Which conflict was most likely when recruits gained authority?",
      "Rivalry with established military households",
      [
        "Disputes over admittance to Christian monasteries",
        "Competition over which villagers could retain farms",
        "Competition for entry to craft guilds exclusively",
      ],
      "New officers could win command through imperial favor and therefore compete with households accustomed to inherited influence.",
      "Historical reasoning",
    ],
    [
      "Why did the sultan value recruits without inherited rank?",
      "Their promotions depended on palace favor",
      [
        "Their fathers already held provincial offices",
        "Their estates financed hereditary military titles",
        "Their hometowns elected their commanders",
      ],
      "Relatives could not guarantee positions, making access to resources and promotion more dependent on the sultan.",
      "Historical reasoning",
    ],
    [
      "What distinction does the account draw within the levy?",
      "Recruits entered different service careers",
      [
        "Military trainees all governed provinces",
        "Only officeholders converted to Islam",
        "Village leaders retained control of recruits",
      ],
      "Many recruits became infantry soldiers while a smaller group entered palace administration, despite a common recruitment mechanism.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-12",
    title: "Safavid Iran",
    intro:
      "Secondary historical account written for Preplira practice · Safavid Iran, c. 1501–1600",
    paragraphs: [
      "The court invited scholars from Arab lands to teach a doctrine unfamiliar to many subjects. Friday worship increasingly distinguished the shah's realm from its western rival. The rulers promoted a form of Islam under which jurists had to explain doctrine and ritual to communities familiar with other practices. Imported scholars helped provide teachers, judges and clerical texts. The changes affected public worship, giving neighboring rulers a reason to treat religious shifts within their own borders as questions of security.",
    ],
  },
  [
    [
      "Which doctrinal policy explains the demand for imported teachers?",
      "Establishing Twelver Shiism",
      [
        "Restoring a Sunni caliphate in Iran",
        "Restricting Shiism to household practice",
        "Giving local mosques full doctrinal autonomy",
      ],
      "The court sponsored Twelver teaching and worship, so religious scholars could help establish institutions unfamiliar to many subjects.",
      "Contextualization",
    ],
    [
      "Which source would document the court’s material support?",
      "Stipend lists for immigrant jurists",
      [
        "Schedules for caravan departures",
        "Maps of villages with mosques",
        "Military tax records from the western frontier",
      ],
      "Stipends document a flow of money from the state to teachers. A map of mosques does not show who paid them.",
      "Claims and evidence",
    ],
    [
      "Where would pressure to adopt new rituals encounter greatest resistance?",
      "Established Sunni congregations",
      [
        "Jurists receiving court patronage",
        "Officers promoted for supporting the shah",
        "Clerical families invited from abroad",
      ],
      "Congregations accustomed to Sunni practices faced new public expectations, while incoming jurists benefited from the change.",
      "Historical reasoning",
    ],
    [
      "Why might Ottoman rulers regard the policy as dangerous?",
      "Religious affiliation could signal political sympathy",
      [
        "Iranian rituals mechanically shifted the border",
        "Safavid patrols administered all Ottoman mosques",
        "Public conversion ended cross-border competition",
      ],
      "Ottoman leaders could see sympathy with Safavid beliefs as a sign that subjects might favor a competing government.",
      "Historical reasoning",
    ],
    [
      "How did schools help the shah’s policy endure?",
      "They trained local interpreters of court-backed doctrine",
      [
        "They prevented conversion beyond the royal household",
        "They exchanged state salaries for independent armies",
        "They abolished distinctions between Sunni and Shiite worship",
      ],
      "Training local teachers could extend court-sponsored doctrine beyond the reach of the original foreign jurists.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-13",
    title: "Akbar’s court",
    intro:
      "Secondary historical account written for Preplira practice · Fatehpur Sikri and northern India, c. 1560–1605",
    paragraphs: [
      "Rajput leaders retained local standing while receiving ranks in imperial service. A levy on non-Muslims was abolished and religious disputants received invitations to court. A local chief who entered Akbar’s service might keep connections to his ancestral lands even while receiving an obligation to provide men and horses. At court he encountered officers of several faiths. Akbar used discussion of religious doctrine and changes in taxation alongside these promotions to broaden the group that had an interest in Mughal rule.",
    ],
  },
  [
    [
      "Which measure increased the number of allies available to the emperor?",
      "Admitting Rajput chiefs to imperial ranks",
      [
        "Reserved appointments for Muslim-born soldiers",
        "Expelling Hindu chiefs from ancestral lands",
        "Eliminating military service by local elites",
      ],
      "Awarding rank converted local chiefs into service allies without first removing every source of their regional influence.",
      "Contextualization",
    ],
    [
      "What would demonstrate appointments across confessional lines?",
      "Rank rolls identifying officers’ backgrounds",
      [
        "A list of complaints about land prices",
        "A count of prayer halls at court",
        "Tax totals from the emperor’s estates",
      ],
      "A record of officers’ ranks and backgrounds establishes mixed appointments, whereas prayer halls do not identify officeholders.",
      "Historical reasoning",
    ],
    [
      "Who might object specifically to abolishing a special levy on non-Muslims?",
      "Clerics defending differentiated status",
      [
        "Rajput chiefs entering service",
        "Merchants relieved of the payment",
        "Officers advocating religious accommodation",
      ],
      "Clerics who defended a tax distinction could see its abolition as a loss of privileged standing.",
      "Historical reasoning",
    ],
    [
      "What made a chief useful even after accepting imperial rank?",
      "His regional ties helped mobilize soldiers",
      [
        "His inherited position made him eligible for rank without mobilizing men",
        "His office barred him from court",
        "His troops stopped owing military duties",
      ],
      "Regional ties provided access to people and resources demanded of imperial officers rather than exempting them from service.",
      "Historical reasoning",
    ],
    [
      "What explains the combination of debate and promotion?",
      "Accommodation worked alongside incentives for service",
      [
        "Discussion replaced political bargaining with local chiefs",
        "Religious conformity became essential to holding rank",
        "Promotion isolated chiefs from all regional support",
      ],
      "Discussion and tax changes accommodated belief while service ranks gave local leaders material reasons to support the dynasty.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-14",
    title: "Qing patronage in Inner Asia",
    intro:
      "Secondary historical account written for Preplira practice · Beijing and Inner Asia, c. 1690–1790",
    paragraphs: [
      "The emperor appeared in different ceremonial dress before different audiences. Tibetan Buddhist dignitaries received costly gifts even as civil officials performed Confucian rites. As Qing armies competed for control of the steppe, the dynasty strengthened its relations with Buddhist monasteries. Gifts, multilingual inscriptions and the visits of religious leaders mattered because some communities recognized these authorities across political boundaries. The court continued to stage Confucian ceremonies for officials in the capital even as it made patronage visible elsewhere.",
    ],
  },
  [
    [
      "What created the most immediate need for Buddhist diplomacy?",
      "Qing expansion among Mongol communities",
      [
        "Withdrawal from all steppe territories",
        "Suppression of imperial rituals in Beijing",
        "Elimination of monastery networks",
      ],
      "Incorporating Mongol lands meant governing constituencies influenced by Buddhist institutions as well as deploying imperial troops.",
      "Contextualization",
    ],
    [
      "What evidence best shows intentional outreach across languages?",
      "Dedications inscribed in Tibetan and Mongolian",
      [
        "Chinese payrolls for officials in Beijing",
        "Maps showing military roads into the steppe",
        "Inventories of horses received by Qing commanders",
      ],
      "Multilingual texts show visible outreach in different languages, while a route map establishes military reach.",
      "Claims and evidence",
    ],
    [
      "Why might clerical succession become contentious?",
      "Imperial supervision threatened monastic discretion",
      [
        "The court prohibited gifts to religious leaders",
        "Monks had no followers outside their monasteries",
        "Peking officials abandoned all court ceremonies",
      ],
      "Influence over the next clerical leader could change who controlled a monastery’s future, even while the court financed it.",
      "Historical reasoning",
    ],
    [
      "How did the dynasty address its varied constituencies?",
      "It used different legitimating rituals for different audiences",
      [
        "It made court ritual identical throughout all conquered lands",
        "It assigned every political question to Buddhist monasteries",
        "It limited religious patronage to the Han bureaucracy",
      ],
      "The emperor supported Buddhist institutions in Inner Asia and maintained distinctly Confucian rituals at the capital.",
      "Historical reasoning",
    ],
    [
      "Why were highly visible gifts politically useful?",
      "They signaled alliances with influential clerics",
      [
        "They converted every donor into a monk",
        "They freed the court from frontier bargaining",
        "They extended the civil examination to monasteries",
      ],
      "A public gift linked the court with leaders already respected by communities beyond a single administrative boundary.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-15",
    title: "Versailles under Louis XIV",
    intro:
      "Secondary historical account written for Preplira practice · Versailles, France, c. 1682–1715",
    paragraphs: [
      "Great nobles competed over who might hand the monarch his garments. Access to these intimate ceremonies could influence the distribution of pensions. Court ceremonies gave visible distinctions to nobles waiting for the king’s attention. Being near the king could help a family petition for an appointment, yet maintaining a household at Versailles was costly. The court attracted people whose landed wealth and family ties otherwise connected them primarily to provinces far from the royal residence.",
    ],
  },
  [
    [
      "What trend made access to the king unusually valuable?",
      "Centralization of Bourbon patronage",
      [
        "Election of ministers by provincial estates",
        "Abolition of royal appointments",
        "Replacement of the crown by noble assemblies",
      ],
      "The crown controlled coveted pensions, appointments and distinctions, giving elite households reasons to remain close to court.",
      "Contextualization",
    ],
    [
      "Which records would connect ceremonial access with material reward?",
      "Pension awards matched to attendance at court",
      [
        "Lists of farms owned by absentee aristocrats",
        "Accounts for decoration of palace galleries",
        "Rents collected on estates in the provinces",
      ],
      "Matching attendance to pensions directly tests the relationship, while accounts of palace decor show only spending on surroundings.",
      "Claims and evidence",
    ],
    [
      "Why would two wealthy families dispute who stood closest?",
      "Ceremonial precedence affected access to favors",
      [
        "Ceremonial rank permanently erased inherited status",
        "The crown paid everyone equally regardless of presence",
        "Position at court determined who could own provincial land",
      ],
      "Public position in a ceremony could provide privileged access to the individual controlling appointments and pensions.",
      "Historical reasoning",
    ],
    [
      "How did palace life channel elite competition?",
      "Noble ambitions became tied to royal discretion",
      [
        "Courtiers won autonomy by remaining outside the household",
        "Provincial assemblies fixed the distribution of royal honors",
        "The monarch’s household ceded appointments to noble families",
      ],
      "Competition for favors encouraged nobles to seek proximity to the king instead of building influence exclusively in their provinces.",
      "Historical reasoning",
    ],
    [
      "Which inference about noble power is best supported?",
      "Royal dependence could coexist with landed wealth",
      [
        "Admission required giving estates to the crown",
        "Nobles maintained influence only by avoiding court",
        "The monarchy ended all distinctions of rank",
      ],
      "An estate could provide the income needed to compete at court without making its owner independent of royal appointments.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-16",
    title: "Potosí after 1570",
    intro:
      "Secondary historical account written for Preplira practice · Potosí and the Andean highlands, c. 1570–1650",
    paragraphs: [
      "Villages had to supply workers for a mountain settlement far above the tree line. Refiners mixed crushed ore with mercury, and officials stamped bars before shipment. The law set rotating quotas for communities, yet skilled workers might negotiate wages or take a share of ore. The town needed a regular supply of labor because treating ore demanded repeated washing and grinding before silver was separated. The costs reached villages where families had to manage their crops while workers were absent.",
    ],
  },
  [
    [
      "What chiefly stimulated organization of these labor quotas?",
      "Demand for colonial silver production",
      [
        "Demand for food on isolated subsistence estates",
        "Efforts to end crown taxation of bullion",
        "Competition to supply local wool markets",
      ],
      "Silver refining required a dependable workforce. Its high output gave the authorities reasons to introduce quotas.",
      "Contextualization",
    ],
    [
      "Which record measures legally declared output?",
      "Weights entered in the mint’s assay register",
      [
        "Numbers of workers assigned per village",
        "Rations distributed to refiners",
        "Mercury shipments sent toward the mills",
      ],
      "Assay records measure metal presented legally, whereas records of mercury and labor measure inputs to production.",
      "Claims and evidence",
    ],
    [
      "What indirect burden did the quota impose on villages?",
      "Households lost field labor while crews were away",
      [
        "Merchant prices rose because minted coin vanished",
        "Local herders had to refine all the ore",
        "Communities stopped owing any obligations at home",
      ],
      "An absent worker could not help with village crops even where relatives remained liable for local subsistence and obligations.",
      "Historical reasoning",
    ],
    [
      "What distinguishes quota workers from skilled negotiators?",
      "Their communities owed compulsory service",
      [
        "They alone were paid for all mining",
        "They controlled how much ore reached the mint",
        "They entered only through private bargaining over wages",
      ],
      "Quotas attached to communities could compel service even when individual workers could not negotiate the terms.",
      "Historical reasoning",
    ],
    [
      "Why could several labor arrangements coexist?",
      "Operators needed both reliable numbers and scarce skills",
      [
        "There was no market for skilled labor",
        "All workers could avoid shifts on the same terms",
        "Officials set identical compensation for every task",
      ],
      "Operators met general labor needs with drafts while paying more for workers with skills they could not assume every community would supply.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-17",
    title: "Manila in the seventeenth century",
    intro:
      "Secondary historical account written for Preplira practice · Manila and Acapulco, c. 1600–1650",
    paragraphs: [
      "Ships from Acapulco unloaded coin that dealers exchanged for silk brought by junks. A delayed arrival could immobilize merchants for a whole season. Much of the cargo was bought with specie supplied from mines in the Americas. Merchants depended on ships arriving on time because agreements could be made before either the goods or the money were physically present. The same crossing that opened a large market for dealers made their transactions vulnerable to delays between sailings.",
    ],
  },
  [
    [
      "Which route brought the principal means of payment?",
      "The Pacific crossing from Acapulco",
      [
        "An overland route across Luzon",
        "The coastal route between Chinese ports",
        "The shuttle from Manila to island farms",
      ],
      "The galleons linked Mexican bullion to purchases in Asia, unlike local routes that brought Asian goods to Manila.",
      "Contextualization",
    ],
    [
      "What indicates the scale of return cargoes to America?",
      "Customs declarations valuing silk bound for Mexico",
      [
        "Local grain receipts from Luzon",
        "Crew rosters for junks entering Manila",
        "Counts of workshops in coastal China",
      ],
      "Customs assessments tally cargo bound across the ocean. A crew list measures the staff of a vessel.",
      "Historical reasoning",
    ],
    [
      "What happened when Chinese merchants returned with coin?",
      "American silver entered Chinese markets",
      [
        "Manila ceased buying imported silk",
        "Mexican merchants lost access to Asian goods",
        "Shipments of coin began moving exclusively toward America",
      ],
      "Payment in coin transmitted American bullion into Chinese commerce even though silk traveled in the opposite direction.",
      "Historical reasoning",
    ],
    [
      "Why might one late galleon tie up numerous deals?",
      "Merchants had few substitute sailings",
      [
        "Shops traded solely in local goods",
        "Officials had outlawed advance agreements",
        "Every seller could demand instant delivery in cash",
      ],
      "When a scheduled ship failed to arrive, credit and deliveries depending on its cargo remained unsettled across multiple transactions.",
      "Historical reasoning",
    ],
    [
      "What does advance contracting indicate about the port?",
      "Long-distance exchange supported interdependent credit",
      [
        "Every sale was completed before loading",
        "Merchants operated without information about other markets",
        "Most commerce bypassed merchants in Manila",
      ],
      "Promised future shipments became the basis for present commitments, so traders depended on each other before exchanging physical goods.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-18",
    title: "Brazilian sugar districts",
    intro:
      "Secondary historical account written for Preplira practice · Bahia and Pernambuco, c. 1580–1650",
    paragraphs: [
      "Coastal mills ran through the night during harvest. Owners borrowed against future shipments to purchase captives arriving from Angola. Grinding and boiling had to follow cutting quickly, so the owners assembled workforces large enough to operate several stages together. Merchants advanced goods and credit against returns from future sugar sales. A threat to either the supply of captive workers or access to buyers abroad could put a heavily indebted owner in difficulty.",
    ],
  },
  [
    [
      "Which labor arrangement chiefly sustained the mills?",
      "Enslavement of Africans on plantations",
      [
        "Independent wage work by cane growers",
        "Seasonal recruitment through rural guilds",
        "Sharecropping among owners of small mills",
      ],
      "Coerced African labor sustained coordinated harvest and processing on large estates alongside the owners’ borrowing.",
      "Contextualization",
    ],
    [
      "Which evidence best measures arrivals sold into forced labor?",
      "Sale registers at Brazilian landing ports",
      [
        "Expenses for repairing boiling houses",
        "Tonnage of sugar shipped from Bahia",
        "Lists of cane harvests by plantation",
      ],
      "Records of people sold directly measure transactions in enslaved labor, unlike figures recording sugar production or mill upkeep.",
      "Claims and evidence",
    ],
    [
      "Which external effect followed continuing purchases of labor?",
      "Expansion of captive trafficking from Angola",
      [
        "Decline of Brazilian demand for Atlantic credit",
        "A shift of Angolan exports entirely to sugar",
        "Ending competition for slaves among plantation owners",
      ],
      "Owners’ continuing purchases paid suppliers to increase forced migration from regions such as Angola.",
      "Historical reasoning",
    ],
    [
      "What made foreclosure particularly dangerous for enslaved households?",
      "Creditors could sell individuals separately",
      [
        "Creditors faced a ban on transferring laborers",
        "Owners lost the ability to move workers between fields",
        "Debt automatically released enslaved people from service",
      ],
      "A creditor treated people as assets that could be sold, so estate debts directly endangered proximity to relatives.",
      "Historical reasoning",
    ],
    [
      "Why did the time constraint on cane matter?",
      "It rewarded centralized control of harvest and processing",
      [
        "It allowed processing to wait until prices rose",
        "It made small farms independent of nearby mills",
        "It reduced the need for a coordinated workforce",
      ],
      "If cut cane deteriorated before grinding, an owner benefited from coordinating the pace of cutting, transport and boiling.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-19",
    title: "Banda in the 1620s",
    intro:
      "Secondary historical account written for Preplira practice · Banda Islands, c. 1621–1650",
    paragraphs: [
      "After a violent conquest, a chartered company divided orchards among European leaseholders. Growers had to deliver the entire nutmeg harvest to company agents. Company officials allocated orchards and regulated deliveries, which limited the opportunity to sell to visiting captains. Restricting access to the spice required both patrols at sea and supervision on land. The company expected to profit only if it could control enough of the product to prevent competitors from obtaining supplies on better terms.",
    ],
  },
  [
    [
      "What kind of institution asserted the power to allocate growing land?",
      "An armed chartered trading company",
      [
        "A council of independent island brokers",
        "An elected guild of nutmeg growers",
        "A private warehouse with no military powers",
      ],
      "The company’s charter and armed forces enabled it to seize land and dictate delivery terms beyond ordinary warehouse bargaining.",
      "Contextualization",
    ],
    [
      "Which evidence best measures compliance by leaseholders?",
      "Delivery ledgers for individual orchards",
      [
        "Maps of harbors suitable for galleys",
        "Counts of visiting traders before conquest",
        "Prices of imported cloth in distant ports",
      ],
      "Ledgers identify required deliveries by each leaseholder rather than merely showing that ships could reach the islands.",
      "Claims and evidence",
    ],
    [
      "Who bore the most immediate loss of access to cargoes?",
      "Independent spice traders in the islands",
      [
        "Leaseholders selling under company contract",
        "Ships licensed to patrol for the company",
        "Company agents assigned to buy the harvest",
      ],
      "Independent dealers lost buyers and suppliers when the company restricted land and deliveries to those under its control.",
      "Historical reasoning",
    ],
    [
      "Why patrol the coast after securing the orchards?",
      "Growers might sell to alternative buyers by sea",
      [
        "Growers needed patrols to produce higher yields",
        "Orchard leases gave every visitor free access",
        "Company warehouses could buy only imported spices",
      ],
      "Control of orchards could not prevent unauthorized cargoes from reaching competitors without supervision along the coast.",
      "Historical reasoning",
    ],
    [
      "What source of profit does the account emphasize?",
      "Controlling supply and the terms of purchase",
      [
        "Increasing competing buyers’ access to nutmeg",
        "Relying chiefly on taxes paid by visiting captains",
        "Giving cultivators power to set open-market prices",
      ],
      "Excluding alternative purchasers gave the company power over prices as well as over how much spice entered competing channels.",
      "Claims and evidence",
    ],
  ],
);

addSet(
  {
    id: "wh-20",
    title: "New France and the Great Lakes",
    intro:
      "Secondary historical account written for Preplira practice · Great Lakes and St. Lawrence valley, c. 1650–1750",
    paragraphs: [
      "Canoes carried pelts to river posts where iron goods awaited experienced hunters. Traders relied on kinship ties to negotiate passage through Indigenous territories. Visitors from the river posts could not readily enter unfamiliar territory without partners. Indigenous suppliers decided where to hunt and sometimes used trade goods in negotiations with rivals. Imported tools were important, but the merchants’ own bargaining position depended on maintaining access to the communities that could supply and transport pelts.",
    ],
  },
  [
    [
      "Why were kinship relationships commercially valuable?",
      "They helped sustain trading alliances",
      [
        "They gave traders title to all hunting grounds",
        "They ended Indigenous control over travel",
        "They eliminated bargaining over pelts",
      ],
      "The Europeans depended on relationships with people who knew the waterways, controlled access and could supply furs.",
      "Contextualization",
    ],
    [
      "Which record most directly indicates furs reaching the downstream market?",
      "Inventories of hides received at Montreal",
      [
        "Counts of canoes available at posts",
        "Correspondence arranging a marriage alliance",
        "Prices of iron tools in lakeside settlements",
      ],
      "Hide receipts directly measure delivery to Montreal. Tools and canoes indicate that trade could have occurred.",
      "Claims and evidence",
    ],
    [
      "What could rising prices for pelts do to relations among suppliers?",
      "Intensify disputes over hunting territory",
      [
        "End all competition for imported equipment",
        "Make fur routes unimportant to local leaders",
        "Reduce the value of controlling access to game",
      ],
      "When pelts grew more valuable, access to the territory where they were trapped became a greater prize.",
      "Historical reasoning",
    ],
    [
      "What additional evidence would support a claim of overtrapping?",
      "Hunters reporting longer trips for comparable catches",
      [
        "Merchants receiving new stocks of iron goods",
        "Port officials recording more arrivals from France",
        "Councils discussing permission to cross another territory",
      ],
      "Longer trips for similar yields suggest depletion near old sites, unlike rising shipments which can also reflect more intensive hunting.",
      "Historical reasoning",
    ],
    [
      "What limits a claim that Europeans dictated every transaction?",
      "They needed Indigenous access and expertise",
      [
        "They had no interest in imported pelts",
        "They prohibited all bargaining with local suppliers",
        "Their river posts provided all the labor for hunting",
      ],
      "The merchants could supply goods but depended on local expertise and access they could not create at their posts alone.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-21",
    title: "Central Mexico after contact",
    intro:
      "Secondary historical account written for Preplira practice · Central Mexico, c. 1519–1550",
    paragraphs: [
      "Descriptions of abandoned fields appear beside reports of fevers with skin eruptions. Some communities suffered severe losses before European armies reached them. Some towns lost people who might otherwise have planted maize or cared for sick relatives. The population shocks also affected neighbors aligned differently in the fighting. In the years that followed, officials trying to collect tribute encountered a changing number of surviving households, a problem distinct from the military defeat of particular rulers.",
    ],
  },
  [
    [
      "What accounts for deaths in towns beyond the fighting?",
      "Transmission of an introduced infection",
      [
        "Indirect losses from the siege economy",
        "Food loss from raiding across the countryside",
        "Malnutrition following disruption to the harvest",
      ],
      "Illness spread where armies were absent, which makes fighting alone an inadequate explanation.",
      "Contextualization",
    ],
    [
      "Which finding best distinguishes contagion from combat deaths?",
      "Mortality spikes following travel routes away from battle sites",
      [
        "Weapons recovered at captured fortifications",
        "Prisoner counts compiled by Spanish commanders",
        "Records of grain seized during sieges",
      ],
      "Burials beyond battles track mortality independently of conquest and show whether disease traveled beyond besieged towns.",
      "Claims and evidence",
    ],
    [
      "How did such deaths affect Spanish revenue demands?",
      "Fewer households remained to pay tribute",
      [
        "Victories guaranteed an expanding tributary population",
        "Officials could rely on unchanged household counts",
        "Fewer crops increased the number of taxpayers",
      ],
      "Losses reduced productive and taxable households even where authorities retained their claims.",
      "Historical reasoning",
    ],
    [
      "Why does the account mention the loss of caregivers?",
      "Household disruption could compound mortality",
      [
        "Only military personnel succumbed to infection",
        "Caregiving prevented all early transmission",
        "Poor relief replaced tribute in every town",
      ],
      "Deaths removed people able to nurse relatives and gather food, worsening the consequences of infection.",
      "Historical reasoning",
    ],
    [
      "What would weaken the claim that the epidemic followed army movements alone?",
      "Outbreaks preceding troops in multiple towns",
      [
        "Lists of troops who had previously recovered",
        "A higher number of siege weapons at some forts",
        "Records of soldiers traveling in larger units",
      ],
      "Earlier outbreaks establish that troops were not required to carry infection directly to every town.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-22",
    title: "Southern China under the Qing",
    intro:
      "Secondary historical account written for Preplira practice · Southern China under the Qing, c. 1680–1800",
    paragraphs: [
      "New settlements spread onto slopes too dry for flooded paddies. Local gazetteers increasingly mentioned sweet potatoes and maize among the foods of poorer households. Wet rice still occupied much of the most productive valley land. On slopes, crops suited to different moisture conditions let settlers feed themselves where leveling and irrigation were expensive. Magistrates saw new cultivation as a sign of settlement, though fields spreading higher on mountains also changed forest cover and placed newcomers near established communities.",
    ],
  },
  [
    [
      "What enabled cultivation to move above the paddies?",
      "American crops tolerant of upland conditions",
      [
        "Year-round flooding of mountain fields",
        "A withdrawal of farming from hillsides",
        "Exclusive reliance on existing rice strains",
      ],
      "Maize and sweet potatoes tolerated conditions unsuitable for flooded rice where extending irrigation would have been expensive.",
      "Contextualization",
    ],
    [
      "Which dataset would test whether newly adopted crops were chiefly grown on slopes?",
      "Crop entries matched to village elevations",
      [
        "Regional population totals without crop information",
        "Market prices from valley towns alone",
        "Registers of irrigated acreage without elevation data",
      ],
      "Elevation linked to seed use distinguishes upland adoption from a valley-wide trend.",
      "Claims and evidence",
    ],
    [
      "Which environmental pressure followed the shift?",
      "Clearing of hillside woodland",
      [
        "Reforestation of new upland fields",
        "Saltwater intrusion into every paddy",
        "Abandonment of productive valleys",
      ],
      "Forest became farmland as new crops enabled settlement higher on slopes and created demand for additional forest clearance.",
      "Historical reasoning",
    ],
    [
      "Why were the new foods particularly important for poorer settlers?",
      "They made less valuable land productive",
      [
        "They required costly land in the main valleys",
        "They depended on ownership of long-distance fleets",
        "They compelled settlement on existing irrigated estates",
      ],
      "Farmers could cultivate land that did not justify costly leveling or irrigation.",
      "Historical reasoning",
    ],
    [
      "How does the account qualify the magistrates’ view of progress?",
      "More settlement came with environmental costs",
      [
        "New farms were established only on existing paddies",
        "Migration prevented changes in forest cover",
        "Growing food made the hills unsuitable for newcomers",
      ],
      "Cultivating more acres increased food output while reducing forest cover that had previously limited runoff and protected sloping soils.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-23",
    title: "Pampas communities",
    intro:
      "Secondary historical account written for Preplira practice · Río de la Plata and Pampas, c. 1600–1780",
    paragraphs: [
      "Travelers described riders pursuing animals over distances formerly difficult to cover on foot. Herds descended from animals that had escaped colonial settlements. Domesticated animals spread beyond corrals and ranches, and communities outside colonial towns acquired many of them. For skilled riders, travel that once took several days could become part of a regular hunting circuit. Riding also altered how goods and messages moved across the grasslands, even where colonial officials could exercise little control.",
    ],
  },
  [
    [
      "How did an animal introduced by colonists spread beyond their direct rule?",
      "Horses reproduced outside ranch boundaries",
      [
        "Officials retained possession of all foals",
        "Indigenous communities imported mounts directly from Spain",
        "Ranches maintained fencing across the whole Pampas",
      ],
      "Animals that escaped settlements could reproduce beyond the control of their original owners.",
      "Contextualization",
    ],
    [
      "What find best establishes use of horses at local camps?",
      "Dated remains with evidence of harnessing",
      [
        "A census of colonial cattle owners",
        "Coastal manifests listing European arrivals",
        "A map locating Spanish churches",
      ],
      "Harness evidence connects the animal to local use while colonial cattle lists do not establish riding.",
      "Historical reasoning",
    ],
    [
      "What did mounted travel most immediately change for hunters?",
      "The range within which they could operate",
      [
        "The number of colonial forts they commanded",
        "The ownership of all livestock on ranches",
        "The disappearance of seasonal travel",
      ],
      "Travel on horseback extended the distance people could cover during a hunting trip.",
      "Historical reasoning",
    ],
    [
      "How did the experience of riders complicate Spanish dominance?",
      "They used introduced animals beyond official supervision",
      [
        "They became dependent on daily resupply from colonial towns",
        "They gave colonial officials direct authority over travel",
        "They still relied chiefly on ranchers to organize their hunting circuits",
      ],
      "Riders appropriated an imported resource without accepting the political control of its introducers.",
      "Historical reasoning",
    ],
    [
      "Which feature shows that adoption changed exchange as well as subsistence?",
      "Messages and goods moved farther across grasslands",
      [
        "Imports arriving in port did not include food",
        "Cattle and horses were distinct species",
        "Ranch corrals remained within settled districts",
      ],
      "Faster communication and movement of goods indicate effects beyond acquiring food and show that riders also connected places that were formerly harder to reach.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-24",
    title: "Caribbean religious life",
    intro:
      "Secondary historical account written for Preplira practice · Colonial Caribbean, c. 1750–1820",
    paragraphs: [
      "On feast days enslaved worshippers gathered under the patronage of Catholic saints. Drumming and the names invoked in private linked participants to several African traditions. Colonial officials saw public feast days and processions more easily than ceremonies organized within households or mutual aid groups. Participation could mean different things to worshippers and to the authorities who expected Christian observance. The music and ritual names remembered by migrant families also differed across islands and among groups arriving from different African ports.",
    ],
  },
  [
    [
      "Which process best explains the coexistence of saints and African invocations?",
      "Selective recombination under slavery",
      [
        "Mandatory uniform worship among enslaved groups",
        "Total abandonment of African ritual forms",
        "Replacement of public saints by officially approved African deities",
      ],
      "People used Catholic imagery alongside African practices, so shared public symbols did not require religious uniformity.",
      "Contextualization",
    ],
    [
      "Which evidence best traces continuity across forced migration?",
      "Ritual names compared with particular African traditions",
      [
        "Counts of bells in colonial churches",
        "Shipping schedules without origins of captives",
        "Civil penalties for unrelated market violations",
      ],
      "Specific ritual vocabulary can connect island ceremonies to particular African traditions when names and forms of invocation occur on both sides of the Atlantic.",
      "Claims and evidence",
    ],
    [
      "What does variation among islands suggest?",
      "Communities adapted different inheritances locally",
      [
        "Every ritual followed a common metropolitan text",
        "The same ceremonies arrived unchanged on each island",
        "Festival styles were fixed solely by slave owners",
      ],
      "Distinct inheritances and local social conditions led to different forms of adaptation.",
      "Historical reasoning",
    ],
    [
      "Why might official reports underestimate continuing practices?",
      "Authorities observed public celebrations more readily",
      [
        "Every household submitted complete descriptions of ceremonies",
        "Officials recorded private rites more fully than church festivals",
        "Worshippers had to demonstrate African observance at church",
      ],
      "Officials saw public forms most clearly and could miss rites conducted in smaller settings.",
      "Historical reasoning",
    ],
    [
      "What cannot be inferred from shared use of a saint’s image?",
      "That observers and worshippers assigned identical meanings",
      [
        "That the image appeared in public ritual",
        "That Christian imagery was present on the islands",
        "That authorities could see some forms of observance",
      ],
      "A visible object can carry different meanings for its users and observers.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-25",
    title: "Atlantic island woodlands",
    intro:
      "Secondary historical account written for Preplira practice · Madeira and Atlantic sugar islands, c. 1450–1600",
    paragraphs: [
      "Maps show wooded valleys becoming cane fields. Estate accounts record timber purchases for boiling houses even as trees disappear near the mills. Producing sugar required fuel as well as land and water. A mill could continue to boil cane after the woods closest to it had been cut, but only by drawing fuel from farther away. Woodland changes therefore appeared both in cultivated valleys and in areas that never grew enough cane to supply a mill.",
    ],
  },
  [
    [
      "What connects mills to deforestation outside planted valleys?",
      "Their demand for boiling fuel",
      [
        "The movement of all planting uphill",
        "The replacement of sugar with woodland crops",
        "The abandonment of processing near cane fields",
      ],
      "Fires consumed wood even when the land where it grew was unsuitable for cane.",
      "Contextualization",
    ],
    [
      "Which evidence would link tree cutting specifically to industrial heat?",
      "Charcoal deposits dated alongside expansion of boiling houses",
      [
        "Records of taxes on shipments of finished sugar",
        "Charts of irrigation canals without woodland information",
        "Schedules for planting cane on terraces",
      ],
      "Charcoal in a dated sequence provides physical evidence of wood being consumed while mills expanded.",
      "Claims and evidence",
    ],
    [
      "What cultivation effect was likely on exposed slopes?",
      "Faster erosion during heavy rains",
      [
        "Increased protection from surface runoff",
        "Rapid recovery of mature tree cover",
        "Elimination of the need for irrigation",
      ],
      "Removing forest cover lets water carry soil downslope more readily because roots and fallen leaves no longer hold it in place.",
      "Historical reasoning",
    ],
    [
      "Why might estate accounts show increasing timber purchases?",
      "Nearby fuel supplies had been depleted",
      [
        "Sugar refining had stopped consuming fuel",
        "Planting was confined to already cleared sites",
        "Fuel now grew closer to every mill",
      ],
      "A mill could remain productive by purchasing fuel from farther away once nearby trees were exhausted.",
      "Historical reasoning",
    ],
    [
      "What does the passage add to an account based on acreage alone?",
      "Processing expanded the geographic footprint",
      [
        "Clearing was chiefly needed to lay out new irrigation channels",
        "Fuel demand shifted as growers replaced older varieties of cane",
        "Tree loss largely reflected the settlement of farm households before mills opened",
      ],
      "Sugar processing used resources beyond the fields where growers planted the crop.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-26",
    title: "France in 1789",
    intro:
      "Declaration of the Rights of Man and of the Citizen, Article 1, France, 26 August 1789 · https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789 · Context written for Preplira practice",
    paragraphs: [
      "The National Constituent Assembly declared, “Les hommes naissent et demeurent libres et égaux en droits.” People are born and remain free and equal in rights (translation for Preplira practice). Debate about representation continued after an assembly claimed to speak for the nation. Its principles condemned unequal legal status, but later arrangements distinguished between inhabitants and those eligible to vote. The same revolutionary process could challenge inherited privilege and still leave people without sufficient property or tax payments outside important decisions.",
    ],
  },
  [
    [
      "Which principle supported the claim to speak for a nation?",
      "Popular sovereignty",
      [
        "Royal sovereignty by divine right",
        "Exclusive authority of provincial nobility",
        "Voting rights inherited through each estate",
      ],
      "Deputies claimed authority from the nation rather than the inherited rank of separate estates.",
      "Contextualization",
    ],
    [
      "Which change addressed the immediate voting dispute in 1789?",
      "Counting deputies individually",
      [
        "Adding a fourth privileged order",
        "Requiring every order to veto decisions",
        "Reserving all votes to titled members",
      ],
      "Individual votes prevented each privileged order from acting as a unified veto.",
      "Historical reasoning",
    ],
    [
      "What tension persisted after abolishing legal distinctions of estate?",
      "The politically excluded still had economic grievances",
      [
        "Nobles could hold office only by hereditary title",
        "The assembly rejected all written declarations",
        "Urban workers uniformly supported voting restrictions",
      ],
      "Formal equality did not settle economic inequality or address every urban worker’s interests.",
      "Historical reasoning",
    ],
    [
      "Which evidence most clearly qualifies a claim of universal political equality?",
      "Tax thresholds for active citizenship",
      [
        "The convening of a national assembly",
        "The abolition of noble privileges",
        "The publication of rights in a declaration",
      ],
      "Active citizenship requirements excluded people who lacked sufficient taxable resources even after inherited privileges had been attacked.",
      "Claims and evidence",
    ],
    [
      "What distinction is necessary to interpret the rights language?",
      "Legal equality differs from voting eligibility",
      [
        "Voting in assemblies requires legal inequality",
        "Declaring rights automatically extends electoral participation",
        "Tax obligations disappeared when estates ceased voting separately",
      ],
      "The abolition of estates and criteria for participating in elections were separate decisions.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-27",
    title: "Saint-Domingue in the 1790s",
    intro:
      "Secondary historical account written for Preplira practice · Saint-Domingue, c. 1789–1802",
    paragraphs: [
      "Free men of color invoked rights proclaimed in Paris. Enslaved insurgents went further, challenging the very labor system that had enriched some of those petitioners. Plantation owners did not all have the same legal status, and free property owners could dispute political exclusion while still holding enslaved people. Uprisings reorganized those alliances. When slavery was abolished, leaders also had to decide how estates would be worked in a colony where sugar exports had supported both public and private finances.",
    ],
  },
  [
    [
      "Why did the insurgents go beyond the original petitioners?",
      "They challenged ownership of workers",
      [
        "They demanded voting rights only for proprietors",
        "They sought to restore racial restrictions on free landowners",
        "They wanted estate owners alone to choose officials",
      ],
      "Insurgents challenged the coerced ownership of people as well as distinctions among free citizens.",
      "Contextualization",
    ],
    [
      "Which decision met the insurgents’ central legal demand?",
      "Permanent emancipation",
      [
        "Admission of wealthy free men to office",
        "Local control over taxes on sugar",
        "New trade privileges for plantation owners",
      ],
      "Emancipation changed legal status even where labor conditions remained contentious because it ended ownership of people rather than merely allowing some people to vote.",
      "Historical reasoning",
    ],
    [
      "What explains an early split among opponents of white privilege?",
      "Some free petitioners owned enslaved laborers",
      [
        "All insurgents demanded restoration of old property rules",
        "Every free petitioner lacked land or property",
        "Neither movement depended on differences of legal status",
      ],
      "Some free people had an ownership stake in the labor system their prospective allies opposed.",
      "Historical reasoning",
    ],
    [
      "Which evidence limits a claim that abolition ended compulsion?",
      "Rules requiring continued estate labor",
      [
        "Legislation opening offices to free men",
        "Payments of customs duties on exported sugar",
        "Military victories over planter forces",
      ],
      "Compulsory cultivation constrained the choices of people who were now formally free.",
      "Claims and evidence",
    ],
    [
      "What economic concern shaped postemancipation labor policies?",
      "Maintaining the colony’s export revenue",
      [
        "Reducing estate production to avoid debt altogether",
        "Ending the sale of sugar to all foreign markets",
        "Replacing agriculture with local mining",
      ],
      "Estate production generated export income that leaders sought to preserve partly to pay for government and defense.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-28",
    title: "Spanish America after 1808",
    intro:
      "Secondary historical account written for Preplira practice · Spanish America, c. 1808–1825",
    paragraphs: [
      "With the legitimate monarch displaced, councils in American cities claimed powers formerly exercised by royal appointees. Locally born landowners frequently dominated the councils. People born in the Americas and people born in Spain did not acquire office on equal terms. When the monarch could no longer govern, councils claimed authority in his name or in the name of their communities. Some leading organizers had landed interests that made them cautious about demands raised by groups beyond the cities.",
    ],
  },
  [
    [
      "Why did events in Spain open a political opportunity overseas?",
      "The monarch’s deposition created a dispute over legitimate rule",
      [
        "A stronger monarchy made overseas appointments more secure",
        "Metropolitan authorities voluntarily ended unequal access to office",
        "The crown enacted immediate independence throughout its colonies",
      ],
      "The displaced monarch created an opening to claim powers formerly exercised by his appointees.",
      "Contextualization",
    ],
    [
      "Which institutional change benefited the councils?",
      "Transferring executive power from royal officials to local juntas",
      [
        "Restoring the precedence of peninsular officials",
        "Prohibiting city leaders from discussing sovereignty",
        "Keeping appointment powers exclusively in the king’s household",
      ],
      "Local councils could make decisions that previously belonged to metropolitan officers and control appointments that had once been filled from Spain.",
      "Historical reasoning",
    ],
    [
      "Why might landowners resist expanding rural participation?",
      "Mobilized cultivators could challenge land ownership",
      [
        "Rural movements automatically guaranteed estate privileges",
        "Overseas office could be held only by rural laborers",
        "Urban councils depended chiefly on the immediate abolition of estates",
      ],
      "Political rebellion could spread into demands about the control of land that threatened the resource base of landed leaders.",
      "Historical reasoning",
    ],
    [
      "Which outcome shows a limit to the transformation?",
      "Large estates survived political independence",
      [
        "Locally born leaders gained access to national offices",
        "Councils gained power formerly held by royal officials",
        "Officials debated whether to recognize displaced monarchs",
      ],
      "The ownership of much agricultural land persisted even as political authority shifted.",
      "Historical reasoning",
    ],
    [
      "Why did some councils initially invoke the monarch?",
      "It justified provisional authority amid a legitimacy crisis",
      [
        "It obliged them to relinquish rule immediately to France",
        "It proved all councils had agreed on outright independence",
        "It made local officials abandon claims to government",
      ],
      "Claiming provisional authority in the monarch’s name could present local rule as legitimate during his absence.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-29",
    title: "Frankfurt in 1848",
    intro:
      "Secondary historical account written for Preplira practice · Frankfurt and the German states, 1848–1849",
    paragraphs: [
      "Delegates from dozens of states debated whether the territory of a proposed nation should include the German-speaking lands of the Habsburg monarchy. Delegates attempted to define a constitution and a territory at the same time. Including Austria’s German speakers raised the question of what to do with other Habsburg lands, while excluding Austria made Prussia central to the proposal. The delegates could debate and vote, but the rulers still commanded the forces needed to execute their decisions.",
    ],
  },
  [
    [
      "Which idea joined the constitutional and territorial projects?",
      "Liberal German nationalism",
      [
        "Restoration of exclusive dynastic authority",
        "Abolition of representative institutions",
        "Unconditional Habsburg control of Prussia",
      ],
      "Nationalism linked a representative constitution to political unity across state borders instead of treating the unification project as a purely dynastic affair.",
      "Contextualization",
    ],
    [
      "Which institution could embody the delegates’ political aim?",
      "A representative legislature shared by German states",
      [
        "Separate legislatures barred from making common rules",
        "A council representing only hereditary rulers",
        "A parliament confined to Austria’s non-German lands",
      ],
      "A shared legislature would institutionalize political union where separate dynasties had governed.",
      "Historical reasoning",
    ],
    [
      "What made the Austrian question difficult?",
      "A dynasty ruled territories beyond the proposed nation",
      [
        "Austria’s subjects spoke only German",
        "Prussia preferred to merge into the entire Habsburg realm",
        "Delegates had already renounced defining national territory",
      ],
      "Habsburg authority extended beyond German-speaking populations the assembly wished to include and including all its territories would add populations with other languages.",
      "Historical reasoning",
    ],
    [
      "What event showed the assembly’s lack of enforcement power?",
      "The Prussian king declined its crown",
      [
        "Delegates issued a draft constitution",
        "The assembly debated German-speaking territories",
        "Nationalists requested guarantees of civil rights",
      ],
      "The assembly could offer authority but could not force the candidate to assume it.",
      "Historical reasoning",
    ],
    [
      "What explains why shared language did not settle membership?",
      "Linguistic boundaries cut across existing monarchies",
      [
        "All German-speaking areas had one ruler",
        "Delegates defined the nation exclusively by tax law",
        "The assembly had already dissolved every dynasty",
      ],
      "Some rulers controlled multilingual territories, so drawing borders by language could divide existing states.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-30",
    title: "British Chartism",
    intro:
      "Secondary historical account written for Preplira practice · Industrial Britain, c. 1838–1848",
    paragraphs: [
      "Workers collected signatures in factory districts and sent enormous petitions to Westminster. They argued that men paid wages should have an effective voice in making laws. A petition could collect supporters from places where few wage earners had votes. Its organizers presented mass signatures as evidence that the legislature excluded a substantial public. Supporters disagreed about what to do when a petition failed, and their proposals included changes to who could afford to stand for and serve in Parliament.",
    ],
  },
  [
    [
      "Which grievance did mass signature drives make visible?",
      "Political exclusion of wage earners",
      [
        "Absence of any representative legislature",
        "Privileged access to Parliament for mill hands",
        "The refusal of landowners to vote",
      ],
      "Mass petitions made a collective demand for participation visible where many supporters could not vote.",
      "Contextualization",
    ],
    [
      "Which proposal addressed the expense of serving?",
      "Paying members of Parliament",
      [
        "Publish the names of petition signers",
        "Require property from every representative",
        "Increase the cost of running for office",
      ],
      "Salaries would allow representatives without private incomes to serve and therefore addressed a barrier that widening the franchise alone could leave in place.",
      "Historical reasoning",
    ],
    [
      "What dispute grew after petitions met resistance?",
      "Whether to rely on peaceful pressure or force",
      [
        "Whether mill workers should be urged to abstain from all campaigns",
        "Whether landowners should be the only signatories",
        "Whether all bills should be introduced by factory owners",
      ],
      "Rejection intensified disputes about whether petitions were sufficient or needed coercive pressure.",
      "Historical reasoning",
    ],
    [
      "Which episode tests the effectiveness of petitioning?",
      "Parliament’s rejection of the 1842 petition",
      [
        "Organizers obtaining signatures in several districts",
        "Workers passing petition sheets around factories",
        "Speeches publicizing plans for reform",
      ],
      "Parliament chose not to enact reform despite the visible number of supporters.",
      "Historical reasoning",
    ],
    [
      "What did large signature totals establish directly?",
      "Broad participation in organized pressure",
      [
        "A binding parliamentary vote",
        "Universal support for physical confrontation",
        "Legal eligibility of every individual signer",
      ],
      "Signatures demonstrate mobilization but do not establish electoral eligibility or agreement over tactics.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-31",
    title: "Lancashire cotton mills",
    intro: "Secondary historical account written for Preplira practice · Lancashire, c. 1790–1850",
    paragraphs: [
      "A single engine drove shafts on several floors. Overseers fined workers who arrived after the gates closed, even when they had completed their previous day's quota. Machinery gathered under one roof let owners supervise work that had once been distributed among households. A steady power supply mattered because a delay at one stage could leave other hands idle. Some mills used water, but steam offered owners a way to operate in places where a dependable stream was unavailable.",
    ],
  },
  [
    [
      "Why did some owners install steam engines?",
      "Power could be concentrated away from dependable streams",
      [
        "Steam made machines work only during rain",
        "Steam required every spinner to work at home",
        "Boilers removed the need to organize work by stages",
      ],
      "Steam power reduced dependence on water sites even though earlier factories could use water.",
      "Contextualization",
    ],
    [
      "Which data best test an improvement in productivity?",
      "Output per spindle before and after conversion",
      [
        "Number of gates inspected by overseers",
        "Number of boilers without any output data",
        "Distance between workers’ homes and the factory",
      ],
      "Output adjusted for spindle count helps distinguish better performance from simply adding machines.",
      "Claims and evidence",
    ],
    [
      "Which power shifted from households to mill owners?",
      "Control over the timing of a workday",
      [
        "Ownership of workers’ household furniture",
        "The right of all spinners to sell finished cloth",
        "Responsibility for producing food at home",
      ],
      "Owners determined hours so that related steps of production stayed coordinated instead of letting each household decide when to work.",
      "Historical reasoning",
    ],
    [
      "Why punish lateness even when yesterday’s quota was met?",
      "Simultaneous work mattered to linked operations",
      [
        "The mill assigned every operation to an autonomous household",
        "The overseers received no benefit from coordinating shifts",
        "Workers could always complete missed stages without delaying others",
      ],
      "A single worker’s delay could interrupt others even when the worker had met an earlier production target.",
      "Historical reasoning",
    ],
    [
      "What would qualify a claim that industrialization began with steam?",
      "Water already powered some centralized mills",
      [
        "Large engines were installed inside every small cottage",
        "Weather never affected any source of power",
        "Factory owners ignored efficiency before buying boilers",
      ],
      "Machinery could be concentrated and discipline imposed with water power before mills adopted steam.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-32",
    title: "Meiji silk reeling",
    intro:
      "Secondary historical account written for Preplira practice · Tomioka and Japan’s silk districts, c. 1872–1900",
    paragraphs: [
      "A model establishment at Tomioka employed foreign instructors. Young women returned home with skills that other establishments sought to imitate. The model mill was a place to acquire skills as well as to produce export goods. The government paid to bring in machinery and technical instructors. Private firms did not necessarily copy its labor practices in full, yet their ability to hire women familiar with mechanical reeling reduced the cost of starting a new plant.",
    ],
  },
  [
    [
      "What policy is exemplified by paying instructors?",
      "Government-led transfer of industrial expertise",
      [
        "Leaving machinery purchases wholly to private firms",
        "Barring producers from acquiring foreign techniques",
        "Supporting only household methods of manufacture",
      ],
      "The government brought skills and equipment from abroad so workers could learn them locally.",
      "Contextualization",
    ],
    [
      "Which evidence traces instruction into private mills?",
      "Employment histories of women trained at Tomioka",
      [
        "A list of imported machines at one plant",
        "Prices of silk in a distant export market",
        "Government spending totals for unrelated factories",
      ],
      "Later employment connects training to adoption at other establishments by identifying mills that could put those acquired techniques to work.",
      "Claims and evidence",
    ],
    [
      "What shift did recruitment make possible for farm households?",
      "Daughters could earn wages outside farming",
      [
        "Household income came exclusively from inherited estates",
        "Employment in reeling became restricted to male farmers",
        "Silk skills lost all value outside the demonstration plant",
      ],
      "Industrial work gave members of agricultural families another way to earn income.",
      "Historical reasoning",
    ],
    [
      "What distinguishes diffusion from simple growth at Tomioka?",
      "Other mills hired trained workers",
      [
        "Tomioka purchased more cocoons",
        "The government paid more instructors at one mill",
        "Export demand rose while no other firms adopted machinery",
      ],
      "Hiring skilled workers exposed independent firms to methods taught at the demonstration mill.",
      "Historical reasoning",
    ],
    [
      "What limits a claim that private plants copied the model exactly?",
      "They could adopt techniques selectively",
      [
        "They employed women familiar with mechanical reeling",
        "They operated within the same silk industry",
        "They sought revenue from selling manufactured goods",
      ],
      "Firms could use the same process without copying the original organization of labor.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-33",
    title: "Russian rail workshops in the 1890s",
    intro:
      "Secondary historical account written for Preplira practice · Russian Empire, c. 1890–1905",
    paragraphs: [
      "Government orders for locomotives rose alongside borrowing in Paris. New industrial districts emerged where officials directed construction of trunk lines. Officials promoted routes that could carry grain or troops across large distances. Buying equipment abroad did not remove demand for repair shops at home. The railway system created centers for metal trades along its lines, while borrowing exposed the treasury to creditors whose decisions could affect the pace of construction.",
    ],
  },
  [
    [
      "What supplied funds ahead of future railway revenues?",
      "State-backed loans raised in France",
      [
        "Wages saved by railway metalworkers",
        "Revenue from completed rural lines alone",
        "Proceeds from selling all government rail assets",
      ],
      "Foreign creditors advanced funds that the government could spend before receiving railway revenues.",
      "Contextualization",
    ],
    [
      "What evidence best links foreign borrowing to actual workshop demand?",
      "Bond spending traced to equipment and maintenance orders",
      [
        "Locomotive counts without records of purchases",
        "Paris interest rates without information on Russian loans",
        "A map of existing workshops without dates or funding",
      ],
      "Tracing loan proceeds connects borrowing to actual purchases rather than merely to potential funding.",
      "Claims and evidence",
    ],
    [
      "Why did railway towns attract metalworkers?",
      "Equipment needed recurring repair",
      [
        "Foreign orders permanently barred local maintenance",
        "Workshops migrated away from all transport junctions",
        "Grain growers had to produce their own rails",
      ],
      "Rail traffic created demand for crews maintaining equipment at junctions where breakdowns on heavily used lines made access to skilled workers valuable.",
      "Historical reasoning",
    ],
    [
      "What dependency accompanied accelerated construction?",
      "The project’s pace could reflect foreign lending conditions",
      [
        "All financing had to come from traffic before a line opened",
        "The treasury ceased to guarantee industrial orders",
        "French investors chose the occupations of individual villagers",
      ],
      "Dependence on lenders meant their decisions could speed up or limit expansion.",
      "Historical reasoning",
    ],
    [
      "Why was the government interested in routes even with weak early returns?",
      "They had military and integration benefits",
      [
        "A route could never carry goods until it made a profit",
        "Rail lines had no purpose outside passenger fares",
        "Officials sought exclusively to eliminate grain transport",
      ],
      "Even lightly used lines could move troops or help integrate distant regional economies.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-34",
    title: "Bengal weavers under company rule",
    intro: "Secondary historical account written for Preplira practice · Bengal, c. 1765–1810",
    paragraphs: [
      "Agents advanced money for cloth but restricted recipients from selling to rival buyers. Looms remained in village homes despite tighter supervision. Company agents could supervise production without placing looms under the same roof. The advance tied a weaver to an outlet for cloth before that cloth had been completed. Whether artisans had other buyers mattered because obtaining a better offer would have little effect on their income if an agent could prevent them from accepting it.",
    ],
  },
  [
    [
      "What kind of market power did exclusive advances create?",
      "Company control over purchasing",
      [
        "Collective control by weaving households",
        "Unrestricted competition among buyers",
        "A guild monopoly over export shipping",
      ],
      "Advances bound output to a particular purchaser while producers still performed work in their homes.",
      "Contextualization",
    ],
    [
      "Which provision would show that competing offers were ineffective?",
      "Penalties for selling pledged cloth elsewhere",
      [
        "A maximum size for advances",
        "A register of looms in a district",
        "A list of cloth patterns available for purchase",
      ],
      "Contract penalties could make the producer unable to accept a better offer.",
      "Historical reasoning",
    ],
    [
      "What did accepting an advance risk for the artisan?",
      "Loss of control over whom to sell to",
      [
        "An obligation to move immediately into a factory",
        "The ban on making cloth in a household",
        "Transfer of control of overseas shipping to producers",
      ],
      "The artisan gained financing at the cost of freedom to choose among buyers.",
      "Historical reasoning",
    ],
    [
      "What distinguishes the case from mechanization?",
      "Procurement changed while household looms persisted",
      [
        "Cloth production became completely independent of merchants",
        "Factories emerged before sellers accepted advances",
        "Machines replaced all workers employed by the company",
      ],
      "The source of change was tighter commercial supervision instead of a move to powered factories.",
      "Historical reasoning",
    ],
    [
      "What information best tests whether weavers had bargaining power?",
      "Actual enforcement of restrictions on side sales",
      [
        "The number of patterns an artisan knew how to weave",
        "The location of the company’s coastal warehouse",
        "The share of a village’s houses made of brick",
      ],
      "Enforcement indicates whether an apparent alternative in the market was actually available.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-35",
    title: "Egyptian industry under Muhammad Ali",
    intro: "Secondary historical account written for Preplira practice · Egypt, c. 1810–1848",
    paragraphs: [
      "Officials bought agricultural output at controlled prices. Revenues supported arsenals and textile works that supplied a growing conscript army. Officials supervised the marketing of grain and cotton and sought more reliable supplies for troops. Workshops could operate with state orders even when private buyers would have paid little for their products. The connection made the price paid to cultivators important to a policy that at first appeared chiefly concerned with weapons and uniforms.",
    ],
  },
  [
    [
      "How did crop purchases support modernization?",
      "State buyers captured revenue for military industry",
      [
        "The treasury surrendered price-setting to peasants",
        "Village producers paid workers directly in government shops",
        "Industrial development required relinquishing agricultural revenue",
      ],
      "Controlled purchases redirected part of agricultural income to purposes selected by the state.",
      "Contextualization",
    ],
    [
      "Which account would demonstrate a link between crops and armaments?",
      "Treasury transfers from trading surpluses to arsenals",
      [
        "A count of looms with no operating expenses",
        "Records of field acreage without prices",
        "Rosters of military units without procurement records",
      ],
      "Treasury accounts can show resources passing from crop marketing to factories thereby identifying a financial connection obscured by production totals alone.",
      "Historical reasoning",
    ],
    [
      "What did controlled prices mean for rural producers?",
      "Less power to secure better terms from other buyers",
      [
        "Complete freedom to bargain over each sale",
        "Automatic admission to the officers’ ranks",
        "A legal right to share profits from every arsenal",
      ],
      "State buyers imposed prices, weakening the producers’ ability to negotiate with alternatives.",
      "Historical reasoning",
    ],
    [
      "What sustained workshops despite weak market demand?",
      "Guaranteed government orders",
      [
        "Rising sales to private domestic buyers",
        "Protection from competing imported goods",
        "Credit from merchants selling crops abroad",
      ],
      "Armies needed supplies and their orders made demand for workshop goods predictable.",
      "Historical reasoning",
    ],
    [
      "Why examine agriculture when explaining the workshops?",
      "Rural revenue financed urban manufacture",
      [
        "Village crafts replaced every urban enterprise",
        "Conscription removed all peasants from farming",
        "Tax policy and factory finance were entirely separate",
      ],
      "The state mobilized resources from rural sales to finance activities organized outside farms.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-36",
    title: "The Congo Free State",
    intro:
      "Secondary historical account written for Preplira practice · Congo Free State, c. 1895–1908",
    paragraphs: [
      "An official measured a district's success by the weight of wild rubber delivered. Villagers abandoned gardens for weeks to meet demands backed by armed sentries. Collectors could meet colonial targets by spending longer in the forest, but time away from gardens carried a cost unrecorded in shipping accounts. Armed agents were judged by the material they obtained. Reports about their methods reached critics overseas and called attention to the difference between the value of exports and the conditions under which villagers delivered them.",
    ],
  },
  [
    [
      "What outside demand made the collection campaign profitable?",
      "Rubber for industrial goods such as tires",
      [
        "Cassava for feeding forest settlements",
        "Tools for subsistence gardens alone",
        "Fuel for ships entering the Congo",
      ],
      "Demand for rubber raised the value obtainable from collection even when villages had not chosen it.",
      "Contextualization",
    ],
    [
      "Which evidence most directly documents enforcement?",
      "Accounts of hostages held over short deliveries",
      [
        "Shipping manifests listing the weight of exports",
        "Maps locating stands of wild vines",
        "Lists of crops villagers planted before collection",
      ],
      "Hostage reports document coercion that export weights cannot demonstrate by themselves because a shipment figure shows what arrived rather than how it was collected.",
      "Claims and evidence",
    ],
    [
      "What response followed wider reporting of the methods?",
      "Organized campaigning against Leopold’s regime",
      [
        "An end to foreign interest in conditions of extraction",
        "Expansion of community control over sentry assignments",
        "Delegation of colonial oversight to village gardeners",
      ],
      "Wider publicity gave reformers evidence to challenge the government overseeing forced collection.",
      "Historical reasoning",
    ],
    [
      "How could rising export totals coexist with hardship?",
      "Collection reduced time available for food crops",
      [
        "Exports measured how well every household ate",
        "Higher quotas supplied villages with more time to farm",
        "Forest labor was recorded as food production",
      ],
      "Hours spent fulfilling quotas were hours unavailable to maintain household food production.",
      "Historical reasoning",
    ],
    [
      "Whose account would most sharply expose what officials omitted?",
      "Households supplying rubber under compulsion",
      [
        "Shipping agents tracking rubber prices",
        "Managers reviewing whether quotas were met",
        "Foreign buyers checking export quality",
      ],
      "Families experienced burdens that export accounting described only as deliveries without measuring missed harvests or time spent in the forest.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-37",
    title: "China after the first Opium War",
    intro:
      "Treaty of Nanking, Article II, Nanjing, 29 August 1842 · https://en.wikisource.org/wiki/Treaty_of_Nanking · Context written for Preplira practice",
    paragraphs: [
      "The treaty identifies “the Cities and Towns of Canton, Amoy, Foochow-fu, Ningpo, and Shanghai” as places where British subjects could reside and trade. The peace agreement ended the first Opium War. It specified locations at which British merchants could reside and trade with official representation. Later agreements extended privileges beyond the provisions of the initial treaty. Distinguishing the agreements matters because a limit on port access and a limit on who could hear a legal case affected sovereignty in different ways.",
    ],
  },
  [
    [
      "Which means brought about the initial commercial concession?",
      "British military pressure on Qing authorities",
      [
        "Voluntary abolition of every Qing trading restriction",
        "A Qing invasion of British-controlled ports",
        "Popular election of foreign consuls",
      ],
      "British battlefield victories brought negotiating leverage over access to trade and led to concessions rather than removal of restrictions on Qing initiative alone.",
      "Contextualization",
    ],
    [
      "What feature of the treaty indicates limited geographic access?",
      "Its designation of named ports",
      [
        "Its provision for a permanent peace",
        "Its attention to merchant residence",
        "Its acceptance of British representatives",
      ],
      "Named cities limit where the concession applied, unlike clauses merely recognizing commerce generally.",
      "Historical reasoning",
    ],
    [
      "Which Qing project responded to military vulnerability exposed by such defeats?",
      "Modernization of arsenals and shipyards",
      [
        "Replacement of ships with inland caravans",
        "A ban on state investment in coastal defenses",
        "Dismantling remaining fortified positions near ports",
      ],
      "Defeats drew attention to weaknesses that could be addressed by importing and developing naval technologies.",
      "Historical reasoning",
    ],
    [
      "What did later consular jurisdiction affect beyond trade?",
      "Qing control over trials involving foreigners",
      [
        "The authority of Qing judges over every local dispute",
        "Chinese merchants’ obligation to live at treaty ports",
        "The number of ports identified in the original agreement",
      ],
      "Foreign jurisdiction limited who could hear a case even where Qing officials retained other powers.",
      "Historical reasoning",
    ],
    [
      "What would a researcher need to trace different concessions over time?",
      "Texts of associated agreements in chronological order",
      [
        "A single map of all ports open by 1900",
        "A tally of the ships that fought in 1842",
        "Port trade volumes collapsed into a single total",
      ],
      "Dating each agreement attributes legal changes accurately instead of reading later rules into an earlier settlement.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-38",
    title: "British occupation of Egypt",
    intro:
      "Secondary historical account written for Preplira practice · Egypt and the Suez Canal, c. 1875–1914",
    paragraphs: [
      "London intervened after an officers’ movement challenged a government supervised by foreign creditors. British troops stayed near a canal vital to communications with India. An officers’ movement confronted a government already constrained by foreign debt. Once British forces occupied the country, the waterway provided a reason to keep troops there beyond the immediate political crisis. The canal mattered to people outside Egypt because it shortened travel between the Mediterranean and the Indian Ocean.",
    ],
  },
  [
    [
      "What best explains sustained British interest after the initial crisis?",
      "Suez protected communication with imperial possessions",
      [
        "Debt was erased the instant troops arrived",
        "The canal served only inland Egyptian villages",
        "Foreign interest ended once the officers were defeated",
      ],
      "Suez remained important to imperial travel after the political crisis that initially drew British intervention.",
      "Contextualization",
    ],
    [
      "What evidence best shows the canal was an operational priority?",
      "Military orders to secure canal installations",
      [
        "An Egyptian census of agricultural villages",
        "Debt records listing bonds but no deployment",
        "Membership lists from the officers’ movement",
      ],
      "Operational orders would indicate that taking canal facilities was a priority rather than a secondary outcome.",
      "Claims and evidence",
    ],
    [
      "How did continued occupation affect political demands?",
      "Evacuation became a nationalist objective",
      [
        "Egyptian creditors demanded an indefinite troop presence",
        "Officers abandoned all claims concerning sovereignty",
        "Canal route planning replaced calls for political reform",
      ],
      "Continued foreign troops gave nationalists a visible issue around which to organize demands.",
      "Historical reasoning",
    ],
    [
      "Why did the initial intervention outlast the event that prompted it?",
      "The strategic value of the canal persisted",
      [
        "The 1882 officers’ revolt remained constantly in power",
        "Navigation ceased once the fighting ended",
        "Lenders ended ties with the Egyptian government immediately",
      ],
      "Geography gave the occupier a persistent reason to stay after the original uprising ended.",
      "Historical reasoning",
    ],
    [
      "Which fact connects the Egyptian crisis to imperial competition?",
      "A local waterway served overseas communications",
      [
        "Officers’ ranks were listed in government registers",
        "The debt exerted pressure on farmers",
        "Troops took part in an intervention in Egypt",
      ],
      "The route served British interests in another region, drawing an Egyptian political crisis into imperial calculations.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-39",
    title: "French Algeria",
    intro:
      "Secondary historical account written for Preplira practice · Northern Algeria, c. 1870–1914",
    paragraphs: [
      "Communal lands passed into private hands after surveys and legal changes. European families established vineyards on productive terrain while displaced cultivators worked seasonally. A survey that assigned boundaries to land could change more than a map. When ownership was registered to an individual instead of managed collectively, outsiders gained an opportunity to buy or acquire plots. Some families continued working land as wage laborers after losing the ability to decide how it was used.",
    ],
  },
  [
    [
      "Why were settlers interested in the new titles?",
      "They eased acquisition of agricultural land",
      [
        "They made fertile land legally unavailable to buyers",
        "They transferred every vineyard to communal administration",
        "They prevented permanent settlement outside towns",
      ],
      "Individual title made it easier for outsiders to take over land previously managed in common.",
      "Contextualization",
    ],
    [
      "Which record best establishes punitive appropriation?",
      "Confiscation orders following the Kabylia uprising",
      [
        "Prices for wine produced on established vineyards",
        "Survey maps with no information about ownership",
        "Payrolls for laborers after transfers occurred",
      ],
      "Confiscation orders connect the loss of ownership to a specific political event.",
      "Claims and evidence",
    ],
    [
      "What political response could dispossession encourage?",
      "Resistance to settlement in rural districts",
      [
        "Settler mobilization to restore communal ownership",
        "Migrant employers’ withdrawal from all farmland",
        "Rural demands to exclude Indigenous cultivators from titles",
      ],
      "Communities losing farmland had immediate reasons to organize against the changes enabling settler expansion.",
      "Historical reasoning",
    ],
    [
      "What change could occur without moving a household away?",
      "Loss of control over land it still worked",
      [
        "Replacement of all vineyards by village common land",
        "An increase in collective control over transferred parcels",
        "The owners’ abandonment of any interest in hired labor",
      ],
      "Cultivators might continue supplying labor on plots whose new owners controlled the proceeds.",
      "Historical reasoning",
    ],
    [
      "What distinguishes a survey as evidence from a deed?",
      "A deed can show a transfer of title",
      [
        "A survey proves all transfers were voluntary",
        "A deed shows seasonality of every labor contract",
        "A survey shows compensation for every displaced household",
      ],
      "Survey boundaries identify parcels but legal records are needed to trace the holder of a title.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-40",
    title: "Indian Ocean indenture",
    intro:
      "Secondary historical account written for Preplira practice · Northern India and Mauritius, c. 1835–1910",
    paragraphs: [
      "Recruiters promised wages overseas to villagers in northern India. In Mauritius a worker leaving an estate before the end of a contract risked criminal punishment. Sugar producers turned to overseas labor recruitment after the end of slavery in the colony. Laborers agreed to specified terms, but enforcement of those terms could involve magistrates rather than private negotiation. A worker might be entitled to payment and still lack the ordinary freedom to change employers during a contract.",
    ],
  },
  [
    [
      "What problem did recruitment address for estate owners?",
      "Replacing coerced labor after emancipation",
      [
        "Finding buyers for already processed sugar",
        "Ending reliance on labor in cane cultivation",
        "Raising wages through competition among former owners",
      ],
      "Indenture gave planters another supply of contract-bound workers after slavery ended when owners could no longer buy and sell people legally as property.",
      "Contextualization",
    ],
    [
      "Which evidence directly tests the degree of coercion?",
      "Court prosecutions for leaving an estate",
      [
        "Ships’ totals of passengers entering port",
        "Price lists for sugar at export markets",
        "Accounts of wages without information on enforcement",
      ],
      "Prosecutions demonstrate that the right to exit was restricted despite contractual wages.",
      "Claims and evidence",
    ],
    [
      "What would reports of contract abuses encourage in India?",
      "Campaigns to end indentured recruitment",
      [
        "Appeals for stronger penalties for departing laborers",
        "A ban on criticism by former workers’ families",
        "Support for uniform compulsion on every plantation",
      ],
      "Reformers could point to documented abuses to demand an end to government-authorized recruitment.",
      "Historical reasoning",
    ],
    [
      "Which feature most distinguishes indenture from an open wage market?",
      "Criminal penalties limited exit",
      [
        "Workers could earn stated wages",
        "Passage took organized arrangements",
        "Estates sought labor during cultivation",
      ],
      "Ordinary wage bargains do not normally make departure a criminal offense whereas the terms in this system could be enforced through prosecution.",
      "Historical reasoning",
    ],
    [
      "What change from slavery does a fixed contract establish?",
      "Obligations were legally time-limited",
      [
        "Labor was automatically voluntary at all stages",
        "Employers could sell workers as property indefinitely",
        "Workers could always terminate service at will",
      ],
      "A contract gave service an expiration, although its enforcement could be severe in the meantime.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-41",
    title: "British India during the Great War",
    intro:
      "Secondary historical account written for Preplira practice · Punjab and British India, 1914–1918",
    paragraphs: [
      "Village headmen received recruitment targets. Families who supplied soldiers sometimes obtained land, even while rising prices made military pay less attractive. Recruiting placed political intermediaries between imperial officials and rural households. Local figures who met recruiting goals might gain influence with the government. Potential recruits weighed these relationships and the prospect of pay or later rewards against concerns about surviving military service and what their families would do without them.",
    ],
  },
  [
    [
      "What drove the unprecedented recruiting pressure?",
      "Demand for soldiers in industrial warfare",
      [
        "A move to abolish overseas military service",
        "A sudden end to fighting outside India",
        "An effort to reduce the army’s size after demobilization",
      ],
      "European industrial war consumed enough manpower to increase colonial recruitment substantially by increasing the number of men needed at distant fronts.",
      "Contextualization",
    ],
    [
      "What evidence links enlistment to a reward in land?",
      "Grants matched by name to recruits’ households",
      [
        "Army rations compared across overseas fronts",
        "Lists of village acreage with no enlistment data",
        "Pay scales for officers of different ranks",
      ],
      "Matching the records establishes whether families actually obtained the land promised to them.",
      "Claims and evidence",
    ],
    [
      "How could recruitment change political claims after the war?",
      "Nationalists could cite sacrifice in demanding rights",
      [
        "Service permanently ended debate about representation",
        "Serving abroad gave India immediate legislative independence",
        "Military pay replaced all reasons for demanding constitutional change",
      ],
      "Nationalists could turn wartime loyalty and sacrifice into an argument for representation.",
      "Historical reasoning",
    ],
    [
      "Why did officials rely on village leaders?",
      "They could negotiate incentives with households",
      [
        "They removed all personal considerations from enlistment",
        "They had no influence over how households responded",
        "They made overseas authorities independent of local information",
      ],
      "Village brokers possessed relationships and information that recruiting administrators did not have.",
      "Historical reasoning",
    ],
    [
      "What explains why a pay increase might be insufficient?",
      "Inflation and risk affected the value of service",
      [
        "Every family already lived outside the cash economy",
        "Soldiers’ families could claim an unlimited amount of land",
        "The state had abolished all material incentives",
      ],
      "Families weighed the chance of injury or death and what real income wartime pay could buy.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-42",
    title: "Petrograd in February 1917",
    intro:
      "Secondary historical account written for Preplira practice · Petrograd, February–March 1917",
    paragraphs: [
      "Bread queues lengthened as transport broke down. Women textile workers called others into the streets and soldiers ordered to disperse crowds joined them. Demonstrators included workers who needed bread and opposed the conditions in their workplaces. Long queues exposed problems that could not easily be attributed to a single factory owner. When troops refused orders, the authorities lost the means to keep separate the people protesting in the streets and the men assigned to disperse them.",
    ],
  },
  [
    [
      "What background development magnified local hardship?",
      "Wartime breakdowns in provisioning",
      [
        "Population movements from districts near the front",
        "Freight congestion from the growth of northern industries",
        "An end to competition for supplies between front and city",
      ],
      "Transport and provisioning deteriorated amid wartime demands, so shortages reached many workplaces.",
      "Contextualization",
    ],
    [
      "Which source best establishes a break in military discipline?",
      "Garrison accounts of refusal to fire",
      [
        "Factory lists of workers absent from shifts",
        "Official orders requesting crowd dispersal",
        "Prices of grain in city markets",
      ],
      "Refusals recorded by soldiers or commanders show that orders could be disobeyed.",
      "Claims and evidence",
    ],
    [
      "What made the crisis immediately dangerous to the throne?",
      "Soldiers stopped protecting Romanov authority",
      [
        "Food protests became restricted to one workshop",
        "Demonstrators continued relying on the tsar for enforcement",
        "Discipline strengthened as orders went unchallenged",
      ],
      "A ruler without obedient troops lost the capacity to disperse demonstrations and enforce authority.",
      "Historical reasoning",
    ],
    [
      "What best explains how the movement expanded beyond wages?",
      "Bread shortages cut across workplaces",
      [
        "Every participant held identical factory jobs",
        "The government isolated each strike from other protests",
        "Only workers negotiating with one employer faced shortages",
      ],
      "Households experienced food shortages regardless of which factory employed them so protesters in different industries could share the same grievance.",
      "Historical reasoning",
    ],
    [
      "What does the sequence suggest about state survival?",
      "Armed obedience mattered as much as written orders",
      [
        "The issue of dispersal orders restored public trust",
        "Defections insulated the monarchy from street pressure",
        "Control of factories alone guaranteed command of troops",
      ],
      "Control on paper could not substitute for soldiers’ willingness to carry out orders.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-43",
    title: "Germany during the Depression",
    intro: "Secondary historical account written for Preplira practice · Germany, c. 1929–1933",
    paragraphs: [
      "Factory closures multiplied while governments increasingly relied on presidential decrees. A party promising national revival gained votes in districts where established parties lost support. The Depression damaged firms that had obtained financing through the international credit system. Parties disagreed about how to address unemployment and increasingly failed to assemble stable governing majorities. Presidents could act through emergency powers, but each use of a decree also made it easier to govern without ordinary parliamentary bargaining.",
    ],
  },
  [
    [
      "What external shock aggravated the crisis of German borrowers?",
      "Withdrawal of American credit",
      [
        "Cancellation of all domestic emergency powers",
        "Unlimited new investment from foreign lenders",
        "Replacement of government borrowing with agricultural taxes alone",
      ],
      "Germany had relied on foreign loans, so credit withdrawal transmitted outside financial distress to domestic firms.",
      "Contextualization",
    ],
    [
      "Which evidence best tests the relationship between hardship and party support?",
      "Electoral returns paired with local job-loss figures",
      [
        "A national unemployment total and no voting data",
        "Party speeches from districts without employment records",
        "A list of laws enacted after parliamentary rule ended",
      ],
      "Pairing local data lets a historian compare vote shifts in places suffering different levels of unemployment.",
      "Claims and evidence",
    ],
    [
      "Which outcome illustrates the consequences of unstable majorities?",
      "Nazi consolidation after Hitler’s appointment",
      [
        "Strengthening of ordinary parliamentary oversight",
        "Declining reliance on presidential powers throughout the crisis",
        "Creation of a durable governing coalition of rival parties",
      ],
      "Hitler’s appointment and consolidation illustrate how executive power displaced ordinary party bargaining.",
      "Historical reasoning",
    ],
    [
      "How did decrees affect constitutional practice?",
      "They normalized bypassing legislative agreement",
      [
        "They forced every emergency decision through open debate",
        "They ended the president’s role in forming governments",
        "They strengthened legislators’ ability to remove executive orders",
      ],
      "Emergency government let executives act when ordinary coalition building had failed and encouraged dependence on executive rather than legislative decision making.",
      "Historical reasoning",
    ],
    [
      "What limit should a historian place on an economic explanation of voting?",
      "Hardship did not make individual votes uniform",
      [
        "Credit markets were irrelevant to employment",
        "Every vote can be assigned confidently from a job-loss total",
        "District voting figures directly reveal each voter’s motive",
      ],
      "District-level patterns can reveal associations without proving how or why a particular unemployed person voted.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-44",
    title: "Japanese rule in Manchuria",
    intro: "Secondary historical account written for Preplira practice · Manchuria, c. 1931–1937",
    paragraphs: [
      "After an explosion on a railway in 1931, officers rapidly occupied nearby cities. A new regime headed by a former emperor directed mineral output toward Japanese factories. The new government displayed signs of separate national authority. Its head of state had once belonged to a ruling dynasty, yet Japanese military officers exercised influence over strategic industries and security. Authority over mines and rail connections mattered because the territory contained resources necessary to supply industry outside the region.",
    ],
  },
  [
    [
      "Which motive helps explain effective control over mines?",
      "Obtaining inputs for Japanese industry",
      [
        "Restoring an independent Qing empire",
        "Protecting open access for all foreign buyers",
        "Reducing Japan’s manufacturing capacity",
      ],
      "Control of strategic minerals made the region useful to Japanese industry beyond its political symbolism.",
      "Contextualization",
    ],
    [
      "What record would best show where industrial authority lay?",
      "Army directives instructing mine managers",
      [
        "Portraits of the new head of state",
        "A directory of nominal cabinet members",
        "A calendar of commemorative public events",
      ],
      "Orders to operators show who exercised power over mines rather than who appeared on ceremonial documents.",
      "Claims and evidence",
    ],
    [
      "What diplomatic response followed condemnation of the occupation?",
      "Japan withdrew from the League of Nations",
      [
        "Japan accepted the restoration of Chinese administration",
        "China recognized full independence under Japanese military control",
        "The League imposed joint rule through its own officers",
      ],
      "League condemnation was followed by Japanese withdrawal rather than acceptance of restored Chinese control.",
      "Historical reasoning",
    ],
    [
      "What is the most important distinction for interpreting state ceremonies?",
      "Public sovereignty differed from control of security and industry",
      [
        "Ceremony determined exactly who issued military orders",
        "A former emperor automatically controlled every army unit",
        "Public symbols made economic dependence impossible",
      ],
      "Symbols made the state look independent even when outside officers directed strategic operations.",
      "Historical reasoning",
    ],
    [
      "Why was possession of the railway valuable beyond transport fees?",
      "It linked control of resources to military logistics",
      [
        "It freed mineral producers from all strategic oversight",
        "It kept coal from reaching industrial consumers",
        "It made the new regime independent of foreign forces",
      ],
      "Rail access linked supplies, industry and the movement of troops needed to secure extraction.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-45",
    title: "Occupied Poland during the Holocaust",
    intro:
      "Secondary historical account written for Preplira practice · German-occupied Poland, c. 1939–1944",
    paragraphs: [
      "Officials confined Jewish families to overcrowded districts and catalogued their belongings. Deportation trains later carried entire communities to killing centers. Dispossession, spatial confinement and deportation involved separate administrative acts. Local officials and police produced records used later by transport authorities. Identifying how such records were used matters because a tally of people moved gives little indication by itself of where they were taken, what awaited them, or which agencies coordinated the transfers.",
    ],
  },
  [
    [
      "What ideology explains the targeting of Jewish families across occupations?",
      "Nazi racial antisemitism",
      [
        "A campaign limited to former Polish officials",
        "Enforcement of residence permits alone",
        "A program against owners of transport companies",
      ],
      "Nazi racial doctrine selected victims by assigned ancestry across very different occupations and political backgrounds.",
      "Contextualization",
    ],
    [
      "What evidence establishes the destination and function of transports?",
      "Deportation lists cross-checked against killing-center records",
      [
        "A count of trains passing through a district",
        "Maps of city districts without dates",
        "Inventories of Jewish property without transport information",
      ],
      "Records linked between departure and arrival can establish where officials sent people.",
      "Claims and evidence",
    ],
    [
      "What long-term effect followed the campaign?",
      "Destruction of Jewish communities across occupied Poland",
      [
        "Restoration of local Jewish self-government after removals",
        "Preservation of community life through voluntary relocation",
        "Expansion of local political autonomy within ghettos",
      ],
      "The policy systematically killed people who sustained long-established communities across the region.",
      "Historical reasoning",
    ],
    [
      "How did administrative records contribute to organized killing?",
      "They enabled identification, dispossession and removal at scale",
      [
        "They made planners independent of rail and police cooperation",
        "They prevented authorities from pursuing families across districts",
        "They confined policies to disputes about ownership",
      ],
      "Separate agencies could share information that assisted large-scale seizure and deportation because the authorities handling registration and transport could coordinate their work.",
      "Historical reasoning",
    ],
    [
      "Why can transit figures alone mislead?",
      "They record movement without its destination or outcome",
      [
        "They show every reason for a family’s deportation",
        "They measure the survival of all recorded deportees",
        "They identify who controlled every administrative decision",
      ],
      "A transport count can record movement without establishing its purpose or the fate of its passengers.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-46",
    title: "Bandung in 1955",
    intro:
      "Secondary historical account written for Preplira practice · Bandung Conference, Indonesia, April 1955",
    paragraphs: [
      "Newly independent governments met alongside countries with longer diplomatic histories. Delegates condemned colonialism despite disagreements about military cooperation with Washington. The delegations did not share one military policy. They did have overlapping interests in ending colonial rule and making independent decisions in a world divided by competing alliances. Conference resolutions could set out principles to which governments of different orientations agreed without requiring each delegation to adopt the same relationship to the United States or Soviet Union.",
    ],
  },
  [
    [
      "What political development made the gathering possible?",
      "A widening circle of independent Asian and African governments",
      [
        "Restored European control over most participants",
        "Acceptance of a single colonial authority by all delegations",
        "A binding defense alliance organized by both superpowers",
      ],
      "Decolonization enlarged the number of governments capable of acting for themselves at a conference.",
      "Contextualization",
    ],
    [
      "Which evidence would reveal disagreements concealed by consensus?",
      "Changes to competing drafts of declarations",
      [
        "A group photograph of delegates",
        "A list of dates delegations arrived",
        "A final roster without committee records",
      ],
      "Drafts reveal proposals abandoned in negotiation that the final agreement alone does not preserve.",
      "Claims and evidence",
    ],
    [
      "What later diplomatic effort drew on such ties?",
      "Cooperation among nonaligned states",
      [
        "A common pledge to join NATO",
        "Restoration of colonial veto power in Asia",
        "A binding guarantee of Soviet control over African diplomacy",
      ],
      "The contact built networks states later used to cooperate without committing themselves to a permanent military alignment.",
      "Historical reasoning",
    ],
    [
      "Why was there room for delegates aligned with Washington?",
      "Agreement on colonial issues did not require identical alliances",
      [
        "The conference required renouncing all defense arrangements",
        "Washington selected the votes of every participant",
        "Only states with the same defense policy were invited",
      ],
      "Participants could oppose empire together while maintaining different security relationships without accepting a single international alliance as the price of agreement.",
      "Historical reasoning",
    ],
    [
      "What conclusion does the common declaration warrant?",
      "Shared principles could support cooperation despite divergences",
      [
        "The delegates had created a unified military command",
        "All participants adopted identical domestic systems",
        "Participants agreed that former empires should arbitrate policy",
      ],
      "Joint principles provided a basis for coordination but did not give delegates authority over each other’s armed forces.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-47",
    title: "Partition of British India",
    intro:
      "Secondary historical account written for Preplira practice · Punjab and Bengal, August 1947",
    paragraphs: [
      "A boundary commission worked under intense time pressure. Villages learned which side of a frontier they occupied only after independence celebrations had begun. Officials partitioned two provinces that contained many local minorities as well as districts with religious majorities. The lines had to accommodate rail, irrigation and administrative networks built when the territories belonged to the same empire. The official boundary was published after independence, leaving people little time to predict what legal protection they would have where they lived.",
    ],
  },
  [
    [
      "What immediate political problem made partition an alternative?",
      "Negotiations failed to preserve a united federation",
      [
        "The British announced plans to retain direct rule indefinitely",
        "Congress and the Muslim League both backed identical provincial arrangements",
        "All districts voted to abolish provincial boundaries",
      ],
      "When rival leaders could not agree on safeguards in a shared state, partition became a practical alternative.",
      "Contextualization",
    ],
    [
      "What records would best show how demography entered boundary decisions?",
      "Commission maps annotated with religious census counts",
      [
        "Rail timetables printed after independence",
        "Totals of rainfall recorded by province",
        "Lists of clerks employed by the commission",
      ],
      "Annotated commission maps connect population data to locations where commissioners drew the lines.",
      "Claims and evidence",
    ],
    [
      "Which consequence followed most directly from new insecurity?",
      "Large movements of refugees across the borders",
      [
        "Automatic access to identical protection in both states",
        "A rapid decline in armed intimidation",
        "Dissolution of earlier infrastructure networks before any migration",
      ],
      "Violence and fear led families to cross frontiers where they expected greater safety.",
      "Historical reasoning",
    ],
    [
      "Why could a majority-based line fail to protect everyone?",
      "Minority households lived within majority districts",
      [
        "All religious groups were concentrated in separate provinces",
        "Every village received a boundary tailored to each household",
        "Rail connections made communal tensions impossible",
      ],
      "District majorities did not mean every resident shared the religion or political position of the majority.",
      "Historical reasoning",
    ],
    [
      "What distinction matters when estimating voluntary relocation?",
      "Families could leave in response to violence and fear",
      [
        "Legal independence proves moves were freely chosen",
        "Refugee totals can reveal the intentions of every family",
        "Government publication immediately protected all who stayed",
      ],
      "Leaving in response to impending violence is different from choosing to move without coercive pressure.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-48",
    title: "Cuba in October 1962",
    intro:
      "Secondary historical account written for Preplira practice · Washington, Moscow and Havana, October 1962",
    paragraphs: [
      "American aircraft photographed launch installations. Negotiations between Washington and Moscow produced a settlement without the island government having an equal voice. Washington interpreted installations on the island as shortening warning times for a potential attack. Moscow bargained to protect political and strategic interests broader than the island’s security. The location of the crisis gave Havana an immediate stake, although identifying an acceptable settlement depended chiefly on decisions reached by the leaders of the two outside powers.",
    ],
  },
  [
    [
      "What change triggered Washington’s alarm?",
      "Placement of Soviet nuclear missiles in Cuba",
      [
        "Permanent withdrawal of Soviet personnel from Cuba",
        "A negotiated abolition of all missile bases in the region",
        "Cuba’s acceptance of American control of its defense",
      ],
      "Shorter warning times from facilities near Florida threatened established American strategic calculations.",
      "Contextualization",
    ],
    [
      "Which record best illuminates the U.S. choice of quarantine?",
      "Discussions comparing blockade and air strikes",
      [
        "An aerial image without policy commentary",
        "Lists of Cuban exports in October",
        "A roster of reporters present at the announcement",
      ],
      "Internal comparisons show alternatives leaders considered before selecting the naval response and may give the reasons they rejected the more escalatory options.",
      "Claims and evidence",
    ],
    [
      "Which measure addressed the danger of delayed messages?",
      "A direct Washington–Moscow communications link",
      [
        "Transfer of all negotiations to Havana",
        "An end to diplomatic messages between the superpowers",
        "Continued exclusive use of public press announcements",
      ],
      "A direct link reduced delays when future leaders communicated in a crisis.",
      "Historical reasoning",
    ],
    [
      "What does the settlement illustrate about smaller allies?",
      "They could be sidelined in talks affecting their territory",
      [
        "They controlled their patrons’ entire nuclear policies",
        "Hosting installations guaranteed equal bargaining power",
        "A local stake automatically supplied a veto over every agreement",
      ],
      "Cuba hosted the installations but the superpowers chiefly decided which concessions could end the crisis.",
      "Historical reasoning",
    ],
    [
      "Why were photographs insufficient for selecting a response?",
      "They showed hardware but could not settle escalation risks",
      [
        "They legally required attacking the island",
        "They recorded the private motives of both leaders",
        "They established what terms Havana had already approved",
      ],
      "The images established installations whose policy significance still depended on decisions about risk.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-49",
    title: "Algeria after 1954",
    intro:
      "Secondary historical account written for Preplira practice · Algeria and metropolitan France, c. 1954–1962",
    paragraphs: [
      "Guerrillas operated from rural bases while urban networks struck colonial targets. Settler organizations opposed negotiations even when metropolitan support for war weakened. The war pitted a nationalist organization against a political order backed by military force and by European settlers. Support for that order did not develop identically on both sides of the Mediterranean. Some defenders of French Algeria resisted changes proposed by leaders in France, whose decisions would affect people with homes and economic interests in the colony.",
    ],
  },
  [
    [
      "What made this a struggle against settler rule?",
      "A resident European population defended colonial privileges",
      [
        "French officials had withdrawn before organized resistance began",
        "Algeria had no communities with a stake in direct rule",
        "Nationalists asked France to establish permanent colonial government",
      ],
      "Resident settlers possessed political and material interests that defenders of the colonial order tried to preserve.",
      "Contextualization",
    ],
    [
      "Which evidence best reveals how the nationalist leadership chose targets?",
      "Internal directives about urban operations",
      [
        "Census figures showing the size of settler towns",
        "Paris election totals without information about militants",
        "Settler petitions seeking continued French administration",
      ],
      "Leaders’ instructions disclose choices about operations more directly than demographic records do.",
      "Claims and evidence",
    ],
    [
      "What consequence indicates reduced confidence among settlers?",
      "Mass departure of European residents near independence",
      [
        "Rapid expansion of French settlement after the end of colonial rule",
        "All nationalist guerrillas leaving for France during the war",
        "The permanent closing of travel links before negotiations",
      ],
      "Many European settlers left as the political guarantees on which they had relied ended.",
      "Historical reasoning",
    ],
    [
      "Why might settlers reject a settlement acceptable in Paris?",
      "They faced an immediate loss of privileged standing",
      [
        "They controlled the same constituencies as everyone in metropolitan France",
        "They would automatically receive more land and power after withdrawal",
        "They had no investments or homes in Algeria",
      ],
      "Independence threatened homes, businesses and political rights that mattered differently to metropolitan voters.",
      "Historical reasoning",
    ],
    [
      "What does the divergence suggest about empire?",
      "Support for colonial rule depended on actors’ location and stakes",
      [
        "Metropolitan opinion always tracked settler opinion",
        "All colonists favored the same outcome as the nationalist leadership",
        "Colonial governments operated independently of metropolitan decisions",
      ],
      "Groups benefiting from colonial government faced different risks than politicians answering to voters across the sea.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-50",
    title: "South Africa in the 1980s",
    intro:
      "Secondary historical account written for Preplira practice · South African townships and overseas markets, c. 1980–1994",
    paragraphs: [
      "Township organizations coordinated boycotts while unions organized stoppages. Overseas activists urged pension funds to sell investments in companies operating under racial segregation. Campaigners used the buying and investment decisions of people abroad to raise the economic cost of apartheid. They did so while domestic groups organized collective action around work, consumer prices and political exclusion. External and internal groups had overlapping purposes even though the institutions they could pressure and the costs they faced were different.",
    ],
  },
  [
    [
      "What political structure did organizers challenge?",
      "Minority rule sustained by racial classification",
      [
        "Universal voting under a government led by unions",
        "A government elected by all township residents",
        "Overseas control of all local elections",
      ],
      "Racial categories determined basic political rights and therefore linked local grievances to minority government.",
      "Contextualization",
    ],
    [
      "What record best shows how workplace action meshed with township pressure?",
      "Union minutes planning consumer boycotts",
      [
        "A directory of overseas portfolio managers",
        "Department store prices without information about organizers",
        "Lists of delegates elected after the transition",
      ],
      "Boycott plans show workers trying to coordinate action across workplaces and neighborhoods.",
      "Claims and evidence",
    ],
    [
      "Which change met the core demand for inclusion?",
      "Multiracial national elections",
      [
        "Racially separate elections for local advisory posts",
        "A requirement that unions withdraw from politics",
        "End of investment restrictions with unchanged voting rights",
      ],
      "The right to participate in national elections directly addressed the exclusion challenged by organizers.",
      "Historical reasoning",
    ],
    [
      "What was distinctive about the overseas campaign?",
      "It targeted investment decisions outside the state’s immediate reach",
      [
        "It could directly grant South African citizenship",
        "It replaced all action by workers within South Africa",
        "It was subject to identical policing in every country",
      ],
      "Activists abroad could put pressure on external funds even where local organizations faced different restrictions.",
      "Historical reasoning",
    ],
    [
      "Why distinguish collective action from its outcome?",
      "Simultaneous pressure does not identify a single decisive cause",
      [
        "Boycotts document the private motive of every negotiator",
        "External opposition proves strikes had no influence",
        "The dates of protests alone identify their precise economic impact",
      ],
      "Both forms of activism contributed pressure, but showing they overlapped cannot isolate the size of each effect.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-51",
    title: "East Asian electronics since 1980",
    intro:
      "Secondary historical account written for Preplira practice · East Asian export manufacturing, c. 1980–2010",
    paragraphs: [
      "A device designed in California incorporated chips fabricated in Taiwan and components assembled in coastal China. Managers timed shipments to keep inventories low. As parts traveled between factories, the value entered in one country’s export statistics could reflect work already done elsewhere. Managers had to meet delivery standards for each stage. Keeping track of deliveries let firms specialize without necessarily acquiring the ability to design the finished goods whose sale made the entire chain worthwhile.",
    ],
  },
  [
    [
      "What enabled managers to time deliveries across several borders?",
      "Digital coordination of factory orders and inventories",
      [
        "Expansion of large permanent inventories at every stage",
        "Production of all components beside final assembly",
        "Requiring buyers to visit every factory in person",
      ],
      "Timely records of orders and inventory made loosely stocked, geographically separate operations easier to coordinate.",
      "Contextualization",
    ],
    [
      "What measure best identifies dependence on work done abroad?",
      "Foreign value added embodied in exports",
      [
        "Gross export revenue with no data on inputs",
        "Production counts for fully domestic goods alone",
        "Number of factories without records of what they buy",
      ],
      "Foreign value added excludes the assumption that every input was made at the place from which the finished good shipped.",
      "Historical reasoning",
    ],
    [
      "What inequality might specialization reinforce?",
      "Pay differences between assembly and design work",
      [
        "Identical returns at all points of production",
        "Higher earnings exclusively where assembly costs are lowest",
        "Equal ownership of intellectual property across subcontractors",
      ],
      "Assembly and design can earn different returns when firms concentrate higher-valued functions in different markets.",
      "Historical reasoning",
    ],
    [
      "Which claim does the account support about control of production?",
      "Control of product design could remain concentrated",
      [
        "Control moved to the firms that produced the largest volume of components",
        "Suppliers gained greater control of the final design as production shifted",
        "Export sales measured domestic control of the entire manufacturing process",
      ],
      "Firms could outsource manufacturing steps while keeping legal or technical control over final design.",
      "Historical reasoning",
    ],
    [
      "Why could gross export figures overstate one country’s contribution?",
      "They include value of imported parts",
      [
        "They omit only the full value of final assembly",
        "They subtract all wages paid to people making goods",
        "They count design work twice even when no parts are imported",
      ],
      "The price of the exported final good incorporates inputs purchased from other economies.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-52",
    title: "Punjab during the Green Revolution",
    intro:
      "Secondary historical account written for Preplira practice · Indian Punjab, c. 1965–1985",
    paragraphs: [
      "Harvests on irrigated farms grew rapidly as farmers adopted short-stemmed wheat. Dealers extended loans for pumps and fertilizers against land pledged as security. Growers could increase output on land already under cultivation, but the package required more than distributing seed. Irrigation helped keep yields stable enough to justify fertilizer expenses. Banks or traders might lend to farmers with secure title, making the effects of the new methods depend partly on who could finance a bad first harvest.",
    ],
  },
  [
    [
      "Why were the new wheat varieties valuable in irrigated fields?",
      "They supported higher yields with added fertilizer",
      [
        "They could produce well only without supplemental water",
        "They removed every reason to purchase other inputs",
        "They required more acreage for the same harvest",
      ],
      "Shorter stems could support extra grain when water and fertilizer were available.",
      "Contextualization",
    ],
    [
      "Which measure separates productivity from expansion of acreage?",
      "Wheat output per irrigated hectare",
      [
        "Total grain sold at all markets",
        "Number of hectares in all crops",
        "Total pumps installed across the province",
      ],
      "Output measured against the same unit of land isolates a gain in productivity.",
      "Historical reasoning",
    ],
    [
      "Who faced a particular risk from borrowing?",
      "Small farmers pledging land against input costs",
      [
        "Landowners lending surplus funds to dealers",
        "Traders paid up front for all fertilizer sold",
        "Large growers purchasing equipment outright",
      ],
      "Losses on a small holding could endanger the same land a family depended on for production.",
      "Historical reasoning",
    ],
    [
      "Why could similar seed produce unequal benefits?",
      "Access to irrigation and credit varied",
      [
        "The seed ensured uniform soil and water conditions",
        "Farm families had identical financial cushions",
        "Farmers faced the same debt terms regardless of collateral",
      ],
      "Growers with unequal collateral and water access could get different returns from identical varieties.",
      "Historical reasoning",
    ],
    [
      "What would qualify a claim that seed alone explains improved output?",
      "Gains concentrated on farms using irrigation and fertilizer",
      [
        "Some wheat varieties were shorter than others",
        "Farmers had heard of the new varieties",
        "Some seed was available in markets after harvest",
      ],
      "An association between complementary inputs and gains suggests that seed was only part of the intervention.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-53",
    title: "International smallpox campaigns",
    intro:
      "Secondary historical account written for Preplira practice · India and neighboring South Asian states, c. 1967–1977",
    paragraphs: [
      "Local teams reported suspected cases to a coordinating office. Teams then protected contacts around each outbreak, even in states whose governments opposed each other diplomatically. Teams sought to separate recent transmission from rumors about cases. After verifying a report, they searched for contacts and vaccinated around affected households. This placed a premium on reliable supplies and local reporting. Areas without accessible clinics could require house-to-house investigation to establish whether a blank on a map meant no cases or no information.",
    ],
  },
  [
    [
      "What technical advance helped teams work in hot areas?",
      "Heat-stable freeze-dried vaccine",
      [
        "Vaccines effective only if mixed weeks before travel",
        "Records of vaccinations without any physical doses",
        "Supplies usable only inside fully equipped laboratories",
      ],
      "Stability made vaccination possible in remote places without continually resupplying easily spoiled doses.",
      "Contextualization",
    ],
    [
      "Which indicator best tests interruption of transmission?",
      "Verified new infections by district over time",
      [
        "Number of vehicles assigned to teams",
        "Total doses ordered with no surveillance data",
        "Estimates of population in unvisited towns",
      ],
      "New verified cases measure continuing transmission. Doses count an intervention rather than its outcome.",
      "Historical reasoning",
    ],
    [
      "Which problem most affects a claim based on blank maps?",
      "Remote places could have weak reporting",
      [
        "Urban clinics automatically covered every household",
        "Maps identify all patients without interviews",
        "Absence of nearby roads improves case detection",
      ],
      "Places hard to visit had fewer opportunities for teams to verify or rule out an outbreak.",
      "Historical reasoning",
    ],
    [
      "How did targeted vaccination seek to protect communities?",
      "It focused on contacts near identified outbreaks",
      [
        "It ignored households linked to cases",
        "It used doses only after transmission ended",
        "It depended entirely on unsupervised reporting",
      ],
      "Tracing and immunizing contacts interrupted transmission where exposure was most likely instead of assuming the same risk for every household in a district.",
      "Historical reasoning",
    ],
    [
      "Why did collaboration across governments help?",
      "Cases in one jurisdiction could threaten neighboring populations",
      [
        "Each team could treat jurisdiction boundaries as barriers to infection",
        "Border transfers made local surveillance redundant",
        "Regional coordination immediately eliminated all supply problems",
      ],
      "Gaps in coverage left a source of infection that human travel could carry into areas served by another government.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-54",
    title: "West African popular music abroad",
    intro:
      "Secondary historical account written for Preplira practice · West African cities and migrant music circuits, c. 1975–2000",
    paragraphs: [
      "Musicians recorded in European cities while relatives circulated inexpensive copies back home. Performers adapted local dance rhythms to sounds popular among migrant audiences. A recording made in one place did not always pass through the businesses that had financed it. Sellers could make copies for customers who lacked access to imported albums. The same technology that enlarged an audience complicated efforts to ensure that performers were paid whenever copies reached places outside the original market.",
    ],
  },
  [
    [
      "Which technology made informal duplication cheap?",
      "Cassette recording",
      [
        "Pressing shellac discs in centralized factories",
        "Broadcast transmitters without recording equipment",
        "Live performance circuits relying only on ticket sales",
      ],
      "Tapes could be copied without factory pressing, enabling small sellers and households to distribute recordings.",
      "Contextualization",
    ],
    [
      "What evidence traces circulation through migrant networks?",
      "Copies and sales tracked across diaspora markets",
      [
        "Instrument lists from one studio",
        "Concert reviews printed only in the capital",
        "Recording-session logs with no buyer information",
      ],
      "Evidence from several migrant markets can trace a network that one studio’s logs cannot describe.",
      "Claims and evidence",
    ],
    [
      "What tension accompanied expanded audiences?",
      "Performers might receive little from unofficial sales",
      [
        "Copying made every royalty easy to collect",
        "Informal exchange prevented all listening outside villages",
        "Owners of studios lost exclusive authority over live performances",
      ],
      "Unauthorized copies circulated music without necessarily becoming transactions that generated royalty payments.",
      "Historical reasoning",
    ],
    [
      "How could overseas audiences influence musical content?",
      "Artists combined inherited rhythms with styles popular abroad",
      [
        "Musicians could perform only pieces composed before migration",
        "Recording outside the region prevented contact with local traditions",
        "Sales to migrants made musical adaptation unnecessary",
      ],
      "Migration exposed musicians to audiences whose preferences could be incorporated into familiar genres.",
      "Historical reasoning",
    ],
    [
      "Why are official album totals insufficient evidence of popularity?",
      "They miss sales and exchanges outside licensed distribution",
      [
        "They count listeners who borrow every privately copied tape",
        "They reveal exactly how frequently songs were played at home",
        "They automatically incorporate receipts from all unofficial sellers",
      ],
      "Copies circulated informally, so an official sales series only counts part of the audience.",
      "Historical reasoning",
    ],
  ],
);

addSet(
  {
    id: "wh-55",
    title: "Pacific island climate diplomacy",
    intro:
      "Secondary historical account written for Preplira practice · Pacific island states, c. 1990–2015",
    paragraphs: [
      "Governments with little industrial output presented projections of saltwater entering wells and inundating farmland. Their negotiators demanded assistance from long-industrialized countries. Negotiators linked observations of coastal change to the costs of adapting farms and drinking-water systems. Highly exposed communities did not necessarily consume much fossil fuel themselves. Delegates argued that both local vulnerability and the sources of past emissions should matter when deciding how governments shared the cost of protecting settlements.",
    ],
  },
  [
    [
      "What technology can extend local observations beyond a single harbor?",
      "Satellite measurement of sea-level change",
      [
        "One well sample taken at low tide",
        "A land title survey drawn before settlement",
        "A list of electricity bills from coastal homes",
      ],
      "A satellite series measures change over wide areas and extended periods, unlike a single local reading.",
      "Contextualization",
    ],
    [
      "Which finding most directly indicates intrusion into drinking-water supplies?",
      "Rising salinity in freshwater wells",
      [
        "Changes in the area under coastal cultivation",
        "Increasing costs of repairing seawalls",
        "Higher temperatures at offshore weather stations",
      ],
      "Salt in wells directly affects drinking water even where temperature and farmland measures do not.",
      "Claims and evidence",
    ],
    [
      "Which difference underpins the appeal for financial help?",
      "Historical emissions and adaptation burdens fall unevenly",
      [
        "Identical emissions ensure equal coastal vulnerability",
        "Every exposed island financed earlier industrial growth",
        "The governments with highest exposure automatically have the largest budgets",
      ],
      "High historical emissions and high adaptation costs could be found in different countries.",
      "Historical reasoning",
    ],
    [
      "What distinction supports the delegates’ claim?",
      "Responsibility for a cause can differ from exposure to its effects",
      [
        "Only local energy consumption determines local sea levels",
        "Exposure to flooding proves high past emissions",
        "Communities with little industry have little need for local adaptation",
      ],
      "Activities in one country could affect communities whose own emissions were small.",
      "Historical reasoning",
    ],
    [
      "What evidence would strengthen a claim about farming costs specifically?",
      "Records of yield losses and expenses for relocating fields",
      [
        "An emissions inventory with no agricultural information",
        "Global sea-level averages without regional crop data",
        "A list of countries attending climate talks",
      ],
      "Records of fields, crops and resettlement costs make it possible to connect exposure to particular agricultural losses.",
      "Claims and evidence",
    ],
  ],
);

export const WORLD_HISTORY_MCQ: Partial<ApBank> = { mcq };
