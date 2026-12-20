import type { ApBank, ApFrq, ApFrqPart } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/*
 * AP U.S. Government and Politics free response, in the four formats of the exam: concept
 * application (3 points), quantitative analysis (4), Supreme Court case comparison (5) and the
 * argument essay (6). Scenarios and data are written for Preplira practice and the numbers are
 * invented. Required cases are summarized in the prompts; non-required cases are described in a
 * sentence or two so that students are not asked to recall them.
 */

const pt = (text: string) => `1 point: ${text}`;

type Part = [prompt: string, guide: string, sample: string];

const mkParts = (parts: Part[]): ApFrqPart[] =>
  parts.map(([prompt, guide, sample], i) => ({
    label: String.fromCharCode(65 + i),
    prompt,
    guide: [pt(guide)],
    sample,
  }));

function concept(id: string, title: string, scenario: string, parts: Part[]): ApFrq {
  return {
    id: `gov-frq-${id}`,
    skill: "Concept application",
    title,
    intro: scenario,
    parts: mkParts(parts),
  };
}

function quant(
  id: string,
  title: string,
  table: NonNullable<TrackPassage["table"]>,
  parts: Part[],
  intro?: string,
): ApFrq {
  return {
    id: `gov-frq-${id}`,
    skill: "Quantitative analysis",
    title,
    stimulus: {
      id: `gov-frq-${id}`,
      title,
      intro: "Data written for Preplira practice; the numbers are invented.",
      table,
    },
    ...(intro ? { intro } : {}),
    parts: mkParts(parts),
  };
}

function scotus(id: string, title: string, intro: string, parts: Part[]): ApFrq {
  return {
    id: `gov-frq-${id}`,
    skill: "Supreme Court comparison",
    title,
    intro,
    parts: mkParts(parts),
  };
}

function argue(id: string, title: string, prompt: string, thesis: string, sample: string): ApFrq {
  return {
    id: `gov-frq-${id}`,
    skill: "Argument essay",
    title,
    intro: prompt,
    parts: [
      {
        label: "Essay",
        prompt:
          "Develop an argument that responds to the prompt. In your essay, you must: articulate a defensible claim or thesis; support your claim with at least two pieces of specific and relevant evidence, one of which must come from one of the foundational documents listed in the prompt; use reasoning to explain why your evidence supports your claim; and respond to an opposing or alternate perspective using refutation, concession or rebuttal.",
        guide: [
          pt(
            `Thesis: makes a defensible claim that responds to the prompt rather than restating it. ${thesis}`,
          ),
          pt(
            "Evidence: provides one piece of specific and relevant evidence that supports the claim.",
          ),
          pt(
            "Evidence: provides a second piece of specific and relevant evidence, and one piece comes from a listed foundational document.",
          ),
          pt(
            "Reasoning: explains how the evidence supports the thesis, using political principles or concepts from the course.",
          ),
          pt(
            "Reasoning: the explanation is consistent across the evidence and links it to the claim.",
          ),
          pt(
            "Alternate perspective: responds to an opposing view by refuting, conceding or rebutting it with reasoning.",
          ),
        ],
        sample,
      },
    ],
  };
}

const CONCEPT: ApFrq[] = [
  concept(
    "agency-rule",
    "A federal agency writes a rule",
    "Congress passes a law directing the Environmental Protection Agency to reduce air pollution from power plants, but the law gives no exact limits. The agency publishes a proposed rule, receives thousands of public comments from utilities and environmental groups, and then issues a final rule setting emissions limits. A utility sues in federal court, claiming the agency has gone beyond its authority.",
    [
      [
        "Describe one way in which the agency’s action is an example of the bureaucracy making policy.",
        "Describes that the agency fills in the details of a broad law by writing rules that carry the force of law.",
        "By setting specific emissions limits that the law did not state, the agency is making policy through rulemaking, which has the force of law.",
      ],
      [
        "Explain how the public comment period reflects the principle of pluralism.",
        "Explains that many groups, such as utilities and environmental organizations, compete to influence the outcome.",
        "Different organizations submit comments to influence the rule, so competing groups bargain over policy, which is pluralism.",
      ],
      [
        "Explain how the lawsuit is an example of a check on the executive branch by the judicial branch.",
        "Explains that courts can review whether the agency acted within the authority Congress delegated.",
        "A federal court can decide that the agency exceeded the authority Congress gave it, so the judiciary checks the executive branch.",
      ],
    ],
  ),
  concept(
    "primary-turnout",
    "Primary elections and turnout",
    "In State M, voters may take part in a party’s primary only if they registered as members of that party at least 30 days before the election. In the last cycle, primary turnout among registered party members was 21 percent, while turnout in the general election was 63 percent. A group of citizens proposes allowing any registered voter to choose either party’s ballot on primary day.",
    [
      [
        "Identify the type of primary that State M currently uses.",
        "Identifies a closed primary.",
        "State M uses a closed primary, since only registered party members may vote.",
      ],
      [
        "Describe one likely effect of the proposed change on the candidates who run in the primary.",
        "Describes that candidates may moderate their positions to appeal to independents and voters from the other party.",
        "Candidates may take more moderate positions to win independent and crossover voters, who could now take part.",
      ],
      [
        "Explain one reason that turnout in primaries is usually lower than turnout in general elections.",
        "Explains a reason such as lower public attention, fewer competitive races, or registration and timing requirements.",
        "Primaries receive less attention and the rules require registration in advance, so fewer citizens vote than in the high-profile general election.",
      ],
    ],
  ),
  concept(
    "filibuster",
    "A bill stalls in the Senate",
    "A bill to expand funding for rural broadband passes the House by a vote of 232 to 203. In the Senate, 54 senators say they will vote for it, but 46 senators announce that they will talk against it and will not allow a vote to occur. The Senate majority leader tries to bring the bill to the floor but cannot end debate.",
    [
      [
        "Identify the Senate procedure that the 46 senators are using.",
        "Identifies the filibuster.",
        "The senators are using a filibuster to prevent a vote by extending debate.",
      ],
      [
        "Explain how the filibuster can prevent the majority from enacting its preferred policy.",
        "Explains that ending debate requires sixty votes, so a minority of forty-one can block the bill.",
        "Cloture needs three-fifths, or sixty senators, so 46 opponents can keep the 54 supporters from reaching a vote.",
      ],
      [
        "Explain one difference between the Senate and the House that makes this action possible in the Senate but not in the House.",
        "Explains that House rules, through the Rules Committee, limit debate while Senate rules traditionally allow extended debate.",
        "The House Rules Committee sets time limits on debate, but Senate rules allow unlimited debate unless cloture is invoked.",
      ],
    ],
  ),
  concept(
    "block-grant",
    "A state receives a federal grant",
    "Congress passes a law providing states with money for job training. Under one version of the law, states may spend the funds on any job training program they choose. Under another version, states must spend the funds only on programs that meet detailed federal standards and must report results to a federal agency.",
    [
      [
        "Identify the type of grant described in the first version of the law.",
        "Identifies a block grant.",
        "The first version describes a block grant, which gives states broad discretion over spending.",
      ],
      [
        "Describe one advantage of the second version of the law for supporters of a strong national role.",
        "Describes that federal standards make programs more uniform and make states accountable to national goals.",
        "Detailed standards create uniform programs across the nation and let federal officials hold states accountable.",
      ],
      [
        "Explain how the first version of the law reflects the principle of devolution.",
        "Explains that it shifts decision-making to the states.",
        "By letting states decide how to spend funds, the first version moves policy decisions down to state governments, which is devolution.",
      ],
    ],
  ),
  concept(
    "iron-triangle",
    "Veterans policy and its allies",
    "A House committee on veterans’ affairs holds hearings with leaders of a large veterans’ organization and officials of the Department of Veterans Affairs. The organization contributes to the campaigns of committee members, the committee approves increased funding for the department, and the department hires staff who once worked for the organization.",
    [
      [
        "Identify the term for the relationship among the committee, the department, and the organization.",
        "Identifies an iron triangle (or subgovernment).",
        "The relationship is an iron triangle, or subgovernment.",
      ],
      [
        "Explain one way in which the relationship benefits the interest group.",
        "Explains that the group gains favorable funding, access, or policy from the committee and agency.",
        "The group gets higher funding for programs that serve its members, because the committee and department cooperate with it.",
      ],
      [
        "Describe one way in which Congress or the president could reduce the influence of the relationship on policy.",
        "Describes a plausible check such as oversight hearings, an inspector general, budget review, or lobbying reforms.",
        "The president’s budget office could review the department’s funding requests more closely, which would limit the committee’s special treatment.",
      ],
    ],
  ),
  concept(
    "press-freedom",
    "A school newspaper dispute",
    "A public high school principal removes an article from the student newspaper because it criticizes the school’s new discipline policy. The newspaper is produced in a journalism class, and the principal says that the paper is part of the school’s curriculum. The student editors argue that their First Amendment rights have been violated.",
    [
      [
        "Identify the constitutional clause that the student editors are relying on.",
        "Identifies the Free Press (or Free Speech) Clause of the First Amendment.",
        "The editors rely on the free press and free speech guarantees of the First Amendment.",
      ],
      [
        "Explain how a court might use Hazelwood v. Kuhlmeier (1988) to support the principal’s decision.",
        "Explains that schools may regulate school-sponsored speech for legitimate educational reasons.",
        "Hazelwood lets schools control school-sponsored publications if the decision relates to a legitimate educational concern, so a curriculum-based paper may be edited.",
      ],
      [
        "Explain how the Tinker decision might support the students’ argument.",
        "Explains that Tinker protects student speech unless it substantially disrupts school.",
        "Under Tinker the school may not censor speech that does not substantially disrupt education, so the students argue their criticism was not disruptive.",
      ],
    ],
  ),
];

const QUANT: ApFrq[] = [
  quant(
    "turnout-trend",
    "Turnout in presidential and midterm elections",
    {
      caption: "Voter turnout among eligible citizens (percent)",
      headers: ["Year", "Election", "Turnout"],
      rows: [
        ["2008", "Presidential", "62"],
        ["2010", "Midterm", "41"],
        ["2012", "Presidential", "59"],
        ["2014", "Midterm", "36"],
        ["2016", "Presidential", "60"],
        ["2018", "Midterm", "50"],
      ],
    },
    [
      [
        "Identify the year in the data with the lowest turnout.",
        "Identifies 2014 (36 percent).",
        "The lowest turnout was in 2014, at 36 percent.",
      ],
      [
        "Describe the pattern in turnout between presidential and midterm elections shown in the data.",
        "Describes that turnout in presidential years (59–62) is consistently higher than in midterm years (36–50).",
        "Turnout is higher in every presidential election year, about 60 percent, than in the midterm years, which range from 36 to 50 percent.",
      ],
      [
        "Draw a conclusion about the effect of a presidential race on voter participation.",
        "Draws a conclusion that presidential elections draw more voters because of greater interest and campaigning.",
        "A presidential contest raises participation, since turnout is higher whenever the president is on the ballot.",
      ],
      [
        "Explain how the pattern in the data could affect which party tends to hold the White House and Congress at the same time.",
        "Explains that different electorates vote in midterm and presidential years, so results can differ and produce divided government.",
        "Because midterm electorates are smaller and differ from presidential electorates, the party out of power may gain seats, which can lead to divided government.",
      ],
    ],
  ),
  quant(
    "pac-spending",
    "Outside spending in federal elections",
    {
      caption: "Independent expenditures by outside groups (millions of dollars)",
      headers: ["Election cycle", "Super PACs", "Traditional PACs"],
      rows: [
        ["2008", "0", "52"],
        ["2012", "610", "70"],
        ["2016", "1,100", "81"],
        ["2020", "2,100", "76"],
      ],
    },
    [
      [
        "Identify the election cycle with the greatest independent spending by super PACs.",
        "Identifies 2020 ($2,100 million).",
        "Super PAC spending was greatest in the 2020 cycle.",
      ],
      [
        "Describe the trend in super PAC spending shown in the data.",
        "Describes a steady, large increase from zero in 2008 to 2,100 in 2020.",
        "Super PAC spending rose in each cycle, from nothing in 2008 to 2,100 million by 2020.",
      ],
      [
        "Draw a conclusion about how a Supreme Court decision may have affected spending, using the data.",
        "Draws a conclusion that spending grew after a decision permitting unlimited independent expenditures, such as Citizens United.",
        "The jump after 2008 suggests that Citizens United (2010) opened the way for unlimited independent spending by super PACs.",
      ],
      [
        "Explain one criticism of the trend in the data from the viewpoint of those who favor campaign finance limits.",
        "Explains that large sums may give wealthy donors disproportionate influence or create the appearance of corruption.",
        "Critics argue that large unlimited spending gives wealthy donors outsize influence over candidates, undermining equal political voice.",
      ],
    ],
  ),
  quant(
    "approval",
    "Presidential approval and party",
    {
      caption: "Approval of the president’s job performance (percent), by party identification",
      headers: ["Month after inauguration", "President’s party", "Opposing party", "Independents"],
      rows: [
        ["Month 3", "88", "21", "55"],
        ["Month 15", "82", "11", "42"],
        ["Month 27", "79", "8", "38"],
        ["Month 39", "81", "6", "37"],
      ],
    },
    [
      [
        "Identify the group with the highest approval in every month shown.",
        "Identifies the president’s own party.",
        "Members of the president’s own party gave the highest approval at each point.",
      ],
      [
        "Describe the change in approval among independents over the period.",
        "Describes a decline from 55 to 37 percent.",
        "Approval among independents fell steadily from 55 percent to 37 percent.",
      ],
      [
        "Draw a conclusion about the effect of partisanship on approval of the president.",
        "Draws a conclusion that party identification strongly shapes evaluations of the president.",
        "Partisan identification strongly shapes approval, since the president’s party stays near 80 percent while the opposing party stays below 25.",
      ],
      [
        "Explain how low approval among independents could affect a president’s success in Congress.",
        "Explains that weak support may reduce the president’s leverage and ability to persuade legislators, especially in swing districts.",
        "Low independent approval weakens the president’s public leverage, so members in competitive districts may resist the president’s agenda.",
      ],
    ],
  ),
  quant(
    "congress-polarization",
    "Party unity votes in Congress",
    {
      caption:
        "Share of roll-call votes in which most Democrats opposed most Republicans (percent)",
      headers: ["Decade", "House", "Senate"],
      rows: [
        ["1970s", "30", "32"],
        ["1990s", "58", "55"],
        ["2010s", "72", "68"],
      ],
    },
    [
      [
        "Identify the decade in which party unity votes were the most common in the House.",
        "Identifies the 2010s (72 percent).",
        "Party unity votes were most common in the House in the 2010s, at 72 percent.",
      ],
      [
        "Describe the trend shown in the data.",
        "Describes a rise in both chambers across the three decades.",
        "The share of party-line votes rose in both the House and the Senate in each decade.",
      ],
      [
        "Draw a conclusion about the effect of the trend on bipartisan lawmaking.",
        "Draws a conclusion that bipartisan cooperation has declined, making compromise more difficult.",
        "More party-line voting suggests that members cross party lines less often, so bipartisan compromise has become more difficult.",
      ],
      [
        "Explain how the trend could affect the use of the filibuster.",
        "Explains that polarization gives minority parties an incentive to block the majority, increasing filibusters.",
        "Polarization means the minority party has incentives to block the majority’s priorities, so the filibuster is used more often.",
      ],
    ],
  ),
  quant(
    "public-opinion-issue",
    "Opinion on a federal health program",
    {
      caption: "Percent who favor expanding a federal health program, by education",
      headers: ["Education", "Favor", "Oppose", "Not sure"],
      rows: [
        ["High school or less", "55", "35", "10"],
        ["Some college", "59", "33", "8"],
        ["College graduate", "62", "31", "7"],
        ["Postgraduate", "70", "25", "5"],
      ],
    },
    [
      [
        "Identify the education group with the highest share in favor.",
        "Identifies postgraduate (70 percent).",
        "Respondents with postgraduate education were most in favor, at 70 percent.",
      ],
      [
        "Describe the relationship between education and support for the program shown in the data.",
        "Describes that support rises with each level of education.",
        "Support increases with education, from 55 percent to 70 percent.",
      ],
      [
        "Draw a conclusion about whether education alone determines opinion on the program.",
        "Draws a conclusion that education is related but not decisive, since majorities in every group favor it and large shares oppose it.",
        "Education is related to support but does not fully determine it, since a majority in every group favors the program while some oppose it in each group.",
      ],
      [
        "Explain how a member of Congress might use this data when deciding how to vote.",
        "Explains that the data shows broad majority support, which the member may follow as a delegate or weigh against party and district views.",
        "The member could see that majorities in all groups favor expansion and vote in line with the public as a delegate.",
      ],
    ],
  ),
  quant(
    "district-competitiveness",
    "Competitive House districts",
    {
      caption: "House races decided by fewer than 10 percentage points",
      headers: ["Year", "Races decided by fewer than 10 points", "Total races"],
      rows: [
        ["1992", "189", "435"],
        ["2002", "98", "435"],
        ["2012", "90", "435"],
        ["2022", "74", "435"],
      ],
    },
    [
      [
        "Identify the year with the greatest number of competitive races.",
        "Identifies 1992 (189).",
        "There were 189 competitive races in 1992, the most of any year shown.",
      ],
      [
        "Describe the trend shown in the data.",
        "Describes a steady decline in competitive races from 189 to 74.",
        "The number of close races declined in every period, from 189 in 1992 to 74 in 2022.",
      ],
      [
        "Draw a conclusion about the possible effect of the trend on incumbents.",
        "Draws a conclusion that most incumbents face safer seats and less electoral risk.",
        "With fewer close races, more incumbents hold safe seats and are likely to win reelection.",
      ],
      [
        "Explain one cause of the trend that is related to the drawing of district lines.",
        "Explains that gerrymandering and partisan sorting create districts safe for one party.",
        "Gerrymandering can pack voters of one party into districts so that they are safe for that party, reducing competition.",
      ],
    ],
  ),
];

const SCOTUS: ApFrq[] = [
  scotus(
    "tinker-mahanoy",
    "Tinker v. Des Moines and Mahanoy v. B.L.",
    "In Tinker v. Des Moines (1969), the Supreme Court held that public school students could wear black armbands to protest the Vietnam War because the protest did not substantially disrupt school activities. In Mahanoy Area School District v. B.L. (2021), a high school cheerleader was suspended from the team after posting a profane message on social media outside school and off school grounds. The Supreme Court held that the school’s discipline violated her First Amendment rights.",
    [
      [
        "Identify the constitutional clause that is common to both cases.",
        "Identifies the Free Speech Clause of the First Amendment.",
        "Both cases involve the Free Speech Clause of the First Amendment.",
      ],
      [
        "Based on the constitutional clause identified in part A, explain why the facts of Mahanoy led to the same holding as Tinker.",
        "Explains that in both cases the schools punished speech that had not caused a substantial disruption of school activities.",
        "As in Tinker, the school punished expression that did not materially disrupt school, so the speech remained protected.",
      ],
      [
        "Explain how the decision in Tinker reflects a limit on state power over students’ rights.",
        "Explains that the Fourteenth Amendment applies the First Amendment to public school officials, limiting their ability to restrict speech.",
        "Tinker shows that public school officials, as state actors, are bound by the First Amendment through the Fourteenth Amendment, so they cannot restrict nondisruptive speech.",
      ],
      [
        "Describe one way in which the Mahanoy decision differs from the reasoning in Hazelwood v. Kuhlmeier (1988).",
        "Describes that Mahanoy involved off-campus personal speech while Hazelwood concerned school-sponsored speech that the school may control.",
        "Mahanoy concerned a student’s own off-campus posting, while Hazelwood allowed schools to control speech in school-sponsored activities.",
      ],
      [
        "Explain how the Tinker decision is an example of the Supreme Court exercising judicial review over state and local officials.",
        "Explains that the Court reviewed the actions of school officials and found them unconstitutional.",
        "The Court examined a school’s discipline and struck it down as unconstitutional, an exercise of judicial review over local officials.",
      ],
    ],
  ),
  scotus(
    "engel-weisman",
    "Engel v. Vitale and Lee v. Weisman",
    "In Engel v. Vitale (1962), the Supreme Court held that a prayer written by state officials and recited in public school classrooms violates the Establishment Clause of the First Amendment. In Lee v. Weisman (1992), a public middle school principal invited a rabbi to give a prayer at graduation. The Supreme Court held that the prayer was unconstitutional because it placed social pressure on students to take part.",
    [
      [
        "Identify the constitutional clause that is common to both cases.",
        "Identifies the Establishment Clause of the First Amendment.",
        "Both cases rest on the Establishment Clause of the First Amendment.",
      ],
      [
        "Based on the clause identified in part A, explain why the facts of Lee v. Weisman led to the same holding as Engel.",
        "Explains that in both cases government officials sponsored a prayer in a public school setting.",
        "In both cases, officials of a public school sponsored a religious prayer, which the Establishment Clause prohibits.",
      ],
      [
        "Explain how the decision in Engel affected the power of state governments in public education.",
        "Explains that incorporation of the First Amendment limits states’ ability to include religious exercises in public schools.",
        "Engel applied the Establishment Clause to the states through the Fourteenth Amendment, limiting what public schools may require.",
      ],
      [
        "Describe a Supreme Court case or constitutional argument that supports allowing student-led religious activity in public schools.",
        "Describes a relevant free-exercise or free-speech argument, such as students’ right to pray voluntarily on their own.",
        "The Free Exercise Clause protects students who pray voluntarily on their own, so schools may not ban private religious expression.",
      ],
      [
        "Explain how both decisions illustrate a tension between the Establishment and Free Exercise Clauses.",
        "Explains that barring government-sponsored religion can be seen by some as limiting religious practice.",
        "Barring school-sponsored prayer protects against establishment but some argue that it restricts free exercise, creating tension between the clauses.",
      ],
    ],
  ),
  scotus(
    "citizens-mccutcheon",
    "Citizens United v. FEC and McCutcheon v. FEC",
    "In Citizens United v. FEC (2010), the Supreme Court held that the First Amendment prohibits the government from restricting independent political expenditures by corporations and unions. In McCutcheon v. FEC (2014), the Court struck down federal limits on the total amount that a donor may give to all candidates and committees in a two-year election cycle.",
    [
      [
        "Identify the constitutional clause that is common to both cases.",
        "Identifies the Free Speech Clause of the First Amendment.",
        "Both cases rest on the Free Speech Clause of the First Amendment.",
      ],
      [
        "Based on the clause identified in part A, explain why the facts of McCutcheon led to the same holding as Citizens United.",
        "Explains that the Court treated political spending and contributions as political speech that limits would burden.",
        "In both cases the Court treated spending money on political causes as protected speech, so limits on aggregate giving were struck down like limits on independent spending.",
      ],
      [
        "Describe one way in which the decision in Citizens United affects the role of interest groups.",
        "Describes that interest groups and corporations may spend unlimited sums on independent political advocacy.",
        "Interest groups and other organizations can spend unlimited sums on independent advertising, increasing their influence in campaigns.",
      ],
      [
        "Explain one criticism of the decisions from those who favor campaign finance regulation.",
        "Explains that unlimited spending may give wealthy donors disproportionate influence and the appearance of corruption.",
        "Critics argue that allowing large sums from wealthy donors gives them more influence than ordinary voters, which undermines political equality.",
      ],
      [
        "Explain how the decision in Citizens United reflects the principle of pluralism.",
        "Explains that it expands the ability of many groups to compete to influence policy.",
        "By allowing many organizations to spend on advocacy, the decision lets more groups compete to influence outcomes, which is pluralism.",
      ],
    ],
  ),
  scotus(
    "lopez-raich",
    "United States v. Lopez and Gonzales v. Raich",
    "In United States v. Lopez (1995), the Supreme Court held that a federal law banning guns near schools exceeded Congress’s power under the Commerce Clause because possessing a gun in a school zone is not economic activity. In Gonzales v. Raich (2005), the Court upheld a federal ban on growing marijuana even for a person who grew it at home for medical use under state law, because the ban was part of a larger regulation of an interstate market.",
    [
      [
        "Identify the constitutional clause that is common to both cases.",
        "Identifies the Commerce Clause.",
        "Both cases involve the Commerce Clause of Article I.",
      ],
      [
        "Based on the clause identified in part A, explain why the facts of Raich led to a different holding than Lopez.",
        "Explains that Raich involved economic activity within a larger interstate market, while Lopez did not.",
        "Raich concerned production of a commodity within a larger economic market, while the gun possession in Lopez was not economic activity.",
      ],
      [
        "Explain how the decision in Lopez reflects the principle of federalism.",
        "Explains that it limits national power and preserves state authority over matters such as school safety.",
        "Lopez limited national power under the Commerce Clause, preserving state authority over local matters, which reflects federalism.",
      ],
      [
        "Describe one way a state government could respond to the decision in Raich.",
        "Describes a plausible response, such as continuing to regulate marijuana under state law or lobbying Congress.",
        "A state could keep its own medical marijuana laws and ask Congress to change the federal law.",
      ],
      [
        "Explain how the Supremacy Clause supports the outcome in Raich.",
        "Explains that valid federal law prevails over conflicting state law.",
        "Because the federal ban was a valid use of Congress’s power, the Supremacy Clause made it override the state law allowing medical use.",
      ],
    ],
  ),
  scotus(
    "marbury-cooper",
    "Marbury v. Madison and Cooper v. Aaron",
    "In Marbury v. Madison (1803), the Supreme Court held that it has the power to declare acts of Congress unconstitutional. In Cooper v. Aaron (1958), Arkansas officials argued that they were not bound by the Court’s decision in Brown v. Board of Education and delayed desegregating schools in Little Rock. The Court held that its interpretations of the Constitution are binding on the states.",
    [
      [
        "Identify the constitutional principle that is common to both cases.",
        "Identifies judicial review (or the supremacy of the Constitution as interpreted by the Court).",
        "Both cases involve judicial review and the Court’s authority to interpret the Constitution.",
      ],
      [
        "Based on the principle identified in part A, explain why the holding in Cooper v. Aaron extends the reasoning of Marbury.",
        "Explains that Cooper applies the idea that the judiciary says what the law is to state officials who defy it.",
        "Marbury says the Court interprets the Constitution, and Cooper extends this to hold that states must follow the Court’s interpretations.",
      ],
      [
        "Describe one way in which the Supremacy Clause supports the Court’s decision in Cooper.",
        "Describes that the Constitution and federal law override conflicting state action.",
        "The Supremacy Clause makes the Constitution supreme, so state officials cannot ignore a federal ruling.",
      ],
      [
        "Explain one way in which the executive branch enforced the Court’s decision in Little Rock.",
        "Explains that the president sent federal troops or the National Guard to enforce desegregation.",
        "President Eisenhower sent federal troops to protect Black students and enforce the integration order.",
      ],
      [
        "Explain how the case illustrates the limit on the judiciary described by Hamilton in Federalist No. 78.",
        "Explains that the judiciary depends on the executive for enforcement because it has neither force nor will.",
        "As Hamilton wrote, the courts have judgment but not force, so the Court relied on the president to enforce its ruling.",
      ],
    ],
  ),
  scotus(
    "brown-parents",
    "Brown v. Board of Education and Parents Involved v. Seattle",
    "In Brown v. Board of Education (1954), the Supreme Court held that state-mandated segregation of public schools violates the Equal Protection Clause of the Fourteenth Amendment. In Parents Involved in Community Schools v. Seattle School District (2007), the Court held that school districts may not use race as a deciding factor in assigning students to schools to achieve racial balance when the districts had not been ordered to desegregate.",
    [
      [
        "Identify the constitutional clause that is common to both cases.",
        "Identifies the Equal Protection Clause of the Fourteenth Amendment.",
        "Both cases rest on the Equal Protection Clause of the Fourteenth Amendment.",
      ],
      [
        "Based on the clause identified in part A, explain why the facts of Parents Involved led to a different outcome than a policy of segregation might have in Brown.",
        "Explains that the Court applied strict scrutiny to the use of race by government, finding the plans were not narrowly tailored.",
        "The Court held that governments may not use racial classifications unless narrowly tailored to a compelling interest, which the Seattle plan did not satisfy.",
      ],
      [
        "Describe one way in which the decision in Brown affected federalism.",
        "Describes that it limited states’ authority over their school systems by requiring compliance with national constitutional standards.",
        "Brown reduced state control over education because states had to follow the national constitutional ban on segregation.",
      ],
      [
        "Explain one criticism supporters of race-conscious policies might make of the decision in Parents Involved.",
        "Explains that it limits tools for addressing continuing segregation resulting from housing patterns.",
        "Supporters argue that it removes a tool for fighting resegregation caused by housing patterns.",
      ],
      [
        "Explain how the Civil Rights Act of 1964 supported the goals of the decision in Brown.",
        "Explains that the act banned discrimination in federally funded programs and authorized federal enforcement of school desegregation.",
        "The act allowed the federal government to withhold funds from segregated schools and to sue districts, which enforced Brown.",
      ],
    ],
  ),
];

const ARGUE: ApFrq[] = [
  argue(
    "arg-electoral",
    "Argument essay: the Electoral College",
    "Some argue that the Electoral College should be replaced with a national popular vote for president. Develop an argument about whether the method of electing the president should be changed. In your essay, you may use or respond to one of the following foundational documents: Federalist No. 10; Federalist No. 51; the Constitution (Article II or the Twelfth Amendment).",
    "A strong thesis might argue for a popular vote because it would make each vote count equally, or for the Electoral College because it protects federalism.",
    "The Electoral College should be replaced with a national popular vote because a president should be chosen by the most voters. Under the current system a candidate can win the most votes and lose, as happened in 2000 and 2016, which breaks the principle of popular sovereignty on which the Declaration rests. In Federalist No. 10 Madison warns of factions that serve narrow interests; a national vote would make candidates appeal to a broad public instead of a few swing states, which supports his hope that an extended electorate would check faction. Evidence of the problem is that campaigns concentrate on a handful of competitive states while ignoring safe ones. Defenders reply that the Electoral College protects small states and federalism. I concede that the Framers valued state interests, but small states already have equal representation in the Senate, and a popular vote would give every citizen, including those in small states, an equal voice.",
  ),
  argue(
    "arg-court-term",
    "Argument essay: judicial tenure",
    "Some have proposed limiting Supreme Court justices to a single eighteen-year term. Develop an argument about whether justices should serve for life or for a fixed term. In your essay, you may use or respond to one of the following foundational documents: Federalist No. 78; the Constitution (Article III); Federalist No. 51.",
    "A strong thesis might argue that life tenure protects independence or that fixed terms increase accountability and regularize appointments.",
    "Justices should keep life tenure because independence from political pressure is essential for the courts to check the other branches. Article III provides that judges hold office during good behavior, and in Federalist No. 78 Hamilton argues that the judiciary is the least dangerous branch because it has neither force nor will, only judgment, so it needs this protection to act as a guardian of the Constitution. Fixed terms would make justices think about their future careers and might tempt them to please the president or Congress. Evidence from other countries and from state courts with elected judges shows that political pressure can influence rulings. Supporters of term limits reply that life tenure lets appointments depend on chance and lets justices serve beyond their capacity. I concede that these problems are real, but they can be addressed by other means such as encouraging voluntary retirement, while term limits would trade away the independence that Hamilton thought indispensable.",
  ),
  argue(
    "arg-federalism-schools",
    "Argument essay: national standards in education",
    "Some argue that the national government should set uniform standards for public schools, while others argue that states and localities should decide. Develop an argument about whether education policy should be set mainly by the national government or by the states. In your essay, you may use or respond to one of the following foundational documents: Brutus No. 1; Federalist No. 10; the Constitution (Tenth Amendment).",
    "A strong thesis might argue that states should control education to reflect local needs, or that national standards are needed to protect equal opportunity.",
    "Education policy should be set mainly by the states because local communities best understand their own needs. The Tenth Amendment reserves to the states the powers not given to the national government, and the Constitution says nothing about schools. In Brutus No. 1, the Anti-Federalist author warns that a government over a vast area cannot know the people it governs, which supports local control of something as personal as schooling. States have also served as laboratories of democracy: Massachusetts’s early reforms and later experiments with charter schools were tried in one state before others adopted them. Supporters of national standards reply that unequal funding leaves students in poorer states behind and that the Fourteenth Amendment promises equal protection. I concede that national oversight is needed to protect civil rights, as Brown showed, but that is a narrow role that does not require the national government to set the curriculum or standards.",
  ),
  argue(
    "arg-executive-power",
    "Argument essay: executive orders",
    "Presidents increasingly use executive orders to pursue policy goals when Congress does not act. Develop an argument about whether presidents should rely on executive orders to make policy. In your essay, you may use or respond to one of the following foundational documents: Federalist No. 70; Federalist No. 51; the Constitution (Article II).",
    "A strong thesis might argue that executive orders are a necessary tool of an energetic executive or that they undermine separation of powers.",
    "Presidents should use executive orders sparingly because policy should be made by the branch designed to make it. Article I gives all legislative powers to Congress, while Article II tells the president to take care that the laws be faithfully executed. In Federalist No. 51 Madison writes that ambition must counteract ambition, so one branch should not take over the work of another; a president who writes policy by order escapes the checks on lawmaking. Evidence: after Congress refused to pass a program, a president ordered it by decree, only to see a later president undo it in the next term, showing that orders are unstable. Supporters point to Federalist No. 70, where Hamilton calls energy in the executive a leading character of good government, and to orders that responded to emergencies. I concede that energy matters in a crisis, but routine policy needs the lasting consent that legislation provides.",
  ),
  argue(
    "arg-voting-access",
    "Argument essay: ease of voting",
    "States differ in how easy they make it to vote through early voting, mail ballots, and registration rules. Develop an argument about whether states should make voting easier or add more safeguards. In your essay, you may use or respond to one of the following foundational documents: the Declaration of Independence; Federalist No. 10; the Constitution (Fifteenth, Nineteenth or Twenty-Fourth Amendment).",
    "A strong thesis might argue that expanding access is essential to consent of the governed or that safeguards are needed to protect public trust.",
    "States should make voting easier because consent of the governed requires broad participation. The Declaration of Independence says that governments derive their just powers from the consent of the governed, and the Fifteenth, Nineteenth and Twenty-Fourth Amendments each removed a barrier to voting, showing a long national movement toward wider access. Evidence from states with automatic registration shows higher registration rates and little reported fraud. Easier voting also reduces the influence of those who have the time and money to overcome barriers, which Madison in Federalist No. 10 would see as limiting the power of narrow groups. Opponents argue that stricter rules such as photo identification prevent fraud and protect confidence in elections. I concede that confidence matters, but cases of in-person fraud are extremely rare while strict rules often burden older, poorer and minority voters, so the harm of restricting access outweighs the benefit.",
  ),
  argue(
    "arg-media",
    "Argument essay: regulating political speech online",
    "Some argue that government should regulate false political claims on social media, while others argue that regulation would violate free speech. Develop an argument about whether government should regulate misleading political speech online. In your essay, you may use or respond to one of the following foundational documents: the Constitution (First Amendment); Federalist No. 10; Letter from a Birmingham Jail.",
    "A strong thesis might argue that the First Amendment bars such regulation or that limited rules are consistent with protecting democracy.",
    "Government should not regulate misleading political speech online because the First Amendment protects the free exchange of ideas that democracy relies on. The amendment says that Congress shall make no law abridging freedom of speech, and the Supreme Court has held that even false statements receive protection unless they cause specific harm, as in the clear and present danger standard of Schenck refined in Brandenburg. In Federalist No. 10, Madison warns that removing the causes of faction would require destroying liberty, a remedy worse than the disease; regulating speech to avoid factional falsehoods would do just that. Evidence from other countries shows that laws against false news have been used by governments to silence critics. Supporters of regulation argue that online falsehoods spread quickly and can sway elections. I concede that the danger is real, but the answer lies in counter-speech, media literacy and platform transparency, since giving officials the power to decide what is true would endanger the dissent that protects liberty.",
  ),
];

export const US_GOVERNMENT_FRQ: Partial<ApBank> = {
  frq: [...CONCEPT, ...QUANT, ...SCOTUS, ...ARGUE],
};
