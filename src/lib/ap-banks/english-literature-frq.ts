import type { ApBank, ApFrq } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/*
 * AP English Literature and Composition free response: a poetry analysis essay, a prose fiction
 * analysis essay and a literary argument essay, each scored out of 6 (thesis 0-1, evidence and
 * commentary 0-4, sophistication 0-1). Poems are public-domain texts published before 1931 or
 * originals written for Preplira practice; prose excerpts are originals; literary argument
 * prompts name no text, and the samples cite public-domain works only.
 */

const POETRY = "Poetry analysis";
const PROSE = "Prose fiction analysis";
const ARGUMENT = "Literary argument";

type Six = [string, string, string, string, string, string];

function essay(
  id: string,
  part: string,
  title: string,
  stimulus: TrackPassage | undefined,
  intro: string,
  task: string,
  guide: Six,
  sample: string,
): ApFrq {
  return {
    id,
    skill: part,
    title,
    part,
    ...(stimulus ? { stimulus } : {}),
    intro,
    parts: [{ label: "Essay", prompt: task, guide, sample }],
  };
}

const poemText = (id: string, title: string, intro: string, stanzas: string[][]): TrackPassage => {
  let n = 0;
  return {
    id,
    title,
    intro,
    paragraphs: stanzas.map((lines) => lines.map((l) => `${++n} ${l}`).join("\n")),
  };
};

const prose = (id: string, title: string, intro: string, paragraphs: string[]): TrackPassage => ({
  id,
  title,
  intro,
  paragraphs,
});

const poetryGuide = (thesis: string, ev: string, com: string): Six => [
  `1 point (Thesis): offers a defensible interpretation of how the poem’s choices convey meaning, not a restatement of the prompt. ${thesis}`,
  "1 point (Evidence and commentary): cites specific details or language from the poem, with line references or short quotations.",
  `1 point (Evidence and commentary): the evidence is specific and drawn from more than one part of the poem. ${ev}`,
  `1 point (Evidence and commentary): explains how the cited devices (imagery, diction, structure, sound, figures) create the meaning, rather than naming them. ${com}`,
  "1 point (Evidence and commentary): the commentary is consistent and builds a line of reasoning that moves through the poem.",
  "1 point (Sophistication): shows a nuanced reading, for example by tracing a tension, a shift or a complication, or by writing with a precise, persuasive style.",
];

const proseGuide = (thesis: string, ev: string, com: string): Six => [
  `1 point (Thesis): offers a defensible interpretation of how the passage’s choices convey character, tension or meaning. ${thesis}`,
  "1 point (Evidence and commentary): cites specific details or phrases from the passage.",
  `1 point (Evidence and commentary): the evidence is specific and drawn from more than one part of the passage. ${ev}`,
  `1 point (Evidence and commentary): explains how techniques such as narration, characterization, setting, diction or structure create the effect. ${com}`,
  "1 point (Evidence and commentary): the commentary is consistent and develops across the whole essay.",
  "1 point (Sophistication): shows a nuanced reading, for example by tracing a tension or shift, or by writing with a precise, persuasive style.",
];

const argumentGuide = (thesis: string, ev: string, com: string): Six => [
  `1 point (Thesis): takes a defensible position on the prompt that goes beyond summarizing a work. ${thesis}`,
  "1 point (Evidence and commentary): chooses a work of literary merit and cites specific details from it.",
  `1 point (Evidence and commentary): the evidence is specific, drawn from the work as a whole rather than from one scene alone. ${ev}`,
  `1 point (Evidence and commentary): explains how the evidence supports the position, linking details to the larger argument. ${com}`,
  "1 point (Evidence and commentary): the commentary is consistent and the argument develops across the essay.",
  "1 point (Sophistication): shows a nuanced understanding of the work and the issue, for example by qualifying the claim or by exploring a tension.",
];

// ------------------------------------------------------------------ poetry analysis

const sickRose = poemText(
  "eng-lit-q-sick-rose",
  "The Sick Rose",
  "William Blake, from Songs of Experience (1794). Public domain.",
  [
    [
      "O Rose, thou art sick!",
      "The invisible worm,",
      "That flies in the night",
      "In the howling storm:",
    ],
    [
      "Has found out thy bed",
      "Of crimson joy:",
      "And his dark secret love",
      "Does thy life destroy.",
    ],
  ],
);

const hope = poemText(
  "eng-lit-q-hope",
  "“Hope” is the thing with feathers",
  "Emily Dickinson (written about 1861; published 1891). Public domain.",
  [
    [
      "“Hope” is the thing with feathers –",
      "That perches in the soul –",
      "And sings the tune without the words –",
      "And never stops – at all –",
    ],
    [
      "And sweetest – in the Gale – is heard –",
      "And sore must be the storm –",
      "That could abash the little Bird",
      "That kept so many warm –",
    ],
    [
      "I’ve heard it in the chillest land –",
      "And on the strangest Sea –",
      "Yet – never – in Extremity,",
      "It asked a crumb – of me.",
    ],
  ],
);

const cherry = poemText(
  "eng-lit-q-cherry",
  "Loveliest of trees",
  "A. E. Housman, from A Shropshire Lad (1896). Public domain.",
  [
    [
      "Loveliest of trees, the cherry now",
      "Is hung with bloom along the bough,",
      "And stands about the woodland ride",
      "Wearing white for Eastertide.",
    ],
    [
      "Now, of my threescore years and ten,",
      "Twenty will not come again,",
      "And take from seventy springs a score,",
      "It only leaves me fifty more.",
    ],
    [
      "And since to look at things in bloom",
      "Fifty springs are little room,",
      "About the woodlands I will go",
      "To see the cherry hung with snow.",
    ],
  ],
);

const nightShift = poemText(
  "eng-lit-q-night-shift",
  "Night Shift",
  "An original poem written for Preplira practice.",
  [
    [
      "At two the corridor is all",
      "refrigerator hum and floor wax,",
      "a long bright throat of nowhere",
      "that I walk the way one walks",
    ],
    [
      "through a sleeping house: on toes,",
      "apologizing to the doors.",
      "Behind them people breathe in sets",
      "of two or three, then none, then four.",
    ],
    [
      "I count. It is the job. I count",
      "the way a shepherd might, who lost",
      "the sheep, the hill, the notion of a wolf,",
      "and kept the counting for the sound.",
    ],
    [
      "By six, the windows lose their black.",
      "A woman asks me what the time is.",
      "I tell her. She says, Thank you, dear,",
      "as though I’d given her the morning.",
    ],
  ],
);

const upHill = poemText(
  "eng-lit-q-up-hill",
  "Up-Hill",
  "Christina Rossetti (1861). Public domain.",
  [
    [
      "Does the road wind up-hill all the way?",
      "Yes, to the very end.",
      "Will the day’s journey take the whole long day?",
      "From morn to night, my friend.",
    ],
    [
      "But is there for the night a resting-place?",
      "A roof for when the slow dark hours begin.",
      "May not the darkness hide it from my face?",
      "You cannot miss that inn.",
    ],
    [
      "Shall I meet other wayfarers at night?",
      "Those who have gone before.",
      "Then must I knock, or call when just in sight?",
      "They will not keep you standing at that door.",
    ],
    [
      "Shall I find comfort, travel-sore and weak?",
      "Of labour you shall find the sum.",
      "Will there be beds for me and all who seek?",
      "Yea, beds for all who come.",
    ],
  ],
);

const greenhouse = poemText(
  "eng-lit-q-greenhouse",
  "The Greenhouse in March",
  "An original poem written for Preplira practice.",
  [
    [
      "My mother’s greenhouse in the last cold week",
      "of March: the glass beaded like a face",
      "in fever, and the seedlings tipped and green,",
      "each in its pot of newspaper and dark.",
    ],
    [
      "She spoke to them. I stood and thought it odd,",
      "a woman of such practical, flat speech",
      "using the voice she kept for nothing else,",
      "the one that rose a little at the end.",
    ],
    [
      "Now, in my kitchen, with the window shut",
      "on a thin sky, I find that I do too:",
      "I ask the basil how it slept. It leans.",
      "It does not answer, and it answers me.",
    ],
  ],
);

// ------------------------------------------------------------------ prose fiction analysis

const lamp = prose(
  "eng-lit-q-lamp",
  "Excerpt: The Lamplighter’s Round",
  "An original passage written for Preplira practice.",
  [
    "Every evening at the hour when the sky over Quarry Street turned the color of weak tea, Mr. Absalom Weir took his pole from the doorway and began his round. He had lit the lamps of the district for thirty-four years, and in that time he had come to think of them less as lamps than as a sentence he was writing, one word at a time, across the dark.",
    "The children followed him as far as the church. They liked the small blue flame that ran up the pole and the sound, like a held breath let go, when the gas caught. Some of them, the bolder ones, called him Mr. Weir the Wizard, and he allowed this, being a man who had never been called anything grander.",
    "That autumn the Council had begun to speak of electricity. Mr. Weir had read the notice posted outside the town hall twice, standing with his pole upright beside him like a man waiting to be sworn. Then he had gone on with his round, and the lamps had come on behind him, one after another, steadily, as though nothing had been said at all.",
  ],
);

const stationmaster = prose(
  "eng-lit-q-station",
  "Excerpt: The Station at Pell",
  "An original passage written for Preplira practice.",
  [
    "“The 4:10 is late,” said the stationmaster, which was what he said to every traveler who arrived, whether the 4:10 was late or not. It had been late, in point of fact, every day since the spring, and so the remark had acquired the dignity of a greeting.",
    "Nora set down her case. The platform was empty except for a bench, a clock with one hand, and a small, intent dog that regarded her as though she were a thing it had ordered. She had come to Pell to sell her aunt’s house, and had told herself on the train that she would be gone by evening. She noticed now that she had not looked at a timetable.",
    "“You’ll want tea,” the stationmaster said. It was not a question. He went into his office and she heard the particular clatter of a man who has made tea for many people and has never once been thanked for the second cup.",
  ],
);

const brothers = prose(
  "eng-lit-q-brothers",
  "Excerpt: The Brothers",
  "An original passage written for Preplira practice.",
  [
    "Anselm had always been the one who was good at things, and Gerrit the one who was good-natured about it. At fourteen Anselm won the county prize for arithmetic, and Gerrit carried the medal home in his own pocket because his brother’s hands were full of the certificate. At nineteen, when Anselm left for the city and a position at a bank, it was Gerrit who packed the trunk.",
    "They did not write often. When they did, Anselm’s letters were upright and complete, like a man standing in a doorway, and Gerrit’s ran off the edge of the page. Their mother, who read both aloud at the table, was careful to give them the same voice.",
    "It was ten years before Anselm came home. He stood in the yard looking at the barn, which had been painted, and at the gate, which had been mended, and at his brother, who was holding a bucket and smiling as though a bucket were a perfectly good thing to be holding when one’s brother returned. Anselm opened his mouth to say something prepared. What came out was, “You did all this.”",
  ],
);

const washerwoman = prose(
  "eng-lit-q-washerwoman",
  "Excerpt: Monday’s Washing",
  "An original passage written for Preplira practice.",
  [
    "Mrs. Teague did the Hallorans’ washing on Mondays, and on Mondays she thought about the Hallorans more than the Hallorans, who were out, thought about themselves. She knew that Mr. Halloran sweated through two collars a day and that Mrs. Halloran, who gave charity luncheons, wore the same gray stockings under every gown. She knew that the little girl wet her bed on Thursdays.",
    "She did not judge. This was a point of pride with her, though she would have been startled to hear it called one. She wrung the sheets with the same hands that had wrung a thousand others and hung them on the line where the neighbors could see, and the neighbors saw only that the Hallorans’ linen was very white.",
    "At four she folded the last of it into the basket and stood a moment in the empty yard. The wind took a corner of a pillowslip and held it out, flat and bright, like a hand extended to someone who had not yet arrived.",
  ],
);

const quarantine = prose(
  "eng-lit-q-quarantine",
  "Excerpt: The Harbor Master’s Daughter",
  "An original passage written for Preplira practice.",
  [
    "In the winter the harbor was her father’s and in the summer it was hers. This was understood without being said. From November to March he sat in the white hut at the end of the quay with a ledger and a stove, and Odile, who was eleven, brought him soup in a covered tin and was permitted to stay while he drank it. In June, when the hut was shut and the ledger put away, she went out in the dinghy and rowed to wherever she liked.",
    "She liked the bar, where the sea changed color. She liked the wreck of the Margarethe, which showed its ribs at low tide. She did not like the quarantine buoy, a rust-red drum that bobbed alone out beyond the point, because her father had once said, in his ledger voice, that nothing that went near it came back the same.",
    "On the last day of June, with the tide turning, she rowed toward it anyway. She told herself she was only going to look.",
  ],
);

const concertina = prose(
  "eng-lit-q-concertina",
  "Excerpt: The Concertina",
  "An original passage written for Preplira practice.",
  [
    "The concertina had belonged to Great-uncle Lorcan, who had played it at weddings and wakes with equal conviction, and who had left it to Mairead because, he wrote in the will, she was the only one in the family with the sense to be embarrassed by it. She carried it home in a pillowcase.",
    "For a week it sat on top of the wardrobe. She told her flatmate it was a decoration. On the eighth night, with the flat empty, she took it down and pulled it open, and it let out a long, wheezing, entirely unembarrassed chord that filled the room, rattled the window, and made the downstairs neighbor thump twice on the ceiling.",
    "Mairead sat very still. Then, because there was nobody to see, she did it again.",
  ],
);

// ------------------------------------------------------------------ the essays

const POETRY_ESSAYS: ApFrq[] = [
  essay(
    "eng-lit-frq-sick-rose",
    POETRY,
    "The Sick Rose",
    sickRose,
    "Read the poem carefully. Then write an essay in which you analyze how the poet uses literary elements and techniques to convey the speaker’s attitude toward the rose’s fate.",
    "Write an essay that analyzes how Blake uses imagery, diction and structure to convey his view of the rose’s destruction. Your essay should have a defensible thesis, cite specific evidence from the poem and explain how that evidence supports your reading.",
    poetryGuide(
      "A strong thesis might argue that the poem treats love and destruction as inseparable, or that it makes corruption seem both intimate and inescapable.",
      "Strong essays use details such as the “invisible worm,” the “howling storm,” the “bed of crimson joy” and the “dark secret love.”",
      "Strong essays show how the contrast between “joy” and “destroy” and the secrecy of the worm’s love complicate the poem’s tone.",
    ),
    "Blake’s poem turns a simple address to a flower into a study of corruption that arrives as intimacy. The speaker does not describe the rose’s suffering at a distance; he speaks to it directly, “O Rose, thou art sick,” as a person might speak to a patient whose illness he already understands. The danger is “invisible,” and it flies “in the night / In the howling storm,” two images of concealment and violence that make the threat feel at once natural and sinister. Most disturbing is that the worm has found the rose’s “bed / Of crimson joy.” The bed is a place of pleasure, and the worm’s “dark secret love” destroys her life there. Blake’s diction fuses love and ruin, so that the poem suggests that the most intimate places are the ones most open to harm.",
  ),
  essay(
    "eng-lit-frq-hope",
    POETRY,
    "“Hope” is the thing with feathers",
    hope,
    "Read the poem carefully. Then write an essay in which you analyze how the poet uses literary elements and techniques to develop the speaker’s understanding of hope.",
    "Write an essay that analyzes how Dickinson uses metaphor, diction and structure to convey her understanding of hope. Your essay should have a defensible thesis, cite specific evidence from the poem and explain how that evidence supports your reading.",
    poetryGuide(
      "A strong thesis might argue that the poem presents hope as small and fragile yet unfailing, and that its steadiness matters most when circumstances are harsh.",
      "Strong essays use details such as the bird that “perches in the soul,” the song “without the words,” the “Gale,” the “chillest land” and the final “crumb.”",
      "Strong essays show how the bird’s persistence under storm contrasts with its tiny size and how the last line completes the argument that hope asks nothing in return.",
    ),
    "Dickinson makes hope surprisingly modest and, because of that, durable. By calling it “the thing with feathers,” she turns an abstraction into a small creature that “perches in the soul,” a phrase that suggests lightness and also a place to stay. The bird sings “the tune without the words,” so hope is felt rather than argued, and it “never stops – at all,” a rhythm slowed by the dashes. The second stanza sets this fragile singer against the “Gale” and the “storm,” and the sweetest song is heard in the worst weather. The final stanza moves the bird to “the chillest land” and “the strangest Sea,” and the last line, “It asked a crumb – of me,” gives the poem its quiet turn: hope is generous, taking nothing even in “Extremity.” The poem’s argument is that the smallest thing can be the most faithful.",
  ),
  essay(
    "eng-lit-frq-cherry",
    POETRY,
    "Loveliest of trees",
    cherry,
    "Read the poem carefully. Then write an essay in which you analyze how the poet uses literary elements and techniques to convey the speaker’s response to time.",
    "Write an essay that analyzes how Housman uses imagery, structure and diction to convey the speaker’s response to the passing of time. Your essay should have a defensible thesis, cite specific evidence from the poem and explain how that evidence supports your reading.",
    poetryGuide(
      "A strong thesis might argue that the poem moves from admiration to arithmetic to resolve, so that awareness of limited time sharpens the speaker’s attention to beauty.",
      "Strong essays use details such as “wearing white for Eastertide,” the calculation of “threescore years and ten,” “fifty springs are little room” and “hung with snow.”",
      "Strong essays show how the shift to subtraction in the second stanza reframes the cherry blossom, and how the final image joins beauty and mortality.",
    ),
    "Housman’s poem begins in simple delight but quickly lets arithmetic into the woods. The first stanza personifies the cherry, which wears “white for Eastertide,” an image of purity and renewal that makes the tree seem dressed for a festival. The second stanza turns abruptly to numbers: “threescore years and ten,” twenty gone, “fifty more.” The speaker’s calm subtraction replaces the gladness of the first stanza with a sober measure of how little time remains. Yet the third stanza does not despair. Because fifty springs “are little room,” he will “go” to “see the cherry hung with snow.” The final image is a paradox, since the blossom is the “snow” of a season that is only beginning, and it also hints at winter and at death. The poem concludes that awareness of mortality is a reason to look harder at what is beautiful.",
  ),
  essay(
    "eng-lit-frq-night-shift",
    POETRY,
    "Night Shift",
    nightShift,
    "Read the poem carefully. Then write an essay in which you analyze how the poet uses literary elements and techniques to convey the speaker’s relationship to the work of watching over others.",
    "Write an essay that analyzes how the poet uses imagery, figurative language and structure to convey the speaker’s relationship to the work of watching over sleeping people. Your essay should have a defensible thesis, cite specific evidence from the poem and explain how that evidence supports your reading.",
    poetryGuide(
      "A strong thesis might argue that the poem moves from the speaker’s solitary, almost ritual counting to a moment of human acknowledgment, and that the work gains meaning through that exchange.",
      "Strong essays use details such as the “long bright throat of nowhere,” the doors apologized to, the shepherd simile and the woman’s final “Thank you, dear.”",
      "Strong essays show how the poem’s tone shifts from clinical isolation to warmth, and how the final simile reframes the speaker’s work.",
    ),
    "The poem presents night work as a solitary discipline that ends in an unexpected gift. The corridor is “all / refrigerator hum and floor wax,” and the speaker calls it “a long bright throat of nowhere,” an image that makes the hospital feel both swallowing and empty. Walking “on toes, / apologizing to the doors,” the speaker is gentle with a world that cannot hear. The simile of the shepherd who “lost / the sheep, the hill, the notion of a wolf” and “kept the counting for the sound” suggests that the work has outlived its obvious purpose and become a habit of devotion. The dawn stanza changes this. When a woman asks the time and answers “Thank you, dear,” the speaker feels as though she has been given “the morning.” The poem finally implies that care, even in the dark, is completed when someone receives it.",
  ),
  essay(
    "eng-lit-frq-up-hill",
    POETRY,
    "Up-Hill",
    upHill,
    "Read the poem carefully. Then write an essay in which you analyze how the poet uses literary elements and techniques to convey the speaker’s understanding of a difficult journey.",
    "Write an essay that analyzes how Rossetti uses structure, diction and imagery to convey her understanding of a long and difficult journey. Your essay should have a defensible thesis, cite specific evidence from the poem and explain how that evidence supports your reading.",
    poetryGuide(
      "A strong thesis might argue that the question-and-answer form turns a spiritual journey into a quiet reassurance, so that a toilsome road ends in welcome.",
      "Strong essays use details such as “up-hill all the way,” “the slow dark hours,” “that inn,” “travel-sore and weak” and “beds for all who come.”",
      "Strong essays show how the questioner’s anxieties are answered by short, steady replies and how the final line widens the promise to everyone.",
    ),
    "Rossetti builds the poem as a dialogue in which a restless traveler asks and a calm voice replies, and the pairing itself becomes the poem’s consolation. The first answer, “Yes, to the very end,” does not soften the road, so the poem is honest about difficulty. Yet each reply is shorter and steadier than the question that prompts it. The traveler worries about night, “the slow dark hours,” and the answer is a plain promise: “You cannot miss that inn.” The metaphor of an inn turns death or rest into a place of hospitality, and the repeated assurances that doors will not leave the weary “standing” reinforce a welcome rather than a judgment. The last question asks about “me and all who seek,” and the answer, “Yea, beds for all who come,” widens the comfort to every wayfarer. The poem consoles by pairing candor about hardship with a firm promise of rest.",
  ),
  essay(
    "eng-lit-frq-greenhouse",
    POETRY,
    "The Greenhouse in March",
    greenhouse,
    "Read the poem carefully. Then write an essay in which you analyze how the poet uses literary elements and techniques to convey the speaker’s changing understanding of a parent.",
    "Write an essay that analyzes how the poet uses imagery, tone and structure to convey the speaker’s changing understanding of her mother. Your essay should have a defensible thesis, cite specific evidence from the poem and explain how that evidence supports your reading.",
    poetryGuide(
      "A strong thesis might argue that the poem shows a daughter’s early puzzlement turning into recognition, so that inheriting a habit becomes a way of understanding a parent.",
      "Strong essays use details such as the “glass beaded like a face / in fever,” the mother’s voice that “rose a little at the end,” the basil that “leans” and the closing paradox.",
      "Strong essays show how the shift from past to present tense and from observation to participation changes the poem’s tone.",
    ),
    "The poem turns on the speaker’s discovery that she has become what once puzzled her. In the first stanza the greenhouse is described with feverish, almost medical imagery: the glass is “beaded like a face / in fever,” and the seedlings are small and dependent, “each in its pot of newspaper and dark.” The mother’s habit of talking to them strikes the child as “odd,” since it uses a voice “she kept for nothing else,” one that “rose a little at the end.” The speaker’s detached reporting hides curiosity. In the third stanza the tense changes to the present, and she finds herself asking the basil “how it slept.” The plant “leans” but “does not answer,” and yet, the final line says, “it answers me.” The paradox suggests that the speaker has come to understand her mother’s tenderness by sharing it.",
  ),
];

const PROSE_ESSAYS: ApFrq[] = [
  essay(
    "eng-lit-frq-lamplighter",
    PROSE,
    "The Lamplighter’s Round",
    lamp,
    "Read the passage carefully. Then write an essay in which you analyze how the narrator uses literary elements and techniques to characterize Mr. Weir and his attitude toward his work.",
    "Write an essay that analyzes how the author uses narration, figurative language and structure to characterize Mr. Weir and his attitude toward his work and a changing world. Your essay should have a defensible thesis, cite specific evidence from the passage and explain how that evidence supports your reading.",
    proseGuide(
      "A strong thesis might argue that the narrator portrays Mr. Weir as a quiet craftsman who gives his work a private dignity and meets change with steady continuity.",
      "Strong essays use details such as the lamps as “a sentence he was writing,” “Mr. Weir the Wizard,” the posted notice read “twice” and the lamps coming on “as though nothing had been said.”",
      "Strong essays show how the metaphor of writing, the children’s affection and the last image of steady work combine into a portrait of dignity under threat.",
    ),
    "The narrator characterizes Mr. Weir as a man who has made a small job into a private art, and who answers change with the steadiness of habit. The central image, that the lamps are “a sentence he was writing, one word at a time, across the dark,” shows that Weir finds meaning in repetition and treats the district as a text he has authored. The children’s nickname, “Mr. Weir the Wizard,” is gently comic, yet he “allowed this, being a man who had never been called anything grander,” which reveals both his modesty and a quiet hunger for recognition. When the Council speaks of electricity, the narrator describes him reading the notice “twice,” holding his pole “like a man waiting to be sworn,” a simile that gives the moment solemnity. His response is to continue, and the lamps come on “as though nothing had been said at all.” The passage honors a dignity that does not need to argue.",
  ),
  essay(
    "eng-lit-frq-station",
    PROSE,
    "The Station at Pell",
    stationmaster,
    "Read the passage carefully. Then write an essay in which you analyze how the author uses literary elements and techniques to develop the relationship between Nora and her surroundings.",
    "Write an essay that analyzes how the author uses characterization, setting and tone to develop the relationship between Nora and the place she has come to. Your essay should have a defensible thesis, cite specific evidence from the passage and explain how that evidence supports your reading.",
    proseGuide(
      "A strong thesis might argue that the passage uses gentle humor and detail to suggest that Nora is being drawn into a place she meant only to pass through.",
      "Strong essays use details such as the stationmaster’s ritual remark, the clock with one hand, the dog that regards her “as though she were a thing it had ordered” and her unlooked-at timetable.",
      "Strong essays show how the comic tone makes the place feel inviting and how the last paragraph suggests unspoken care.",
    ),
    "The author uses gentle comedy to show that Nora is already being absorbed by Pell. The stationmaster’s line, “The 4:10 is late,” is called a “greeting” with “dignity,” and the narrator’s mock-formal phrasing turns delay into hospitality. The setting is a world with its own odd clocks: “a clock with one hand” and a dog that “regarded her as though she were a thing it had ordered.” These details make the station feel stranded in time, and they also treat Nora as expected. Nora has told herself she would be “gone by evening,” but the narrator notes quietly that “she had not looked at a timetable,” a sentence that suggests her resolve is weaker than she thinks. The last paragraph deepens the pattern when the stationmaster’s tea arrives unasked, from “a man who has made tea for many people and has never once been thanked for the second cup.” The tone is warm, and the passage implies that she will stay.",
  ),
  essay(
    "eng-lit-frq-brothers",
    PROSE,
    "The Brothers",
    brothers,
    "Read the passage carefully. Then write an essay in which you analyze how the author uses literary elements and techniques to develop the relationship between Anselm and Gerrit.",
    "Write an essay that analyzes how the author uses characterization, contrast and structure to develop the relationship between the two brothers. Your essay should have a defensible thesis, cite specific evidence from the passage and explain how that evidence supports your reading.",
    proseGuide(
      "A strong thesis might argue that the passage shows one brother’s accomplishments and the other’s quiet service, and that the final line reveals Anselm’s recognition of what Gerrit has given.",
      "Strong essays use details such as the prize, the medal in Gerrit’s pocket, the packed trunk, the contrasting letters and Anselm’s unprepared words.",
      "Strong essays show how parallel structure sets the brothers against each other and how the last sentence overturns Anselm’s expectation.",
    ),
    "The author builds the brothers as complements, and then lets the ending reveal which of them has given more. The first sentence sets the pattern: Anselm “was good at things,” Gerrit “good-natured about it.” Small gestures sustain the contrast. At the prize-giving Gerrit carries the medal “in his own pocket because his brother’s hands were full,” and when Anselm leaves for the city it is “Gerrit who packed the trunk,” so Gerrit’s role is to make his brother’s achievement possible. Their letters extend the contrast, Anselm’s “upright and complete, like a man standing in a doorway,” Gerrit’s running “off the edge of the page.” When Anselm returns after ten years, he sees a barn that “had been painted” and a gate “mended,” and he abandons the sentence he “prepared.” His blunt “You did all this” is the passage’s turn. It acknowledges that the quieter brother’s steady work built the life that stayed behind.",
  ),
  essay(
    "eng-lit-frq-washing",
    PROSE,
    "Monday’s Washing",
    washerwoman,
    "Read the passage carefully. Then write an essay in which you analyze how the author uses literary elements and techniques to characterize Mrs. Teague and her view of the family she works for.",
    "Write an essay that analyzes how the author uses point of view, detail and figurative language to characterize Mrs. Teague and her relationship to the Hallorans. Your essay should have a defensible thesis, cite specific evidence from the passage and explain how that evidence supports your reading.",
    proseGuide(
      "A strong thesis might argue that the passage presents Mrs. Teague as a discreet observer whose intimate knowledge of the family is matched by a refusal to expose it.",
      "Strong essays use details such as the sweating collars, the gray stockings, the bedwetting, the whitened linen seen by neighbors and the final simile.",
      "Strong essays show how the narration’s knowledge of private details contrasts with the family’s public image and how the closing image suggests longing.",
    ),
    "The author uses Mrs. Teague’s knowledge of the Hallorans’ laundry to give her a quiet moral authority. The narration tells us that on Mondays “she thought about the Hallorans more than the Hallorans … thought about themselves,” a reversal that makes the servant the family’s closest observer. The details she knows, the “two collars a day,” the “gray stockings under every gown,” the child who “wet her bed on Thursdays,” show a private life that the family’s charity luncheons conceal. Yet “she did not judge,” and the passage calls this a “point of pride” she would have been “startled” to hear named, which suggests that her discretion is instinctive. She hangs the sheets “where the neighbors could see,” and they see only “very white” linen, so her silence protects the family’s image. The final simile, the pillowslip “like a hand extended to someone who had not yet arrived,” suggests her unspoken wish to be met with equal regard.",
  ),
  essay(
    "eng-lit-frq-harbor",
    PROSE,
    "The Harbor Master’s Daughter",
    quarantine,
    "Read the passage carefully. Then write an essay in which you analyze how the author uses literary elements and techniques to develop tension in the passage.",
    "Write an essay that analyzes how the author uses structure, imagery and characterization to develop tension in the passage. Your essay should have a defensible thesis, cite specific evidence from the passage and explain how that evidence supports your reading.",
    proseGuide(
      "A strong thesis might argue that the passage builds tension by setting Odile’s freedom against her father’s warning, so that the last sentence reads as a small act of defiance with larger stakes.",
      "Strong essays use details such as the winter and summer division of the harbor, the favorite places, the rust-red buoy, the father’s “ledger voice” and “only going to look.”",
      "Strong essays show how the structure moves from a settled arrangement to a forbidden object and how the final sentence expresses self-deception.",
    ),
    "The author builds tension by setting a settled world of rules against one forbidden object. The opening establishes an orderly arrangement: the harbor is “her father’s” in winter and “hers” in summer, “understood without being said,” so the passage begins in a calm that depends on unspoken agreement. Odile’s favorite places, “the bar, where the sea changed color” and the wreck that “showed its ribs,” are vivid but already shadowed by loss. Against these stands the “quarantine buoy,” a “rust-red drum” that bobs “alone,” a lonely image of isolation. Her father’s warning that “nothing that went near it came back the same” is spoken in his “ledger voice,” an authority that is now distant, since summer is hers. The final lines, “she rowed toward it anyway. She told herself she was only going to look,” reveal the child’s self-deception, and the plain sentences leave the reader sensing danger in the turning tide.",
  ),
  essay(
    "eng-lit-frq-concertina",
    PROSE,
    "The Concertina",
    concertina,
    "Read the passage carefully. Then write an essay in which you analyze how the author uses literary elements and techniques to develop the change in Mairead.",
    "Write an essay that analyzes how the author uses diction, tone and structure to develop the change in Mairead over the course of the passage. Your essay should have a defensible thesis, cite specific evidence from the passage and explain how that evidence supports your reading.",
    proseGuide(
      "A strong thesis might argue that the passage uses humor and precise detail to show Mairead moving from embarrassment to a private, unembarrassed pleasure.",
      "Strong essays use details such as the will’s phrase about “sense to be embarrassed,” the pillowcase, the week on the wardrobe, the “entirely unembarrassed chord” and the closing sentence.",
      "Strong essays show how the structure moves in stages, from concealment to a trial to the final repetition, and how the tone remains comic but affectionate.",
    ),
    "The passage traces Mairead’s change through comic stages, each giving her a little more freedom. At first she is chosen as heir because she is “the only one … with the sense to be embarrassed,” and she responds in kind by hiding the instrument in “a pillowcase” and telling her flatmate it was “a decoration.” The week on top of the wardrobe shows a fear that is also a kind of waiting. The turn arrives on “the eighth night, with the flat empty,” when the concertina “let out a long, wheezing, entirely unembarrassed chord.” The word “unembarrassed” reverses the will’s description, giving the instrument the confidence she lacks and making the sound seem to answer her. The neighbor’s thump adds a human response, yet the last sentence is private: “because there was nobody to see, she did it again.” The tone remains light, but the ending suggests a real inheritance, a willingness to be unashamed.",
  ),
];

const ARGUMENT_ESSAYS: ApFrq[] = [
  essay(
    "eng-lit-frq-secrets",
    ARGUMENT,
    "Secrets and their consequences",
    undefined,
    "Many works of literature feature characters who keep a secret. Choose a work of literary merit in which a secret shapes the plot or a character’s fate.",
    "Write an essay that analyzes how a secret contributes to the meaning of the work as a whole. Do not merely summarize the plot. You may choose a work from the list below or another work of literary merit: Hamlet; Jane Eyre; The Scarlet Letter; Frankenstein; Great Expectations.",
    argumentGuide(
      "A strong thesis might argue that the secret in the chosen work reveals a conflict between private conscience and public identity, and that the work finally treats concealment as destructive.",
      "Strong essays refer to key moments across the work, such as when the secret is kept, almost revealed and finally exposed.",
      "Strong essays explain how each moment develops the work’s larger idea rather than only reporting what happens.",
    ),
    "In Nathaniel Hawthorne’s The Scarlet Letter, the secret of Arthur Dimmesdale’s fatherhood shows that concealment can punish a person more severely than public shame. Hester Prynne wears the scarlet letter openly, and the community’s judgment, though harsh, allows her to build a self around her sin. Dimmesdale, by contrast, preaches from a pulpit while hiding his guilt, and the narrator shows how his hidden guilt weakens his body and conscience. His midnight vigil on the scaffold, in which he stands alone and unheard, dramatizes the gap between his public holiness and private truth. When he finally confesses on the scaffold in daylight, his death follows, so the work suggests that the release of truth, though late, is the only freedom left. Hawthorne therefore argues that a secret damages the soul precisely because it divides a person from the community that could forgive him.",
  ),
  essay(
    "eng-lit-frq-ambition",
    ARGUMENT,
    "Ambition",
    undefined,
    "Ambition can be admirable, destructive, or both. Choose a work of literary merit in which a character’s ambition drives the action.",
    "Write an essay that analyzes how the work presents ambition and what it suggests about its costs or rewards. Do not merely summarize the plot. You may choose a work from the list below or another work of literary merit: Macbeth; Frankenstein; The Great Gatsby; Great Expectations; Doctor Faustus.",
    argumentGuide(
      "A strong thesis might argue that the work presents ambition as admirable in its energy yet ruinous when it ignores human limits or bonds.",
      "Strong essays use details from the opening, middle and ending of the work to show the stages of the character’s ambition.",
      "Strong essays explain how the details reveal the work’s judgment, not only the character’s desire.",
    ),
    "Mary Shelley’s Frankenstein presents ambition as an admirable hunger for knowledge that becomes ruinous when it neglects responsibility. Victor’s early fascination with “the secrets of heaven and earth” is portrayed with sympathy, and his intellectual energy is the quality that makes the novel’s science possible. But the narrative separates curiosity from care. After creating the creature, Victor recoils and abandons it, a failure that the novel treats as the moral center of the book rather than the act of creation itself. His ambition isolates him; he withdraws from family and friends, and by the end he has lost William, Justine, Henry and Elizabeth. Even as he dies, Victor urges Walton to “avoid ambition,” though he admits that another man may yet succeed. Shelley therefore argues that ambition is dangerous when it forgets those it should serve.",
  ),
  essay(
    "eng-lit-frq-outsider",
    ARGUMENT,
    "The outsider",
    undefined,
    "Writers often use a character who is an outsider to a community in order to examine that community’s values.",
    "Write an essay that analyzes how the outsider in a work of literary merit reveals something about the society that excludes or judges the character. Do not merely summarize the plot. You may choose a work from the list below or another work of literary merit: Jane Eyre; Frankenstein; Pride and Prejudice; Huckleberry Finn; The Scarlet Letter.",
    argumentGuide(
      "A strong thesis might argue that the outsider’s view exposes a hypocrisy or limitation in the community, and that the work uses this view to criticize social norms.",
      "Strong essays use specific scenes that show how the community treats the outsider and how the outsider responds.",
      "Strong essays explain how those scenes expose the community’s values, rather than only describing the outsider’s suffering.",
    ),
    "In Charlotte Brontë’s Jane Eyre, Jane’s position as an orphan and a governess allows her to expose the hypocrisy of the society that judges her. As a child at Gateshead, she is locked in the red-room and told that her dependence makes her unworthy of kindness, a scene in which Mrs. Reed’s respectable home is shown to be cruel. At Lowood, Mr. Brocklehurst’s sermons on humility are contradicted by the starvation of the girls beneath his care, so the work suggests that piety can mask harshness. Even in her love for Rochester, Jane insists on equality, declaring that she is “a free human being with an independent will,” a claim that resists a world that ranks people by wealth and rank. Brontë uses Jane’s outsider’s eye to argue that moral worth lies in integrity, not in position.",
  ),
  essay(
    "eng-lit-frq-memory",
    ARGUMENT,
    "Memory and the past",
    undefined,
    "A character’s relationship to the past can shape the present, whether through memory, regret or nostalgia.",
    "Write an essay that analyzes how a character’s relationship to the past contributes to the meaning of a work of literary merit. Do not merely summarize the plot. You may choose a work from the list below or another work of literary merit: The Great Gatsby; Great Expectations; Hamlet; Wuthering Heights; Beloved.",
    argumentGuide(
      "A strong thesis might argue that the character’s attachment to the past is both the source of their idealism and the cause of their ruin.",
      "Strong essays use scenes from several points in the work that show the character returning to the past.",
      "Strong essays explain how the character’s view of the past shapes the work’s larger statement about time or desire.",
    ),
    "F. Scott Fitzgerald’s The Great Gatsby shows that devotion to the past can be both admirable and self-destroying. Gatsby’s whole fortune is built to recover Daisy, and when Nick tells him that he “can’t repeat the past,” Gatsby answers, “Why of course you can!” The line reveals his faith that the past can be possessed like an object. Fitzgerald dramatizes this belief in the scene where Gatsby nearly knocks over Daisy’s clock, an image of his struggle against time. Yet Daisy cannot match the dream he has made of her, and the novel’s closing image of boats “borne back ceaselessly into the past” suggests that all of us pull against the same current. The novel therefore treats Gatsby’s idealism as both a kind of greatness and a doomed illusion.",
  ),
  essay(
    "eng-lit-frq-power",
    ARGUMENT,
    "Power and its limits",
    undefined,
    "Literature often explores how those who hold power may be changed, restrained or undone by it.",
    "Write an essay that analyzes how a work of literary merit portrays the effects of power on a character or on a community. Do not merely summarize the plot. You may choose a work from the list below or another work of literary merit: Macbeth; King Lear; Frankenstein; Julius Caesar; Heart of Darkness.",
    argumentGuide(
      "A strong thesis might argue that power in the chosen work isolates its holder, and that the work treats loss of connection as the real cost of control.",
      "Strong essays use details from several moments, such as the character’s acquisition, use and loss of power.",
      "Strong essays explain how the details express the work’s judgment about power, not only the character’s actions.",
    ),
    "In King Lear, Shakespeare shows power to be fragile because it rests on the loyalty and truth of others. Lear divides the kingdom by asking his daughters to profess love, and he rewards flattery while banishing Cordelia for her honest answer, “Nothing, my lord.” His act of giving away power while keeping its titles reveals a misunderstanding: he thinks authority belongs to the man rather than to the bonds that support it. Once he is without land, his followers dwindle, and on the heath he learns what it is to be exposed, crying out to the storm. The play suggests that real power depends on honesty and care, and that Lear understands this only when he has lost everything. His late recognition of Cordelia’s worth is therefore the play’s deepest judgment on the uses of power.",
  ),
  essay(
    "eng-lit-frq-family",
    ARGUMENT,
    "Family obligation",
    undefined,
    "Characters are often torn between their own desires and the claims of family.",
    "Write an essay that analyzes how a work of literary merit presents the conflict between personal desire and family obligation, and what the work suggests about that conflict. Do not merely summarize the plot. You may choose a work from the list below or another work of literary merit: Pride and Prejudice; Hamlet; Little Women; King Lear; Great Expectations.",
    argumentGuide(
      "A strong thesis might argue that the work treats family obligation as both a constraint and a source of identity, and that it resolves the tension through a character’s growth.",
      "Strong essays use specific scenes that show the character’s desire and the family’s claim on them.",
      "Strong essays explain how those scenes shape the work’s attitude toward duty and freedom.",
    ),
    "In Jane Austen’s Pride and Prejudice, Elizabeth Bennet’s desires collide with the claims of a family whose behavior she cannot always admire, and the novel finally argues that loyalty and judgment can coexist. Elizabeth loves her sister Jane without reservation, and she defends her against Darcy’s interference. Yet she is mortified by her mother’s vulgarity and by Lydia’s elopement, and she knows that these embarrassments harm the family’s prospects. The novel shows her learning to act on obligation without surrendering her independence: when Lydia’s scandal threatens the family, Elizabeth’s concern for her sisters leads her to confide in Darcy, and his quiet intervention brings not shame but a new respect. Austen thus suggests that duty to family is most admirable when it is joined to clear sight rather than blind acceptance.",
  ),
];

export const ENGLISH_LITERATURE_FRQ: Partial<ApBank> = {
  frq: [...POETRY_ESSAYS, ...PROSE_ESSAYS, ...ARGUMENT_ESSAYS],
};
