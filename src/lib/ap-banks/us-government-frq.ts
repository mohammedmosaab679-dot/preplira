import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
/** [prompt, scoring points, sample answer] */
type Task = [string, string[], string];

function add(part: string, title: string, stimulus: string, tasks: Task[]) {
  const id = `gov-frq-${frq.length + 1}`;
  frq.push({
    id,
    title,
    part,
    skill: part,
    stimulus: { id, title, paragraphs: [stimulus] },
    parts: tasks.map(([prompt, points, sample], i) => ({
      label: tasks.length === 1 ? "Essay" : "ABCD"[i]!,
      prompt,
      guide: points.map((p) => `1 point: ${p}`),
      sample,
    })),
  });
}

const concept = (title: string, scenario: string, a: Task, b: Task, c: Task) =>
  add("Concept application", title, `${scenario} Scenario written for Preplira practice.`, [
    a,
    b,
    c,
  ]);

concept(
  "A governor resists a federal standard",
  "Congress passes a law tying part of a state’s transportation money to adoption of a new bridge inspection standard. A governor announces that the state will refuse, calling the condition federal overreach.",
  [
    "Describe a power Congress is using in the scenario.",
    ["Describes the spending power to attach conditions to grants."],
    "Congress is using its spending power by placing a condition on money it gives to states.",
  ],
  [
    "Explain how the Tenth Amendment could support the governor’s position.",
    ["Explains that powers not delegated are reserved, limiting federal commands to states."],
    "The governor can argue bridge inspection is a reserved state power and that Washington may not commandeer state choices.",
  ],
  [
    "Explain how the interaction in the scenario reflects the balance of power in federalism.",
    [
      "Explains that the national government persuades with funds while states keep the choice and bear the cost.",
    ],
    "The nation cannot simply order the change, so it bargains with money, and the state weighs lost funds against control.",
  ],
);
concept(
  "A committee holds back a bill",
  "A widely popular water safety bill is referred to a House committee. The chair, who opposes it, schedules no hearing for several months, although most House members say they would vote for it.",
  [
    "Describe a tool members could use to bring the bill to the floor.",
    ["Describes a discharge petition signed by a House majority."],
    "A discharge petition with a majority of the House can force the bill out of committee.",
  ],
  [
    "Explain how the committee system gives the chair influence in this scenario.",
    ["Explains control over hearings, markup and the agenda."],
    "The chair decides what the committee takes up, so refusing to schedule it keeps the bill from advancing.",
  ],
  [
    "Explain how public opinion could affect the chair’s decision.",
    ["Explains an electoral or leadership pressure that changes incentives."],
    "If voters and party leaders pressure the chair, fear of losing support may lead to a hearing.",
  ],
);
concept(
  "An agency writes a rule",
  "A statute directs a federal agency to set safe limits for a chemical but names no number. The agency proposes a strict limit, receives thousands of public comments, and members of the oversight committee object.",
  [
    "Describe the bureaucratic power shown in the scenario.",
    ["Describes discretionary rulemaking authority delegated by Congress."],
    "The agency is using discretion delegated by Congress to write a specific rule under a broad law.",
  ],
  [
    "Explain how Congress could check the agency’s decision.",
    ["Explains hearings, funding limits or new legislation."],
    "Congress could cut funding for enforcement or pass a law that sets a different limit.",
  ],
  [
    "Explain why Congress might give agencies this kind of discretion.",
    ["Explains expertise, time limits or the difficulty of detailed statutes."],
    "Agencies have scientific staff and can update technical standards faster than Congress.",
  ],
);
concept(
  "A president acts alone",
  "After Congress fails to pass an immigration enforcement bill, the president issues an executive order changing which cases federal agencies give priority. Several states file suit.",
  [
    "Describe the presidential power used in the scenario.",
    ["Describes an executive order directing the executive branch."],
    "The president used an executive order to direct how agencies carry out existing law.",
  ],
  [
    "Explain how the judicial branch could check the action.",
    [
      "Explains judicial review of whether the order exceeds statutory or constitutional authority.",
    ],
    "A federal court could strike down the order if it conflicts with a statute or the Constitution.",
  ],
  [
    "Explain one limit of using an executive order to make policy.",
    ["Explains that a successor can revoke it or Congress can override it by law."],
    "A later president can cancel the order, so the policy is less durable than a statute.",
  ],
);
concept(
  "A protest at city hall",
  "A city requires a permit for marches on downtown streets and denies one group a route at rush hour, offering the same route on a weekend. The group says its speech is being silenced.",
  [
    "Describe the First Amendment rights at issue.",
    ["Describes freedom of speech or assembly."],
    "The marchers are using their rights of free speech and peaceable assembly.",
  ],
  [
    "Explain the standard under which the city’s limit could be upheld.",
    ["Explains content-neutral time, place and manner rules leaving other channels open."],
    "A rule that ignores the message, serves traffic safety and leaves an alternative time can be lawful.",
  ],
  [
    "Explain how the answer would change if only groups with certain views were denied permits.",
    [
      "Explains that viewpoint discrimination draws strict scrutiny and is likely unconstitutional.",
    ],
    "Treating views differently is viewpoint discrimination and the city would likely lose.",
  ],
);

const quant = (title: string, data: string, a: Task, b: Task, c: Task, d: Task) =>
  add("Quantitative analysis", title, `${data} Invented data written for Preplira practice.`, [
    a,
    b,
    c,
    d,
  ]);

quant(
  "Voter turnout by education",
  "Turnout in one election: less than high school, 30 percent; high school, 48 percent; some college, 62 percent; college degree, 76 percent.",
  [
    "Identify the group with the highest turnout.",
    ["Identifies college degree holders."],
    "People with a college degree had the highest turnout, 76 percent.",
  ],
  [
    "Describe a pattern in the data.",
    ["Describes turnout rising with education."],
    "Turnout rises at every higher level of education.",
  ],
  [
    "Draw a conclusion about why the pattern occurs.",
    ["Gives a reason such as civic skills, information or efficacy."],
    "More education may build information and confidence that lower the cost of voting.",
  ],
  [
    "Explain how the data could affect a campaign’s strategy.",
    ["Connects the data to targeting or mobilization."],
    "A campaign may mobilize lower turnout groups who favor it, since many of them stay home.",
  ],
);
quant(
  "Party control and vetoes",
  "Vetoes per two-year Congress: unified government, 2, 3 and 1; divided government, 14, 19 and 11.",
  [
    "Identify the largest number of vetoes shown.",
    ["Identifies 19, under divided government."],
    "The largest number is 19 vetoes, during a divided government.",
  ],
  [
    "Describe the difference between the two conditions.",
    ["Describes far more vetoes under divided government."],
    "Divided government produced many more vetoes than unified government.",
  ],
  [
    "Draw a conclusion about the cause of the difference.",
    ["Explains policy disagreement between president and opposing majority."],
    "An opposing majority passes bills the president dislikes, so the president rejects more of them.",
  ],
  [
    "Explain how the veto affects bargaining between the branches.",
    ["Explains veto threats and the two-thirds override requirement."],
    "Since override needs two thirds, a veto threat pushes Congress to compromise.",
  ],
);
quant(
  "Trust in the national government",
  "Percent saying they trust the government most of the time: 1960s, 70; 1980s, 40; 2000s, 35; 2020s, 21.",
  [
    "Identify the decade with the lowest trust.",
    ["Identifies the 2020s."],
    "Trust was lowest in the 2020s at 21 percent.",
  ],
  [
    "Describe the trend.",
    ["Describes a long decline."],
    "Trust fell across the decades shown, as the information given shows.",
  ],
  [
    "Draw a conclusion about one cause of the trend.",
    ["Gives a plausible cause such as scandal, war or polarization."],
    "Scandals, unpopular wars and party conflict likely reduced confidence.",
  ],
  [
    "Explain how low trust can affect political participation.",
    ["Explains lower efficacy and turnout, or protest and outsider support."],
    "People who doubt government may vote less or turn to outsider candidates.",
  ],
);
quant(
  "Spending by outside groups",
  "Independent spending in one state’s Senate races, in millions: 2008, 4; 2012, 19; 2016, 27; 2020, 58.",
  [
    "Identify the year with the most independent spending.",
    ["Identifies 2020."],
    "Independent spending was highest in 2020 at 58 million dollars.",
  ],
  [
    "Describe the trend.",
    ["Describes steady growth."],
    "Spending rose in every election shown, as the information given shows.",
  ],
  [
    "Draw a conclusion linking the trend to a Supreme Court decision.",
    ["Links growth to Citizens United allowing independent expenditures."],
    "Citizens United protected independent spending, which helps explain the sharp growth after 2010.",
  ],
  [
    "Explain how the trend could affect candidates.",
    ["Explains reliance on or response to groups they do not control."],
    "Candidates may face attack advertisements they cannot control and must raise more to respond.",
  ],
);
quant(
  "Representation in the House",
  "Seats held by one state after three censuses: 1990, 12; 2000, 11; 2010, 9; 2020, 8. National House size stayed at 435.",
  [
    "Identify the number of seats after the 2020 census.",
    ["Identifies 8."],
    "The state held 8 seats after the 2020 census.",
  ],
  [
    "Describe the trend.",
    ["Describes a loss of seats."],
    "The state lost seats after each census shown.",
  ],
  [
    "Draw a conclusion about the state’s population.",
    ["Explains slower growth relative to other states."],
    "Its population grew more slowly than the national average, so seats moved elsewhere.",
  ],
  [
    "Explain how the change affects the state’s power in presidential elections.",
    ["Explains fewer electoral votes."],
    "Electoral votes follow congressional seats, so the state now has less weight.",
  ],
);

const scotus = (title: string, facts: string, required: string, a: Task, b: Task, c: Task) =>
  add(
    "SCOTUS case comparison",
    title,
    `${facts} This case summary was written for Preplira practice. Compare it with ${required}.`,
    [a, b, c],
  );

scotus(
  "Students and a school newspaper protest",
  "In a hypothetical case, students are suspended for wearing badges criticizing a school board vote. The school cites no disruption.",
  "Tinker v. Des Moines",
  [
    "Identify the constitutional provision common to both cases.",
    ["Identifies the First Amendment free speech clause."],
    "Both cases turn on the free speech clause of the First Amendment.",
  ],
  [
    "Explain how the facts and holding in Tinker are relevant to this case.",
    [
      "Describes the armband facts.",
      "Explains that student speech is protected absent substantial disruption.",
    ],
    "In Tinker students wore armbands to protest a war and won because nothing showed disruption; badges are similar.",
  ],
  [
    "Explain how the outcome could differ if the badges caused fights in class.",
    ["Explains that substantial disruption can justify restriction."],
    "Fights that stop instruction would let the school restrict the badges under the Tinker test.",
  ],
);
scotus(
  "Counsel for a defendant",
  "In a hypothetical case, a man charged with a felony asks for a lawyer, cannot pay, and is told the state appoints counsel only in capital cases.",
  "Gideon v. Wainwright",
  [
    "Identify the constitutional right common to both cases.",
    ["Identifies the Sixth Amendment right to counsel."],
    "Both involve the Sixth Amendment right to counsel.",
  ],
  [
    "Explain how the reasoning in Gideon applies.",
    [
      "Describes Gideon’s facts.",
      "Explains that the Fourteenth Amendment applies the right to states in felony cases.",
    ],
    "Gideon was refused a lawyer for a felony; the Court held states must provide one, so this refusal is unlawful.",
  ],
  [
    "Explain how this ruling illustrates selective incorporation.",
    ["Explains applying a Bill of Rights protection to states through due process."],
    "It applies a federal protection to state courts through the Fourteenth Amendment.",
  ],
);
scotus(
  "A state taxes a federal agency",
  "In a hypothetical case, a state places a special fee only on offices of a federal savings agency created by Congress.",
  "McCulloch v. Maryland",
  [
    "Identify the constitutional clause common to both cases.",
    ["Identifies the Supremacy Clause or the Necessary and Proper Clause."],
    "Both rest on the Supremacy Clause, as the information given shows.",
  ],
  [
    "Explain how McCulloch is relevant.",
    [
      "Describes the Maryland bank tax.",
      "Explains implied powers and that states may not tax federal instruments.",
    ],
    "Maryland taxed the national bank; the Court held Congress could create it and states could not tax it.",
  ],
  [
    "Explain what the result shows about federalism.",
    ["Explains national supremacy limits state interference."],
    "State powers cannot be used to obstruct valid national action.",
  ],
);
scotus(
  "A ban near playgrounds",
  "In a hypothetical case, Congress makes it a crime to carry a particular tool within 500 feet of a playground and states that this affects commerce, without findings.",
  "United States v. Lopez",
  [
    "Identify the constitutional clause common to both cases.",
    ["Identifies the Commerce Clause."],
    "Both concern the Commerce Clause, as the information given shows.",
  ],
  [
    "Explain how Lopez is relevant.",
    [
      "Describes the school gun possession law.",
      "Explains that noneconomic local activity lies outside the commerce power.",
    ],
    "Lopez struck down a gun-free school zone law because possession was not economic activity.",
  ],
  [
    "Explain how this limit protects the states.",
    ["Explains that general police power stays with states."],
    "It leaves local crime law to states rather than a general national police power.",
  ],
);
scotus(
  "Prayer at a public assembly",
  "In a hypothetical case, a public school principal writes a short prayer and asks students to recite it each morning, allowing them to remain silent.",
  "Engel v. Vitale",
  [
    "Identify the constitutional clause common to both cases.",
    ["Identifies the Establishment Clause."],
    "Both arise under the Establishment Clause, as the information given shows.",
  ],
  [
    "Explain how Engel is relevant.",
    [
      "Describes the state-written school prayer.",
      "Explains that voluntary participation does not save official prayer.",
    ],
    "Engel struck down a state-composed prayer even though students could abstain, so this prayer also fails.",
  ],
  [
    "Explain how the outcome would differ for a prayer a student says privately.",
    ["Explains that private student prayer is protected free exercise."],
    "A private prayer is the student’s own exercise and the school has not sponsored it.",
  ],
);

function essay(title: string, question: string, sources: string, sample: string) {
  add("Argument essay", title, question, [
    [
      `Develop an argument that takes a position. Use at least one of these foundational documents as evidence: ${sources}. Support it with a second piece of evidence, explain your reasoning, and respond to an opposing view.`,
      [
        "States a defensible claim that establishes a line of reasoning.",
        "Gives one accurate piece of evidence from a listed document relevant to the topic.",
        "Uses that evidence to support the claim.",
        "Gives a second accurate and relevant piece of evidence.",
        "Explains how the evidence supports the claim.",
        "Responds to an opposing view with refutation, concession or rebuttal.",
      ],
      sample,
    ],
  ]);
}

essay(
  "A large or a small republic",
  "Argue whether individual liberty is better protected in a large republic or in small, largely self-governing states.",
  "Federalist No. 10, Brutus No. 1, the Articles of Confederation",
  "A large republic better protects liberty. Federalist No. 10 argues that many interests make an oppressive majority hard to form, and the Fourteenth Amendment later let national courts stop state abuses. Brutus warns of distant officials, but elections, divided powers and a Bill of Rights keep them accountable.",
);
essay(
  "Presidential power",
  "Argue whether a strong, single executive is necessary for effective government.",
  "Federalist No. 70, the Constitution, Federalist No. 51",
  "A single executive is necessary but must be checked. Federalist No. 70 says energy and unity let one person act quickly and be held responsible, as in national emergencies. Critics fear abuse, yet the Senate’s consent, veto overrides and courts described by the checks in Federalist No. 51 limit it.",
);
essay(
  "Life tenure for judges",
  "Argue whether life tenure for federal judges serves democracy.",
  "Federalist No. 78, the Constitution, the Declaration of Independence",
  "Life tenure serves democracy. Federalist No. 78 explains that courts have no force or will and need independence to judge. Brown v. Board of Education shows judges protecting rights against popular pressure. Opponents call this unaccountable, but appointment, confirmation and amendment keep a democratic check.",
);
essay(
  "Where education policy belongs",
  "Argue whether the national government or the states should have more control over public education.",
  "the Constitution, Brutus No. 1, Federalist No. 10",
  "States should lead with national protection of rights. The Tenth Amendment in the Constitution leaves education to states, which can adapt and experiment. Local boards are closer to families, as Brutus argued about government generally. National action is still needed against discrimination, as Brown showed.",
);
essay(
  "Protest and democratic government",
  "Argue whether breaking a law in peaceful protest can be justified in a constitutional democracy.",
  "the Declaration of Independence, Letter from Birmingham Jail, the Constitution",
  "It can be justified when the law denies equal rights and protesters accept the penalty. The Declaration holds that government rests on consent, and King argued unjust laws may be broken openly. The 1964 Civil Rights Act followed such protest. Some say legal channels suffice, but those channels were closed to many.",
);

export const US_GOVERNMENT_FRQ: Partial<ApBank> = { frq };
