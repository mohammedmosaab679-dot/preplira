import type { ApBank } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP United States Government and Politics Section I: 55 questions per test from a written pool
 * of stimulus sets and stand-alone questions across the five units. Stimuli are public-domain
 * founding documents and Supreme Court opinions quoted briefly and exactly, plus data tables,
 * scenarios and cartoon descriptions written for Preplira practice (numbers are invented and
 * labeled). Every question and answer choice is original.
 */

const UNITS = [
  "Foundations of American Democracy",
  "Interactions Among Branches of Government",
  "Civil Liberties and Civil Rights",
  "American Political Ideologies and Beliefs",
  "Political Participation",
] as const;

/** [unit 1-5, prompt, key, wrong, wrong, wrong, why] */
type Q = [
  unit: 1 | 2 | 3 | 4 | 5,
  prompt: string,
  key: string,
  w1: string,
  w2: string,
  w3: string,
  why: string,
];
type Item = Omit<TrackQuestion, "id"> & { id: string };

let placed = 0;
let serial = 0;
const items: Item[] = [];

function push(q: Q, passage?: TrackPassage) {
  const [unit, prompt, key, w1, w2, w3, why] = q;
  const at = (placed * 3 + Math.floor(placed / 4) + serial) % 4;
  const choices = [w1, w2, w3];
  choices.splice(at, 0, key);
  items.push({
    id: `gov-${++serial}`,
    skill: UNITS[unit - 1]!,
    ...(passage ? { passage } : {}),
    prompt,
    choices,
    answer: at,
    explanation: why,
  });
  placed += 1;
}

/** A stimulus with its questions; the questions stay together on a test. */
function set(id: string, passage: Omit<TrackPassage, "id">, qs: Q[]) {
  const p: TrackPassage = { id: `gov-${id}`, ...passage };
  qs.forEach((q) => push(q, p));
}

/** Questions with no stimulus. */
function solo(qs: Q[]) {
  qs.forEach((q) => push(q));
}

// ------------------------------------------------------------------ unit 1: foundations

set(
  "fed10",
  {
    title: "James Madison, Federalist No. 10 (1787)",
    intro: "A short excerpt, followed by a summary of the argument written for Preplira practice.",
    paragraphs: [
      "“Among the numerous advantages promised by a well constructed Union, none deserves to be more accurately developed than its tendency to break and control the violence of faction.”",
      "Madison went on to argue that the causes of faction cannot be removed without destroying liberty, so government must control its effects. He held that a republic, in which citizens elect representatives, covering a large territory would make it harder for any one faction to become a majority.",
    ],
  },
  [
    [
      1,
      "Which of the following best describes the “faction” that concerns Madison in this passage?",
      "A group of citizens united by a shared interest that is opposed to the rights of others or the good of the whole community",
      "A political party that organizes elections and nominates candidates for national office",
      "A group of state officials who refuse to enforce national laws within their own borders",
      "A majority of the Senate that blocks nominees chosen by the president",
      "Madison defined a faction as a number of citizens, a majority or a minority, united by a common interest adverse to other citizens’ rights or the community’s interests. He was not describing parties as such, state officials, or Senate blocs.",
    ],
    [
      1,
      "Which feature of the Constitution most directly reflects the solution Madison proposes?",
      "Election of representatives who stand between the public and national policy",
      "Direct popular votes on every national law in a yearly assembly of all citizens",
      "Equal representation of every state in the House regardless of its population",
      "A requirement that the president be chosen by the state legislatures",
      "Madison’s remedy was representation over an extended republic, so that elected delegates refine public views and no single interest dominates. Direct votes, equal state representation in the House, and legislative selection of the president do not express it.",
    ],
    [
      1,
      "Which of the following would an Anti-Federalist such as Brutus most likely say in response to Madison’s argument?",
      "A republic spread over a large territory cannot stay close enough to the people to represent them faithfully",
      "A strong national government is the best way to protect the liberty of the states",
      "A standing army is necessary so that the national government can suppress factions",
      "Citizens should place complete trust in their representatives once elected",
      "Anti-Federalists held that republican government works best in small communities where representatives resemble and know their constituents, so they doubted that a large republic would remain responsive. The other statements describe Federalist positions or positions neither side held.",
    ],
  ],
);

set(
  "fed51",
  {
    title: "James Madison, Federalist No. 51 (1788)",
    paragraphs: [
      "“If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself.”",
    ],
  },
  [
    [
      1,
      "Which provision of the Constitution best illustrates the idea that government must “control itself”?",
      "The president’s power to veto legislation passed by Congress",
      "The requirement that members of the House be at least twenty-five years old",
      "The Constitution’s provision for a census every ten years",
      "The power of Congress to coin money and regulate its value",
      "A presidential veto lets one branch check another, which is how government is made to control itself. The age requirement, the census, and the coinage power are enumerated rules or powers that do not set one branch against another.",
    ],
    [
      1,
      "The passage most directly supports which of the following principles of American government?",
      "Separation of powers with checks and balances",
      "Popular sovereignty exercised through direct democracy",
      "Judicial review of acts of Congress by the Supreme Court",
      "Federal supremacy over conflicting state law",
      "Madison argues that government must be made to restrain itself, which is the purpose of dividing power among branches that can check one another. Popular sovereignty, judicial review, and federal supremacy are different principles not addressed in this passage.",
    ],
    [
      1,
      "Which of the following is an example of the Senate acting as a check on the executive branch?",
      "Rejecting a presidential nominee for a cabinet position",
      "Overriding a presidential veto by a majority vote in the House",
      "Drafting a budget that the president must sign without changes",
      "Declaring a presidential order unconstitutional",
      "Senate confirmation lets the Senate block a cabinet nominee, an explicit check on the president. Overriding a veto requires two-thirds of both chambers, the president does not simply sign a budget, and only courts declare orders unconstitutional.",
    ],
  ],
);

set(
  "fed70",
  {
    title: "Alexander Hamilton, Federalist No. 70 (1788)",
    paragraphs: [
      "“Energy in the executive is a leading character in the definition of good government. It is essential to the protection of the community against foreign attacks; it is not less essential to the steady administration of the laws.”",
    ],
  },
  [
    [
      1,
      "Which provision of Article II most directly supports Hamilton’s argument in this passage?",
      "Vesting executive power in a single president rather than in a council",
      "Allowing the president to be removed through impeachment by the House and Senate",
      "Requiring the president to report to Congress on the state of the Union",
      "Giving the Senate a role in approving treaties negotiated by the president",
      "Hamilton argued that a single executive provides the decisiveness and accountability that energy requires. Impeachment, the State of the Union message, and Senate treaty approval limit or inform the executive rather than strengthen its energy.",
    ],
    [
      1,
      "Hamilton’s argument would most likely be cited by a supporter of which of the following?",
      "Granting the president broad discretion in responding to foreign crises",
      "Requiring Congress to approve every executive order before it takes effect",
      "Limiting the president to one four-year term",
      "Giving state governors a veto over national policy",
      "Hamilton’s case for energy in the executive supports presidential discretion to act quickly, especially in foreign affairs. The other proposals would weaken or constrain presidential power.",
    ],
  ],
);

set(
  "fed78",
  {
    title: "Alexander Hamilton, Federalist No. 78 (1788)",
    paragraphs: [
      "“Whoever attentively considers the different departments of power must perceive, that, in a government in which they are separated from each other, the judiciary, from the nature of its functions, will always be the least dangerous to the political rights of the Constitution; because it will be least in a capacity to annoy or injure them. … The judiciary … has neither force nor will, but merely judgment.”",
    ],
  },
  [
    [
      1,
      "Which of the following best explains why Hamilton regards the judiciary as the “least dangerous” branch?",
      "It does not control the military or the budget and depends on others to carry out its decisions",
      "It is elected by the people and can be removed at the next election",
      "It can propose legislation that Congress must act upon within sixty days",
      "It may remove the president when it finds that he has broken the law",
      "Hamilton points out that courts have no sword or purse; they rely on the executive to enforce rulings and on Congress for funding. Federal judges are not elected, do not propose bills, and cannot remove a president.",
    ],
    [
      1,
      "Which later development most directly expanded the power that Hamilton described as judgment?",
      "Marbury v. Madison (1803), establishing judicial review",
      "The Judiciary Act of 1789, creating the lower federal courts",
      "The Twelfth Amendment, separating electoral votes for president and vice president",
      "The ratification of the Seventeenth Amendment",
      "Marbury v. Madison asserted the Court’s authority to declare acts of Congress unconstitutional, greatly increasing what judgment could accomplish. The other options concern court structure or other branches.",
    ],
    [
      1,
      "Federal judges serve “during good behavior.” Which statement best explains the purpose of this provision?",
      "It shields judges from political pressure so that they can rule independently",
      "It lets the president remove judges whose rulings turn out to be unpopular with voters",
      "It requires judges to be reconfirmed by the Senate at the end of every tenth year",
      "It ensures that the courts reflect the changing views of the electorate over time",
      "Life tenure insulates judges from the pressures of elections and political retaliation, supporting independent decisions. The other statements describe accountability mechanisms that the Framers deliberately did not adopt for the judiciary.",
    ],
  ],
);

set(
  "declaration",
  {
    title: "Declaration of Independence (1776)",
    paragraphs: [
      "“We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.—That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed.”",
    ],
  },
  [
    [
      1,
      "The passage most clearly reflects which of the following ideas from Enlightenment political thought?",
      "Government is created by the people to protect their natural rights",
      "Monarchs hold power by divine right and must always be obeyed",
      "Government must guarantee economic equality among all citizens",
      "Citizens owe their first loyalty to the state rather than to individual rights",
      "The passage states that people hold natural rights and that governments gain legitimacy by securing them, the social-contract ideas of Locke. Divine right, economic equality, and the primacy of the state are not claims made here.",
    ],
    [
      1,
      "Which principle of democracy is expressed by the phrase “deriving their just powers from the consent of the governed”?",
      "Popular sovereignty",
      "Federalism",
      "Judicial review",
      "Separation of powers",
      "Popular sovereignty holds that political authority rests with the people, who consent to be governed. Federalism, judicial review, and separation of powers describe how power is divided or reviewed once government exists.",
    ],
    [
      1,
      "Which of the following Constitutional provisions most directly reflects the idea of consent of the governed?",
      "Regular elections for members of the House of Representatives",
      "Life tenure for federal judges during good behavior",
      "The president’s role as commander in chief of the armed forces",
      "The Supremacy Clause of Article VI of the Constitution",
      "Frequent elections give citizens the means to grant or withdraw consent. Life tenure, commander-in-chief power, and the Supremacy Clause concern independence or authority rather than consent.",
    ],
  ],
);

set(
  "articles",
  {
    title: "Governing under the Articles of Confederation and the Constitution",
    intro: "Adapted from standard summaries; written for Preplira practice.",
    table: {
      caption: "Selected features",
      headers: ["Feature", "Articles of Confederation (1781)", "Constitution (1788)"],
      rows: [
        [
          "Taxation",
          "Congress could request money from the states",
          "Congress may lay and collect taxes",
        ],
        ["Executive", "No separate executive branch", "President with power to execute laws"],
        [
          "Representation in legislature",
          "One vote per state",
          "Senate: two per state; House: by population",
        ],
        ["Amendment", "Unanimous consent of the states", "Three-fourths of the states"],
      ],
    },
  },
  [
    [
      1,
      "Which of the following can be inferred from the table about the problems of the Articles of Confederation?",
      "The national government had little ability to raise revenue or enforce its policies",
      "The states were unwilling to create any national legislature during the period",
      "The national government had so much power over the economies of the states that they objected",
      "Representation in the national legislature depended entirely on each state’s population",
      "Without taxing power and an executive, Congress depended on states’ voluntary cooperation, which the Constitution corrected. The table shows a national legislature, a weak rather than strong center, and equal state votes.",
    ],
    [
      1,
      "The change in representation shown in the table resulted most directly from which of the following?",
      "The Great Compromise at the Constitutional Convention",
      "The Three-Fifths Compromise over the counting of enslaved persons",
      "The Virginia Plan’s call for a unicameral legislature",
      "The Anti-Federalists’ demand for a bill of rights",
      "The Great Compromise created a House based on population and a Senate with equal state representation, resolving the large-state and small-state dispute. The other items concern slavery, an unadopted plan, or amendments added after ratification.",
    ],
    [
      1,
      "The shift from unanimous consent to three-fourths of the states for amendments made the Constitution",
      "easier to amend than the Articles while still requiring broad agreement",
      "impossible to amend without the approval of Congress acting by itself",
      "dependent on a popular national referendum held in every one of the states",
      "open to change by a simple majority of the justices of the Supreme Court",
      "Three-fourths ratification lowered the barrier compared with unanimity but still demands a supermajority of states. Congress alone, a referendum, and the Court have no power to amend by themselves.",
    ],
  ],
);

set(
  "tenth",
  {
    title: "Tenth Amendment (1791)",
    paragraphs: [
      "“The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.”",
    ],
  },
  [
    [
      1,
      "Which of the following is a power reserved to the states under this amendment?",
      "Establishing and operating public school systems",
      "Declaring war on a foreign country at the request of the president",
      "Coining money and regulating its value across the nation",
      "Entering into treaties with foreign nations and international bodies",
      "Education is not delegated to the national government in the Constitution, so states traditionally set up and run schools. War declarations, coinage, and treaties are delegated to the national government.",
    ],
    [
      1,
      "A state official cites this amendment to challenge a national law. Which constitutional clause would the national government most likely cite in response?",
      "The Supremacy Clause",
      "The Establishment Clause",
      "The Equal Protection Clause",
      "The Ex Post Facto Clause",
      "The Supremacy Clause makes valid national law the supreme law of the land, so it prevails over conflicting state policy. The other clauses address religion, equal treatment, and retroactive criminal laws.",
    ],
    [
      1,
      "Which Supreme Court decision limited Congress’s use of the Commerce Clause as a basis for regulating local activity?",
      "United States v. Lopez (1995)",
      "McCulloch v. Maryland (1819), upholding the national bank",
      "Gibbons v. Ogden (1824), defining interstate commerce",
      "Wickard v. Filburn (1942), regulating home-grown wheat",
      "In Lopez the Court struck down the Gun-Free School Zones Act because possession of a gun near a school was not economic activity Congress could regulate under the Commerce Clause. The other cases expanded or confirmed national power.",
    ],
  ],
);

set(
  "grants",
  {
    title:
      "Federal grants to states in a hypothetical state, by type (written for Preplira practice)",
    table: {
      caption: "Grants received by one state, millions of dollars (invented data)",
      headers: ["Grant type", "2000", "2010", "2020"],
      rows: [
        ["Categorical grants", "620", "640", "610"],
        ["Block grants", "180", "310", "540"],
        ["Total", "800", "950", "1,150"],
      ],
    },
  },
  [
    [
      1,
      "Which conclusion is best supported by the data in the table?",
      "The state’s share of federal money with greater flexibility in its use increased over the period",
      "Categorical grants grew faster than block grants between 2000 and 2020",
      "Federal grants to the state declined in total after 2010",
      "Block grants accounted for most grant money in every year shown",
      "Block grants rose from 180 to 540 while categorical grants stayed near 600, so the more flexible block share grew. Categorical grants stayed flat, the total rose, and block grants were the larger category only in 2020.",
    ],
    [
      1,
      "Compared with categorical grants, block grants generally",
      "give state governments more discretion over how funds are spent",
      "attach detailed federal conditions to specific projects and programs",
      "require states to return unspent funds to Congress each year",
      "be awarded only to local governments and never to states",
      "Block grants give states broad purposes rather than narrow programs, increasing state discretion. Detailed conditions characterize categorical grants, and block grants are not limited to local governments or required to be returned each year.",
    ],
    [
      1,
      "An increase in block grants would most likely be supported by someone who favors",
      "devolving policy decisions to state governments",
      "increasing federal control over how local programs operate",
      "limiting the role of federal courts in settling policy disputes",
      "eliminating the taxing power of state governments entirely",
      "Block grants move discretion to states, consistent with a preference for devolution. Federal control, court limits, and ending state taxation are not tied to this choice.",
    ],
  ],
);

set(
  "mccullochcase",
  {
    title: "Chief Justice John Marshall, McCulloch v. Maryland (1819)",
    paragraphs: [
      "“Let the end be legitimate, let it be within the scope of the constitution, and all means which are appropriate, which are plainly adapted to that end, which are not prohibited, but consist with the letter and spirit of the constitution, are constitutional.”",
    ],
  },
  [
    [
      1,
      "Which provision of the Constitution did the Court rely on most directly in this passage?",
      "The Necessary and Proper Clause",
      "The Full Faith and Credit Clause",
      "The Establishment Clause",
      "The Privileges and Immunities Clause",
      "Marshall’s reading of the means “appropriate” to a legitimate end interprets the Necessary and Proper Clause broadly. The other clauses address recognition of state acts, religion, and interstate citizenship.",
    ],
    [
      1,
      "The decision in this case most directly strengthened which of the following?",
      "The implied powers of the national government",
      "The reserved powers of the states under the Tenth Amendment",
      "The president’s power over foreign policy and treaties",
      "The authority of the Senate to ratify treaties by two-thirds vote",
      "McCulloch confirmed that Congress may use means not listed in the Constitution to carry out its enumerated powers, strengthening implied powers. It did not expand reserved powers, foreign policy authority, or treaty ratification.",
    ],
    [
      1,
      "In McCulloch, the Court also held that Maryland could not tax the national bank. Which principle supports that holding?",
      "Federal law is supreme over conflicting state law",
      "States hold the power to tax every business within their borders",
      "Congress may not charter corporations in the states",
      "The judiciary may remove state officials who tax federal property",
      "The Court reasoned that the power to tax is the power to destroy, and that under the Supremacy Clause a state may not burden a valid federal instrument. The other options misstate the holding.",
    ],
  ],
);

set(
  "federalism-cartoon",
  {
    title: "Cartoon description (written for Preplira practice)",
    intro:
      "A cartoon shows a large figure labeled “Federal Government” handing a small figure labeled “State” a bag of money. Strings run from the bag to the federal figure’s fingers. The caption reads: “It’s yours to spend, as long as you spend it my way.”",
  },
  [
    [
      1,
      "The cartoon is most likely commenting on",
      "conditions that the national government attaches to grants to states",
      "the right of states to nullify national law they oppose",
      "the president’s use of executive orders to bypass Congress on spending",
      "the Supreme Court’s use of judicial review to reject state taxes",
      "Strings attached to money refer to the conditions that Congress puts on grants so that states follow federal policy. Nullification, executive orders, and judicial review do not match the image.",
    ],
    [
      1,
      "Which of the following is an example of the practice depicted in the cartoon?",
      "Congress withholds highway funds from states that set a lower drinking age",
      "Congress sends a block grant for education to the states without any conditions attached",
      "A state raises its own taxes in order to pay for the construction of new roads",
      "Congress ratifies an amendment that lets each state coin money of its own",
      "Conditioning highway money on a minimum drinking age, upheld in South Dakota v. Dole (1987), is the classic example of strings on grants. An unconditional block grant, state-funded roads, and an amendment on coinage are not.",
    ],
  ],
);

solo([
  [
    1,
    "Which of the following best describes the principle of popular sovereignty?",
    "Political authority comes from the consent of the people",
    "Governmental power is shared between national and state governments",
    "No branch of government has the power to overrule another",
    "Government may not interfere with the rights of citizens",
    "Popular sovereignty places ultimate authority with the people, who create and consent to government. Shared national and state power is federalism, and the other options describe other principles.",
  ],
  [
    1,
    "Which of the following is a power exercised concurrently by the national and state governments?",
    "Levying taxes",
    "Printing money",
    "Declaring war",
    "Making treaties",
    "Both national and state governments levy taxes, a concurrent power. Money, war, and treaties are reserved to the national government.",
  ],
  [
    1,
    "An amendment to the Constitution may be proposed by",
    "a two-thirds vote in both houses of Congress",
    "a simple majority vote in both houses of Congress",
    "a ruling by a majority of the justices of the Supreme Court",
    "a proclamation issued by the president with cabinet approval",
    "Article V provides that an amendment may be proposed by two-thirds of both houses or by a convention called by two-thirds of the states. A simple majority, a court ruling, or a presidential proclamation does not suffice.",
  ],
  [
    1,
    "The Bill of Rights was added to the Constitution mainly to",
    "address Anti-Federalist fears about the power of the new national government",
    "give the national government explicit authority over the states in domestic matters",
    "settle the dispute between large and small states over representation",
    "establish the principle of judicial review of acts of Congress",
    "Several states ratified only after being promised a list of protected liberties, which responded to Anti-Federalist concerns. The other options describe different issues or later developments.",
  ],
  [
    1,
    "Which of the following is an example of an enumerated power of Congress?",
    "Establishing post offices and post roads",
    "Granting pardons for federal offenses",
    "Appointing ambassadors",
    "Interpreting the meaning of laws in disputes",
    "Article I, Section 8 lists the power to establish post offices and post roads. Pardons and appointments belong to the president, and interpreting laws belongs to courts.",
  ],
  [
    1,
    "The “elastic clause” of Article I allows Congress to",
    "make laws that are necessary and proper to carry out its listed powers",
    "override a presidential veto by a bare majority vote in each of the two houses",
    "regulate the procedures that the courts of the several states must follow",
    "remove federal judges from office for rendering decisions that Congress dislikes",
    "The Necessary and Proper Clause, called the elastic clause, lets Congress choose means to execute its enumerated powers. It does not change veto thresholds or give power over state courts or judges.",
  ],
  [
    1,
    "Which feature of the Constitution reflects a compromise between large and small states?",
    "A House based on population and a Senate with two members per state",
    "A president chosen by an electoral college of state-appointed electors, not by direct vote",
    "A requirement that all bills raising revenue must begin in the House of Representatives",
    "A bill of rights added to the Constitution after ratification by the states",
    "The Great Compromise paired population-based representation in the House with equal representation in the Senate. The Electoral College and revenue rules involve other debates, and the Bill of Rights came later.",
  ],
  [
    1,
    "Which of the following best describes the difference between a direct democracy and a representative democracy?",
    "In a direct democracy citizens vote on policy themselves, while in a representative democracy they elect officials to decide",
    "A direct democracy has a written constitution, while a representative democracy does not",
    "A representative democracy has no elections, while a direct democracy holds them every year",
    "A direct democracy limits government power, while a representative democracy increases it",
    "The distinction concerns who makes policy: citizens themselves or elected officials. Written constitutions, election frequency, and the size of government do not define the difference.",
  ],
  [
    1,
    "Which of the following is a reason that the Framers chose a bicameral legislature?",
    "To balance the interests of large and small states and slow the passage of legislation",
    "To allow the president to choose one of the chambers",
    "To ensure that only property owners could vote",
    "To place federal courts under the control of Congress",
    "Two chambers resolved the representation dispute and created a deliberate check within the legislature. The president does not choose a chamber, and the other options misstate the design.",
  ],
  [
    1,
    "Which of the following is an example of a federal mandate?",
    "A national law requiring states to meet clean-air standards without providing funding",
    "A federal grant given to a state for building highways",
    "A state law regulating professional licenses",
    "A treaty negotiated by the president with another nation",
    "A mandate requires states to follow a federal rule, often unfunded. Grants are inducements, and the other options are state or foreign policy actions.",
  ],
  [
    1,
    "The Supremacy Clause is found in which part of the Constitution?",
    "Article VI",
    "Article I",
    "The First Amendment",
    "The Fourteenth Amendment",
    "Article VI declares the Constitution and the laws made under it to be the supreme law of the land. The other locations deal with Congress, speech, and citizenship.",
  ],
  [
    1,
    "Which of the following best describes the compromise reached over slavery in representation at the Constitutional Convention?",
    "Three-fifths of enslaved persons would count for representation and direct taxes",
    "Enslaved persons would be counted in full for representation but not for direct taxes",
    "Enslaved persons would not be counted at all when seats were apportioned among the states",
    "Each state would receive equal representation regardless of the size of its enslaved population",
    "The Three-Fifths Compromise counted three-fifths of enslaved persons for apportioning House seats and direct taxes. The other options misstate what was agreed.",
  ],
  [
    1,
    "Which of the following is an example of a check that the legislative branch has on the judicial branch?",
    "The Senate confirms federal judges",
    "The House selects Supreme Court justices",
    "Congress determines which cases the president may pardon",
    "The Senate can overturn a Supreme Court ruling by a majority vote",
    "The Senate’s confirmation role is a check on judicial appointments. The House does not select justices, and Congress cannot simply overturn a ruling except by constitutional amendment or new law.",
  ],
  [
    1,
    "Which of the following best describes the “marble cake” model of federalism?",
    "National, state and local governments cooperate and share responsibilities",
    "The national government has sole authority over nearly all domestic policy",
    "States and the national government act in separate and distinct spheres",
    "State governments possess powers superior to those of the national government",
    "The marble cake image portrays mixed and overlapping responsibilities. Separate spheres is the “layer cake” model, and the other descriptions do not match either.",
  ],
  [
    1,
    "Why did the Framers make the amendment process difficult?",
    "To ensure that changes reflect broad consensus and not temporary majorities",
    "To prevent any change to the Bill of Rights without the president’s consent",
    "To give the president control over the process of constitutional change",
    "To allow the Supreme Court to propose amendments to the states",
    "Supermajority requirements ensure stability and broad agreement. The process applies to all parts of the Constitution, and neither the president nor the Court has the role described.",
  ],
  [
    1,
    "Which of the following best describes the role of the Electoral College in the original design of the Constitution?",
    "It was a means of choosing the president that did not rely on direct popular vote",
    "It served as an appeals court for disputed elections",
    "It had the power to remove the president from office",
    "It chose members of the Senate in each state",
    "Electors, chosen as each state decides, select the president, a compromise between congressional selection and popular election. It does not hear appeals, remove presidents, or choose senators.",
  ],
  [
    1,
    "Which of the following describes a similarity between the Virginia Plan and the New Jersey Plan?",
    "Both proposed a national government with three branches",
    "Both based representation in the legislature on state population",
    "Both gave every state an equal vote in the legislature",
    "Both would have abolished the state governments entirely",
    "Both plans envisioned legislative, executive, and judicial functions, though they differed on representation. Only the Virginia Plan used population, only the New Jersey Plan gave equal votes, and neither abolished the states.",
  ],
]);

// ------------------------------------------------------------------ unit 2: branches

set(
  "marbury",
  {
    title: "Chief Justice John Marshall, Marbury v. Madison (1803)",
    paragraphs: [
      "“It is emphatically the province and duty of the judicial department to say what the law is. Those who apply the rule to particular cases, must of necessity expound and interpret that rule. If two laws conflict with each other, the courts must decide on the operation of each.”",
    ],
  },
  [
    [
      2,
      "The reasoning in this passage most directly establishes which of the following?",
      "The authority of federal courts to review acts of Congress for constitutionality",
      "The right of the president to appoint federal judges without the consent of the Senate",
      "The power of Congress to remove judges for misconduct or for deciding cases unpopularly",
      "The requirement that every federal case must begin in the Supreme Court itself",
      "Marshall used the idea that courts must choose between a statute and the Constitution to claim the power of judicial review. The other options concern appointments, removal, and original jurisdiction, not the reasoning here.",
    ],
    [
      2,
      "Which of the following is a limit on judicial review?",
      "Courts can act only when a real case or controversy is brought before them",
      "Federal judges must serve fixed terms of six years and then retire from the bench",
      "Congress must approve each ruling of the Court before it takes effect",
      "The Supreme Court may rule only on questions of state law and never national law",
      "The case-or-controversy requirement means courts cannot issue advisory opinions. Federal judges have life tenure, Congress does not approve rulings, and the Court reviews both federal and state law.",
    ],
    [
      2,
      "Which action by Congress would most directly respond to a Supreme Court interpretation of a statute with which it disagrees?",
      "Passing a new law that clarifies the statute’s meaning",
      "Declining to fund the lower federal courts in the next budget",
      "Impeaching the justices who wrote the majority opinion",
      "Asking the president to veto the Court’s ruling before it takes effect",
      "Because statutory interpretation is not constitutional, Congress can amend or clarify the law. Defunding courts and impeaching justices are extreme and rarely used, and the president has no veto over a ruling.",
    ],
  ],
);

set(
  "senate-rules",
  {
    title: "Rules in the two chambers of Congress",
    intro: "Adapted from standard summaries; written for Preplira practice.",
    table: {
      caption: "Selected features",
      headers: ["Feature", "House of Representatives", "Senate"],
      rows: [
        [
          "Members and terms",
          "435 members; two-year terms",
          "100 members; six-year terms, one-third elected every two years",
        ],
        [
          "Debate",
          "Limited by the Rules Committee for each bill",
          "Generally unlimited unless three-fifths vote for cloture",
        ],
        [
          "Unique powers",
          "Originates revenue bills; impeaches",
          "Confirms appointments; ratifies treaties; tries impeachments",
        ],
      ],
    },
  },
  [
    [
      2,
      "Which of the following conclusions is best supported by the table?",
      "Senate rules make it easier for a minority to delay legislation than House rules do",
      "Representatives have longer terms than senators",
      "Only the House has any role in confirming appointments",
      "Senate debate is more limited than House debate",
      "Unlimited debate unless sixty senators vote for cloture lets a minority delay action, while the Rules Committee limits House debate. The table shows senators serve longer, and only the Senate confirms.",
    ],
    [
      2,
      "The number of votes required to end a filibuster in the Senate on most legislation is",
      "sixty",
      "fifty-one",
      "sixty-seven",
      "seventy-five",
      "Cloture on legislation requires three-fifths of the Senate, or sixty votes. A simple majority of fifty-one is not enough, and sixty-seven is the two-thirds needed to convict or override a veto.",
    ],
    [
      2,
      "Which of the following is the best example of the powers listed in the “unique powers” row working as a check on the president?",
      "The Senate declining to approve a treaty signed by the president",
      "The House drafting and passing a bill that raises federal revenue",
      "The House holding a vote to impeach a federal judge for misconduct",
      "The Senate selecting its own presiding officer pro tempore",
      "Treaty ratification requires two-thirds of the Senate, which checks the president’s treaty power. The other actions do not check the president directly.",
    ],
  ],
);

set(
  "veto-scenario",
  {
    title: "A bill and a veto (written for Preplira practice)",
    intro:
      "The House passes a bill on trade by a vote of 250 to 185. The Senate passes the same bill, 58 to 42. The president vetoes the bill and returns it to Congress with a message criticizing its provisions.",
  },
  [
    [
      2,
      "Which of the following is necessary for Congress to enact the bill over the president’s veto?",
      "A two-thirds vote in both the House and the Senate",
      "A simple majority vote in both the House and the Senate",
      "A two-thirds vote in the Senate alone, with the House excused",
      "A three-fourths vote of the state legislatures after passage",
      "An override requires two-thirds of each chamber. The House vote of 250 is 57 percent and the Senate vote of 58 is also below two-thirds, so an override would fail unless votes shift.",
    ],
    [
      2,
      "Based on the vote totals, which statement about the likelihood of an override is most accurate?",
      "An override is unlikely because neither chamber reached two-thirds",
      "An override is certain because both chambers passed the bill",
      "An override is likely because the House vote was above 50 percent",
      "An override is impossible because the president returned it with a message",
      "Two-thirds of 435 is 290 and of 100 is 67; the bill fell short in both chambers. Passage by majority does not guarantee an override, and a veto message does not prevent one.",
    ],
    [
      2,
      "Which of the following would give a president a way to prevent a bill from becoming law without returning it to Congress?",
      "Declining to sign a bill that Congress passed when it adjourns within the ten-day period",
      "Signing the bill with a statement of objection",
      "Returning the bill with a veto message",
      "Sending the bill to the Supreme Court for review",
      "A pocket veto occurs when Congress adjourns and the president does not sign within ten days. The other actions either enact the bill or use the regular veto.",
    ],
  ],
);

set(
  "wpr",
  {
    title: "The War Powers Resolution (1973)",
    intro:
      "A summary written for Preplira practice. The resolution, passed over President Nixon’s veto, requires the president to notify Congress within 48 hours of sending armed forces into hostilities. It directs that forces be withdrawn within 60 days unless Congress declares war or authorizes the action, with an extra 30 days to withdraw. Presidents since then have said the law is unconstitutional but have usually filed reports.",
  },
  [
    [
      2,
      "The War Powers Resolution is best understood as an attempt by Congress to",
      "reassert its role in decisions to commit troops abroad",
      "transfer the power to declare war to the president",
      "limit the powers of the Supreme Court in foreign affairs",
      "reduce the size of the military after the Vietnam War",
      "The resolution responded to presidents’ use of troops without a declaration of war, seeking to restore congressional participation. It did not transfer or limit court powers, or cut the military.",
    ],
    [
      2,
      "Which of the following is evidence that the resolution has limited effect on presidential action?",
      "Presidents have sent forces abroad without a declaration of war and disputed the law’s constitutionality",
      "Congress has declared war on many countries since 1973",
      "The Supreme Court has repeatedly upheld its 60-day limit",
      "Presidents have always sought permission before deploying forces",
      "Presidents have continued to use force with reports rather than approval, and they question the law’s validity, showing limited constraint. Congress has rarely declared war and the Court has avoided the question.",
    ],
    [
      2,
      "The tension between the president’s role as commander in chief and Congress’s power to declare war is an example of",
      "separation of powers",
      "judicial review of executive and legislative action",
      "federalism, the division of authority between nation and states",
      "the elastic clause, which expands the powers of Congress",
      "Overlapping constitutional war powers divided between branches illustrate separation of powers. The other concepts describe court review, national-state relations, and implied powers.",
    ],
  ],
);

set(
  "bureaucracy",
  {
    title: "A policy relationship (written for Preplira practice)",
    intro:
      "A congressional subcommittee on agriculture regularly works with officials of the Department of Agriculture and with representatives of a farm trade association. The association provides campaign contributions and testimony, the committee writes favorable funding laws, and the department carries out programs that benefit association members.",
  },
  [
    [
      2,
      "The relationship described is best known as",
      "an iron triangle",
      "an issue network",
      "divided government",
      "a pocket veto",
      "Mutually beneficial ties among a committee, an agency, and an interest group form an iron triangle. Issue networks are looser and include many actors, and the other terms do not describe this relationship.",
    ],
    [
      2,
      "Which of the following is a likely consequence of this relationship?",
      "Policies that help the group may be favored over broader public concerns",
      "Greater turnover among agency staff after each presidential election takes place",
      "Increased control of the agency by the president’s political appointees alone",
      "Elimination of the need for congressional oversight of the agency’s work",
      "Because the participants benefit one another, policy can serve narrow interests. The arrangement does not increase turnover or presidential control, and oversight remains part of Congress’s role.",
    ],
    [
      2,
      "Which of the following is the most direct way for Congress to oversee the executive branch agency described?",
      "Holding hearings and controlling the agency’s appropriations",
      "Appointing the department’s secretary without any Senate action",
      "Reviewing each of the agency’s decisions in the federal courts",
      "Directing the Supreme Court on how to interpret agency rules",
      "Hearings and the power of the purse are central oversight tools. Appointments require presidential nomination, and Congress does not direct courts.",
    ],
  ],
);

set(
  "eo-table",
  {
    title: "Executive orders issued by two presidents (invented data for Preplira practice)",
    table: {
      caption: "Executive orders per year, first term",
      headers: ["Year", "President A", "President B"],
      rows: [
        ["1", "35", "48"],
        ["2", "28", "60"],
        ["3", "22", "55"],
        ["4", "30", "42"],
      ],
    },
  },
  [
    [
      2,
      "Which of the following statements is supported by the data?",
      "President B issued more executive orders than President A in each year",
      "President A issued more executive orders than President B in the first year",
      "The number of orders issued by both presidents rose each year",
      "The two presidents issued the same number of orders in the third year",
      "In every row President B’s number exceeds President A’s. Neither president’s total rose each year, and the first-year numbers are 35 and 48.",
    ],
    [
      2,
      "Executive orders are best described as",
      "directives that manage operations of the executive branch and have the force of law when grounded in statute or the Constitution",
      "laws passed by Congress and signed by the president",
      "judicial rulings that bind the executive branch",
      "constitutional amendments proposed by the president",
      "Executive orders direct federal agencies and rest on constitutional or statutory authority, though Congress and courts can limit them. They are not statutes, rulings, or amendments.",
    ],
    [
      2,
      "Which of the following is an effective check on a president’s use of executive orders?",
      "Congress passing legislation that conflicts with the order or the courts striking it down",
      "The Senate approving each order within thirty days",
      "The vice president reviewing orders before they take effect",
      "State legislatures voting to suspend orders",
      "Statutes can override orders and courts can find them unlawful. There is no required Senate approval, vice-presidential review, or state suspension.",
    ],
  ],
);

set(
  "divided",
  {
    title: "Presidential success in Congress (invented data for Preplira practice)",
    table: {
      caption: "Share of the president’s priority bills passed",
      headers: ["Period", "Party control", "Share passed"],
      rows: [
        ["Years 1–2", "President’s party controls both chambers", "74%"],
        ["Years 3–4", "Opposition controls the House", "41%"],
        ["Years 5–6", "Opposition controls both chambers", "22%"],
      ],
    },
  },
  [
    [
      2,
      "Which of the following best explains the pattern in the data?",
      "A president’s agenda is more difficult to pass when opposing parties control the legislature",
      "Presidents lose popularity during every term regardless of which party controls Congress",
      "Congress passes fewer bills whenever the president makes frequent use of executive orders",
      "Both chambers pass more bills when the House and Senate are controlled by different parties",
      "Success falls as opposition gains seats, showing the effect of divided government. The data say nothing about popularity or orders.",
    ],
    [
      2,
      "A president facing the situation in years 5–6 is most likely to",
      "rely more on executive orders and appointments",
      "propose constitutional amendments directly to both chambers",
      "ask the Supreme Court to pass the legislation instead",
      "dissolve Congress and call new national elections at once",
      "Presidents blocked in Congress commonly turn to executive actions and appointments. Amendments need supermajorities, courts do not legislate, and the president cannot dissolve Congress.",
    ],
  ],
);

set(
  "gridlock",
  {
    title: "Cartoon description (written for Preplira practice)",
    intro:
      "A cartoon shows two lines of figures labeled “House” and “Senate” each pulling a rope tied to a stalled cart marked “Immigration Bill.” The cart does not move. A bystander labeled “Voter” asks, “Who’s steering?”",
  },
  [
    [
      2,
      "The cartoon is best interpreted as a comment on",
      "difficulty of enacting legislation when the chambers disagree",
      "the success of bicameralism in producing quick compromise between the chambers",
      "the president’s control over the legislative agenda of both chambers",
      "the role of the courts in settling disputes between the House and Senate",
      "The stalled cart shows that when each chamber pulls differently nothing passes, an effect of bicameralism and divided preferences. The cartoon does not show presidential control, quick compromise, or courts.",
    ],
    [
      2,
      "Which institutional feature most directly contributes to the problem the cartoon depicts?",
      "Both chambers must pass identical language before a bill goes to the president",
      "The president can sign a bill into law without any approval from the Senate",
      "Federal courts may amend a bill while it is pending in either chamber",
      "Representatives serve longer terms than senators and so control the agenda",
      "A bill must pass both chambers in the same form, so disagreement blocks action. The other items are incorrect statements about procedure.",
    ],
  ],
);

solo([
  [
    2,
    "Which of the following is a formal power of the vice president?",
    "Presiding over the Senate and casting tie-breaking votes",
    "Introducing bills in the House",
    "Appointing federal judges",
    "Vetoing bills from Congress",
    "The Constitution makes the vice president president of the Senate, voting only to break a tie. The vice president cannot introduce bills, appoint judges, or veto.",
  ],
  [
    2,
    "A bill in the House is sent to the Rules Committee in order to",
    "set the terms for debate and amendment on the floor",
    "decide whether the bill is constitutional before the vote",
    "confirm that the president will agree to sign it",
    "choose the members who will serve on a conference committee",
    "The Rules Committee decides how long the House debates and whether amendments are allowed. Constitutionality is a matter for courts, and the other items are not its function.",
  ],
  [
    2,
    "A conference committee is used to",
    "reconcile differences between the House and Senate versions of a bill",
    "decide which of the president’s nominees the Senate will take up for confirmation",
    "review the executive agreements that the president has made with foreign nations",
    "hold hearings on the qualifications of nominees to the federal courts",
    "A conference committee of members from both chambers works out a single compromise version. It does not handle nominations, executive agreements, or judicial hearings.",
  ],
  [
    2,
    "The practice of members of Congress trading votes so that each gets a benefit for their own districts is called",
    "logrolling",
    "gerrymandering",
    "filibustering",
    "earmarking",
    "Logrolling is vote trading. Gerrymandering concerns district lines, a filibuster is delay, and earmarks are spending set aside for a project.",
  ],
  [
    2,
    "Which of the following is the best example of the “power of the purse”?",
    "Congress reducing funding for a program it opposes",
    "The president refusing to spend money Congress appropriated",
    "The Court ordering a state to pay damages",
    "A governor proposing a state budget",
    "Congress controls spending through appropriations, and cutting funds is an exercise of that power. The other options are executive, judicial, or state actions.",
  ],
  [
    2,
    "The House of Representatives has the sole power to",
    "impeach a federal official",
    "try a federal official after impeachment",
    "ratify treaties",
    "confirm Supreme Court nominees",
    "Only the House can bring articles of impeachment; the Senate tries them. Treaty ratification and confirmation belong to the Senate.",
  ],
  [
    2,
    "A president’s power to grant pardons applies to",
    "offenses against the United States",
    "civil lawsuits between private parties",
    "state crimes in any state",
    "impeachment of the president",
    "Article II lets the president grant reprieves and pardons for federal offenses except impeachment. State crimes and private civil suits fall outside it.",
  ],
  [
    2,
    "Which of the following is an example of the president acting in the role of chief diplomat?",
    "Negotiating a treaty with a foreign government",
    "Signing a bill passed by both chambers into law",
    "Nominating a justice to the Supreme Court",
    "Calling Congress into a special session after an emergency",
    "Negotiating treaties and recognizing foreign governments are diplomatic acts. Signing bills, nominating judges, and convening Congress reflect other roles.",
  ],
  [
    2,
    "Which of the following best describes an executive agreement?",
    "An agreement with a foreign nation made by the president without Senate ratification",
    "A treaty ratified by two-thirds of the Senate",
    "A state compact approved by Congress",
    "A bill the president signs after a conference committee",
    "Executive agreements are made by the president alone and do not need Senate approval. Treaties do, and the other items are different instruments.",
  ],
  [
    2,
    "Which of the following describes the term “discretionary spending”?",
    "Spending that Congress must decide each year through appropriations",
    "Spending required by existing law, such as Social Security benefits",
    "Spending to pay the interest owed on the national debt",
    "Spending by state governments from the federal grants they receive",
    "Discretionary spending is set annually by appropriations, unlike mandatory programs set by law. Interest and state spending are not what the term means.",
  ],
  [
    2,
    "Which of the following is an example of the Supreme Court’s original jurisdiction?",
    "A dispute between two state governments",
    "An appeal from a federal appeals court",
    "A criminal trial of a federal official",
    "A review of an executive order by a district court",
    "Disputes between states are heard by the Supreme Court as a trial court under Article III. Appeals and reviews are appellate jurisdiction.",
  ],
  [
    2,
    "When four justices vote to hear a case, the Court has granted",
    "a writ of certiorari under the rule of four",
    "an amicus curiae brief from an outside organization",
    "a summary judgment without a full hearing",
    "a writ of mandamus ordering a federal official to act",
    "Four votes are enough to grant certiorari and hear a case. Amicus briefs come from outside parties, and mandamus and summary judgment are different orders.",
  ],
  [
    2,
    "Stare decisis refers to",
    "the principle that courts should follow precedent",
    "the Court’s power to review the constitutionality of state laws",
    "the president’s authority to nominate justices of the Supreme Court",
    "the right of an accused person to be represented by a lawyer",
    "Stare decisis encourages consistency by following earlier decisions. Review, nomination, and counsel are separate matters.",
  ],
  [
    2,
    "Which of the following is a major factor in a president’s selection of federal judges?",
    "The nominee’s perceived judicial philosophy",
    "The nominee’s popularity among voters in national public opinion polls",
    "The nominee’s state of residence and nothing else about the record",
    "A vote of the state legislature in the nominee’s home state",
    "Presidents typically choose nominees whose views on interpreting the law match their own. Poll popularity, residence alone, and state legislatures are not decisive.",
  ],
  [
    2,
    "Judicial restraint is best described as",
    "the view that judges should defer to the elected branches and precedent",
    "the view that courts should actively correct policy errors made by legislatures",
    "the practice of declining to hear any case that touches on a political issue",
    "a limit that Congress places on the number of justices on the Court",
    "Restraint holds that judges should limit their role and defer to legislatures. Activism favors correcting policy, and the other options are not what restraint means.",
  ],
  [
    2,
    "Which of the following is a role of the Office of Management and Budget?",
    "Helping the president prepare the federal budget",
    "Writing and introducing legislation on behalf of Congress",
    "Auditing the budgets of state and local governments",
    "Confirming the heads of executive agencies after hearings",
    "The OMB assists the president in preparing and managing the budget. It does not write statutes, audit states, or confirm officials.",
  ],
  [
    2,
    "Which of the following is a characteristic of independent regulatory commissions?",
    "Members are appointed by the president for fixed terms and are insulated from direct presidential removal",
    "Members are elected in national elections",
    "They are part of the legislative branch",
    "They have no authority to make rules",
    "Independent commissions have members with fixed terms and limited removal, so they act apart from daily presidential control. They are not elected, legislative, or without rulemaking power.",
  ],
  [
    2,
    "Which of the following is most likely to occur when Congress delegates broad authority to an executive agency?",
    "The agency writes detailed rules that carry the force of law",
    "The agency passes the statutes that Congress would otherwise have to pass",
    "The agency selects the federal judges who will review its rules",
    "The agency becomes a state government with its own legislature",
    "Agencies fill in the details of statutes through rulemaking. They cannot pass statutes or pick judges.",
  ],
  [
    2,
    "A president’s “bully pulpit” refers to",
    "the use of public speeches to shape opinion and push an agenda",
    "the constitutional power to veto bills that have been passed by both houses",
    "the ability to remove members of the cabinet without Senate approval",
    "the right to address the Supreme Court directly during oral argument",
    "The bully pulpit is the president’s visibility and influence in public debate. The other options are formal powers.",
  ],
  [
    2,
    "Which of the following is a purpose of Senate confirmation of federal judges?",
    "To give the Senate a check on the president’s appointments",
    "To ensure that judges are chosen by popular vote of the people",
    "To allow the House of Representatives to select the nominees",
    "To grant federal judges fixed terms of ten years in office",
    "Confirmation is the Senate’s check on appointments. Judges are not chosen by vote, the House has no role, and tenure is for good behavior.",
  ],
  [
    2,
    "Which of the following is an example of the legislative branch’s oversight of the bureaucracy?",
    "A committee subpoenaing agency records during an investigation",
    "A federal court striking down a state tax on out-of-state businesses",
    "A governor appointing the head of a state agency",
    "A president issuing a pardon to a convicted official",
    "Committees investigate and request records to oversee agencies. The other actions are judicial, state, or executive acts.",
  ],
  [
    2,
    "Which of the following best describes the relationship between the president’s cabinet and the Senate?",
    "The Senate confirms the president’s cabinet nominees",
    "The Senate chooses members of the cabinet from among its own members",
    "The cabinet writes the rules of procedure that govern the Senate",
    "The cabinet may overrule decisions made by the Senate",
    "Cabinet secretaries are nominated by the president and confirmed by the Senate. The Senate does not choose them, and the cabinet has no say over Senate rules.",
  ],
]);

// ------------------------------------------------------------------ unit 3: civil liberties and civil rights

set(
  "tinker",
  {
    title: "Justice Abe Fortas, Tinker v. Des Moines (1969)",
    paragraphs: [
      "“It can hardly be argued that either students or teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate.”",
      "The Court held that students who wore black armbands to protest the Vietnam War could not be punished, because the school had not shown that the protest would substantially disrupt school activities.",
    ],
  },
  [
    [
      3,
      "Which of the following is the most accurate description of the standard the Court applied in Tinker?",
      "Student speech may be restricted only if it would substantially disrupt school",
      "Student speech is protected only when it takes place away from the school grounds",
      "Student speech is protected only if school officials have approved it in advance",
      "Student speech on public issues may be banned whenever the school board objects",
      "The Court allowed restrictions only when speech would materially and substantially interfere with school operations. The other statements would give schools far more control than the Court permitted.",
    ],
    [
      3,
      "The Tinker decision illustrates which of the following?",
      "Constitutional protections extend to minors in public schools",
      "The right of states to regulate student behavior without limits",
      "The principle that symbolic speech is not protected by the First Amendment",
      "The idea that the Bill of Rights applies only to the national government",
      "The Court treated the armbands as symbolic speech and held that the First Amendment, applied to the states through the Fourteenth, protects students. It did not give states unlimited power or deny protection to symbolic speech.",
    ],
    [
      3,
      "Which later Supreme Court case allowed schools to restrict speech in a school-sponsored newspaper?",
      "Hazelwood School District v. Kuhlmeier (1988)",
      "Texas v. Johnson (1989), on burning the flag in protest",
      "Engel v. Vitale (1962), on prayer in public schools",
      "New York Times Co. v. United States (1971), on prior restraint",
      "Hazelwood held that schools may exercise editorial control over school-sponsored publications for legitimate educational reasons. Texas v. Johnson involved flag burning, Engel school prayer, and the Pentagon Papers case prior restraint.",
    ],
  ],
);

set(
  "schenck",
  {
    title: "Justice Oliver Wendell Holmes Jr., Schenck v. United States (1919)",
    paragraphs: [
      "“The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a clear and present danger that they will bring about the substantive evils that Congress has a right to prevent.”",
    ],
  },
  [
    [
      3,
      "The standard described in the passage is best understood as",
      "a limit that lets government restrict speech posing an immediate threat of harm",
      "a rule that forbids every restriction on political speech during times of war",
      "a test used to decide whether a law establishes a religion in violation of the First Amendment",
      "a requirement that speech be reviewed and approved by the government before publication",
      "Holmes allowed speech to be punished when the circumstances created a clear and present danger of harm. The rule does not ban all restrictions, concern religion, or require approval in advance.",
    ],
    [
      3,
      "Which later decision most directly narrowed the government’s ability to punish speech by requiring that it be directed at inciting imminent lawless action?",
      "Brandenburg v. Ohio (1969)",
      "Gitlow v. New York (1925)",
      "Schenck v. United States (1919)",
      "Near v. Minnesota (1931)",
      "Brandenburg replaced the clear and present danger approach with a stricter test of intent to produce imminent lawless action and likelihood of doing so. The other cases either created or applied less protective standards or addressed prior restraint.",
    ],
  ],
);

set(
  "brown",
  {
    title: "Chief Justice Earl Warren, Brown v. Board of Education (1954)",
    paragraphs: [
      "“We conclude that in the field of public education the doctrine of ‘separate but equal’ has no place. Separate educational facilities are inherently unequal.”",
    ],
  },
  [
    [
      3,
      "The Court’s decision in Brown overturned the doctrine established in which earlier case?",
      "Plessy v. Ferguson (1896)",
      "Dred Scott v. Sandford (1857)",
      "Korematsu v. United States (1944)",
      "Lochner v. New York (1905)",
      "Plessy had upheld segregation under the doctrine of separate but equal. Dred Scott concerned citizenship, Korematsu wartime internment, and Lochner economic regulation.",
    ],
    [
      3,
      "Which constitutional provision was the basis of the holding in Brown?",
      "The Equal Protection Clause of the Fourteenth Amendment",
      "The Due Process Clause of the Fifth Amendment alone",
      "The Commerce Clause of Article I, Section 8",
      "The Establishment Clause of the First Amendment, applied to the states",
      "Brown found that segregated public schools denied equal protection of the laws under the Fourteenth Amendment. The other clauses are not the basis of the holding.",
    ],
    [
      3,
      "Which of the following events most directly followed Brown?",
      "Resistance in southern states and federal efforts to enforce desegregation",
      "Immediate and complete integration of every public school in the nation within a year",
      "Passage of the Fifteenth Amendment to protect the right to vote of Black men",
      "A constitutional amendment reversing the Court’s decision and restoring segregation",
      "Many southern officials resisted and the federal government later used troops, courts, and statutes to enforce desegregation. Integration was not immediate, the Fifteenth Amendment dates from 1870, and no amendment overruled Brown.",
    ],
  ],
);

set(
  "harlan",
  {
    title: "Justice John Marshall Harlan, dissent in Plessy v. Ferguson (1896)",
    paragraphs: [
      "“Our Constitution is color-blind, and neither knows nor tolerates classes among citizens. In respect of civil rights, all citizens are equal before the law.”",
    ],
  },
  [
    [
      3,
      "Harlan’s statement is most consistent with which later principle?",
      "Government may not classify people by race in law",
      "States may regulate private contracts to promote equality",
      "Congress may regulate all private clubs",
      "Federal courts must apply local custom in deciding discrimination cases",
      "Harlan’s view that the law should not treat citizens differently by race anticipated later equal protection doctrine. The other statements are not what he argued.",
    ],
    [
      3,
      "The majority in Plessy upheld a Louisiana law requiring separate railway cars on the ground that",
      "separate facilities were constitutional if they were equal",
      "the Fourteenth Amendment did not apply to railroads",
      "the law was a valid use of national power under the Commerce Clause",
      "segregation was a private choice and not a government act",
      "The majority applied the separate-but-equal reasoning. It did not hold that the amendment was inapplicable, that Congress had acted, or that the law was private.",
    ],
  ],
);

set(
  "fourteenth",
  {
    title: "Fourteenth Amendment, Section 1 (1868)",
    paragraphs: [
      "“All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.”",
    ],
  },
  [
    [
      3,
      "The process by which the Supreme Court has applied most of the protections of the Bill of Rights to state governments is called",
      "selective incorporation",
      "judicial restraint, in which courts defer to elected branches",
      "nullification, in which states reject national law",
      "concurrent powers shared by the nation and the states",
      "The Court has held that most Bill of Rights protections are incorporated into the Due Process Clause, binding the states. The other terms refer to different ideas.",
    ],
    [
      3,
      "Which of the following Supreme Court cases applied the Second Amendment to state and local governments?",
      "McDonald v. City of Chicago (2010)",
      "District of Columbia v. Heller (2008)",
      "United States v. Miller (1939)",
      "Barron v. Baltimore (1833)",
      "McDonald incorporated the right to keep and bear arms against states. Heller concerned a federal enclave, Miller a federal law, and Barron held that the Bill of Rights did not apply to states.",
    ],
    [
      3,
      "Which of the following policies would be most likely to be challenged under the Equal Protection Clause?",
      "A state law that denies public benefits to a group of residents based on national origin",
      "A federal law that regulates interstate trade",
      "A county tax on gasoline",
      "A national regulation of broadcast licenses",
      "Classifications that treat groups differently are tested under equal protection. Trade regulation, gasoline taxes, and licensing are not discriminatory classifications.",
    ],
  ],
);

set(
  "cases-table",
  {
    title: "Selected Supreme Court cases involving rights of the accused",
    intro: "Summaries written for Preplira practice.",
    table: {
      caption: "Cases and holdings",
      headers: ["Case", "Facts", "Holding"],
      rows: [
        [
          "Gideon v. Wainwright (1963)",
          "A poor defendant in a state felony trial asked for a lawyer and was refused",
          "States must provide counsel to defendants who cannot afford one in felony cases",
        ],
        [
          "Mapp v. Ohio (1961)",
          "Police searched a home without a valid warrant and found evidence",
          "Illegally obtained evidence cannot be used in state courts",
        ],
        [
          "Miranda v. Arizona (1966)",
          "A suspect confessed during police questioning without being told of his rights",
          "Suspects in custody must be told of their rights before questioning",
        ],
      ],
    },
  },
  [
    [
      3,
      "Which amendment is the basis of the holding in Gideon?",
      "Sixth Amendment",
      "Fourth Amendment",
      "Eighth Amendment",
      "Tenth Amendment",
      "The Sixth Amendment guarantees the assistance of counsel. The Fourth concerns searches (Mapp), and the Eighth and Tenth are unrelated.",
    ],
    [
      3,
      "The exclusionary rule established in Mapp is best described as",
      "a rule that bars use of unlawfully gathered evidence at trial",
      "a requirement that police tell suspects their rights before questioning",
      "a rule that prohibits police from making any arrest without a warrant",
      "a right to refuse to testify against oneself in a criminal case",
      "The exclusionary rule prevents illegally obtained evidence from being admitted. The other options describe Miranda warnings, arrest limits, or the Fifth Amendment’s right against self-incrimination.",
    ],
    [
      3,
      "The cases in the table taken together best illustrate which of the following?",
      "The Supreme Court extended protections for the accused to state proceedings through the Fourteenth Amendment",
      "The Court limited the rights of the accused in the name of public safety",
      "Congress’s power to define crimes for the states",
      "The president’s authority to pardon state offenses",
      "Each decision applied a federal protection against the states, an example of incorporation. They broadened rather than limited rights, and they do not involve Congress or pardons.",
    ],
  ],
);

set(
  "religion",
  {
    title: "A school policy (written for Preplira practice)",
    intro:
      "A public high school principal begins each graduation ceremony by asking a local pastor to lead the audience in prayer. A parent whose daughter is graduating sues the district, arguing that the practice violates the First Amendment.",
  },
  [
    [
      3,
      "The parent’s argument is based on which clause of the First Amendment?",
      "The Establishment Clause",
      "The Free Exercise Clause",
      "The Free Speech Clause",
      "The Petition Clause",
      "Government sponsorship of prayer raises Establishment Clause concerns. The Free Exercise Clause protects individuals’ religious practice, and speech and petition are different rights.",
    ],
    [
      3,
      "Which Supreme Court decision is the most relevant precedent for the parent?",
      "Engel v. Vitale (1962)",
      "Wisconsin v. Yoder (1972)",
      "Employment Division v. Smith (1990)",
      "Schenck v. United States (1919)",
      "Engel held that state-sponsored prayer in public schools violates the Establishment Clause. Yoder and Smith concern free exercise, and Schenck concerns speech.",
    ],
    [
      3,
      "The district’s best argument in response would be that",
      "a brief invocation is a ceremonial tradition that does not coerce students",
      "the First Amendment does not apply to public schools at all",
      "the Establishment Clause protects only against an officially established church",
      "the prayer was chosen by students in a vote of the whole district",
      "Defenders of such practices argue that they are ceremonial and noncoercive. The amendment applies to schools through incorporation and is not limited to formal state churches, and the facts say the principal arranged the prayer.",
    ],
  ],
);

set(
  "voting-rights",
  {
    title: "Voting Rights Act of 1965",
    intro:
      "A summary written for Preplira practice. The act prohibited literacy tests and other devices that denied the vote on account of race. Section 5 required states and counties with histories of discrimination to obtain federal approval of changes to voting rules. In Shelby County v. Holder (2013), the Supreme Court held that the formula used to decide which places were covered was unconstitutional because it relied on outdated data.",
  },
  [
    [
      3,
      "The Voting Rights Act of 1965 was passed by Congress under the authority of which constitutional provision?",
      "The Fifteenth Amendment’s grant of power to enforce the right to vote",
      "The Nineteenth Amendment’s protection of voting rights for women",
      "The Twenty-Fourth Amendment’s ban on the poll tax in federal elections",
      "The Tenth Amendment’s reservation of powers to the states",
      "The Fifteenth Amendment forbids denial of the vote based on race and gives Congress power to enforce it. The others concern gender, poll taxes, and state powers.",
    ],
    [
      3,
      "The Shelby County decision most directly affected which of the following?",
      "The federal government’s ability to review changes to election laws in states with a history of discrimination",
      "The ban on literacy tests",
      "The ability of states to count enslaved persons for representation",
      "Congress’s power to ratify amendments",
      "By striking down the coverage formula, the Court ended the practice of preclearance as applied to those jurisdictions until Congress updates it. The ban on literacy tests stayed in effect.",
    ],
    [
      3,
      "Which of the following is the best example of the type of barrier the act was designed to remove?",
      "A requirement that voters pass a test of reading or interpretation before registering",
      "A rule requiring that voters be eighteen",
      "A rule that voters must register before an election",
      "A rule requiring citizenship to vote",
      "Tests with discretionary administration were used to keep Black citizens from voting. Age, registration deadlines, and citizenship are different, generally accepted rules.",
    ],
  ],
);

solo([
  [
    3,
    "Which of the following best describes “prior restraint”?",
    "Government action that blocks publication before it occurs",
    "Punishment of a speaker for speech after it has been published",
    "A rule requiring speakers to obtain a permit to use a public park",
    "A ban on political speech inside a nonpublic forum such as a courtroom",
    "Prior restraint stops speech before it is made and carries a heavy presumption against validity. Post-publication punishment, permits, and forum limits are different.",
  ],
  [
    3,
    "In New York Times Co. v. United States (1971), the Supreme Court held that",
    "the government had not met its heavy burden to justify stopping publication of classified documents",
    "the press had no right to publish classified documents",
    "the president may censor documents to protect national security",
    "Congress may require newspapers to submit articles for approval",
    "The Court ruled that the government could not prevent publication of the Pentagon Papers without strong justification. It did not allow censorship or approval.",
  ],
  [
    3,
    "In Texas v. Johnson (1989), the Supreme Court ruled that",
    "burning the flag as political protest is protected symbolic speech",
    "flag burning may be banned by the states because it threatens public order",
    "states may punish every form of symbolic expression if the message is unpopular",
    "the flag is government property that the states may protect in any manner they choose",
    "The Court held that flag burning expressed a political message protected by the First Amendment. It did not treat the act as a threat or allow broad bans.",
  ],
  [
    3,
    "Which of the following is considered unprotected by the First Amendment?",
    "Speech intended to incite imminent lawless action and likely to do so",
    "Criticism of the president",
    "Distribution of political leaflets",
    "Satire about public officials",
    "Incitement to imminent lawless action is unprotected under Brandenburg. Criticism, leafleting, and satire are protected.",
  ],
  [
    3,
    "The Lemon test is used to determine whether a government action",
    "violates the Establishment Clause",
    "violates the Free Exercise Clause",
    "violates the right to bear arms",
    "abridges the freedom of the press",
    "Lemon v. Kurtzman created a three-part test for laws touching religion, asking about secular purpose, primary effect, and entanglement. It does not address the other rights.",
  ],
  [
    3,
    "Wisconsin v. Yoder (1972) is most closely associated with which principle?",
    "Free exercise of religion may exempt certain families from compulsory school attendance",
    "Public schools may sponsor prayer",
    "The government may require all students to salute the flag",
    "The Fourteenth Amendment bans religious schools",
    "The Court held that Amish parents could keep children out of school after the eighth grade because compulsory attendance burdened their religion. The other options do not match.",
  ],
  [
    3,
    "The right to privacy has been inferred by the Supreme Court from",
    "several amendments creating zones of privacy, as in Griswold v. Connecticut (1965)",
    "an explicit clause in Article I",
    "the Tenth Amendment alone",
    "the Guarantee Clause",
    "In Griswold the Court found a right of privacy in the penumbras of several guarantees. The Constitution does not name privacy, and the other sources are not the basis.",
  ],
  [
    3,
    "Which of the following is protected by the Fourth Amendment?",
    "Freedom from unreasonable searches and seizures",
    "The right to a speedy and public trial",
    "Protection from cruel and unusual punishment",
    "Freedom from being tried twice for the same crime",
    "The Fourth Amendment protects against unreasonable searches and seizures. The others are in the Sixth, Eighth, and Fifth Amendments.",
  ],
  [
    3,
    "The Civil Rights Act of 1964 prohibited discrimination in",
    "public accommodations and employment",
    "voter registration and the conduct of elections only",
    "state taxation of interstate commerce and sales",
    "federal elections and the qualifications of candidates only",
    "The act banned discrimination in places such as hotels and restaurants and in employment, and it relied on the Commerce Clause. It was not limited to voting or taxes.",
  ],
  [
    3,
    "Title IX of the Education Amendments of 1972 prohibits",
    "sex discrimination in educational programs that receive federal funds",
    "racial discrimination in private clubs",
    "religious instruction in public schools",
    "discrimination in state licensing",
    "Title IX bars sex discrimination in federally funded education, including athletics. It does not address clubs, religion, or licensing.",
  ],
  [
    3,
    "Which of the following is an example of de facto segregation?",
    "Neighborhood housing patterns that lead to racially separate schools without a law requiring it",
    "A state law requiring separate schools by race",
    "A federal rule requiring integrated schools",
    "A court order to bus students",
    "De facto segregation results from circumstances such as housing, not law. A law requiring segregation is de jure, and the other options are remedies.",
  ],
  [
    3,
    "In Regents of the University of California v. Bakke (1978), the Supreme Court held that",
    "fixed racial quotas were unconstitutional, but race could be one factor",
    "universities may admit students only on the basis of grades and test scores",
    "affirmative action in admissions is required at all public universities",
    "private universities are exempt from every federal law against discrimination",
    "The Court struck the fixed quota while allowing consideration of race among other factors. It did not require affirmative action or limit admission to test scores.",
  ],
  [
    3,
    "Which of the following is an example of a civil right rather than a civil liberty?",
    "Protection against discrimination in employment",
    "Freedom of religion and worship",
    "Freedom of the press from prior restraint",
    "The right against self-incrimination in a criminal case",
    "Civil rights concern equal treatment and protection from discrimination, while civil liberties limit government interference. Religion, press, and self-incrimination are liberties.",
  ],
  [
    3,
    "The Eighth Amendment prohibits",
    "cruel and unusual punishment",
    "double jeopardy, or a second trial for the same offense",
    "unreasonable searches and seizures by the police",
    "establishment of an official national religion by Congress",
    "The Eighth Amendment bars cruel and unusual punishment and excessive bail and fines. The other protections are in other amendments.",
  ],
  [
    3,
    "Which of the following best describes the “right to counsel” as interpreted since Gideon?",
    "A person charged with a serious crime who cannot afford a lawyer is provided one at public expense",
    "Defendants must hire private lawyers",
    "Only federal defendants have a lawyer",
    "A lawyer is allowed only after conviction",
    "Gideon extended the Sixth Amendment right to state felony defendants too poor to hire counsel. It did not limit counsel to federal cases or the time after trial.",
  ],
  [
    3,
    "Which of the following is a goal of affirmative action policies?",
    "To increase opportunities for groups historically excluded from education and employment",
    "To remove federal funding from public schools",
    "To limit voting rights",
    "To prevent states from collecting taxes",
    "Affirmative action aims to remedy past exclusion by expanding access for underrepresented groups. The other options are unrelated.",
  ],
  [
    3,
    "Which constitutional amendment extended the right to vote to women?",
    "Nineteenth Amendment",
    "Fifteenth Amendment",
    "Twenty-Sixth Amendment",
    "Seventeenth Amendment",
    "The Nineteenth Amendment (1920) barred denial of the vote on account of sex. The Fifteenth concerns race, the Twenty-Sixth age, and the Seventeenth election of senators.",
  ],
  [
    3,
    "In Obergefell v. Hodges (2015), the Supreme Court held that",
    "the Fourteenth Amendment requires states to license and recognize same-sex marriages",
    "states may refuse to recognize marriages from other states",
    "marriage is a power reserved exclusively to Congress",
    "the Tenth Amendment bars federal review of marriage laws",
    "The Court found that due process and equal protection guarantee the right to marry for same-sex couples. The other statements are inconsistent with the holding.",
  ],
  [
    3,
    "The “Letter from a Birmingham Jail” is best known as",
    "a defense of nonviolent direct action against segregation",
    "a legal brief filed on behalf of the plaintiffs in Brown v. Board of Education",
    "a speech urging passage of the Voting Rights Act on the House floor",
    "a Supreme Court opinion upholding the Civil Rights Act’s public accommodations rules",
    "Martin Luther King Jr. wrote the letter in 1963 to justify nonviolent protest against segregation. It was not a brief, a speech in Congress, or an opinion.",
  ],
]);

// ------------------------------------------------------------------ unit 4: ideologies and beliefs

set(
  "poll-age",
  {
    title:
      "Support for a national paid-leave law, by age group (invented poll for Preplira practice)",
    intro:
      "A national telephone and online survey of 1,200 adults, margin of error ±3 percentage points.",
    table: {
      caption: "Share who favor a national paid-leave law",
      headers: ["Age group", "Favor", "Oppose", "No opinion"],
      rows: [
        ["18–29", "74%", "17%", "9%"],
        ["30–49", "66%", "27%", "7%"],
        ["50–64", "58%", "35%", "7%"],
        ["65 and older", "51%", "40%", "9%"],
      ],
    },
  },
  [
    [
      4,
      "Which of the following conclusions is best supported by the data?",
      "Support is highest among the youngest respondents and falls with age",
      "A majority of every age group strongly supports the law with very few exceptions",
      "The older a respondent is, the more likely it is that the respondent has no opinion",
      "Opposition to the law is highest among adults between the ages of 30 and 49",
      "Support falls steadily from 74 to 51 percent across the age groups. Not all groups show strong support, no-opinion shares do not rise steadily, and opposition is highest among the oldest.",
    ],
    [
      4,
      "A pollster wants to make sure the survey results can be generalized to all adults. Which of the following is most important?",
      "Selecting respondents randomly from the whole adult population",
      "Surveying only people who volunteer to answer online",
      "Asking questions that lead respondents toward a favorable answer",
      "Interviewing only people in one region",
      "Random sampling gives every adult a chance of selection, which supports generalization. Volunteers, leading questions, and a single region create bias.",
    ],
    [
      4,
      "Given the margin of error, which statement is most accurate?",
      "The difference in support between the 18–29 and 65-and-older groups is larger than the margin of error",
      "The difference between the 50–64 and 65-and-older groups proves that opinion differs in the population",
      "Support among adults aged 30 to 49 must be exactly 66 percent",
      "The margin of error means that the survey results are unreliable",
      "A 23-point gap is far larger than ±3 points. A seven-point gap between adjacent groups is less clear, estimates are approximate, and a margin of error does not make a poll unreliable.",
    ],
  ],
);

set(
  "platforms",
  {
    title: "Two statements on economic policy (written for Preplira practice)",
    paragraphs: [
      "Statement 1: “Government should keep taxes low and regulation light so that businesses can grow and families keep more of what they earn. Private charities and local communities are better placed than Washington to help people in need.”",
      "Statement 2: “Government should use progressive taxes to fund health care, education and income support. Regulation is needed to protect workers and consumers from abuses by powerful corporations.”",
    ],
  },
  [
    [
      4,
      "Which of the following best describes the ideology expressed in Statement 1?",
      "Conservatism, favoring limited government in the economy",
      "Liberalism, favoring an active federal role in reducing inequality",
      "Socialism, favoring public ownership of industry",
      "Authoritarianism, favoring control by a single leader",
      "Low taxes, light regulation, and reliance on private institutions are hallmarks of modern American conservatism. Statement 2 reflects modern liberalism, and neither describes socialism or authoritarianism.",
    ],
    [
      4,
      "A supporter of Statement 2 would most likely favor which of the following?",
      "An expansion of the Affordable Care Act’s subsidies",
      "A repeal of the minimum wage",
      "A cut in the top income tax rate",
      "Block grants that replace national welfare programs",
      "Subsidies to expand health coverage fit the support for government programs in Statement 2. The other options match the first statement’s preference for markets and state flexibility.",
    ],
    [
      4,
      "Which of the following would be considered a libertarian critique of both statements?",
      "Both give government too much power over economic and personal choices",
      "Both reject private property",
      "Both oppose all taxes",
      "Both rely on state ownership of industry",
      "Libertarians favor minimal government in economic and social life and would criticize both statements’ reliance on government, even if to different degrees. They do not reject private property or demand state ownership.",
    ],
  ],
);

set(
  "tax-table",
  {
    title: "Three tax systems applied to two incomes (written for Preplira practice)",
    table: {
      caption: "Tax paid, in dollars",
      headers: ["System", "Income of $20,000", "Income of $100,000"],
      rows: [
        ["System X", "2,000 (10%)", "10,000 (10%)"],
        ["System Y", "1,000 (5%)", "20,000 (20%)"],
        ["System Z", "3,000 (15%)", "10,000 (10%)"],
      ],
    },
  },
  [
    [
      4,
      "Which of the following correctly identifies the systems?",
      "X is proportional, Y is progressive, and Z is regressive",
      "X is progressive, Y is regressive, and Z is proportional",
      "X is regressive, Y is proportional, and Z is progressive",
      "X is proportional, Y is regressive, and Z is progressive",
      "X takes the same percentage from both incomes, Y takes a higher share from the higher income, and Z takes a lower share from the higher income. The other pairings reverse these descriptions.",
    ],
    [
      4,
      "Which ideological position is most likely to favor the structure of System Y?",
      "Liberals who favor redistribution through taxation",
      "Libertarians who favor a flat tax",
      "Conservatives who favor lowering the top rate to promote investment",
      "Anarchists who oppose taxation",
      "A progressive structure raises more from higher incomes to fund services, a liberal preference. Libertarians and conservatives prefer flatter or lower rates, and anarchists oppose taxes.",
    ],
    [
      4,
      "A sales tax is most similar to which of the systems?",
      "System Z, because it takes a larger share of income from lower earners",
      "System Y, because the share of income taken rises as income rises",
      "System X, because the tax paid varies with the income of the buyer",
      "None of the systems, because sales taxes are not collected from income at all",
      "Lower-income households spend more of their income on taxed goods, making sales taxes regressive like Z. They do not increase rates with income or vary with it.",
    ],
  ],
);

set(
  "trust",
  {
    title:
      "Trust in the federal government to do what is right “most of the time” (invented data for Preplira practice)",
    table: {
      caption: "Percentage responding “most of the time” or “just about always”",
      headers: [
        "Year",
        "Respondents who identify with the president’s party",
        "Respondents who identify with the opposing party",
      ],
      rows: [
        ["Year 1", "52%", "18%"],
        ["Year 5", "48%", "12%"],
        ["Year 9", "30%", "49%"],
      ],
    },
  },
  [
    [
      4,
      "The change between Year 5 and Year 9 is best explained by which of the following?",
      "A change in the party of the president between those years",
      "A decline in the population of the country over the period",
      "A national increase in political participation among all groups",
      "A reduction in the number of federal agencies after reorganization",
      "Trust flips between the groups because the party holding the presidency changed, showing that partisanship shapes trust. The other options are not supported.",
    ],
    [
      4,
      "Which of the following is a likely effect of low trust in government?",
      "Lower voter turnout and decreased feelings of political efficacy",
      "More citizens choosing to run for and hold federal office",
      "Greater willingness among citizens to pay higher taxes",
      "An increased belief that each individual vote matters a great deal",
      "Distrust is associated with cynicism and reduced participation. It does not increase taxpaying or efficacy.",
    ],
  ],
);

set(
  "gender-gap",
  {
    title:
      "Vote choice by gender in a recent presidential election (invented data for Preplira practice)",
    table: {
      caption: "Percent voting for each candidate",
      headers: ["Group", "Candidate Reed", "Candidate Torres"],
      rows: [
        ["Men", "55%", "43%"],
        ["Women", "42%", "56%"],
        ["Married voters", "54%", "44%"],
        ["Unmarried voters", "39%", "59%"],
      ],
    },
  },
  [
    [
      4,
      "The data illustrate which of the following?",
      "A gender gap in voting, with women more likely than men to support Torres",
      "A generation gap in voting between younger and older voters in the sample",
      "A regional split in party identification across the states",
      "The influence of campaign contributions on the choices of individual voters",
      "Women favor Torres by 14 points while men favor Reed by 12, a gender gap. The table presents no age, region, or contribution data.",
    ],
    [
      4,
      "Which of the following is the best explanation of why political scientists treat such gaps as evidence of demographic influence on voting?",
      "Group membership is correlated with different policy priorities and life experiences",
      "People of the same gender always vote the same way",
      "Candidates choose their policies according to gender",
      "Voting is determined only by income",
      "Social groups share experiences that shape preferences, which produces patterns in voting. The differences are tendencies, not rules, and do not depend on income alone.",
    ],
  ],
);

solo([
  [
    4,
    "Which of the following is the most influential agent of political socialization in early childhood?",
    "The family",
    "The mass media",
    "Peer groups at work",
    "Political parties",
    "Family is the first and often strongest influence on children’s political attitudes. Media, work peers, and parties play larger roles later.",
  ],
  [
    4,
    "Which of the following is an example of “selective exposure” to political information?",
    "Choosing news sources that agree with one’s existing views",
    "Reading one daily newspaper for an hour each week",
    "Being shown campaign advertisements against one’s own will",
    "Taking a civics course that presents several political views",
    "Selective exposure means seeking information that fits existing beliefs. The other options do not describe choosing consistent sources.",
  ],
  [
    4,
    "A pollster asks, “Do you support the sensible plan to protect children’s health by banning sugary drinks in schools?” The wording is best described as",
    "a push poll or leading question that biases the result",
    "an unbiased wording that gives each side of the issue fairly",
    "a standard measure of political efficacy among respondents",
    "an exit poll conducted with voters after they leave a polling place",
    "Loaded wording such as “sensible” and “protect children” steers respondents, which biases results. It is not neutral, an efficacy measure, or an exit poll.",
  ],
  [
    4,
    "An exit poll is a survey conducted",
    "with voters as they leave the polling place",
    "by mail several months before the election takes place",
    "with candidates immediately after a televised debate",
    "with a random sample of eligible citizens who did not vote",
    "Exit polls interview voters leaving polling places about their choices. The other methods describe different surveys.",
  ],
  [
    4,
    "Which of the following is a typical position of liberals on social issues?",
    "Support for same-sex marriage and abortion rights",
    "Opposition to environmental regulation",
    "Support for school prayer",
    "Support for limiting immigration for economic reasons only",
    "Liberals generally favor expanded personal freedoms on these issues. The other positions are associated with conservatives.",
  ],
  [
    4,
    "Libertarians generally support",
    "minimal government involvement in both economic and personal matters",
    "government control of major industries",
    "laws enforcing traditional moral values",
    "high taxes to fund social programs",
    "Libertarians prefer limited government across economic and social life. Government control, moral laws, and high taxes conflict with this view.",
  ],
  [
    4,
    "Which of the following is an example of political efficacy?",
    "A citizen believing that contacting a legislator can influence policy",
    "A citizen deciding not to vote because individual votes do not seem to matter",
    "A citizen filing and paying federal income taxes on time every single year",
    "A citizen who can name each of the members of the president’s cabinet",
    "Efficacy is a sense that one can affect politics. Refusing to vote reflects low efficacy, and the other options are not efficacy.",
  ],
  [
    4,
    "Which of the following best describes the “rally around the flag” effect?",
    "A temporary rise in presidential approval during a national crisis",
    "A permanent increase in party loyalty",
    "A surge in voter turnout in midterms",
    "A decline in support for the military",
    "Approval often rises briefly when the nation faces a foreign crisis. It is temporary and not tied to turnout or military support.",
  ],
  [
    4,
    "Which of the following explains why the public’s views on issues often change when the president takes a position?",
    "Partisan cues lead supporters to adopt their party leader’s stance",
    "Presidents write the questions that pollsters ask the public",
    "Courts require citizens to adopt the views of the executive branch",
    "The Constitution assigns official opinions to each of the parties",
    "Citizens often follow cues from trusted party leaders, shifting views. The other statements are not accurate.",
  ],
  [
    4,
    "Which of the following is a function of public opinion polls in a democracy?",
    "Providing information to leaders about public preferences",
    "Replacing elections",
    "Enacting laws",
    "Setting court rulings",
    "Polls inform leaders and the public about attitudes, but they do not replace elections or make law.",
  ],
  [
    4,
    "Which of the following is an example of a political value on which most Americans agree?",
    "Belief in equality of opportunity",
    "Support for a particular tax rate",
    "Preference for a specific candidate",
    "Opposition to all regulation",
    "Equality of opportunity, liberty, and individualism are widely shared values. Tax rates, candidates, and regulation divide people.",
  ],
  [
    4,
    "A person who supports a large role for the national government in the economy and in guaranteeing social welfare would be classified as",
    "liberal",
    "conservative",
    "libertarian",
    "traditionalist",
    "Support for national programs and regulation is characteristic of American liberals. Conservatives and libertarians prefer a smaller role.",
  ],
  [
    4,
    "Which of the following is the best example of an economic conservative’s view of the minimum wage?",
    "Raising it may reduce employment, so it should be set by the market or the states",
    "It should be raised to ensure a living wage",
    "It should be eliminated for children",
    "It should be enforced by the courts",
    "Economic conservatives often argue that wage mandates harm employment. The other positions reflect liberal or unrelated views.",
  ],
  [
    4,
    "Which of the following is evidence of the growth of political polarization in Congress?",
    "Fewer members voting with the other party on major bills",
    "More members switching parties during each Congress",
    "A rise in the number of unanimous roll-call votes",
    "A decline in the use of party loyalty in committee assignments",
    "Polarization is shown by fewer cross-party votes and sharper ideological separation. The other options point the opposite way.",
  ],
  [
    4,
    "Which of the following best describes a “swing voter”?",
    "A voter who has no strong party attachment and may choose either party",
    "A voter who always supports one party",
    "A voter who is not registered",
    "A voter who participates only in primaries",
    "Swing voters are not firmly aligned and may vote for either party. Reliable partisans, nonregistered citizens, and primary-only voters are different.",
  ],
  [
    4,
    "Which of the following best describes political ideology?",
    "A coherent set of beliefs about the proper role of government",
    "A voter’s favorite candidate",
    "A list of laws passed by Congress",
    "A court’s judicial philosophy only",
    "Ideology is a consistent set of ideas about government’s role and goals. The other options describe preferences or different concepts.",
  ],
  [
    4,
    "Which of the following is a likely effect of a public policy’s “policy feedback” on opinion?",
    "Beneficiaries of a program become more likely to defend it",
    "Citizens tend to ignore programs from which they benefit directly",
    "Courts remove programs that voters have come to oppose",
    "Both parties adopt the same platform on the program at once",
    "Programs create groups with interests in keeping them, such as seniors with Social Security. The other statements do not reflect this process.",
  ],
  [
    4,
    "In which of the following ways do Supreme Court appointments reflect the ideological goals of presidents?",
    "Presidents nominate justices who are likely to interpret the law in line with their own beliefs",
    "Presidents choose justices by popular vote",
    "Presidents appoint justices for four-year terms",
    "Presidents are bound to choose the longest-serving judge",
    "Presidents seek nominees who share their judicial philosophy. Justices are not elected, serve for life, and are not chosen by seniority.",
  ],
  [
    4,
    "Which of the following describes the term “mandate” in an election?",
    "A claim that a decisive victory gives the winner popular support for policies",
    "A law that requires states to act",
    "A court order to hold a recount",
    "A constitutional provision for appointing electors",
    "Winners often claim a mandate from the voters for their program. The other uses are different meanings of the term.",
  ],
  [
    4,
    "A person who regularly votes for candidates of different parties, depending on the candidate, is practicing",
    "split-ticket voting",
    "straight-ticket voting",
    "retrospective voting",
    "bloc voting",
    "Choosing candidates from different parties on one ballot is split-ticket voting. Straight-ticket voting supports one party, retrospective voting judges past performance, and bloc voting is group-based.",
  ],
]);

// ------------------------------------------------------------------ unit 5: participation

set(
  "farewell",
  {
    title: "George Washington, Farewell Address (1796)",
    paragraphs: [
      "“I have already intimated to you the danger of parties in the State, with particular reference to the founding of them on geographical discriminations. … The alternate domination of one faction over another, sharpened by the spirit of revenge, natural to party dissension, which in different ages and countries has perpetrated the most horrid enormities, is itself a frightful despotism.”",
    ],
  },
  [
    [
      5,
      "Which of the following best states Washington’s concern about political parties?",
      "Partisan struggle could lead to faction rule and weaken the unity of the nation",
      "Parties would give too much power to the judiciary",
      "Parties would reduce the size of the military",
      "Parties would end the use of elections",
      "Washington warned that parties might make one faction dominate another and divide the nation by region. He did not mention courts, the military, or ending elections.",
    ],
    [
      5,
      "Which development in the 1790s most directly illustrates Washington’s concern?",
      "The rivalry between Federalists and Democratic-Republicans",
      "The ratification of the Bill of Rights by the states in 1791",
      "The adoption of the Twelfth Amendment on the election of the president",
      "The passage of the Judiciary Act of 1801 reorganizing the courts",
      "The Federalist and Democratic-Republican divisions over Hamilton’s financial program and foreign policy were the first national parties. The Bill of Rights, Twelfth Amendment, and Judiciary Act are not examples of party struggle in that sense.",
    ],
    [
      5,
      "Which of the following is a function that modern political parties serve?",
      "Recruiting and nominating candidates for office",
      "Writing the criminal law of the federal government",
      "Appointing the justices of the Supreme Court",
      "Counting the ballots in presidential elections in each state",
      "Parties recruit and nominate candidates and organize campaigns. They do not write criminal law, appoint justices, or count votes.",
    ],
  ],
);

set(
  "turnout",
  {
    title:
      "Voter turnout by age and education in a recent election (invented data for Preplira practice)",
    table: {
      caption: "Percent of eligible citizens who voted",
      headers: ["Group", "No college degree", "College degree"],
      rows: [
        ["Ages 18–29", "34%", "58%"],
        ["Ages 30–44", "46%", "69%"],
        ["Ages 45–64", "58%", "78%"],
        ["Ages 65 and older", "67%", "82%"],
      ],
    },
  },
  [
    [
      5,
      "Which of the following is supported by the data?",
      "At every age, voters with a college degree turned out at a higher rate",
      "Young people with degrees voted at a higher rate than older people without degrees",
      "Turnout among those without degrees was higher than among those with degrees at ages 65 and older",
      "Turnout fell as age increased within each education group",
      "In each row the college column is higher. Younger graduates (58%) did not top older non-graduates (67%), and turnout rose with age.",
    ],
    [
      5,
      "Which of the following best explains the difference in turnout between the oldest and youngest groups?",
      "Older citizens have more established voting habits and greater stakes in government programs",
      "Older citizens are required by law to vote",
      "Younger citizens are barred from voting until age 25",
      "Younger citizens have less access to polling places by law",
      "Habit, residential stability, and a stake in programs such as Social Security increase older turnout. There is no mandate, an age limit of 25, or a legal bar for young voters.",
    ],
    [
      5,
      "Which reform would most directly be expected to raise turnout among younger citizens?",
      "Same-day voter registration",
      "Closing polling places on campuses",
      "Shortening early voting",
      "Requiring registration months before an election",
      "Same-day registration reduces barriers that affect mobile young voters. The other changes would increase barriers.",
    ],
  ],
);

set(
  "citizens-united",
  {
    title: "Justice Anthony Kennedy, Citizens United v. FEC (2010)",
    paragraphs: [
      "“If the First Amendment has any force, it prohibits Congress from fining or jailing citizens, or associations of citizens, for simply engaging in political speech.” The Court held that the government may not ban independent political expenditures by corporations and unions, and it left in place limits on direct contributions to candidates.",
    ],
  },
  [
    [
      5,
      "Which of the following developments resulted most directly from the decision?",
      "The growth of super PACs that raise unlimited sums for independent spending",
      "A new federal cap on the total amount that an individual may give to all candidates",
      "Public financing of all general election campaigns for the presidency and Congress",
      "A ban on contributions from corporations to the national party committees",
      "Following the ruling and related decisions, super PACs could raise unlimited funds if they did not coordinate with campaigns. The other options are opposite or not connected.",
    ],
    [
      5,
      "Supporters of the decision would most likely argue that",
      "spending money to communicate political views is a form of protected speech",
      "corporations should be barred from every form of political advocacy and spending",
      "limits on independent spending are needed to prevent corruption and its appearance",
      "campaign spending should be paid for only through public financing of elections",
      "The majority treated independent political spending as speech protected by the First Amendment. The other statements describe critics’ views or unrelated reforms.",
    ],
    [
      5,
      "Which of the following is a limit that remains after the decision?",
      "Contributions to candidates and coordination with campaigns are regulated",
      "All political advertising is banned during the final month before an election",
      "Corporations may give unlimited sums directly to any candidate",
      "Political parties may not raise or spend money in federal elections",
      "The ruling concerned independent expenditures; limits on direct contributions and coordination remain. The other options are inaccurate.",
    ],
  ],
);

set(
  "ec-table",
  {
    title:
      "Electoral votes and popular votes in a hypothetical election (invented data for Preplira practice)",
    intro:
      "In this election, the state’s electoral votes go to the candidate who wins its popular vote. Total electoral votes in the nation: 538.",
    table: {
      caption: "Results in five states",
      headers: ["State", "Electoral votes", "Candidate A", "Candidate B"],
      rows: [
        ["P", "29", "49.8%", "49.5%"],
        ["Q", "16", "48.9%", "50.1%"],
        ["R", "11", "50.6%", "48.4%"],
        ["S", "6", "46.0%", "52.7%"],
        ["T", "3", "53.1%", "44.6%"],
      ],
    },
  },
  [
    [
      5,
      "In which state did Candidate A win electoral votes by the narrowest popular margin?",
      "State P",
      "State Q",
      "State R",
      "State T",
      "In P Candidate A led by 0.3 points, the narrowest among states A won. In Q and S, B won, and R (2.2) and T (8.5) were wider.",
    ],
    [
      5,
      "How many electoral votes in the table did Candidate A win?",
      "43",
      "29",
      "46",
      "35",
      "A won P (29), R (11), and T (3), for 43. The other totals add the wrong states.",
    ],
    [
      5,
      "Which of the following describes a feature of the system shown that critics call a flaw?",
      "A candidate can win the national popular vote and still lose the election",
      "States with small populations are denied any electoral votes under the Constitution",
      "Candidates must win a majority of the popular vote in every state to receive its votes",
      "Presidential electors are selected by the justices of the Supreme Court in each state",
      "Winner-take-all allocation can produce a loser of the popular vote who wins the presidency, as in 2000 and 2016. Small states have at least three votes, a plurality is enough, and electors are chosen as states direct.",
    ],
  ],
);

set(
  "interest-group",
  {
    title: "A lobbying campaign (written for Preplira practice)",
    intro:
      "A national association of nurses wants Congress to pass a bill expanding nurses’ authority to prescribe medicine. The group sends staff to meet with legislators, organizes a letter-writing campaign among its members, files an amicus brief in a related court case, and forms a political action committee to contribute to the campaigns of supportive candidates.",
  },
  [
    [
      5,
      "Which of the following is an example of an “inside strategy” used by the association?",
      "Meeting directly with legislators and staff",
      "Organizing a public letter-writing campaign",
      "Buying television advertisements",
      "Staging a march in the capital",
      "Direct contact with decision-makers is lobbying, an inside strategy. Letter campaigns, ads, and marches are outside strategies aimed at the public.",
    ],
    [
      5,
      "The association’s decision to file an amicus brief shows an attempt to influence which branch of government?",
      "The judicial branch",
      "The legislative branch",
      "The executive branch",
      "The state governments",
      "An amicus brief gives a court information and arguments in a case. It does not directly address Congress, the president, or the states.",
    ],
    [
      5,
      "A challenge that the association may face as it tries to organize more nurses is",
      "the free-rider problem, since nurses may benefit from the policy without joining",
      "the lack of any right to petition the government",
      "the prohibition on forming political action committees",
      "the requirement to register as a political party",
      "Because the benefit of the policy goes to all nurses whether or not they join, some will free-ride. The First Amendment protects petitioning, PACs are legal, and groups need not register as parties.",
    ],
  ],
);

set(
  "media",
  {
    title: "Where adults get political news (invented survey for Preplira practice)",
    table: {
      caption: "Share who say they regularly get news from each source",
      headers: ["Source", "Ages 18–29", "Ages 65 and older"],
      rows: [
        ["Social media", "62%", "14%"],
        ["Television news", "21%", "71%"],
        ["Print newspapers", "5%", "34%"],
        ["Podcasts", "29%", "8%"],
      ],
    },
  },
  [
    [
      5,
      "Which of the following is supported by the data?",
      "Younger adults rely more on digital sources, older adults on traditional ones",
      "Both age groups rely mostly on podcasts as their main regular source of news",
      "Print newspapers are the main regular source of news for younger adults",
      "Older adults use social media more frequently than they watch television news",
      "Younger adults rank social media first and older adults rank television first. Podcasts and print are not the main sources for the young.",
    ],
    [
      5,
      "A concern raised about reliance on social media for news is that",
      "users may be exposed mainly to views that match their own, creating echo chambers",
      "it is illegal in most states to share political news in this way",
      "news posted there must be reviewed by the Federal Communications Commission first",
      "it raises the cost of voting by requiring a paid subscription",
      "Algorithms and sharing patterns can narrow what users see. Sharing is legal, the FCC does not review it, and it does not affect voting cost.",
    ],
    [
      5,
      "Which role of the media is illustrated when reporters investigate and publicize misconduct by a public official?",
      "Watchdog",
      "Gatekeeper",
      "Agenda setter",
      "Socializer",
      "Exposing wrongdoing is the watchdog function. Gatekeeping and agenda setting concern which issues receive coverage, and socialization concerns shaping views.",
    ],
  ],
);

set(
  "district",
  {
    title: "A congressional district map (written for Preplira practice)",
    intro:
      "A state legislature controlled by one party redraws a congressional district so that it stretches in a narrow band across five counties, joining several neighborhoods that mostly vote for the opposing party with a number of rural areas that lean heavily toward the party in control. Critics say that the shape of the district was intended to dilute the votes of the opposing party’s supporters.",
  },
  [
    [
      5,
      "The practice described is best known as",
      "gerrymandering",
      "malapportionment",
      "redlining",
      "reapportionment",
      "Drawing district lines to benefit a party or group is gerrymandering. Malapportionment concerns unequal population, reapportionment is the reallocation of seats among states, and redlining is a housing practice.",
    ],
    [
      5,
      "The Supreme Court case that held that districts must be roughly equal in population is",
      "Baker v. Carr (1962), followed by Reynolds v. Sims (1964)",
      "Marbury v. Madison (1803)",
      "Plessy v. Ferguson (1896)",
      "Engel v. Vitale (1962)",
      "Baker v. Carr opened such cases to court review and Reynolds v. Sims set the one-person, one-vote standard. The other cases involve judicial review, segregation, and prayer.",
    ],
    [
      5,
      "Which of the following is a likely result of the map described?",
      "The map-drawing party wins more seats than its share of the votes",
      "Elections within each district become more competitive from one cycle to the next",
      "The opposing party gains greater representation in the state legislature as a result",
      "The state must hold fewer elections in each decade because of the smaller districts",
      "Packing and cracking opposing voters helps the mapmakers’ party win more seats than votes alone would predict. It reduces competition and representation.",
    ],
  ],
);

set(
  "primary",
  {
    title: "Nominating a candidate (written for Preplira practice)",
    intro:
      "State A holds a closed primary in which only registered members of a party may vote. State B holds an open primary in which any registered voter may choose a party’s ballot on election day. State C uses a caucus, in which party members meet in local gatherings, discuss candidates, and then vote.",
  },
  [
    [
      5,
      "Which of the following is most likely to result from State B’s system compared with State A’s?",
      "More moderate or crossover voters may help choose a party’s nominee",
      "Greater influence over the choice of nominee for the party’s most loyal members",
      "Fewer voters are allowed to take part in choosing the nominee for each party",
      "A requirement that voters declare their party years before the primary takes place",
      "Open primaries let independents and members of the other party take part, which may favor moderates. Closed primaries favor loyalists and restrict participation.",
    ],
    [
      5,
      "Which of the following is a common criticism of caucuses?",
      "They require time and public participation that reduces turnout",
      "They are decided by rulings of the Supreme Court in each state",
      "They allow citizens to vote by mail without attending a meeting",
      "They allow all registered voters to choose either party’s ballot",
      "Caucuses require attendance for hours at set times, which lowers turnout. Courts do not decide them, they do not generally allow mail voting, and open ballots describe open primaries.",
    ],
    [
      5,
      "A candidate who wins the most delegates in primaries and caucuses will most likely",
      "be nominated at the party’s national convention",
      "be elected president automatically without a general election",
      "be chosen for the presidency by a vote of the Supreme Court",
      "win all of the electoral votes in every state in the fall",
      "Delegates won in the primaries and caucuses choose the nominee at the national convention. A nominee must still win the general election.",
    ],
  ],
);

set(
  "thirdparty",
  {
    title: "A third-party candidate in a plurality system (written for Preplira practice)",
    intro:
      "In a House district elected by plurality, Candidate X of one major party receives 44 percent, Candidate Y of the other major party receives 41 percent, and a third-party candidate receives 15 percent. Candidate X wins.",
  },
  [
    [
      5,
      "The result is an example of which of the following?",
      "Winner-take-all elections in single-member districts",
      "Proportional representation of parties in multi-member districts",
      "A runoff election between the two leading candidates",
      "A majority requirement for winning the seat in the first round",
      "In single-member districts the plurality winner takes the seat, a system that discourages third parties. Proportional systems award seats by share, and X did not win a majority.",
    ],
    [
      5,
      "Which of the following explains why third parties struggle to win seats in the United States?",
      "Voters often worry that a vote for a minor party will be wasted",
      "The Constitution forbids the formation of third parties",
      "Third parties are not permitted to appear on any state’s ballot",
      "Congress allots seats in the House by each party’s membership",
      "The spoiler effect leads voters to choose a major party. The Constitution does not ban minor parties, and ballot access is possible though difficult.",
    ],
  ],
);

solo([
  [
    5,
    "Which of the following is a constitutional requirement for voting in federal elections?",
    "A state may not deny the vote to citizens age 18 or older on account of age",
    "A voter must own property",
    "A voter must pass a literacy test",
    "A voter must pay a poll tax",
    "The Twenty-Sixth Amendment lowered the voting age to eighteen. Property, literacy tests, and poll taxes are not allowed as requirements.",
  ],
  [
    5,
    "Which of the following is the best example of a retrospective vote?",
    "Voting against an incumbent because of the state of the economy",
    "Voting for a candidate because of a promise to cut taxes next year",
    "Voting for a party because of a family tradition of support",
    "Choosing a candidate because of the order of names on the ballot",
    "Retrospective voting judges past performance. Promises are prospective, family tradition is party loyalty, and ballot order is unrelated.",
  ],
  [
    5,
    "The “motor voter” law (National Voter Registration Act of 1993) required states to",
    "offer voter registration at motor vehicle offices and public assistance agencies",
    "provide free transportation to polling places",
    "require drivers to vote",
    "give voters licenses",
    "The law made registration easier by offering it at driver’s license offices and other agencies. It did not provide transportation or require voting.",
  ],
  [
    5,
    "A political action committee (PAC) is an organization that",
    "raises money from members and donates to candidates",
    "nominates candidates for office under a party label",
    "decides cases involving election law in state courts",
    "supervises polling places on election day in each county",
    "PACs collect contributions and support campaigns, subject to limits. Parties nominate candidates, courts decide law, and officials run polling places.",
  ],
  [
    5,
    "Which of the following describes a “527” or “super PAC” as distinct from a traditional PAC?",
    "It can raise unlimited sums if it does not coordinate with a campaign",
    "It may donate unlimited funds directly to a candidate’s campaign committee",
    "It must be organized as a part of one of the two national political parties",
    "It is prohibited from spending any money on political advertising",
    "Super PACs make independent expenditures without contribution limits but may not coordinate with campaigns. They cannot give unlimited sums directly, are not part of parties, and do buy ads.",
  ],
  [
    5,
    "Which of the following is a purpose of the Federal Election Commission?",
    "Enforcing campaign finance laws and disclosure",
    "Counting votes in presidential elections",
    "Drawing congressional district lines",
    "Selecting the members of the Electoral College",
    "The FEC administers campaign finance rules. States count votes, draw lines, and choose electors.",
  ],
  [
    5,
    "A “critical election” or realigning election is one in which",
    "major shifts in party coalitions persist for years",
    "voter turnout falls below the level of the previous election",
    "a third party wins the presidency for the first time",
    "the Electoral College ends in a tie, sending the choice to the House",
    "Realignments change the long-term base of the parties, as in 1932. Low turnout, third-party wins, and ties are different.",
  ],
  [
    5,
    "Which of the following is a feature of a winner-take-all electoral system?",
    "The candidate with the most votes wins the office, even without a majority",
    "Seats are divided by each party’s share of votes",
    "Several candidates win each district",
    "Citizens rank their choices",
    "Plurality winner-take-all gives the seat to the top vote-getter. Proportional systems, multi-member districts, and ranked choice work differently.",
  ],
  [
    5,
    "What is the most direct effect of party identification on voting?",
    "Voters tend to support candidates of the party they identify with",
    "Voters always turn out in primary elections to support the nominee of their party",
    "Voters are registered as members of every party that appears on the ballot",
    "Voters choose which party to identify with only after the general election is over",
    "Party identification is a strong predictor of vote choice. It does not guarantee primary voting or multiple registrations.",
  ],
  [
    5,
    "Which of the following was a result of the Twenty-Fourth Amendment (1964)?",
    "States could no longer require a poll tax in federal elections",
    "The voting age was lowered",
    "Women gained the vote",
    "Senators became directly elected",
    "The amendment prohibited poll taxes in federal elections. The other changes came from other amendments.",
  ],
  [
    5,
    "A voter in a primary casts a ballot for a candidate who has never held office because of promises to “shake up Washington.” This voter is most likely motivated by",
    "a desire for change and distrust of established politicians",
    "a long-standing loyalty to a party’s platform that the voter has held since childhood",
    "a retrospective judgment on the performance of the economy over the last four years",
    "a party identification inherited from family members and reinforced by neighbors",
    "An outsider’s appeal often rests on disillusionment with the political establishment. The other motives describe different bases of choice.",
  ],
  [
    5,
    "Which of the following is a purpose of an election “runoff”?",
    "To ensure the winner has a majority when no candidate gets one in the first round",
    "To allow voters to recall an official",
    "To recount the votes when the result is close",
    "To select presidential electors",
    "A runoff between the top finishers produces a majority winner. Recalls, recounts, and elector choice are different procedures.",
  ],
  [
    5,
    "A voter who volunteers for a campaign, attends rallies, and donates money is engaged in",
    "conventional political participation",
    "civil disobedience against a law the volunteer opposes",
    "unconventional participation such as protest marches",
    "political socialization within the family and school",
    "Working for campaigns and donating are conventional ways to take part. Disobedience is unconventional, and socialization is how views form.",
  ],
  [
    5,
    "Which of the following is the best example of a lobbyist’s role?",
    "Providing information to legislators on a bill in support of a client",
    "Writing the final version of a bill in the House Rules Committee",
    "Nominating judges to the federal courts for confirmation by the Senate",
    "Voting on legislation in committee as an elected member of Congress",
    "Lobbyists inform and persuade lawmakers on behalf of clients. They do not write final rules, nominate judges, or vote.",
  ],
  [
    5,
    "The Constitution gives the power to set the “times, places and manner” of holding congressional elections primarily to",
    "state legislatures, subject to regulation by Congress",
    "the president",
    "the Supreme Court",
    "political parties",
    "Article I gives states the first role with Congress able to alter their rules. The president, the Court, and parties have no such constitutional role.",
  ],
  [
    5,
    "Which of the following is an example of unconventional political participation?",
    "A peaceful sit-in at a government office",
    "Voting in a general election for federal office",
    "Writing a letter to a senator about a pending bill",
    "Running for election to a local school board",
    "Protests and sit-ins are unconventional participation. Voting, writing, and running are conventional.",
  ],
  [
    5,
    "Which of the following best describes “incumbency advantage”?",
    "Officeholders seeking reelection win more often because of name recognition and fundraising",
    "Challengers receive more media coverage",
    "Incumbents are barred from running again",
    "Incumbents are chosen by a lottery",
    "Incumbents benefit from name recognition, resources, and constituent service. Challengers do not get more coverage, and there is no such bar or lottery.",
  ],
  [
    5,
    "The Twenty-Second Amendment limits the president to",
    "two elected terms",
    "one six-year term",
    "three four-year terms",
    "terms determined by the Senate",
    "The amendment, ratified in 1951, bars election to a third term. It does not set a single term or give the Senate control.",
  ],
  [
    5,
    "Which of the following is an example of an “open seat” election?",
    "An election in which the incumbent is not running",
    "An election in which one major party fails to nominate any candidate",
    "An election held on a national holiday to raise turnout",
    "An election held in a territory that has no voting representation",
    "An open seat has no incumbent, making races more competitive. The other descriptions are unrelated.",
  ],
]);

// ------------------------------------------------------------------ more mixed sets

set(
  "brutus",
  {
    title: "Two views on the new Constitution (written for Preplira practice)",
    paragraphs: [
      "Writer 1: “A republic works only where citizens know their representatives and can hold them to account. Spread across a continent, the new government will rule people who never see those who govern them, and it will drift toward the rich and well-born.”",
      "Writer 2: “Where the people are many and their interests various, no single group can dominate for long. Representatives chosen by large districts will answer to a broad public rather than to a local faction.”",
    ],
  },
  [
    [
      1,
      "Writer 1 would most likely have supported which of the following?",
      "A bill of rights and stronger protections for state governments",
      "A national bank chartered by Congress",
      "A longer term of office for the president",
      "Ratification without amendments",
      "Anti-Federalists feared distant national power and pressed for a bill of rights and strong states. A national bank, a stronger president, and quick ratification were Federalist positions.",
    ],
    [
      1,
      "The disagreement between the writers is most directly about",
      "whether a large republic protects liberty better than a small one",
      "whether the president should be chosen by an Electoral College rather than by Congress",
      "whether the states should be allowed to keep their own militias after ratification",
      "whether federal judges should serve for life or for a fixed number of years",
      "Writer 1 holds that republics must be small, and Writer 2 echoes Madison’s claim that an extended republic controls faction. The other issues are not what the passages debate.",
    ],
    [
      1,
      "Which provision of the Constitution as ratified most directly answers Writer 1’s concern about distance from the people?",
      "Direct election of members of the House every two years",
      "Appointment of federal judges by the president with the advice of the Senate",
      "Selection of senators by their state legislatures in the original Constitution",
      "Election of the president through a small group of electors chosen by the states",
      "Short two-year terms and direct election keep House members close to voters. The other provisions place distance between officials and the public.",
    ],
  ],
);

set(
  "caseload",
  {
    title: "Supreme Court cases by type of decision (invented data for Preplira practice)",
    table: {
      caption: "Cases decided in one term",
      headers: ["Outcome", "Number"],
      rows: [
        ["Lower-court decision reversed or vacated", "52"],
        ["Lower-court decision affirmed", "18"],
        ["Dismissed or other", "6"],
      ],
    },
  },
  [
    [
      2,
      "Which statement best explains why most cases in the table involve a reversal?",
      "The Court grants certiorari mostly in cases where it sees a reason to correct or clarify lower-court rulings",
      "The Court must review every appeal that is filed in the federal courts",
      "Federal appeals courts have no power to reverse district courts",
      "The Constitution requires each ruling to be overturned once",
      "Certiorari is discretionary and the justices typically pick cases that raise conflicts or errors worth correcting. The Court does not have to hear every appeal, and reversal is not required.",
    ],
    [
      2,
      "Which action by a justice would be an example of judicial activism as often defined?",
      "Striking down a law passed by Congress on the basis of an expansive reading of the Constitution",
      "Declining to hear a case that raises no federal question",
      "Applying a precedent directly on point to a similar case",
      "Waiting for Congress to amend an unclear statute",
      "Activism is often defined as willingness to overturn legislation or precedent to advance a legal vision. The other actions reflect restraint or ordinary adherence to precedent.",
    ],
    [
      2,
      "Compared with the district courts, the Supreme Court’s role is mostly",
      "to settle questions of law that arise from appeals",
      "to hold jury trials in cases involving serious federal crimes",
      "to decide the facts in each dispute that reaches the courts",
      "to supervise the governors of the states as they carry out federal rules",
      "The Court hears legal questions on appeal and does not try cases. Juries and fact-finding occur in trial courts, and governors are outside its supervision.",
    ],
  ],
);

set(
  "ballot-measure",
  {
    title: "A ballot initiative (written for Preplira practice)",
    intro:
      "Citizens of State Q collect signatures from eight percent of voters in the last election to place a proposal on the ballot. The proposal would let voters choose members of the state board of education directly, instead of allowing the governor to appoint them. It passes with 57 percent of the vote.",
  },
  [
    [
      5,
      "The process described is an example of",
      "the initiative, a form of direct democracy at the state level",
      "the referendum, in which the legislature refers a law to voters",
      "recall of a state official",
      "an advisory opinion of the state supreme court",
      "Citizens placing a proposal on the ballot by petition is the initiative. A referendum begins with the legislature, and a recall removes an official.",
    ],
    [
      5,
      "The result would most likely",
      "increase the accountability of board members to voters",
      "reduce the number of statewide elections the state must hold each cycle",
      "make appointments to the board subject to confirmation by the national Senate",
      "remove the board from review by the state’s courts in all disputes",
      "Elections make board members answer to the public directly. They would add elections, not remove them, and involve neither the Senate nor immunity from review.",
    ],
    [
      5,
      "Opponents of this kind of lawmaking are most likely to argue that",
      "it can bypass deliberation and be shaped by well-funded groups",
      "it prevents citizens from voting directly on questions of public policy",
      "it requires the approval of Congress before any measure may be placed on the ballot",
      "it is prohibited by the Tenth Amendment as an infringement on the states",
      "Critics worry that ballot measures replace careful legislative debate and can be driven by money. They do not stop voting, require congressional approval, or violate the Tenth Amendment.",
    ],
  ],
);

set(
  "income-ideology",
  {
    title:
      "Views on a national minimum wage increase, by party identification (invented poll for Preplira practice)",
    table: {
      caption: "Percent who support raising the national minimum wage",
      headers: ["Group", "Support", "Oppose"],
      rows: [
        ["Democrats", "86%", "11%"],
        ["Independents", "63%", "32%"],
        ["Republicans", "38%", "58%"],
      ],
    },
  },
  [
    [
      4,
      "Which of the following is the best conclusion from the data?",
      "Party identification is strongly related to opinion on the issue, though independents lean toward support",
      "The three groups hold nearly identical views",
      "A majority of Republicans support the increase",
      "Independents oppose the increase more than Republicans do",
      "Support falls from 86 to 38 percent across the groups, but independents are 63 percent supportive. Opinions are not alike, Republicans are mostly opposed, and independents are less opposed than Republicans.",
    ],
    [
      4,
      "Which concept best explains the pattern in the table?",
      "Partisanship shapes how citizens evaluate policies",
      "Federalism limits what the states may do under the Supremacy Clause",
      "Judicial review controls the opinions that citizens form about policy",
      "Logrolling shapes the choices that appear on the ballot for voters",
      "Party identification acts as a filter for policy preferences. The other concepts do not explain differences in opinion by party.",
    ],
  ],
);

solo([
  [
    2,
    "A bill the House passed during the 116th Congress was never taken up in the Senate before the term ended. What is the result?",
    "The bill dies and must be reintroduced in the next Congress",
    "The bill becomes law automatically after thirty days of Senate inaction",
    "The bill is sent to the Supreme Court for a decision on its constitutionality",
    "The bill carries over to the next Congress at the stage it had reached",
    "A bill not enacted by the end of the two-year Congress expires. It does not become law by default, go to the courts, or carry over.",
  ],
  [
    2,
    "A member of Congress inserts a provision into a transportation bill that funds a bridge in the member’s own district. This practice is called",
    "earmarking, a way of directing federal money to a local project",
    "filibustering, a way of delaying a vote in the Senate through extended debate",
    "gerrymandering, a way of drawing district lines to favor a party",
    "impoundment, a refusal by the executive to spend money Congress has appropriated",
    "Directed spending for a local project is an earmark, a form of pork-barrel politics. A filibuster delays, gerrymandering concerns districts, and impoundment is executive refusal to spend.",
  ],
  [
    2,
    "In which situation would the Supreme Court most likely have original jurisdiction?",
    "A boundary dispute between two states",
    "A challenge to a federal tax law by a business",
    "An appeal of a conviction in a federal district court",
    "A dispute over a contract between two companies",
    "Article III gives the Court original jurisdiction over disputes between states. The other disputes begin in lower courts.",
  ],
  [
    2,
    "A president appoints a new secretary of state, who is confirmed by a vote of 74 to 24. Which of the following is the most accurate description of this event?",
    "The Senate exercised its advice and consent role under Article II",
    "The House of Representatives exercised its power over presidential appointments",
    "The Supreme Court approved the appointment under its power of judicial review",
    "The president invoked executive privilege to complete the appointment alone",
    "Cabinet appointments require Senate confirmation by majority vote. The House and the Court have no role, and executive privilege concerns withholding information.",
  ],
  [
    3,
    "Police stop a driver for speeding, smell marijuana, and search the car without a warrant. A court must decide whether the evidence may be used. The most relevant constitutional provision is",
    "the Fourth Amendment’s protection against unreasonable searches",
    "the Fifth Amendment’s protection against being tried twice for the same offense",
    "the Sixth Amendment’s guarantee of a speedy and public trial",
    "the Eighth Amendment’s prohibition of excessive fines and bail",
    "The search without a warrant raises the Fourth Amendment question of reasonableness. The other protections concern different issues.",
  ],
  [
    3,
    "A city bans demonstrations in a public park but allows them on city sidewalks. A group challenges the ban. A court is most likely to uphold the ban if the city shows that it is",
    "content-neutral, narrowly tailored to a significant interest, and leaves open other channels of speech",
    "based on the message of the group seeking to demonstrate",
    "designed to stop speech that criticizes city officials",
    "enforced only against groups the city dislikes",
    "Time, place, and manner limits survive if they are content-neutral and reasonably tailored, with alternatives available. Viewpoint-based rules fail.",
  ],
  [
    3,
    "A public university offers a program that sets aside a small number of seats for applicants from historically underrepresented groups. A rejected applicant sues. The challenge is most likely to be brought under",
    "the Equal Protection Clause of the Fourteenth Amendment",
    "the Establishment Clause of the First Amendment as applied by the Court to the states",
    "the Commerce Clause of Article I as interpreted in the modern era",
    "the Takings Clause of the Fifth Amendment protecting private property",
    "Race-conscious admissions are tested under equal protection. The other clauses do not apply to this claim.",
  ],
  [
    3,
    "A state law requires a woman to wait 24 hours before obtaining an abortion. The Supreme Court’s approach in Planned Parenthood v. Casey (1992), which upheld a similar waiting period, was based on whether the law",
    "created an undue burden on the right to the procedure",
    "violated the Second Amendment",
    "regulated interstate commerce",
    "established a religion",
    "Casey replaced the trimester framework with an undue-burden test and found the waiting period permissible. It involved neither the Second Amendment, commerce, nor religion.",
  ],
  [
    3,
    "Students at a public school are told they must recite the Pledge of Allegiance. A student refuses for personal reasons. Which precedent most clearly protects the student’s refusal?",
    "West Virginia State Board of Education v. Barnette (1943)",
    "Schenck v. United States (1919)",
    "Plessy v. Ferguson (1896)",
    "Gideon v. Wainwright (1963)",
    "Barnette held that students cannot be compelled to salute the flag. Schenck concerns wartime speech, Plessy segregation, and Gideon counsel.",
  ],
  [
    4,
    "A survey finds that Americans with higher incomes are more likely to describe themselves as fiscally conservative but socially liberal. This group would most likely support",
    "lower taxes and the legal recognition of same-sex marriage",
    "higher taxes on income and a constitutional ban on abortion in all circumstances",
    "new tariffs on imported goods and the establishment of a national religion",
    "government ownership of the nation’s largest banks and the return of school prayer",
    "Fiscal conservatism with social liberalism implies low taxes and permissive social policy. The other pairs combine positions that do not fit.",
  ],
  [
    4,
    "A political scientist finds that people who attended college are more likely to describe their views as liberal on social issues. The most likely reason is that",
    "college exposes students to diverse people and ideas that shape attitudes",
    "the Constitution requires colleges to teach liberal values to all students",
    "federal law gives college graduates an additional vote in congressional elections",
    "graduates of colleges are barred from voting in party primaries",
    "Education is a socializing experience that affects political attitudes through exposure to varied views. No law requires teaching ideologies or alters voting rights.",
  ],
  [
    5,
    "A candidate for governor spends the final week of the campaign on a bus tour of small towns where she has not campaigned before. Which of the following best explains this strategy?",
    "She hopes to improve turnout and win votes in places where she is less well known",
    "She is required to visit every county by state law",
    "She wants the legislature to nominate her",
    "She believes small towns have more electoral votes",
    "Candidates reach out to unfamiliar voters to broaden support. Visits are not required, legislatures do not nominate governors, and electoral votes are not allocated by town.",
  ],
  [
    5,
    "A state moves its presidential primary from June to February so that the state has more influence over the nomination. This practice is called",
    "frontloading",
    "gerrymandering",
    "logrolling",
    "realignment",
    "Moving primaries earlier to gain influence is frontloading. Gerrymandering concerns district lines, logrolling is vote trading, and realignment is a shift in coalitions.",
  ],
  [
    5,
    "A national interest group buys television ads against a senator who voted against its position, and tells viewers to call the senator. The ads do not ask viewers to vote. This tactic is an example of",
    "an issue advocacy campaign aimed at the public",
    "direct lobbying of a legislator by a registered representative of the group",
    "an amicus brief filed in a case that the senator is following",
    "a campaign contribution made directly to the senator’s reelection committee",
    "Public ads that urge pressure on an official are outside lobbying and fall under issue advocacy. They are not briefs or contributions.",
  ],
  [
    5,
    "A voter in a state requiring photo ID is turned away at the polls because the voter’s ID has expired. Supporters of the requirement would argue that it",
    "prevents fraud and protects confidence in elections",
    "makes voting easier for elderly citizens who no longer drive or travel",
    "guarantees that each district has the same number of registered voters",
    "increases turnout among first-time voters who are registering for the first time",
    "Supporters present ID rules as a way to deter fraud and preserve trust. Critics argue that they burden some voters, and the rule does not concern districts or encourage turnout.",
  ],
]);

export const US_GOVERNMENT_MCQ: Partial<ApBank> = { mcq: items };
