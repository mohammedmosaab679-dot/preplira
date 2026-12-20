import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
/** [prompt, what earns the point, sample answer] */
type Task = [string, string, string];

function add(part: string, title: string, paragraphs: string[], tasks: Task[]) {
  const id = `hug-frq-${frq.length + 1}`;
  frq.push({
    id,
    title,
    part,
    skill: part,
    ...(paragraphs.length ? { stimulus: { id, title, paragraphs } } : {}),
    parts: tasks.map(([prompt, point, sample], i) => ({
      label: "ABCDEFG"[i]!,
      prompt,
      guide: [`1 point: ${point}`],
      sample: sample.split(" ").length >= 9 ? sample : `One acceptable answer: ${sample}`,
    })),
  });
}

const none = (title: string, tasks: Task[]) => add("No stimulus question", title, [], tasks);
const one = (title: string, text: string, tasks: Task[]) =>
  add("One stimulus question", title, [`${text} Written for Preplira practice.`], tasks);
const two = (title: string, first: string, second: string, tasks: Task[]) =>
  add(
    "Two stimulus question",
    title,
    [`Source 1: ${first}`, `Source 2: ${second} Sources invented for Preplira practice.`],
    tasks,
  );

none("The demographic transition", [
  [
    "Define the demographic transition model.",
    "A model of changing birth and death rates as societies develop.",
    "It is a model showing how birth and death rates change as a society develops.",
  ],
  [
    "Describe birth and death rates in stage 2.",
    "Death rates fall while birth rates stay high.",
    "Death rates drop quickly while birth rates remain high.",
  ],
  [
    "Explain one reason death rates fall in stage 2.",
    "Links a cause such as sanitation, medicine or food supply to fewer deaths.",
    "Cleaner water reduces disease, so fewer people, especially infants, die.",
  ],
  [
    "Explain one reason birth rates fall in stage 3.",
    "Links a cause such as education or urban life to fewer births.",
    "When women stay in school longer they marry later and have fewer children.",
  ],
  [
    "Describe one challenge of stage 4 or 5.",
    "Aging population, labor shortage or decline.",
    "A rising share of retirees must be supported by fewer workers.",
  ],
  [
    "Explain one government response to that challenge.",
    "Links a policy to the challenge.",
    "A government may admit immigrant workers to fill jobs and pay taxes.",
  ],
  [
    "Explain one limitation of the model.",
    "Ignores migration, local culture or assumes one path.",
    "It leaves out migration, which can greatly change a country’s population.",
  ],
]);
none("Kinds of regions", [
  [
    "Define a formal region.",
    "An area sharing one or more measurable traits.",
    "A formal region is an area that shares a measurable characteristic.",
  ],
  [
    "Define a functional region.",
    "An area organized around a node.",
    "A functional region is organized around a central point by flows and connections.",
  ],
  [
    "Describe one example of a functional region.",
    "A commuter zone, delivery area or broadcast area.",
    "A city’s commuting area is tied to its downtown by daily travel.",
  ],
  [
    "Define a perceptual region.",
    "An area based on people’s feelings or images.",
    "A perceptual region exists in people’s minds and has no agreed boundary.",
  ],
  [
    "Explain why perceptual region boundaries vary.",
    "People’s experiences differ.",
    "Different people hold different images of a place, so they draw different edges.",
  ],
  [
    "Explain how a change of scale can change a regional description.",
    "Variation appears or disappears.",
    "A country may look uniform, but a closer view shows very different provinces.",
  ],
  [
    "Explain one way regions help geographers.",
    "They organize information to compare places.",
    "Regions group places so patterns can be described and compared.",
  ],
]);
none("Forces on the state", [
  [
    "Define a centripetal force.",
    "A force that unifies people.",
    "A centripetal force is something that draws the people of a state together.",
  ],
  [
    "Define a centrifugal force.",
    "A force that divides people.",
    "A centrifugal force pushes groups in a state apart.",
  ],
  [
    "Describe one centripetal force.",
    "National language, symbols, education or shared history.",
    "A shared national language lets citizens communicate and identify together.",
  ],
  [
    "Describe one centrifugal force.",
    "Ethnic, religious or economic division.",
    "Large income gaps between regions can cause resentment.",
  ],
  [
    "Explain how devolution may respond to centrifugal forces.",
    "Grants autonomy that eases demands.",
    "Giving a region its own assembly can satisfy demands without independence.",
  ],
  [
    "Explain one risk of devolution.",
    "May strengthen separate identity.",
    "Regional institutions can become a platform for seeking independence.",
  ],
  [
    "Explain how a supranational organization affects sovereignty.",
    "Members give up some control.",
    "Members must follow shared rules, which limits their independent choices.",
  ],
]);
none("Intensive and extensive farming", [
  [
    "Define intensive agriculture.",
    "High inputs of labor or capital per unit of land.",
    "Intensive agriculture uses much labor or money on each hectare.",
  ],
  [
    "Define extensive agriculture.",
    "Low inputs over large areas.",
    "Extensive agriculture uses little input spread over a large area.",
  ],
  [
    "Identify one example of each.",
    "Gives a correct example of both.",
    "Market gardening is intensive, while cattle ranching is extensive.",
  ],
  [
    "Explain how land cost affects which is used.",
    "Expensive land favors intensive use.",
    "Where land is costly, farmers must earn more per hectare, so they farm intensively.",
  ],
  [
    "Explain one environmental effect of intensive farming.",
    "Links inputs to pollution or depletion.",
    "Heavy fertilizer use can wash into rivers and cause algae growth.",
  ],
  [
    "Explain one environmental effect of extensive farming.",
    "Links large areas to habitat loss or overgrazing.",
    "Grazing too many animals can strip vegetation and erode soil.",
  ],
  [
    "Explain one limit of von Thunen’s model today.",
    "Transport technology changes the pattern.",
    "Refrigeration lets perishable goods be grown far from markets.",
  ],
]);
none("Location of industry", [
  [
    "Define a weight-losing industry.",
    "The product weighs less than the inputs.",
    "A weight-losing industry makes a product lighter than its raw materials.",
  ],
  [
    "Explain where such an industry tends to locate.",
    "Near raw materials to cut transport cost.",
    "It locates near the raw material so it avoids shipping waste.",
  ],
  [
    "Define agglomeration.",
    "Clustering of firms to share benefits.",
    "Agglomeration is the clustering of businesses that benefit from being together.",
  ],
  [
    "Explain one benefit of agglomeration.",
    "Shared labor, suppliers or ideas.",
    "Firms can hire from a shared pool of skilled workers.",
  ],
  [
    "Define a footloose industry.",
    "One not tied to a particular location.",
    "A footloose industry can operate almost anywhere.",
  ],
  [
    "Explain how containerization affected industrial location.",
    "Cheaper transport allows distant production.",
    "Cheap shipping let firms make goods far from the buyers.",
  ],
  [
    "Explain one effect of deindustrialization on a region.",
    "Job loss, migration or decay.",
    "Lost factory jobs can push workers to move away and reduce tax revenue.",
  ],
]);

one(
  "Rising rents downtown",
  "Over ten years, rent in an old inner-city district rose 80 percent, many long-time residents moved out, and new cafes and renovated flats appeared.",
  [
    [
      "Identify the process shown.",
      "Gentrification.",
      "The process shown is gentrification of the inner district.",
    ],
    [
      "Describe one change to the cultural landscape.",
      "New businesses or renovated buildings.",
      "Renovated flats and cafes replace older shops and housing.",
    ],
    [
      "Explain one reason higher income residents move downtown.",
      "Access to jobs, amenities or lower purchase price.",
      "They want short commutes and lively streets near work.",
    ],
    [
      "Explain one benefit for the city.",
      "Higher tax revenue or reinvestment.",
      "Higher property values raise tax revenue for services.",
    ],
    [
      "Explain one cost for long-time residents.",
      "Displacement or loss of community.",
      "Rising rent forces families to leave neighbors and schools behind.",
    ],
    [
      "Describe one policy that could reduce displacement.",
      "Affordable housing or rent protection.",
      "The city can require some new units to be affordable.",
    ],
    [
      "Explain how this process relates to bid-rent theory.",
      "Demand for central land raises prices.",
      "As demand for central sites rises, those able to pay most outbid others.",
    ],
  ],
);
one(
  "A canal and a strait",
  "A large share of the world’s oil shipments passes through a strait only about 40 kilometers wide that lies between two states.",
  [
    [
      "Define a choke point.",
      "A narrow passage that controls movement.",
      "A choke point is a narrow route through which much traffic must pass.",
    ],
    [
      "Explain why the strait is strategically important.",
      "Trade depends on it.",
      "If it closed, oil supplies to many countries would be disrupted.",
    ],
    [
      "Define territorial waters.",
      "A belt of sea up to 12 nautical miles under state control.",
      "Territorial waters extend up to 12 nautical miles from the coast.",
    ],
    [
      "Explain how the strait’s width creates a jurisdiction issue.",
      "Territorial claims can cover the whole passage.",
      "Claims from both shores can overlap the whole channel.",
    ],
    [
      "Describe one way the bordering states could use their position.",
      "Threaten or regulate passage.",
      "A state could inspect or block ships to pressure others.",
    ],
    [
      "Explain one way importing countries could reduce the risk.",
      "Alternative routes or sources.",
      "They could build pipelines or buy from other suppliers.",
    ],
    [
      "Explain how this illustrates globalization.",
      "Distant places depend on one another.",
      "Events in one narrow passage affect prices worldwide.",
    ],
  ],
);
one(
  "A new high-yield wheat",
  "After farmers adopted high-yield wheat with fertilizer and irrigation, national output rose 90 percent while the number of small farms fell by a third.",
  [
    [
      "Identify the agricultural movement described.",
      "The Green Revolution.",
      "The description matches the Green Revolution.",
    ],
    [
      "Explain one reason output rose.",
      "Better seeds with inputs.",
      "Seeds bred to use fertilizer and water produced much more grain.",
    ],
    [
      "Explain one reason small farms declined.",
      "Inputs were too costly.",
      "Poor farmers could not afford inputs and sold their land.",
    ],
    [
      "Describe one environmental effect.",
      "Water depletion or pollution.",
      "Heavy irrigation can lower the water table.",
    ],
    [
      "Explain one effect on food security.",
      "More supply lowers risk of shortage.",
      "Greater harvests made famine less likely.",
    ],
    [
      "Explain how the change relates to Malthus.",
      "Technology raised food supply faster than he expected.",
      "Higher yields show food supply can grow faster than Malthus assumed.",
    ],
    [
      "Explain one effect on migration.",
      "Rural people move to cities.",
      "Displaced farmers often move to cities for work.",
    ],
  ],
);
one(
  "A language in decline",
  "In a mountain district, 90 percent of people over 60 speak a local language daily, compared with 15 percent of people under 20.",
  [
    [
      "Describe the pattern in the data.",
      "Use falls sharply among the young.",
      "Daily use is far lower among young people than among elders.",
    ],
    [
      "Define language endangerment.",
      "A language at risk of losing all speakers.",
      "An endangered language is at risk of no longer being spoken.",
    ],
    [
      "Explain one reason young people shift languages.",
      "School, jobs or media use another language.",
      "Schooling and work are conducted in the national language.",
    ],
    [
      "Explain the role of diffusion.",
      "Popular culture spreads the dominant language.",
      "Media spread the dominant language into remote villages.",
    ],
    [
      "Describe one cultural effect of losing the language.",
      "Loss of knowledge or identity.",
      "Stories and local knowledge may be lost with the words.",
    ],
    [
      "Describe one effort to preserve it.",
      "Schooling, media or documentation.",
      "Schools could teach lessons in the local language.",
    ],
    [
      "Explain how physical geography may have preserved it earlier.",
      "Isolation limited contact.",
      "Mountains limited outside contact, so the language survived.",
    ],
  ],
);
one(
  "A primate city",
  "Country R’s largest city has 12 million people, and its second largest has 900,000. Most ministries, banks and universities are in the largest.",
  [
    [
      "Define a primate city.",
      "A city far larger and more dominant than the next.",
      "A primate city is many times larger than the next city and dominates the country.",
    ],
    [
      "Explain how the data show this.",
      "More than twice the second city.",
      "The largest city has over thirteen times the people of the second.",
    ],
    [
      "Explain one reason such dominance develops.",
      "Colonial history or concentration of services.",
      "Colonial rulers concentrated government and trade in one port.",
    ],
    [
      "Explain one advantage.",
      "Agglomeration of services.",
      "Firms benefit from skilled workers and services in one place.",
    ],
    [
      "Explain one disadvantage.",
      "Regional inequality or congestion.",
      "Other regions receive little investment and fall behind.",
    ],
    [
      "Describe one policy to spread growth.",
      "Moving offices or incentives.",
      "The government could move ministries to another city.",
    ],
    [
      "Compare with the rank-size rule.",
      "The rule predicts a second city of about half.",
      "Under the rule the second city would have about six million people.",
    ],
  ],
);

two(
  "Migration and remittances",
  "A map shows that most emigrants from Country M move to one wealthier neighbor.",
  "A table shows remittances rose from 4 to 18 percent of Country M’s GDP in fifteen years.",
  [
    [
      "Describe the pattern in Source 1.",
      "Movement concentrated to a nearby richer state.",
      "Most emigrants move to a neighboring wealthier country.",
    ],
    [
      "Explain one reason for that destination.",
      "Distance, jobs or networks.",
      "Short distance lowers cost, and wages there are higher.",
    ],
    [
      "Describe the trend in Source 2.",
      "Remittances rose from 4 to 18 percent.",
      "Remittances grew from 4 to 18 percent of GDP.",
    ],
    [
      "Explain one benefit of remittances.",
      "Higher household income or investment.",
      "Families can pay for schooling and housing.",
    ],
    [
      "Explain one risk of this dependence.",
      "Vulnerability to the destination economy.",
      "A recession abroad could cut income at home.",
    ],
    [
      "Explain how chain migration could shape the pattern.",
      "Earlier migrants help newcomers.",
      "Relatives already there help others find work and homes.",
    ],
    [
      "Explain one limit of the sources.",
      "Do not show reasons, ages or skill levels.",
      "They do not show who leaves, such as skilled or unskilled workers.",
    ],
  ],
);
two(
  "Urban growth",
  "A satellite image pair shows a city’s built area doubling in twenty years.",
  "A report states that population grew 30 percent over the same years.",
  [
    [
      "Identify the data collection method in Source 1.",
      "Remote sensing.",
      "Source 1 uses satellite remote sensing.",
    ],
    [
      "Compare the growth in area and population.",
      "Area grew much faster than population.",
      "The built area grew far faster than the population.",
    ],
    [
      "Identify the pattern this suggests.",
      "Urban sprawl.",
      "This suggests low density urban sprawl.",
    ],
    [
      "Explain one cause of the pattern.",
      "Cars, highways or cheap edge land.",
      "Highways and cheap land encourage homes far from the center.",
    ],
    [
      "Explain one environmental consequence.",
      "Loss of farmland or more emissions.",
      "Farmland is paved and car travel raises emissions.",
    ],
    [
      "Describe one smart growth policy.",
      "Growth boundary or infill.",
      "A growth boundary can steer building into existing areas.",
    ],
    [
      "Explain one objection to that policy.",
      "Higher housing costs or limits on choice.",
      "Limiting land may raise house prices.",
    ],
  ],
);
two(
  "Farming and trade",
  "A graph shows a country’s coffee exports as 65 percent of export earnings.",
  "A second graph shows the world coffee price falling 40 percent in two years.",
  [
    [
      "Describe the information in Source 1.",
      "Coffee dominates exports.",
      "Coffee provides about two thirds of export earnings.",
    ],
    [
      "Describe the trend in Source 2.",
      "A sharp price fall.",
      "The world price fell by 40 percent in two years.",
    ],
    [
      "Explain the likely effect on the country.",
      "Lower earnings.",
      "Export income would fall sharply, hurting farmers and public budgets.",
    ],
    [
      "Explain the dependency theory view.",
      "Peripheral countries exporting raw goods are vulnerable.",
      "It argues that reliance on raw exports keeps poorer states dependent on richer buyers.",
    ],
    [
      "Describe one way to reduce vulnerability.",
      "Diversification or processing.",
      "The country could roast coffee at home and grow other crops.",
    ],
    [
      "Explain how fair trade could help farmers.",
      "Minimum or premium prices.",
      "A guaranteed minimum price cushions falls in the market.",
    ],
    [
      "Explain one limit of fair trade.",
      "Covers only part of production.",
      "Only certified producers benefit, and demand is limited.",
    ],
  ],
);
two(
  "Religion and the city",
  "A photograph description shows temple towers as the tallest structures in an old town center.",
  "A description of a newer district shows bank towers as the tallest structures.",
  [
    [
      "Define cultural landscape.",
      "Visible human imprint on the land.",
      "The cultural landscape is the visible mark people leave on a place.",
    ],
    [
      "Describe what Source 1 suggests about values.",
      "Religion was central.",
      "Religion held a central place when the town was built.",
    ],
    [
      "Describe what Source 2 suggests.",
      "Finance is central.",
      "Commerce and finance now dominate the newer district.",
    ],
    [
      "Explain one reason for the change.",
      "Economic development or globalization.",
      "Integration with the world economy brought banks and offices.",
    ],
    [
      "Explain how bid-rent relates to the towers.",
      "High land prices encourage height.",
      "Expensive central land leads builders to build upward.",
    ],
    [
      "Explain one conflict that may arise.",
      "Preservation against development.",
      "Some residents want to protect temple views from tall buildings.",
    ],
    [
      "Explain one way to manage it.",
      "Zoning or height limits.",
      "Height limits near temples can protect the old skyline.",
    ],
  ],
);
two(
  "Energy and development",
  "A table shows Country T with 40 percent of households having electricity and literacy of 55 percent.",
  "A table shows Country V with 99 percent electricity and literacy of 98 percent.",
  [
    [
      "Compare the two countries’ indicators.",
      "Country V is higher on both.",
      "Country V has far higher electricity access and literacy than Country T.",
    ],
    [
      "Identify one other measure of development.",
      "HDI, income or infant mortality.",
      "Infant mortality is another common measure of development.",
    ],
    [
      "Explain how electricity can raise literacy.",
      "Light and equipment allow study.",
      "Electric light lets children study after dark.",
    ],
    [
      "Explain one caution about concluding cause.",
      "Both may reflect income.",
      "Higher income could explain both, so one may not cause the other.",
    ],
    [
      "Describe one barrier to electrification.",
      "Cost, distance or terrain.",
      "Remote mountain villages are expensive to connect.",
    ],
    [
      "Explain how renewable energy could help.",
      "Local generation avoids long lines.",
      "Solar panels can power villages far from the grid.",
    ],
    [
      "Explain how Rostow would describe Country T.",
      "An early stage such as traditional or preconditions.",
      "He would place it in an early stage before rapid industrial growth.",
    ],
  ],
);

export const HUMAN_GEOGRAPHY_FRQ: Partial<ApBank> = { frq };
