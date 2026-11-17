import type { ExamQuestion } from "./exam-bank";

type PublicDomainText = {
  id: string;
  source: string;
  skill: string;
  passage: string;
  prompt: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
};

// Excerpts transcribed from the public-domain Standard Ebooks editions.
// Titles and dates identify the original works, and the questions and explanations are original.
const excerpts: PublicDomainText[] = [
  {
    id: "austen-judgment",
    source: "Jane Austen, Pride and Prejudice (1813)",
    skill: "Craft & Structure",
    passage:
      "But when this subject was succeeded by his account of Mr. Wickham, when she read with somewhat clearer attention, a relation of events, which, if true, must overthrow every cherished opinion of his worth, and which bore so alarming an affinity to his own history of himself, her feelings were yet more acutely painful and more difficult of definition. Astonishment, apprehension, and even horror, oppressed her. She wished to discredit it entirely, repeatedly exclaiming, “This must be false! This cannot be! This must be the grossest falsehood!”—and when she had gone through the whole letter, though scarcely knowing anything of the last page or two, put it hastily away, protesting that she would not regard it, that she would never look in it again.",
    prompt:
      "Elizabeth is reading a letter from Mr. Darcy about Mr. Wickham. Which choice best explains why the letter alarms her?",
    correct:
      "Darcy’s account resembles parts of Wickham’s own story closely enough to unsettle Elizabeth, even though accepting it would overturn her favorable opinion of Wickham.",
    distractors: [
      "Darcy gives an account so unlike Wickham’s version that Elizabeth concludes the two men must be describing entirely different events.",
      "Darcy’s letter appears to confirm Elizabeth’s opinion of Wickham, but she worries that she has failed to understand the ending of the letter.",
      "Elizabeth is anxious because Darcy relies entirely on details she never heard from Wickham, leaving her unable to recognize his story at all.",
    ],
    explanation:
      "The narrator sets the account’s resemblance to Wickham’s own version against the painful change in judgment that believing it would require.",
  },
  {
    id: "eliot-cottage",
    source: "George Eliot, Silas Marner (1861)",
    skill: "Craft & Structure",
    passage:
      "But the sound of a sharp bark inside, as Eppie put the key in the door, modified the donkey’s views, and he limped away again without bidding. The sharp bark was the sign of an excited welcome that was awaiting them from a knowing brown terrier, who, after dancing at their legs in a hysterical manner, rushed with a worrying noise at a tortoiseshell kitten under the loom, and then rushed back with a sharp bark again, as much as to say, “I have done my duty by this feeble creature, you perceive”; while the lady-mother of the kitten sat sunning her white bosom in the window, and looked round with a sleepy air of expecting caresses, though she was not going to take any trouble for them.",
    prompt: "Which choice best describes how the narrator portrays the animals in the cottage?",
    correct:
      "The narrator interprets the terrier’s activity as a display of responsibility and the cat’s idleness as an expectation of attention, giving their behavior social meaning.",
    distractors: [
      "The narrator uses the dog and cat to establish that the animals are trained performers who obey precise commands whenever a visitor enters.",
      "The narrator presents the animals as equally eager to win attention, using their different movements to show that both compete openly for the same reward.",
      "The narrator describes the dog and cat mainly to explain why Eppie has difficulty entering the cottage while the donkey remains directly in her path.",
    ],
    explanation:
      "The narrator imagines what the terrier might say and assigns the mother cat an expectant attitude, turning their movements into recognizable social gestures.",
  },
  {
    id: "douglass-power",
    source: "Frederick Douglass, Narrative of the Life of Frederick Douglass (1845)",
    skill: "Craft & Structure",
    passage:
      "I lived in Master Hugh’s family about seven years. During this time, I succeeded in learning to read and write. In accomplishing this, I was compelled to resort to various stratagems. I had no regular teacher. My mistress, who had kindly commenced to instruct me, had, in compliance with the advice and direction of her husband, not only ceased to instruct, but had set her face against my being instructed by anyone else. It is due, however, to my mistress to say of her, that she did not adopt this course of treatment immediately. She at first lacked the depravity indispensable to shutting me up in mental darkness. It was at least necessary for her to have some training in the exercise of irresponsible power, to make her equal to the task of treating me as though I were a brute.",
    prompt:
      "What is the main effect of describing Douglass’s mistress as needing training in the final sentence?",
    correct:
      "It reverses the passage’s pattern of instruction by presenting the mistress as someone who learns to misuse her power while denying Douglass a chance to learn.",
    distractors: [
      "It shifts responsibility away from the mistress by suggesting that her husband’s directions left her with no control over how she treated Douglass.",
      "It indicates that the mistress stopped teaching Douglass because her own education had failed to prepare her to explain reading and writing clearly.",
      "It suggests that Douglass was able to advance in his studies only because his mistress took time to learn the strictest ways of supervising him.",
    ],
    explanation:
      "Douglass first discusses being denied instruction. He then uses the language of instruction to describe how exercising unchecked power changes his enslaver’s behavior.",
  },
  {
    id: "shelley-letters",
    source: "Mary Shelley, Frankenstein (1831 edition)",
    skill: "Craft & Structure",
    passage:
      "The summer months passed while I was thus engaged, heart and soul, in one pursuit. It was a most beautiful season; never did the fields bestow a more plentiful harvest, or the vines yield a more luxuriant vintage: but my eyes were insensible to the charms of nature. And the same feelings which made me neglect the scenes around me caused me also to forget those friends who were so many miles absent, and whom I had not seen for so long a time. I knew my silence disquieted them; and I well remembered the words of my father: “I know that while you are pleased with yourself, you will think of us with affection, and we shall hear regularly from you. You must pardon me if I regard any interruption in your correspondence as a proof that your other duties are equally neglected.”",
    prompt: "Which choice best describes the function of Victor’s father’s words in the passage?",
    correct:
      "They give a moral meaning to Victor’s silence by showing that his father sees a break in correspondence as evidence of wider neglect.",
    distractors: [
      "They explain why Victor’s family encourages him to avoid the distractions of the natural world until he finishes the work that has occupied him.",
      "They show that Victor keeps his silence because he has misunderstood his father’s request to write only when he feels pleased with his work.",
      "They suggest that Victor’s absence has made his father lose interest in receiving letters, despite the father’s earlier attachment to regular correspondence.",
    ],
    explanation:
      "Victor connects his inattention to nature with his failure to write. His father’s words make the second failure a sign that other duties are being neglected too.",
  },
  {
    id: "washington-school",
    source: "Booker T. Washington, Up from Slavery (1901)",
    skill: "Information & Ideas",
    passage:
      "The opening of the school in the Kanawha Valley, however, brought to me one of the keenest disappointments that I ever experienced. I had been working in a salt-furnace for several months, and my stepfather had discovered that I had a financial value, and so, when the school opened, he decided that he could not spare me from my work. This decision seemed to cloud my every ambition. The disappointment was made all the more severe by reason of the fact that my place of work was where I could see the happy children passing to and from school mornings and afternoons. Despite this disappointment, however, I determined that I would learn something, anyway. I applied myself with greater earnestness than ever to the mastering of what was in the “blue-back” speller.",
    prompt: "Which choice best states the central development in the passage?",
    correct:
      "Being kept at work makes the opening of a school painful to Washington, yet his exclusion leads him to pursue reading more determinedly on his own.",
    distractors: [
      "Seeing other children walk to school persuades Washington that he could make a greater contribution to his household by concentrating entirely on the work available to him.",
      "Washington initially views his work as an obstacle to learning, but comes to see that the school’s opening has given him practical lessons in financial responsibility.",
      "Washington continues studying because his stepfather promises to let him leave the furnace once he can prove that he has mastered the assigned spelling book.",
    ],
    explanation:
      "The school brings disappointment because Washington cannot attend. The last two sentences show how that setback increases his effort at independent study.",
  },
  {
    id: "bronte-inward-ear",
    source: "Charlotte Brontë, Jane Eyre (1847)",
    skill: "Craft & Structure",
    passage:
      "Who blames me? Many, no doubt; and I shall be called discontented. I could not help it: the restlessness was in my nature; it agitated me to pain sometimes. Then my sole relief was to walk along the corridor of the third storey, backwards and forwards, safe in the silence and solitude of the spot, and allow my mind’s eye to dwell on whatever bright visions rose before it—and, certainly, they were many and glowing; to let my heart be heaved by the exultant movement, which, while it swelled it in trouble, expanded it with life; and, best of all, to open my inward ear to a tale that was never ended—a tale my imagination created, and narrated continuously; quickened with all of incident, life, fire, feeling, that I desired and had not in my actual existence.",
    prompt:
      "How does the passage move from addressing possible criticism to explaining Jane’s behavior?",
    correct:
      "Jane first anticipates being called discontented, then describes a private imaginative life that supplies the activity and feeling absent from her ordinary circumstances.",
    distractors: [
      "Jane begins by accepting that she is ungrateful, then shows how the regular exercise of walking has allowed her to abandon her unrealistic ambitions.",
      "Jane begins by dismissing the judgments of others, then shows how the corridor gives her better opportunities to listen to actual conversations in the house.",
      "Jane first attributes her suffering to solitude, then explains why the company of visitors is the only thing that can distract her from painful thoughts.",
    ],
    explanation:
      "Jane imagines how others might judge her and then explains that walking alone makes room for an inner narrative richer than her everyday life.",
  },
  {
    id: "london-realm",
    source: "Jack London, The Call of the Wild (1903)",
    skill: "Information & Ideas",
    passage:
      "But Buck was neither house-dog nor kennel-dog. The whole realm was his. He plunged into the swimming tank or went hunting with the Judge’s sons; he escorted Mollie and Alice, the Judge’s daughters, on long twilight or early morning rambles; on wintry nights he lay at the Judge’s feet before the roaring library fire; he carried the Judge’s grandsons on his back, or rolled them in the grass, and guarded their footsteps through wild adventures down to the fountain in the stable yard, and even beyond, where the paddocks were, and the berry patches. Among the terriers he stalked imperiously, and Toots and Ysabel he utterly ignored, for he was king—king over all creeping, crawling, flying things of Judge Miller’s place, humans included.",
    prompt: "Which choice best describes Buck’s position at Judge Miller’s home?",
    correct:
      "Buck ranges across the estate and joins in the family’s activities, enjoying an authority and freedom that the narrator represents through the language of kingship.",
    distractors: [
      "Buck earns his place indoors by guarding the family from other animals, but the people in the household prevent him from wandering far beyond the fountain.",
      "Buck enjoys the company of other dogs more than that of people, although he reluctantly accompanies the Judge’s children whenever they leave the library.",
      "Buck is described as important because of his formal duties as a kennel dog, which give him responsibility for the stable yard and the nearby paddocks.",
    ],
    explanation:
      "The examples show Buck at ease in several parts of the estate and among the family. The final metaphor turns that reach and confidence into kingship.",
  },
  {
    id: "thoreau-attention",
    source: "Henry David Thoreau, Walden (1854)",
    skill: "Craft & Structure",
    passage:
      "Let us spend one day as deliberately as Nature, and not be thrown off the track by every nutshell and mosquito’s wing that falls on the rails. Let us rise early and fast, or break fast, gently and without perturbation; let company come and let company go, let the bells ring and the children cry—determined to make a day of it. Why should we knock under and go with the stream? Let us not be upset and overwhelmed in that terrible rapid and whirlpool called a dinner, situated in the meridian shallows. Weather this danger and you are safe, for the rest of the way is down hill. With unrelaxed nerves, with morning vigor, sail by it, looking another way, tied to the mast like Ulysses. If the engine whistles, let it whistle till it is hoarse for its pains. If the bell rings, why should we run?",
    prompt: "How do the images of a whirlpool and a train contribute to Thoreau’s argument?",
    correct:
      "They present ordinary demands as forces that sweep people along or interrupt them, making deliberate attention seem like something a person must actively defend.",
    distractors: [
      "They suggest that technological and natural forces interrupt daily life in opposite ways, so the author recommends listening to machinery whenever the natural world becomes overwhelming.",
      "They describe the physical hazards of travel in order to justify staying indoors, where familiar household routines can supply the calmness missing from the outside world.",
      "They establish that everyday meals are dangerous because people tend to lose their sense of time whenever they venture too far from short and familiar routes.",
    ],
    explanation:
      "The rapid and the noises of trains and bells represent ordinary distractions. Thoreau urges readers to decide how to respond instead of moving automatically.",
  },
];

export const PUBLIC_DOMAIN_READING: ExamQuestion[] = excerpts.map(
  ({ id, source, skill, passage, prompt, correct, distractors, explanation }, index) => {
    const answer = (1 + index * 3) % 4;
    const choices = [...distractors];
    choices.splice(answer, 0, correct);
    return {
      id: `public-rw-${id}`,
      source,
      skill,
      passage,
      prompt,
      choices,
      answer: String(answer),
      explanation,
      section: "rw",
      difficulty: "advanced",
      input: "choice",
    };
  },
);
