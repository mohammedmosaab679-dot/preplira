export const DATA_PRACTICE_TOPICS = ["Mean & median", "Tables", "Regression", "Advanced"] as const;
export type DataPracticeTopic = (typeof DATA_PRACTICE_TOPICS)[number];
export type CalculatorTable = { x: number[]; y: number[] };

type DataDraft = {
  prompt: string;
  table?: CalculatorTable;
  headers?: [string, string];
  entries: string[];
  latex?: string[];
  steps: [string, string];
  answer: number;
  advanced?: boolean;
};

function list(values: number[]) {
  return "[" + values.join(",") + "]";
}

const dataFamilies: {
  title: string;
  topic: DataPracticeTopic;
  make: (a: number, b: number) => DataDraft;
}[] = [
  {
    title: "Measure the effect of an outlier",
    topic: "Mean & median",
    make: (a, b) => {
      const values = [a, a + b, a + 2 * b, a + 3 * b, a + 9 * b];
      return {
        prompt:
          "A field team recorded these five distances: " +
          values.join(", ") +
          " meters. By how many meters does the mean exceed the median?",
        entries: ["L=" + list(values), "mean(L)-median(L)"],
        latex: ["L=" + list(values), "\\operatorname{mean}(L)-\\operatorname{median}(L)"],
        steps: [
          "Enter the distances as a list L. Run mean(L) minus median(L).",
          "The mean uses every value, so the largest measurement pulls it upward. The median is the middle entry in the sorted list.",
        ],
        answer: b,
      };
    },
  },
  {
    title: "Recover a missing measurement",
    topic: "Mean & median",
    make: (a, b) => {
      const known = [a, a + b, a + 2 * b, a + 5 * b, a + 6 * b];
      const mean = a + 4 * b;
      return {
        prompt:
          "Six measurements have a mean of " +
          mean +
          ". Five of them are " +
          known.join(", ") +
          ". What is the sixth measurement?",
        entries: ["L=" + list(known), "6(" + mean + ")-total(L)"],
        latex: ["L=" + list(known), "6(" + mean + ")-\\operatorname{total}(L)"],
        steps: [
          "Put the five known measurements in L. Evaluate six times the mean minus total(L).",
          "The mean times six gives the full total. Subtract the sum of the five known measurements to isolate the missing one.",
        ],
        answer: a + 10 * b,
      };
    },
  },
  {
    title: "Find a frequency-weighted mean",
    topic: "Tables",
    make: (a, b) => {
      const table = { x: [a, a + b, a + 3 * b], y: [3, 3, 2] };
      return {
        prompt:
          "The table shows the number of rides taken by members of a small transit survey. What is the mean number of rides per member?",
        table,
        headers: ["Rides", "Members"],
        entries: ["total(x₁·y₁)/total(y₁)"],
        latex: ["\\frac{\\operatorname{total}(x_1\\cdot y_1)}{\\operatorname{total}(y_1)}"],
        steps: [
          "Enter the ride counts in x₁ and frequencies in y₁. Use total(x₁·y₁) divided by total(y₁).",
          "Multiplication counts each value as many times as it appears. Divide the weighted sum by the number of members.",
        ],
        answer: a + (9 * b) / 8,
      };
    },
  },
  {
    title: "Locate the median in a frequency table",
    topic: "Tables",
    make: (a, b) => {
      const table = { x: [a, a + b, a + 3 * b, a + 5 * b], y: [b + 1, 2, 4, b + 2] };
      return {
        prompt:
          "The table shows the number of pages read by each member of a book club. What is the median number of pages read?",
        table,
        headers: ["Pages", "Members"],
        entries: ["(total(y₁)+1)/2", "b=[y₁[1],y₁[1]+y₁[2],y₁[1]+y₁[2]+y₁[3]]"],
        latex: [
          "\\frac{\\operatorname{total}(y_1)+1}{2}",
          "b=[y_1[1],y_1[1]+y_1[2],y_1[1]+y_1[2]+y_1[3]]",
        ],
        steps: [
          "Find the middle position with (total(y₁)+1)/2. The list b shows how many members are at or below each of the first three page counts.",
          "Read across the cumulative counts. The middle position falls within the group at the third page count.",
        ],
        answer: a + 3 * b,
        advanced: true,
      };
    },
  },
  {
    title: "Predict from a noisy linear fit",
    topic: "Regression",
    make: (a, b) => {
      const table = {
        x: [0, 1, 2, 3, 4],
        y: [1, -2, 2, -2, 1].map((error, i) => a + b * i + error),
      };
      return {
        prompt:
          "The table records the net change in workshop attendance over five months. Using the least-squares line of best fit, what net change does the line predict at month 7?",
        table,
        headers: ["Month", "Net change"],
        entries: ["y₁ ~ mx₁+c", "7m+c"],
        latex: ["y_1\\sim mx_1+c", "7m+c"],
        steps: [
          "Enter the data and type y₁ ~ mx₁+c on a new line. The tilde fits the model.",
          "Substitute 7 into the fitted line. Use the regression output with full precision.",
        ],
        answer: a + 7 * b,
        advanced: true,
      };
    },
  },
  {
    title: "Read a regression residual",
    topic: "Regression",
    make: (a, b) => {
      const table = {
        x: [0, 1, 2, 3, 4],
        y: [1, -2, 2, -2, 1].map((error, i) => a + b * i + error * (a - 1)),
      };
      return {
        prompt:
          "The table records the net balance of returned and borrowed items at a library kiosk. Find the residual at x = 2 using a least-squares linear model. A residual is observed minus predicted.",
        table,
        headers: ["Day", "Net balance"],
        entries: ["y₁ ~ mx₁+c", "y₁[3]-(2m+c)"],
        latex: ["y_1\\sim mx_1+c", "y_1[3]-(2m+c)"],
        steps: [
          "Fit a line from the table. Its prediction at x = 2 is 2m+c.",
          "The third row is x = 2. Subtract the prediction from the observed y in that row.",
        ],
        answer: 2 * (a - 1),
        advanced: true,
      };
    },
  },
  {
    title: "Find the vertex from a fitted model",
    topic: "Regression",
    make: (a, b) => {
      const table = { x: [0, 2, 4, 6, 8], y: [0, 2, 4, 6, 8].map((x) => (x - a) ** 2 + 3 * b) };
      return {
        prompt:
          "A distance sensor at a fabrication shop produces the values in the table. Fit a quadratic model to the data. At what input x does the model predict its minimum output?",
        table,
        headers: ["Input setting", "Sensor output"],
        entries: ["y₁ ~ px₁^2+qx₁+r", "-q/(2p)"],
        latex: ["y_1\\sim px_1^2+qx_1+r", "\\frac{-q}{2p}"],
        steps: [
          "Enter the table and fit a quadratic in standard form. Check that p is positive, so the vertex is a minimum.",
          "Find the vertex's x-coordinate by evaluating minus q divided by twice p.",
        ],
        answer: a,
        advanced: true,
      };
    },
  },
  {
    title: "Find a growth factor from a table",
    topic: "Regression",
    make: (a, b) => {
      const rate = 1 + (b + 1) / 10;
      const table = {
        x: [0, 1, 2, 3],
        y: [0, 1, 2, 3].map((x) => Number((a * rate ** x).toFixed(5))),
      };
      return {
        prompt:
          "A model for sensor output is exponential and the table shows its outputs at four equally spaced times. What percent does the model increase per time step? Enter the percent as a number without the percent sign.",
        table,
        headers: ["Time", "Output"],
        entries: ["y₁ ~ p·r^(x₁)", "100(r-1)"],
        latex: ["y_1\\sim p\\cdot r^{x_1}", "100(r-1)"],
        steps: [
          "Fit an exponential with base r. The base is the factor the model multiplies by at each step.",
          "Subtract 1 from the factor and multiply by 100 to convert to the requested percent.",
        ],
        answer: 10 * (b + 1),
        advanced: true,
      };
    },
  },
  {
    title: "Solve for three hidden coefficients",
    topic: "Advanced",
    make: (a, b) => {
      const table = { x: [-2, 1, 3], y: [-2, 1, 3].map((x) => a * x * x - b * x + a + b) };
      return {
        prompt:
          "A quadratic f passes through the three points in the table. What is the value of f(5) − f(−4)?",
        table,
        headers: ["x", "f(x)"],
        entries: ["y₁ ~ px₁^2+qx₁+r", "(25p+5q+r)-(16p-4q+r)"],
        latex: ["y_1\\sim px_1^2+qx_1+r", "(25p+5q+r)-(16p-4q+r)"],
        steps: [
          "Fit a quadratic to the three distinct x-values. Three points with distinct x-values determine the three coefficients.",
          "Evaluate the fitted polynomial at 5 and −4, then subtract the two outputs.",
        ],
        answer: 9 * (a - b),
        advanced: true,
      };
    },
  },
  {
    title: "Compare two transformed data sets",
    topic: "Advanced",
    make: (a, b) => {
      const known = [a, a + 2 * b, a + 3 * b, a + 7 * b, a + 8 * b];
      return {
        prompt:
          "List A is " +
          known.join(", ") +
          ". To create List B, the smallest value of A is removed, the largest value is increased by " +
          2 * b +
          ", and each of the resulting values is multiplied by 4. What is the median of B minus the mean of A?",
        entries: [
          "A=" + list(known),
          "B=4" + list([a + 2 * b, a + 3 * b, a + 7 * b, a + 10 * b]),
          "median(B)-mean(A)",
        ],
        latex: [
          "A=" + list(known),
          "B=4" + list([a + 2 * b, a + 3 * b, a + 7 * b, a + 10 * b]),
          "\\operatorname{median}(B)-\\operatorname{mean}(A)",
        ],
        steps: [
          "Enter A and then enter B as four times the remaining values after raising the largest entry.",
          "Subtract the mean of A from the median of B. Use the middle two entries for B, which has four values.",
        ],
        answer: 3 * a + 16 * b,
        advanced: true,
      };
    },
  },
  {
    title: "Combine measurements from two groups",
    topic: "Mean & median",
    make: (a, b) => {
      const first = [a, a + b, a + 3 * b];
      const second = [a - 1, a + 2 * b, a + 4 * b, a + 8 * b];
      return {
        prompt:
          "A technician recorded " +
          first.join(", ") +
          " seconds in the morning and " +
          second.join(", ") +
          " in the afternoon. What is the median time of the pooled measurements?",
        entries: ["A=" + list(first), "B=" + list(second), "median(join(A,B))"],
        latex: [
          "A=" + list(first),
          "B=" + list(second),
          "\\operatorname{median}(\\operatorname{join}(A,B))",
        ],
        steps: [
          "Enter the two lists. Use join(A,B) to build one list with all seven values.",
          "Take the median of the joined list. The middle value is the fourth smallest.",
        ],
        answer: a + 2 * b,
      };
    },
  },
  {
    title: "Find a missing value from two means",
    topic: "Mean & median",
    make: (a, b) => {
      const values = [a, a + b, a + 3 * b, a + 4 * b];
      const mean = a + 2 * b;
      const added = a + 12 * b;
      return {
        prompt:
          "The mean of four recorded measurements " +
          values.join(", ") +
          " is " +
          mean +
          ". A fifth measurement is added, and the mean increases by " +
          2 * b +
          ". What was the added measurement?",
        entries: ["L=" + list(values), "5(mean(L)+" + 2 * b + ")-total(L)"],
        latex: [
          "L=" + list(values),
          "5(\\operatorname{mean}(L)+" + 2 * b + ")-\\operatorname{total}(L)",
        ],
        steps: [
          "Use mean(L) to get the original mean. Add the specified increase and multiply by 5.",
          "Subtract the sum of the four existing measurements from this new total.",
        ],
        answer: added,
      };
    },
  },
  {
    title: "Find a conditional percentage",
    topic: "Tables",
    make: (a, b) => {
      const table = { x: [2 * a, 3 * a, 6 * a], y: [b + 2, b + 9, b + 1] };
      return {
        prompt:
          "The two columns show counts at three booths during a weekend. One morning visitor is selected at random. What percent of the morning visitors went to booth 2? Enter a number without the percent sign.",
        table,
        headers: ["Morning visitors", "Afternoon visitors"],
        entries: ["100x₁[2]/total(x₁)"],
        latex: ["\\frac{100x_1[2]}{\\operatorname{total}(x_1)}"],
        steps: [
          "Treat the rows as booths 1, 2, and 3. The second entry of x₁ is the count for booth 2.",
          "Divide by the total of the morning column and multiply by 100. Enter the exact fraction or a decimal rounded to at least five places.",
        ],
        answer: 300 / 11,
      };
    },
  },
  {
    title: "Evaluate a piecewise price table",
    topic: "Tables",
    make: (a, b) => {
      const table = { x: [2, 5, 9], y: [a + b, a + 4 * b, a + 12 * b] };
      return {
        prompt:
          "The table gives shipping prices at three weights. Between consecutive table weights the price increases at a constant rate, which can differ between intervals. What is the price, in dollars, at 7 kilograms?",
        table,
        headers: ["Weight (kg)", "Price ($)"],
        entries: ["y₁[2]+(7-x₁[2])(y₁[3]-y₁[2])/(x₁[3]-x₁[2])"],
        latex: ["y_1[2]+\\frac{(7-x_1[2])(y_1[3]-y_1[2])}{x_1[3]-x_1[2]}"],
        steps: [
          "Use the rows for 5 and 9 kilograms. Calculate how much the price changes per kilogram on that interval.",
          "Add two kilograms' worth of that increase to the price at 5 kilograms.",
        ],
        answer: a + 8 * b,
      };
    },
  },
  {
    title: "Determine the weight needed to reach a target",
    topic: "Advanced",
    make: (a, b) => {
      const x = [a + b, a + 5 * b, a + 9 * b];
      const y = [4, 7, 3];
      const target = a + 7 * b;
      return {
        prompt:
          "The table shows three measured amounts and their frequencies. New measurements all equal " +
          (a + 11 * b) +
          ". How many new measurements must be added to raise the overall mean to " +
          target +
          "?",
        table: { x, y },
        headers: ["Amount", "Frequency"],
        entries: ["(" + target + "·total(y₁)-total(x₁·y₁))/(" + (a + 11 * b) + "−" + target + ")"],
        latex: [
          "\\frac{" +
            target +
            "\\cdot\\operatorname{total}(y_1)-\\operatorname{total}(x_1\\cdot y_1)}{" +
            (a + 11 * b) +
            "-" +
            target +
            "}",
        ],
        steps: [
          "Compute how far the existing weighted total falls short of having the target mean on its current count.",
          "Each new measurement contributes its excess over the target. Divide the shortfall by that excess.",
        ],
        answer: 8,
        advanced: true,
      };
    },
  },
];

const legacyFamilyCount = 10;
export const LEGACY_DATA_PRACTICE_COUNT = 100 * legacyFamilyCount;

export function dataPracticeQuestion(index: number, variant: number) {
  const family = dataFamilies[index]!;
  const [a, b] =
    variant < 100
      ? [2 + (variant % 10), 1 + Math.floor(variant / 10)]
      : [12 + ((variant - 100) % 40), 1 + Math.floor((variant - 100) / 40)];
  return {
    ...family.make(a, b),
    title: family.title,
    topic: family.topic,
    method: "data" as const,
  };
}

export function legacyDataPracticeQuestion(index: number) {
  return dataPracticeQuestion(index % legacyFamilyCount, Math.floor(index / legacyFamilyCount));
}

export function dataFamilyIndices(topic: DataPracticeTopic) {
  return dataFamilies.flatMap((family, index) => (family.topic === topic ? [index] : []));
}
