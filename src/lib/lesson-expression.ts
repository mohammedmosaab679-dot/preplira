import { q, w, type LessonContent } from "./lesson-types";

export const EXPRESSION_LESSONS: Record<string, LessonContent> = {
  transitions: {
    target:
      "Choose the transition that expresses the actual logical relationship between adjacent ideas.",
    recognize:
      "The choices are connecting words or phrases such as however, consequently, for example, or in addition.",
    sections: [
      {
        heading: "Read the second idea as a response to the first",
        body: "Cover the blank and simplify the two ideas. Is the second surprising given the first? Then you need contrast. Does it happen because of the first? Then you need a result. Does it supply a specific case of a general statement? Then you need an example. Does it add a separate fact in the same direction? Then you need addition. The subject matter alone does not establish the relationship: two sentences about a battery can still contrast rather than add information.",
        example:
          "‘The battery stores more energy. It takes longer to charge.’ More capacity and slower charging create a tradeoff, so a contrast transition fits.",
      },
      {
        heading: "Distinguish relationships that look similar",
        body: "A result is not just an event that happens later; it follows from a cause. An example is not merely another fact; it is a case of the general idea. A restatement expresses substantially the same meaning in new words. Similarly compares parallel situations, while additionally introduces another point. Nevertheless signals that the second fact holds despite an expectation created by the first. Predict with simple words such as but, so, or for example before matching the formal choice.",
        example:
          "‘The sensor failed. The team replaced it.’ Result. ‘The sensor measures several quantities. It records humidity.’ Example.",
      },
      {
        heading: "Check the whole local argument",
        body: "The transition may connect the new sentence to a broader idea established one sentence earlier. Read enough context to understand that connection. Do not pick however merely because the sentence contains a negative word: both sentences might make negative points in the same direction. Also, transition questions test meaning, while punctuation questions test whether the connector is placed in a grammatically valid structure. However can express contrast without acting like the conjunction but.",
        example:
          "‘The road is narrow. It is also poorly lit.’ Both facts add difficulties; the negative tone does not call for contrast.",
      },
    ],
    method: [
      [
        "Cover the choices and blank",
        "Read the relevant sentences without letting a familiar transition influence you.",
      ],
      [
        "Reduce the ideas",
        "Write a short phrase for each idea: cheaper panels / people still hesitate.",
      ],
      [
        "Name the relationship",
        "Use contrast, result, example, addition, restatement, or comparison. Explain why that relationship exists.",
      ],
      [
        "Match and reread",
        "Choose the transition with that job and read the complete argument. Reject a relationship the text does not establish.",
      ],
    ],
    reference: [
      ["Contrast", "However, nevertheless, by contrast.", "Lightweight; nevertheless, strong."],
      [
        "Cause → result",
        "Therefore, consequently, as a result.",
        "The test failed; consequently, the team redesigned the device.",
      ],
      [
        "General → example",
        "For example, for instance.",
        "Some animals migrate; for example, these birds travel south.",
      ],
      ["Addition", "Moreover, in addition.", "It costs less; moreover, it uses less energy."],
      [
        "Restatement",
        "In other words, that is.",
        "It is biodegradable; in other words, it can break down biologically.",
      ],
    ],
    traps: [
      [
        "‘Both sentences are about the same topic, so use similarly.’",
        "Topic overlap does not identify the logical connection. Compare the claims or events.",
      ],
      [
        "‘The next event happened later, so use therefore.’",
        "Time order alone is not causation. Ask whether the first event explains the second.",
      ],
    ],
    worked: [
      w(
        "A result, not just another fact",
        q(
          "The first prototype failed every stress test. ___ the engineers redesigned its frame.",
          "Which transition best expresses the relationship?",
          [
            ["Likewise,", "The redesign is not a parallel example of a failed test."],
            [
              "Consequently,",
              "The failure prompted the redesign, so the second action is a consequence of the first.",
            ],
            [
              "Conversely,",
              "The text does not present an opposite relationship or reversed proposition.",
            ],
            [
              "For instance,",
              "The redesign is a response to failure, not an example of a failed stress test.",
            ],
          ],
          1,
          "Why did the engineers redesign the frame?",
        ),
        [
          ["Compress the ideas", "The prototype failed → engineers redesigned it."],
          ["Predict in ordinary language", "‘So’ expresses the response to the failed tests."],
          [
            "Match the job",
            "B means as a result. The other choices suggest comparison, opposition, or illustration rather than consequence.",
          ],
        ],
        "Predict the relationship before recognizing the transition.",
      ),
      w(
        "A fact that holds despite an expectation",
        q(
          "The material is unusually lightweight. ___ it is strong enough to support a heavy load.",
          "Which transition fits best?",
          [
            ["Therefore,", "Low weight by itself does not explain or cause high strength."],
            ["For instance,", "Supporting a heavy load is not an example of being lightweight."],
            [
              "In other words,",
              "High strength is a new property, not a restatement of low weight.",
            ],
            [
              "Nevertheless,",
              "The strength holds despite an expectation that a very light material may be less sturdy.",
            ],
          ],
          3,
          "Does strength follow from low weight, or contrast with an expectation it can create?",
        ),
        [
          ["Identify the first property", "The material has very low weight."],
          [
            "Identify the second property",
            "It supports a heavy load, countering a possible expectation of fragility.",
          ],
          [
            "Choose the contrast",
            "D expresses despite that. A invents a causal link; B and C misclassify the new property.",
          ],
        ],
        "Contrast can involve an unexpected combination, not only opposite words.",
      ),
    ],
    checks: [
      q(
        "Many desert animals avoid the hottest part of the day. ___ fennec foxes are most active after sunset.",
        "Which transition best introduces the specific case?",
        [
          [
            "For example,",
            "The foxes’ nighttime activity illustrates the general claim about avoiding daytime heat.",
          ],
          [
            "Nevertheless,",
            "The specific behavior supports the general statement instead of opposing it.",
          ],
          [
            "Consequently,",
            "Other animals avoiding heat does not cause the foxes’ activity pattern.",
          ],
          [
            "In other words,",
            "A fact about one species is an example, not a complete restatement of the general claim.",
          ],
        ],
        0,
        "Is the second sentence a specific case of the first?",
      ),
      q(
        "The new library has extended evening hours. ___ it offers free weekend workshops for local residents.",
        "Which transition adds the second benefit?",
        [
          ["However,", "The workshops do not contradict the extended hours."],
          ["Therefore,", "Extended hours do not establish that they caused the workshops."],
          ["In addition,", "The workshops are another benefit alongside the extended hours."],
          [
            "In other words,",
            "Workshops are a new service, not a restatement of longer opening hours.",
          ],
        ],
        2,
        "Are these two different benefits or the same idea said twice?",
      ),
    ],
    checklist: [
      "Predict the connection before reading choices.",
      "Distinguish result, example, addition, and restatement.",
      "Check the chosen transition against both ideas.",
    ],
    ruleLab: true,
  },
  "rhetorical-synthesis": {
    target: "Choose and combine facts from notes to accomplish the exact goal in the question.",
    recognize:
      "A student’s notes are followed by a goal such as emphasizing a difference, introducing a person, or supporting a claim.",
    sections: [
      {
        heading: "The goal tells you which notes matter",
        body: "Read the goal before trying to memorize the notes. Mark its action and target: emphasize a difference in collections, introduce a scientist to an unfamiliar audience, or support a claim about efficiency. Then identify the facts needed for that task. A comparison needs relevant facts about both subjects. A general introduction often needs the person’s identity and importance. A finding needs the result, not just the method. Everything else can be true and still irrelevant.",
        example:
          "Goal: compare two museums’ collections. Needed: what each museum collects. Usually irrelevant: their opening years.",
      },
      {
        heading: "Accuracy is necessary but not sufficient",
        body: "Most distractors can contain correct facts from the notes. They fail because they perform the wrong rhetorical job. A sentence about two museums opening in the same century does not emphasize different collections. A statement that an experiment occurred does not state its finding. After checking accuracy, evaluate whether the wording explicitly accomplishes the requested action. Words such as whereas can make a contrast clear, but only when the compared details are the relevant ones.",
        example:
          "‘Museum A opened earlier than Museum B’ is an accurate contrast in dates, but it misses a goal about collections.",
      },
      {
        heading: "Do not invent a bridge between facts",
        body: "You may reorganize or paraphrase notes, but you may not add an unsupported cause, judgment, or superlative. If a process is faster, the notes do not automatically establish that it is cheaper or best. Keep units and conditions when reporting a finding. If the audience already knows a person, lengthy identification can distract from a requested new result; if the audience is unfamiliar, an answer that gives only an unexplained name may not accomplish an introduction.",
        example:
          "Notes showing a filter removes 90% of particles do not establish that it removes every pollutant or is the cheapest filter.",
      },
    ],
    method: [
      [
        "Turn the goal into a checklist",
        "Circle the action, target, and any audience condition. Say what a successful sentence must do.",
      ],
      [
        "Locate only the necessary notes",
        "For a contrast, find matching attributes for both subjects. For a finding, find the result and its conditions.",
      ],
      [
        "Eliminate goal misses",
        "Reject true choices about the wrong attribute or choices that merely list facts without doing the requested job.",
      ],
      [
        "Verify accuracy and completeness",
        "Check every included fact and relationship against the notes, preserving units, scope, and audience needs.",
      ],
    ],
    reference: [
      [
        "Emphasize a difference",
        "Compare the same relevant attribute of both subjects.",
        "A focuses on sculpture, whereas B focuses on photography.",
      ],
      [
        "Introduce to an unfamiliar audience",
        "Identify the subject and explain why it matters.",
        "A chemist who developed a new filtration method…",
      ],
      [
        "Present a finding",
        "State the measured result rather than only the procedure.",
        "The filter removed 90% of particles in the trial.",
      ],
      [
        "Support a claim",
        "Choose the note that provides relevant evidence.",
        "A shorter processing time supports an efficiency claim.",
      ],
    ],
    traps: [
      [
        "‘This fact is in the notes, so the answer must be right.’",
        "Ask whether it accomplishes the named goal. Truth alone does not satisfy the task.",
      ],
      [
        "Including every note to sound complete",
        "Select the useful facts. Extra information can obscure the exact contrast, result, or introduction requested.",
      ],
    ],
    worked: [
      w(
        "Contrast the attribute the goal names",
        q(
          "Notes:\n• Museum A opened in 1910 and focuses on sculpture.\n• Museum B opened in 1980 and focuses on photography.\n• Both museums offer guided tours.",
          "The student wants to emphasize the difference between the museums’ collections. Which choice best accomplishes that goal?",
          [
            [
              "Museum A opened seventy years before Museum B.",
              "This contrasts opening dates, not collections.",
            ],
            [
              "Both Museum A and Museum B offer guided tours.",
              "This identifies a shared service, not a collection difference.",
            ],
            [
              "Museum A focuses on sculpture, whereas Museum B focuses on photography.",
              "This explicitly contrasts the relevant collection focus of each museum.",
            ],
            [
              "Museum B opened in 1980 and offers guided tours.",
              "This describes one museum without comparing collections.",
            ],
          ],
          2,
          "The goal names collections. Ignore dates and tour information for now.",
        ),
        [
          [
            "Translate the goal",
            "Name what A collects and what B collects, and show that they differ.",
          ],
          ["Select the relevant notes", "A: sculpture. B: photography."],
          [
            "Match the complete contrast",
            "C includes both subjects and their different collections. A is a contrast about the wrong attribute.",
          ],
        ],
        "A contrast answer can still be wrong if it contrasts the wrong thing.",
      ),
      w(
        "Report a result without inventing an advantage",
        q(
          "Notes:\n• Engineer Amira Saleh tested two water filters.\n• In a ten-minute trial, Filter X removed 90% of suspended particles.\n• In the same trial, Filter Y removed 60%.\n• The notes do not report the filters’ prices.",
          "The student wants to show that Filter X removed a greater share of particles than Filter Y in the trial. Which choice best accomplishes the goal?",
          [
            [
              "In the ten-minute trial, Filter X removed 90% of particles, compared with Filter Y’s 60%.",
              "This states the relevant result for both filters and preserves the trial condition.",
            ],
            [
              "Filter X is the cheapest and best filter available.",
              "The notes provide neither prices nor a comparison with all available filters.",
            ],
            [
              "Amira Saleh tested two water filters for ten minutes.",
              "This reports the setup but omits the differing results.",
            ],
            [
              "Filter Y removed some suspended particles.",
              "This is true but omits X and does not show the requested comparison.",
            ],
          ],
          0,
          "The answer needs both measured percentages and the trial’s scope.",
        ),
        [
          ["Identify the required comparison", "Share of particles removed by X versus Y."],
          ["Extract the results", "X: 90%. Y: 60%. Both measured in the same ten-minute trial."],
          [
            "Preserve the limits",
            "A makes the requested comparison. B adds unsupported judgments; C and D leave out required results.",
          ],
        ],
        "Use the result the notes establish, not a broader conclusion you can imagine.",
      ),
    ],
    checks: [
      q(
        "Notes:\n• Cedar Bridge is made of steel and spans 120 meters.\n• Willow Bridge is made of wood and spans 80 meters.\n• Both bridges cross the same river.",
        "The student wants to emphasize a similarity between the bridges. Which sentence meets the goal?",
        [
          [
            "Cedar Bridge is longer than Willow Bridge.",
            "This is a difference in length, not a similarity.",
          ],
          [
            "Cedar Bridge and Willow Bridge cross the same river.",
            "The shared river is an explicit similarity supported by the notes.",
          ],
          [
            "Willow Bridge is made of wood, whereas Cedar Bridge is made of steel.",
            "This contrasts materials instead of identifying a similarity.",
          ],
          [
            "Both bridges are made of steel.",
            "This would be a similarity, but it is inaccurate: Willow Bridge is wood.",
          ],
        ],
        1,
        "Check both the requested relationship and factual accuracy.",
      ),
      q(
        "Notes:\n• Botanist Noor Haddad studies drought-resistant plants.\n• Haddad found that Plant Q stores water in its thick leaves.\n• Plant Q can survive long dry periods.\n• Haddad published the finding in 2023.",
        "The student wants to introduce Haddad to an audience unfamiliar with her work. Which choice best meets the goal?",
        [
          [
            "The finding was published in 2023.",
            "This supplies a date without identifying Haddad or her work.",
          ],
          ["Plant Q has thick leaves.", "This fact does not introduce the researcher."],
          [
            "Haddad published it in 2023.",
            "An unexplained surname and it do not identify the researcher’s role or subject for an unfamiliar audience.",
          ],
          [
            "Botanist Noor Haddad studies drought-resistant plants and found that Plant Q stores water in its thick leaves.",
            "This identifies her role and research area and gives a concrete example of her work.",
          ],
        ],
        3,
        "What does an unfamiliar audience need to know about who she is and what she studies?",
      ),
    ],
    checklist: [
      "Read the goal before the notes.",
      "Choose facts that accomplish the named action and target.",
      "Check accuracy, audience needs, and unsupported additions.",
    ],
  },
  pacing: {
    target:
      "Use a flexible first pass and a specific review plan so one stalled question does not consume the module.",
    recognize:
      "This is a process lesson: apply it during timed practice, then adjust the plan from your own results.",
    sections: [
      {
        heading: "Budget for the module, not identical seconds per question",
        body: "A standard SAT Reading and Writing module has 27 questions and 32 minutes. That is about 71 seconds per question on average, but an average is not a deadline for every question. A direct agreement question may take much less time, while a dense evidence question may need more. Use timed practice to learn which questions are quick for you and where you stop making progress. A pacing plan must leave room to reach all the questions, not just solve the first difficult one perfectly.",
        example:
          "If you have 15 minutes left for 12 unanswered questions, the remaining average is 75 seconds each. Some must be quicker if one takes longer.",
      },
      {
        heading: "Move on with a useful flag",
        body: "When you are rereading without finding new evidence, stop and make your best supported provisional choice. Flag the question and move on. Before leaving, identify the unresolved issue: ‘Is the first clause complete?’ or ‘Does Text 2 reject the cause or the observation?’ A concrete question makes returning productive. A suggested practice guardrail is to consider moving on after roughly 75–90 seconds without progress, but adjust it to the remaining time and your own pace rather than treating it as an official rule.",
        example: "Useful flag: ‘Check the antecedent of its.’ Unhelpful flag: ‘This is hard.’",
      },
      {
        heading: "Review to resolve something specific",
        body: "On your second pass, prioritize unanswered questions and flags with a clear path to resolution. Use the remaining time to test a clause, locate evidence, or compare the final two choices. Change an answer when you find a specific reason, not just because you feel nervous. After timed practice, compare accuracy and time by skill. If grammar errors persist even when you are quick, learn the rule before trying to go faster. If accuracy is good but slow, practice recognition with small timed sets.",
        example:
          "A review change has a reason: ‘The subject is collection, not maps, so the verb must be singular.’",
      },
    ],
    method: [
      [
        "Start with a first-pass goal",
        "Reach every question while solving the ones whose rule or evidence you can identify.",
      ],
      [
        "Notice a stall",
        "Ask whether the last reread produced new information. If it did not, use a provisional answer and a focused flag.",
      ],
      [
        "Check remaining time against remaining work",
        "Recalculate a rough average at a natural checkpoint, without checking the clock after every item.",
      ],
      [
        "Review and diagnose",
        "Resolve specific flags during the module; after practice, identify whether your bottleneck is knowledge, recognition, or time management.",
      ],
    ],
    reference: [
      [
        "Official standard R&W module",
        "27 questions in 32 minutes.",
        "About 71 seconds per question on average.",
      ],
      [
        "First pass",
        "Collect clear answers and reach the whole module.",
        "Do not spend four minutes circling one uncertain choice.",
      ],
      [
        "Focused flag",
        "Name the unresolved rule or evidence issue.",
        "‘Which noun does this pronoun replace?’",
      ],
      [
        "Second pass",
        "Spend time where a specific check can help.",
        "Compare the final two options against a passage sentence.",
      ],
    ],
    traps: [
      [
        "Giving every question exactly 71 seconds",
        "Use the average for budgeting. Allow fast questions to create time for slower ones.",
      ],
      [
        "Changing answers without new evidence",
        "Recheck the rule or text. A feeling is not a stronger reason than your initial evidence.",
      ],
    ],
    worked: [
      w(
        "A stalled question with other work remaining",
        q(
          "You have six minutes left and five questions unanswered. You have spent ninety seconds on the current question and are rereading the same lines without identifying new evidence.",
          "What is the most useful next step?",
          [
            [
              "Keep rereading the same question until the timer expires.",
              "This prevents you from attempting the remaining questions without improving your reasoning.",
            ],
            [
              "Make a provisional choice, flag the exact uncertainty, and move on.",
              "This preserves a route back and gives you a chance to answer the remaining questions.",
            ],
            [
              "Change every previous answer immediately.",
              "The scenario provides no new evidence that previous answers are wrong.",
            ],
            [
              "Submit the module without attempting anything else.",
              "There is still time to attempt the remaining questions.",
            ],
          ],
          1,
          "What action preserves both a possible return and time for unanswered questions?",
        ),
        [
          [
            "Calculate the situation",
            "Six minutes for five unanswered questions is roughly 72 seconds per question, before any review.",
          ],
          [
            "Notice the stall",
            "Repeated reading is not generating evidence, so additional time currently has low value.",
          ],
          [
            "Keep a path forward",
            "B makes a provisional choice and a useful flag, then protects time for the other questions.",
          ],
        ],
        "Moving on is a planned step when reasoning stalls, not an abandonment of the question.",
      ),
      w(
        "A reason to change an answer",
        q(
          "During review, you return to an agreement question. You originally chose reveal in ‘The collection of maps ___ a route.’ You now identify collection as the subject.",
          "Which review action is justified?",
          [
            [
              "Keep reveal because maps is the nearest noun.",
              "Nearest-noun reasoning caused the original error; collection controls the verb.",
            ],
            [
              "Change the answer solely because it is option B.",
              "Answer-letter patterns are not grammatical evidence.",
            ],
            [
              "Change every answer containing a plural verb.",
              "Other sentences may have plural subjects; this evidence applies only to the current question.",
            ],
            [
              "Choose reveals because the singular subject collection requires a singular verb.",
              "This change has a specific grammatical reason supported by the sentence.",
            ],
          ],
          3,
          "What new rule-based evidence did review uncover?",
        ),
        [
          ["Identify the new evidence", "You have located the head noun collection."],
          ["Apply the rule", "Collection is singular; the present-tense main verb is reveals."],
          [
            "Change for a reason",
            "D fixes the identified error. It does not generalize the correction to unrelated questions.",
          ],
        ],
        "Good review replaces an unsupported choice with a better-supported one.",
      ),
    ],
    checks: [
      q(
        "You have fifteen minutes remaining and twelve unanswered questions. Several are familiar grammar items, while two are dense evidence questions.",
        "Which plan best uses the remaining time?",
        [
          [
            "Allow exactly seventy-five seconds for every item, regardless of difficulty.",
            "The average is a budget, not a rigid allocation; familiar items can leave time for denser ones.",
          ],
          [
            "Spend all fifteen minutes on the first dense evidence question.",
            "This leaves no opportunity to attempt the other questions.",
          ],
          [
            "Answer the familiar items efficiently, flag stalled items, and reserve time to revisit specific uncertainties.",
            "This flexible plan reaches more questions while directing review toward solvable issues.",
          ],
          [
            "Stop looking at the passage and choose answer letters randomly for every question.",
            "There is still time to use rules and evidence on many questions.",
          ],
        ],
        2,
        "How can faster items create time for slower ones without sacrificing reasoning?",
      ),
      q(
        "After a timed set, you notice that you answered agreement questions quickly but missed several because you followed the nearest noun.",
        "What should your next study session prioritize?",
        [
          [
            "Review finding the subject’s head noun, then practice that rule on fresh questions.",
            "The pattern indicates a knowledge or recognition issue; learning the subject rule addresses the actual cause.",
          ],
          [
            "Try to answer agreement questions even faster.",
            "Speed is already good; the underlying reasoning error would remain.",
          ],
          [
            "Avoid grammar questions in future exams.",
            "Avoidance does not improve the tested skill or provide a useful exam strategy.",
          ],
          [
            "Memorize the answer letters from the missed questions.",
            "Answer letters do not transfer to fresh questions; the rule does.",
          ],
        ],
        0,
        "Is your bottleneck time or the rule you are using?",
      ),
    ],
    checklist: [
      "Budget for the whole module with a flexible average.",
      "Flag a specific uncertainty when progress stalls.",
      "Change answers for evidence and study the actual error pattern.",
    ],
  },
};
