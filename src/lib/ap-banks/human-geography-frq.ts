import type { ApBank, ApFrq, ApFrqPart } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/*
 * AP Human Geography free response in the formats of the exam: a question with no stimulus,
 * a question with one stimulus (a table, map description, or model), and a question with two
 * stimuli. Data are invented for Preplira practice and every place is fictional or generalized.
 */

type Part = [prompt: string, guide: string, sample: string];

const mkParts = (parts: Part[]): ApFrqPart[] =>
  parts.map(([prompt, guide, sample], i) => ({
    label: String.fromCharCode(65 + i),
    prompt,
    guide: [`1 point: ${guide}`],
    sample,
  }));

function q(
  id: string,
  skill: string,
  title: string,
  intro: string,
  parts: Part[],
  stimulus?: Omit<TrackPassage, "id">,
): ApFrq {
  return {
    id: `hg-frq-${id}`,
    skill,
    title,
    intro,
    ...(stimulus ? { stimulus: { id: `hg-frq-${id}`, ...stimulus } } : {}),
    parts: mkParts(parts),
  };
}

const NO_STIM: ApFrq[] = [
  q(
    "ns-diffusion",
    "Cultural patterns",
    "Diffusion of a popular sport",
    "A sport that began in one city has spread across the world over the last century. Leagues now exist on every continent, and professional players move between countries to play.",
    [
      [
        "Define the term relocation diffusion.",
        "Defines relocation diffusion as the spread of a trait as people physically move from one place to another.",
        "Relocation diffusion occurs when people physically move and carry a cultural trait to a new place.",
      ],
      [
        "Describe one way in which the movement of professional players is an example of relocation diffusion.",
        "Describes players carrying the sport’s techniques or style to new places where they play or coach.",
        "Players who move to another country bring their training methods and playing style to local teams, which spreads the sport.",
      ],
      [
        "Explain one way in which television and the internet have accelerated the diffusion of the sport.",
        "Explains that media allow information and images to travel quickly, increasing exposure and interest.",
        "Broadcasts let people anywhere watch matches, which creates fans quickly without anyone having to move.",
      ],
      [
        "Explain how the sport could be an example of hierarchical diffusion.",
        "Explains that adoption started with elites, large cities or powerful groups and then moved down to others.",
        "If wealthy clubs in large cities adopted the sport first and smaller towns followed, the spread would be hierarchical.",
      ],
      [
        "Describe one way in which a local culture might adapt the sport to local traditions.",
        "Describes a local modification such as rules, uniforms, or celebrations.",
        "A country could add local music and ceremonies to match days, blending the sport with its own traditions.",
      ],
      [
        "Explain one way in which the global spread of the sport could threaten local cultural practices.",
        "Explains that popular sports can displace traditional games and reduce cultural diversity.",
        "Children may play the global sport rather than a traditional local game, which can cause the old game to disappear.",
      ],
      [
        "Explain how the concept of time-space compression helps account for the spread of the sport.",
        "Explains that improved transport and communication reduce travel time between places.",
        "Air travel and instant communication shorten the time needed to move players and ideas between distant places.",
      ],
    ],
  ),
  q(
    "ns-agriculture",
    "Agriculture and rural land use",
    "Changes in farming after mechanization",
    "In a farming region, the number of farms fell by half over forty years while the average farm size tripled. Output per hectare rose, and many rural villages lost population.",
    [
      [
        "Identify one technological change that could explain the rise in output per hectare.",
        "Identifies a technology such as tractors, high-yield seeds, fertilizers, or irrigation.",
        "The use of tractors and chemical fertilizers can explain the rise in output.",
      ],
      [
        "Describe one economic reason why the average farm size increased.",
        "Describes economies of scale or consolidation as farmers buy or rent land to cover the cost of machinery.",
        "Expensive machines are cheaper per hectare on larger farms, so farmers expand to spread costs over more land.",
      ],
      [
        "Explain one social consequence for rural villages of the decline in the number of farms.",
        "Explains population decline, closing of schools and services, or aging of the population.",
        "As families leave, schools and shops close, and the remaining population gets older.",
      ],
      [
        "Explain one environmental problem associated with the intensive use of fertilizers and irrigation.",
        "Explains pollution of water or depletion of groundwater.",
        "Fertilizer runoff pollutes streams and heavy irrigation can lower groundwater levels.",
      ],
      [
        "Describe the role of agribusiness in the changes in the farming region.",
        "Describes large firms that control seeds, processing, and distribution and contract with farmers.",
        "Large companies buy farm output and supply inputs under contract, which favors big farms.",
      ],
      [
        "Explain how the commodity chain of one food product links the farm to consumers in a distant city.",
        "Explains steps such as processing, transport, and retail linking producers to consumers.",
        "Grain is harvested, processed in a mill, shipped by rail, and sold in grocery stores in the city.",
      ],
      [
        "Describe one policy that could help small farmers remain competitive.",
        "Describes a plausible policy such as cooperatives, fair trade, microcredit, or subsidies.",
        "A cooperative lets small farmers share machinery and bargain for better prices.",
      ],
    ],
  ),
  q(
    "ns-political",
    "Political organization of space",
    "A divided region within a state",
    "A region within a country has its own language and a strong sense of separate identity. Its leaders have asked for greater control over taxes and education, and a minority has called for independence. The national government fears that granting these powers will encourage other regions to ask for the same.",
    [
      [
        "Define the term devolution.",
        "Defines devolution as the transfer of power from a central government to regional governments.",
        "Devolution is the process in which a central government gives some of its power to regional governments.",
      ],
      [
        "Identify one centrifugal force at work in the scenario.",
        "Identifies a force such as a separate language, a distinct identity, or disputes over taxes.",
        "The region’s distinct language is a centrifugal force that pulls it away from the national identity.",
      ],
      [
        "Explain one way in which a national government could use a centripetal force to hold the country together.",
        "Explains use of a national symbol, shared education, infrastructure, or sports to promote unity.",
        "A government could build national roads and promote a common school curriculum that creates a shared identity.",
      ],
      [
        "Describe one advantage of a federal system for a country with distinct regions.",
        "Describes that federalism lets regions control local matters while remaining part of one state.",
        "A federal system lets the region manage education in its own language while staying part of the country.",
      ],
      [
        "Explain how a supranational organization could influence the region’s demands.",
        "Explains that membership in a larger economic or political group could make independence less costly or more attractive.",
        "In a union with open trade, a small region could remain connected to markets, which may increase support for independence.",
      ],
      [
        "Describe one way in which a stateless nation differs from a nation-state.",
        "Describes that a stateless nation lacks its own state, while a nation-state has a nation with its own country.",
        "A stateless nation has a shared identity but no country of its own, while a nation-state does.",
      ],
      [
        "Explain how gerrymandering could be used to limit the region’s political representation.",
        "Explains drawing district lines to dilute the region’s votes.",
        "Mapmakers could split the region among several districts so that its voters are a minority in each.",
      ],
    ],
  ),
  q(
    "ns-urban",
    "Cities and urban land use",
    "Growth of a city’s edge",
    "A mid-sized city has expanded rapidly over thirty years, spreading onto former farmland. Residents of new suburbs commute by car, and the city’s downtown has lost many retail stores.",
    [
      [
        "Define the term urban sprawl.",
        "Defines urban sprawl as the spread of low-density development outward from a city onto surrounding land.",
        "Urban sprawl is low-density development that spreads out from a city onto surrounding land.",
      ],
      [
        "Describe one factor that contributed to the suburban growth around the city.",
        "Describes automobiles, highways, mortgage policies, or the wish for larger homes.",
        "Highways and car ownership made it possible for families to live far from their jobs.",
      ],
      [
        "Explain one economic effect of the loss of retail stores in the downtown.",
        "Explains lower tax revenue, vacant buildings, or the loss of jobs downtown.",
        "Vacant stores reduce property tax revenue, which leaves the city with less money for services.",
      ],
      [
        "Explain one environmental problem associated with sprawl.",
        "Explains loss of farmland, more air pollution, or more runoff from paved surfaces.",
        "Longer commutes in cars raise air pollution and greenhouse gas emissions.",
      ],
      [
        "Describe one policy that a city could use to limit sprawl.",
        "Describes a greenbelt, zoning for density, urban growth boundary, or transit investment.",
        "The city could draw an urban growth boundary that prevents development beyond a set limit.",
      ],
      [
        "Explain how mixed-use development could reduce the need for commuting.",
        "Explains that housing, shops, and offices near one another shorten trips and allow walking or transit.",
        "If people live near shops and workplaces, they can walk or take transit instead of driving.",
      ],
      [
        "Explain one social issue that could arise as the downtown revives and housing costs rise.",
        "Explains gentrification and displacement of low-income residents.",
        "Rising rents could force long-time low-income residents out of the neighborhood.",
      ],
    ],
  ),
  q(
    "ns-industry",
    "Industrial and economic development",
    "A factory leaves town",
    "A textile town grew around a large factory that employed most local residents. After trade barriers fell, the company moved production to a country where labor costs are lower. The town’s population has declined and many buildings are empty.",
    [
      [
        "Define the term deindustrialization.",
        "Defines deindustrialization as the decline of manufacturing in a region, with loss of factory jobs.",
        "Deindustrialization is the decline of a region’s manufacturing industry and loss of factory jobs.",
      ],
      [
        "Identify one factor that explains why the company moved production abroad.",
        "Identifies lower wages, fewer regulations, tax incentives, or access to new markets.",
        "Lower wages abroad reduced the company’s production costs.",
      ],
      [
        "Explain one effect of the factory’s closing on the town’s economy.",
        "Explains unemployment, reduced spending, or lower tax revenue.",
        "Workers lost their jobs and spent less in local shops, which caused other businesses to close.",
      ],
      [
        "Describe one way in which the new location benefits from the factory.",
        "Describes jobs, investment, or skills development in the new location.",
        "The new country gains jobs and income from the factory’s operations.",
      ],
      [
        "Explain one criticism of the working conditions in factories located in low-wage regions.",
        "Explains concerns such as low pay, long hours, or weak safety standards.",
        "Critics argue that workers may face long hours and unsafe conditions because regulations are weak.",
      ],
      [
        "Describe one strategy the town could use to diversify its economy.",
        "Describes retraining, developing services, or attracting new industries.",
        "The town could retrain workers for service jobs and attract new firms with tax incentives.",
      ],
      [
        "Explain how containerization has made it easier for firms to locate production far from consumers.",
        "Explains that containers lower shipping costs and speed global supply chains.",
        "Containers reduce the cost and time of shipping, so factories can be in one place and customers in another.",
      ],
    ],
  ),
  q(
    "ns-population",
    "Population and migration",
    "A country with a low fertility rate",
    "A wealthy country has had a total fertility rate well below the replacement level for thirty years. Its government is concerned about the number of workers who will support a growing number of retirees.",
    [
      [
        "Define the term total fertility rate.",
        "Defines the total fertility rate as the average number of children a woman is expected to have in her lifetime.",
        "The total fertility rate is the average number of children a woman is expected to bear over her lifetime.",
      ],
      [
        "Identify one social or economic factor that may explain the low fertility rate.",
        "Identifies factors such as women’s education and employment, the cost of raising children, urbanization, or access to contraception.",
        "Greater education and job opportunities for women lead many to have fewer children.",
      ],
      [
        "Describe one consequence of a low fertility rate for the country’s population structure.",
        "Describes an aging population and a rising dependency ratio.",
        "The population ages, with more elderly people relative to working adults.",
      ],
      [
        "Describe one pronatalist policy the government could adopt.",
        "Describes paid parental leave, child allowances, or subsidized child care.",
        "The government could offer paid parental leave and cash payments to families that have children.",
      ],
      [
        "Explain how immigration could help to address the government’s concern.",
        "Explains that immigrants are often working-age and can support the workforce and tax base.",
        "Young immigrants add to the working-age population, which can help pay for the retirees.",
      ],
      [
        "Explain one challenge of relying on immigration to offset a shrinking workforce.",
        "Explains social tension, integration needs, or political opposition.",
        "Some residents may oppose immigration, and the government must provide services to help newcomers integrate.",
      ],
      [
        "Explain how this country’s situation illustrates a stage of the demographic transition model.",
        "Explains that low birth and death rates with low or negative growth are typical of Stage 4 or 5.",
        "Low birth and death rates with very slow growth match Stage 4, or possibly Stage 5, of the model.",
      ],
    ],
  ),
];

const ONE_STIM: ApFrq[] = [
  q(
    "os-land-use",
    "Agriculture and rural land use",
    "Land use rings around a market city",
    "Use the table, which shows land use at several distances from a market city on a flat plain with uniform soil, to answer the questions.",
    [
      [
        "Identify the model that explains the pattern of land use shown in the table.",
        "Identifies the von Thünen model.",
        "The pattern is explained by the von Thünen model.",
      ],
      [
        "Using the table, describe the relationship between distance from the city and the intensity of land use.",
        "Describes that land use is more intensive near the city and less intensive farther away.",
        "Land use is most intensive near the city, with dairy and vegetables, and becomes extensive with ranching far away.",
      ],
      [
        "Explain why vegetables are grown nearer the city than wheat.",
        "Explains that vegetables are perishable and costly to transport and justify higher land rent.",
        "Vegetables spoil quickly and are costly to move, so they are grown near the market where land is costly but sales are fast.",
      ],
      [
        "Explain why ranching occurs at the greatest distance from the city.",
        "Explains that ranching needs much land and has a low value per hectare, so it can afford low land rent.",
        "Ranching needs large areas but earns little per hectare, so it locates where land is cheap, far from the city.",
      ],
      [
        "Describe one way in which the construction of a railroad toward the city would change the pattern shown.",
        "Describes lower transport cost causing each ring to move outward or expand.",
        "A railroad reduces the cost of moving goods, so crops such as dairy could be produced farther from the city.",
      ],
      [
        "Explain one limitation of the model when applied to modern agriculture.",
        "Explains limitations such as refrigeration, global trade, and diverse soils.",
        "Refrigeration and fast transport allow perishable goods to travel long distances, so location matters less.",
      ],
      [
        "Describe one way in which a farmer could respond to rising land rent near the city.",
        "Describes intensifying production, changing crops, or selling land for development.",
        "A farmer could switch to a higher-value crop or sell the land to developers.",
      ],
    ],
    {
      title: "Land use by distance from a market city (invented data for Preplira practice)",
      table: {
        caption: "Main activity and land rent by distance",
        headers: ["Distance from city (km)", "Main activity", "Land rent (index)"],
        rows: [
          ["0–10", "Vegetables and dairy", "100"],
          ["10–40", "Wheat and other grains", "55"],
          ["40–90", "Grazing of livestock", "20"],
          ["Over 90", "Ranching on open range", "5"],
        ],
      },
    },
  ),
  q(
    "os-pyramid",
    "Population and migration",
    "Two population structures",
    "Use the table, which shows the age structure of two countries, to answer the questions.",
    [
      [
        "Identify the age group that makes up the largest share of the population in Country E.",
        "Identifies ages 0–14 (40 percent).",
        "In Country E the largest group is the age group 0–14, at 40 percent.",
      ],
      [
        "Describe one difference in the age structures of the two countries.",
        "Describes that Country E is young and Country F has a larger share of older people.",
        "Country E has many children, while Country F has a much larger share of people over 65.",
      ],
      [
        "Explain one challenge that Country E is likely to face because of its age structure.",
        "Explains pressure for schools, jobs, and services for a young population.",
        "A large child population requires many schools and later many jobs.",
      ],
      [
        "Explain one challenge that Country F is likely to face because of its age structure.",
        "Explains pension costs, health care, or labor shortages.",
        "A large elderly population increases pension and health care costs while fewer workers pay taxes.",
      ],
      [
        "Identify the stage of the demographic transition that is most likely for Country E and explain why.",
        "Identifies Stage 2 (or early Stage 3) and explains high birth rate and falling death rate.",
        "Country E is likely in Stage 2, since its young population shows high birth rates with falling death rates.",
      ],
      [
        "Describe one policy that Country F could adopt in response to its age structure.",
        "Describes pronatalist policies, raising retirement age, or encouraging immigration.",
        "Country F could raise the retirement age or encourage immigration to increase the workforce.",
      ],
      [
        "Explain how the role of women’s education could change the future age structure of Country E.",
        "Explains that education lowers fertility and so reduces the share of children.",
        "As women gain education, they tend to have fewer children, which will reduce the share of the population that is young.",
      ],
    ],
    {
      title: "Age structure of two countries (invented data for Preplira practice)",
      table: {
        caption: "Percent of the population in each age group",
        headers: ["Age group", "Country E", "Country F"],
        rows: [
          ["0–14", "40", "14"],
          ["15–64", "56", "61"],
          ["65 and over", "4", "25"],
        ],
      },
    },
  ),
  q(
    "os-gdp",
    "Industrial and economic development",
    "Economic sectors in three countries",
    "Use the table, which shows the share of workers in each sector of the economy in three countries, to answer the questions.",
    [
      [
        "Identify the country with the largest share of workers in the primary sector.",
        "Identifies Country X (62 percent).",
        "Country X has the largest share, at 62 percent.",
      ],
      [
        "Describe the pattern shown in the table as the economy becomes more developed.",
        "Describes that the primary share falls and the tertiary share rises with development.",
        "As countries develop, the share of workers in agriculture falls and the share in services grows.",
      ],
      [
        "Explain one reason why Country Z has a large share of workers in the tertiary sector.",
        "Explains mechanization, productivity, and demand for services in a wealthy economy.",
        "Mechanized farming and factories need fewer workers, and wealthy consumers demand services, so many work in the tertiary sector.",
      ],
      [
        "Identify the country that is most likely to be a recipient of offshored manufacturing and explain why.",
        "Identifies Country Y and explains a growing secondary sector and lower wages.",
        "Country Y is most likely, since its secondary sector is growing and wages are lower than in Country Z.",
      ],
      [
        "Describe one challenge that Country X could face in trying to develop.",
        "Describes limited capital, low productivity, poor infrastructure, or dependence on commodity prices.",
        "Country X depends on farming, which has low productivity and exposes workers to price changes.",
      ],
      [
        "Explain how a country could use microfinance to help to develop the primary sector.",
        "Explains small loans for tools, seeds, or equipment that raise income.",
        "Small loans let farmers buy seeds and tools, which raises their incomes.",
      ],
      [
        "Explain one way in which the Green Revolution could change the share of primary workers in Country X.",
        "Explains that higher yields and mechanization reduce the number of workers needed.",
        "Higher yields and machines mean fewer workers are needed on farms, so the primary share declines.",
      ],
    ],
    {
      title: "Share of workers by economic sector (invented data for Preplira practice)",
      table: {
        caption: "Percent of the workforce",
        headers: ["Sector", "Country X", "Country Y", "Country Z"],
        rows: [
          ["Primary", "62", "25", "2"],
          ["Secondary", "10", "35", "20"],
          ["Tertiary", "28", "40", "78"],
        ],
      },
    },
  ),
  q(
    "os-language",
    "Cultural patterns",
    "Languages in a border region",
    "Use the table, which shows the languages spoken at home in a fictional border region, to answer the questions.",
    [
      [
        "Identify the most widely spoken language in the region.",
        "Identifies Kalen (48 percent).",
        "The most widely spoken language is Kalen, at 48 percent.",
      ],
      [
        "Describe one way in which the table shows that the region is multilingual.",
        "Describes that several languages each have substantial shares of speakers.",
        "Three languages are each spoken by a significant share of residents, so the region has several languages.",
      ],
      [
        "Explain one reason why a lingua franca might be useful in the region.",
        "Explains that it lets speakers of different languages trade and communicate.",
        "A shared language lets merchants and officials who speak different languages communicate.",
      ],
      [
        "Explain one reason why Dorish, spoken by 7 percent, might be at risk of extinction.",
        "Explains that few speakers, pressure from dominant languages, and loss of use by the young threaten it.",
        "With only 7 percent speakers and pressure to use dominant languages in school and work, young people may stop speaking it.",
      ],
      [
        "Describe one policy that a government could use to protect a minority language.",
        "Describes education in the language, official recognition, or media in the language.",
        "The government could offer schooling and radio broadcasts in the minority language.",
      ],
      [
        "Explain how an international border might cause the languages to be spoken on both sides.",
        "Explains that borders drawn through language areas divide speakers or that migration crosses borders.",
        "A border that cuts through a language area leaves speakers of the same language in two countries.",
      ],
      [
        "Explain one way in which language is an important part of ethnic identity.",
        "Explains that language carries traditions and creates a sense of belonging.",
        "Language passes on traditions and stories, which gives members of a group a shared identity.",
      ],
    ],
    {
      title: "Languages spoken at home in a border region (invented data for Preplira practice)",
      table: {
        caption: "Percent of residents",
        headers: ["Language", "Percent of residents"],
        rows: [
          ["Kalen", "48"],
          ["Murish", "31"],
          ["Tavi", "14"],
          ["Dorish", "7"],
        ],
      },
    },
  ),
];

const TWO_STIM: ApFrq[] = [
  q(
    "ts-city-model",
    "Cities and urban land use",
    "Two models of a city’s structure",
    "Two descriptions of a city’s land use are given. Model 1: from the center, there is a central business district, then a ring of industry and older housing, then rings of working-class, middle-class, and high-income housing. Model 2: land uses extend outward from the center in wedges along rail lines and roads, with industry along the railroad and high-income housing in a wedge on high ground away from industry.",
    [
      [
        "Identify the model described as Model 1.",
        "Identifies the concentric zone model.",
        "Model 1 is the concentric zone model, with rings around the center.",
      ],
      [
        "Identify the model described as Model 2.",
        "Identifies the sector model.",
        "Model 2 is the sector model, with wedges along transport routes.",
      ],
      [
        "Explain one reason why housing quality in Model 1 improves with distance from the center.",
        "Explains that older housing and industry near the center lead wealthier residents to move outward.",
        "Wealthy residents move away from noise and pollution near the center, so higher-income housing lies farther out.",
      ],
      [
        "Explain how transportation influences the pattern in Model 2.",
        "Explains that routes shape growth in wedges and attract industry.",
        "Rail lines and roads attract industry and growth along them, forming wedges.",
      ],
      [
        "Describe one difference between the two models.",
        "Describes rings versus wedges.",
        "Model 1 shows rings around the center, while Model 2 shows wedges that follow transportation routes.",
      ],
      [
        "Explain one reason why neither model fully describes cities in developing countries.",
        "Explains informal settlements, different histories, or colonial layouts.",
        "Many cities in developing countries have informal settlements on the edges, which the models do not include.",
      ],
      [
        "Describe a third model that accounts for secondary business centers and explain what it adds.",
        "Describes the multiple nuclei model with several centers of activity.",
        "The multiple nuclei model has several centers, such as an airport or mall, which reflects the rise of suburbs.",
      ],
    ],
  ),
  q(
    "ts-demographic",
    "Population and migration",
    "Vital rates and age structure",
    "A country’s crude birth rate fell from 44 to 12 per 1,000 between 1950 and 2020, while its crude death rate fell from 28 to 8 per 1,000. In 1950, 41 percent of the population was under age 15 and 3 percent was over age 65. In 2020, 16 percent was under age 15 and 21 percent was over age 65.",
    [
      [
        "Calculate the rate of natural increase in 1950 and in 2020.",
        "Gives 16 per 1,000 (1.6 percent) in 1950 and 4 per 1,000 (0.4 percent) in 2020.",
        "In 1950 it was 44 minus 28, or 16 per 1,000. In 2020 it was 12 minus 8, or 4 per 1,000.",
      ],
      [
        "Identify the stage of the demographic transition that best describes the country in 1950.",
        "Identifies Stage 2.",
        "In 1950 the country was in Stage 2, with a high birth rate and a falling death rate.",
      ],
      [
        "Explain one reason for the decline in the death rate.",
        "Explains improvements in health care, sanitation, or food supply.",
        "Better sanitation and medical care reduced deaths from infectious disease.",
      ],
      [
        "Explain one reason for the decline in the birth rate.",
        "Explains women’s education, urbanization, or contraception.",
        "More women received education and entered the workforce, so they had fewer children.",
      ],
      [
        "Describe one change in the population pyramid between 1950 and 2020.",
        "Describes a narrower base and a wider top.",
        "The base of the pyramid became narrower and the top wider as the population aged.",
      ],
      [
        "Explain one challenge created by the change in the country’s age structure.",
        "Explains costs of pensions and health care or a shrinking labor force.",
        "A larger elderly share raises costs for pensions and health care while fewer workers pay taxes.",
      ],
      [
        "Describe one policy to respond to the challenge identified in part F.",
        "Describes raising retirement age, pronatalist policy, or immigration.",
        "The government could raise the retirement age or welcome working-age immigrants.",
      ],
    ],
  ),
  q(
    "ts-borders",
    "Political organization of space",
    "A river boundary and a language border",
    "Two states, Arden and Brel, share a boundary that follows the middle of a river. Along the river, the farms on both banks are owned by people who speak the same language and have family ties on both sides. Arden recently built a dam upstream that reduces water flow to Brel’s farms, and Brel’s government has threatened to bring the dispute to an international court.",
    [
      [
        "Identify the type of boundary that follows the river.",
        "Identifies a physical (natural) boundary.",
        "The boundary is a physical, or natural, boundary.",
      ],
      [
        "Explain one way in which a river boundary could cause conflict between states.",
        "Explains disputes over water use, shifting channels, or access.",
        "States may argue about how to share water or where the border lies when the river’s channel moves.",
      ],
      [
        "Explain how the shared language on both banks could weaken the boundary’s effect on the local population.",
        "Explains cultural ties and cross-border interaction.",
        "Shared language and family ties lead people to cross the river and interact, so the boundary divides them less.",
      ],
      [
        "Describe one way an international organization could help to settle the dispute.",
        "Describes mediation, a court, or a treaty on water sharing.",
        "A court or mediator could help the states agree on how much water each receives.",
      ],
      [
        "Identify and define the term for a claim by a state to a neighbor’s land based on shared ethnicity.",
        "Identifies irredentism and defines it correctly.",
        "Irredentism is a state’s claim to land in another state because people there share its ethnicity.",
      ],
      [
        "Explain how the dam illustrates the concept of sovereignty and its limits.",
        "Explains that states control their territory but their actions can affect neighbors.",
        "Arden may build on its land, but the dam affects Brel, which shows that sovereignty is limited by shared resources.",
      ],
      [
        "Describe one way the dispute could be reduced through supranational cooperation.",
        "Describes shared management agreements within a regional organization.",
        "A regional organization could set rules for water use that both states accept.",
      ],
    ],
  ),
  q(
    "ts-development",
    "Industrial and economic development",
    "Two views of a country’s development",
    "Statement 1: A country’s development proceeds through a series of stages, each following the one before it, beginning with traditional society and ending with high mass consumption. Statement 2: Wealthy countries have remained wealthy by obtaining cheap raw materials and labor from poorer countries, which stay poor as a result. A country currently exports mainly coffee and imports manufactured goods.",
    [
      [
        "Identify the theory that is described in Statement 1.",
        "Identifies Rostow’s stages of economic growth.",
        "Statement 1 describes Rostow’s stages of economic growth.",
      ],
      [
        "Identify the theory that is described in Statement 2.",
        "Identifies dependency theory (or world-systems theory).",
        "Statement 2 describes dependency theory, in which poor countries stay poor.",
      ],
      [
        "Using Statement 2, explain one reason why a country that exports mostly coffee may remain poor.",
        "Explains price volatility and low value of raw materials.",
        "Coffee prices swing and raw materials earn less than manufactured goods, so the country has difficulty building wealth.",
      ],
      [
        "Describe one criticism of the theory in Statement 1.",
        "Describes that it assumes a single path and ignores the global context.",
        "It assumes all countries follow one path and ignores that colonial history shapes their options.",
      ],
      [
        "Describe one strategy that the country could use to diversify its economy.",
        "Describes processing coffee at home, developing manufacturing, or tourism.",
        "The country could roast and package coffee at home to earn more from each bean.",
      ],
      [
        "Explain how fair trade certification could benefit coffee farmers.",
        "Explains guaranteed minimum prices and better conditions.",
        "Fair trade pays farmers a minimum price, which protects them when market prices fall.",
      ],
      [
        "Explain one way in which the Human Development Index shows development differently than GDP per capita.",
        "Explains that HDI includes health and education as well as income.",
        "HDI adds life expectancy and education to income, so it shows well-being that income does not.",
      ],
    ],
  ),
];

export const HUMAN_GEOGRAPHY_FRQ: Partial<ApBank> = {
  frq: [...NO_STIM, ...ONE_STIM, ...TWO_STIM],
};
