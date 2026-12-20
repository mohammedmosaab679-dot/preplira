import type { ApBank, ApFrqTemplate, ApFrqPart, ApRandom } from "../ap-forms";

// Each independent practice reference models code a student could have included in a
// Personalized Project Reference. The three-point groups cover the written-response
// skills; the student's actual program and video are separate through-course artifacts.
const skill = "Create performance task";
const part = (label: string, prompt: string, criterion: string, sample: string): ApFrqPart => ({
  label,
  prompt,
  guide: ["1 point: " + criterion],
  sample,
});
const templates: ApFrqTemplate[] = [];
function project(
  id: string,
  title: string,
  make: (r: ApRandom) => { intro: string; code: string; parts: ApFrqPart[] },
) {
  templates.push({
    id: "csp-frq-" + id,
    skill,
    make: (r) => {
      const { intro, code, parts } = make(r);
      return {
        skill,
        title,
        intro,
        stimulus: {
          id: "csp-ref-" + id,
          title: "Practice project reference",
          mono: true,
          paragraphs: [code],
        },
        parts,
      };
    },
  });
}

project("garden", "Garden watering assistant", (r) => {
  const a = r.int(5, 20),
    b = r.int(35, 60),
    c = r.int(65, 90),
    threshold = r.int(21, 34);
  return {
    intro: `Written for Preplira practice. A student creates a garden assistant that recommends how many beds to water. A user enters a moisture cutoff. The stored moisture readings are [${a}, ${b}, ${c}]. Assume readings and cutoffs are percentages from 0 to 100.`,
    code: `moisture ← [${a}, ${b}, ${c}]
PROCEDURE dryBeds(limit) {
  count ← 0
  FOR EACH m IN moisture {
    IF (m < limit) {
      count ← count + 1
    }
  }
  RETURN(count)
}
cutoff ← INPUT()
DISPLAY(dryBeds(cutoff))`,
    parts: [
      part(
        "a",
        "Describe the relationship between a user input and a program output in the reference. Give a concrete example.",
        "Describes a cutoff supplied by the user and correctly relates it to the displayed count for a valid example.",
        `If the user enters ${threshold}, the procedure counts readings below that value and displays 1, recommending that one bed be watered.`,
      ),
      part(
        "b",
        "Explain how the selection inside the procedure contributes to the overall result. Describe one possible change to the conditional that would change the result for a boundary input.",
        "Explains the strict comparison and identifies a modification such as ≤ with a valid boundary example.",
        `The IF increases count only for readings below limit. Changing it to m ≤ limit would count the first bed when limit is ${a}; the original returns zero on that input.`,
      ),
      part(
        "c",
        "Explain how the list manages complexity when the garden adds more beds.",
        "Explains that a list plus traversal handles arbitrary numbers of readings without writing a separate variable or condition for each bed.",
        "The same FOR EACH loop will process each newly appended reading, avoiding a separate variable and IF statement for every additional bed.",
      ),
    ],
  };
});

project("library", "Library reading challenge", (r) => {
  const a = r.int(10, 30),
    b = r.int(35, 60),
    c = r.int(1, 9);
  return {
    intro: `Written for Preplira practice. A student designs a reading challenge program. The list contains minutes read on each of three days: [${a}, ${b}, ${c}]. A reader supplies a minimum daily target and the program reports how many days met it.`,
    code: `minutes ← [${a}, ${b}, ${c}]
PROCEDURE metGoal(goal) {
  days ← 0
  FOR EACH m IN minutes {
    IF (m ≥ goal) {
      days ← days + 1
    }
  }
  RETURN(days)
}
target ← INPUT()
DISPLAY(metGoal(target))`,
    parts: [
      part(
        "a",
        "Identify an intended user of the program and describe how its result could help that user make a decision.",
        "Identifies a reader or organizer and explains a decision using the number of days meeting the target.",
        "A reader participating in the challenge can enter a daily goal and use the number of successful days to decide whether to schedule more reading time.",
      ),
      part(
        "b",
        "Give two calls to metGoal that cause different paths through the IF statement. Explain the expected result of each call.",
        "Supplies two valid calls exhibiting different outcomes of the condition and correctly explains their results.",
        `metGoal(${c}) returns 3 because all three readings satisfy the condition. metGoal(${b + 1}) returns 0 because even the longest reading session is below the goal.`,
      ),
      part(
        "c",
        "Suppose the initialization days ← 0 were moved inside the FOR EACH block before the IF. Explain what incorrect result would appear for an input of " +
          c +
          ".",
        "Explains that each iteration resets the counter and the final reading alone determines the displayed result, with expected 3 and actual 1.",
        `The counter is reset each time so the previous successful days are lost. At target ${c}, all three should qualify, but only the last day's increment remains and 1 is displayed instead of 3.`,
      ),
    ],
  };
});

project("repair", "Repair cafe queue", (r) => {
  const a = r.int(10, 22),
    b = r.int(25, 34),
    c = r.int(40, 65),
    limit = a + b;
  return {
    intro: `Written for Preplira practice. A repair cafe keeps a queue of estimated repair times. The program reports how many repairs, starting from the head of the queue, fit within a volunteer's available time. Today's estimates are [${a}, ${b}, ${c}] minutes.`,
    code: `durations ← [${a}, ${b}, ${c}]
PROCEDURE fits(available) {
  used ← 0
  count ← 0
  FOR EACH d IN durations {
    IF (used + d > available) {
      RETURN(count)
    }
    used ← used + d
    count ← count + 1
  }
  RETURN(count)
}
time ← INPUT()
DISPLAY(fits(time))`,
    parts: [
      part(
        "a",
        "Describe the purpose of the procedure's parameter. Explain how its value influences execution.",
        "Connects available to the time budget and the decision to return early when the next job would exceed it.",
        "The parameter available sets the volunteer's maximum repair time. The procedure stops counting at the first job that would make the cumulative time exceed that budget.",
      ),
      part(
        "b",
        `Trace fits(${limit}). Describe the values of used and count immediately before the procedure returns, and state its result.`,
        "Correctly traces the two accepted jobs and the early return before the third.",
        `The first two jobs use ${a} + ${b} = ${limit} minutes and increase count to 2. The third job would exceed available, so used remains ${limit}, count remains 2, and the result is 2.`,
      ),
      part(
        "c",
        "Describe how to test whether the loop handles an empty durations list, including the expected result.",
        "Describes setting the list to empty and making a valid call whose expected result is zero because no iterations occur.",
        `Replace durations with an empty list and call fits(${limit}). The loop should be skipped and the final RETURN should produce zero, indicating no repairs fit because none are queued.`,
      ),
    ],
  };
});

project("trail", "Trail checkpoint planner", (r) => {
  const a = r.int(2, 9),
    b = r.int(12, 22),
    c = r.int(25, 40);
  return {
    intro: `Written for Preplira practice. A hiker enters the maximum length of a trail segment they are willing to walk. The program creates a list of suitable segment lengths from [${a}, ${b}, ${c}], in kilometres.`,
    code: `segments ← [${a}, ${b}, ${c}]
PROCEDURE suitable(maxLength) {
  result ← []
  FOR EACH s IN segments {
    IF (s ≤ maxLength) {
      APPEND(result, s)
    }
  }
  RETURN(result)
}
maximum ← INPUT()
DISPLAY(suitable(maximum))`,
    parts: [
      part(
        "a",
        "Describe the functionality of the program and identify one type of output a user could receive.",
        "Describes filtering the trail lengths based on the user's limit and identifies a possible list output.",
        `A hiker can enter ${b} and receive [${a}, ${b}], the segment lengths at or below the selected maximum.`,
      ),
      part(
        "b",
        "A second developer suggests replacing APPEND(result, s) with APPEND(result, maxLength). Explain the consequence for a call with the second stored segment as the argument.",
        "Identifies the incorrect repeated maximum instead of the qualifying stored lengths and gives a correct example.",
        `For suitable(${b}), the first two lengths qualify, but the modified program would append ${b} for both and return [${b}, ${b}] instead of [${a}, ${b}].`,
      ),
      part(
        "c",
        "Describe an algorithm, in ordinary language or pseudocode, that uses the returned list to calculate its total length. Address an empty returned list.",
        "Sets total to zero, traverses the returned list, accumulates lengths, and produces zero if empty.",
        "Initialize total to zero. For each segment in the returned list add its length to total. Return total after traversal; an empty list leaves the total at zero.",
      ),
    ],
  };
});

project("studio", "Studio material estimator", (r) => {
  const a = r.int(3, 9),
    b = r.int(12, 21),
    c = r.int(23, 40),
    extra = r.int(2, 7),
    cap = a + b;
  return {
    intro: `Written for Preplira practice. An art studio records the material units needed by three projects as [${a}, ${b}, ${c}]. A user enters available units, and the program estimates whether the studio can finish every project after reserving extra units for each.`,
    code: `needs ← [${a}, ${b}, ${c}]
PROCEDURE required(reserve) {
  total ← 0
  FOR EACH n IN needs {
    total ← total + n + reserve
  }
  RETURN(total)
}
available ← INPUT()
IF (available ≥ required(${extra})) {
  DISPLAY("Enough")
} ELSE {
  DISPLAY("Short")
}`,
    parts: [
      part(
        "a",
        "Explain how the program's output depends on the user input and the procedure call.",
        "Explains that available is compared with the sum including the per-project reserve, determining either output.",
        `The program totals all project needs plus ${extra} units for each of the three projects. It displays Enough if the entered supply is at least ${a + b + c + 3 * extra}, and otherwise displays Short.`,
      ),
      part(
        "b",
        "Describe a change to the list that would make the same input produce a different output, and give that input.",
        "Identifies a list change and a specific valid input crossing the computed threshold.",
        `Enter ${a + b + c + 3 * extra} units, which currently produces Enough. Append a new project needing ${cap} units; required now includes that project and its reserve, so the same input produces Short.`,
      ),
      part(
        "c",
        "Explain one way the procedure provides abstraction for callers other than the main block.",
        "Explains how callers can obtain required material for different reserve arguments without reproducing iteration and summation logic.",
        "A caller can pass a different reserve amount and receive the total without knowing the traversal or maintaining its own copy of the calculation.",
      ),
    ],
  };
});

project("market", "Market stock finder", (r) => {
  const a = r.int(2, 9),
    b = r.int(12, 26),
    c = r.int(30, 60);
  return {
    intro: `Written for Preplira practice. A student creates a program that alerts a vendor when a product has a small stock count. The stock list holds counts [${a}, ${b}, ${c}] in shelf order; the program reports the earliest shelf with a count below a user-selected threshold, or zero if none.`,
    code: `stock ← [${a}, ${b}, ${c}]
PROCEDURE firstLow(limit) {
  index ← 1
  FOR EACH quantity IN stock {
    IF (quantity < limit) {
      RETURN(index)
    }
    index ← index + 1
  }
  RETURN(0)
}
threshold ← INPUT()
DISPLAY(firstLow(threshold))`,
    parts: [
      part(
        "a",
        "Explain the significance of an output of 0 and give an input that produces that output.",
        "Connects 0 to no qualifying shelf and provides a limit no greater than the minimum count.",
        `An output of zero indicates no shelf has stock below the threshold. A limit of ${a} produces this output because even the smallest count equals rather than falls below the limit.`,
      ),
      part(
        "b",
        "Suppose a new count of 1 is inserted at the end of stock. Explain whether the result of firstLow for a limit equal to the second original count changes.",
        "Explains first match still occurs at original shelf 1 and early return prevents inspecting the appended count.",
        `firstLow(${b}) still returns 1 because the first original count ${a} is below ${b}. The procedure returns before reaching either the later original shelves or the appended count.`,
      ),
      part(
        "c",
        "Describe how to modify the procedure to return the number of low-stock shelves instead of the earliest shelf.",
        "Replaces the early return and index tracking with a counter initialized to zero, incremented for every match and returned after all elements.",
        "Initialize a counter to zero, traverse all stock entries without returning early, increment the counter whenever quantity is below limit, and return that counter after the loop.",
      ),
    ],
  };
});

project("pool", "Pool lane allocator", (r) => {
  const a = r.int(3, 9),
    b = r.int(10, 20),
    c = r.int(24, 40),
    cap = r.int(2, 8);
  return {
    intro: `Written for Preplira practice. A pool manager records [${a}, ${b}, ${c}] swimmers at three sessions. Each lane can accommodate ${cap} swimmers. The manager uses the program to count sessions whose swimmers can fit within a proposed number of lanes.`,
    code: `swimmers ← [${a}, ${b}, ${c}]
PROCEDURE canFit(lanes, perLane) {
  capacity ← lanes * perLane
  sessions ← 0
  FOR EACH size IN swimmers {
    IF (size ≤ capacity) {
      sessions ← sessions + 1
    }
  }
  RETURN(sessions)
}
lanes ← INPUT()
DISPLAY(canFit(lanes, ${cap}))`,
    parts: [
      part(
        "a",
        "Explain why canFit takes two parameters rather than storing both quantities as constants inside the procedure.",
        "Explains that parameters let callers vary lanes and per-lane capacity without changing procedure code.",
        "Different pool layouts can specify their own number of lanes and swimmers per lane, allowing the same procedure to calculate the number of sessions that fit without rewriting it.",
      ),
      part(
        "b",
        "Give two procedure calls with different inputs that return the same result. Explain why the results agree.",
        "Supplies two different valid parameter pairs with an equivalent capacity or equivalent qualifying set and explains that equivalence.",
        `canFit(2, ${cap}) and canFit(1, ${2 * cap}) both calculate a capacity of ${2 * cap}, so both count precisely the same sessions regardless of which factor is used as the lane count.`,
      ),
      part(
        "c",
        "Identify a potential incorrect output if the comparison were replaced with size < capacity and give a procedure call demonstrating it.",
        "Uses a capacity equal to a stored session size and explains that the strict comparison would omit that session.",
        `canFit(1, ${b}) should return 2, since the first two sessions fit. With size < capacity, the second session equals capacity and is excluded, so the procedure returns 1.`,
      ),
    ],
  };
});

project("energy", "Energy conservation monitor", (r) => {
  const a = r.int(15, 25),
    b = r.int(6, 12),
    c = r.int(28, 45),
    threshold = r.int(13, 14);
  return {
    intro: `Written for Preplira practice. A student records three daily energy readings [${a}, ${b}, ${c}] and writes a program calculating the total amount by which readings exceed a conservation target selected by the user.`,
    code: `readings ← [${a}, ${b}, ${c}]
PROCEDURE excess(target) {
  total ← 0
  FOR EACH reading IN readings {
    IF (reading > target) {
      total ← total + (reading - target)
    }
  }
  RETURN(total)
}
goal ← INPUT()
DISPLAY(excess(goal))`,
    parts: [
      part(
        "a",
        "Explain how the program's output could be used by the intended user.",
        "Connects the sum of amounts exceeding a target to monitoring unnecessary consumption or planning conservation.",
        "A household can choose a daily target and use the returned excess as a measure of consumption above that target across the observed days, helping plan conservation.",
      ),
      part(
        "b",
        `Determine the result of excess(${threshold}) and explain why one reading does not contribute.`,
        "Adds the excess of the eligible first and third readings only and excludes the smaller reading.",
        `The first and third readings exceed ${threshold}, giving (${a} − ${threshold}) + (${c} − ${threshold}) = ${a + c - 2 * threshold}. The second reading is below the target and adds nothing.`,
      ),
      part(
        "c",
        "Explain what would happen if the procedure used total ← total + reading instead of its current update. Include an example.",
        "Identifies that it would sum full qualifying readings instead of only excesses, using a valid example.",
        `At target ${threshold}, it would add the entire first and third readings and return ${a + c} instead of ${a + c - 2 * threshold}, overstating the amount above the target.`,
      ),
    ],
  };
});

export const COMPUTER_SCIENCE_PRINCIPLES_FRQ: Partial<ApBank> = { frqTemplates: templates };
