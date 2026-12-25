import type { HardSet } from "./act-hard-kit";

/** Original Preplira passages. The people, studies and figures in them are invented. */
export const ACT_HARD_READING: readonly HardSet[] = [
  {
    id: "rl-inventory",
    passage: {
      title: "Literary Narrative: This passage is adapted from a short story by Preplira.",
      paragraphs: [
        `The county paid me by the day to count what was left in the Alder Street School, and because it paid me by the day, I suppose I was expected to count slowly. The building was to be sold in October. My instructions, which ran to eleven pages, told me how to distinguish a chair from a stool and what to do about objects "of sentimental character," which was to write them down like anything else.`,
        `Mr. Abreu had the keys. He had been the custodian for thirty-one years, and the county was keeping him on until the day of the sale, at which point, he told me pleasantly, he would be the last item on my list. He unlocked each room ahead of me, turned on the lights, and stood in the doorway with his hands folded while I counted. I took this for suspicion. I was twenty-three and had decided that most silence was about me.`,
        `On the third day I noticed that the rooms were too clean. No one had held a class there since June, and no one would again, but the floors shone and the chalk trays had been wiped. In Room 9 the chairs stood not in the stacks that the county's photographs showed but in rows, each squared to its desk. I asked whether he had been told to do that. "No," he said, and then, as if I had asked something else, "They'd be easier to count." They were. I thanked him, and only on the stairs did it occur to me that they would have been easier still in stacks of ten.`,
        `We fell into a way of working. I called out the numbers, and he, without being asked, supplied the rest. Twenty-six desks: one had come from the old school on the hill, before the flood, and you could tell it by the inkwell. One globe, cracked: that was the Renner boy, who was a dentist now. My form had columns for quantity, condition, and estimated value, and none for this, so I nodded and wrote "1 globe, poor, $2." After a day or so I noticed that he waited, each time, until my pen had stopped before he moved on to the next room.`,
        `It was the pencil marks that undid the arrangement. They were on the inside of the supply closet door on the second floor: short horizontal lines, each with a name and a year, climbing from about the height of my hip to well above my head. I took them for the usual thing, children measured against a door, and I was pleased with myself, because I knew what to write. "One door," I said. "Fair condition, marked."`,
        `"It isn't the children," said Mr. Abreu.`,
        `I looked again. The years went the wrong way. The lowest line was the most recent; the oldest was the one over my head. "That's how high the paper was stacked," he said. "First day of school, every year. The names are whoever helped me carry it up." He put his palm flat against the lowest line, as one might on the head of a small child. "We didn't need so much, toward the end."`,
        `I have since done a great many inventories, and I am told that I am good at them. I know what a county wants. But I stood before that door for some time with the form against my arm, and what I felt was not, as I would have liked to claim afterward, sorrow for the school, which I had never seen with a child in it. It was closer to embarrassment. For days a man had been reading me a second inventory, and I had been nodding at it as one nods at weather.`,
        `"What would you put?" I asked him finally.`,
        `He considered the question with more seriousness than I had brought to it. "One door," he said. "Fair." Then he reached past me and turned off the closet light, and I understood that he had meant it as a kindness. I wrote down the door. Under "condition" I wrote nothing at all. It is the only blank in forty pages, and no one at the county has ever asked me about it.`,
      ],
    },
    rows: [
      {
        skill: "Inference",
        prompt: `The narrator's thought on the stairs that the chairs "would have been easier still in stacks of ten" (third paragraph) most strongly suggests that the narrator has begun to realize that Mr. Abreu:`,
        choices: [
          "gave a practical reason for something he had done out of care for the room.",
          "knew less about counting furniture than his long experience had implied.",
          "had rearranged the chairs so that the narrator would overlook the ones that were missing from the list.",
          "resented the county's photographs for making the school look neglected.",
        ],
        why: "Rows are not the easiest way to count, so ease of counting alone seems unlikely to explain the care he took. The shining floors and wiped chalk trays point to a man still caring for classrooms. Nothing suggests that chairs are missing or that he cannot count.",
      },
      {
        skill: "Inference",
        prompt: `Considered in light of the whole passage, the fact that Mr. Abreu "waited, each time, until my pen had stopped" most reasonably suggests that he was:`,
        choices: [
          "watching to see whether his stories would be written down.",
          "giving the narrator time to check that the totals were right.",
          "unwilling to unlock the remaining rooms any sooner than he had to.",
          "making sure that the estimated values were not set too low.",
        ],
        why: `The narrator later sees that he "had been reading me a second inventory." Someone dictating a second inventory waits to see it recorded. He shows no interest in totals or in dollar values.`,
      },
      {
        skill: "Function of a sentence",
        prompt: `The statement "The years went the wrong way" matters to the passage mainly because it:`,
        choices: [
          "shows that marks the narrator took for a record of growth are a record of decline.",
          "shows that Mr. Abreu had written the dates from memory and confused their order.",
          "proves that the narrator had been careless in counting the other rooms.",
          "explains why the names on the door belonged to helpers and not to teachers.",
        ],
        why: "Children's height marks would rise with the years. These fall, because the stack of paper shrank as the school needed less. The dates are not mistaken; the narrator's reading of them is.",
      },
      {
        skill: "Words in context",
        prompt: `When the narrator says that the pencil marks "undid the arrangement," the arrangement is:`,
        choices: [
          "the habit of telling stories that the narrator acknowledged but did not record.",
          "the agreement under which the county kept Mr. Abreu employed until the day of the sale.",
          "the order in which the two of them had planned to visit the rooms.",
          "the system of columns that the county's instructions required.",
        ],
        why: `The sentence follows the paragraph that begins "We fell into a way of working," which describes him talking while the narrator nods, fills in the required columns, and leaves out the stories. The marks end that comfortable pattern. The employment and the form do not change.`,
      },
      {
        skill: "Inference",
        prompt:
          "Which earlier moment best shows the behavior that the narrator is embarrassed about in front of the door?",
        choices: [
          'The narrator nods at the story of the Renner boy and writes "1 globe, poor, $2."',
          "The narrator takes Mr. Abreu's silence in the doorway for suspicion.",
          "The narrator thanks Mr. Abreu for the rows and only later sees that stacks would be easier to count.",
          "The narrator supposes that the county expects the counting to be done slowly.",
        ],
        why: 'The narrator is embarrassed at having nodded while a man was "reading me a second inventory." The globe is the moment when that happens. Misjudging his silence and missing the point of the rows are also mistakes about him, but in neither case is something he offered being brushed aside.',
      },
      {
        skill: "Inference",
        prompt: `Mr. Abreu's answer that the entry should read "One door" and "Fair" is best understood as "a kindness" because it:`,
        choices: [
          "releases the narrator from having to put on the form what the form cannot hold.",
          "confirms that the narrator's first description of the marks had been right.",
          "hides from the narrator how little paper the school had needed in the end.",
          "raises the value of the door so that the county will be sure to preserve it.",
        ],
        why: "He repeats the narrator's own plain entry after the narrator has learned what the door means. He is letting the narrator off, not agreeing that the marks were children's heights. He has already spoken openly about the paper.",
      },
      {
        skill: "Interpretation",
        prompt:
          'Set beside the earlier entry for the globe, the blank left under "condition" shows that the narrator has moved from:',
        choices: [
          "letting the form look complete to letting it show that something is missing.",
          "leaving out Mr. Abreu's stories to writing each of them down in the proper column.",
          "rating the school's property generously to rating it strictly.",
          "following the county's instructions to asking the county to change them.",
        ],
        why: "For the globe the narrator filled in every column and dropped the story, so nothing seemed to be left out. At the door the story still is not written, but the empty space admits that the form has failed. No one at the county is asked for anything.",
      },
      {
        skill: "Point of view",
        prompt:
          "Which statement about the older narrator, who tells the story, is best supported by the passage?",
        choices: [
          "The narrator declines to give a more flattering account of the feelings at the door.",
          "The narrator regrets having gone on to make a career of inventories.",
          "The narrator now believes that the county was wrong to sell the school.",
          "The narrator has persuaded the county to add a column for memories to its inventory forms.",
        ],
        why: `The words "not, as I would have liked to claim afterward, sorrow" show the narrator turning down the version that would sound better. No regret about the career, opinion of the sale, or change to the form is stated.`,
      },
    ],
  },
  {
    id: "rs-waiting",
    passage: {
      title:
        "Social Science: Two original essays on waiting in line, written for Preplira practice.",
      intro: "Passage A is by an economist. Passage B is by a sociologist.",
      paragraphs: [
        "PASSAGE A",
        `When a free clinic has forty appointments and a hundred people who want them, something must decide who is seen. In most such places the something is a line. Lines strike us as fair because everyone in them seems to pay in the same coin. An hour is an hour, we say, whether it belongs to a banker or a busboy.`,
        `But an hour is not an hour. The salaried worker who slips out for a morning loses nothing from a paycheck; the worker paid by the hour loses the hour, and perhaps the shift. The line charges most to those who have least. It is, moreover, a price that nobody collects. When a theater charges forty dollars for a seat, the forty dollars goes to someone, who may spend it on more seats. When it charges four hours on a sidewalk, the four hours go to no one. They are simply gone.`,
        `There is a further cost, harder to count. A person who must wait cannot say in advance how long, and so cannot promise to be anywhere else. The meeting with a teacher, the second job, the bus that leaves at noon are all put at risk by an hour that may turn out to be three. Uncertainty is a charge laid on top of the charge, and it too falls hardest on those whose days are least their own to arrange.`,
        `I do not conclude that clinics should sell their appointments. A price would turn away precisely the patients whom a free clinic exists to serve. I conclude only that the line should stop being congratulated. Where a service must be rationed, a lottery wastes nobody's morning, and a system that ranks patients by need at least asks the right question. Those who defend the line owe us an account of what the waiting buys.`,
        "PASSAGE B",
        `Some years ago I spent a winter among people who were waiting: outside a passport office, at a bakery that sold out by nine, and in the corridor of a housing bureau. I had gone to measure how long they waited. I ended by writing down what they did.`,
        `They kept one another's places. They agreed, without a vote, that a man might leave to move his car but not to eat his lunch. At the bureau a grandmother kept a list, which had no official standing whatever and which the clerks came to rely on. When a woman was let in ahead of the others because her child was feverish, nobody had ruled on it; the line had. People who told me that they had no influence over the bureau exercised, in its corridor, a good deal of influence over one another's mornings.`,
        `I do not mean to paint the corridor in soft colors. There were quarrels. A man who had held a place for three absent cousins was told, in terms I will not repeat, to choose one. But even the quarrels were about something. Nobody shouted that there should be no rules. They shouted that a rule had been broken, and a stranger arriving in the middle of the argument could have learned from it exactly what the rules were.`,
        `I am aware of the reply. None of this shortens the wait, and people with money are seldom in the corridor at all. Both points are true, and I would not want the grandmother's list offered as an excuse for hiring too few clerks. But proposals to replace lines with a drawing of numbers often describe the line as if it were empty time, a pause between wanting and getting. A lottery would have spared these people the corridor. It would also have had no way of noticing the child.`,
      ],
    },
    rows: [
      {
        skill: "Main idea (Passage A)",
        prompt: `In saying that "the line should stop being congratulated," the author of Passage A mainly claims that lines:`,
        choices: [
          "do not deserve their reputation for fairness, even where charging a price would be worse.",
          "should be replaced by prices wherever a service is too scarce to reach everyone who would like to have it.",
          "are less fair than every other method of deciding who receives a service.",
          "work well at clinics but fail at theaters, where seats can be sold.",
        ],
        why: "The author has just rejected selling appointments, so the point is limited: lines are praised for a fairness they lack. The passage never says that a line is worse than every alternative, since a price at a clinic would be worse.",
      },
      {
        skill: "Function",
        prompt:
          "In Passage A, the example of the lost shift and the example of the theater show two different faults of a line. Which choice describes both correctly?",
        choices: [
          "The shift shows that waiting costs some people more; the theater shows that the cost helps no one.",
          "The shift shows that the cost of waiting helps no one; the theater shows that it costs some people more.",
          "The shift shows that waits are hard to predict; the theater shows that a price would be fairer at a clinic.",
          "The shift shows that hourly workers avoid lines; the theater shows that people prefer to pay.",
        ],
        why: "The worker paid by the hour loses what a salaried worker keeps, so the first example is about an unequal charge. The forty dollars reaches someone and the four hours reach no one, so the second is about waste. The author later rejects a price for clinics, and uncertainty is a third point, made after both.",
      },
      {
        skill: "Evaluating an argument (Passage A)",
        prompt: `Which finding, if true, would most weaken the claim in Passage A that "the line charges most to those who have least"?`,
        choices: [
          "Clinic patients who are paid by the hour nearly always come on days when they have no shift.",
          "Salaried workers earn more for each hour of work than workers paid by the hour do.",
          "Many clinics now hand out numbers so that patients can sit while they wait.",
          "Lines at theaters are longest when the tickets are cheapest.",
        ],
        why: "The claim rests on hourly workers losing pay while they wait. If they come on days off, they lose none. A salaried worker's higher pay does not matter, because the author's point is that such a worker loses nothing from a paycheck.",
      },
      {
        skill: "Synthesis (Passage B)",
        prompt:
          "In Passage B, the woman with the feverish child and the man with three absent cousins are examples of people in line:",
        choices: [
          "using a shared sense of what is fair, once to allow an exception and once to refuse one.",
          "giving up their rules as soon as someone among them had an urgent need.",
          "turning to the grandmother's list to settle what the clerks would not decide.",
          "treating strangers in the corridor more kindly than they treated members of their own families.",
        ],
        why: "In the first case the group lets someone go ahead; in the second it stops someone from holding too many places. Both decisions come from the people waiting. The rules are not given up, since the quarrel shows them being enforced, and the list plays no part in either case.",
      },
      {
        skill: "Function of a paragraph (Passage B)",
        prompt: "In the last paragraph of Passage B, the author:",
        choices: [
          "grants the main objections and then defends a narrower point that they do not touch.",
          "answers the main objections with evidence that an orderly line shortens the wait for everyone in it.",
          "gives up the earlier claims once the objections have been stated.",
          "turns from the people waiting to the clerks who caused the delay.",
        ],
        why: `The author says "Both points are true" and then, after "But," keeps one claim: a line is not empty time. No evidence of shorter waits is given, and the claim is not withdrawn.`,
      },
      {
        skill: "Comparison",
        prompt: `How would the author of Passage B most likely respond to the demand in Passage A for "an account of what the waiting buys"?`,
        choices: [
          "It gives people a setting in which they make and apply rules of their own.",
          "It gives officials a reliable measure of how many clerks they need.",
          "It buys equality, since each person gives up the same amount of time.",
          "It buys nothing, although it does little harm to those who wait.",
        ],
        why: "Passage B describes places kept, a rule about leaving, a list, and an exception for a sick child. Equal payment in time is the view that Passage A describes and attacks; Passage B never makes that argument, and it admits the harm.",
      },
      {
        skill: "Comparison",
        prompt: "On which point do the two authors agree?",
        choices: [
          "Whatever a line may offer, waiting has a cost that falls unevenly on people.",
          "A lottery would be an improvement on the lines they describe.",
          "Need is judged better by officials than by the people who are waiting.",
          "A line is a pause in which nothing of importance takes place.",
        ],
        why: `Passage A says that the line charges most to those with least. Passage B accepts as true that people with money "are seldom in the corridor at all." Only Passage A favors a lottery, and Passage B denies that a line is an empty pause.`,
      },
      {
        skill: "Synthesis",
        prompt:
          "Taken together with Passage A, the example of the feverish child in Passage B is best seen as evidence that:",
        choices: [
          "a line can sometimes do informally what Passage A hopes a different system would do.",
          "a line breaks down as soon as one waiting person's need becomes greater than another person's need.",
          "ranking patients by need would take longer than Passage A supposes.",
          "a lottery would serve the sick better than a line would.",
        ],
        why: `Passage A praises a system that "ranks patients by need." In Passage B the people in line let a woman with a sick child move ahead on their own. The line adjusts and does not break down, and Passage B says that a lottery would have missed the child.`,
      },
    ],
  },
  {
    id: "rh-splice",
    passage: {
      title: `Humanities: This passage is adapted from the personal essay "Sixty-Three Splices" (an original essay written for Preplira practice).`,
      paragraphs: [
        `There is a recording of a piano sonata that I loved for eleven years before I learned that no one had ever played it. The pianist had, of course; that is, she had played every note of it, over three days in a church, and an engineer with a razor blade had then joined the best of Tuesday to the best of Thursday. There were, the notes to a reissue cheerfully informed me, sixty-three splices. I had thought I was listening to an evening. I had been listening to most of a week.`,
        `I reacted badly. I went hunting for the joins, with headphones, like a man checking his own house for burglars, and I am sorry to say that I found some, or believed I did: a breath that came too soon, a chord whose echo seemed to belong to a colder room. For several months the sonata was ruined. It did not strike me until later that it had been ruined by the only dishonest listening I had ever given it.`,
        `The case against the splice is easily made, and I made it at dinners. Performance is risk. A tightrope walker who is filmed crossing in sections, with a floor just out of the frame, has not crossed. To hear a difficult leap land is to hear that it might not have; take away the might-not, and you have taken away the landing. I still think that this is true of tightropes.`,
        `What changed my mind, or at least unsettled it, was a novelist. I was complaining to her about the sixty-three splices, and she asked how many I supposed there were in the book of hers I had just praised. The sentence I had quoted to her, she said, was begun in March and finished the following January, and its best adjective had arrived by telephone. No one reads a page and feels cheated because it was not composed at the speed at which it is read. Why should the pianist alone be held to an evening?`,
        `Nor was the unspliced record as innocent as I had made it out to be. A friend who engineers concert recordings told me that the "live" albums on my shelf had commonly been assembled from two or three nights, the coughs of one replaced by the quiet of another, and that listeners wrote to praise their spontaneity. He was not confessing. He thought of a cough as damage, like a scratch on a negative, and was a little surprised that I might want it back. I found that I did not want it back. I wanted only to have been told, and I could not say what I would have done with the information except what I had done already, which was to spoil a sonata with it.`,
        `The novelist's is a good argument, and I have tried to find the hole in it, because I suspect that there is one. A novel never pretends to be happening. A recording does; its whole charm is that someone seems to be in the room. But "seems" is the word I cannot get around. The pianist was never in my room. I had supplied the evening myself, the hush, the lamp, the single sitting, and had then charged her with forging it.`,
        `I have gone back to the sonata. I would like to report that I no longer hear the joins, but I do hear one, eleven minutes in, where Tuesday becomes Thursday in the middle of a held note. I have grown fond of it. It is the one place on the record where I can be certain that somebody decided something.`,
      ],
    },
    rows: [
      {
        skill: "Inference",
        prompt: `The author calls the hunt for joins "the only dishonest listening I had ever given it" because the author:`,
        choices: [
          "listened to prove a suspicion and not to hear the music.",
          "pretended to friends that the splices could not be heard.",
          "still enjoyed the sonata but would not admit it.",
          "used headphones, which changed the sound of the church.",
        ],
        why: "The author compares the hunt to checking a house for burglars and half admits to imagining what was found. The dishonesty lies in the purpose of the listening. Nothing says that the author hid the splices from anyone or secretly enjoyed the record.",
      },
      {
        skill: "Tone and attitude",
        prompt: `The sentence "I still think that this is true of tightropes" implies that the author has come to believe that the argument:`,
        choices: [
          "is sound for the case it uses but may not carry over to recordings.",
          "was wrong from the start, because risk adds nothing to a performance.",
          "applies to recordings even more strongly than to tightropes.",
          "was made at dinners only in order to amuse the other guests.",
        ],
        why: `Limiting the claim to "tightropes" quietly takes recordings out of it. The author keeps the idea about risk, so it was not wrong from the start.`,
      },
      {
        skill: "Evaluating an argument",
        prompt: "The novelist's argument depends on the assumption that a recording:",
        choices: [
          "may be judged, as a book is, by the finished work and not by how it was made.",
          "takes at least as long to complete as a novel of the same quality.",
          "is improved by splices, just as a sentence is improved when a better adjective is found for it.",
          "is understood by most listeners to have been assembled from several sessions.",
        ],
        why: "She moves from books, whose slow making bothers nobody, to records. That step works only if a record is the same kind of thing: a finished work. She does not need splices to improve every record, only to be no reason for complaint, and she says nothing about what listeners know.",
      },
      {
        skill: "Function of a paragraph",
        prompt:
          "The fifth paragraph, about the engineer of concert recordings, advances the essay mainly by:",
        choices: [
          "making the author doubt both the purity of live records and the use of being told.",
          "proving that engineers deceive listeners more often than pianists do.",
          "showing that the author prefers concert recordings with coughs to studio recordings without them.",
          "supplying the solution that the novelist's question had made necessary.",
        ],
        why: `The "innocent" live albums turn out to be assembled too, and the author admits being unable to say what use the information would have been. The engineer "was not confessing," and the author decides against having the coughs back.`,
      },
      {
        skill: "Interpretation",
        prompt:
          'By writing that the author "had then charged her with forging it," the author mainly admits that:',
        choices: [
          "the broken promise was one that the listener had made up and the pianist had never given.",
          "the pianist's edits had been meant to pass for a single performance after all.",
          "a recording can please a listener only as long as its making stays hidden.",
          "the count of splices should have been printed with the first edition and not the reissue.",
        ],
        why: 'What was "forged" is the evening, and the sentence before says that the listener had "supplied the evening myself." The charge therefore falls apart: she is accused of faking something that she never offered. The pianist\'s intentions are not described.',
      },
      {
        skill: "Function of a paragraph",
        prompt:
          "In the sixth paragraph, the author's treatment of the novelist's argument can best be described as:",
        choices: [
          "raising an objection to it and then finding that the objection falls back on the author.",
          "accepting it completely because no objection can be imagined.",
          "rejecting it on the ground that a novel never pretends to be happening.",
          "replacing it with the engineer's view that a cough is a kind of damage, like a scratch on a negative.",
        ],
        why: `The difference between a novel and a recording is offered as "the hole," but the word "seems" undoes it: the illusion was the listener's own. The author does raise an objection, and does not end by rejecting the argument.`,
      },
      {
        skill: "Interpretation",
        prompt:
          "The author's fondness for the join at eleven minutes is significant because the join:",
        choices: [
          "was once the kind of thing that proved a fraud and now proves a human choice.",
          "is the only splice that the engineer had failed to disguise from other listeners.",
          "shows that the pianist played better on Thursday than she had on Tuesday.",
          "allows the author to believe again that the sonata was played in one evening.",
        ],
        why: `Joins were first hunted like burglars. Now one is valued because "somebody decided something" there. The join connects Tuesday with Thursday in a recording made over three days, so it cannot restore the single evening.`,
      },
      {
        skill: "What the author would agree with",
        prompt: "With which statement would the author most likely agree?",
        choices: [
          "Learning how a work was made can change the way we hear it without making it a worse work.",
          "Every recording should state on its cover how many splices it contains and on which days it was made.",
          "There is no real difference between hearing a concert and hearing a record.",
          "A listener who cannot detect the editing in a record has not listened well.",
        ],
        why: "The knowledge ruined the sonata for months, yet the author returns to it and blames the listening, not the record. The author wanted to be told but could not say what good it would have done, which falls short of asking for a rule.",
      },
    ],
  },
  {
    id: "rn-slow-wood",
    passage: {
      title:
        "Natural Science: This passage is adapted from an original article about tree growth, written for Preplira practice.",
      paragraphs: [
        `In most accounts of a forest, speed is success. A seedling that outgrows its neighbors reaches the light first, and shade does the rest. It is therefore something of a puzzle that the oldest trees in many forests turn out, when their rings are read, to have been slow starters. For their first half century they added wood at a crawl.`,
        `One explanation is simple bookkeeping. Suppose that growth has nothing to do with survival. The old trees in a given place would still be slow ones if slow years were common when they were young; a cold century leaves narrow rings in everything that lived through it. To learn whether slowness itself protects a tree, one has to compare trees that were young at the same time and in the same place, and that means finding out about the ones that died.`,
        `Ecologist Marit Solheim's team found them in a mountain valley where fallen spruces slide into a cold lake and are preserved there for centuries. The team took cores from 240 trees, some standing and some drowned, that had all sprouted between 1700 and 1750. They sorted the trees by the average width of their rings during the first fifty years of life. The results appear in Table 1.`,
        `The pattern was hard to miss: the faster the trees had grown in youth, the sooner they had died. Nor was slowness a sign of failure. The cores showed that most of the slow starters had speeded up later, once taller neighbors fell and let in the light, and that many ended their lives as wide as trees that had sprinted at the start. They had not been stunted. They had taken longer to arrive at the same size, and they had stayed there longer once they did.`,
        `The team's favored explanation is that slow trees build denser wood, and that dense wood slows the fungi that hollow out a trunk. But Solheim is careful. A tree that grows slowly because its soil is thin and dry may also stand where fungi are scarce, so that the place, and not the wood, protects it. To separate the two, the team examined 36 pairs of trees, one slow and one fast, that had grown within ten meters of each other. In 27 of the pairs the slow tree had outlived the fast one. The gap in median lifespan was 61 years, about half of the 123 years that separated the slow and fast groups in the valley as a whole.`,
        `"About half" is the interesting part, and it is a caution for forecasters. Warmer summers are expected to speed the growth of northern forests, and faster growth is usually entered in carbon budgets as a gain, since a tree that adds wood takes up carbon. But most of that carbon leaves again when the tree rots. A forest whose trees grow twice as fast and die at half the age may hold, at any given moment, no more carbon than it did before.`,
        `Solheim does not claim that this is what will happen. Her fast trees were hurried by good soil, and trees hurried by warmth may not be built the same way. What the lake shows is narrower and, in her view, more useful: that the rate at which a tree grows and the length of time it lives are not two facts about it but, to some degree, one.`,
      ],
      table: {
        caption: "Table 1. Spruces that sprouted between 1700 and 1750, by early growth",
        headers: [
          "Early growth",
          "Trees",
          "Median lifespan (years)",
          "Wood density (g/cm³)",
          "Trees with heart rot",
        ],
        rows: [
          ["Slow", "80", "291", "0.47", "15%"],
          ["Medium", "80", "232", "0.42", "30%"],
          ["Fast", "80", "168", "0.36", "55%"],
        ],
      },
    },
    rows: [
      {
        skill: "Function of a paragraph",
        prompt: "The main purpose of the second paragraph is to:",
        choices: [
          "explain why finding slow growth in old trees does not by itself show that slow growth prolongs life.",
          "show that cold weather is the true reason that some trees live longer than others.",
          "argue that tree rings are too unreliable to be used in studies of how long the trees in a forest survive.",
          "describe the method by which Solheim's team dated the trees in the lake.",
        ],
        why: `The paragraph supposes that growth does not matter and shows that old trees could still be slow. It exposes a gap in the evidence. The cold century is an example of how the pattern could mislead, not a claim about why trees live long.`,
      },
      {
        skill: "Evaluating an argument",
        prompt:
          "Suppose that nearly all the standing trees had grown slowly in youth. Which discovery about the drowned trees would most strongly suggest that slow growth had NOT helped the standing trees survive?",
        choices: [
          "The drowned trees had grown just as slowly in youth as the standing trees.",
          "The drowned trees had more heart rot than the standing trees.",
          "The drowned trees had died at many different ages.",
          "The drowned trees had stood on thin soil in some places and on rich soil in others.",
        ],
        why: "If the trees that died early were just as slow, then slowness does not separate the survivors from the rest, which is the possibility raised in the second paragraph. More rot in the trees that died would fit the team's explanation. Different ages and soils leave the question open.",
      },
      {
        skill: "Text and table",
        prompt:
          "The comparison of the 36 pairs with the valley as a whole best supports which conclusion?",
        choices: [
          "Part of the valley-wide gap in lifespan reflects differences in where the slow and fast trees grew.",
          "Slow trees in the pairs lived about 61 years, which is far less than slow trees lived elsewhere in the valley.",
          "Growth rate has no effect on lifespan once two trees stand in the same place.",
          "Fast trees outlived slow trees wherever the soil was equally good.",
        ],
        why: "Among neighbors, whose surroundings were much alike, the gap was 61 years and not 123. The smaller gap suggests that place accounts for part of the difference, while growth still goes with lifespan where place is nearly the same. The 61 years is a difference between lifespans, not a lifespan.",
      },
      {
        skill: "Table and evidence",
        prompt: "Which statement goes beyond what Table 1 alone can show?",
        choices: [
          "Dense wood kept fungi from spreading in the slow trees.",
          "Heart rot was more than three times as common in the fast group as in the slow group.",
          "The groups with wider early rings had less dense wood.",
          "The group with the most heart rot had the shortest median lifespan.",
        ],
        why: "The table shows that density, rot and lifespan change together. It cannot show that one caused another, and the passage calls this the team's favored explanation. The other three statements can be read from the rows: 55% is more than three times 15%.",
      },
      {
        skill: "Table and evidence",
        prompt:
          "According to Table 1, how many more trees had heart rot in the fast group than in the slow group?",
        choices: ["32", "40", "44", "12"],
        why: "The table gives percentages of 80 trees. 55% of 80 is 44, and 15% of 80 is 12, so the difference is 32. The number 40 is the difference in percentage points.",
      },
      {
        skill: "Reasoning",
        prompt:
          "The fast-growing forest described in the sixth paragraph may hold no more carbon than before because its trees:",
        choices: [
          "reach about the same size but stand for only half as long before they rot.",
          "take in less carbon each year than slowly growing trees do.",
          "are made of dense wood that releases its carbon more quickly.",
          "grow only until warm summers have dried out the soil.",
        ],
        why: "Growing twice as fast for half as long gives a tree of about the same size. Each tree takes up carbon faster but gives it back sooner, so the amount standing at any moment need not rise. Fast trees take in more carbon each year, not less, and their wood is less dense.",
      },
      {
        skill: "Evaluating an argument",
        prompt:
          "Which new study would best address the doubt that Solheim raises in the last paragraph?",
        choices: [
          "One comparing the wood and lifespans of trees hurried by warmth with those of trees hurried by good soil",
          "One adding several hundred more pairs of slow and fast neighbors from the same valley",
          "One measuring how much carbon fast-growing trees take up during warm summers",
          "One dating the drowned trees in a second lake whose valley has the same soils, the same climate, and the same kind of tree",
        ],
        why: 'Her doubt is that trees "hurried by warmth may not be built the same way" as her trees, which were hurried by soil. Only a comparison of the two kinds of fast growth tests that. More pairs or a second lake would strengthen the result she already has, and carbon uptake says nothing about how the wood is built.',
      },
      {
        skill: "Words in context",
        prompt: `Which finding best explains why the author writes "to some degree" in the last sentence?`,
        choices: [
          "The gap in lifespan shrank but did not vanish when neighboring trees were compared.",
          "The slow group had a longer median lifespan than the medium group did.",
          "The slow trees had grown at a crawl only for their first half century.",
          "The team's trees had sprouted over a period of fifty years.",
        ],
        why: 'The gap that remained among neighbors supports a link between growth and lifespan, and the fact that it was smaller suggests that other things matter too. That is why the claim is made only "to some degree." The ranking of the three groups does not show that the link is only partial.',
      },
    ],
  },
  {
    id: "rs-diaries",
    passage: {
      title:
        "Social Science: This passage is adapted from an original article about how people report their time, written for Preplira practice.",
      paragraphs: [
        `Ask people how many hours they worked last week, and they will tell you at once. The speed of the answer should worry us. Nobody keeps such a number on hand, so anyone who produces it has done a sum, and usually the sum of a typical week: forty hours, plus the late night, minus nothing. The dentist's appointment, the long lunch, and the Friday that dissolved at three o'clock do not present themselves.`,
        `Researchers have long had an alternative. In a time diary, a person accounts for a single day in order, sleep included. The entries must add up to twenty-four hours, and this, rather than any superior honesty, is the diary's strength. An hour claimed for work must be taken from something else, and the diarist has to say what.`,
        `The method has troubles of its own. Diaries are tedious, and people abandon them. They are also awkward company for a life in which things overlap: a meal is also a conversation, and a train ride is also an hour of work. To catch the overlap, most diaries provide two columns, one for the main activity and one for anything done beside it. Few people fill in the second column without being reminded, and researchers have long suspected that what is left out of it is not left out at random.`,
        `Sociologist Lena Abara's team recently gave both a survey and a diary to the same 900 workers. Table 1 groups the workers by the hours that they claimed in the survey. Newspapers seized on the last row, and for a week the story was that busy people exaggerate. Abara thinks that the headline was hasty for two reasons. First, the workers in the table are sorted by their own claims. Overstating the same week of work moves a person, by construction, toward the bottom of the table. Sort any set of guesses by size, and the largest will tend to be too large. Second, a diary day is only a sample. The team assigned the days at random, and a person whose terrible Tuesday was missed will look, on paper, idle.`,
        `What the comparison does show, she argues, is what goes missing. Among workers who also looked after a relative, the two methods roughly agreed about paid work and disagreed about nearly everything else. Asked in the survey how much care they gave each day, these workers said about two hours. Their diaries showed five. Much of it had been entered in the second column. A woman who cooked while listening for her father's step on the stairs had put down "cooking" and, beside it, "Dad." Asked why her survey answer had been so low, she said that she had not thought of listening as something she did.`,
        `This is the finding that Abara wishes had made the headlines. Overstated work costs the public little but some vanity. Understated care finds its way into budgets: a ministry that asks how many hours of help families need, and is told two, will pay for two. The survey is not lying to it. Nor, exactly, are the families. They have been asked for a number by people who did not tell them what counts.`,
      ],
      table: {
        caption: "Table 1. Weekly hours of paid work reported by 900 workers",
        headers: [
          "Hours claimed in survey",
          "Workers",
          "Average in survey",
          "Average from diaries",
        ],
        rows: [
          ["30 to 39", "210", "36", "37"],
          ["40 to 49", "430", "43", "41"],
          ["50 to 59", "180", "53", "46"],
          ["60 or more", "80", "66", "52"],
        ],
      },
    },
    rows: [
      {
        skill: "Synthesis",
        prompt:
          "How does the third paragraph, about the two columns, limit the strength that the second paragraph claims for diaries?",
        choices: [
          "A diary can add up to twenty-four hours and still leave out things done alongside something else.",
          "A diary can add up to more than twenty-four hours, so its total cannot be used as a check.",
          "A diary takes so much patience that only unusually truthful people complete one.",
          "A diary records the same activities as a survey, so the two methods are bound to agree.",
        ],
        why: "The total forces main activities to be traded against one another. Something done beside a main activity goes in the second column, which few people fill in, so it can be missing without upsetting the total. The passage says that people abandon diaries, not that those who finish are more truthful.",
      },
      {
        skill: "Words in context",
        prompt: `When the author says that overstating moves a person "by construction" toward the bottom of the table, the point is that:`,
        choices: [
          "the way in which the groups were formed would create part of the pattern.",
          "the table was built by its authors to make the busiest workers look dishonest.",
          "people who work long hours are more likely to exaggerate them.",
          "workers with the longest hours were the last to answer the survey.",
        ],
        why: "Workers are placed in rows by their own claims, so overstating a given week can move a person into a higher group. That effect comes from the sorting. The author does not accuse anyone of designing the table to mislead, and the idea that busy people exaggerate is the headline being questioned.",
      },
      {
        skill: "Text and table",
        prompt: `Abara describes what sorting by claims does to the largest guesses. Which feature of Table 1 is consistent with the matching effect on the smallest ones?`,
        choices: [
          "In the lowest group, the diary average is higher than the survey average.",
          "The group that claimed 40 to 49 hours contains the most workers.",
          "The diary averages rise from each group to the next.",
          "The survey average in each group falls within the range that defines it.",
        ],
        why: "If the largest guesses tend to be too large, the smallest tend to be too small. People who understated their hours collect in the lowest row, so its diary average is above its survey average: 37 against 36. Rising diary averages show that claims have some truth in them, which the sorting does not explain.",
      },
      {
        skill: "Table and evidence",
        prompt:
          "In which group did the survey exceed the diaries by the greatest total number of hours, counting all the workers in the group?",
        choices: ["50 to 59", "60 or more", "40 to 49", "30 to 39"],
        why: "Multiply the gap by the number of workers. For 50 to 59, 7 × 180 = 1,260 hours. For 60 or more, 14 × 80 = 1,120. For 40 to 49, 2 × 430 = 860. The last row has the largest gap for each worker but not the largest total.",
      },
      {
        skill: "Evaluating an argument",
        prompt:
          "Suppose the study were repeated with diaries for all seven days of the same week that the survey asked about, with workers grouped as before. Which of Abara's two objections to the headline would still apply?",
        choices: [
          "Only the first, because workers would still be grouped by the hours that they claimed",
          "Only the second, because diaries would still miss the hardest days of the week",
          "Both, because neither depends on how many days a diary covers",
          "Neither, because a full week of diaries would show each person's true hours",
        ],
        why: 'Covering the whole week removes the problem of a missed "terrible Tuesday." The workers would still be sorted by their own claims, so those who overstate would still be gathered near the bottom of the table. Better diaries make each comparison fairer but do not change how the groups are formed.',
      },
      {
        skill: "Inference",
        prompt: "Taken together, the woman's diary entry and her survey answer show that she:",
        choices: [
          "had written down time that she did not count when she was asked for a total.",
          "had entered care in the diary that she had not really given.",
          "knew that listening was a form of care but believed that the survey did not ask about it.",
          "gave more care than usual on the day when she was asked to keep a diary.",
        ],
        why: 'The diary has "Dad" beside "cooking," so the time was recorded. Her survey answer was low because she "had not thought of listening as something she did." She did not think that the survey excluded it; she had not seen it as care at all.',
      },
      {
        skill: "Author's claim",
        prompt:
          "The contrast in the last paragraph between overstated work and understated care shows that the author ranks errors according to:",
        choices: [
          "what follows from them and not how large they are.",
          "whether the people who made them meant to deceive.",
          "how often they occur among the 900 workers.",
          "how easily a time diary could have corrected them.",
        ],
        why: "The largest gap for paid work was fourteen hours a week, yet the author says that it costs little. Understated care matters more because budgets are built on it. Both errors are treated as honest ones.",
      },
      {
        skill: "Inference",
        prompt:
          "The last three sentences of the passage most directly support which way of getting better figures for care?",
        choices: [
          "Telling people which activities to include before asking them for a total",
          "Urging families to be more truthful about the number of hours of help they give",
          "Having the ministry pay for more hours than families say they need",
          "Replacing the survey's question about paid work with a time diary",
        ],
        why: 'The passage says that neither the survey nor the families are really lying. The fault is that the people asking for a number "did not tell them what counts." The remedy that follows is a clearer question. Paid work was not where the serious error lay.',
      },
    ],
  },
];
