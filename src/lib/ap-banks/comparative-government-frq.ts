import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
/** [prompt, scoring points, sample answer] */
type Task = [string, string[], string];

function add(part: string, title: string, paragraphs: string[], tasks: Task[]) {
  const id = `cgov-frq-${frq.length + 1}`;
  frq.push({
    id,
    title,
    part,
    skill: part,
    ...(paragraphs.length ? { stimulus: { id, title, paragraphs } } : {}),
    parts: tasks.map(([prompt, points, sample], i) => ({
      label: "ABCDE"[i]!,
      prompt,
      guide: points.map((p) => `1 point: ${p}`),
      sample,
    })),
  });
}

/** Define a concept, describe it, explain a link: four points. */
function concept(title: string, term: string, meaning: string, how: Task, effect: Task) {
  add(
    "Conceptual analysis",
    title,
    [],
    [
      [
        `Define ${term}.`,
        [`Defines it as ${meaning}.`],
        `${term[0]!.toUpperCase()}${term.slice(1)} means ${meaning}.`,
      ],
      how,
      effect,
    ],
  );
}

concept(
  "Legitimacy and stability",
  "political legitimacy",
  "the public’s belief that a government has the right to rule",
  [
    "Describe one source of legitimacy used by a government.",
    ["Describes a source such as elections, religion, performance or tradition."],
    "Many governments draw legitimacy from competitive elections that citizens accept as fair.",
  ],
  [
    "Explain how a loss of legitimacy can affect political stability.",
    [
      "States that stability declines.",
      "Explains the mechanism, such as protest or refusal to obey.",
    ],
    "When people doubt a government’s right to rule they are more willing to protest and ignore its laws, which weakens stability.",
  ],
);
concept(
  "Civil society and the state",
  "civil society",
  "voluntary organizations that operate independently of the government",
  [
    "Describe one way a government can restrict civil society.",
    ["Describes a limit such as registration rules or funding bans."],
    "A government can require groups to register and refuse approval to critics.",
  ],
  [
    "Explain how a strong civil society can affect government accountability.",
    [
      "States that accountability increases.",
      "Explains that groups monitor officials and mobilize citizens.",
    ],
    "Independent groups gather information and organize citizens, so officials face pressure to answer for their actions.",
  ],
);
concept(
  "Devolution and unity",
  "devolution",
  "the transfer of powers from a central government to regional governments by law",
  [
    "Describe one reason a government might devolve power.",
    ["Describes a reason such as regional identity or demands for autonomy."],
    "A government may devolve power to answer demands from a region with a distinct identity.",
  ],
  [
    "Explain how devolution can affect national unity.",
    [
      "Takes a position that unity rises or falls.",
      "Explains why, such as satisfying demands or building separate institutions.",
    ],
    "Devolution can calm separatist pressure by giving regions control over local matters, although new institutions may also encourage demands for more.",
  ],
);
concept(
  "Rentier states",
  "a rentier state",
  "a state that earns much of its revenue from selling resources to outside buyers",
  [
    "Describe one economic risk for a rentier state.",
    ["Describes a risk such as price volatility or weak other industries."],
    "A fall in world prices can suddenly reduce most of the government’s income.",
  ],
  [
    "Explain how reliance on resource revenue can affect accountability.",
    ["States that accountability weakens.", "Explains that rulers depend less on taxpayers."],
    "Because rulers need little tax money from citizens, they face less pressure to answer to them.",
  ],
);
concept(
  "Judicial independence",
  "judicial independence",
  "the ability of courts to decide cases without control or punishment by other officials",
  [
    "Describe one way judicial independence can be protected.",
    ["Describes a protection such as secure tenure or an independent selection process."],
    "Judges can be given secure terms so they cannot be removed for their rulings.",
  ],
  [
    "Explain how weak judicial independence can affect the rule of law.",
    ["States that rule of law weakens.", "Explains that officials escape legal limits."],
    "If judges fear removal they will not rule against leaders, so officials can act outside the law.",
  ],
);

function quantitative(title: string, data: string, a: Task, b: Task, c: Task, d: Task) {
  add(
    "Quantitative analysis",
    title,
    [`${data} Data invented for Preplira practice.`],
    [a, b, c, d],
  );
}
const pts = (p: string) => [p];

quantitative(
  "Turnout in national elections",
  "Turnout in three countries, first election and latest election: Country A 78 percent and 62 percent; Country B 55 percent and 57 percent; Country C 41 percent and 29 percent.",
  [
    "Identify the country with the largest fall in turnout.",
    pts("Identifies Country A."),
    "Country A had the largest fall, sixteen percentage points.",
  ],
  [
    "Describe a trend in Country C.",
    pts("Describes a decline from 41 to 29 percent."),
    "Turnout in Country C fell from 41 percent to 29 percent.",
  ],
  [
    "Define political efficacy.",
    pts("Defines it as belief that participation can affect politics."),
    "Political efficacy is the belief that one’s participation can influence politics.",
  ],
  [
    "Explain how a change in efficacy could account for Country A’s data, and state one limit of that explanation.",
    [
      "Links lower efficacy to lower turnout.",
      "States a limit, such as no efficacy data being given.",
    ],
    "If citizens came to believe votes change nothing they would vote less; however, the data do not measure efficacy, so other causes are possible.",
  ],
);
quantitative(
  "Trust and media freedom",
  "Press freedom score (0 to 100, higher is freer) and share trusting national news: Country D 82 and 58 percent; Country E 45 and 49 percent; Country F 18 and 71 percent.",
  [
    "Identify the country reporting the highest trust in news.",
    pts("Identifies Country F."),
    "Country F reports the highest trust, at 71 percent.",
  ],
  [
    "Describe the relationship between the scores for Countries D and F.",
    pts("Notes that the freer Country D reports lower trust than Country F."),
    "Country D has far more press freedom than Country F but lower reported trust.",
  ],
  [
    "Define censorship.",
    pts("Defines it as official suppression or control of information."),
    "Censorship is government suppression or control of what information can be published.",
  ],
  [
    "Explain why the trust figure for Country F should be read with caution.",
    [
      "Notes that respondents may fear answering honestly or lack other sources.",
      "Links this to the low press freedom score.",
    ],
    "With a press freedom score of only 18, people may hear no criticism or fear giving it, so reported trust may overstate real confidence.",
  ],
);
quantitative(
  "Oil revenue and spending",
  "Country G, three years: oil price per barrel 90, 45, 60 dollars; oil share of government revenue 70, 52, 61 percent; social spending in billions 40, 29, 33.",
  [
    "Identify the year with the lowest social spending.",
    pts("Identifies the second year."),
    "Social spending was lowest in the second year, at 29 billion.",
  ],
  [
    "Describe the relationship between oil price and social spending.",
    pts("Notes that both fell and then partly recovered together."),
    "Social spending fell when the oil price fell and rose when it recovered.",
  ],
  [
    "Define economic diversification.",
    pts("Defines it as broadening the economy beyond one main source."),
    "Diversification means developing several sectors instead of relying on one export.",
  ],
  [
    "Explain how diversification could affect the pattern shown.",
    [
      "States spending would be less sensitive to oil prices.",
      "Explains that other revenue would cushion price falls.",
    ],
    "With tax revenue from other industries, a fall in oil prices would cut less of the budget, so spending could stay steadier.",
  ],
);
quantitative(
  "Votes and seats",
  "Vote share and seat share in one election: Party H 44 percent and 63 percent; Party J 33 percent and 30 percent; Party K 23 percent and 7 percent.",
  [
    "Identify the party that gained most from the electoral system.",
    pts("Identifies Party H."),
    "Party H gained most, with 63 percent of seats from 44 percent of votes.",
  ],
  [
    "Describe the pattern for Party K.",
    pts("Notes its seat share is far below its vote share."),
    "Party K received 23 percent of votes but only 7 percent of seats.",
  ],
  [
    "Define proportional representation.",
    pts("Defines it as allocating seats roughly according to vote share."),
    "Proportional representation gives parties seats in rough proportion to their votes.",
  ],
  [
    "Explain how the results would likely differ under proportional representation and why.",
    [
      "States seat shares would move toward vote shares.",
      "Explains that Party H would lose its majority and need partners.",
    ],
    "Seats would follow votes more closely, so Party H would fall below half and have to form a coalition.",
  ],
);
quantitative(
  "Urbanization and services",
  "Country L in 2000 and 2020: urban share of population 36 and 64 percent; urban households with piped water 81 and 68 percent.",
  [
    "Identify the change in the urban share of the population.",
    pts("Identifies a rise of 28 percentage points."),
    "The urban share rose by 28 points, from 36 to 64 percent.",
  ],
  [
    "Describe the change in access to piped water.",
    pts("Notes a fall from 81 to 68 percent of urban households."),
    "The share of urban households with piped water fell from 81 to 68 percent.",
  ],
  [
    "Define state capacity.",
    pts("Defines it as the ability of a state to carry out policies and provide services."),
    "State capacity is a government’s ability to carry out policy and deliver services.",
  ],
  [
    "Explain what the data may suggest about state capacity, with one caution.",
    [
      "Suggests services did not keep pace with migration.",
      "Notes that the number of households served may still have risen.",
    ],
    "Services appear not to have kept pace with city growth, although the number of households with water may still have increased.",
  ],
);

function comparative(
  title: string,
  concept: string,
  pair: [string, string],
  a: Task,
  b: Task,
  c: Task,
) {
  add(
    "Comparative analysis",
    title,
    [`Compare ${pair[0]} and ${pair[1]} with respect to ${concept}.`],
    [a, b, c],
  );
}

comparative(
  "Executive removal",
  "ways of removing the head of government",
  ["the United Kingdom", "Mexico"],
  [
    "Define a vote of no confidence.",
    pts("Defines it as a legislative vote that removes the government."),
    "A vote of no confidence is a legislative vote showing the government has lost support, forcing it out.",
  ],
  [
    "Describe how the head of government can lose office in each country.",
    [
      "Describes a United Kingdom route such as losing confidence or party leadership.",
      "Describes Mexico’s fixed term with removal only through exceptional procedures.",
    ],
    "A British prime minister can fall after losing Commons confidence or party leadership, while a Mexican president serves a fixed term and is hard to remove.",
  ],
  [
    "Explain why the difference affects executive accountability.",
    [
      "Links accountability to the legislature or to voters.",
      "Contrasts continuous legislative control with a fixed term.",
    ],
    "British leaders answer to lawmakers continuously, but Mexican presidents face a fixed term and cannot be removed for losing legislative support.",
  ],
);
comparative(
  "Candidate selection",
  "who may run for national office",
  ["Iran", "Nigeria"],
  [
    "Define candidate vetting.",
    pts("Defines it as screening that decides who may stand."),
    "Candidate vetting is a screening process that decides who is allowed to run.",
  ],
  [
    "Describe how candidates reach the ballot in each country.",
    [
      "Describes Iran’s Guardian Council approval.",
      "Describes Nigeria’s party nomination under electoral rules.",
    ],
    "Iranian candidates need Guardian Council approval, while Nigerian candidates are nominated by registered parties.",
  ],
  [
    "Explain how the difference affects electoral competition.",
    [
      "States competition is narrower where an unelected body screens.",
      "Uses the two cases as evidence.",
    ],
    "Iran’s unelected council can remove whole groups before voting, so competition is narrower than in Nigeria, where parties choose candidates.",
  ],
);
comparative(
  "Regional government",
  "the division of power between national and regional governments",
  ["China", "Mexico"],
  [
    "Define a federal system.",
    pts("Defines it as constitutional sharing of power between national and regional governments."),
    "A federal system divides power between national and regional governments under a constitution.",
  ],
  [
    "Describe the position of regional governments in each country.",
    [
      "Describes China’s unitary system with central control of provinces.",
      "Describes Mexico’s states with their own elected governments.",
    ],
    "China’s provinces carry out central party policy, while Mexican states elect their own governors and legislatures.",
  ],
  [
    "Explain a consequence of the difference for policy.",
    [
      "States a consequence such as variation or central uniformity.",
      "Links it to the structure in each case.",
    ],
    "Mexican states can be run by opposition parties and differ in policy, whereas China’s center can replace officials to enforce national priorities.",
  ],
);
comparative(
  "Electoral systems",
  "how legislative seats are filled",
  ["Russia", "the United Kingdom"],
  [
    "Define a single member district.",
    pts("Defines it as a district electing one representative."),
    "A single member district elects one representative, usually the candidate with most votes.",
  ],
  [
    "Describe the system used for the lower house in each country.",
    ["Describes Russia’s mixed system.", "Describes the United Kingdom’s plurality districts."],
    "Russia’s Duma combines party lists with districts, while the Commons uses plurality districts only.",
  ],
  [
    "Explain one effect of the difference on parties.",
    ["States an effect on party representation.", "Explains it using the rules."],
    "Lists give Russian parties above the threshold seats from national support, while British small parties need local pluralities.",
  ],
);
comparative(
  "Economic reform",
  "the government’s role after market reform",
  ["China", "Mexico"],
  [
    "Define economic liberalization.",
    pts("Defines it as reducing state control over markets and trade."),
    "Economic liberalization means reducing government control over markets and trade.",
  ],
  [
    "Describe one reform in each country.",
    [
      "Describes a Chinese reform such as special economic zones.",
      "Describes a Mexican reform such as joining NAFTA or privatization.",
    ],
    "China opened special economic zones, and Mexico joined NAFTA and sold many state firms.",
  ],
  [
    "Explain how political change differed alongside the reforms.",
    [
      "Notes Mexico democratized while China kept one-party rule.",
      "Explains that markets do not automatically bring democracy.",
    ],
    "Mexico moved to competitive elections while China kept party control, showing that open markets need not produce democracy.",
  ],
);

function essay(prompt: string, title: string, lines: string) {
  add(
    "Argument essay",
    title,
    [prompt],
    [
      [
        "State a claim that answers the question.",
        ["A defensible claim with a line of reasoning."],
        `${lines} This is my claim and its reason.`,
      ],
      [
        "Support the claim with two pieces of evidence from course countries.",
        [
          "First accurate, relevant piece of evidence.",
          "Second accurate, relevant piece of evidence.",
        ],
        "First, the United Kingdom shows how institutions work in practice; second, Nigeria or China gives a contrasting case that supports the same reasoning.",
      ],
      [
        "Explain how the evidence supports the claim, and respond to an opposing view.",
        [
          "Explains the link between evidence and claim.",
          "Rebuts or concedes an alternative view with reasoning.",
        ],
        "The evidence shows the mechanism at work. Some argue the opposite, but their case depends on conditions that rarely hold.",
      ],
    ],
  );
}

essay(
  "Do elections strengthen the legitimacy of authoritarian regimes? Use one or more course countries.",
  "Elections without competition",
  "Managed elections give only limited legitimacy.",
);
essay(
  "Is a federal system better than a unitary system at managing ethnic diversity?",
  "Federalism and diversity",
  "Federalism manages diversity better when regions hold real power.",
);
essay(
  "Does economic liberalization lead to democratization?",
  "Markets and democracy",
  "Liberalization does not by itself produce democracy.",
);
essay(
  "Are parliamentary systems more effective than presidential systems at making policy?",
  "Effective government",
  "Parliamentary systems usually pass policy more readily.",
);
essay(
  "Is civil society necessary for a government to be held accountable?",
  "Civil society and accountability",
  "Civil society is necessary though not sufficient for accountability.",
);

export const COMPARATIVE_GOVERNMENT_FRQ: Partial<ApBank> = { frq };
