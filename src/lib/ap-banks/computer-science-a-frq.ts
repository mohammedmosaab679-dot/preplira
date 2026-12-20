import type { ApBank, ApFrqPart, ApFrqTemplate } from "../ap-forms";

const methods = "Selection and Iteration";
const design = "Class Creation";
const collections = "Data Collections";

function part(label: string, prompt: string, guide: string[], sample: string): ApFrqPart {
  return { label, prompt, guide: guide.map((g) => "1 point: " + g), sample };
}

/*
 * Four seeded families, one per form, following the revised CSA exam's 7/7/5/6-point
 * distribution. Each alternates between distinct coding specifications. Examples and
 * operational constraints are generated together; all scenarios are original.
 */
const methodTask: ApFrqTemplate = {
  id: "csa-frq-methods",
  skill: methods,
  make: (r) => {
    if (r.int(0, 2) === 0) {
      const max = r.int(5, 28),
        minimum = r.int(2, max - 1),
        prefix = r.pick(["XR", "BK", "TR", "LV", "MN"]);
      const first = r.int(100, 999),
        second = r.int(100, 999);
      return {
        skill: methods,
        title: "Methods and control structures — archive batches",
        intro: `An archive receives documents in batches. A batch takes at least one minute to scan. Batches taking strictly more than ${minimum} minutes are considered slow. The scanner stops when it has scanned a batch at or beyond ${max} elapsed minutes, or no batches remain. Archive labels contain exactly two hyphens separating three nonempty fields, such as "${prefix}-${first}-${second}".`,
        stimulus: {
          id: "csa-archive",
          title: "Archive class excerpt",
          mono: true,
          paragraphs: [
            `public class Archive {
    // Returns true if an unscanned batch remains.
    public boolean moreBatches() { /* implementation not shown */ }
    // Removes and scans the next batch, returning its time in minutes.
    // Precondition: moreBatches() is true.
    public int scanBatch() { /* implementation not shown */ }
    public int slowBatches() { /* part (a) */ }
    public String rearrange(String label) { /* part (b) */ }
}`,
          ],
        },
        parts: [
          part(
            "(a)",
            `Write slowBatches. Starting with zero elapsed minutes, scan batches as long as elapsed time is less than ${max} and more batches remain. Return the number of scanned batches that individually take more than ${minimum} minutes. Include the batch that reaches or exceeds the time limit if it qualifies. For example, if batch times are ${minimum}, ${max}, 1, the method returns 1 and leaves the third batch unscanned.`,
            [
              "Initializes the elapsed time and slow-batch count.",
              "Uses a loop testing both the elapsed-time limit and moreBatches() before scanning.",
              "Calls scanBatch() once for each iteration and adds the returned time to elapsed time.",
              "Tests the strict slow-batch threshold for each scanned batch, counts qualifying batches, and returns the count.",
            ],
            `public int slowBatches() {
    int elapsed = 0;
    int slow = 0;
    while (elapsed < ${max} && moreBatches()) {
        int time = scanBatch();
        elapsed += time;
        if (time > ${minimum}) slow++;
    }
    return slow;
}`,
          ),
          part(
            "(b)",
            `Write rearrange. Return a String containing the third, first, and second fields of label in that order separated by slashes. For example, rearrange("${prefix}-${first}-${second}") returns "${second}/${prefix}/${first}". Field lengths can vary.`,
            [
              "Locates the first hyphen using indexOf and extracts the first field.",
              "Locates the second separator within the remaining substring and extracts both remaining fields with valid bounds.",
              "Concatenates the third, first, and second fields in order separated by slashes and returns the result.",
            ],
            `public String rearrange(String label) {
    int first = label.indexOf("-");
    String left = label.substring(0, first);
    String rest = label.substring(first + 1);
    int second = rest.indexOf("-");
    String middle = rest.substring(0, second);
    String right = rest.substring(second + 1);
    return right + "/" + left + "/" + middle;
}`,
          ),
        ],
      };
    }
    if (r.int(0, 1) === 0) {
      const limit = r.int(8, 35),
        bonus = r.int(2, 9),
        size = r.int(2, 5),
        step = r.int(1, 3);
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const code = letters.slice(size, size + 2 * step + 5);
      const result = Array.from({ length: Math.ceil(code.length / step) }, (_, i) =>
        code.substring(i * step, i * step + 1),
      ).join("");
      return {
        skill: methods,
        title: "Methods and control structures — parcel inspection",
        intro: `A parcel station measures each parcel on a conveyor. A parcel earns its measured weight plus a bonus of ${bonus} credits if its weight is at least ${limit}. Processing a parcel removes it from the conveyor. Labels are nonempty strings containing only uppercase letters. The station samples every ${step} character position beginning with index 0 (when the step is 1, it samples every character).`,
        stimulus: {
          id: "csa-parcel",
          title: "ParcelStation class excerpt",
          mono: true,
          paragraphs: [
            `public class ParcelStation {
    // Returns true if a parcel is waiting.
    public boolean hasParcel() { /* implementation not shown */ }
    // Removes and returns the positive weight of the next parcel.
    // Precondition: hasParcel() is true.
    public int takeParcel() { /* implementation not shown */ }

    public int process(int maxParcels) { /* part (a) */ }
    public String sampleLabel(String label) { /* part (b) */ }
}`,
          ],
        },
        parts: [
          part(
            "(a)",
            `Write process. It must remove at most maxParcels parcels (maxParcels >= 0) and stop early if none remain. Return the total credits earned from the removed parcels. For example, with weights ${limit - 1}, ${limit}, ${limit + 1} waiting in that order, process(2) returns ${2 * limit - 1 + bonus} and leaves the third parcel untouched. Do not remove a parcel to test whether one exists.`,
            [
              "Initializes and maintains a total and a count or equivalent loop bound.",
              "Processes at most maxParcels and checks hasParcel() before each removal.",
              "Calls takeParcel() once per processed parcel and adds each returned weight.",
              `Adds exactly ${bonus} credits for every processed weight at least ${limit}; returns the accumulated total after processing.`,
            ],
            `public int process(int maxParcels) {
    int total = 0;
    for (int i = 0; i < maxParcels && hasParcel(); i++) {
        int weight = takeParcel();
        total += weight;
        if (weight >= ${limit}) total += ${bonus};
    }
    return total;
}`,
          ),
          part(
            "(b)",
            `Write sampleLabel, which returns a new string made of the characters at indices 0, ${step}, ${2 * step}, and so on while the index is within label. For example, sampleLabel("${code}") returns "${result}".`,
            [
              `Visits all required indices from zero in increments of ${step}, without going out of bounds.`,
              "Extracts each selected single character using substring with correct bounds.",
              "Accumulates characters in original order and returns the resulting String.",
            ],
            `public String sampleLabel(String label) {
    String result = "";
    for (int i = 0; i < label.length(); i += ${step}) {
        result += label.substring(i, i + 1);
    }
    return result;
}`,
          ),
        ],
      };
    }
    const goal = r.int(12, 55),
      attempts = r.int(3, 10),
      min = r.int(2, 5);
    const code = "A".repeat(min + 1) + "B".repeat(min - 1) + "C".repeat(min);
    return {
      skill: methods,
      title: "Methods and control structures — rehearsal tracker",
      intro: `At a rehearsal, a student practices musical phrases. Each attempt produces a nonnegative score. The goal is to accumulate at least ${goal} points in at most ${attempts} attempts. A separate notation string groups identical consecutive symbols; a run is useful if it contains at least ${min} symbols.`,
      stimulus: {
        id: "csa-rehearsal",
        title: "Rehearsal class excerpt",
        mono: true,
        paragraphs: [
          `public class Rehearsal {
    // Performs one attempt and returns its score.
    public int practice() { /* implementation not shown */ }

    public int reachGoal() { /* part (a) */ }
    public int countRuns(String notation) { /* part (b) */ }
}`,
        ],
      },
      parts: [
        part(
          "(a)",
          `Write reachGoal. Call practice no more than ${attempts} times, stopping as soon as the running total reaches or exceeds ${goal}. Return the number of attempts needed, or -1 if the goal is never reached. For example, if the scores begin ${goal - 3}, 2, 1, 8, the method returns 3 and does not make the fourth attempt.`,
          [
            "Initializes total and uses an attempt counter with the specified maximum.",
            "Calls practice() once in each attempted iteration and accumulates its score.",
            "Tests the cumulative score against the inclusive goal after each attempt and stops on success.",
            "Returns the actual number of attempts on success, and -1 only if all allowed attempts fail.",
          ],
          `public int reachGoal() {
    int total = 0;
    for (int attempt = 1; attempt <= ${attempts}; attempt++) {
        total += practice();
        if (total >= ${goal}) return attempt;
    }
    return -1;
}`,
        ),
        part(
          "(b)",
          `Write countRuns, which returns the number of maximal runs of identical consecutive characters of length at least ${min}. A maximal run ends at a different character or at the end of the string. The empty string has zero runs. For example, countRuns("${code}") returns 2.`,
          [
            "Uses String methods to compare adjacent characters safely, handling the empty string.",
            "Tracks the length of each maximal run and resets the length when the character changes.",
            `Counts each qualifying run (length at least ${min}) exactly once, including the final run, and returns the count.`,
          ],
          `public int countRuns(String notation) {
    if (notation.length() == 0) return 0;
    int count = 0;
    int run = 1;
    for (int i = 1; i < notation.length(); i++) {
        if (notation.substring(i, i + 1).equals(notation.substring(i - 1, i))) {
            run++;
        } else {
            if (run >= ${min}) count++;
            run = 1;
        }
    }
    if (run >= ${min}) count++;
    return count;
}`,
        ),
      ],
    };
  },
};

const classTask: ApFrqTemplate = {
  id: "csa-frq-class",
  skill: design,
  make: (r) => {
    if (r.int(0, 2) === 0) {
      const target = r.int(3, 20),
        factor = r.int(2, 9),
        points = r.int(1, target - 1);
      return {
        skill: design,
        title: "Class design — reading challenge",
        intro: `A reading challenge records a participant's name, total points initially zero, and consecutive successful reading days initially zero. A day is successful when pages read is at least ${target}. Each successful day increases the streak by one and earns points equal to ${factor} times the new streak length. A day below the target resets the streak to zero and earns no points. Pages read is nonnegative.`,
        stimulus: {
          id: "csa-reading",
          title: "Example interaction",
          table: {
            caption: "Sequential calls",
            headers: ["Statement", "Result or effect"],
            rows: [
              ['ReadingChallenge c = new ReadingChallenge("Mara");', "New challenge"],
              [`c.record(${target})`, String(factor)],
              [`c.record(${target + points})`, String(3 * factor)],
              [`c.record(${points})`, String(3 * factor)],
              [`c.record(${target})`, String(4 * factor)],
              ["c.summary()", `Mara:1:${4 * factor}`],
            ],
          },
        },
        parts: [
          part(
            "",
            "Write the entire ReadingChallenge class, including a constructor taking a participant name, a public int record(int pages) method that updates the streak and points and returns the total points after the day, and a public String summary() method that returns the name, streak, and total points separated by colons with no spaces. Assume arithmetic fits in int.",
            [
              "Declares the public ReadingChallenge class.",
              "Declares appropriate private instance variables for name, streak, and total points.",
              "Declares the constructor and initializes all required state.",
              "Declares record with the correct parameter and return type.",
              "Increments the streak on qualifying days and resets it on other days.",
              "Adds the correct points on qualifying days only and returns the accumulated total.",
              "Declares and implements summary in the required format using current instance state.",
            ],
            `public class ReadingChallenge {
    private String name;
    private int streak;
    private int total;
    public ReadingChallenge(String n) {
        name = n;
        streak = 0;
        total = 0;
    }
    public int record(int pages) {
        if (pages >= ${target}) {
            streak++;
            total += ${factor} * streak;
        } else {
            streak = 0;
        }
        return total;
    }
    public String summary() {
        return name + ":" + streak + ":" + total;
    }
}`,
          ),
        ],
      };
    }
    if (r.int(0, 1) === 0) {
      const initial = r.int(15, 65),
        fee = r.int(2, 9),
        use = r.int(1, initial - fee - 1);
      return {
        skill: design,
        title: "Class design — studio pass",
        intro: `A studio issues passes with a member name and an initial credit balance (nonnegative). Each reservation costs the requested number of credits plus a fixed service fee of ${fee}. A reservation succeeds only for a positive request and sufficient credit balance. The pass must maintain its own balance. No two passes share a balance.`,
        stimulus: {
          id: "csa-pass",
          title: "Example interaction",
          table: {
            caption: "Sequential statements",
            headers: ["Statement", "Result or effect"],
            rows: [
              [`StudioPass p = new StudioPass("Nia", ${initial});`, "New pass"],
              [`p.reserve(${use})`, "true"],
              ["p.summary()", `Nia:${initial - use - fee}`],
              [`p.reserve(${initial})`, "false"],
              ["p.summary()", `Nia:${initial - use - fee}`],
            ],
          },
        },
        parts: [
          part(
            "",
            "Write the entire StudioPass class. Include a constructor accepting the name and initial balance, a public boolean reserve(int credits) method that updates the balance only on a successful reservation, and a public String summary() method returning name, a colon, and the current balance with no spaces. Assume names contain no colons and all arithmetic fits in int.",
            [
              "Declares a public class named StudioPass.",
              "Declares private instance variables with appropriate String and int types.",
              "Declares the public constructor with the two parameters and initializes both instance fields.",
              "Declares the required reserve method with int parameter and boolean return type.",
              "Tests positivity and sufficient funds including the service fee.",
              "Deducts the complete reservation cost and returns true on success; returns false without state change otherwise.",
              "Declares and implements summary, returning the current name and balance in the specified format.",
            ],
            `public class StudioPass {
    private String name;
    private int balance;
    public StudioPass(String n, int credits) {
        name = n;
        balance = credits;
    }
    public boolean reserve(int credits) {
        if (credits <= 0 || credits + ${fee} > balance) return false;
        balance -= credits + ${fee};
        return true;
    }
    public String summary() {
        return name + ":" + balance;
    }
}`,
          ),
        ],
      };
    }
    const capacity = r.int(15, 80),
      first = r.int(2, capacity - 2),
      second = r.int(2, 20);
    return {
      skill: design,
      title: "Class design — workshop queue",
      intro: `A workshop uses a queue object that stores a nonempty workshop name, an integer capacity greater than zero, and a current number of registered participants, initially zero. Groups may register only if the entire group fits. If there are not enough places, no member of the group registers. A group size is always positive.`,
      stimulus: {
        id: "csa-workshop",
        title: "Example interaction",
        table: {
          caption: "Sequential calls",
          headers: ["Statement", "Result or effect"],
          rows: [
            [`Workshop w = new Workshop("Print", ${capacity});`, "New workshop"],
            [`w.register(${first})`, String(capacity - first)],
            [`w.register(${capacity - first + second})`, "-1"],
            ["w.status()", `Print ${first}/${capacity}`],
            [`w.register(${capacity - first})`, "0"],
            ["w.status()", `Print ${capacity}/${capacity}`],
          ],
        },
      },
      parts: [
        part(
          "",
          "Write the entire Workshop class with a constructor accepting name and capacity, a public int register(int groupSize) method returning the remaining places after a successful registration or -1 when the group does not fit, and a public String status() method giving the name, a space, the current registered count, a slash, and the capacity. Assume arithmetic fits in int.",
          [
            "Declares a public Workshop class.",
            "Declares private instance variables for the name, capacity, and registered count with appropriate types.",
            "Declares the constructor and initializes the name, capacity, and zero registrations.",
            "Declares register with the specified int parameter and return type.",
            "Correctly checks whether the entire group fits, accepting an exact fit.",
            "Updates the registered count only on success and returns remaining places, or returns -1 without mutation.",
            "Declares and implements status using the current instance state in the specified format.",
          ],
          `public class Workshop {
    private String name;
    private int capacity;
    private int registered;
    public Workshop(String n, int c) {
        name = n;
        capacity = c;
        registered = 0;
    }
    public int register(int groupSize) {
        if (groupSize > capacity - registered) return -1;
        registered += groupSize;
        return capacity - registered;
    }
    public String status() {
        return name + " " + registered + "/" + capacity;
    }
}`,
        ),
      ],
    };
  },
};
const listTask: ApFrqTemplate = {
  id: "csa-frq-list",
  skill: collections,
  make: (r) => {
    if (r.int(0, 2) === 0) {
      const base = r.int(3, 30),
        gap = r.int(2, 10),
        extra = r.int(1, 12);
      const a = base,
        b = base + gap - 1,
        c = b + gap + extra,
        d = c + gap - 1;
      return {
        skill: collections,
        title: "Data analysis with ArrayList — equipment logs",
        intro: `Equipment maintenance logs contain an increasing sequence of integer timestamps. Two consecutive retained timestamps must differ by at least ${gap}. Keeping the first timestamp, the system deletes each subsequent timestamp that is less than ${gap} later than the most recent retained one. The resulting list must remain in chronological order.`,
        stimulus: {
          id: "csa-equipment",
          title: "MaintenanceLog class excerpt",
          mono: true,
          paragraphs: [
            `public class MaintenanceLog {
    private ArrayList<Integer> times;
    public int consolidate() { /* to be implemented */ }
}`,
          ],
        },
        parts: [
          part(
            "",
            `Write consolidate, which modifies times in place as specified and returns the number of timestamps removed. For times = [${a}, ${b}, ${c}, ${d}], remove ${b} and ${d}, leaving [${a}, ${c}] and returning 2. The list may be empty and contains no null references. Differences fit within an int. The first timestamp, when present, is always retained.`,
            [
              "Initializes a counter and starts examination after the first timestamp.",
              "Compares the current timestamp to the immediately preceding retained timestamp using valid get calls.",
              `Identifies gaps strictly less than ${gap} as requiring removal.`,
              "Removes matching timestamps in place and reexamines the same index after removal; advances after retention.",
              "Returns the number of removals and handles lists having fewer than two entries.",
            ],
            `public int consolidate() {
    int removed = 0;
    int i = 1;
    while (i < times.size()) {
        if (times.get(i) - times.get(i - 1) < ${gap}) {
            times.remove(i);
            removed++;
        } else {
            i++;
        }
    }
    return removed;
}`,
          ),
        ],
      };
    }
    if (r.int(0, 1) === 0) {
      const min = r.int(4, 28),
        max = min + r.int(3, 20);
      return {
        skill: collections,
        title: "Data analysis with ArrayList — delivery routes",
        intro: `A dispatcher maintains an ArrayList of Route objects in departure order. A route should be canceled when its distance falls outside the inclusive interval ${min} to ${max} kilometers or when it is closed. Routes can share distances. The original list must be modified in place and the retained routes must stay in their original relative order.`,
        stimulus: {
          id: "csa-routes",
          title: "Class excerpts",
          mono: true,
          paragraphs: [
            `public class Route {
    public int distance() { /* implementation not shown */ }
    public boolean isClosed() { /* implementation not shown */ }
}
public class Dispatcher {
    private ArrayList<Route> routes;
    public int cancelRoutes() { /* to be implemented */ }
}`,
          ],
        },
        parts: [
          part(
            "",
            `Write cancelRoutes, which removes all routes that should be canceled and returns the number removed. For example, if distances and closed flags are (${min - 1}, false), (${min}, true), (${min}, false), (${max}, false), (${max + 1}, false) in that order, the method returns 3 and leaves the two open boundary routes. The list may be empty; it has no null elements. Do not replace the list or change any Route object.`,
            [
              "Initializes a removal counter and traverses the routes list using valid indices.",
              "Obtains the Route at the current index and calls its distance() and isClosed() methods.",
              `Identifies exactly the routes that are closed or have distance < ${min} or > ${max}.`,
              "Removes qualifying routes in place without skipping adjacent matches or changing the relative order of retained routes.",
              "Counts each removal exactly once and returns that count.",
            ],
            `public int cancelRoutes() {
    int removed = 0;
    for (int i = routes.size() - 1; i >= 0; i--) {
        Route route = routes.get(i);
        if (route.isClosed() || route.distance() < ${min} ||
                route.distance() > ${max}) {
            routes.remove(i);
            removed++;
        }
    }
    return removed;
}`,
          ),
        ],
      };
    }
    const low = r.int(2, 20),
      delta = r.int(2, 15),
      big = low + delta + r.int(1, 15);
    return {
      skill: collections,
      title: "Data analysis with ArrayList — sensor trends",
      intro: `A sensor stores integer readings in chronological order. A pair of consecutive readings represents a significant rise if the later reading exceeds the earlier reading by at least ${delta}. A new list should store the index of the later reading for every significant rise.`,
      stimulus: {
        id: "csa-sensor",
        title: "SensorLog class excerpt",
        mono: true,
        paragraphs: [
          `public class SensorLog {
    private ArrayList<Integer> readings;
    public ArrayList<Integer> riseIndices() { /* to be implemented */ }
}`,
        ],
      },
      parts: [
        part(
          "",
          `Write riseIndices. Return a newly constructed ArrayList<Integer> in increasing index order containing each index i >= 1 where readings.get(i) - readings.get(i - 1) >= ${delta}. Do not modify readings. If readings is [${low}, ${low + delta}, ${low + delta - 1}, ${big + delta}, ${big + delta}], return [1, 3]. If readings has fewer than two elements or no qualifying rise, return an empty list. All differences fit in int, and there are no null readings.`,
          [
            "Creates a new ArrayList<Integer> for the result.",
            "Traverses all adjacent pairs in increasing order without invalid indices.",
            "Retrieves both consecutive readings using get.",
            `Tests whether the later minus the earlier reading is at least ${delta}, and adds the later index exactly when the test succeeds.`,
            "Returns the newly constructed result in the required order without changing the readings list.",
          ],
          `public ArrayList<Integer> riseIndices() {
    ArrayList<Integer> result = new ArrayList<Integer>();
    for (int i = 1; i < readings.size(); i++) {
        if (readings.get(i) - readings.get(i - 1) >= ${delta}) {
            result.add(i);
        }
    }
    return result;
}`,
        ),
      ],
    };
  },
};

const gridTask: ApFrqTemplate = {
  id: "csa-frq-grid",
  skill: collections,
  make: (r) => {
    if (r.int(0, 2) === 0) {
      const limit = r.int(8, 45),
        low = r.int(1, limit - 3),
        adjustment = r.int(1, 7);
      const high = limit + r.int(1, 12);
      return {
        skill: collections,
        title: "2D array — workshop inventory",
        intro: `A rectangular nonempty inventory int[][] represents shelves as rows and bins as columns. A shelf qualifies for restocking when the sum of its counts before any restocking is strictly less than ${limit}. Each bin in a qualifying shelf then receives exactly ${adjustment} items. Counts are nonnegative, and all sums and updates fit within int.`,
        stimulus: {
          id: "csa-inventory",
          title: "Inventory class excerpt",
          mono: true,
          paragraphs: [
            `public class Inventory {
    private int[][] stock;
    public int restock() { /* to be implemented */ }
}

// Example stock before restock:
{ {${low}, 1, 1},
  {${high}, 0, 0},
  {0, ${limit}, 0} }`,
          ],
        },
        parts: [
          part(
            "",
            `Write restock, which updates every qualifying shelf as specified and returns the total number of items added. For the example above, only row zero qualifies, its new entries are {${low + adjustment}, ${1 + adjustment}, ${1 + adjustment}}, and restock returns ${3 * adjustment}. Rows with sums exactly equal to ${limit} remain untouched. Do not replace the stock array.`,
            [
              "Initializes a total added count and traverses every row.",
              "Resets a row subtotal before examining each shelf.",
              "Traverses the row and accumulates the sum of its original counts.",
              `Uses the original row sum and tests the strict threshold of ${limit}.`,
              `Traverses every bin in qualifying rows and increases each by exactly ${adjustment}, leaving other rows unchanged.`,
              "Accumulates the correct number of items added and returns the total after processing all rows.",
            ],
            `public int restock() {
    int added = 0;
    for (int r = 0; r < stock.length; r++) {
        int sum = 0;
        for (int c = 0; c < stock[r].length; c++) sum += stock[r][c];
        if (sum < ${limit}) {
            for (int c = 0; c < stock[r].length; c++) {
                stock[r][c] += ${adjustment};
                added += ${adjustment};
            }
        }
    }
    return added;
}`,
          ),
        ],
      };
    }
    if (r.int(0, 1) === 0) {
      const threshold = r.int(5, 40),
        a = r.int(1, threshold - 1),
        b = threshold + r.int(1, 12);
      return {
        skill: collections,
        title: "2D array — greenhouse ventilation",
        intro: `A greenhouse is represented by a rectangular int[][] containing sensor readings, with at least one row and one column. A horizontal neighboring pair consists of two cells in the same row at consecutive column indices. An alarm pair has both readings at least ${threshold}. Pairs overlap when three or more consecutive cells qualify; each adjacent pair is counted separately.`,
        stimulus: {
          id: "csa-greenhouse",
          title: "Greenhouse class excerpt",
          mono: true,
          paragraphs: [
            `public class Greenhouse {
    private int[][] readings;
    public int alarmPairs() { /* to be implemented */ }
}

// Example readings:
{ {${a}, ${threshold}, ${b}, ${threshold}},
  {${b}, ${a}, ${threshold}, ${a}},
  {${threshold}, ${b}, ${a}, ${threshold}} }`,
          ],
        },
        parts: [
          part(
            "",
            `Write alarmPairs, which returns the total number of horizontal alarm pairs in readings, without changing any entry. For the example shown, return 3. A grid with one column has no horizontal pairs. Count only pairs within a row.`,
            [
              "Initializes a counter to zero.",
              "Traverses every row of readings.",
              "Traverses all consecutive column pairs within each row without accessing beyond the last column.",
              "Accesses the two adjacent entries correctly using row and column indices.",
              `Increments once exactly when both readings are at least ${threshold}, including overlapping qualifying pairs.`,
              "Returns the final count after traversal without modifying readings.",
            ],
            `public int alarmPairs() {
    int count = 0;
    for (int r = 0; r < readings.length; r++) {
        for (int c = 0; c < readings[r].length - 1; c++) {
            if (readings[r][c] >= ${threshold} &&
                    readings[r][c + 1] >= ${threshold}) {
                count++;
            }
        }
    }
    return count;
}`,
          ),
        ],
      };
    }
    const capacity = r.int(6, 40),
      target = r.int(2, capacity - 1),
      n = r.int(1, target - 1);
    return {
      skill: collections,
      title: "2D array — theater seating",
      intro: `A theater stores open-seat counts in a rectangular int[][] with at least one row and one column. Each row represents a performance and each column a seating section with at most ${capacity} open seats. A performance can accommodate a tour group if the total number of open seats across all its sections is at least ${target}. A group may be split across sections. The theater wants the qualifying performance with the fewest total open seats, breaking ties by choosing the smaller row index.`,
      stimulus: {
        id: "csa-theater",
        title: "Theater class excerpt",
        mono: true,
        paragraphs: [
          `public class Theater {
    private int[][] openSeats;
    public int bestPerformance() { /* to be implemented */ }
}

// Example openSeats:
{ {${target}, ${n}, 0},
  {${n}, 0, 0},
  {0, ${target}, 0},
  {0, 0, ${target}} }`,
        ],
      },
      parts: [
        part(
          "",
          `Write bestPerformance, which returns the row index of the qualifying performance with the fewest total open seats, or -1 if no row qualifies. For the example shown the method returns 2, because rows 2 and 3 tie for the fewest qualifying seats. Do not modify openSeats. Assume every row sum fits in an int.`,
          [
            "Initializes a best row index to indicate that no qualifying row has been found.",
            "Traverses every row and initializes a new sum for each row.",
            "Traverses all columns safely and accumulates the correct sum using entries of the current row.",
            `Tests the row sum against the inclusive minimum of ${target}.`,
            "Maintains the smallest qualifying row sum and corresponding index, keeping the earliest index on a tie.",
            "Returns the selected row index or -1 when no row qualifies, without modifying the array.",
          ],
          `public int bestPerformance() {
    int best = -1;
    int bestSum = 0;
    for (int r = 0; r < openSeats.length; r++) {
        int sum = 0;
        for (int c = 0; c < openSeats[r].length; c++) {
            sum += openSeats[r][c];
        }
        if (sum >= ${target} && (best == -1 || sum < bestSum)) {
            best = r;
            bestSum = sum;
        }
    }
    return best;
}`,
        ),
      ],
    };
  },
};

export const COMPUTER_SCIENCE_A_FRQ: Partial<ApBank> = {
  frqTemplates: [methodTask, classTask, listTask, gridTask],
};
