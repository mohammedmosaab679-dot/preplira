import type { ApBank, ApFrq } from "../ap-forms";

const frq: ApFrq[] = [];
const nextId = () => `aas-frq-${frq.length + 1}`;

/** Short answer: a source and three tasks, one point each. Sources are invented for Preplira practice. */
function saq(
  title: string,
  source: string,
  a: [string, string],
  b: [string, string],
  c: [string, string],
) {
  const id = nextId();
  frq.push({
    id,
    title,
    part: "Short answer",
    skill: "Short answer",
    stimulus: { id, title, paragraphs: [`${source} Source written for Preplira practice.`] },
    parts: [a, b, c].map(([prompt, sample], k) => ({
      label: "ABC"[k]!,
      prompt,
      guide: ["1 point: a correct, specific response that answers the task."],
      sample,
    })),
  });
}

saq(
  "West African learning",
  "A traveler’s report from the 1500s notes that the city of Timbuktu has many scholars and booksellers, that manuscripts sell for more than most goods, and that merchants arrive with salt and gold.",
  [
    "Identify one way the report shows West Africa’s connection to long-distance trade.",
    "Salt and gold arrive by caravan, which shows trans-Saharan trade linked the city to other regions.",
  ],
  [
    "Explain one way Islam shaped learning in West African cities.",
    "Islam encouraged literacy and scholarship, and mosques such as Sankore became centers where scholars studied and copied manuscripts.",
  ],
  [
    "Explain one way knowing West African history challenges a common view of Africa before the slave trade.",
    "It shows that Africa had wealthy states, cities and scholars, rather than only isolated villages.",
  ],
);
saq(
  "Narrative of enslavement",
  "A narrative of the 1780s by a formerly enslaved man describes the Middle Passage, its crowding and disease, and urges readers to end the trade.",
  [
    "Identify one purpose of narratives like this one.",
    "They were written to persuade readers to oppose the slave trade and slavery.",
  ],
  [
    "Explain one way the Atlantic trade changed African societies.",
    "It removed millions of people, increased warfare to capture captives, and disrupted families and communities.",
  ],
  [
    "Explain one way people in the diaspora preserved African culture.",
    "Enslaved people kept music, language, foodways and religious practices, as in Gullah communities and spirituals.",
  ],
);
saq(
  "Haiti and the Atlantic world",
  "A planter’s letter of 1802 warns that the example of Saint-Domingue will inspire enslaved people elsewhere and urges stricter control of the enslaved population.",
  [
    "Identify one way the Haitian Revolution affected slaveholders in the United States.",
    "It increased their fear of revolt and led to tighter slave codes and restrictions.",
  ],
  [
    "Explain one way enslaved people in Saint-Domingue achieved their freedom.",
    "They organized a large uprising under leaders like Toussaint Louverture and defeated French, Spanish and British forces.",
  ],
  [
    "Explain one way the Haitian Revolution influenced the wider world.",
    "It inspired abolitionists and showed that enslaved people could overthrow slavery, and it led France to sell Louisiana.",
  ],
);
saq(
  "Resistance in the antebellum South",
  "A newspaper of 1831 reports a rebellion in Virginia led by an enslaved preacher and calls for new laws against assemblies of Black people.",
  [
    "Identify one form of resistance used by enslaved people.",
    "Enslaved people resisted through rebellion, running away, work slowdowns and breaking tools.",
  ],
  [
    "Explain one way slaveholders and the state responded to rebellion.",
    "Legislatures passed stricter slave codes limiting assembly, literacy and movement.",
  ],
  [
    "Explain one way enslaved communities sustained themselves culturally.",
    "They built families, churches and songs that kept hope and identity alive.",
  ],
);
saq(
  "Abolitionist voices",
  "An excerpt from a Black abolitionist newspaper of the 1840s argues that slavery contradicts the nation’s founding principles and demands full citizenship for Black Americans.",
  [
    "Identify one tactic used by Black abolitionists.",
    "They published newspapers, gave lectures, wrote narratives and helped fugitives through the Underground Railroad.",
  ],
  [
    "Explain one way the Fugitive Slave Act of 1850 affected Black northerners.",
    "It increased the risk of kidnapping, so many fled to Canada or joined resistance groups.",
  ],
  [
    "Explain one way the Civil War changed the legal status of enslaved people.",
    "The Emancipation Proclamation and the Thirteenth Amendment moved the nation toward ending slavery.",
  ],
);
saq(
  "Reconstruction",
  "A report of 1868 describes Black voters in a southern state electing delegates and opening schools, while armed groups attack them at night.",
  [
    "Identify one achievement of Black communities during Reconstruction.",
    "They elected officials, founded schools and churches and built institutions.",
  ],
  [
    "Explain one way white southerners resisted Reconstruction.",
    "Groups such as the Klan used violence, and states passed Black Codes.",
  ],
  [
    "Explain one reason Reconstruction ended in 1877.",
    "Northern support weakened, and the Compromise of 1877 withdrew federal troops from the South.",
  ],
);
saq(
  "Debates over strategy",
  "Two speeches of the 1890s and 1900s: one advises economic self-help and accommodation; the other demands political rights and higher education.",
  [
    "Identify one difference between the two approaches.",
    "One accepted segregation while building economic strength, and the other demanded immediate civil and political rights.",
  ],
  [
    "Explain one way the NAACP pursued equality in its early decades.",
    "It used lawsuits and public campaigns, including efforts against lynching.",
  ],
  [
    "Explain one way Black women contributed to the struggle for rights in this period.",
    "Leaders such as Ida B. Wells and Mary Church Terrell led antilynching campaigns and clubs promoting education and uplift.",
  ],
);
saq(
  "The Great Migration",
  "A letter of 1917 from a family in Mississippi to a relative in Chicago asks about jobs, housing and schools in the North.",
  [
    "Identify one reason African Americans left the South.",
    "They were escaping violence, poor wages and Jim Crow restrictions.",
  ],
  [
    "Explain one challenge migrants faced in northern cities.",
    "They faced discrimination in housing and jobs and sometimes violence, as in the Red Summer of 1919.",
  ],
  [
    "Explain one effect of the migration on Black culture or politics.",
    "It built communities such as Harlem that produced the Harlem Renaissance and increased Black political power.",
  ],
);
saq(
  "The Harlem Renaissance",
  "A poem of 1926 proclaims pride in Black identity, with rhythms taken from jazz and the blues, and rejects the idea that Black artists must imitate others.",
  [
    "Identify one theme of Harlem Renaissance writers.",
    "They celebrated Black pride, culture and identity and criticized racism.",
  ],
  [
    "Explain one way Black musicians influenced American culture in the 1920s.",
    "Jazz and blues spread widely and shaped American popular music.",
  ],
  [
    "Explain one way the movement connected to political activism.",
    "Writers and artists supported civil rights groups and used art to challenge stereotypes.",
  ],
);
saq(
  "The legal campaign",
  "A newspaper account of 1954 reports a Supreme Court ruling that segregated public schools deny equal protection, and southern officials promise to resist.",
  ["Identify the case being described.", "It is Brown v. Board of Education of Topeka."],
  [
    "Explain one way southern officials resisted the ruling.",
    "They carried out massive resistance by closing schools and passing laws to delay integration.",
  ],
  [
    "Explain one way the ruling affected the later movement.",
    "It encouraged activists to challenge segregation in other areas and raised national attention.",
  ],
);
saq(
  "Nonviolent direct action",
  "A leaflet of 1960 invites students to join a sit-in at a segregated lunch counter and gives instructions on nonviolent conduct.",
  [
    "Identify one tactic used by civil rights activists.",
    "Activists used sit-ins, boycotts, marches and the Freedom Rides.",
  ],
  [
    "Explain one way federal action responded to the movement.",
    "Congress passed the Civil Rights Act of 1964 and the Voting Rights Act of 1965.",
  ],
  [
    "Explain one way younger activists differed from older leaders.",
    "Younger groups such as SNCC favored grassroots organizing and later Black Power over gradual approaches.",
  ],
);
saq(
  "Black Power and beyond",
  "A pamphlet of 1966 calls for community control of schools and police, pride in African heritage, and economic self-determination.",
  [
    "Identify one goal of the Black Power movement.",
    "It sought self-determination, pride in Black identity and community control.",
  ],
  [
    "Explain one way Black artists responded to political change in the 1960s and 1970s.",
    "The Black Arts Movement produced poetry, theater and music that expressed Black identity and politics.",
  ],
  [
    "Explain one way activists continue to address inequality today.",
    "Movements such as Black Lives Matter challenge policing and disparities in justice, and organizers work on voting rights.",
  ],
);

function dbq(title: string, prompt: string, docs: [string, string][], sample: string) {
  const id = nextId();
  frq.push({
    id,
    title,
    part: "Document-based question",
    skill: "Document-based question",
    stimulus: {
      id,
      title,
      paragraphs: [
        prompt,
        ...docs.map(
          ([who, text], k) => `Document ${k + 1} (${who}; written for Preplira practice): ${text}`,
        ),
      ],
    },
    parts: [
      {
        label: "Essay",
        prompt: `Write an essay that responds to the prompt: ${prompt}`,
        guide: [
          "1 point: responds with a defensible thesis.",
          "1 point: contextualizes the topic.",
          "1 point: uses the content of at least three documents.",
          "1 point: uses the content of at least five documents.",
          "1 point: supports an argument with evidence from the documents.",
          "1 point: uses additional specific evidence beyond the documents.",
          "1 point: explains the point of view, purpose or situation of at least three documents.",
          "1 point: demonstrates a complex understanding through nuance or connection.",
        ],
        sample,
      },
    ],
  });
}

dbq(
  "Resistance to slavery",
  "Evaluate the extent to which enslaved and free Black people shaped the struggle against slavery between 1790 and 1865.",
  [
    [
      "a runaway’s narrative",
      "I was told the road north was long, but a friend in the quarter showed me the stars and the names of safe houses.",
    ],
    [
      "a planter’s diary",
      "Since the rising in Virginia I allow no meetings; the people must be at their quarters by dark.",
    ],
    [
      "a Black convention resolution",
      "We demand the end of slavery and the rights of citizens for all born on this soil.",
    ],
    [
      "a newspaper editorial",
      "The fugitive law makes every man a slave catcher; we will not obey it.",
    ],
    [
      "a Union officer’s report",
      "Hundreds of men have come to our lines, asking to serve, and they fight well.",
    ],
    ["a spiritual’s lyrics", "Swing low, sweet chariot, coming for to carry me home."],
  ],
  "Enslaved and free Black people shaped the struggle against slavery by escaping, rebelling, building a network of aid, writing and organizing conventions, and later fighting for the Union, so their actions pushed the nation toward emancipation though federal and political events were also decisive.",
);
dbq(
  "Reconstruction and its end",
  "Evaluate the extent to which Reconstruction transformed the lives of African Americans between 1865 and 1877.",
  [
    [
      "a freedman’s letter",
      "We have built a schoolhouse with our own hands and the children come at dawn, for learning is what we most desire.",
    ],
    [
      "a state law",
      "No person of color may rent land except in a town or hold a job unless under a written contract with a white master.",
    ],
    [
      "a congressional amendment",
      "All persons born or naturalized in the United States are citizens and entitled to equal protection of the laws.",
    ],
    [
      "a sharecropper’s contract",
      "The tenant shall give one half of the crop and shall buy goods only at the landlord’s store.",
    ],
    [
      "a newspaper report",
      "Armed men rode through the district last night, and the polls were nearly empty today.",
    ],
    [
      "a Black legislator’s speech",
      "We ask only for equality before the law and the chance to earn a living.",
    ],
  ],
  "Reconstruction transformed Black life through citizenship, voting, schools and political office, but sharecropping, Black Codes and violence limited gains, so the change was real but incomplete and was reversed after 1877.",
);
dbq(
  "The Great Migration",
  "Evaluate the extent to which the Great Migration changed African American communities and national life between 1910 and 1940.",
  [
    [
      "a migrant’s letter",
      "I am anxious to reach Chicago, for the wages here are poor and the schools for my children close in the planting season.",
    ],
    ["a newspaper advertisement", "Come north, where there are jobs and a vote for every man."],
    [
      "a settlement worker’s report",
      "The newcomers crowd into rooms in the old districts, and landlords charge them double.",
    ],
    [
      "a poem from Harlem",
      "We are the new Negro, the artist, the singer, proud of the color of our skin.",
    ],
    ["a union leader’s speech", "Black workers shall not be shut out of the unions or the shops."],
    [
      "a city official’s memo",
      "The disorder in July followed a clash at the beach; many homes were burned.",
    ],
  ],
  "The Great Migration changed Black communities by creating strong northern cities, new culture, and political power, though discrimination and violence persisted, so it brought opportunity but not equality.",
);
dbq(
  "The Civil Rights Movement",
  "Evaluate the extent to which grassroots activism, rather than federal action, brought about civil rights change between 1954 and 1968.",
  [
    [
      "a boycott flyer",
      "Do not ride the buses on Monday; stay off until we are treated as citizens.",
    ],
    ["a Supreme Court summary", "Separate educational facilities are inherently unequal."],
    [
      "a student organizer’s memo",
      "We must go into the counties and work with local people who have never voted.",
    ],
    [
      "a presidential address",
      "It is time that this nation fulfilled its promise; I ask Congress to pass a strong law.",
    ],
    [
      "a Black Power pamphlet",
      "We cannot wait for others to grant us rights; we must control our schools and our neighborhoods.",
    ],
    [
      "a sheriff’s statement",
      "The state will not be told by outsiders how to manage our local affairs.",
    ],
  ],
  "Grassroots activism, through boycotts, sit-ins and voter registration, created pressure that moved the federal government to act through the courts and Congress, so change depended on both local movements and national decisions, with activism the main force.",
);
dbq(
  "Culture and identity",
  "Evaluate the extent to which African American culture shaped American society between 1920 and 1980.",
  [
    [
      "a jazz musician’s interview",
      "We played what we felt, and soon every dance hall in the country wanted it.",
    ],
    ["a poet’s essay", "The Negro artist can express his dark-skinned self without fear or shame."],
    [
      "a gospel singer’s memoir",
      "The church was where we learned to sing, and where we learned to organize.",
    ],
    [
      "a sports editor’s column",
      "A man in a ball cap has done more for integration than a hundred speeches.",
    ],
    [
      "a Black Arts manifesto",
      "Art must be for the people, and it must tell the truth of our lives.",
    ],
    [
      "a record executive’s memo",
      "Teenagers of every color are buying these records; we should promote them widely.",
    ],
  ],
  "African American culture shaped American society by creating jazz, blues, gospel and literature that spread widely, by challenging segregation in sports and arts, and by building institutions of identity, though discrimination often limited credit and reward.",
);

function pvq(
  title: string,
  scenario: string,
  a: [string, string],
  b: [string, string],
  c: [string, string],
) {
  const id = nextId();
  frq.push({
    id,
    title,
    part: "Project validation question",
    skill: "Project validation question",
    stimulus: { id, title, paragraphs: [`${scenario} Scenario written for Preplira practice.`] },
    parts: [a, b, c].map(([prompt, sample], k) => ({
      label: "ABC"[k]!,
      prompt,
      guide: ["1 point: a specific response that answers the task."],
      sample,
    })),
  });
}

pvq(
  "A student project on a local church",
  "A student plans a project on how a local Black church organized voter registration in the 1960s, using oral histories, church bulletins and newspaper articles.",
  [
    "Identify one source the student could use as a primary source.",
    "Church bulletins from the 1960s would be a primary source.",
  ],
  [
    "Explain one way oral histories strengthen the project.",
    "They give personal accounts and details that written records omit.",
  ],
  [
    "Explain one limitation of relying on oral histories alone.",
    "Memories can fade or change, so claims should be checked against documents.",
  ],
);
pvq(
  "A student project on a neighborhood",
  "A student plans a project on how redlining affected a Black neighborhood, using maps, loan records and interviews.",
  [
    "Identify one source that shows the policy’s effect on lending.",
    "Federal loan maps and bank records would show where loans were denied.",
  ],
  [
    "Explain one way interviews add evidence.",
    "Residents can describe the effect on housing and family wealth.",
  ],
  [
    "Explain one way the student could address bias in a source.",
    "The student could compare sources from different perspectives and check each author’s purpose.",
  ],
);
pvq(
  "A student project on a musical form",
  "A student plans a project on how the blues developed in the Mississippi Delta, using recordings, folklore collections and scholarly books.",
  [
    "Identify one primary source for the project.",
    "Early blues recordings made at the time are primary sources for the project.",
  ],
  [
    "Explain one way a scholarly book helps the project.",
    "It offers analysis and context that interpret the recordings.",
  ],
  [
    "Explain one question the student could ask about the blues and the Great Migration.",
    "How did migrants carry the blues north and then change it in the cities?",
  ],
);
pvq(
  "A student project on a school",
  "A student plans a project on how a local school was desegregated, using court records, yearbooks and interviews with alumni.",
  [
    "Identify one way court records support the project.",
    "They show the legal arguments and orders that required integration.",
  ],
  [
    "Explain one way yearbooks might be used.",
    "They show changes in who attended the school over time.",
  ],
  [
    "Explain one way the student could evaluate the credibility of an interview.",
    "The student could check details against records and consider the speaker’s perspective.",
  ],
);
pvq(
  "A student project on a business",
  "A student plans a project on a Black-owned business district in the early 1900s, using newspaper advertisements, city directories and family papers.",
  [
    "Identify one source that shows the businesses that existed.",
    "City directories from the period list the businesses and their owners.",
  ],
  [
    "Explain one way family papers help the project.",
    "They give personal views on starting and running a business.",
  ],
  [
    "Explain one reason the district may have thrived despite segregation.",
    "Segregation limited access to white-owned businesses, so Black customers supported local businesses.",
  ],
);

export const AFRICAN_AMERICAN_STUDIES_FRQ: Partial<ApBank> = { frq };
