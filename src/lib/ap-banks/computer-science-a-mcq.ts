import type { ApBank, ApMcqTemplate } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

const objects = "Using Objects and Methods";
const control = "Selection and Iteration";
const classes = "Class Creation";
const data = "Data Collections";
type Row = [prompt: string, key: string, w1: string, w2: string, w3: string, explanation: string];

function set(id: string, skill: string, code: string, rows: Row[]) {
  const passage: TrackPassage = {
    id: "csa-set-" + id,
    title: "Java stimulus",
    mono: true,
    paragraphs: [code],
  };
  return rows.map(([prompt, key, w1, w2, w3, explanation], i) => ({
    id: "csa-w-" + id + "-" + i,
    skill,
    prompt,
    choices: [key, w1, w2, w3],
    answer: 0,
    explanation,
    passage,
  }));
}

const written: ApBank["mcq"] = [
  ...set(
    "strings",
    objects,
    `String a = "starlight";
String b = a.substring(1, 5);
a.substring(4);
String c = b + a.substring(8);`,
    [
      [
        "What is c?",
        "tarlt",
        "start",
        "tarlight",
        "tarlght",
        "The substring from index one through four is tarl; index eight contributes t. The discarded substring leaves a unchanged.",
      ],
      [
        "Which expression evaluates to true?",
        "a.length() == 9",
        'b.equals("star")',
        "a.equals(b)",
        "b.length() == a.length()",
        "The original nine-character String is immutable. The substring call does not change its length or content.",
      ],
    ],
  ),
  ...set(
    "arithmetic",
    objects,
    `int count = 17;
int groups = 5;
double x = count / groups;
double y = (double) count / groups;`,
    [
      [
        "What are x and y, respectively?",
        "3.0, 3.4",
        "3.4, 3.4",
        "3.0, 3.0",
        "4.0, 3.4",
        "Integer division truncates before assignment to x; casting the numerator before division produces the fractional quotient.",
      ],
      [
        "Which expression gives the number left after making as many complete groups as possible?",
        "count % groups",
        "count / groups",
        "groups % count",
        "count - groups",
        "The remainder operator gives the ungrouped items after integer division; the quotient counts complete groups.",
      ],
    ],
  ),
  ...set(
    "random",
    objects,
    `int x = (int)(Math.random() * 8) + 3;
int y = (int)(Math.random() * 4) + 1;`,
    [
      [
        "What is the largest possible value of x - y?",
        "9",
        "10",
        "11",
        "6",
        "The greatest x is ten and smallest y is one; Math.random never returns exactly one.",
      ],
      [
        "Which replacement makes y uniformly distributed over the even integers 2 through 8?",
        "2 * ((int)(Math.random() * 4) + 1)",
        "(int)(Math.random() * 8) + 2",
        "(int)(Math.random() * 4) * 2",
        "2 * (int)(Math.random() * 5)",
        "Scaling the integers one through four by two gives exactly the desired four equally likely values.",
      ],
    ],
  ),
  ...set(
    "calls",
    objects,
    `public static int fee(int n, int rate) {
    return n * rate + 2;
}
public static double fee(double n, int rate) {
    return n * rate;
}`,
    [
      [
        "Within the same class, what does fee(3, 4) return?",
        "14",
        "12.0",
        "12",
        "14.0",
        "Both arguments are ints, so the integer overload is selected and the additional two is included.",
      ],
      [
        "Which call selects the method with a double return type?",
        "fee(3.0, 4)",
        "fee(3, 4)",
        "fee(3, (int) 4.5)",
        "fee((int) 3.0, 4)",
        "The double first argument selects the second signature because it cannot implicitly narrow to an int.",
      ],
    ],
  ),
  ...set(
    "shortcircuit",
    control,
    `int n = 0;
int total = 12;
boolean permitted = n != 0 && total / n > 2;
boolean denied = n == 0 || total / n < 2;`,
    [
      [
        "What happens when the code executes?",
        "Both assignments succeed, with permitted false and denied true.",
        "The first assignment throws an arithmetic exception.",
        "The second assignment throws an arithmetic exception.",
        "Both assignments throw an arithmetic exception.",
        "Short-circuit evaluation skips the right operand in both expressions because the left operands already determine their results.",
      ],
      [
        "Which expression is equivalent to !permitted for all n and total?",
        "n == 0 || total / n <= 2",
        "n == 0 && total / n <= 2",
        "n != 0 || total / n <= 2",
        "n != 0 && total / n >= 2",
        "De Morgan's law changes conjunction to disjunction and negates each comparison while preserving protection against division by zero.",
      ],
    ],
  ),
  ...set(
    "loop",
    control,
    `int sum = 0;
for (int i = 1; i < 9; i += 2) {
    if (i % 3 == 0) sum -= i;
    else sum += i;
}`,
    [
      [
        "What is sum after the loop?",
        "10",
        "16",
        "13",
        "6",
        "The loop adds one, subtracts three, and adds five and seven; nine is excluded by the strict bound.",
      ],
      [
        "Which change includes 9 while keeping all earlier iterations?",
        "Replace i < 9 with i <= 9.",
        "Replace i += 2 with i++.",
        "Replace i = 1 with i = 0.",
        "Replace i % 3 == 0 with i % 3 != 0.",
        "An inclusive upper bound adds precisely the iteration with i equal to nine without changing the earlier sequence.",
      ],
    ],
  ),
  ...set(
    "nested",
    control,
    `int count = 0;
for (int i = 0; i < 4; i++) {
    for (int j = i + 1; j < 4; j++) count++;
}`,
    [
      [
        "What is count at the end?",
        "6",
        "16",
        "10",
        "4",
        "The inner loop executes three, two, one, and zero times, respectively; it never pairs an index with itself.",
      ],
      [
        "Which statement describes the pairs (i, j) visited?",
        "Each pair with 0 <= i < j < 4 occurs once.",
        "Each pair with 0 <= i <= j < 4 occurs once.",
        "Every pair of distinct indices occurs in both possible orders.",
        "Only adjacent indices are paired, in increasing order.",
        "The inner loop starts one above i and runs to three, covering all unordered pairs exactly once.",
      ],
    ],
  ),
  ...set(
    "boundary",
    control,
    `public static String level(int n) {
    if (n >= 80) return "high";
    if (n > 50) return "mid";
    return "low";
}`,
    [
      [
        "The specification requires 50 through 79 inclusive to be mid. Which input reveals an error?",
        "50",
        "49",
        "79",
        "80",
        "Fifty fails the strict greater-than comparison and falls through to low, contrary to the inclusive specification.",
      ],
      [
        "Which modification corrects the error without changing any already correct result?",
        "Change n > 50 to n >= 50.",
        "Change n >= 80 to n > 80.",
        "Change n > 50 to n >= 49.",
        'Move return "low" before the second if statement.',
        "Including fifty in the second condition fixes the boundary case while preserving the other two classification ranges.",
      ],
    ],
  ),
  ...set(
    "digits",
    control,
    `int n = 53024;
int result = 0;
while (n > 0) {
    result = 10 * result + n % 10;
    n /= 10;
}`,
    [
      [
        "What is result after execution?",
        "42035",
        "53024",
        "4235",
        "5302",
        "Remainders extract digits from right to left; multiplying the accumulator by ten retains the internal zero.",
      ],
      [
        "For positive integers whose reversal fits in an int, which property holds?",
        "Any trailing zeros in the original number are lost because they would become leading zeros in the reversal.",
        "The result always has the same number of digits as n initially.",
        "Each iteration removes the leftmost digit of n.",
        "The result is always greater than or equal to the original number.",
        "A first extracted zero contributes nothing to the initial accumulator; subsequent digits become the leading digits of the reversal.",
      ],
    ],
  ),
  ...set(
    "stringloop",
    control,
    `String word = "balloon";
String out = "";
for (int i = 1; i < word.length(); i++) {
    if (!word.substring(i, i + 1).equals(word.substring(i - 1, i)))
        out += word.substring(i, i + 1);
}`,
    [
      [
        "What is out after the loop?",
        "alon",
        "balon",
        "alloon",
        "lo",
        "The loop skips the initial character and appends only characters differing from their immediate predecessor, omitting repeated l and o.",
      ],
      [
        "Which initialization also preserves the first character of any nonempty word?",
        "String out = word.substring(0, 1);",
        "String out = word.substring(1, 2);",
        "String out = word.substring(0, word.length());",
        "String out = word.substring(word.length() - 1);",
        "Starting with the first character preserves it, and the existing loop subsequently appends only transitions between adjacent characters.",
      ],
    ],
  ),
  ...set(
    "constructor",
    classes,
    `public class Gauge {
    private int reading;
    public Gauge(int reading) { reading = reading; }
    public int getReading() { return reading; }
}`,
    [
      [
        "What is returned by new Gauge(19).getReading()?",
        "0",
        "19",
        "A runtime exception occurs.",
        "The class cannot be compiled.",
        "The assignment only changes the parameter because it shadows the field. The uninitialized int field defaults to zero.",
      ],
      [
        "Which replacement for the assignment makes the getter return the supplied reading?",
        "this.reading = reading;",
        "reading = this.reading;",
        "int reading = 19;",
        "this.reading = this.reading;",
        "The this qualifier identifies the instance field, while the unqualified right-hand reading identifies the constructor parameter.",
      ],
    ],
  ),
  ...set(
    "alias",
    classes,
    `public class Dial {
    private int value;
    public Dial(int v) { value = v; }
    public void turn(int d) { value += d; }
    public int get() { return value; }
}
// In a client class:
Dial a = new Dial(4);
Dial b = a;
b.turn(3);
a = new Dial(10);`,
    [
      [
        "What do a.get() and b.get() return, respectively?",
        "10, 7",
        "10, 10",
        "7, 7",
        "10, 4",
        "Both variables initially refer to the same Dial, but assigning a a new object leaves b referring to the turned original.",
      ],
      [
        "Which insertion before b.turn(3) would leave b with value 7 and the original Dial with value 4?",
        "b = new Dial(a.get());",
        "a = b;",
        "b = a;",
        "a.turn(-3);",
        "Constructing another Dial copies the current numeric value into an independent object, so turning b leaves the original untouched.",
      ],
    ],
  ),
  ...set(
    "access",
    classes,
    `public class Wallet {
    private int cents;
    public Wallet(int amount) { cents = amount; }
    public int balance() { return cents; }
    public boolean spend(int amount) {
        if (amount > cents || amount < 0) return false;
        cents -= amount;
        return true;
    }
}`,
    [
      [
        "Which statement can a client use to subtract 12 cents safely from Wallet w?",
        "w.spend(12);",
        "w.cents -= 12;",
        "w.balance() -= 12;",
        "Wallet.spend(12);",
        "The public instance method validates and modifies the private state; direct access, assigning a returned value, and static invocation fail.",
      ],
      [
        "Which is a suitable postcondition for a successful spend call?",
        "The new balance equals the old balance minus amount.",
        "The new balance equals amount.",
        "The method returns false.",
        "The balance is reset to zero.",
        "A successful call subtracts exactly the nonnegative accepted amount; unsuccessful calls return before modifying the field.",
      ],
    ],
  ),
  ...set(
    "array",
    data,
    `int[] a = {6, 2, 9, 5, 1};
for (int i = 1; i < a.length; i++) a[i] += a[i - 1];`,
    [
      [
        "What is the array after execution?",
        "{6, 8, 17, 22, 23}",
        "{6, 8, 11, 14, 6}",
        "{8, 11, 14, 6, 1}",
        "{6, 2, 9, 5, 1}",
        "Each update uses the previously updated predecessor, producing cumulative sums rather than independent sums of original neighbors.",
      ],
      [
        "Which change makes each entry after the first equal the sum of its original value and original predecessor?",
        "Traverse from a.length - 1 down to 1.",
        "Traverse from 0 up to a.length - 2.",
        "Traverse from 1 up to a.length, inclusive.",
        "Replace the addition with subtraction but keep the traversal.",
        "Descending traversal reads each predecessor before it has been modified, avoiding the accumulation of earlier updates.",
      ],
    ],
  ),
  ...set(
    "enhanced",
    data,
    `int[] nums = {2, 4, 6};
for (int x : nums) x *= 3;`,
    [
      [
        "What are the contents of nums after execution?",
        "{2, 4, 6}",
        "{6, 12, 18}",
        "{0, 0, 0}",
        "{6, 4, 6}",
        "The enhanced loop assigns each primitive value to a local variable; changing that variable does not change the array element.",
      ],
      [
        "Which loop body inside for (int i = 0; i < nums.length; i++) triples every element?",
        "nums[i] *= 3;",
        "i *= 3;",
        "nums[0] *= 3;",
        "nums[nums.length] *= 3;",
        "The indexed assignment modifies each actual element once; modifying the index or using a fixed index cannot do so.",
      ],
    ],
  ),
  ...set(
    "remove",
    data,
    `ArrayList<Integer> a = new ArrayList<Integer>();
a.add(4); a.add(4); a.add(7); a.add(5);
for (int i = 0; i < a.size(); i++) {
    if (a.get(i) == 4) a.remove(i);
}`,
    [
      [
        "What is the final list?",
        "[4, 7, 5]",
        "[7, 5]",
        "[4, 4, 7, 5]",
        "[4, 7]",
        "The first removal shifts the second four into index zero, but incrementing i skips that element.",
      ],
      [
        "Which loop strategy correctly removes every occurrence of 4?",
        "Traverse from a.size() - 1 down to 0.",
        "Use a fixed initial size as the forward loop bound.",
        "Start at index 1 and move forward after every removal.",
        "Use an enhanced for loop and remove within its body.",
        "Backward traversal leaves all yet-to-be-examined indices unchanged after removal, so adjacent matching elements are never skipped.",
      ],
    ],
  ),
  ...set(
    "listinsert",
    data,
    `ArrayList<String> names = new ArrayList<String>();
names.add("Ada"); names.add("Bo");
names.add(0, "Cy");
names.set(1, "Di");
names.remove(2);`,
    [
      [
        "What does names contain?",
        "[Cy, Di]",
        "[Cy, Ada]",
        "[Di, Bo]",
        "[Cy, Di, Bo]",
        "Insertion shifts the two originals right, replacement overwrites Ada, and removing index two deletes Bo from the list.",
      ],
      [
        "Which expression now evaluates to true?",
        'names.get(1).equals("Di")',
        'names.get(0).equals("Ada")',
        "names.size() == 3",
        'names.get(1).equals("Bo")',
        "Di replaces Ada at index one, and removal of index two leaves the first two entries unchanged.",
      ],
    ],
  ),
  ...set(
    "grid",
    data,
    `int[][] grid = {{3, 7, 1}, {5, 2, 8}};
int value = 0;
for (int c = 0; c < grid[0].length; c++) {
    value += grid[1][c] - grid[0][c];
}`,
    [
      [
        "What is value at the end?",
        "4",
        "-4",
        "26",
        "15",
        "Subtracting corresponding entries gives two, negative five, and seven; their sum is four, rather than a row total.",
      ],
      [
        "Which expression yields the number of rows?",
        "grid.length",
        "grid[0].length",
        "grid[1].length",
        "grid.length * grid[0].length",
        "The outer array contains the row arrays, so its length counts rows rather than columns or cells.",
      ],
    ],
  ),
  ...set(
    "search",
    data,
    `public static int find(int[] a, int target) {
    int low = 0, high = a.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
    [
      [
        "For a = {2, 5, 9, 12, 17, 18, 23}, what values of mid are examined when target is 17?",
        "3, 5, 4",
        "3, 4",
        "4, 5, 3",
        "3, 5, 6",
        "The initial midpoint is three; the search then uses indices four through six and finally index four alone.",
      ],
      [
        "Which precondition guarantees that a present target is found?",
        "The array is in nondecreasing order.",
        "Every element in the array is strictly positive.",
        "The array has an odd number of elements.",
        "The largest item appears at index zero.",
        "Binary search discards one half using an ordering comparison, which is valid only when the array is sorted as expected.",
      ],
    ],
  ),
  ...set(
    "privacy",
    data,
    `A community center records attendance.
For each visit, the program stores:
    memberName, birthDate, postalCode, visitDate
The report needs only monthly visit counts.`,
    [
      [
        "Which design supports the report while reducing privacy risk?",
        "Store only visit month and an aggregate count.",
        "Store all fields and publish the raw visit list.",
        "Store birth dates instead of names and publish each visit.",
        "Duplicate the full attendance list in several shared folders.",
        "Aggregating by month preserves the required statistic and avoids retaining unnecessary personally identifying details about individual visitors.",
      ],
      [
        "Duplicate visit records are found. Which action best supports an accurate report?",
        "Investigate how duplicates arose before applying a documented correction.",
        "Remove every visit in the same month as another.",
        "Count all records twice.",
        "Remove records until all monthly counts match.",
        "Duplicate records may distort counts; investigating their cause allows a justified correction while retaining legitimate multiple visits.",
      ],
    ],
  ),
];

type Made = ReturnType<ApMcqTemplate["make"]>;
const template = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id: "csa-t-" + id,
  skill,
  make,
});
function numeric(
  prompt: string,
  answer: number,
  wrong: [number, number, number],
  explanation: string,
  check: number,
): Made {
  if (answer !== check || new Set([answer, ...wrong]).size !== 4)
    throw new Error("Invalid numerical trace");
  return {
    prompt,
    answer: String(answer),
    wrong: wrong.map(String) as [string, string, string],
    explanation,
  };
}
const templates: ApMcqTemplate[] = [
  template("division", objects, (r) => {
    const d = r.int(3, 14),
      q = r.int(4, 24),
      rem = r.int(1, d - 1),
      n = d * q + rem;
    return numeric(
      `What is result?\nint n = ${n}, d = ${d};\nint result = (n / d) * d - n % d;`,
      n - 2 * rem,
      [n, n - rem, n + rem],
      "Integer division discards the remainder before multiplication, then explicit remainder subtraction removes that amount a second time.",
      q * d - rem,
    );
  }),
  template("cast", objects, (r) => {
    const a = r.int(5, 40),
      b = r.int(3, 18);
    return numeric(
      `What is result?\nint a = ${2 * a + 1}, b = ${b};\nint result = (int)(a / 2.0 + 0.75) * b;`,
      (a + 1) * b,
      [a * b, (2 * a + 1) * b, (a + 2) * b],
      "Floating-point division preserves the half; adding three quarters advances the truncated value by one before multiplication.",
      Math.trunc((2 * a + 1) / 2 + 0.75) * b,
    );
  }),
  template("concat", objects, (r) => {
    const a = r.int(10, 39),
      b = r.int(2, 9),
      c = r.int(10, 49);
    return {
      prompt: `What String is stored in s?\nint a = ${a}, b = ${b};\nString s = a + b + ":" + ${c} + b;`,
      answer: `${a + b}:${c}${b}`,
      wrong: [`${a}${b}:${c}${b}`, `${a + b}:${c + b}`, `${a}${b}:${c + b}`],
      explanation:
        "The first addition is numeric; once the colon String is encountered, successive plus operators concatenate their operands as text.",
    };
  }),
  template("substring", objects, (r) => {
    const a = r.pick([
        "quartz",
        "cobalt",
        "silver",
        "falcon",
        "marble",
        "orange",
        "violet",
        "cinder",
      ]),
      b = r.pick(["73", "84", "19", "26", "58", "91", "42", "65"]);
    const s = a + b;
    return {
      prompt: `Given String s = "${s}"; what does s.substring(2, 5) + s.substring(s.length() - 2) evaluate to?`,
      answer: s.slice(2, 5) + b,
      wrong: [s.slice(2, 6) + b, s.slice(1, 5) + b, s.slice(2, 5) + b.slice(1)],
      explanation:
        "The first substring includes indices two through four because its end is exclusive; the second takes the last two characters.",
    };
  }),
  template("random-range", objects, (r) => {
    const low = r.int(3, 25),
      width = r.int(4, 19);
    return {
      prompt: `A simulation needs an equally likely integer from ${low} through ${low + width - 1}, inclusive. Which expression works?`,
      answer: `(int)(Math.random() * ${width}) + ${low}`,
      wrong: [
        `(int)(Math.random() * ${width - 1}) + ${low}`,
        `(int)(Math.random() * ${width}) + ${low + 1}`,
        `(int)(Math.random() * ${width + 1}) + ${low}`,
      ],
      explanation:
        "Truncation gives integers from zero through width minus one; adding the lower endpoint shifts the entire range.",
    };
  }),
  template("math", objects, (r) => {
    const a = r.int(4, 28),
      b = r.int(1, Math.floor((a - 1) / 2));
    return numeric(
      `Evaluate (int)Math.sqrt(Math.pow(${a}, 2)) + Math.abs(${b} - ${a}).`,
      2 * a - b,
      [b, a, a + b],
      "The square root restores the positive base and absolute value makes the negative difference positive before addition.",
      Math.trunc(Math.sqrt(a * a)) + Math.abs(b - a),
    );
  }),
  template("branch", control, (r) => {
    const x = r.int(10, 50),
      k = r.int(2, 9);
    return numeric(
      `What is x after the statements?\nint x = ${x};\nif (x >= ${x}) x += ${k};\nif (x > ${x}) x *= 2;\nelse x -= ${k};`,
      2 * (x + k),
      [x + k, 2 * x + k, x],
      "The first independent if increases x, causing the next condition to succeed and double the updated value.",
      x * 2 + k * 2,
    );
  }),
  template("while", control, (r) => {
    const n = r.int(5, 30),
      step = r.int(2, 9),
      start = r.int(1, 20);
    let count = 0;
    for (let x = start; x <= start + n * step; x += step) count++;
    return numeric(
      `How many times does the loop body execute?\nint x = ${start};\nwhile (x <= ${start + n * step}) { x += ${step}; }`,
      n + 1,
      [n, n - 1, n + 2],
      "The inclusive condition includes the starting value and exact final endpoint, giving one more iteration than the number of intervals.",
      count,
    );
  }),
  template("sum-stride", control, (r) => {
    const n = r.int(4, 16),
      start = r.int(2, 25),
      step = r.int(2, 7);
    let sum = 0;
    for (let i = start; i < start + n * step; i += step) sum += i;
    return numeric(
      `What is sum?\nint sum = 0;\nfor (int i = ${start}; i < ${start + n * step}; i += ${step}) sum += i;`,
      (n * (2 * start + (n - 1) * step)) / 2,
      [sum + start + n * step, sum - start, sum - (start + (n - 1) * step)],
      "The loop sums exactly the arithmetic sequence beginning at start and ending one step before its excluded upper bound.",
      sum,
    );
  }),
  template("triangular", control, (r) => {
    const n = r.int(4, 24),
      k = r.int(2, 6);
    let count = 0;
    for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) count += k;
    return numeric(
      `What is count?\nint count = 0;\nfor (int i = 1; i <= ${n}; i++) {\n    for (int j = 0; j < i; j++) count += ${k};\n}`,
      (k * n * (n + 1)) / 2,
      [k * n * n, (k * n * (n - 1)) / 2, (k * n * (n + 1)) / 2 - k],
      "The inner loop executes i times for each outer iteration, so the total increments form a scaled triangular sum.",
      count,
    );
  }),
  template("boolean-range", control, (r) => {
    const lo = r.int(5, 44),
      hi = lo + r.int(3, 30);
    return {
      prompt: `Which Java condition is equivalent to !(x >= ${lo} && x < ${hi}) for all integer x?`,
      answer: `x < ${lo} || x >= ${hi}`,
      wrong: [`x <= ${lo} || x > ${hi}`, `x < ${lo} && x >= ${hi}`, `x >= ${lo} || x < ${hi}`],
      explanation:
        "Negating conjunction requires disjunction, and each individual inequality is complemented including its equality boundary where appropriate.",
    };
  }),
  template("alternation", control, (r) => {
    const n = r.int(4, 24),
      a = r.int(2, 15),
      b = a + r.int(1, 10);
    let sum = 0;
    for (let i = 0; i < 2 * n + 1; i++) sum += i % 2 === 0 ? a : -b;
    return numeric(
      `What is sum?\nint sum = 0;\nfor (int i = 0; i < ${2 * n + 1}; i++) {\n    if (i % 2 == 0) sum += ${a};\n    else sum -= ${b};\n}`,
      (n + 1) * a - n * b,
      [n * (a - b), n * a - (n + 1) * b, (n + 1) * a + n * b],
      "There is one more even index than odd index, so the positive increment occurs one additional time.",
      sum,
    );
  }),
  template("digit-extraction", control, (r) => {
    const a = r.int(1, 9),
      b = r.int(1, 9),
      c = r.int(1, 9),
      d = r.int(1, 9);
    const n = 1000 * a + 100 * b + 10 * c + d,
      sum = a + b + c + d;
    let trace = 0;
    for (let x = n; x > 0; x = Math.floor(x / 10)) trace += x % 10;
    return numeric(
      `What is total?\nint n = ${n}, total = 0;\nwhile (n > 0) { total += n % 10; n /= 10; }`,
      sum,
      [sum + 10, sum - d, n],
      "Each remainder extracts the rightmost digit and division removes it, so the accumulator contains the sum of all digits.",
      trace,
    );
  }),
  template("nested-skip", control, (r) => {
    const a = r.int(3, 19),
      b = r.int(3, 19);
    let count = 0;
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if (i !== j) count++;
    return numeric(
      `What is count?\nint count = 0;\nfor (int i = 0; i < ${a}; i++)\n    for (int j = 0; j < ${b}; j++)\n        if (i != j) count++;`,
      a * b - Math.min(a, b),
      [a * b, a * b - 1, a * b - 2 * Math.min(a, b)],
      "All ordered index pairs are visited, but the equal-index pairs, numbering the smaller loop bound, are excluded.",
      count,
    );
  }),
  template("boundary-test", control, (r) => {
    const a = r.int(4, 40),
      b = a + r.int(3, 20);
    return {
      prompt: `A method should return true exactly for integers from ${a} through ${b}, inclusive. It returns x > ${a} && x <= ${b}. Which input reveals the defect?`,
      answer: String(a),
      wrong: [String(a - 1), String(b), String(b + 1)],
      explanation:
        "The lower endpoint should satisfy the specification but fails the strict comparison; the upper endpoint and outside values behave correctly.",
    };
  }),
  template("shadow", classes, (r) => {
    const b = r.int(2, 19),
      a = b + r.int(3, 30);
    return numeric(
      `What does new Meter(${a}).read() return?\npublic class Meter {\n    private int value = ${b};\n    public Meter(int value) { value += 1; }\n    public int read() { return value; }\n}`,
      b,
      [a, a + 1, b + 1],
      "The constructor parameter shadows the instance variable, so incrementing it does not change the value initialized in the field.",
      b,
    );
  }),
  template("alias-update", classes, (r) => {
    const a = r.int(3, 40),
      d = r.int(2, 20),
      e = d + r.int(1, 10);
    return numeric(
      `A Counter constructor stores its int argument, add(int n) increases its field by n, and get() returns the field. What is a.get()?\nCounter a = new Counter(${a});\nCounter b = a;\nb.add(${d});\na.add(${e});`,
      a + d + e,
      [a, a + d, a + e],
      "Both names refer to the same Counter instance, so the two method calls modify a single shared field.",
      a + d + e,
    );
  }),
  template("static-field", classes, (r) => {
    const a = r.int(3, 29),
      b = a + r.int(2, 14);
    return numeric(
      `What is Counter.total after creating new Counter(${a}) and then new Counter(${b})?\npublic class Counter {\n    public static int total = 0;\n    public Counter(int n) { total += n; }\n}`,
      a + b,
      [a, b, 0],
      "The static field is shared across all instances, so each constructor adds its parameter to the same total.",
      b + a,
    );
  }),
  template("scope", classes, (r) => {
    const a = r.int(2, 40),
      b = a + r.int(2, 20);
    return numeric(
      `What does new Score(${a}).adjust(${b}) return?\npublic class Score {\n    private int points;\n    public Score(int p) { points = p; }\n    public int adjust(int points) {\n        this.points += points;\n        return this.points * 2;\n    }\n}`,
      2 * (a + b),
      [2 * a, a + b, 2 * b],
      "The parameter is added to the field via this, and the return expression doubles the newly updated field.",
      2 * a + 2 * b,
    );
  }),
  template("overload", classes, (r) => {
    const a = r.int(3, 40),
      b = r.int(2, 25);
    return {
      prompt: `For arguments based on ${a} and ${b}, which invocation selects the second method?\nint rate(int x, int y) { return x + y; }\ndouble rate(int x, double y) { return x * y; }`,
      answer: `rate(${a}, ${b}.0)`,
      wrong: [`rate(${a}, ${b})`, `rate(${a}, (int)${b}.0)`, `rate(${a} + 1, ${b} - 1)`],
      explanation:
        "The second argument is a double literal, so only the overload accepting double can be selected without narrowing.",
    };
  }),
  template("prefix", data, (r) => {
    const a = r.int(3, 25),
      b = r.int(2, 19),
      c = r.int(2, 19),
      d = r.int(2, 19);
    const arr = [a, b, c, d];
    for (let i = 1; i < arr.length; i++) arr[i] = arr[i]! + arr[i - 1]!;
    return numeric(
      `What is a[3]?\nint[] a = {${a}, ${b}, ${c}, ${d}};\nfor (int i = 1; i < a.length; i++) a[i] += a[i - 1];`,
      a + b + c + d,
      [c + d, d, b + c + d],
      "Forward traversal uses the accumulated prefix from the predecessor, so the last entry becomes the sum of all four.",
      arr[3]!,
    );
  }),
  template("shift", data, (r) => {
    const a = r.int(2, 18),
      b = a + r.int(2, 9),
      c = b + r.int(2, 9),
      d = c + r.int(2, 9);
    return {
      prompt: `What is a after execution?\nint[] a = {${a}, ${b}, ${c}, ${d}};\nfor (int i = a.length - 1; i > 0; i--) a[i] = a[i - 1];`,
      answer: `{${a}, ${a}, ${b}, ${c}}`,
      wrong: [`{${a}, ${a}, ${a}, ${a}}`, `{${b}, ${c}, ${d}, ${d}}`, `{${d}, ${a}, ${b}, ${c}}`],
      explanation:
        "Descending indices preserve each original predecessor until it has been copied; the first element is never overwritten.",
    };
  }),
  template("array-pairs", data, (r) => {
    const a = r.int(3, 30),
      b = a + r.int(1, 10),
      c = b + r.int(1, 10);
    const arr = [a, b, c, a, b, c];
    let count = 0;
    for (let i = 0; i < arr.length; i++)
      for (let j = i + 1; j < arr.length; j++) if (arr[i]! < arr[j]!) count++;
    return numeric(
      `How many times is count incremented?\nint[] a = {${arr.join(", ")}};\nint count = 0;\nfor (int i = 0; i < a.length; i++)\n    for (int j = i + 1; j < a.length; j++)\n        if (a[i] < a[j]) count++;`,
      9,
      [12, 6, 15],
      "Each rising pair in either half contributes three, and three additional rising pairs cross from the first half to the second.",
      count,
    );
  }),
  template("list-shift", data, (r) => {
    const a = r.int(3, 20),
      b = a + r.int(2, 8),
      c = b + r.int(2, 8),
      d = c + r.int(2, 8);
    return {
      prompt: `An ArrayList<Integer> list initially contains [${a}, ${b}, ${c}, ${d}]. What does it contain after list.add(1, ${a}); list.set(3, ${b}); list.remove(0);?`,
      answer: `[${a}, ${b}, ${b}, ${d}]`,
      wrong: [`[${a}, ${b}, ${c}, ${d}]`, `[${b}, ${b}, ${d}]`, `[${a}, ${a}, ${b}, ${b}]`],
      explanation:
        "Insertion shifts indices, set replaces the element now at index three, and removal shifts all remaining values left.",
    };
  }),
  template("list-remove", data, (r) => {
    const a = r.int(3, 30),
      b = a + r.int(2, 10),
      c = b + r.int(2, 10);
    return {
      prompt: `An ArrayList<Integer> nums contains [${a}, ${a}, ${b}, ${a}, ${c}]. What remains?\nfor (int i = 0; i < nums.size(); i++)\n    if (nums.get(i) == ${a}) nums.remove(i);`,
      answer: `[${a}, ${b}, ${c}]`,
      wrong: [`[${b}, ${c}]`, `[${a}, ${a}, ${b}, ${c}]`, `[${a}, ${b}, ${a}, ${c}]`],
      explanation:
        "One adjacent occurrence shifts behind the advancing loop index; the separated matching occurrence is later found and removed.",
    };
  }),
  template("list-build", data, (r) => {
    const a = r.int(2, 30),
      d = r.int(2, 7),
      n = r.int(3, 7);
    const values = Array.from({ length: n }, (_, i) => a + i * d);
    return {
      prompt: `What is in list?\nArrayList<Integer> list = new ArrayList<Integer>();\nfor (int i = ${a}; i < ${a + n * d}; i += ${d}) list.add(0, i);`,
      answer: `[${[...values].reverse().join(", ")}]`,
      wrong: [
        `[${values.join(", ")}]`,
        `[${values.slice(1).reverse().join(", ")}]`,
        `[${[a + n * d, ...[...values].reverse()].join(", ")}]`,
      ],
      explanation:
        "Inserting at index zero shifts earlier entries right, reversing the sequence of inserted values; the upper endpoint is excluded.",
    };
  }),
  template("list-filter", data, (r) => {
    const k = r.int(3, 30),
      d = r.int(2, 12);
    const values = [k - 1, k, k + d, k + d + 1, k];
    const count = values.filter((v) => v >= k && v <= k + d).length;
    return numeric(
      `An ArrayList<Integer> vals is [${values.join(", ")}]. What is count?\nint count = 0;\nfor (int v : vals) if (v >= ${k} && v <= ${k + d}) count++;`,
      3,
      [2, 1, 5],
      "The inclusive range accepts both occurrences of the lower endpoint and the upper endpoint; values strictly outside are skipped.",
      count,
    );
  }),
  template("grid-column", data, (r) => {
    const a = r.int(3, 30),
      b = a + r.int(1, 10),
      c = b + r.int(1, 10),
      d = c + r.int(1, 10);
    const grid = [
      [a, b],
      [c, d],
      [b, c],
    ];
    return numeric(
      `What is total?\nint[][] g = {{${a}, ${b}}, {${c}, ${d}}, {${b}, ${c}}};\nint total = 0;\nfor (int r = 0; r < g.length; r++) total += g[r][1];`,
      b + d + c,
      [a + c + b, b, a + b + c + d + b + c],
      "The outer length is the row count; fixed column index one selects the second entry of each row.",
      grid.reduce((s, row) => s + row[1]!, 0),
    );
  }),
  template("grid-diagonal", data, (r) => {
    const a = r.int(2, 24),
      b = r.int(2, 20),
      c = r.int(2, 20);
    const grid = [
      [a, a + 1, a + 2],
      [b, b + 1, b + 2],
      [c, c + 1, c + 2],
    ];
    return numeric(
      `What is sum?\nint[][] g = {{${grid[0]!.join(", ")}}, {${grid[1]!.join(", ")}}, {${grid[2]!.join(", ")}}};\nint sum = 0;\nfor (int i = 0; i < g.length; i++) sum += g[i][g.length - i - 1];`,
      a + b + c + 3,
      [a + b + c, a + b + c + 6, 3 * (a + b + c + 3)],
      "The column index decreases as the row index increases, selecting the upper right to lower left diagonal.",
      grid.reduce((s, row, i) => s + row[2 - i]!, 0),
    );
  }),
  template("grid-update", data, (r) => {
    const a = r.int(3, 20),
      b = r.int(2, 18),
      c = r.int(2, 18),
      d = r.int(2, 18);
    const g = [
      [a, b],
      [c, d],
    ];
    for (let r = 0; r < 2; r++) g[r]![1] = g[r]![1]! + g[r]![0]!;
    return numeric(
      `What is g[1][1]?\nint[][] g = {{${a}, ${b}}, {${c}, ${d}}};\nfor (int r = 0; r < g.length; r++) g[r][1] += g[r][0];`,
      c + d,
      [d, c + d + a, c + d + b + a],
      "The update adds the first entry in the same row to its second entry; entries of other rows are independent.",
      g[1]![1]!,
    );
  }),
  template("binary-search", data, (r) => {
    const start = r.int(1, 35),
      step = r.int(2, 10);
    const values = Array.from({ length: 11 }, (_, i) => start + step * i);
    return {
      prompt: `A binary search of [${values.join(", ")}] searches for ${values[7]}. Starting with low = 0 and high = 10, it uses mid = (low + high) / 2 and excludes mid after an unsuccessful comparison. Which indices are examined?`,
      answer: "5, 8, 6, 7",
      wrong: ["5, 8, 7", "5, 7", "5, 8, 6"],
      explanation:
        "The bounds become six through ten, then six through seven, and finally seven through seven after comparing each midpoint.",
    };
  }),
  template("selection-pass", data, (r) => {
    const a = r.int(3, 20),
      b = a + r.int(1, 9),
      c = b + r.int(1, 9),
      d = c + r.int(1, 9);
    return {
      prompt: `An array begins as {${c}, ${d}, ${a}, ${b}}. One pass of ascending selection sort finds the smallest element in the entire array and swaps it with index 0. What is the resulting array?`,
      answer: `{${a}, ${d}, ${c}, ${b}}`,
      wrong: [`{${a}, ${c}, ${d}, ${b}}`, `{${a}, ${b}, ${c}, ${d}}`, `{${a}, ${d}, ${b}, ${c}}`],
      explanation:
        "The smallest element is at index two, so exactly those two locations exchange values; the other entries remain in place.",
    };
  }),
  template("method-composition", objects, (r) => {
    const a = r.int(4, 32),
      b = r.int(2, 11);
    const first = (x: number) => 2 * x + b;
    return numeric(
      `What does transform(transform(${a})) return?\npublic static int transform(int n) { return 2 * n + ${b}; }`,
      4 * a + 3 * b,
      [4 * a + b, 2 * a + b, 4 * a + 2 * b],
      "The first call yields twice the argument plus the constant; the second doubles that entire intermediate result before adding again.",
      first(first(a)),
    );
  }),
  template("string-index", objects, (r) => {
    const prefix = r.pick(["AX", "BY", "CX", "DY", "EX", "FY", "GX", "HY"]);
    const middle = r.int(100, 999),
      end = r.pick(["QR", "ST", "UV", "WX"]);
    const label = prefix + "-" + middle + "-" + end;
    return {
      prompt: `String label = "${label}"; A program must extract the digits as a String, using the first and last separator positions. Which expression works?`,
      answer: 'label.substring(label.indexOf("-") + 1, label.length() - 3)',
      wrong: [
        'label.substring(label.indexOf("-"), label.length() - 3)',
        'label.substring(label.indexOf("-") + 1, label.length() - 2)',
        'label.substring(label.indexOf("-") + 2, label.length() - 3)',
      ],
      explanation:
        "The start is immediately after the first hyphen, and the exclusive end is the second hyphen before the final two letters.",
    };
  }),
  template("loop-repair", control, (r) => {
    const n = r.int(6, 31),
      step = r.int(2, 8);
    return {
      prompt: `The following is intended to count the positive multiples of ${step} that are strictly less than ${n * step}, but the result is too large. Which change fixes the code?\nint count = 0;\nfor (int k = 0; k < ${n * step}; k += ${step}) count++;`,
      answer: `Initialize k to ${step}.`,
      wrong: [
        `Use k <= ${n * step}.`,
        "Initialize count to 1.",
        "Replace k += " + step + " with k++.",
      ],
      explanation:
        "Zero is visited even though it is not a positive multiple; initializing the index to the first positive multiple removes that extra iteration.",
    };
  }),
  template("run-count", control, (r) => {
    const a = r.int(1, 4),
      b = r.int(1, 5),
      c = r.int(1, 5);
    const s = "a".repeat(a) + "b".repeat(b) + "a".repeat(c) + "c";
    const correct = s.length - 3;
    const count = [...s].slice(1).filter((ch, i) => ch === s[i]).length;
    return numeric(
      `What does count equal?\nString s = "${s}";\nint count = 0;\nfor (int i = 1; i < s.length(); i++)\n    if (s.substring(i, i+1).equals(s.substring(i-1, i))) count++;`,
      correct - 1,
      [correct, s.length, correct + 1],
      "Only equal adjacent pairs are counted; the four runs contribute their lengths minus one each, including the single final character.",
      count,
    );
  }),
  template("compound-condition", control, (r) => {
    const a = r.int(4, 30),
      b = a + r.int(5, 20),
      m = a + r.int(1, b - a - 1);
    return {
      prompt: `An alert should occur when temperature t is outside [${a}, ${b}] or when manualOverride is true and t equals ${m}. Which condition implements the specification?`,
      answer: `t < ${a} || t > ${b} || (manualOverride && t == ${m})`,
      wrong: [
        `t <= ${a} || t >= ${b} || (manualOverride && t == ${m})`,
        `(t < ${a} || t > ${b}) && (manualOverride && t == ${m})`,
        `t < ${a} || t > ${b} || manualOverride || t == ${m}`,
      ],
      explanation:
        "The range boundaries remain acceptable, and either outside-range status or the conjunction of override and matching temperature triggers an alert.",
    };
  }),
  template("copy-state", classes, (r) => {
    const a = r.int(3, 30),
      b = a + r.int(1, 9),
      d = r.int(1, 10);
    return {
      prompt: `A Point class has private int fields x and y, a constructor Point(int x, int y), getters getX() and getY(), and shift(int d) which adds d to x. Point p = new Point(${a}, ${b}); Which statement creates a separate Point q shifted by ${d} from p without modifying p?`,
      answer: `Point q = new Point(p.getX() + ${d}, p.getY());`,
      wrong: [
        `Point q = p; q.shift(${d});`,
        `Point q = new Point(p.getX(), p.getY() + ${d});`,
        `p.shift(${d}); Point q = new Point(p.getX(), p.getY());`,
      ],
      explanation:
        "Constructing a new object with the adjusted x coordinate preserves the original object and copies its unchanged y coordinate.",
    };
  }),
  template("parameter-state", classes, (r) => {
    const a = r.int(3, 25),
      b = a + r.int(2, 15),
      k = r.int(1, 9);
    return numeric(
      `A Box constructor stores its int argument, get() returns the field, and add(int k) adds k to the field. What is p.get()?\npublic static void update(Box b) {\n    b.add(${k});\n    b = new Box(${b});\n    b.add(1);\n}\n// client code:\nBox p = new Box(${a});\nupdate(p);`,
      a + k,
      [a, a + k + 1, b + k + 1],
      "The first mutation affects the caller's object through the copied reference; reassigning the parameter then affects only the new object.",
      k + a,
    );
  }),
  template("recursive-int", data, (r) => {
    const step = r.int(2, 7),
      n = r.int(4, 10),
      start = n * step;
    const trace = (x: number): number => (x <= 0 ? 0 : x + trace(x - step));
    return numeric(
      `What is returned by sum(${start})?\npublic static int sum(int x) {\n    if (x <= 0) return 0;\n    return x + sum(x - ${step});\n}`,
      (step * n * (n + 1)) / 2,
      [start, (step * n * (n - 1)) / 2, step * n * n],
      "Each recursive call contributes its current positive argument, yielding the sum of consecutive positive multiples down to the base case.",
      trace(start),
    );
  }),
  template("recursive-string", data, (r) => {
    const s =
      r.pick(["cobalt", "golden", "quartz", "velvet", "silver", "frosty", "branch", "planet"]) +
      r.int(10, 99);
    return {
      prompt: `What does change("${s}") return?\npublic static String change(String s) {\n    if (s.length() <= 1) return s;\n    return change(s.substring(2)) + s.substring(0, 1);\n}`,
      answer: [...s]
        .filter((_, i) => i % 2 === 0)
        .reverse()
        .join(""),
      wrong: [
        [...s].filter((_, i) => i % 2 === 0).join(""),
        [...s]
          .filter((_, i) => i % 2 === 1)
          .reverse()
          .join(""),
        [...s].reverse().join(""),
      ],
      explanation:
        "Each call discards the second character and postpones appending the first until its recursive result returns, reversing alternating characters.",
    };
  }),
  template("file-input", data, (r) => {
    const a = r.int(20, 40),
      b = r.int(2, 8),
      c = r.int(2, 18),
      d = r.int(1, 9);
    const nums = [a, b, c, d];
    return numeric(
      `A Scanner in is positioned at the beginning of a text file containing only the integers ${nums.join(" ")} in that order. What is total after execution?\nint total = 0;\nwhile (in.hasNextInt()) {\n    int x = in.nextInt();\n    if (in.hasNextInt()) total += x + in.nextInt();\n}\nin.close();`,
      a + b + c + d,
      [a + c, b + d, a + b + c],
      "Each iteration consumes two tokens when possible and adds both; the four-token file therefore contributes all four numbers.",
      nums.reduce((x, y) => x + y, 0),
    );
  }),
  template("merge", data, (r) => {
    const a = r.int(2, 18),
      b = a + r.int(1, 8),
      c = b + r.int(1, 8),
      d = c + r.int(1, 8),
      e = d + r.int(1, 8),
      f = e + r.int(1, 8);
    return {
      prompt: `During ascending merge sort, two sorted subarrays [${a}, ${d}, ${f}] and [${b}, ${c}, ${e}] are merged by repeatedly selecting the smaller front element. Which is the merged prefix immediately after four selections?`,
      answer: `[${a}, ${b}, ${c}, ${d}]`,
      wrong: [`[${a}, ${d}, ${f}, ${b}]`, `[${a}, ${b}, ${d}, ${c}]`, `[${a}, ${b}, ${c}, ${e}]`],
      explanation:
        "Each selection compares current front elements; the second subarray supplies two consecutive values before the first subarray supplies its second.",
    };
  }),
  template("insertion-sort", data, (r) => {
    const a = r.int(2, 18),
      b = a + r.int(1, 8),
      c = b + r.int(1, 8),
      d = c + r.int(1, 8);
    return {
      prompt: `An array contains {${b}, ${d}, ${a}, ${c}}. In ascending insertion sort, the prefix through index 1 is already sorted. Which state results immediately after inserting the element at index 2 into this prefix?`,
      answer: `{${a}, ${b}, ${d}, ${c}}`,
      wrong: [`{${a}, ${b}, ${c}, ${d}}`, `{${a}, ${d}, ${b}, ${c}}`, `{${b}, ${a}, ${d}, ${c}}`],
      explanation:
        "The two greater prefix elements shift one position right to make room at index zero; the remaining suffix is untouched.",
    };
  }),
  template("index-of-offset", objects, (r) => {
    const prefix = r.pick(["TR", "KLM", "BRAVO", "NET", "PX", "ZETA"]);
    const code = r.int(100, 999),
      suffix = r.pick(["X", "YZ", "ABC", "DE"]);
    const s = prefix + "-" + code + "-" + suffix;
    return {
      prompt: `Given String s = "${s}"; what does s.substring(s.indexOf("-") + 1).indexOf("-") return?`,
      answer: "3",
      wrong: [String(prefix.length + 4), "4", "2"],
      explanation:
        "The first substring starts after the original separator; the second separator is now at index three relative to that substring.",
    };
  }),
  template("method-arguments", objects, (r) => {
    const a = r.int(2, 18),
      b = a + r.int(1, 10),
      c = b + r.int(1, 10);
    return {
      prompt: `A method double average(int a, int b, int c) must return the arithmetic mean as a double even when it is fractional. The arguments ${a}, ${b}, and ${c} are one possible input. Assuming the sum fits in int, which method body works for all inputs?`,
      answer: "return (a + b + c) / 3.0;",
      wrong: [
        "return (double)((a + b + c) / 3);",
        "return a + b + c / 3.0;",
        "return (double)(a + b + c / 3);",
      ],
      explanation:
        "The sum must be grouped before floating-point division; casting the integer quotient afterward cannot restore any truncated fractional part.",
    };
  }),
  template("find-first", control, (r) => {
    const k = r.int(2, 15),
      n = r.int(2, 20);
    return {
      prompt: `For positive integer limit, find should return the smallest positive multiple of ${k} greater than or equal to limit. For example, find(${n * k + 1}) should return ${(n + 1) * k}. Which loop completes the method?\npublic static int find(int limit) {\n    int x = ${k};\n    /* missing code */\n    return x;\n}`,
      answer: `while (x < limit) x += ${k};`,
      wrong: [
        `while (x <= limit) x += ${k};`,
        `while (x < limit) x++;`,
        `while (x > limit) x += ${k};`,
      ],
      explanation:
        "Incrementing by the divisor preserves the multiple invariant, and the strict comparison stops at the first multiple meeting the inclusive lower bound.",
    };
  }),
  template("sentinel-count", control, (r) => {
    const n = r.int(3, 20),
      lower = r.int(2, 40);
    return {
      prompt: `A method next() returns successive nonnegative measurements, with -1 indicating the end. The caller must count the first ${n} measurements at most, including only values >= ${lower}. Which condition completes the loop?\nint count = 0, used = 0;\nint value = next();\nwhile (/* condition */) {\n    if (value >= ${lower}) count++;\n    used++;\n    if (used < ${n}) value = next();\n}`,
      answer: `used < ${n} && value != -1`,
      wrong: [
        `used < ${n} && value >= ${lower}`,
        `used < ${n} || value != -1`,
        `used <= ${n} && value != -1`,
      ],
      explanation:
        "Only the sentinel ends traversal early; each ordinary measurement is consumed exactly once and counted only at or above the threshold.",
    };
  }),
  template("class-invariant", classes, (r) => {
    const initial = r.int(5, 50),
      upper = initial + r.int(10, 40);
    return {
      prompt: `A Tank class has private int level and capacity. A tank with example level ${initial} and capacity ${upper} must always satisfy 0 <= level <= capacity. A public boolean add(int n) must reject negative n and additions that fail to fit, leaving level unchanged. Which method body works assuming arithmetic fits in int?`,
      answer: "if (n < 0 || n > capacity - level) return false; level += n; return true;",
      wrong: [
        "if (n < 0 && n > capacity - level) return false; level += n; return true;",
        "if (n > capacity - level) return false; level += n; return true;",
        "level += n; return level >= 0 && level <= capacity;",
      ],
      explanation:
        "Testing both invalid cases before updating preserves the invariant even when an attempted change fails and accepts an exact fit.",
    };
  }),
  template("array-largest-index", data, (r) => {
    const a = r.int(3, 20),
      b = a + r.int(2, 10),
      c = b + r.int(2, 10);
    return {
      prompt: `A method must return the index of the first occurrence of the largest element of a nonempty int[] a. For example, for {${a}, ${c}, ${b}, ${c}} it returns 1. Which condition replaces the comment?\nint best = 0;\nfor (int i = 1; i < a.length; i++) {\n    if (/* condition */) best = i;\n}\nreturn best;`,
      answer: "a[i] > a[best]",
      wrong: ["a[i] >= a[best]", "a[i] > best", "a[i] > a[i - 1]"],
      explanation:
        "Comparing with the stored maximum index identifies a strictly larger element, while leaving the first occurrence in place on ties.",
    };
  }),
  template("matrix-column-test", data, (r) => {
    const t = r.int(3, 40),
      x = r.int(1, t - 1),
      y = t + r.int(1, 10);
    return {
      prompt: `For a rectangular int[][] a, count must equal the number of columns whose entries are all at least ${t}. For example, {{${t}, ${x}, ${y}}, {${y}, ${y}, ${t}}} should yield 2. Which replacement completes the code?\nint count = 0;\nfor (int c = 0; c < a[0].length; c++) {\n    boolean ok = true;\n    for (int r = 0; r < a.length; r++) {\n        /* missing code */\n    }\n    if (ok) count++;\n}`,
      answer: `if (a[r][c] < ${t}) ok = false;`,
      wrong: [
        `ok = a[r][c] >= ${t};`,
        `if (a[r][c] <= ${t}) ok = false;`,
        `if (a[c][r] < ${t}) ok = false;`,
      ],
      explanation:
        "A single below-threshold entry invalidates the column permanently; the row and column indices must preserve their roles on rectangular arrays.",
    };
  }),
  template("list-adjacent", data, (r) => {
    const a = r.int(3, 20),
      b = a + r.int(1, 9),
      c = b + r.int(1, 9);
    return {
      prompt: `An ArrayList<String> contains grouped codes ["K${a}", "K${a}", "K${a}", "K${b}", "K${b}", "K${c}"]. The following code must remove duplicates, retaining one occurrence of each value. Which condition completes it for all lists in which identical codes occur consecutively?\nint i = 1;\nwhile (i < list.size()) {\n    if (/* condition */) list.remove(i);\n    else i++;\n}`,
      answer: "list.get(i).equals(list.get(i - 1))",
      wrong: [
        "list.get(i) == list.get(i - 1)",
        "list.get(i).equals(list.get(0))",
        "list.get(i).equals(list.get(i + 1))",
      ],
      explanation:
        "Comparing adjacent values removes each repeated element, and retrying the same index after removal prevents skipping consecutive duplicate values.",
    };
  }),
];
export const COMPUTER_SCIENCE_A_MCQ: Partial<ApBank> = { mcq: written, mcqTemplates: templates };
