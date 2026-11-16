import { q, w, type LessonContent } from "./lesson-types";

export const GRAMMAR_LESSONS: Record<string, LessonContent> = {
  boundaries: {
    target:
      "Tell a complete clause from a fragment, then connect the parts with valid punctuation.",
    recognize:
      "The choices mostly change punctuation or a connector. First diagnose the sentence, then compare the marks.",
    sections: [
      {
        heading: "A sentence needs a working skeleton",
        body: "An independent clause contains a subject and a main verb and expresses a complete thought. A subject tells you who or what the clause is about; the main verb makes a statement about that subject. Descriptions can make a sentence long without creating another clause. An -ing phrase alone is not a main verb: ‘the team collecting samples’ needs something like ‘was collecting’ or ‘collected’ to become a complete statement.",
        example: "Complete: The team collected samples. Fragment: The team collecting samples.",
      },
      {
        heading: "A connector can change a complete thought into a dependent one",
        body: "Because, although, if, when, and while introduce dependent clauses. ‘The road flooded’ can stand alone; ‘because the road flooded’ leaves you waiting for the consequence. A dependent clause at the start normally takes a comma before the main clause. When a because-clause follows the main clause and gives its essential reason, you normally do not put a comma between them.",
        example:
          "Because the road flooded, the buses took another route. The buses took another route because the road flooded.",
      },
      {
        heading: "Punctuation is a structural choice",
        body: "Two independent clauses can be separated by a period or semicolon, or joined with a comma plus a coordinating conjunction such as but or so. A comma by itself creates a comma splice. A colon introduces an explanation or list after a complete clause; its right side may be a clause or a phrase. However is a transition, not a coordinating conjunction, so it cannot repair a comma splice on its own.",
        example:
          "The road flooded; however, the bridge remained open. The team packed three supplies: water, rope, and maps.",
      },
    ],
    method: [
      [
        "Find the main verbs",
        "Ignore descriptions for a moment. Identify who is doing what on each side of the blank.",
      ],
      [
        "Test each side separately",
        "Read each part on its own. A word such as because or although can make an otherwise complete clause dependent.",
      ],
      [
        "Choose the connection",
        "Complete + complete needs a real boundary or comma + conjunction. Dependent + complete usually needs a comma. A colon needs a complete left side.",
      ],
      [
        "Rebuild the sentence",
        "Insert the choice and read the whole sentence, including words after the punctuation. Verify that no fragment or comma splice remains.",
      ],
    ],
    reference: [
      [
        "Complete ; complete",
        "Both sides stand alone.",
        "The trial ended; the team published its results.",
      ],
      [
        "Complete , but complete",
        "The conjunction supplies the connection.",
        "The trial ended, but the analysis continued.",
      ],
      [
        "Dependent , complete",
        "The opening dependent clause attaches to the main clause.",
        "Although the trial ended, the analysis continued.",
      ],
      [
        "Complete : explanation",
        "The left side is complete; the right side explains it.",
        "One problem remained: the missing samples.",
      ],
    ],
    traps: [
      [
        "‘There’s a pause, so use a comma.’",
        "A pause is not a grammar test. Name the structure on both sides of the blank.",
      ],
      [
        "‘However joins two sentences like but.’",
        "Use a period or semicolon before however when it starts a second independent clause; usually use a comma after it.",
      ],
    ],
    worked: [
      w(
        "Two complete thoughts",
        q(
          "The archive reopened in May ___ researchers returned soon afterward.",
          "Which choice creates a correct sentence boundary?",
          [
            [",", "A comma alone cannot join these two independent clauses."],
            [";", "Both parts are independent clauses, so a semicolon joins them correctly."],
            ["because,", "A comma immediately after because breaks the connector from its clause."],
            [
              "and,",
              "The comma belongs before and when it joins two independent clauses, not after it.",
            ],
          ],
          1,
          "Can both ‘the archive reopened in May’ and ‘researchers returned soon afterward’ stand alone?",
        ),
        [
          [
            "Strip to the skeleton",
            "The archive reopened / researchers returned. Each side has a subject and main verb.",
          ],
          [
            "Identify the boundary",
            "Neither side starts with a subordinating word. We have complete + complete.",
          ],
          [
            "Select and verify",
            "B gives ‘May; researchers’. A creates a comma splice, while C and D put commas in the wrong locations.",
          ],
        ],
        "Choose the mark from the clause structure, even when the sentence is easy to understand without it.",
      ),
      w(
        "An explanation after a complete clause",
        q(
          "The team reached one conclusion ___ the new material was too fragile for outdoor use.",
          "Which choice correctly introduces the conclusion?",
          [
            [
              ":",
              "The first clause is complete, and the second clause states the conclusion it introduces.",
            ],
            [",", "Both sides are complete clauses; a comma alone is insufficient."],
            [" ", "No punctuation would leave two independent clauses fused together."],
            [
              "; that",
              "That introduces a dependent clause here; a semicolon cannot separate this fragment as a sentence.",
            ],
          ],
          0,
          "The first clause announces a conclusion. What follows tells you what that conclusion is.",
        ),
        [
          [
            "Check the left side",
            "‘The team reached one conclusion’ already contains a subject, verb, and complete thought.",
          ],
          [
            "Read the right side’s job",
            "The new material’s fragility is the specific conclusion. It explains the announcement.",
          ],
          [
            "Check all choices",
            "A is a valid colon. B and C fail to separate the clauses; D leaves a that-clause after a semicolon.",
          ],
        ],
        "A colon is allowed before a complete clause as well as before a list, provided the left side is complete.",
      ),
    ],
    checks: [
      q(
        "Although the first sample was damaged ___ the second sample remained usable.",
        "Which choice completes the sentence correctly?",
        [
          [";", "Although makes the first part dependent, so it cannot stand before a semicolon."],
          [".", "A period would leave ‘Although the first sample was damaged’ as a fragment."],
          [",", "The comma attaches an introductory dependent clause to its main clause."],
          [":", "A colon needs a complete clause on its left; the although-clause is dependent."],
        ],
        2,
        "What does although do to the first clause?",
      ),
      q(
        "The museum extended its opening hours ___ however, attendance did not increase.",
        "Which choice avoids a comma splice?",
        [
          [
            ",",
            "However is not a coordinating conjunction, so comma + however cannot join two independent clauses.",
          ],
          [";", "A semicolon separates the two independent clauses before the transition however."],
          [" ", "Without punctuation, the independent clauses run together."],
          [
            ", and,",
            "The extra comma after and interrupts the clause instead of creating a clean conjunction structure.",
          ],
        ],
        1,
        "Cover however temporarily and test the two clauses.",
      ),
    ],
    checklist: [
      "Find a subject and main verb on each side.",
      "Check for words that make a clause dependent.",
      "Verify the completed sentence’s structure, not its sound.",
    ],
    ruleLab: true,
  },
  commas: {
    target: "Use commas to separate the right units without cutting apart a sentence’s core.",
    recognize:
      "Choices add or remove commas around a name, descriptive clause, list, or interruption.",
    sections: [
      {
        heading: "The removal test is a starting point",
        body: "Nonessential information adds a description without identifying which person or thing you mean. Set an interruption in the middle off with matching punctuation: two commas, two dashes, or parentheses. Remove the entire interruption and read what remains. That core should still be grammatical. Essential information identifies the noun and normally stays attached without commas. The question is not simply whether you can delete the words; ask whether deleting them changes which noun is meant.",
        example:
          "The greenhouse, built beside the library, houses orchids. The greenhouse that houses orchids is closed today.",
      },
      {
        heading: "Names depend on the surrounding information",
        body: "A name can identify someone or add information about someone already identified. ‘The researcher Lena Ortiz’ can use the name as essential identification; ‘Lena Ortiz, the lead researcher,’ adds a descriptive title after an already named person. Do not add a comma between a title and name just because both sound important. Read the noun phrase as a unit, and look for any punctuation that is already closing an interruption later in the sentence.",
        example:
          "Researcher Lena Ortiz collected the samples. Lena Ortiz, the lead researcher, collected the samples.",
      },
      {
        heading: "Keep the core together",
        body: "Do not separate a subject from its verb, a verb from its direct object, or a preposition from its object with a single stray comma. A long subject does not need a comma just because it is long. Lists need separation between items; items that already contain commas may need semicolons so the groups stay clear. An introductory phrase can take a comma without being a complete clause.",
        example:
          "The detailed analysis of the two ancient maps revealed a new trade route. After several weeks of analysis, the team announced its finding.",
      },
    ],
    method: [
      [
        "Find the core",
        "Identify the subject, main verb, and object before deciding where a comma belongs.",
      ],
      [
        "Ask what the extra words do",
        "Do they identify which noun, or add a removable description about an already identified noun?",
      ],
      [
        "Match the opening and closing marks",
        "If the blank opens an interruption, find its closing comma or dash. Keep the pair consistent.",
      ],
      [
        "Read with and without the interruption",
        "Both versions should preserve a grammatical core and the intended identity of the noun.",
      ],
    ],
    reference: [
      [
        "Noun, extra detail, verb",
        "A middle interruption needs two commas.",
        "The sculpture, restored last year, attracts visitors.",
      ],
      [
        "Noun that identifies it",
        "An essential identifying clause stays attached.",
        "The sculpture that stands outside needs repair.",
      ],
      [
        "Subject → verb → object",
        "No stray comma should break these connections.",
        "The sculpture’s intricate patterns impressed the visitors.",
      ],
    ],
    traps: [
      [
        "Opening a description but never closing it",
        "Search beyond the blank for the second mark; punctuation questions can depend on the far end of a modifier.",
      ],
      [
        "Treating every which/that clause the same",
        "Meaning controls whether a detail identifies a noun or merely describes it. Test the sentence in context.",
      ],
    ],
    worked: [
      w(
        "Match the existing closing comma",
        q(
          "The observatory ___ which opened in 1985, now hosts public tours.",
          "Which choice correctly sets off the description?",
          [
            [
              ",",
              "This comma opens the nonessential which-clause; the comma after 1985 closes it.",
            ],
            [";", "A semicolon cannot introduce the dependent which-clause."],
            [":", "The left side is only a noun phrase, not the complete clause a colon requires."],
            [" ", "The closing comma after 1985 would have no matching opening mark."],
          ],
          0,
          "Look for punctuation after 1985, then remove the which-clause.",
        ),
        [
          ["Locate the interruption", "‘Which opened in 1985’ describes the observatory."],
          ["Check the remaining sentence", "‘The observatory now hosts public tours’ is complete."],
          [
            "Match the pair",
            "A adds the opening comma needed to match the closing comma already in the sentence.",
          ],
        ],
        "Punctuation after the blank often tells you which punctuation must come before it.",
      ),
      w(
        "A long subject still stays attached to its verb",
        q(
          "The collection of photographs donated by local families ___ documents the town’s early history.",
          "Which choice preserves the subject–verb connection?",
          [
            [",", "A single comma would split the full subject from its verb documents."],
            [
              ";",
              "The words before the blank are only a subject phrase, not an independent clause.",
            ],
            [
              " ",
              "No punctuation is needed between the subject collection and its verb documents.",
            ],
            [":", "A colon cannot follow this incomplete subject phrase."],
          ],
          2,
          "Cover ‘of photographs donated by local families’. What remains?",
        ),
        [
          [
            "Reduce the subject",
            "The collection [of photographs donated by local families] documents history.",
          ],
          [
            "Find the main verb",
            "Donated describes the photographs; documents is the verb of the sentence.",
          ],
          [
            "Keep the core joined",
            "C gives ‘The collection documents’, with no unnecessary boundary.",
          ],
        ],
        "Length does not determine punctuation. Structure does.",
      ),
    ],
    checks: [
      q(
        "Mira Chen ___ the project’s lead engineer ___ presented the new design.",
        "Which pair correctly encloses the added description?",
        [
          [
            "comma / comma",
            "Two commas enclose the extra description while leaving ‘Mira Chen presented’ intact.",
          ],
          [
            "comma / semicolon",
            "The mismatched marks do not form a valid enclosing pair; the left portion is not an independent clause.",
          ],
          ["semicolon / comma", "A semicolon cannot follow the standalone subject name here."],
          [
            "no mark / comma",
            "The ending comma would split the combined subject phrase from presented without opening an interruption.",
          ],
        ],
        0,
        "Remove ‘the project’s lead engineer’ and check what remains.",
      ),
      q(
        "The botanist examined ___ the newly collected seeds under a microscope.",
        "Which choice completes the sentence correctly?",
        [
          [":", "A colon cannot separate examined from its direct object, the seeds."],
          [",", "A comma should not split a verb from its direct object."],
          [";", "The first part needs its object; the second part has no main verb."],
          [" ", "The verb examined connects directly to its object, the newly collected seeds."],
        ],
        3,
        "What did the botanist examine? Keep that answer attached to examined.",
      ),
    ],
    checklist: [
      "Preserve the subject–verb–object core.",
      "Distinguish identification from extra description.",
      "Match both ends of a middle interruption.",
    ],
  },
  agreement: {
    target:
      "Choose a verb that agrees with the actual subject, including subjects hidden by descriptions or unusual word order.",
    recognize:
      "The choices change is/are, has/have, or a present-tense verb’s singular and plural endings.",
    sections: [
      {
        heading: "The closest noun is often a decoy",
        body: "A verb agrees with the head of its subject phrase. In ‘The collection of maps reveals a route’, collection is the head; maps belongs to the describing phrase of maps. Cover prepositional phrases such as of the maps, in the rooms, or beside the river to reveal the core. Cover nonessential interruptions as well. Do not permanently delete words while answering; this is a temporary structural test.",
        example:
          "The collection [of maps] reveals a route. The maps [in the collection] reveal a route.",
      },
      {
        heading: "Recognize singular and compound subjects",
        body: "Each, every, everyone, and neither normally take singular verbs in the constructions practiced here. Two distinct subjects joined by and normally take a plural verb. Along with, together with, and as well as add information rather than making the main subject plural. With or/nor structures, a verb commonly agrees with the nearer subject. Read the entire subject before applying a shortcut.",
        example:
          "Each of the maps is labeled. The curator and the archivist are ready. The curator, along with two assistants, is ready.",
      },
      {
        heading: "A subject can come after its verb",
        body: "Sentences that start with a place phrase or with there may put the subject later. ‘Near the entrance stand two statues’ has statues as its subject. There is not the subject in ‘There are two statues’. Ask what actually exists, stands, or lies. For ordinary present-tense verbs, singular he/she/it usually takes the -s form, while plural they takes the base form; is/are and has/have have their own forms.",
        example:
          "There are two statues. Beside the entrance stands a statue. Beside the entrance stand two statues.",
      },
    ],
    method: [
      [
        "Find the verb being tested",
        "Look at how the choices differ. Separate a number issue from a tense issue.",
      ],
      [
        "Locate its subject",
        "Ask who or what performs that verb. Search after the verb if the order is inverted.",
      ],
      [
        "Cover distracting phrases",
        "Temporarily remove prepositional phrases and added descriptions to expose the head noun.",
      ],
      [
        "Check number, then the whole sentence",
        "Read the reduced pair (‘collection reveals’), then restore the descriptions and verify the meaning.",
      ],
    ],
    reference: [
      ["Singular head", "Use a singular verb.", "The set of experiments provides evidence."],
      ["Plural head", "Use a plural verb.", "The experiments in the set provide evidence."],
      [
        "Each + of + plural noun",
        "Each remains singular.",
        "Each of the experiments provides evidence.",
      ],
      [
        "There + verb + subject",
        "Agree with the later subject.",
        "There are several experiments left.",
      ],
    ],
    traps: [
      [
        "‘Maps is next to the blank, so the verb must be plural.’",
        "Trace the subject phrase back to its head. A noun inside an of-phrase does not control the main verb.",
      ],
      [
        "‘Every word ending in s is plural.’",
        "News is grammatically singular; ordinary singular present-tense verbs often end in s. Identify the word’s role first.",
      ],
    ],
    worked: [
      w(
        "A plural noun inside a singular subject",
        q(
          "The collection of antique maps ___ the city’s changing boundaries.",
          "Which verb agrees with the subject?",
          [
            ["reveal", "Reveal is plural here, but collection is singular."],
            ["reveals", "The singular head collection takes the singular verb reveals."],
            ["have revealed", "Have is plural and does not agree with collection."],
            ["are revealing", "Are is plural; maps is not the head of the subject."],
          ],
          1,
          "Which word comes before the describing phrase ‘of antique maps’?",
        ),
        [
          ["Bracket the description", "The collection [of antique maps] ___ the boundaries."],
          [
            "Test the head noun",
            "One collection is singular, regardless of how many maps it contains.",
          ],
          [
            "Restore the sentence",
            "‘The collection reveals’ works. B keeps that agreement when the description returns.",
          ],
        ],
        "Ignore the decoy noun only long enough to identify the real subject.",
      ),
      w(
        "The subject follows the blank",
        q(
          "Today, beside the storage room ___ three carefully labeled boxes of photographs.",
          "Which choice agrees with the subject?",
          [
            ["is", "The later subject boxes is plural, so is does not agree."],
            ["was", "Was is singular and also conflicts with the present-time setting."],
            ["has been", "Has is singular; the subject is three boxes."],
            [
              "are",
              "Three boxes is the plural subject; are supplies the correct present-tense plural verb.",
            ],
          ],
          3,
          "Ask what is beside the room. The storage room is part of the location phrase.",
        ),
        [
          [
            "Recognize the inverted order",
            "‘Beside the storage room’ is a location, not the subject.",
          ],
          [
            "Move the subject mentally",
            "Three boxes of photographs are beside the storage room today.",
          ],
          ["Match the number", "Boxes is plural, so D is the only matching verb."],
        ],
        "The subject’s position can change; its control over the verb does not.",
      ),
    ],
    checks: [
      q(
        "Each of the competing proposals ___ a different solution.",
        "Which choice agrees with the subject?",
        [
          ["offer", "Each is singular even though proposals is plural."],
          ["offers", "Each takes the singular verb offers."],
          ["have offered", "Have is plural and does not agree with each."],
          ["are offering", "Are is plural; the of-phrase does not make each plural."],
        ],
        1,
        "Cover ‘of the competing proposals’ and read the core.",
      ),
      q(
        "The director, along with the two assistants, ___ responsible for the final decision.",
        "Which choice completes the sentence correctly?",
        [
          ["are", "Along with adds an interruption; it does not create a plural subject."],
          ["have been", "Have is plural, but director is singular."],
          ["is", "Director is the singular subject; is agrees with it."],
          ["were", "Were is plural here and cannot agree with the singular director."],
        ],
        2,
        "Remove the words enclosed by the two commas.",
      ),
    ],
    checklist: [
      "Identify the head of the subject phrase.",
      "Ignore describing nouns when matching the main verb.",
      "Search after the verb when the order is inverted.",
    ],
    ruleLab: true,
  },
  "verb-forms": {
    target:
      "Choose a main verb or descriptive form that fits both the sentence’s grammar and the time of its events.",
    recognize:
      "Choices switch among past/present forms, had/has, -ing forms, infinitives, or parallel structures.",
    sections: [
      {
        heading: "First ask whether the blank needs a main verb",
        body: "A sentence must contain a main verb for its subject. An -ing form or a to-infinitive alone cannot serve that role. In ‘The scientist studying ice cores’, studying describes an action but does not complete a sentence. ‘The scientist studies ice cores’ does. A participle can describe a noun when another main verb already exists: ‘The scientist studying ice cores works nearby’. Auxiliary verbs can make complete verb phrases, such as is studying or has studied.",
        example:
          "Fragment: The scientist studying ice cores. Complete: The scientist is studying ice cores.",
      },
      {
        heading: "Build the timeline from explicit clues",
        body: "A finished past date normally calls for past tense. Present perfect (has/have + past participle) connects a past action or period to the present. Past perfect (had + past participle) looks back from another past moment to something earlier. Do not choose had simply because an event happened long ago. Find the second past reference point. A tense shift is valid when the events occur at different times; consistency does not mean every verb must be identical.",
        example:
          "By the time the archive reopened in 2020, workers had restored its roof. The archive reopened in 2020 and now welcomes visitors.",
      },
      {
        heading: "Parallel structures use matching forms",
        body: "When words perform the same role in a list, compare their grammatical forms. A list such as ‘measuring, recording, and comparing’ stays parallel. A new tense or infinitive in the middle can disrupt that pattern. Read what comes before and after the blank: the correct form depends on the surrounding construction. A past participle after has/have/had must be the right one, such as written rather than wrote.",
        example:
          "The process involves collecting samples, recording temperatures, and comparing results.",
      },
    ],
    method: [
      [
        "Locate the sentence’s main verb",
        "Does the subject already have a main verb, or must the blank provide one?",
      ],
      [
        "Find time anchors",
        "Look for dates, now, since, by the time, and relationships between events.",
      ],
      [
        "Check the surrounding structure",
        "Compare list items, auxiliaries, and the grammatical role of the blank.",
      ],
      [
        "Read the full timeline",
        "Confirm that the choice describes the intended event at the intended time and leaves a complete sentence.",
      ],
    ],
    reference: [
      [
        "Finished past",
        "Use a past form for a completed event at a past time.",
        "The team published its report in 2019.",
      ],
      [
        "Earlier than a past event",
        "Had + participle can make the sequence explicit.",
        "The team had finished before the storm arrived.",
      ],
      [
        "Continuing to now",
        "Has/have + participle connects the period to the present.",
        "Since 2019, the team has published five reports.",
      ],
      [
        "Parallel -ing list",
        "Items doing the same job use matching forms.",
        "Collecting, sorting, and labeling took hours.",
      ],
    ],
    traps: [
      [
        "Choosing an -ing form because it sounds active",
        "Check whether an auxiliary or another main verb makes the clause complete.",
      ],
      [
        "Using past perfect for every old event",
        "Past perfect relates one event to another past time; age by itself does not require it.",
      ],
    ],
    worked: [
      w(
        "An event before another past event",
        q(
          "By the time the exhibition opened in 2021, the curator ___ every object’s origin.",
          "Which choice best expresses the timeline?",
          [
            [
              "will document",
              "Future tense does not describe work completed before a 2021 opening.",
            ],
            [
              "has documented",
              "Present perfect looks toward now, but the reference point is a past opening.",
            ],
            ["had documented", "Past perfect places the documentation before the past opening."],
            ["documenting", "Documenting alone does not supply a main verb for the curator."],
          ],
          2,
          "There are two past events. Which happened first?",
        ),
        [
          ["Place the opening", "The exhibition opened in 2021, a past reference point."],
          [
            "Place the documentation",
            "By the time means the documentation was already complete at that point.",
          ],
          ["Choose the matching form", "C uses had documented to express that earlier completion."],
        ],
        "Find the relationship between times before comparing tense labels.",
      ),
      w(
        "A sentence still needs its main verb",
        q(
          "Every spring, the research team ___ water samples from the same three lakes.",
          "Which choice forms a complete sentence about a recurring action?",
          [
            [
              "collects",
              "Collects is a finite present-tense verb and expresses the recurring action.",
            ],
            ["collecting", "Collecting alone leaves the research team without a main verb."],
            ["to collect", "An infinitive alone does not make a statement about the subject."],
            [
              "having collected",
              "This participial phrase also needs a main clause; it does not finish the sentence.",
            ],
          ],
          0,
          "Ask which option makes ‘The team ___ samples’ a complete statement.",
        ),
        [
          ["Find the time clue", "Every spring signals a recurring action."],
          [
            "Inspect the skeleton",
            "The research team is the subject, and no other main verb appears.",
          ],
          [
            "Eliminate descriptive forms",
            "B, C, and D are nonfinite forms here. A supplies the needed verb.",
          ],
        ],
        "Meaning and grammar work together: the right time is not enough if the sentence lacks a main verb.",
      ),
    ],
    checks: [
      q(
        "Since 2020, the laboratory ___ more than fifty studies, and its publication program continues today.",
        "Which choice best matches the stated period?",
        [
          [
            "had published",
            "Had published looks back from a past reference point; this period extends to today.",
          ],
          ["will publish", "The studies have already been published during the period since 2020."],
          ["publishing", "Publishing alone does not supply a main verb after the subject."],
          [
            "has published",
            "Present perfect connects the period beginning in 2020 to the present.",
          ],
        ],
        3,
        "Does the time period stop in the past or extend to today?",
      ),
      q(
        "The survey involves interviewing residents, recording their responses, and ___ the results.",
        "Which choice keeps the list parallel?",
        [
          ["analyzed", "Analyzed does not match the -ing forms interviewing and recording."],
          ["analyzing", "Analyzing matches the other gerunds in the list after involves."],
          ["to analyze", "The infinitive changes the form of the third item in an -ing list."],
          [
            "analyzes",
            "A finite present-tense verb cannot serve as the third item in this gerund list.",
          ],
        ],
        1,
        "Compare the form of the two items before and.",
      ),
    ],
    checklist: [
      "Confirm the clause has a main verb.",
      "Place events on a timeline using the text’s clues.",
      "Match parallel items and auxiliary + participle forms.",
    ],
  },
  modifiers: {
    target:
      "Make a description attach to the right noun and compare the same kind of thing on both sides.",
    recognize:
      "Choices change the subject after an opening phrase or the noun used in a comparison.",
    sections: [
      {
        heading: "An opening description needs the right subject",
        body: "A modifier adds information about a noun or action. An introductory participial phrase such as ‘Walking through the archive’ normally describes the subject of the main clause that follows it. Ask who was walking before you read the choices. If ‘the manuscripts’ follows, the sentence accidentally makes the manuscripts the walkers. The noun after the comma should be the intended person or thing doing the action, unless the opening clause explicitly names its own subject.",
        example:
          "Dangling: Walking through the archive, the manuscripts caught Lina’s attention. Clear: Walking through the archive, Lina noticed the manuscripts.",
      },
      {
        heading: "Meaning matters as much as placement",
        body: "A modifier can be grammatically close to a noun but still describe the wrong thing. ‘Built from recycled wood, the architect admired the pavilion’ says the architect was built from wood. Find the object that could logically have the description. Alternatively, turn the modifier into a full clause with its own subject: ‘Because the pavilion was built from recycled wood, the architect admired it’. A clause beginning with its own subject does not rely on the next noun in the same way.",
        example:
          "Built from recycled wood, the pavilion attracted visitors. After the architect finished the pavilion, visitors arrived.",
      },
      {
        heading: "Compare like with like",
        body: "A comparison must match categories. Compare a bird’s wingspan with another bird’s wingspan, not with the other bird itself. That of can replace a singular noun such as wingspan; those of can replace a plural noun such as feathers. Possessive forms can also stand for the corresponding feature. Identify both sides of than or unlike and spell out the comparison in plain language.",
        example:
          "The heron’s wingspan is greater than that of the gull. Unlike the gull’s wings, the heron’s wings are broad.",
      },
    ],
    method: [
      [
        "Read the opening phrase first",
        "Name the person or thing that can logically perform or receive the described action.",
      ],
      [
        "Check the next subject",
        "For an introductory participial phrase, the main clause’s subject should be that person or thing.",
      ],
      [
        "Test both sides of a comparison",
        "Write the implied nouns: wingspan versus wingspan, not wingspan versus bird.",
      ],
      [
        "Read the literal meaning",
        "Imagine the sentence happening exactly as written. Reject a choice that assigns the action or property to the wrong noun.",
      ],
    ],
    reference: [
      [
        "Walking through…, Lina…",
        "The subject Lina performs the introductory action.",
        "Walking through the gallery, Lina noticed a mural.",
      ],
      [
        "Built from wood, the pavilion…",
        "The described object becomes the subject.",
        "Built from wood, the pavilion required regular maintenance.",
      ],
      [
        "Feature > that of…",
        "That of stands for a singular feature.",
        "The lake’s depth exceeds that of the pond.",
      ],
      [
        "Features > those of…",
        "Those of stands for plural features.",
        "Its leaves are larger than those of the other plant.",
      ],
    ],
    traps: [
      [
        "Picking a sentence because the intended meaning is obvious",
        "The SAT tests what the words actually assign to the subject, not what you can mentally repair.",
      ],
      [
        "Comparing an object’s property with a whole object",
        "Expand that of or the possessive and verify that both sides name the same category.",
      ],
    ],
    worked: [
      w(
        "Who examined the samples?",
        q(
          "Examining the samples under a microscope, ___",
          "Which completion attaches the opening modifier correctly?",
          [
            [
              "tiny cracks became visible to the researcher.",
              "This makes tiny cracks the subject doing the examining; cracks cannot examine samples.",
            ],
            [
              "the microscope revealed tiny cracks to the researcher.",
              "The microscope is not the person examining samples in the introductory action.",
            ],
            [
              "the researcher’s attention shifted to tiny cracks.",
              "Attention cannot examine samples; the researcher must be the subject.",
            ],
            [
              "the researcher noticed tiny cracks.",
              "The researcher is the subject and the logical person examining the samples.",
            ],
          ],
          3,
          "Who can perform ‘examining’? Look at the grammatical subject, not a noun at the end.",
        ),
        [
          ["Name the actor", "A researcher can examine samples under a microscope."],
          [
            "Inspect each subject",
            "A starts with cracks, B with microscope, C with attention, and D with researcher.",
          ],
          [
            "Match action to actor",
            "Only D makes the person doing the examining the main clause’s subject.",
          ],
        ],
        "A mention of the right person somewhere in the sentence does not fix a dangling modifier.",
      ),
      w(
        "A feature must be compared with a feature",
        q(
          "The mountain hare’s ears are shorter than ___ the desert hare.",
          "Which choice makes a logical comparison?",
          [
            ["that of", "That is singular, but ears is plural."],
            [
              "those of",
              "Those of stands for the ears of the desert hare, matching ears on both sides.",
            ],
            [
              "it is",
              "This changes the structure and does not supply the compared plural feature.",
            ],
            ["these", "These the desert hare is not a grammatical noun phrase."],
          ],
          1,
          "Expand the comparison: ears of one hare versus what of the other hare?",
        ),
        [
          [
            "Write the first category",
            "The first side names the mountain hare’s ears, a plural feature.",
          ],
          ["Supply the same feature", "The second side must mean the desert hare’s ears."],
          [
            "Match the substitute",
            "Those is plural, so B correctly replaces ears in ‘those of the desert hare’.",
          ],
        ],
        "The substitute’s number comes from the feature being compared, not the animal that owns it.",
      ),
    ],
    checks: [
      q(
        "Built entirely from recycled wood, ___",
        "Which completion avoids a dangling modifier?",
        [
          [
            "the pavilion attracted visitors from across the city.",
            "The pavilion is the thing built from recycled wood and is the main clause’s subject.",
          ],
          [
            "the architect celebrated the pavilion’s opening.",
            "This incorrectly describes the architect as built from recycled wood.",
          ],
          [
            "visitors admired the pavilion’s design.",
            "The subject visitors cannot logically be built from recycled wood.",
          ],
          [
            "the city promoted the new pavilion.",
            "The opening description would attach to the city, not the pavilion.",
          ],
        ],
        0,
        "Which thing was built from wood? It should become the subject.",
      ),
      q(
        "The depth of Lake A is greater than ___ Lake B.",
        "Which choice compares the same feature of both lakes?",
        [
          ["those of", "Depth is singular; those would replace a plural noun."],
          ["it", "It Lake B does not form a grammatical comparison."],
          ["that of", "That of means the depth of Lake B, so both sides compare depth."],
          ["them", "Them is plural and does not introduce the corresponding depth."],
        ],
        2,
        "Replace the blank with ‘the depth of’ to see what the sentence needs.",
      ),
    ],
    checklist: [
      "Identify the modifier’s logical actor or object.",
      "Check the main clause’s actual subject.",
      "Compare identical categories and match singular/plural substitutes.",
    ],
    ruleLab: true,
  },
  pronouns: {
    target:
      "Make pronouns refer to the correct nouns and choose apostrophes from meaning rather than appearance.",
    recognize:
      "Choices differ among its/it’s, their/they’re, singular/plural pronouns, or noun possessives.",
    sections: [
      {
        heading: "Trace a pronoun to its antecedent",
        body: "An antecedent is the noun a pronoun replaces. Match a pronoun’s number to that noun and make sure the reference is clear. If an organization or device is referred to as a single thing, its is the possessive form; plural researchers use their. A nearby plural noun can be a distraction just as it can in subject–verb agreement. Replace the pronoun with its intended noun and check the sentence’s meaning.",
        example:
          "The instrument uses its sensor to measure heat. The researchers use their instruments to measure heat.",
      },
      {
        heading: "Possession is different from contraction",
        body: "Its means belonging to it; it’s means it is or it has. Their means belonging to them; they’re means they are; there concerns a place or introduces an existence statement. Try expanding the contraction. ‘The device changed it is settings’ is impossible, so settings needs its. Possessive pronouns such as hers, ours, yours, and theirs do not take apostrophes.",
        example:
          "It’s working correctly because its battery is charged. They’re recording their results there.",
      },
      {
        heading: "Noun apostrophes show ownership",
        body: "For a singular noun, add ’s: a researcher’s notebook. For a regular plural ending in s, add only an apostrophe: the researchers’ notebooks. Irregular plurals that do not end in s take ’s: the children’s notebooks. A plural noun without ownership does not need an apostrophe. Count the owners from the context before deciding where the mark belongs. For case, subject positions use forms such as she, while object positions after verbs or prepositions use forms such as her.",
        example:
          "One researcher’s notebook. Two researchers’ notebooks. The researchers checked the notebooks.",
      },
    ],
    method: [
      [
        "Identify the job of the blank",
        "Does it show ownership, replace a noun, contract words, or simply name multiple things?",
      ],
      [
        "Find the owner or antecedent",
        "Use the meaning of the sentence, not the closest noun, to identify number and reference.",
      ],
      [
        "Expand contractions",
        "Substitute it is/it has or they are. Reject a contraction if that expansion breaks the sentence.",
      ],
      [
        "Verify the whole phrase",
        "If a noun owns something, count its owners and choose the singular or plural possessive. If a pronoun is an object, check its case.",
      ],
    ],
    reference: [
      [
        "its / it’s",
        "Possessive / it is or it has.",
        "It’s unusual for the device to lose its signal.",
      ],
      [
        "their / they’re / there",
        "Ownership / they are / place or existence.",
        "They’re checking their notes over there.",
      ],
      [
        "researcher’s / researchers’",
        "One owner / multiple regular-plural owners.",
        "The two researchers’ reports agree.",
      ],
      ["children’s", "An irregular plural takes ’s.", "The children’s drawings are displayed."],
    ],
    traps: [
      [
        "Adding an apostrophe to every word that owns something",
        "Nouns use possessive apostrophes; possessive pronouns such as its and theirs do not.",
      ],
      [
        "Choosing the nearest noun as the pronoun’s reference",
        "Ask what the pronoun logically replaces, then check number and clarity.",
      ],
    ],
    worked: [
      w(
        "A possessive pronoun, not a contraction",
        q(
          "The telescope automatically adjusts ___ position to follow a moving object.",
          "Which choice correctly indicates possession?",
          [
            ["it’s", "It is position and it has position do not fit this phrase."],
            ["their", "Their is plural; the owner is one telescope."],
            ["its", "Its is the singular possessive pronoun referring to the telescope."],
            [
              "they’re",
              "They are position is not grammatical and does not refer to a singular telescope.",
            ],
          ],
          2,
          "What owns the position? Does ‘it is position’ make sense?",
        ),
        [
          ["Find the owner", "The telescope owns or has the position being adjusted."],
          [
            "Choose the number",
            "The telescope is singular, so a singular possessive pronoun is needed.",
          ],
          [
            "Test the apostrophe",
            "It’s expands to it is/it has. Only its gives the intended possessive phrase.",
          ],
        ],
        "Possessive its is one of the cases where ownership does not mean an apostrophe.",
      ),
      w(
        "More than one owner",
        q(
          "Two researchers submitted separate reports. Both ___ conclusions supported the same theory.",
          "Which choice correctly shows that the conclusions belong to both researchers?",
          [
            [
              "researchers’",
              "Researchers is a regular plural ending in s, so its possessive adds an apostrophe after the s.",
            ],
            ["researcher’s", "This refers to one researcher, but the context names two owners."],
            ["researchers", "The bare plural does not show ownership before conclusions."],
            [
              "researchers’s",
              "A regular plural already ending in s does not take this extra ’s in this construction.",
            ],
          ],
          0,
          "Count the owners before placing the apostrophe.",
        ),
        [
          ["Count the owners", "Two researchers and both make the intended owners plural."],
          ["Form the plural noun", "Researcher becomes researchers."],
          [
            "Add possession",
            "For this regular plural, add an apostrophe after the s: researchers’ conclusions.",
          ],
        ],
        "The number of owners determines the possessive form, not the number of things owned.",
      ),
    ],
    checks: [
      q(
        "The scientists submitted ___ findings to the journal.",
        "Which choice correctly refers to the findings belonging to the scientists?",
        [
          ["they’re", "They are findings does not express possession."],
          ["their", "Their is the plural possessive form matching scientists."],
          ["there", "There refers to location or introduces a clause; it does not show ownership."],
          ["its", "Its is singular, but the antecedent scientists is plural."],
        ],
        1,
        "Replace the blank with ‘the scientists’ own’. Which pronoun does that job?",
      ),
      q(
        "The museum displayed drawings made by several children. The ___ drawings showed local landmarks.",
        "Which choice correctly shows possession?",
        [
          [
            "childrens’",
            "Children is already plural; it does not become childrens before taking an apostrophe.",
          ],
          ["children", "This does not supply the possessive form before drawings."],
          ["child’s", "Child’s refers to one child, but several children made the drawings."],
          [
            "children’s",
            "Children is an irregular plural not ending in s, so the possessive is children’s.",
          ],
        ],
        3,
        "Children is already the plural. Does that plural end in s?",
      ),
    ],
    checklist: [
      "Identify the intended antecedent or owner.",
      "Expand a contraction before choosing it.",
      "Distinguish plural nouns, singular owners, and plural owners.",
    ],
  },
};
