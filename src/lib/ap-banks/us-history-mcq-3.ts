import type { ApBank } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP U.S. History Section I, Part A, third pool: stimulus-based sets for periods 6-9 (1865 to the
 * present). Sources are short public-domain texts or US federal documents, plus two summaries
 * written for Preplira practice. Wrong choices are real history that does not fit the source.
 */

type Q = [skill: string, prompt: string, key: string, w1: string, w2: string, w3: string, why: string];
type Item = Omit<TrackQuestion, "id"> & { id: string };

let placed = 0;
const ORDER = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2, 1, 3, 3, 1, 2, 0];
/** Shorter wording for answer keys, so the key is not routinely the longest choice. */
const K: Record<string, string> = {
  "ush3-washington-1895-1": "Gradual economic progress, accepting social separation for now.",
  "ush3-washington-1895-2": "W. E. B. Du Bois and others demanding full rights immediately.",
  "ush3-sherman-1890-2": "Enforcement was uneven, and it was used against unions too.",
  "ush3-zimmermann-1917-1": "It raised support for war by showing Germany courting a neighbor.",
  "ush3-zimmermann-1917-3": "The 1916 American expedition into Mexico after Pancho Villa’s raid.",
  "ush3-zimmermann-1917-4": "Conscription and new agencies directing industrial production.",
  "ush3-schenck-1919-1": "Distributing leaflets urging resistance to the draft in wartime.",
  "ush3-schenck-1919-3": "Brandenburg v. Ohio, requiring imminent lawless action.",
  "ush3-schenck-1919-4": "The Sedition Act of 1918, criminalizing disloyal speech.",
  "ush3-harding-1920-4": "Wilson championed active world leadership; Harding stressed national focus.",
  "ush3-hughes-1926-3": "Create to suit their own vision, whether or not white audiences approve.",
  "ush3-wagner-1935-1": "Depression unrest and hopes of raising buying power.",
  "ush3-wagner-1935-2": "turned toward protecting the right to organize.",
  "ush3-wagner-1935-3": "Union membership surged, including CIO mass-production organizing.",
  "ush3-wagner-1935-4": "The Taft-Hartley Act of 1947, restricting union tactics.",
  "ush3-fdr-1937-2": "judges success by help to the poor, not business gains.",
  "ush3-fdr-1937-3": "The court-packing plan, which divided his party.",
  "ush3-fdr-1937-4": "The FHA and the Housing Authority.",
  "ush3-infamy-1941-3": "Defense production drew women and Black workers into factories.",
  "ush3-infamy-1941-4": "The relocation of 120,000 Japanese Americans.",
  "ush3-executive-orders-1941-48-1": "Pressure from A. Philip Randolph’s planned march on Washington.",
  "ush3-executive-orders-1941-48-2": "Source A covered defense jobs, and Source B covered the military.",
  "ush3-executive-orders-1941-48-3": "postwar activism and Cold War concern for America’s image.",
  "ush3-executive-orders-1941-48-4": "Both used executive power rather than a new act of Congress.",
  "ush3-suburbs-1950s-1": "Federal policy fueled suburbs while excluding Black families.",
  "ush3-suburbs-1950s-2": "Veterans marrying and buying after the war.",
  "ush3-cuba-1962-1": "A blockade would count as an act of war; quarantine was limited.",
  "ush3-cuba-1962-3": "Missile withdrawal for a pledge not to invade Cuba.",
  "ush3-kennedy-rights-1963-1": "Birmingham violence and the Alabama campus standoff.",
  "ush3-kennedy-rights-1963-2": "persuade Congress to act on civil rights.",
  "ush3-kennedy-rights-1963-4": "called for sweeping legislation on moral grounds.",
  "ush3-vra-1965-2": "used tests and intimidation to block Black voters.",
  "ush3-vra-1965-3": "Black registration in the South rose sharply.",
  "ush3-tinker-1969-4": "Hazelwood v. Kuhlmeier (1988), limiting student papers.",
  "ush3-carter-1979-1": "energy shortages, inflation and distrust after Vietnam.",
  "ush3-carter-1979-2": "The Iranian Revolution, which cut oil exports.",
  "ush3-carter-1979-3": "Voters chose Ronald Reagan, who promised optimism.",
  "ush3-carter-1979-4": "Confidence in progress and institutions had eroded.",
  "ush3-berlin-1987-1": "Gorbachev’s reforms offered new openings.",
  "ush3-berlin-1987-2": "The INF Treaty signed in December 1987.",
  "ush3-berlin-1987-4": "openly demanded the end of Soviet control.",
  "ush3-immigration-1965-1": "It ended national quotas, favoring family and skills.",
  "ush3-immigration-1965-2": "Civil rights pressure for equality.",
  "ush3-immigration-1965-3": "Asian and Latin American arrivals grew; Europe’s share fell.",
  "ush3-immigration-1965-4": "1924 used quotas favoring Europeans; 1965 used family and skills.",
};

/** Builds one stimulus set. The key rotates through the four positions. */
function set(p: TrackPassage, qs: Q[]): Item[] {
  return qs.map(([skill, prompt, key, w1, w2, w3, why], i) => {
    const at = ORDER[placed++ % ORDER.length]!;
    const choices = [w1, w2, w3];
    const id = `${p.id}-${i + 1}`;
    choices.splice(at, 0, K[id] ?? key);
    return { id, skill, prompt, choices, answer: at, explanation: why, passage: p };
  });
}

const SRC = "Excerpt, abridged.";

// ---------------------------------------------------------------- Period 6 (1865-1898)

const chineseExclusion: TrackPassage = {
  id: "ush3-chinese-exclusion-1882",
  title: "Chinese Exclusion Act, federal law, 1882",
  intro: "Signed by President Chester A. Arthur. " + SRC,
  paragraphs: [
    "“Whereas, in the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof: Therefore, Be it enacted … That from and after the expiration of ninety days next after the passage of this act, and until the expiration of ten years next after the passage of this act, the coming of Chinese laborers to the United States be, and the same is hereby, suspended; and during such suspension it shall not be lawful for any Chinese laborer to come, or having so come after the expiration of said ninety days, to remain within the United States.”",
  ],
};

const chiefJoseph: TrackPassage = {
  id: "ush3-chief-joseph-1877",
  title: "Chief Joseph of the Nez Perce, surrender speech, October 1877",
  intro: "As translated and recorded by officers of the United States Army. " + SRC,
  paragraphs: [
    "“I am tired of fighting. Our chiefs are killed. … It is cold, and we have no blankets. The little children are freezing to death. … Hear me, my chiefs. I am tired; my heart is sick and sad. From where the sun now stands I will fight no more forever.”",
  ],
};

const washington: TrackPassage = {
  id: "ush3-washington-1895",
  title: "Booker T. Washington, address at the Cotton States and International Exposition, Atlanta, 1895",
  intro: SRC,
  paragraphs: [
    "“To those of the white race who look to the incoming of those of foreign birth and strange tongue and habits for the prosperity of the South, were I permitted I would repeat what I say to my own race, ‘Cast down your bucket where you are.’ … In all things that are purely social we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress.”",
  ],
};

const sherman: TrackPassage = {
  id: "ush3-sherman-1890",
  title: "Sherman Antitrust Act, Section 1, federal law, 1890",
  intro: SRC,
  paragraphs: [
    "“Every contract, combination in the form of trust or otherwise, or conspiracy, in restraint of trade or commerce among the several States, or with foreign nations, is hereby declared to be illegal.”",
  ],
};

// ---------------------------------------------------------------- Period 7 (1890-1945)

const zimmermann: TrackPassage = {
  id: "ush3-zimmermann-1917",
  title: "The Zimmermann Telegram, German Foreign Secretary to the German minister in Mexico, January 1917",
  intro: "Intercepted by British intelligence and shared with the United States. English translation. " + SRC,
  paragraphs: [
    "“We intend to begin on the first of February unrestricted submarine warfare. We shall endeavor in spite of this to keep the United States of America neutral. In the event of this not succeeding, we make Mexico a proposal of alliance on the following basis: make war together, make peace together, generous financial support, and an understanding on our part that Mexico is to reconquer the lost territory in Texas, New Mexico, and Arizona.”",
  ],
};

const schenck: TrackPassage = {
  id: "ush3-schenck-1919",
  title: "Justice Oliver Wendell Holmes Jr., opinion for the Court, Schenck v. United States, 1919",
  intro: SRC,
  paragraphs: [
    "“We admit that in many places and in ordinary times the defendants in saying all that was said in the circular would have been within their constitutional rights. But the character of every act depends upon the circumstances in which it is done. … The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a clear and present danger that they will bring about the substantive evils that Congress has a right to prevent.”",
  ],
};

const harding: TrackPassage = {
  id: "ush3-harding-1920",
  title: "Warren G. Harding, campaign speech in Boston, May 1920",
  intro: SRC,
  paragraphs: [
    "“America’s present need is not heroics, but healing; not nostrums, but normalcy; not revolution, but restoration; not agitation, but adjustment; not surgery, but serenity; not the dramatic, but the dispassionate; not experiment, but equipment; not submergence in internationality, but sustainment in triumphant nationality.”",
  ],
};

const hughes: TrackPassage = {
  id: "ush3-hughes-1926",
  title: "Langston Hughes, “The Negro Artist and the Racial Mountain,” The Nation, June 1926",
  intro: SRC,
  paragraphs: [
    "“We younger Negro artists who create now intend to express our individual dark-skinned selves without fear or shame. If white people are pleased we are glad. If they are not, it doesn’t matter. We know we are beautiful. And ugly too.”",
  ],
};

const wagner: TrackPassage = {
  id: "ush3-wagner-1935",
  title: "National Labor Relations Act (Wagner Act), Section 7, federal law, 1935",
  intro: SRC,
  paragraphs: [
    "“Employees shall have the right to self-organization, to form, join, or assist labor organizations, to bargain collectively through representatives of their own choosing, and to engage in concerted activities, for the purpose of collective bargaining or other mutual aid or protection.”",
  ],
};

const fdr1937: TrackPassage = {
  id: "ush3-fdr-1937",
  title: "President Franklin D. Roosevelt, Second Inaugural Address, January 20, 1937",
  intro: SRC,
  paragraphs: [
    "“I see one-third of a nation ill-housed, ill-clad, ill-nourished. … The test of our progress is not whether we add more to the abundance of those who have much; it is whether we provide enough for those who have too little.”",
  ],
};

const infamy: TrackPassage = {
  id: "ush3-infamy-1941",
  title: "President Franklin D. Roosevelt, address to Congress, December 8, 1941",
  intro: SRC,
  paragraphs: [
    "“Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan. … No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.”",
  ],
};

// ---------------------------------------------------------------- Period 8 (1945-1980)

const executiveOrders: TrackPassage = {
  id: "ush3-executive-orders-1941-48",
  title: "Two executive orders",
  intro: "Source A: Executive Order 8802, President Franklin D. Roosevelt, June 1941. Source B: Executive Order 9981, President Harry S. Truman, July 1948. " + SRC,
  paragraphs: [
    "Source A: “There shall be no discrimination in the employment of workers in defense industries or Government because of race, creed, color, or national origin.”",
    "Source B: “It is hereby declared to be the policy of the President that there shall be equality of treatment and opportunity for all persons in the armed services without regard to race, color, religion or national origin.”",
  ],
};

const suburbs: TrackPassage = {
  id: "ush3-suburbs-1950s",
  title: "The postwar suburbs (written for Preplira practice)",
  paragraphs: [
    "After 1945, returning veterans, a housing shortage and federal mortgage guarantees from the Federal Housing Administration and the GI Bill helped millions of families buy homes in new suburbs such as Levittown. Developers often attached racially restrictive covenants to sales, and federal lenders rated many Black urban neighborhoods as high-risk, so Black families were largely shut out of the new communities. The Federal-Aid Highway Act of 1956 funded an interstate system that made long commutes practical. As middle-class families moved out, many central cities lost tax revenue and jobs, while suburban shopping centers, schools and churches multiplied.",
  ],
};

const cuba: TrackPassage = {
  id: "ush3-cuba-1962",
  title: "President John F. Kennedy, radio and television address, October 22, 1962",
  intro: SRC,
  paragraphs: [
    "“To halt this offensive buildup, a strict quarantine on all offensive military equipment under shipment to Cuba is being initiated. … It shall be the policy of this Nation to regard any nuclear missile launched from Cuba against any nation in the Western Hemisphere as an attack by the Soviet Union on the United States, requiring a full retaliatory response upon the Soviet Union.”",
  ],
};

const kennedyRights: TrackPassage = {
  id: "ush3-kennedy-rights-1963",
  title: "President John F. Kennedy, radio and television report on civil rights, June 11, 1963",
  intro: SRC,
  paragraphs: [
    "“We are confronted primarily with a moral issue. It is as old as the Scriptures and is as clear as the American Constitution. The heart of the question is whether all Americans are to be afforded equal rights and equal opportunities. … Those who do nothing are inviting shame as well as violence.”",
  ],
};

const vra: TrackPassage = {
  id: "ush3-vra-1965",
  title: "Voting Rights Act of 1965, Section 2, federal law",
  intro: SRC,
  paragraphs: [
    "“No voting qualification or prerequisite to voting, or standard, practice, or procedure shall be imposed or applied by any State or political subdivision to deny or abridge the right of any citizen of the United States to vote on account of race or color.”",
  ],
};

const tinker: TrackPassage = {
  id: "ush3-tinker-1969",
  title: "Justice Abe Fortas, opinion for the Court, Tinker v. Des Moines Independent Community School District, 1969",
  intro: SRC,
  paragraphs: [
    "“It can hardly be argued that either students or teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate. … In order for the State in the person of school officials to justify prohibition of a particular expression of opinion, it must be able to show that its action was caused by something more than a mere desire to avoid the discomfort and unpleasantness that always accompany an unpopular viewpoint.”",
  ],
};

// ---------------------------------------------------------------- Period 9 (1980-present)

const carter: TrackPassage = {
  id: "ush3-carter-1979",
  title: "President Jimmy Carter, televised address to the nation, July 15, 1979",
  intro: SRC,
  paragraphs: [
    "“It is a crisis of confidence. It is a crisis that strikes at the very heart and soul and spirit of our national will. … In a nation that was proud of hard work, strong families, close-knit communities, and our faith in God, too many of us now tend to worship self-indulgence and consumption.”",
  ],
};

const berlin: TrackPassage = {
  id: "ush3-berlin-1987",
  title: "President Ronald Reagan, remarks at the Brandenburg Gate, West Berlin, June 12, 1987",
  intro: SRC,
  paragraphs: [
    "“General Secretary Gorbachev, if you seek peace, if you seek prosperity for the Soviet Union and Eastern Europe, if you seek liberalization: Come here to this gate! Mr. Gorbachev, open this gate! Mr. Gorbachev, tear down this wall!”",
  ],
};

const immigration65: TrackPassage = {
  id: "ush3-immigration-1965",
  title: "The Immigration and Nationality Act of 1965 (written for Preplira practice)",
  paragraphs: [
    "Signed by President Lyndon Johnson in 1965, the Immigration and Nationality Act abolished the national-origins quotas that had governed admissions since the 1920s. In their place it set preferences for relatives of citizens and residents and for workers with needed skills, with annual ceilings by hemisphere. Supporters said the quotas contradicted the ideals of the civil rights era and predicted little change in who arrived. Over the following decades, however, immigration from Asia and Latin America grew sharply while the share arriving from Europe fell, and the foreign-born population of the United States rose from under five percent in 1970 to well over ten percent by 2000.",
  ],
};

export const US_HISTORY_MCQ_3: Partial<Pick<ApBank, "mcq">> = {
  mcq: [
    // ---- Period 6
    ...set(chineseExclusion, [
      [
        "Sourcing and situation",
        "Which of the following developments best explains why Congress passed this law in 1882?",
        "Anti-Chinese agitation by white workers in western states during an economic downturn.",
        "Congressional efforts to enforce the Fifteenth Amendment among former slaveholders in the South.",
        "A treaty with the Qing government that required the United States to limit all labor migration.",
        "The acquisition of overseas territories that raised questions about the status of their peoples.",
        "Competition for jobs and fears about wages after the transcontinental railroad was finished drove nativist pressure in California and other western states, and Congress responded with exclusion.",
      ],
      [
        "Continuity and change",
        "Which statement best describes how this law changed federal immigration policy?",
        "It barred a group of immigrants by nationality, ending the largely open door of earlier decades.",
        "It introduced literacy tests that every new arrival had to pass before landing.",
        "It assigned each country an annual quota based on its share of the 1890 population.",
        "It limited migration from the Western Hemisphere while leaving Asian migration unrestricted.",
        "Until 1882 the federal government had placed few limits on who could enter; this act was the first to exclude a people by nationality, while literacy tests and country quotas came decades later.",
      ],
      [
        "Comparison",
        "Which later policy most closely resembles the approach taken in this law?",
        "The Immigration Act of 1924, which set quotas that favored northern and western Europeans.",
        "The Homestead Act, which offered western land to settlers willing to farm it.",
        "The Immigration and Nationality Act of 1965, which ended national-origin quotas.",
        "The Immigration Reform and Control Act of 1986, which legalized many long-resident immigrants.",
        "Both laws restricted entry according to national or ethnic origin; the Homestead Act concerned land, while the 1965 and 1986 laws opened or legalized immigration rather than shutting it.",
      ],
      [
        "Contextualization",
        "The attitudes behind this law are most closely associated with which broader late nineteenth-century movement?",
        "Nativism, the view that certain immigrants threatened jobs and American culture.",
        "The Social Gospel, which urged churches to address poverty in industrial cities.",
        "Manifest Destiny, which urged the spread of American institutions across the continent.",
        "The Open Door policy, which sought equal trade access to China.",
        "Nativists argued that Chinese laborers lowered wages and could not assimilate, which is exactly the reasoning behind a ban on laborers; the other movements concerned reform, expansion and trade.",
      ],
    ]),
    ...set(chiefJoseph, [
      [
        "Sourcing and situation",
        "The speaker’s decision to stop fighting most directly followed which experience?",
        "A long retreat of well over a thousand miles while resisting removal to a reservation.",
        "A treaty guaranteeing the Black Hills to his people, later broken by gold seekers.",
        "A decisive victory over the army at the Little Bighorn the previous year.",
        "Participation in the Ghost Dance movement that spread across the Plains.",
        "The Nez Perce fled from Oregon toward Canada under Army pursuit and surrendered in Montana; the Black Hills, Little Bighorn and Ghost Dance involved the Lakota and happened in other years.",
      ],
      [
        "Purpose and audience",
        "Which of the following best describes the purpose of this statement?",
        "To explain a decision to end the fighting in order to protect suffering people.",
        "To persuade Congress to repeal the removal policy that had begun in the 1830s.",
        "To summon other nations on the Plains into a united military alliance.",
        "To demand that the army honor the boundaries set in the Fort Laramie treaty.",
        "The speaker cites dead leaders, cold and freezing children, so the statement announces and justifies surrender; it does not call for new war, repeal or treaty enforcement.",
      ],
      [
        "Contextualization",
        "The conflict described in the excerpt most directly reflected which federal policy of the era?",
        "Concentrating Native peoples on reservations and opening other land to settlers.",
        "Recognizing tribal nations as foreign powers able to make treaties on equal terms.",
        "Restoring tribal governments through the Indian Reorganization Act.",
        "Terminating federal ties with Native nations and relocating families to cities.",
        "In the 1870s the government pressed nations onto reservations so that railroads and settlers could use their land, which produced wars such as this one; the other policies belong to different periods.",
      ],
      [
        "Continuity and change",
        "Which later federal action continued the assimilationist goals of the policies behind this conflict?",
        "The Dawes Act of 1887, which divided reservation land into individual allotments.",
        "The Indian Self-Determination Act of 1975, which expanded tribal control of programs.",
        "The Indian Reorganization Act of 1934, which ended allotment and encouraged tribal governments.",
        "The American Indian Religious Freedom Act of 1978, which protected traditional practices.",
        "Allotment was meant to break up communal landholding and turn Native people into individual farmers, continuing assimilation; the later acts moved toward tribal self-government.",
      ],
    ]),
    ...set(washington, [
      [
        "Claims and evidence",
        "Which of the following best summarizes the strategy for Black Americans that the speaker advocates?",
        "Gradual economic progress in the South, accepting social separation for the present.",
        "Immediate legal challenges to segregation laws in federal courts.",
        "Large-scale emigration of Black families to the western territories.",
        "Federal redistribution of plantation land to former slaves.",
        "The image of the hand and fingers accepts social separation while seeking shared economic progress, a view that stressed work and skills over immediate demands for political equality.",
      ],
      [
        "Comparison",
        "Which group would most likely have criticized this approach in 1895?",
        "Activists such as W. E. B. Du Bois, who demanded full civil and political rights immediately.",
        "Northern industrialists who were donating money to schools for Black southerners.",
        "Southern legislators who were passing laws to separate the races in public places.",
        "Supporters of the Compromise of 1877 who had favored ending Reconstruction.",
        "Du Bois argued that giving up claims to political rights and higher education would leave Black Americans powerless; the other groups were comfortable with, or benefited from, the speaker’s caution.",
      ],
      [
        "Contextualization",
        "The speech was delivered against the background of which development?",
        "The end of Reconstruction and the restoration of white-controlled governments in the South.",
        "The mass movement of Black southerners to northern factories during the First World War.",
        "A Supreme Court ruling that ordered the desegregation of public schools.",
        "The ratification of the Fifteenth Amendment guaranteeing the vote regardless of race.",
        "By 1895 southern states were adding poll taxes and segregation laws after federal troops left, so the speaker’s tone reflects a precarious position; the great migration and school desegregation came much later.",
      ],
      [
        "Continuity and change",
        "Which later development most clearly reflects the “separate as the fingers” idea?",
        "The Supreme Court’s Plessy v. Ferguson decision of 1896, allowing separate facilities.",
        "The Supreme Court’s Brown v. Board of Education decision of 1954.",
        "The Civil Rights Act of 1875, which banned discrimination in public places.",
        "The founding of the NAACP in 1909 to fight discrimination through the courts.",
        "Plessy gave legal approval to separate-but-equal arrangements one year later, matching the speaker’s image; Brown and the NAACP attacked segregation, and the 1875 act came earlier.",
      ],
    ]),
    ...set(sherman, [
      [
        "Sourcing and situation",
        "Which of the following concerns most directly led Congress to pass this law?",
        "Fear that large combinations were eliminating competition and raising prices.",
        "Demand from labor unions for a federal ban on the use of strikebreakers.",
        "Pressure from railroads for federal loans to build lines across the West.",
        "Worry that foreign imports were undercutting American factory owners.",
        "Trusts such as those in oil and sugar had gained control of whole markets, and farmers, small businesses and consumers pressed Congress to protect competition.",
      ],
      [
        "Causation",
        "Which of the following best describes the early enforcement of this law?",
        "It was applied unevenly and was used against labor unions as well as against business combinations.",
        "It immediately broke up the largest oil and tobacco companies.",
        "It was repealed by Congress after the Panic of 1893.",
        "It banned corporations from owning stock in other firms.",
        "Courts read the act narrowly against business, while federal officials used it against the 1894 railroad strike, and major break-ups such as Standard Oil did not come until 1911.",
      ],
      [
        "Comparison",
        "Which later measure most directly built upon the principle in this excerpt?",
        "The Clayton Antitrust Act and the Federal Trade Commission, created in 1914.",
        "The Interstate Commerce Act, which had begun regulating railroads in 1887.",
        "The Pendleton Act, which created a merit-based civil service in 1883.",
        "The Dawes Act, which allotted reservation lands to individuals in 1887.",
        "The Clayton Act and the FTC strengthened government power to prevent monopolies and unfair business practices; the other measures are earlier or deal with different problems.",
      ],
      [
        "Claims and evidence",
        "The passage best supports which statement about the role of government in the late nineteenth century?",
        "Reformers were increasingly willing to use federal power to regulate private business.",
        "Most Americans believed that the government should never interfere in the economy.",
        "Social Darwinism had persuaded Congress to leave business competition entirely unchecked.",
        "The tariff had become the chief tool for limiting the power of corporations.",
        "A federal law declaring certain business arrangements illegal shows that laissez-faire ideas were being challenged, though the law’s later enforcement remained limited.",
      ],
    ]),

    // ---- Period 7
    ...set(zimmermann, [
      [
        "Causation",
        "How did the publication of this telegram in the United States most likely affect American opinion?",
        "It increased support for entering the war by suggesting Germany would use a neighbor against the United States.",
        "It convinced many Americans that Britain was plotting to blockade American ports.",
        "It strengthened demands for new neutrality laws to keep ships out of the war zone.",
        "It showed that the United States had already agreed to an alliance with Mexico.",
        "Revelation that Germany proposed an alliance to recover Texas, New Mexico and Arizona alarmed Americans already angered by submarine attacks, and war was declared within weeks.",
      ],
      [
        "Sourcing and situation",
        "Which German policy announced in the telegram directly threatened American interests?",
        "Unrestricted submarine warfare against neutral and enemy shipping.",
        "A naval blockade of American harbors on the Atlantic coast.",
        "An embargo on German purchases of American cotton and grain.",
        "The seizure of the Panama Canal for use by the German fleet.",
        "Unrestricted submarine warfare meant that American merchant ships and passengers could be sunk without warning, and it had earlier led to the Lusitania crisis.",
      ],
      [
        "Contextualization",
        "The proposal to Mexico seemed plausible to Germany partly because of which earlier event?",
        "American military action in Mexico, including the 1916 expedition in pursuit of Pancho Villa.",
        "Mexico’s service as an ally of the United States in the Spanish-American War.",
        "The American purchase of the Gadsden territory from Mexico.",
        "The United States’ refusal to recognize any government in Mexico after 1900.",
        "Relations between the two countries were hostile after the Veracruz landing in 1914 and Pershing’s expedition, so German officials expected Mexico might welcome a new partner.",
      ],
      [
        "Causation",
        "Which of the following happened as a direct result of the American entry into the war that followed?",
        "Congress adopted conscription and created agencies to manage industrial production.",
        "The United States joined the League of Nations as a founding member.",
        "Congress passed neutrality laws banning loans to nations at war.",
        "The government adopted Fourteen Points as binding law at home.",
        "The Selective Service Act and the War Industries Board expanded federal control of manpower and the economy; League membership and neutrality laws belong to different points in the story.",
      ],
    ]),
    ...set(schenck, [
      [
        "Sourcing and situation",
        "The Court issued this opinion in a case in which the defendants had been convicted for which action?",
        "Distributing leaflets urging resistance to the military draft during the First World War.",
        "Leading a railroad strike that halted the delivery of the mail.",
        "Publishing a newspaper that criticized the Sedition Act of 1798.",
        "Refusing to salute the flag in a public school.",
        "Charles Schenck and others mailed circulars urging draftees to resist, and they were convicted under the Espionage Act of 1917.",
      ],
      [
        "Claims and evidence",
        "Which of the following best states the principle the Court applies?",
        "Speech may be punished when circumstances make it a clear and present danger.",
        "Speech that criticizes the government may always be punished during a war.",
        "The First Amendment limits only the states and not Congress.",
        "Courts may not review laws passed by Congress under its war powers.",
        "The opinion says that context matters and that words creating a clear and present danger of harm Congress may prevent can be punished, not that all criticism of the government can be.",
      ],
      [
        "Continuity and change",
        "Which later decision most clearly moved away from this standard by giving advocacy greater protection?",
        "Brandenburg v. Ohio, which protected advocacy unless it was likely to incite imminent lawless action.",
        "Korematsu v. United States, which upheld a wartime exclusion order.",
        "Plessy v. Ferguson, which upheld segregated railroad cars.",
        "Gideon v. Wainwright, which required lawyers for poor defendants.",
        "In 1969 the Court replaced the clear-and-present-danger approach with the narrower imminent-lawless-action test; the others concerned deference in wartime, segregation or the right to counsel.",
      ],
      [
        "Contextualization",
        "Which of the following wartime policies reflected the same concern for limiting dissent as this opinion?",
        "The Sedition Act of 1918, which criminalized disloyal language about the government.",
        "The Neutrality Act of 1935, which barred arms sales to nations at war.",
        "The Lend-Lease Act of 1941, which supplied weapons to Britain.",
        "The Emergency Quota Act of 1921, which set annual limits on immigrants.",
        "Congress and the courts treated criticism of the war as a security problem; the Sedition Act of 1918 made it a crime to speak contemptuously about the government, a similar approach.",
      ],
    ]),
    ...set(harding, [
      [
        "Purpose and audience",
        "The speech was most likely intended to appeal to voters who",
        "were weary after the war and wanted stability and a smaller role abroad.",
        "wanted the nation to join the League of Nations without reservations.",
        "were demanding a larger federal role in regulating industry.",
        "wanted the country to prepare for another European conflict.",
        "Harding’s list of rejections of heroics, revolution, experiment and internationality was aimed at Americans fatigued by war and reform who wanted calm.",
      ],
      [
        "Causation",
        "The sentiment about “internationality” was most directly related to which event?",
        "The Senate’s refusal to approve the Treaty of Versailles and League membership.",
        "The Senate’s ratification of the Treaty of Versailles with the League Covenant.",
        "The congressional declaration of war on Germany in 1917.",
        "The adoption of the Fourteen Points as official policy at home.",
        "Opponents in the Senate rejected the treaty over fears that the League would draw the United States into foreign conflicts, which Harding’s language echoed.",
      ],
      [
        "Continuity and change",
        "Which of the following policies of the 1920s was most consistent with Harding’s message?",
        "High protective tariffs and tax cuts that favored business.",
        "Aggressive prosecution of trusts such as that begun under Theodore Roosevelt.",
        "Large federal programs to relieve unemployment.",
        "American membership in international organizations to keep the peace.",
        "The Fordney-McCumber Tariff and Treasury Secretary Mellon’s tax cuts fit a return to business-friendly “normalcy”; relief programs and the League were rejected or came later.",
      ],
      [
        "Comparison",
        "Which statement best compares Harding’s outlook with that of Woodrow Wilson?",
        "Wilson believed in active American leadership in the world, while Harding favored a narrower national focus.",
        "Wilson wanted to avoid involvement in Europe, while Harding hoped to lead a global alliance.",
        "Wilson opposed the growth of federal power, while Harding wanted to enlarge it.",
        "Wilson and Harding agreed that the United States should join the League.",
        "Wilson campaigned for the League and an internationalist role, while Harding’s phrase about “sustainment in triumphant nationality” signaled a withdrawal from such commitments.",
      ],
    ]),
    ...set(hughes, [
      [
        "Sourcing and situation",
        "The excerpt is best understood as part of which cultural movement?",
        "The Harlem Renaissance, in which Black writers and artists asserted racial pride.",
        "The Social Gospel, in which ministers sought to reform urban conditions.",
        "The Lost Generation, in which writers rejected American materialism after the war.",
        "The Black Arts Movement, which developed after the Black Power movement began.",
        "Hughes was a leading poet of the Harlem Renaissance, and his essay demanded that Black artists express themselves without seeking white approval.",
      ],
      [
        "Contextualization",
        "Which development most directly helped create the cultural community from which the author wrote?",
        "The migration of many Black southerners to northern cities such as New York.",
        "The passage of the Civil Rights Act of 1964.",
        "The Supreme Court’s Brown decision, which opened integrated schools.",
        "The end of the Civil War, which freed more than three million people.",
        "The Great Migration concentrated Black residents, writers and publishers in Harlem, creating an audience and a community for new art.",
      ],
      [
        "Claims and evidence",
        "Which of the following best describes the author’s position on how Black artists should regard white approval?",
        "Artists should create according to their own vision whether or not white audiences are pleased.",
        "Artists should avoid subjects associated with Black life to gain wider acceptance.",
        "Artists should imitate white middle-class standards to gain respect.",
        "Artists should accept financial support only from white patrons.",
        "“If white people are pleased we are glad. If they are not, it doesn’t matter” directly rejects the idea that art should be shaped to win white approval.",
      ],
      [
        "Continuity and change",
        "Which later development most clearly continued the idea expressed in the excerpt?",
        "The “Black is beautiful” and Black Power movements of the 1960s.",
        "The Niagara Movement’s demand for equal rights in 1905.",
        "The Atlanta Compromise, which urged patience about political rights.",
        "The Reconstruction amendments, which ended slavery and defined citizenship.",
        "The 1960s emphasis on racial pride revived and extended the claim that Black identity needed no apology; the other options belong to earlier periods or to different goals.",
      ],
    ]),
    ...set(wagner, [
      [
        "Causation",
        "Which condition most directly contributed to the passage of this law in 1935?",
        "Mass unemployment and labor unrest, along with the belief that stronger unions would raise buying power.",
        "A wartime need for workers in defense industries.",
        "Court rulings that had required employers to accept union demands.",
        "The growth of open-shop campaigns supported by federal officials.",
        "The Depression produced strikes and joblessness, and New Dealers argued that higher wages through collective bargaining would revive demand.",
      ],
      [
        "Continuity and change",
        "Compared with federal policy in the 1920s, this law shows that the government had",
        "shifted from often siding with employers to protecting workers’ right to organize.",
        "begun to prohibit strikes in all industries.",
        "returned authority over labor relations to the states.",
        "required every worker to join a union.",
        "In the 1920s courts and officials often aided employers with injunctions; the Wagner Act guaranteed organizing rights and created a board to enforce them.",
      ],
      [
        "Causation",
        "Which result followed from this law?",
        "A sharp rise in union membership, including mass-production workers organized by the CIO.",
        "A steep decline in union membership as employers regained control.",
        "The decline of industrial unions in favor of craft unions.",
        "The repeal of the law by Congress before the end of the 1930s.",
        "Protection from the law and aggressive organizing let unions in steel, autos and rubber grow quickly during the later 1930s.",
      ],
      [
        "Continuity and change",
        "Which later law most clearly limited the gains workers made under this act?",
        "The Taft-Hartley Act of 1947, which restricted union tactics and permitted state right-to-work laws.",
        "The Fair Labor Standards Act of 1938, which set a federal minimum wage.",
        "The Sherman Antitrust Act of 1890, which declared monopolies illegal.",
        "The Social Security Act of 1935, which created old-age pensions.",
        "After a wave of postwar strikes, a Republican Congress passed Taft-Hartley over Truman’s veto; the other measures expanded protections or addressed other problems.",
      ],
    ]),
    ...set(fdr1937, [
      [
        "Contextualization",
        "Which circumstance best explains the claim in the first sentence?",
        "Recovery from the Depression had been uneven, and millions remained in poverty.",
        "The economy had fully recovered, and unemployment had returned to prewar levels.",
        "The war in Europe had destroyed American farms and cities.",
        "A housing boom had made homes unaffordable for the middle class.",
        "Despite improvements since 1933, unemployment remained high and housing and food were scarce for many families, so the president stressed unfinished work.",
      ],
      [
        "Comparison",
        "The standard of progress in the second sentence differs from the standard of the 1920s because it",
        "measures success by the condition of the poor rather than by business prosperity.",
        "rejects the use of federal power in the economy.",
        "defines success by the growth of the stock market.",
        "depends on private charity rather than public programs.",
        "A test centered on whether those with too little are helped contrasts with a decade that celebrated business expansion and limited government.",
      ],
      [
        "Causation",
        "Which of the following soon complicated the president’s second-term agenda?",
        "His proposal to add justices to the Supreme Court, which met resistance even from Democrats.",
        "The repeal of Social Security by Congress.",
        "His defeat in the 1936 election.",
        "A Court ruling that struck down the Wagner Act.",
        "The 1937 court-packing plan divided his party and cost him support, though the Court had upheld the Wagner Act and he had just won reelection by a landslide.",
      ],
      [
        "Claims and evidence",
        "Which New Deal action was most directly aimed at the problem described by “ill-housed”?",
        "The Federal Housing Administration and the United States Housing Authority.",
        "The Securities and Exchange Commission.",
        "The Tennessee Valley Authority.",
        "The Agricultural Adjustment Administration.",
        "The FHA insured home loans and the Housing Authority funded public housing; the SEC regulated markets, the TVA developed power and the AAA paid farmers.",
      ],
    ]),
    ...set(infamy, [
      [
        "Causation",
        "Which of the following developments followed this address most immediately?",
        "Congress declared war on Japan with near-unanimous support.",
        "Congress debated for months before deciding whether to act.",
        "The Senate rejected the president’s request.",
        "The president acted without asking Congress for authority.",
        "The Senate voted unanimously and only one member of the House opposed, ending most of the isolationist sentiment that had held back earlier action.",
      ],
      [
        "Continuity and change",
        "The United States was ready to respond because earlier policy had already moved from neutrality toward involvement through",
        "Lend-Lease aid to Britain and support for the Allied powers.",
        "membership in the League of Nations.",
        "the Neutrality Acts, which banned all trade with nations at war.",
        "an alliance with Japan against the Soviet Union.",
        "Roosevelt had shifted from cash-and-carry to Lend-Lease in 1941, which meant the nation was already supplying the Allies before Japan attacked.",
      ],
      [
        "Contextualization",
        "Which wartime change at home followed the entry into the war?",
        "Industry converted to war production, drawing women and Black workers into defense jobs.",
        "Federal spending was reduced to balance the budget.",
        "Wartime shortages ended the New Deal agencies’ role in the economy.",
        "A return to the open-shop practices of the 1920s.",
        "Government contracts created millions of jobs; women and Black Americans entered factories in large numbers, and unemployment from the Depression disappeared.",
      ],
      [
        "Contextualization",
        "Which wartime action most clearly shows how fear of an enemy could threaten civil liberties?",
        "The relocation and internment of about 120,000 people of Japanese ancestry.",
        "The Palmer raids against suspected radicals.",
        "The passage of the Alien Registration Act of 1798.",
        "The establishment of the quota system of the 1920s.",
        "Executive Order 9066 led to the forced removal of Japanese Americans from the West Coast; the Palmer raids followed the First World War, and the 1798 laws predate the century.",
      ],
    ]),

    // ---- Period 8
    ...set(executiveOrders, [
      [
        "Causation",
        "Which factor most directly led President Roosevelt to issue the order in Source A?",
        "Pressure from Black leaders, especially A. Philip Randolph’s planned march on Washington.",
        "A Supreme Court ruling that ordered desegregation of defense plants.",
        "A Congress that had just passed a broad civil rights act.",
        "Lobbying by southern Democrats who wanted a ban on strikes.",
        "Randolph threatened a mass march on the capital, and Roosevelt issued the order to prevent it while still avoiding a wider attack on segregation.",
      ],
      [
        "Comparison",
        "Which statement best compares the two sources?",
        "Source A addressed defense industry and government employment, while Source B addressed the armed forces.",
        "Source A addressed schools, while Source B addressed the workplace.",
        "Both addressed voting rights, though Source B applied only to the South.",
        "Source A applied only to the military, while Source B applied to private employers.",
        "The first order barred discrimination in defense jobs and federal employment, and the second ordered equal treatment in the armed services.",
      ],
      [
        "Contextualization",
        "Source B was most directly influenced by",
        "postwar civil rights pressure and concern about how segregation damaged the nation’s image in the Cold War.",
        "a Supreme Court decision declaring segregated schools unconstitutional.",
        "manpower shortages caused by the Korean War.",
        "a demand by Congress that Truman end segregation in public accommodations.",
        "Black veterans and activists demanded change after the Second World War, and leaders worried that segregation weakened the argument that democracy was superior to communism.",
      ],
      [
        "Continuity and change",
        "What do the two sources have in common?",
        "Both presidents used executive power to promote equality of treatment without a new act of Congress.",
        "Both were struck down by the Supreme Court as exceeding presidential authority.",
        "Both were passed by Congress as statutes and signed into law.",
        "Both ended segregation in public schools.",
        "Executive orders can be issued by the president alone, and both sources used that authority; they did not end school segregation, which required later court decisions.",
      ],
    ]),
    ...set(suburbs, [
      [
        "Claims and evidence",
        "The passage best supports which of the following claims?",
        "Government programs helped build suburbs while limiting opportunities for Black families.",
        "Suburban growth was driven entirely by private developers.",
        "Racial discrimination in housing had been eliminated by 1945.",
        "The interstate system had no effect on where people lived.",
        "The passage links federal mortgages and highways to suburban growth and also states that federal lenders and developers excluded Black families.",
      ],
      [
        "Causation",
        "Which development most directly increased demand for new housing after 1945?",
        "Returning veterans starting families after years of depression and war.",
        "A steep fall in the number of marriages.",
        "Rising interest rates that encouraged renting.",
        "Mass migration from the suburbs to rural farms.",
        "Veterans returned to a shortage that had built up since the 1930s and used the GI Bill to marry, buy homes and raise children, fueling the baby boom.",
      ],
      [
        "Continuity and change",
        "Which of the following effects of suburbanization is described in the passage?",
        "Many central cities lost tax revenue and jobs as middle-class families left.",
        "Cities gained population as manufacturing moved downtown.",
        "Public transportation replaced the automobile as the main means of commuting.",
        "Suburbs became more racially mixed than the cities they surrounded.",
        "The passage says families moved out and cities lost revenue and jobs, a pattern often called urban decline; Black families were largely excluded from suburbs.",
      ],
      [
        "Contextualization",
        "Which later law was most directly intended to address the discrimination described in the passage?",
        "The Fair Housing Act of 1968, which banned discrimination in the sale and rental of housing.",
        "The Voting Rights Act of 1965, which protected access to the ballot.",
        "The Higher Education Act of 1965, which expanded student aid.",
        "Title II of the Civil Rights Act of 1964, which barred discrimination in hotels and restaurants.",
        "The Fair Housing Act of 1968, passed after Martin Luther King Jr.’s death, targeted discrimination in housing sales and rentals, not in voting, education or public accommodations.",
      ],
    ]),
    ...set(cuba, [
      [
        "Sourcing and situation",
        "Why did the president describe the action as a “quarantine” rather than a blockade?",
        "A blockade is an act of war under international law, and the term suggested a limited response.",
        "Congress had passed a law forbidding the use of the word blockade.",
        "The United Nations Security Council had authorized only a quarantine.",
        "The Soviet Union had already agreed to a quarantine.",
        "Officials chose a term that signaled a measured response and gave Moscow time to retreat, because a blockade would have been treated as an act of war.",
      ],
      [
        "Claims and evidence",
        "The policy stated in the second sentence most directly reflects which Cold War strategy?",
        "Deterrence based on the threat of nuclear retaliation.",
        "Containment through economic aid, as in the Marshall Plan.",
        "Détente, the easing of tensions through arms limitation.",
        "Rollback, the use of force to remove communist governments.",
        "Promising a full retaliatory response to any missile launched from Cuba is a threat meant to prevent attack, the core of deterrence.",
      ],
      [
        "Causation",
        "Which of the following was part of the settlement that ended the crisis?",
        "A Soviet pledge to remove its missiles in exchange for a US promise not to invade Cuba.",
        "An American agreement to withdraw from West Berlin.",
        "A Soviet agreement to hold elections in Cuba.",
        "A treaty ending the American embargo on Cuba.",
        "Khrushchev agreed to withdraw the missiles, and Kennedy pledged not to invade Cuba and privately agreed to remove missiles from Turkey.",
      ],
      [
        "Continuity and change",
        "Which of the following followed from the crisis during the next year?",
        "A direct communications link between Washington and Moscow and the Limited Test Ban Treaty.",
        "The Strategic Defense Initiative, which proposed a missile shield.",
        "The Helsinki Accords on borders and human rights in Europe.",
        "The Intermediate-Range Nuclear Forces Treaty, which eliminated a class of missiles.",
        "After coming near nuclear war, both sides created a hotline in 1963 and agreed to ban atmospheric tests; the others belong to the 1970s and 1980s.",
      ],
    ]),
    ...set(kennedyRights, [
      [
        "Contextualization",
        "Which event most directly prompted the president to give this address?",
        "Police violence against demonstrators in Birmingham and the crisis over desegregating the University of Alabama.",
        "The announcement of the Brown decision overturning school segregation.",
        "The start of the Montgomery bus boycott.",
        "The 1957 crisis over integrating Central High School in Little Rock.",
        "Birmingham protests and Governor Wallace’s defiance at the University of Alabama made civil rights a national crisis that spring, and Kennedy spoke that same evening.",
      ],
      [
        "Purpose and audience",
        "The address was intended primarily to",
        "persuade Americans and Congress to treat civil rights as a moral issue requiring legislation.",
        "announce that federal troops would occupy Alabama.",
        "explain a Supreme Court decision to the public.",
        "defend the president’s record on foreign policy.",
        "Kennedy framed segregation as a moral wrong and announced that he would ask Congress for a civil rights bill.",
      ],
      [
        "Causation",
        "Which law most directly resulted from the proposals discussed in this address?",
        "The Civil Rights Act of 1964.",
        "The Civil Rights Act of 1875.",
        "The Civil Rights Act of 1957.",
        "The Fair Housing Act of 1968.",
        "The bill Kennedy proposed became the Civil Rights Act of 1964 after Lyndon Johnson pushed it through Congress; the 1875 and 1957 acts were earlier and weaker.",
      ],
      [
        "Comparison",
        "Compared with earlier federal action on civil rights, this address was notable because it",
        "called for sweeping national legislation and described the issue as a moral question.",
        "relied entirely on the courts to bring about change.",
        "treated segregation as a matter only for the states.",
        "avoided discussing race directly.",
        "Earlier presidents had mostly acted when courts ordered it or in limited ways; Kennedy asked Congress to ban discrimination in public places and employment.",
      ],
    ]),
    ...set(vra, [
      [
        "Causation",
        "Which event most directly helped bring about passage of this law?",
        "The Selma voting-rights campaign and the violence of Bloody Sunday.",
        "The Supreme Court’s ruling in Brown v. Board of Education.",
        "The Greensboro sit-ins of 1960.",
        "The Montgomery bus boycott of 1955.",
        "Televised attacks on marchers in Selma in March 1965 built national pressure, and President Johnson sent the bill to Congress days later.",
      ],
      [
        "Contextualization",
        "The law was needed because, despite earlier amendments, many southern states",
        "used literacy tests, harassment and violence to keep Black citizens from registering.",
        "had abolished elections for most state offices.",
        "required all voters to belong to a political party.",
        "had refused to hold elections during wartime.",
        "A century after the Fifteenth Amendment, tests and intimidation still kept most Black adults off the rolls in parts of the South.",
      ],
      [
        "Causation",
        "Which of the following was a result of the law?",
        "Black voter registration in the South rose sharply, and more Black officials were elected.",
        "The Democratic Party gained solid white support in the South.",
        "Voter turnout fell because federal examiners replaced local registrars.",
        "Poll taxes were made permanent in state elections.",
        "Federal enforcement quickly brought Black registration up in the Deep South, while white southerners increasingly moved toward the Republican Party.",
      ],
      [
        "Continuity and change",
        "Which earlier constitutional provision did this law most directly reinforce?",
        "The Fifteenth Amendment, which barred denial of the vote because of race.",
        "The Thirteenth Amendment, which ended slavery.",
        "The Nineteenth Amendment, which extended the vote to women.",
        "The Seventeenth Amendment, which provided for direct election of senators.",
        "The statute repeats the Fifteenth Amendment’s ban on voting discrimination by race or color and supplied enforcement tools the amendment alone had lacked.",
      ],
    ]),
    ...set(tinker, [
      [
        "Sourcing and situation",
        "The case arose when public school students were disciplined for",
        "wearing black armbands to protest the war in Vietnam.",
        "refusing to salute the flag for religious reasons.",
        "walking out of class to protest segregation.",
        "distributing a newspaper that criticized the principal’s policies.",
        "John and Mary Beth Tinker and a friend were suspended for wearing armbands in 1965, which led to a Supreme Court victory.",
      ],
      [
        "Contextualization",
        "The conflict behind this case reflected which broader development?",
        "Growing opposition to the Vietnam War, including among young people.",
        "Fear of communist subversion that led to the McCarthy hearings.",
        "A movement to restore prayer in public schools.",
        "A drive to end child labor.",
        "Opposition to the war grew among students in the late 1960s, and the armbands were a quiet form of protest.",
      ],
      [
        "Comparison",
        "Compared with the way dissent was treated in 1917 and 1918, this opinion",
        "protected symbolic dissent during a war unless it disrupted school activity.",
        "allowed schools to punish any political expression.",
        "applied the clear-and-present-danger test to uphold the suspensions.",
        "held that students had no constitutional rights at school.",
        "Where the Court once let the government punish antiwar leaflets, in 1969 it protected a silent protest absent a showing of disruption.",
      ],
      [
        "Continuity and change",
        "Which later development showed that the protection described in the excerpt had limits?",
        "Hazelwood v. Kuhlmeier (1988), which let schools control some student publications.",
        "Brown v. Board of Education (1954), which ended school segregation.",
        "Engel v. Vitale (1962), which barred school-sponsored prayer.",
        "Miranda v. Arizona (1966), which required warnings to suspects.",
        "In 1988 the Court allowed school officials to restrict student speech linked to school activities, while the other cases are earlier or involve different rights.",
      ],
    ]),

    // ---- Period 9
    ...set(carter, [
      [
        "Contextualization",
        "The sense of crisis described in the excerpt was most directly shaped by",
        "energy shortages, inflation and the loss of trust after Vietnam and Watergate.",
        "the collapse of the Soviet Union and the end of the Cold War.",
        "a boom in technology stocks.",
        "the start of the Great Depression.",
        "The 1970s brought oil shocks, rising prices and a crisis of faith in institutions, and the president tried to name the problem in a national address.",
      ],
      [
        "Causation",
        "Which event of 1979 had most recently worsened the energy situation Carter discussed?",
        "The Iranian Revolution, which disrupted oil exports and raised prices.",
        "The Suez Crisis, which closed a key shipping route.",
        "The Soviet invasion of Afghanistan.",
        "The Camp David Accords between Egypt and Israel.",
        "The overthrow of the shah cut Iranian oil output, producing long lines at gas stations; Suez was in 1956 and the invasion of Afghanistan came in December.",
      ],
      [
        "Causation",
        "Which political outcome followed in 1980?",
        "Voters elected Ronald Reagan, who offered optimism and conservative economic policies.",
        "Voters reelected Carter by a wide margin.",
        "Gerald Ford returned to the presidency.",
        "Congress approved a new round of New Deal programs.",
        "Persistent inflation, the hostage crisis and doubts about leadership helped Reagan win in a landslide, ending a period of Democratic dominance.",
      ],
      [
        "Claims and evidence",
        "The excerpt best supports which claim about the nation in the late 1970s?",
        "Many Americans had shifted from confidence in progress to doubts about institutions and values.",
        "The nation had rejected consumer spending entirely.",
        "The government had solved the energy problem.",
        "Most Americans were eager to expand federal programs.",
        "Carter’s language about a crisis of confidence and self-indulgence shows a belief that faith in the future was eroding, which marked a break from the postwar mood.",
      ],
    ]),
    ...set(berlin, [
      [
        "Contextualization",
        "The call to the Soviet leader was made at a time when",
        "Gorbachev’s policies of openness and restructuring offered new possibilities for change.",
        "the Soviet Union was invading Afghanistan.",
        "the wall had just been built.",
        "the Cuban Missile Crisis was unfolding.",
        "By 1987 Gorbachev had introduced glasnost and perestroika, so the president challenged him to prove that the reforms were real.",
      ],
      [
        "Claims and evidence",
        "Which agreement reflected the diplomatic side of the policy toward the Soviet Union in the same year?",
        "The Intermediate-Range Nuclear Forces Treaty signed in December 1987.",
        "The SALT I agreement signed in 1972.",
        "The Helsinki Accords signed in 1975.",
        "The Limited Test Ban Treaty signed in 1963.",
        "Reagan paired a military buildup and tough speeches with negotiation, and the INF Treaty eliminated a class of nuclear missiles later in 1987.",
      ],
      [
        "Causation",
        "Which of the following happened within five years of the speech?",
        "The Berlin Wall fell and the Soviet Union dissolved.",
        "The Soviet Union sent tanks into East Berlin to restore control.",
        "The United States and the Soviet Union signed SALT II.",
        "East Germany joined NATO.",
        "Protesters and a collapsing East German state opened the wall in 1989, and the Soviet Union ended in 1991.",
      ],
      [
        "Comparison",
        "Compared with Truman’s approach to the Soviet Union, this speech",
        "pressed for the end of Soviet control and challenged the leader directly.",
        "assumed that peaceful coexistence was impossible.",
        "emphasized détente over confrontation.",
        "called for withdrawal of American troops from Europe.",
        "Truman aimed to contain communism where it already existed, while Reagan openly demanded that Moscow dismantle the barrier dividing the city.",
      ],
    ]),
    ...set(immigration65, [
      [
        "Claims and evidence",
        "Which of the following best states the main change made by the law?",
        "It replaced national-origins quotas with preferences for family ties and skills.",
        "It banned all immigration from Asia.",
        "It required immigrants to pass a literacy test.",
        "It set a single quota for each nation based on its 1890 population.",
        "The passage says the law abolished national-origins quotas and established preferences for relatives and for needed workers.",
      ],
      [
        "Causation",
        "Which development most directly encouraged passage of the law?",
        "The civil rights movement’s challenge to discrimination based on national origin.",
        "A sharp fall in the foreign-born population.",
        "A wartime need for factory labor.",
        "A treaty with the Soviet Union.",
        "Activism for equality made ethnic and racial quotas harder to defend, and supporters described the old system as inconsistent with the nation’s ideals.",
      ],
      [
        "Continuity and change",
        "Which of the following changes followed the law’s passage, according to the passage?",
        "Immigration from Asia and Latin America grew while the share from Europe declined.",
        "Immigration from Europe expanded and became dominant.",
        "The foreign-born share of the population fell below five percent.",
        "Congress ended all legal immigration.",
        "Supporters predicted little change, but family preferences and skilled categories opened the door to new groups, and the foreign-born share more than doubled by 2000.",
      ],
      [
        "Comparison",
        "Which statement best contrasts this law with the Immigration Act of 1924?",
        "The 1924 law favored northern and western Europeans by quota, while the 1965 law replaced that system with family and skill preferences.",
        "The 1924 law ended all quotas, while the 1965 law restored them.",
        "Both laws were designed to increase immigration from Asia.",
        "The 1924 law was passed to reunite families, while the 1965 law was designed to limit Europe.",
        "The 1924 law fixed quotas to preserve the existing ethnic makeup of the country, and the 1965 law dismantled that approach.",
      ],
    ]),
  ],
};
