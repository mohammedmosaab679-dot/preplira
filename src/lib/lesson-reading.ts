import { q, w, type LessonContent } from "./lesson-types";

export const READING_LESSONS: Record<string, LessonContent> = {
  "words-in-context": {
    target: "Infer a word’s required meaning from the passage, then choose the most precise match.",
    recognize:
      "The question asks for a logical and precise word or for the meaning of a word as used in the text.",
    sections: [
      {
        heading: "Build the meaning before choosing the word",
        body: "Read the sentence with the blank and the surrounding explanation. Replace the blank with an ordinary phrase such as ‘careful’, ‘reject’, or ‘hard to notice’. A colon may introduce a definition or example; a contrast word may signal the opposite of an earlier description. Your prediction is a meaning requirement, not a guess about the exact vocabulary. If a choice sounds sophisticated but does not match that requirement, eliminate it.",
        example:
          "‘The process was ___: every measurement was checked three times.’ Prediction: careful and thorough.",
      },
      {
        heading: "Use direction, degree, and the exact clue",
        body: "Two choices can both be positive or negative but describe different qualities. A severe drought is intense; a prolonged drought lasts a long time. If the clue is damage rather than duration, severe is more precise. Also, negations matter: ‘not entirely reliable’ is not the same as ‘unreliable’. Match how strong the passage is. A writer calling evidence preliminary is reserving judgment, not necessarily dismissing it.",
        example:
          "A tiny change may be subtle; a confusing explanation may be obscure. Both can be hard to notice or understand, but they describe different problems.",
      },
      {
        heading: "A familiar word can have an unfamiliar sense",
        body: "For ‘as used in the text’ questions, do not pick the most common dictionary meaning automatically. A scientist can qualify a claim by adding limits; that does not mean the scientist becomes eligible for something. A study can yield results without physically surrendering. Substitute each candidate into the sentence and ask whether the intended action and relationship remain the same. You can use grammar and word parts to narrow choices, but the passage remains the deciding evidence.",
        example:
          "‘The researcher qualified her conclusion, noting that the sample was small.’ Here qualified means limited or made less absolute.",
      },
    ],
    method: [
      [
        "Read for a clue",
        "Look for a definition, example, contrast, cause, or repeated idea near the target word.",
      ],
      [
        "Predict in plain language",
        "Write or say the missing meaning without borrowing wording from the choices.",
      ],
      [
        "Test meaning and strength",
        "Check direction, degree, and connotation. A related word is not enough if it describes the wrong quality.",
      ],
      [
        "Substitute and justify",
        "Read the chosen word in the sentence and point to the exact phrase that supports it.",
      ],
    ],
    reference: [
      [
        "Rather than / instead",
        "Expect a contrast between the two actions.",
        "Rather than reject the idea, she defended it.",
      ],
      [
        "Colon + explanation",
        "The explanation often defines the missing quality.",
        "The notes were meticulous: every detail was recorded.",
      ],
      [
        "As used in the text",
        "Choose the local sense, not automatically the everyday one.",
        "Qualify a claim = add limits to it.",
      ],
      [
        "Degree of certainty",
        "Tentative, likely, and certain express different strengths.",
        "Preliminary evidence supports a tentative conclusion.",
      ],
    ],
    traps: [
      [
        "Choosing a word because its tone fits",
        "A negative word about duration does not necessarily fit a negative clue about intensity. Identify the precise quality.",
      ],
      [
        "Letting the answer choices create your interpretation",
        "Make a prediction first, then require each choice to satisfy it.",
      ],
    ],
    worked: [
      w(
        "Use the explanation after the colon",
        q(
          "The archivist’s description was ___: it identified even the smallest repairs and recorded the date of each one.",
          "Which word is most logical and precise?",
          [
            [
              "cursory",
              "Cursory means hasty or superficial, the opposite of documenting the smallest details.",
            ],
            [
              "meticulous",
              "Meticulous means very careful and detailed, matching the description of the records.",
            ],
            [
              "evasive",
              "Evasive suggests avoiding information; this description includes detailed information.",
            ],
            [
              "speculative",
              "Speculative concerns uncertain guesses, but the clue emphasizes careful documentation.",
            ],
          ],
          1,
          "Translate the explanation after the colon into one everyday adjective.",
        ),
        [
          [
            "Find the evidence",
            "‘Even the smallest repairs’ and the date of each repair show attention to detail.",
          ],
          ["Predict the meaning", "The blank should mean thorough or very careful."],
          [
            "Compare the quality",
            "B matches care and detail. A contradicts it; C and D describe different qualities.",
          ],
        ],
        "The passage’s explanation can be enough even if you do not know every distractor.",
      ),
      w(
        "An academic sense of a familiar word",
        q(
          "The biologist qualified her conclusion by noting that the results came from only one habitat.",
          "As used in the text, what does qualified most nearly mean?",
          [
            [
              "became eligible for",
              "This everyday sense does not describe adding a habitat limit to a conclusion.",
            ],
            [
              "proved completely",
              "Adding a limitation makes the claim less absolute, not conclusively proven.",
            ],
            [
              "repeated word for word",
              "The sentence describes adding a condition, not repeating the statement unchanged.",
            ],
            [
              "limited the scope of",
              "The one-habitat condition narrows how broadly the conclusion can apply.",
            ],
          ],
          3,
          "What effect does mentioning only one habitat have on the conclusion?",
        ),
        [
          [
            "Focus on the action",
            "The biologist adds a restriction about where the results came from.",
          ],
          ["Translate the verb", "She limits the conclusion’s reach rather than abandoning it."],
          [
            "Choose the local sense",
            "D matches this rhetorical action. A is another meaning of qualified, but it does not fit here.",
          ],
        ],
        "Context decides which dictionary sense is active.",
      ),
    ],
    checks: [
      q(
        "Rather than ___ the proposal, the committee defended its central idea and recommended that it be adopted.",
        "Which word best completes the contrast?",
        [
          [
            "repudiate",
            "Repudiate means reject; rather than sets rejection against defending and adopting.",
          ],
          [
            "endorse",
            "Endorse means support, so it repeats the action instead of creating the contrast.",
          ],
          [
            "publicize",
            "Publicizing concerns awareness, not the support-versus-rejection contrast.",
          ],
          ["implement", "Implementation is not the opposite of defending the proposal."],
        ],
        0,
        "What action contrasts with defending an idea?",
      ),
      q(
        "The difference between the two pigments was ___; even trained observers needed magnification to detect it.",
        "Which word is most precise?",
        [
          [
            "dramatic",
            "A dramatic difference would be obvious, contrary to the need for magnification.",
          ],
          ["irrelevant", "The passage concerns detectability, not whether the difference matters."],
          ["subtle", "Subtle means difficult to detect, which fits the need for magnification."],
          [
            "temporary",
            "Temporary concerns duration; the passage says nothing about how long the difference lasts.",
          ],
        ],
        2,
        "Is the clue about importance, duration, or how noticeable the difference is?",
      ),
    ],
    checklist: [
      "Predict the meaning in ordinary language.",
      "Check direction and the precise quality being described.",
      "Point to a passage clue for the chosen meaning.",
    ],
  },
  "main-idea-inference": {
    target: "State the passage’s central point and draw conclusions no stronger than its evidence.",
    recognize:
      "Main-idea questions ask what the whole text primarily conveys; inference questions ask what follows logically from it. Detail questions ask what the text explicitly says.",
    sections: [
      {
        heading: "Main idea is topic plus a claim",
        body: "‘Urban gardens’ is a topic, not a main idea. ‘Urban gardens can help residents obtain fresh food, but their success depends on local support’ makes a claim about that topic. Read the whole passage and notice how its details serve that claim. An example, method, or historical date may be true without being central. A good main-idea answer covers the passage’s important parts without importing a bigger issue that the passage never addresses.",
        example:
          "Topic: a restored mural. Main idea: restoring the mural revealed an earlier painting beneath it.",
      },
      {
        heading: "An inference must follow from the text",
        body: "An inference connects stated facts to a supported conclusion. It is not an interesting possibility or an outside fact you know. If a passage says a fabric stayed stronger than another fabric after washing, you may infer it performed better under those tested conditions. You cannot automatically conclude it is better for every use. Track limits such as in this trial, some, may, and under these conditions. Strong words such as always or proves need equally strong evidence.",
        example:
          "Observed: seedlings receiving more light were taller in one trial. Supported: greater light exposure was associated with taller seedlings in that trial.",
      },
      {
        heading: "Locate details and respect the author’s turns",
        body: "For an ‘according to the text’ question, identify the specific relationship named in the question and find where the passage states it. Do not substitute a related detail. For literary passages, look at the character’s action, feeling, and any change between the start and end. For arguments, words such as yet or however can move the emphasis from an initial belief to the author’s actual point. The first sentence is therefore not automatically the main idea.",
        example:
          "‘Critics expected the project to fail. Yet local volunteers kept it running.’ The emphasis shifts to the volunteers’ successful response.",
      },
    ],
    method: [
      [
        "Identify the task",
        "Decide whether you need the central point, a stated detail, or a supported inference.",
      ],
      [
        "Compress the passage",
        "For main idea, form one sentence with topic + claim. For inference, list the facts that matter to the question.",
      ],
      [
        "Match scope and strength",
        "Keep the same population, conditions, and degree of certainty. Reject a true detail that misses the main point.",
      ],
      [
        "Demand textual support",
        "Name the passage words that justify the answer and identify the unsupported addition in each competing choice.",
      ],
    ],
    reference: [
      [
        "Main idea",
        "Explains what the passage as a whole conveys.",
        "A restoration uncovered evidence of an earlier mural.",
      ],
      [
        "Detail",
        "Restates a specific fact accurately.",
        "The earlier mural was found beneath the blue paint.",
      ],
      [
        "Inference",
        "Connects evidence to a limited conclusion.",
        "The wall had been painted before the visible mural was made.",
      ],
      [
        "Scope check",
        "Keep the claim inside the tested setting.",
        "In this trial ≠ in every environment.",
      ],
      [
        "Strength check",
        "Do not turn possibility into certainty.",
        "May help ≠ always solves the problem.",
      ],
    ],
    traps: [
      [
        "Choosing a memorable detail as the main idea",
        "Ask why that detail is included. The answer should express the broader point it supports.",
      ],
      [
        "Turning an association into proof of a cause",
        "If the text reports a relationship, preserve that relationship unless it provides sufficient evidence for a causal conclusion.",
      ],
    ],
    worked: [
      w(
        "Cover the discovery and its significance",
        q(
          "During the restoration of a library mural, workers found traces of another painting beneath the visible surface. Archival photographs later showed that the hidden painting had decorated the room decades earlier. The restoration therefore revealed a part of the building’s artistic history that had been forgotten.",
          "Which choice best states the main idea?",
          [
            [
              "Restoring the mural uncovered a forgotten stage of the building’s artistic history.",
              "This covers the discovery, its confirmation, and the passage’s stated significance.",
            ],
            [
              "Archival photographs are always more useful than physical evidence.",
              "The passage uses both kinds of evidence and does not compare their value universally.",
            ],
            [
              "The library should replace all its existing murals.",
              "This recommendation does not appear in the text.",
            ],
            [
              "Workers found traces of paint beneath a mural.",
              "This is a true detail, but it omits the historical significance that the passage develops.",
            ],
          ],
          0,
          "Why does the author mention the photographs and the forgotten history, rather than stopping after the discovery?",
        ),
        [
          ["Name the topic", "A library mural’s restoration."],
          [
            "Identify the development",
            "The discovery and photographs establish an earlier, forgotten painting.",
          ],
          [
            "State the central point",
            "A combines the event with its significance. D only repeats one event; B and C add unsupported claims.",
          ],
        ],
        "The main idea explains what the details add up to.",
      ),
      w(
        "Keep an inference inside the study",
        q(
          "In a four-week trial, seedlings receiving six hours of light per day grew taller, on average, than seedlings receiving two hours. The researchers used the same type of seedling in both groups.",
          "Which conclusion is best supported?",
          [
            [
              "Every plant requires exactly six hours of light to survive.",
              "The trial does not study every plant, an exact requirement, or survival.",
            ],
            [
              "The seedlings receiving two hours of light did not grow at all.",
              "Shorter average growth does not mean no growth.",
            ],
            [
              "Greater light exposure was associated with taller seedlings in this trial.",
              "This preserves the reported relationship and the trial’s limited setting.",
            ],
            [
              "Watering frequency caused the difference in height.",
              "The text supplies no evidence about watering frequency.",
            ],
          ],
          2,
          "Keep the population, time period, and measured outcome exactly as stated.",
        ),
        [
          [
            "List the observations",
            "Same seedling type; two light exposures; six-hour group taller on average after four weeks.",
          ],
          [
            "Avoid unsupported additions",
            "No claim about all plants, death, zero growth, or watering is provided.",
          ],
          [
            "Choose the bounded conclusion",
            "C reports the observed association without inventing broader certainty.",
          ],
        ],
        "A modest answer can be stronger than an ambitious one because every part of it is supported.",
      ),
    ],
    checks: [
      q(
        "A poet initially describes a crowded station as overwhelming. As the poem continues, she notices a musician whose melody makes the waiting passengers smile, and the station begins to feel welcoming to her.",
        "Which choice best states the passage’s main idea?",
        [
          [
            "Public stations should prohibit live music.",
            "The musician has a positive effect; the text gives no argument for prohibition.",
          ],
          [
            "A musical encounter changes the speaker’s perception of a crowded station.",
            "This covers both the initial discomfort and the shift caused by the musician.",
          ],
          [
            "The musician is the most famous performer in the city.",
            "The passage says nothing about the performer’s fame.",
          ],
          [
            "The station contains many waiting passengers.",
            "This detail establishes the setting but misses the change in perception.",
          ],
        ],
        1,
        "What changes between the beginning and the end?",
      ),
      q(
        "A historian found letters showing that several merchants used the canal before its official opening. The letters do not indicate how frequently they used it.",
        "Which inference is best supported?",
        [
          [
            "Most merchants used the canal every day.",
            "Several merchants does not establish most, and the frequency is unknown.",
          ],
          [
            "The official opening never took place.",
            "The text refers to an opening and does not suggest it was canceled.",
          ],
          [
            "The letters explain why the canal was constructed.",
            "The passage reports evidence of use, not the reason for construction.",
          ],
          [
            "Some commercial use of the canal preceded its official opening.",
            "The merchants’ letters directly support use by some merchants before the opening.",
          ],
        ],
        3,
        "Preserve ‘several’ and ‘before’; do not invent a frequency.",
      ),
    ],
    checklist: [
      "Separate main idea, detail, and inference tasks.",
      "Match the passage’s population, conditions, and certainty.",
      "Reject additions you cannot support with the text.",
    ],
  },
  "command-of-evidence": {
    target: "Select evidence that directly tests a claim and use numerical evidence accurately.",
    recognize:
      "The question asks which finding supports or weakens a claim, which quotation illustrates an idea, or which statement is supported by a table or graph.",
    sections: [
      {
        heading: "Turn the claim into a specific test",
        body: "Write the claim as a relationship: the new coating reduces heat, the character feels isolated, or this plant attracts a particular pollinator. Supporting evidence should make that relationship more credible; weakening evidence should challenge it or reveal another explanation. A fact about the same topic is not automatically evidence for the claim. Ask: if this finding were true, would the claimed relationship be more or less convincing? For ‘if true’ questions, accept the proposed finding for the purpose of the task.",
        example:
          "Claim: the coating reduces heat. Useful evidence compares coated and uncoated surfaces under comparable conditions; a fact about the coating’s color alone may not test the claim.",
      },
      {
        heading: "Separate direct evidence from a related fact",
        body: "If a claim concerns a specific difference, look for evidence that compares the relevant groups or conditions. A result from only one group may not establish the difference. If the claim is causal, a competing explanation can weaken it: perhaps shaded surfaces, rather than the new coating, account for lower temperatures. Literary evidence works the same way: a quotation must demonstrate the stated feeling or behavior, not just mention the character.",
        example:
          "To illustrate isolation, a line about a character avoiding conversation is more direct than a line describing the character’s coat.",
      },
      {
        heading: "Read the labels before reading the values",
        body: "A table or graph has a population, a measured quantity, and units. Identify all three, then focus on the comparison the question requests. A higher percentage is not necessarily a higher count when group sizes differ. A difference is subtraction; a ratio is division. Do not claim a trend outside the displayed range, and do not turn an average into a statement about every individual. When a graph and passage appear together, the answer must satisfy both.",
        example:
          "A rise from 20% to 30% is 10 percentage points; the relative increase is 50% because 10 ÷ 20 = 0.5.",
      },
    ],
    method: [
      [
        "Underline the exact claim and task",
        "Identify the people or objects, the relationship, and whether you need support, weakening, or a numerical statement.",
      ],
      [
        "Predict useful evidence",
        "Describe what a relevant comparison, observation, or quotation would need to show.",
      ],
      [
        "Read evidence with its limits",
        "Check group, unit, time, average versus individual, and alternative explanations.",
      ],
      [
        "Connect evidence to claim",
        "Finish the sentence: ‘This supports/weakens the claim because…’. Reject evidence that merely shares the topic.",
      ],
    ],
    reference: [
      [
        "Supports",
        "Makes the stated relationship more credible.",
        "Coated surfaces stay cooler under comparable conditions.",
      ],
      [
        "Weakens",
        "Challenges the relationship or supplies a competing cause.",
        "Only the coated surfaces were placed in shade.",
      ],
      ["Difference", "Subtract values with the same units.", "17 cm − 8 cm = 9 cm."],
      [
        "Percentage versus count",
        "Check denominators before comparing totals.",
        "50% of 20 is less than 20% of 100.",
      ],
    ],
    traps: [
      [
        "Picking an interesting finding about the topic",
        "Relevance means it tests the specific claim. A pollinator’s geographic range does not show attraction to a particular plant.",
      ],
      [
        "Ignoring a qualifier or unit",
        "‘On average’ does not mean every seedling; cm does not mean a percentage; a graph’s sample does not mean all populations.",
      ],
    ],
    worked: [
      w(
        "Evidence that directly tests attraction",
        q(
          "A botanist claims that Plant A attracts a particular pollinator more strongly than nearby Plant B does.",
          "Which finding, if true, would most directly support the claim?",
          [
            [
              "Plant A grows beside a river.",
              "Location alone does not compare the pollinator’s attraction to A and B.",
            ],
            [
              "The pollinator lives on several continents.",
              "Geographic range does not show a preference between these plants.",
            ],
            [
              "Plant A has larger leaves than Plant B.",
              "Leaf size alone does not show which flowers the pollinator visits more often.",
            ],
            [
              "Under comparable conditions, the pollinator visits Plant A’s flowers more often than Plant B’s.",
              "This directly compares the relevant pollinator’s visits to the two plants while keeping conditions comparable.",
            ],
          ],
          3,
          "Which finding actually compares this pollinator’s response to the two plants?",
        ),
        [
          [
            "Specify the relationship",
            "Plant A should attract this pollinator more than Plant B does.",
          ],
          [
            "Predict an observation",
            "More visits to A than B under comparable conditions would support that preference.",
          ],
          [
            "Choose direct evidence",
            "D supplies the comparison. A, B, and C are related facts without the required response evidence.",
          ],
        ],
        "Evidence should test the claim’s relationship, not just mention its nouns.",
      ),
      w(
        "Read the quantity and perform the requested comparison",
        {
          ...q(
            "Researchers recorded the mean height of equal-sized seedling groups after four weeks.",
            "Which statement is supported by the table?",
            [
              [
                "Every seedling in the six-hour group was 17 cm tall.",
                "The table reports a mean, not the height of every seedling.",
              ],
              [
                "The six-hour group’s mean height was 9 cm greater than the two-hour group’s.",
                "17 cm minus 8 cm equals 9 cm; the statement correctly compares the group means.",
              ],
              [
                "The four-hour group had the lowest mean height.",
                "The two-hour group has the lowest mean, 8 cm.",
              ],
              [
                "All plant species require six hours of light.",
                "The table covers these seedling groups, not every species or a universal requirement.",
              ],
            ],
            1,
            "Check the heading ‘mean height’, then subtract the two relevant values.",
          ),
          table: {
            caption: "Mean seedling height after four weeks",
            columns: ["Daily light", "Mean height (cm)"],
            rows: [
              ["2 hours", "8"],
              ["4 hours", "12"],
              ["6 hours", "17"],
            ],
          },
        },
        [
          [
            "Read the labels",
            "The values are mean heights in centimeters, measured after four weeks.",
          ],
          [
            "Compute the comparison",
            "Six hours: 17 cm. Two hours: 8 cm. Difference: 17 − 8 = 9 cm.",
          ],
          [
            "Preserve the limits",
            "B keeps the unit and group-average scope. A confuses an average with every value; C misreads the table; D overgeneralizes.",
          ],
        ],
        "A correct numerical statement needs the right value, unit, comparison, and scope.",
      ),
    ],
    checks: [
      q(
        "A researcher claims a new roof coating caused lower indoor temperatures. Coated buildings were compared with uncoated buildings during the same week.",
        "Which finding, if true, would most weaken the causal claim?",
        [
          [
            "All coated buildings were heavily shaded by trees, while all uncoated buildings were in full sun.",
            "Unequal shade is a competing explanation for lower temperatures, so the comparison does not isolate the coating’s effect.",
          ],
          [
            "The coating was inexpensive to manufacture.",
            "Cost does not explain the temperature difference.",
          ],
          [
            "The buildings had doors and windows.",
            "This general fact does not identify a difference that challenges the coating’s role.",
          ],
          [
            "The researcher planned a second study.",
            "A planned study supplies no evidence about the cause of the observed difference.",
          ],
        ],
        0,
        "Which finding supplies another cause that differs between the groups?",
      ),
      {
        ...q(
          "A museum asked visitors whether they used the audio guide. The table reports each group’s size and usage rate.",
          "Which statement is supported?",
          [
            [
              "More morning visitors than afternoon visitors used the guide because 50% is greater than 20%.",
              "Percentages alone are insufficient: 50% of 20 is 10, while 20% of 100 is 20.",
            ],
            [
              "Exactly 70 visitors used the guide across both groups.",
              "Adding 50 and 20 adds percentage values, not visitor counts. The correct total is 30.",
            ],
            [
              "More afternoon visitors used the guide: 20, compared with 10 in the morning.",
              "Morning: 20 × 0.50 = 10. Afternoon: 100 × 0.20 = 20. The count comparison is correct.",
            ],
            [
              "Every afternoon visitor used the guide.",
              "Only 20% of afternoon visitors used it, not 100%.",
            ],
          ],
          2,
          "Turn each percentage into a count using that group’s size.",
        ),
        table: {
          caption: "Audio-guide use by visitor group",
          columns: ["Group", "Visitors", "Used guide"],
          rows: [
            ["Morning", "20", "50%"],
            ["Afternoon", "100", "20%"],
          ],
        },
      },
    ],
    checklist: [
      "Name the exact relationship the claim makes.",
      "Check whether evidence supports or weakens that relationship.",
      "Read labels, units, denominators, and limits before choosing.",
    ],
  },
  "text-purpose": {
    target: "Describe what the author is doing, rather than simply repeating what a sentence says.",
    recognize:
      "The question asks for the main purpose, the function of an underlined sentence, or the text’s overall structure.",
    sections: [
      {
        heading: "Content is what it says; function is what it does",
        body: "A sentence can give a date, but its function may be to establish background for a later argument. A study result can provide evidence, challenge a previous belief, or illustrate a limitation. Read the sentence before and after the target. Ask why the author placed this information here. If removing the sentence would eliminate the example supporting a claim, ‘provides an example’ is a better function description than ‘mentions a city’.",
        example:
          "Claim: some animals adapt quickly to cities. Next sentence: a bird changes its nesting behavior near roads. Function: illustrate the claim with an example.",
      },
      {
        heading: "Map the passage with action verbs",
        body: "For overall structure, label each part by its role: introduces a belief, presents a finding, explains a method, challenges an interpretation, or qualifies a conclusion. Then connect the labels in order. Do not assume every passage is trying to persuade. It may explain an unexpected result, describe a discovery, or compare two approaches. A structure answer must describe both the initial and later portions accurately.",
        example:
          "‘Some scholars believed X. A newly found letter indicates Y.’ Map: presents a belief → introduces evidence that challenges it.",
      },
      {
        heading: "Purpose answers need accurate scope",
        body: "Main purpose concerns the author’s overall aim. If the passage reports one discovery, an answer claiming it evaluates an entire field is too broad. If it discusses a drawback without rejecting an approach, ‘dismisses’ is too strong. Watch the verbs in answer choices: illustrate, contrast, explain, criticize, and qualify are not interchangeable. Main idea states the central claim; main purpose states what the author is trying to accomplish by conveying it.",
        example:
          "Main idea: a method has one important limitation. Main purpose: explain a limitation of that method.",
      },
    ],
    method: [
      [
        "Identify the level",
        "Are you explaining one sentence’s function, the sequence of the whole text, or the author’s overall aim?",
      ],
      [
        "Label the surrounding parts",
        "Use short action phrases such as claim, example, objection, evidence, or qualification.",
      ],
      [
        "Predict the rhetorical job",
        "Say ‘The author includes this to…’ or ‘The text first… then…’ before reading choices.",
      ],
      [
        "Verify every action verb",
        "Check the answer’s description against the passage; reject a choice whose verb exaggerates or whose second half is inaccurate.",
      ],
    ],
    reference: [
      [
        "Illustrates",
        "Gives a concrete instance of a general idea.",
        "A city bird’s behavior exemplifies adaptation.",
      ],
      [
        "Challenges",
        "Presents a reason to question a claim.",
        "New evidence conflicts with the earlier explanation.",
      ],
      [
        "Qualifies",
        "Adds a limit without necessarily rejecting the idea.",
        "The benefit occurs only under certain conditions.",
      ],
      [
        "Provides background",
        "Sets up the context for the main discussion.",
        "An opening date situates a later discovery.",
      ],
    ],
    traps: [
      [
        "Selecting an answer that repeats the sentence’s topic",
        "Ask what the sentence contributes to the reasoning, not only which object it mentions.",
      ],
      [
        "Matching only the first half of a structure answer",
        "Check the entire first…then… description. One accurate clause cannot rescue an inaccurate second clause.",
      ],
    ],
    worked: [
      w(
        "Find a sentence’s role in the argument",
        q(
          "Some urban animals adapt their behavior to human activity. For instance, a bird species nesting near roads sings more loudly during traffic peaks. Such adjustments can help animals communicate in noisy environments.",
          "What is the function of the sentence beginning ‘For instance’?",
          [
            [
              "It rejects the opening claim about adaptation.",
              "The bird’s changed behavior supports the opening claim rather than rejecting it.",
            ],
            [
              "It provides unrelated historical background.",
              "The bird example is directly relevant and is not historical background.",
            ],
            [
              "It gives a concrete example of the behavioral adaptation described in the first sentence.",
              "The specific change in birds’ song illustrates the opening general claim.",
            ],
            [
              "It proves that every animal benefits from traffic.",
              "The example concerns one species’ adjustment, not a universal benefit.",
            ],
          ],
          2,
          "Read the general claim before the example and the explanation after it.",
        ),
        [
          ["Label the opening", "A general claim: some urban animals adapt their behavior."],
          ["Label the target", "A specific case: birds sing more loudly at noisy times."],
          [
            "State the relationship",
            "The case illustrates the general claim, making C the accurate function description.",
          ],
        ],
        "An example’s purpose comes from the claim it illustrates.",
      ),
      w(
        "Map the whole text in order",
        q(
          "For years, scholars believed that the workshop closed before 1900. A recently discovered invoice, however, records a sale from the workshop in 1904. The invoice suggests that the established closing date should be reconsidered.",
          "Which choice best describes the text’s structure?",
          [
            [
              "It presents an accepted belief, then introduces evidence that calls that belief into question.",
              "The old closing date is presented first; the later invoice challenges it.",
            ],
            [
              "It lists several workshop owners and compares their businesses.",
              "No owners or comparison of businesses appears.",
            ],
            [
              "It describes a research method and then argues that all historical records are unreliable.",
              "The text neither describes a method nor rejects all historical records.",
            ],
            [
              "It gives evidence for a closing date and then confirms that date unchanged.",
              "The later invoice challenges the old date rather than confirming it.",
            ],
          ],
          0,
          "What does however signal about the invoice’s relationship to the accepted date?",
        ),
        [
          ["Map part one", "An established belief: the workshop closed before 1900."],
          ["Map part two", "An invoice dated 1904 conflicts with that belief."],
          [
            "Map the conclusion",
            "The author suggests reconsideration. A captures the sequence without exaggerating it.",
          ],
        ],
        "Use the passage’s turn to identify the relationship between its parts.",
      ),
    ],
    checks: [
      q(
        "A new sensor detects tiny temperature changes. Its measurements are useful in controlled laboratories, but outdoor wind can distort its readings. Researchers therefore recommend using it indoors until the distortion can be corrected.",
        "What is the main purpose of the text?",
        [
          [
            "To dismiss all temperature sensors as ineffective",
            "The text acknowledges this sensor’s usefulness in laboratories and does not address all sensors.",
          ],
          [
            "To explain a limitation of a sensor and the resulting recommendation for its use",
            "The outdoor distortion leads directly to the recommendation to use the sensor indoors.",
          ],
          [
            "To compare the manufacturing costs of two sensors",
            "No manufacturing costs or second sensor are discussed.",
          ],
          [
            "To argue that laboratories should move outdoors",
            "The recommendation is to use the sensor indoors, the opposite of this claim.",
          ],
        ],
        1,
        "Connect the limitation to the recommendation in the final sentence.",
      ),
      q(
        "The first version of the model correctly predicts average rainfall. It does not, however, predict rare storms accurately. The research team is now revising the model to account for those events.",
        "What does the second sentence do in the text?",
        [
          [
            "Provides an example of a successful storm prediction",
            "It describes an inaccurate kind of prediction, not a successful example.",
          ],
          [
            "Introduces an unrelated topic",
            "Rare storms are directly relevant to the model’s predictive limits.",
          ],
          [
            "Contradicts the existence of the model",
            "The model exists; the sentence identifies a limitation in its performance.",
          ],
          [
            "Qualifies the model’s success by identifying a type of event it handles poorly",
            "The model succeeds for averages but struggles with rare storms, so this sentence limits the earlier success claim.",
          ],
        ],
        3,
        "Does the sentence reject all success or add a specific limitation?",
      ),
    ],
    checklist: [
      "Distinguish a sentence’s content from its role.",
      "Map the whole passage with action verbs.",
      "Check the scope and strength of every description.",
    ],
  },
  "cross-text": {
    target:
      "Identify how two authors’ precise claims relate and predict a response grounded in both texts.",
    recognize:
      "You receive Text 1 and Text 2 and must explain agreement, disagreement, or how one author would respond to the other.",
    sections: [
      {
        heading: "Summarize each claim before comparing",
        body: "Read each text separately and write a short claim with its limits. ‘Gardens solve food access’ and ‘gardens can help food access when water is available’ are different claims. Do not compare isolated keywords or tone. Both authors can mention gardens while disagreeing about what gardens accomplish. Record any supporting reason that explains the position, because a response question may depend on that reasoning.",
        example:
          "Text 1: gardens can improve food access. Text 2: gardens can help, but reliable water is necessary. Relationship: qualified agreement.",
      },
      {
        heading: "Disagreement has a specific target",
        body: "If Text 2 disagrees, identify exactly which claim it disputes. It may accept the observation but reject the cause, accept a benefit but limit its scope, or offer a different explanation for the same evidence. Words such as always versus sometimes can be the entire conflict. A qualification is not a total rejection. Also, discussing a different aspect of a topic does not automatically create disagreement.",
        example:
          "Both authors accept that a painting changed color. One attributes the change to fading; the other attributes it to a deliberate restoration.",
      },
      {
        heading: "A response must sound like the responding author’s reasoning",
        body: "For ‘How would the author of Text 2 respond?’ questions, use Text 2 as the authority on the response and Text 1 to identify the target. A choice can accurately repeat Text 1 while still failing the task. Do not invent a recommendation, accuse an author of a belief they never state, or make a qualified response absolute. Combine the respondent’s position with the specific claim under discussion.",
        example:
          "If Text 2 says benefits depend on water access, it would challenge an unconditional claim of success by pointing out that requirement.",
      },
    ],
    method: [
      [
        "Write claim 1 and claim 2",
        "Include each author’s certainty, condition, and explanation in a one-sentence summary.",
      ],
      [
        "Find the shared issue",
        "Locate the exact claim, observation, or cause both texts address.",
      ],
      [
        "Name the relationship",
        "Agreement, qualification, contradiction, or an alternative explanation. Say what is agreed on and what is disputed.",
      ],
      [
        "Check both texts against the answer",
        "Every part of the selected response must be grounded in the responding author and relevant to the target claim.",
      ],
    ],
    reference: [
      [
        "Agreement",
        "Both endorse the same specific claim.",
        "Both consider the discovery important.",
      ],
      [
        "Qualification",
        "One accepts a claim only within limits.",
        "It helps, but only with reliable water.",
      ],
      [
        "Contradiction",
        "The claims cannot both hold in the stated setting.",
        "Always succeeds versus sometimes fails.",
      ],
      [
        "Alternative explanation",
        "Both accept an observation but differ on its cause.",
        "Color change caused by fading versus restoration.",
      ],
    ],
    traps: [
      [
        "Calling any difference a disagreement",
        "Check whether the texts make incompatible claims about the same issue; different focus alone is insufficient.",
      ],
      [
        "Answering from only one text",
        "Use both summaries. The response must reflect one author’s reasoning about the other author’s claim.",
      ],
    ],
    worked: [
      w(
        "Agreement with a condition",
        q(
          "Text 1: Urban gardens can improve neighborhood access to fresh food.\n\nText 2: Gardens can provide fresh food, but they cannot remain productive without reliable access to water.",
          "How does Text 2 relate to Text 1?",
          [
            [
              "It rejects every possible benefit of gardens.",
              "Text 2 explicitly accepts that gardens can provide food.",
            ],
            [
              "It adds a practical condition to the benefit described in Text 1.",
              "Text 2 accepts the possible benefit and limits sustained productivity with a water requirement.",
            ],
            [
              "It argues that gardens always produce enough food for every resident.",
              "Text 2 makes no universal claim about sufficient food for every resident.",
            ],
            [
              "It changes the topic to international food trade.",
              "Text 2 continues to discuss gardens and their productivity.",
            ],
          ],
          1,
          "Does Text 2 deny the benefit, or state what is needed for it?",
        ),
        [
          ["Summarize Text 1", "Gardens can improve access to food."],
          ["Summarize Text 2", "Gardens can provide food if reliable water is available."],
          [
            "Compare the limits",
            "The texts share a possible benefit; Text 2 adds a requirement. B describes that qualification.",
          ],
        ],
        "A ‘but’ can introduce a limit without canceling the entire preceding claim.",
      ),
      w(
        "Same observation, competing explanations",
        q(
          "Text 1: A mural’s colors are brighter in its center than at its edges. This pattern probably resulted from greater sunlight exposure at the edges.\n\nText 2: Records show that only the center of the mural was repainted during a recent restoration, and testing found no difference in sunlight exposure across the surface.",
          "How would the author of Text 2 most likely respond to Text 1’s explanation?",
          [
            [
              "By denying that the center is brighter than the edges",
              "Text 2 challenges the cause, not the reported color difference.",
            ],
            [
              "By asserting that sunlight always improves painted colors",
              "Text 2 makes no universal claim about sunlight’s effect.",
            ],
            [
              "By recommending that the mural be destroyed",
              "No recommendation of destruction appears in either text.",
            ],
            [
              "By suggesting that selective repainting better explains the difference than unequal sunlight does",
              "The restoration record supplies an alternative cause, and equal exposure challenges the sunlight explanation.",
            ],
          ],
          3,
          "Separate the observed color difference from the proposed cause.",
        ),
        [
          ["Identify the observation", "The center is brighter than the edges."],
          [
            "Identify the conflict",
            "Text 1 proposes unequal sun exposure; Text 2 reports equal exposure and repainting only in the center.",
          ],
          [
            "Predict the response",
            "Text 2 would favor selective repainting over the proposed sunlight cause, as D states.",
          ],
        ],
        "Authors can agree on what happened while disagreeing about why.",
      ),
    ],
    checks: [
      q(
        "Text 1: Remote work improves productivity for all employees.\n\nText 2: Remote work can help employees whose tasks require sustained concentration, but it may hinder employees whose work depends on frequent in-person coordination.",
        "What would the author of Text 2 most likely challenge?",
        [
          [
            "The universal scope of Text 1’s productivity claim",
            "Text 2 describes benefits for some task types and possible drawbacks for others, challenging for all employees.",
          ],
          [
            "The possibility that any employee benefits",
            "Text 2 explicitly allows benefits for concentration-heavy tasks.",
          ],
          [
            "The existence of tasks requiring concentration",
            "Text 2 uses these tasks to explain a potential benefit.",
          ],
          [
            "The need for any form of communication",
            "Text 2 discusses in-person coordination but does not reject communication.",
          ],
        ],
        0,
        "Pay attention to ‘all’ in Text 1 and the two task types in Text 2.",
      ),
      q(
        "Text 1: A newly found letter indicates that the composer planned a second opera.\n\nText 2: The letter does suggest a plan for a second opera, but no surviving draft establishes that the composer began writing it.",
        "Which statement best describes the relationship?",
        [
          [
            "Text 2 denies that the letter exists.",
            "Text 2 accepts the letter and its suggestion of a plan.",
          ],
          [
            "Text 2 proves that the second opera was completed.",
            "No surviving draft establishes even the beginning of composition.",
          ],
          [
            "Text 2 accepts the evidence of a plan while limiting what can be inferred about actual composition.",
            "Both accept a plan; Text 2 distinguishes planning from evidence of writing.",
          ],
          [
            "The texts concern two unrelated composers.",
            "Both texts address the same letter and composer.",
          ],
        ],
        2,
        "Is planning an opera the same as starting to compose it?",
      ),
    ],
    checklist: [
      "Summarize each claim with its limits.",
      "Separate shared observations from disputed explanations.",
      "Ground the response in both texts without adding a new claim.",
    ],
  },
};
