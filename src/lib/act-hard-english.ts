import type { HardSet } from "./act-hard-kit";

const NC = "NO CHANGE";

/** Original Preplira essays about invented people and places. */
export const ACT_HARD_ENGLISH: readonly HardSet[] = [
  {
    id: "eh-seeds",
    passage: {
      title: "The Seed Keeper of Tolland Ridge",
      paragraphs: [
        "Among the jars that line the cellar of the Tolland Ridge Grange [[1|is]] a bean that no seed company has sold since 1911. Its keeper, Ruth Ansley, can recite its history: who carried it over the ridge, who nearly lost it, and [[2|the next person to plant it]]. She began collecting in 1974, the year a frost killed every tomato in the valley [[3|except for her neighbor’s, whose]] had been grown from his grandmother’s seed.",
        "A seed, Ansley likes to say, [[4|is a letter that must be copied out, every few years or the ink fades]]. Even in a cool, dark cellar, a bean loses its power to sprout after about five years. Each spring, therefore, she plants a fifth of the collection and saves new seed from the harvest. Squash demands more care. [[5|Squash vines spread across the ground as their fruit develops.]] For that reason, Ansley grows only one variety of squash each year.",
        "Visitors sometimes ask why she does not simply freeze the seed, [[6|as a government vault does]]. Her answer is that a frozen seed stops changing, while the valley does not. Each planting favors the beans best suited to that summer, and over forty summers [[7|the collection, changing a little each time has adapted]] to the valley’s later frosts. [[8|In other words]], a vault preserves the bean that once grew here; the Grange preserves one that still can.",
        "Last fall the Grange mailed 1,200 packets to gardeners who had asked for them. [[9|Each of the packets, which are free, carry]] a card asking the gardener to send a handful of seed back.",
      ],
    },
    rows: [
      {
        skill: "Subject-verb agreement",
        ref: 1,
        choices: [NC, "are", "were", "have been"],
        why: "The subject comes after the verb: “a bean … is.” “Jars” belongs to the phrase “Among the jars” and cannot be the subject, so a plural verb is wrong.",
      },
      {
        skill: "Parallel structure",
        ref: 2,
        choices: [
          NC,
          "who planted it next",
          "the person who planted it next",
          "it was planted next by whom",
        ],
        key: 1,
        why: "The series is “who carried …, who nearly lost …, and who planted ….” Each item is a clause with “who” as its subject. Two of the other choices are nouns with descriptions attached, and one turns the clause around.",
      },
      {
        skill: "Pronouns",
        ref: 3,
        choices: [
          NC,
          "except her neighbor’s, which",
          "except her neighbor, which",
          "except her neighbors’, whose",
        ],
        key: 1,
        why: "The exception is the neighbor’s tomatoes, so the possessive is needed, and “which” stands for those tomatoes as the subject of “had been grown.” “Whose” would need a noun after it. One neighbor is meant, because the sentence says “his grandmother’s.”",
      },
      {
        skill: "Punctuation",
        ref: 4,
        choices: [
          NC,
          "is a letter that must be copied out every few years, or the ink fades",
          "is a letter, that must be copied out every few years or the ink fades",
          "is a letter that must be copied out every few years; or the ink fades",
        ],
        key: 1,
        why: "“Every few years” tells when the letter is copied, so no comma should cut it off. A comma belongs before “or,” which joins two complete clauses. A semicolon is not used before “or” here, and “that must be copied” is essential and takes no comma.",
      },
      {
        skill: "Support for a conclusion",
        ref: 5,
        prompt:
          "Which choice gives the best support for the conclusion stated in the next sentence?",
        choices: [
          NC,
          "Bees carry pollen between varieties, and plants grown from the crossed seed may differ from both.",
          "Bees visit its blossoms early in the morning, before the heat of the day can wilt them.",
          "Few of the squash varieties once grown in the valley can be bought from a seed company today.",
        ],
        key: 1,
        why: "Ansley grows one variety at a time. Crossing explains that exactly, because she plants in order to save seed. The way that the vines spread is a fact about any squash and gives no reason to keep to one variety. The bees’ early visits explain nothing unless crossing is mentioned.",
      },
      {
        skill: "Idioms and comparatives",
        ref: 6,
        choices: [
          NC,
          "as a government vault do",
          "as a government vault is",
          "the way a government vault freezes them",
        ],
        why: "“As” introduces a clause, and “does” stands for “freezes the seed.” The singular “vault” cannot take “do,” “is” does not match “freeze,” and “them” does not agree with “the seed.”",
      },
      {
        skill: "Punctuation",
        ref: 7,
        choices: [
          NC,
          "the collection, changing a little each time, has adapted",
          "the collection changing a little each time, has adapted",
          "the collection; changing a little each time, has adapted",
        ],
        key: 1,
        why: "“Changing a little each time” interrupts the subject “the collection” and its verb “has adapted,” so it needs a comma on each side. Two of the choices leave out one of the pair, and a semicolon cannot separate a subject from its verb.",
      },
      {
        skill: "Transitions",
        ref: 8,
        choices: [NC, "Even so", "For example", "In addition"],
        why: "The sentence restates the point just made: a vault stops change, and the Grange allows it. It is not a contrast, an instance or a further point.",
      },
      {
        skill: "Subject-verb agreement",
        ref: 9,
        choices: [
          NC,
          "Each of the packets, which are free, carries",
          "Each of the packets, which is free, carry",
          "The packets, each of which are free, carries",
        ],
        key: 1,
        why: "There are two verbs to match. “Each” takes “carries,” and “which” stands for “packets” and takes “are.” Every other choice gets at least one of the two wrong.",
      },
      {
        skill: "Writer’s purpose",
        prompt:
          "Suppose the writer’s goal had been to write an essay arguing that planting seeds locally can accomplish something that storing them cannot. Would this essay accomplish that goal?",
        choices: [
          "Yes, because it explains that repeated planting has let the collection change along with the valley.",
          "Yes, because it shows that Ansley’s seeds stay alive longer than seeds in a frozen vault.",
          "No, because it admits that a bean kept in the cellar loses its power to sprout.",
          "No, because it tells the history of one bean and does not discuss other ways of saving seed.",
        ],
        why: "The third paragraph makes this argument: a frozen seed stops changing, while planting suits the beans to later frosts. The essay never claims that Ansley’s seeds live longer, and it does discuss vaults.",
      },
    ],
  },
  {
    id: "eh-dial-tone",
    passage: {
      title: "Dial Tone",
      paragraphs: [
        "My aunt Philippa repairs pay telephones, [[11|an occupation that, as she is the first to admit, has]] a limited future. When she was hired in 1988, the county had 640 of them. Today there are nineteen, [[12|most of which stands]] in places where a cell phone cannot find a signal.",
        "Last August I rode with her to the top of Carver Pass, where a booth had been struck by lightning. [[13|Climbing down from the truck, the booth looked to me as if it had been boiled.]] My aunt lifted the receiver, listened, and frowned. [[14|The line was not dead, it was worse, it was faint.]] A dead line, she explained, has one broken place. A faint line may have a hundred, [[15|none of them]] quite broken.",
        "We followed the wire downhill for three hours. At last, beside a fence post that an elk had been using to scratch its neck, she found a patch of insulation rubbed as thin as paper. She wrapped it, climbed back up, and dialed her own kitchen. [[16|She let it ring eleven times, although she lives alone.]] “Nobody has to answer,” she said when she saw my face. “It only has to ring.”",
        "The county has asked her twice what it costs to keep the Carver Pass booth. My aunt’s reply is to send a copy of the logbook that hangs inside it. In the past six years, forty-one hikers have used the booth to call for help, [[17|six of them on behalf of a companion who’s]] leg or ankle had given out. The logbook does not [[18|refute]] the expense. It only says what the expense is for.",
      ],
    },
    rows: [
      {
        skill: "Punctuation",
        ref: 11,
        choices: [
          NC,
          "an occupation, that as she is the first to admit, has",
          "an occupation that as she is the first to admit, has",
          "an occupation that, as she is the first to admit has",
        ],
        why: "“As she is the first to admit” interrupts the clause “that has a limited future,” so it needs a comma on each side. The other choices leave out one of the pair or put a comma before the essential word “that.”",
      },
      {
        skill: "Agreement",
        ref: 12,
        choices: [NC, "most of which stand", "most of them stand", "most of whom stand"],
        key: 1,
        why: "“Most of which” refers to nineteen telephones, so the verb is plural: “stand.” “Most of them stand” would join two complete sentences with only a comma, and “whom” is for people.",
      },
      {
        skill: "Modifiers",
        ref: 13,
        choices: [
          NC,
          "Climbing down from the truck, I thought that the booth looked as if it had been boiled.",
          "Climbing down from the truck, I looked to the booth as if it had been boiled.",
          "Climbing down from the truck, it looked to me as if the booth had been boiled.",
        ],
        key: 1,
        why: "The narrator is the one climbing down, so “I” must follow the opening phrase. But “I looked to the booth as if …” makes the narrator the one being seen. Only one choice puts the narrator on the truck and the boiled look on the booth.",
      },
      {
        skill: "Sentence boundaries",
        ref: 14,
        choices: [
          NC,
          "The line was not dead. It was worse: it was faint.",
          "The line was not dead, it was worse: it was faint.",
          "The line was not dead; it was worse, it was faint.",
        ],
        key: 1,
        why: "The sentence contains three complete clauses. A period and a colon separate all three correctly, and the colon introduces the explanation of “worse.” Each of the other choices still joins two of the clauses with only a comma.",
      },
      {
        skill: "Sentence boundaries",
        ref: 15,
        choices: [NC, "none of which", "none are", "none of them are"],
        why: "“None of them quite broken” is a phrase with no verb, and it can follow the comma. “None of which” begins a clause that needs a verb. “None are quite broken” and “none of them are quite broken” are complete sentences and would be joined by only a comma.",
      },
      {
        skill: "Keeping or deleting sentences",
        ref: 16,
        prompt:
          "The writer is considering deleting the underlined sentence. Should the sentence be kept or deleted?",
        choices: [
          "Kept, because without it the aunt’s next remark would seem to come from nowhere.",
          "Kept, because it proves that the repair will last through the winter.",
          "Deleted, because it raises a question that the paragraph does not answer.",
          "Deleted, because it repeats the information that she dialed her own kitchen.",
        ],
        why: "“Nobody has to answer” replies to the odd fact that she let the phone ring in an empty house. The sentence does raise a question, but the next one answers it. A ringing phone shows that the line works now, not that it will last.",
      },
      {
        skill: "Pronouns",
        ref: 17,
        choices: [
          NC,
          "six of them on behalf of a companion whose",
          "six of them on behalf of a companion, whom",
          "six of them, on behalf of a companion who’s",
        ],
        key: 1,
        why: "The leg belongs to the companion, so the possessive “whose” is needed; “who’s” means “who is,” and “whom” cannot show that the leg is the companion’s.",
      },
      {
        skill: "Word choice",
        ref: 18,
        choices: [NC, "itemize", "contradict", "refuse"],
        key: 1,
        why: "The next sentence says that the logbook “only says what the expense is for.” It lists calls for help and does not break the cost into parts, which is what “itemize” means. “Refute” and “contradict” apply to statements, and “refuse” would mean declining to pay.",
      },
      {
        skill: "Placement of a sentence",
        prompt:
          "The writer wants to add this sentence to the essay: “Her truck carries parts from the other 621.” The best place for it is:",
        choices: [
          "at the end of the first paragraph.",
          "after the first sentence of the second paragraph.",
          "after the first sentence of the third paragraph.",
          "at the end of the last paragraph.",
        ],
        why: "“The other 621” makes sense only next to the numbers 640 and nineteen, because 640 − 19 = 621. Those numbers appear in the first paragraph.",
      },
      {
        skill: "Conclusion",
        prompt:
          "The writer wants to end the essay with a sentence that returns to the idea behind the aunt’s remark at the end of the third paragraph. Which choice would do so best?",
        choices: [
          "Most nights the booth is silent, and it is ready.",
          "Eleven rings are more than most callers would wait.",
          "Someday every pass will have a signal, and the booth will be hauled away.",
          "The county has not yet written back, but my aunt is hopeful.",
        ],
        why: "“It only has to ring” means that a phone does its job by working when it is needed, whether or not anyone is using it. A silent booth that is ready expresses that idea. The sentence about eleven rings repeats a detail and not the idea.",
      },
    ],
  },
  {
    id: "eh-signs",
    passage: {
      title: "The Most Widely Read Hand in Calder",
      paragraphs: [
        "In the port of Calder, a sign painter named Osei Duah is rarely asked for a [[21|signature, however,]] his hand is the most widely read in the city. He has lettered, [[22|by his own count, more than four hundred storefronts, two ferries, the Ida and the Marrow, and a hearse]].",
        "Duah learned the trade from his uncle, who made him paint the letter S, and nothing else, for a month. An S, the uncle held, invites every mistake that a brush can make. It must change direction without changing weight, and its upper curve, [[23|which is smaller than the lower, must not]] look smaller. A stencil avoids such mistakes, but Duah’s objection to stencils is not that they are hard to use. [[24|It is that they are blind.]] A stencil does not know that an awning will shade the top third of the word BAKERY until noon, or that most of the bakery’s customers will come [[25|from the left, and reading the word]] at a slant.",
        "When the city began lending merchants money for new signs, it required that [[26|every application includes]] a digital drawing. Duah does not draw on a computer, and the merchants did not want anyone else to design their signs. [[27|For instance]], they began to photograph his painted samples and trace them on a screen. The official drawing, which was supposed to guide the painter, is now [[28|a copy of the painter’s work that is copied from it]].",
        "[[29|Few visitors to Calder learn Duah’s name. Nearly all of them can find the bakery.]]",
      ],
    },
    rows: [
      {
        skill: "Sentence boundaries",
        ref: 21,
        choices: [NC, "signature, though", "signature though,", "signature; although"],
        key: 1,
        why: "“Though his hand is the most widely read in the city” is a dependent clause, and a comma can join it to the main clause. “However” cannot join two sentences with commas, a semicolon should not come before “although” here, and no comma belongs after “though.”",
      },
      {
        skill: "Punctuation",
        ref: 22,
        prompt:
          "Which choice most clearly separates the three kinds of things that Duah has lettered?",
        choices: [
          NC,
          "by his own count, more than four hundred storefronts; two ferries, the Ida and the Marrow; and a hearse",
          "by his own count, more than four hundred storefronts; two ferries, the Ida and the Marrow, and a hearse",
          "by his own count; more than four hundred storefronts, two ferries, the Ida and the Marrow, and a hearse",
        ],
        key: 1,
        why: "One item in the series, “two ferries, the Ida and the Marrow,” has a comma inside it, so semicolons show best where each item ends. With commas alone, the ferries’ names can be read as further items. “By his own count” is an interruption closed by a comma.",
      },
      {
        skill: "Punctuation",
        ref: 23,
        choices: [
          NC,
          "which is smaller than the lower must not",
          "that is smaller than the lower, must not",
          "which is smaller than the lower, and must not",
        ],
        why: "The clause “which is smaller than the lower” is extra information and needs a comma on both sides. The subject “curve” then needs its verb, “must not look,” with no “and.” “That” does not introduce extra information set off by commas.",
      },
      {
        skill: "Keeping or changing a sentence",
        ref: 24,
        prompt:
          "The writer is considering changing the underlined sentence to “It is that they are imprecise.” Should the writer make this change?",
        choices: [
          "No, because the next sentence is about what a stencil cannot take into account, not about inexact shapes.",
          "No, because the paragraph has already said that a stencil is hard to use.",
          "Yes, because a stencil cannot be blind, and an essay about a craft should be literal.",
          "Yes, because the uncle’s lesson shows that a stencil makes the letter S poorly.",
        ],
        why: "The examples of the awning and the slant show that a stencil cannot respond to its surroundings, which “blind” captures. The paragraph says that a stencil avoids mistakes of shape, so “imprecise” would contradict it.",
      },
      {
        skill: "Verb forms",
        ref: 25,
        choices: [
          NC,
          "from the left, reading the word",
          "from the left, they read the word",
          "from the left and reads the word",
        ],
        key: 1,
        why: "“Reading the word at a slant” describes how the customers come, so it follows the comma directly. “And” has no matching verb before it, “they read” makes a comma splice, and “reads” does not agree with “customers.”",
      },
      {
        skill: "Verb forms",
        ref: 26,
        choices: [
          NC,
          "every application include",
          "every application to include",
          "all applications includes",
        ],
        key: 1,
        why: "After “required that,” English uses the plain form of the verb: “that every application include.” “Required that … to include” mixes two patterns.",
      },
      {
        skill: "Transitions",
        ref: 27,
        choices: [NC, "As a result", "Likewise", "In contrast"],
        key: 1,
        why: "The merchants needed a digital drawing, and they wanted Duah, who does not make them. Tracing his samples meets both needs at once, so the sentence gives a result of the one before it. It is not an example, a similar case or a contrast.",
      },
      {
        skill: "Concision",
        ref: 28,
        choices: [
          NC,
          "a copy of the painter’s work",
          "what the painter copies",
          "a copied version of the painter’s work that repeats it",
        ],
        key: 1,
        why: "The merchants trace Duah’s samples, so the drawing is a copy of his work. “What the painter copies” is short, but it turns the direction around. The other two choices say twice that the drawing is a copy.",
      },
      {
        skill: "Combining sentences for emphasis",
        ref: 29,
        prompt:
          "The writer wants to join the two sentences into one that puts the emphasis on what visitors can do and not on what they fail to learn. Which choice does this best?",
        choices: [
          "Although few visitors to Calder learn Duah’s name, nearly all of them can find the bakery.",
          "Although nearly all visitors to Calder can find the bakery, few of them learn Duah’s name.",
          "Few visitors to Calder learn Duah’s name because nearly all of them can find the bakery.",
          "Few visitors to Calder, nearly all of whom can find the bakery, learn Duah’s name.",
        ],
        why: "The main clause carries the emphasis. Only one choice puts finding the bakery in the main clause and the missing name in the “although” clause. “Because” invents a cause.",
      },
      {
        skill: "Writer’s purpose",
        prompt:
          "Suppose the writer’s purpose had been to describe how computers have replaced a traditional craft. Would this essay accomplish that purpose?",
        choices: [
          "No, because the drawings made on a screen are taken from the painter’s work and do not take its place.",
          "No, because the essay does not mention any use of computers in the making of signs.",
          "Yes, because merchants who borrow from the city must now hand in a digital drawing.",
          "Yes, because a stencil avoids the mistakes that a painter’s brush can make.",
        ],
        why: "The essay does mention computers, but the merchants use them to copy Duah’s samples, and he is still the painter. A rule that asks for a drawing does not replace him, and a stencil is not a computer.",
      },
    ],
  },
  {
    id: "eh-tide-mill",
    passage: {
      title: "The Mill That Kept the Moon’s Hours",
      paragraphs: [
        "Most mills take their power from a river. [[31|Unlike them, the power of the mill at Perrin Cove comes]] from the moon. Twice a day the rising tide pushes through a gate in a stone dam. When the tide turns, the gate swings shut, and the trapped water, [[32|which having nowhere else to go, turns]] the wheel on its way back to the sea.",
        "The arrangement has one inconvenience. The tide arrives about fifty minutes later each day, so a miller who starts work at noon on Monday [[33|starts at noon again on Tuesday and at one on Wednesday]]. The diary of the Perrin family, who ran the mill from 1790 to 1921, and a letter that survives from the harbor pilot [[34|records]] breakfasts at midnight and weddings planned around the moon. [[35|One entry in the diary reads, in full, “Married. High water at 4:10.”]]",
        "The mill closed when electricity reached the cove, and for sixty years its wheel, gate, and stones sat in the mud. In 1983 a group of volunteers set out to restore it. [[36|Not one of them, as it turned out, were millers]], and the first flour they made was mostly sand. [[37|They rebuilt the gate twice before they understood that the old one had leaked on purpose.]] While the water behind it stood higher than the sea, a perfect fit held the gate so hard in its frame that no one could free it for repairs. A small leak let the pond drain between tides, and the gate could be worked loose.",
        "Today the mill grinds corn for two bakeries and earns very little. [[38|Consequently]], engineers from three countries have come to study it, because a machine that runs on tides can be scheduled a century in advance. Wind drops, and clouds gather, without notice. The tide, inconvenient as ever, [[39|keeps its appointments]].",
      ],
    },
    rows: [
      {
        skill: "Modifiers",
        ref: 31,
        choices: [
          NC,
          "Unlike them, the mill at Perrin Cove takes its power",
          "Unlike theirs, the mill at Perrin Cove takes its power",
          "Unlike them, power comes to the mill at Perrin Cove",
        ],
        key: 1,
        why: "“Them” means other mills, so the thing compared must be a mill. The original compares mills with power, and in “power comes to the mill” the thing compared is again power. “Theirs” means the other mills’ power, which cannot be compared with a mill.",
      },
      {
        skill: "Sentence boundaries",
        ref: 32,
        choices: [
          NC,
          "having nowhere else to go, turns",
          "having nowhere else to go, turning",
          "which has nowhere else to go, and turns",
        ],
        key: 1,
        why: "The subject “water” needs the main verb “turns,” with the describing phrase set off by commas. “Which” takes “turns” into its own clause and leaves “the trapped water” with no verb, “turning” is not a complete verb, and “and” cuts “turns” off from its subject.",
      },
      {
        skill: "Consistency of information",
        ref: 33,
        prompt: "Which choice agrees with the information given earlier in the sentence?",
        choices: [
          NC,
          "starts at about half past two on Thursday",
          "starts at about half past nine on Thursday",
          "is back to starting at noon one week later",
        ],
        key: 1,
        why: "From Monday to Thursday is three days, and 3 × 50 minutes is two and a half hours. The starting time moves later, from noon to about 2:30. After a week the shift is nearly six hours.",
      },
      {
        skill: "Subject-verb agreement",
        ref: 34,
        choices: [NC, "record", "recording", "has recorded"],
        key: 1,
        why: "The subject has two parts, “the diary … and a letter,” so the verb is plural: “record.” The nearest noun, “pilot,” is singular, but it belongs to a phrase that describes the letter.",
      },
      {
        skill: "Keeping or deleting sentences",
        ref: 35,
        prompt: "If the writer deleted the underlined sentence, the essay would mainly lose:",
        choices: [
          "a brief example of how completely the tide ruled the family’s life.",
          "evidence that the family’s diaries cannot be trusted.",
          "proof that the family recorded tides more accurately than other events.",
          "a link between the family’s history and the closing of the mill.",
        ],
        why: "The entry gives a wedding one word and then records high water, which shows that the tide mattered as much as the marriage. One entry cannot prove how accurate the records were, and it has nothing to do with the closing.",
      },
      {
        skill: "Agreement",
        ref: 36,
        choices: [
          NC,
          "Not one of them, as it turned out, was a miller",
          "Not one of them, as it turned out was a miller",
          "Not one of them, as it turned out, were a miller",
        ],
        key: 1,
        why: "The subject is “one,” so the verb is “was” and the noun is “a miller.” The interrupting phrase “as it turned out” needs a comma on each side.",
      },
      {
        skill: "Introductions",
        ref: 37,
        prompt: "Which choice best leads into the explanation given in the next two sentences?",
        choices: [
          NC,
          "They rebuilt the gate twice, using oak that a nearby shipyard had given them.",
          "They hung the new gate on bronze hinges that had been cast to match the old ones.",
          "They studied the Perrin diaries for a description of the first gate.",
        ],
        why: "The next sentences explain why a perfect fit fails and a leak helps, which is what the volunteers “understood.” The other choices add facts about the wood, the hinges or the diaries and do not raise the question that the explanation answers.",
      },
      {
        skill: "Transitions",
        ref: 38,
        choices: [NC, "Even so", "On the contrary", "In other words"],
        key: 1,
        why: "The mill does earn very little, and engineers come anyway, so the first fact is granted and something unexpected follows: “even so.” “On the contrary” would deny that it earns little. Low earnings do not cause the visits.",
      },
      {
        skill: "Conclusion",
        ref: 39,
        prompt:
          "Which choice ends the essay by bringing together the inconvenience described in the second paragraph and the advantage described in this one?",
        choices: [
          NC,
          "costs nothing to use",
          "still turns the old wheel",
          "is stronger than either of them",
        ],
        why: "The tide comes at awkward hours, but its hours are known in advance. “Keeps its appointments” expresses both. Cost and strength are not discussed.",
      },
      {
        skill: "Placement of a sentence",
        prompt:
          "The writer wants to add this sentence to the essay: “What had looked like poor carpentry was the best idea in the building.” The best place for it is:",
        choices: [
          "at the end of the third paragraph.",
          "at the end of the first paragraph.",
          "after the first sentence of the second paragraph.",
          "after the first sentence of the last paragraph.",
        ],
        why: "“Poor carpentry” refers to the leak in the old gate, and it is seen as a good idea only after the leak has been explained. That explanation ends the third paragraph.",
      },
    ],
  },
];
