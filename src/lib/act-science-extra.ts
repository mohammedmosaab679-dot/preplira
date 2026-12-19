import type { ActScienceGenerator } from "./act-forms";
function q(
  skill: string,
  prompt: string,
  a: string | number,
  b: string | number,
  c: string | number,
  d: string | number,
  explanation: string,
) {
  return {
    skill,
    prompt,
    answer: String(a),
    wrong: [String(b), String(c), String(d)] as [string, string, string],
    explanation,
  };
}
export const ACT_SCIENCE_EXTRA: ActScienceGenerator[] = [
  {
    id: "sd-shadow",
    kind: "data",
    make(r) {
      const h = r.int(4, 19) * 10,
        step = r.int(3, 12),
        base = r.int(5, 20),
        j = r.int(1, 3);
      const lengths = [base + 4 * step, base + step, base, base + step, base + 4 * step];
      return {
        passage: {
          id: "shadow",
          title: "Tracking a shadow",
          paragraphs: [
            `A student placed a vertical rod ${h} cm tall on a level board outdoors. Every hour from 10 AM through 2 PM the student measured the distance from the base of the rod to the tip of its shadow. The board remained in place throughout the day.`,
            "For vertical objects at the same place and time, shadow length is proportional to object height. The higher the Sun is above the horizon, the shorter the shadow of a fixed rod.",
          ],
          table: {
            caption: "Shadow measurements",
            headers: ["Hour (24-hour clock)", "Length (cm)"],
            rows: lengths.map((v, i) => [String(10 + i), String(v)]),
          },
        },
        questions: [
          q(
            "Read a table",
            "At which observation was the Sun highest above the horizon?",
            12,
            10,
            11,
            14,
            "The shortest recorded shadow occurs at noon. The passage links shorter shadows to a higher Sun.",
          ),
          q(
            "Compare data",
            `By how many centimeters did the shadow shorten between 10 and ${10 + j}?`,
            lengths[0]! - lengths[j]!,
            step,
            2 * step,
            5 * step,
            `Subtract the later length of ${lengths[j]} cm from the initial measurement of ${lengths[0]} cm to find the decrease.`,
          ),
          q(
            "Apply a model",
            `What length in cm would a second rod ${2 * h} cm tall cast at noon?`,
            base * 2,
            base,
            base * 3,
            base * 4,
            "Doubling the height doubles the shadow at the same time. Use twice the noon measurement.",
          ),
          q(
            "Interpret trends",
            "Which statement agrees with the measurements?",
            "Equal intervals on either side of noon gave equal lengths.",
            "The length decreased by the same amount each hour.",
            "The length doubled between every pair of readings.",
            "The two longest shadows occurred an hour apart.",
            "Compare the two outer rows and then the two adjacent to noon. Each corresponding pair matches.",
          ),
          q(
            "Experimental design",
            "Which change would best determine when the shortest shadow occurred to the nearest minute?",
            "Measure every minute around noon.",
            "Measure a taller rod at the same five hours.",
            "Repeat only the first measurement on several days.",
            "Replace the board with a larger board at noon.",
            "Finer time intervals near the minimum can locate it more precisely than the hourly observations.",
          ),
          q(
            "Controls",
            "Which quantity was kept constant across all five measurements?",
            "Height of the rod",
            "Angle of the Sun",
            "Length of the shadow",
            "Time of observation",
            "The same vertical rod remained on the board as the Sun and its shadow changed.",
          ),
          q(
            "Model testing",
            `A second vertical rod cast a shadow of ${3 * base} cm at noon. What was its height in cm?`,
            3 * h,
            h,
            2 * h,
            4 * h,
            "The shadow is three times the reference length at noon, so the height must also be tripled.",
          ),
        ],
      };
    },
  },
  {
    id: "sd-insulation",
    kind: "research",
    make(r) {
      const start = r.int(74, 90),
        a = r.int(7, 11),
        b = r.int(3, 6);
      return {
        passage: {
          id: "wrap",
          title: "Heat loss from containers",
          paragraphs: [
            `A class filled identical metal cups with equal amounts of water at ${start}°C. Cup A was bare. Cup B had a felt sleeve. Cup C had a felt sleeve and a lid. The cups stood on the same bench in a room at 20°C. Temperature probes remained in the water for 15 minutes.`,
            "The students wanted to distinguish heat loss through the sides of a cup from heat loss at its open top. Each treatment was tested once.",
          ],
          table: {
            caption: "Water temperature (°C)",
            headers: ["Minutes", "A", "B", "C"],
            rows: [0, 1, 2, 3].map((i) =>
              [5 * i, start - a * i, start - b * i, start - (b - 2) * i].map(String),
            ),
          },
        },
        questions: [
          q(
            "Read a table",
            "What temperature in °C was recorded for Cup B after 15 minutes?",
            start - 3 * b,
            start - 3 * a,
            start - 3 * (b - 2),
            start,
            "Find the final row and read the entry under B, the cup with a sleeve but no lid.",
          ),
          q(
            "Identify controls",
            "Which comparison isolates the effect of the lid on a sleeved cup?",
            "B and C",
            "A and B",
            "A and C",
            "A at 5 and 15 minutes",
            "Both B and C have felt sleeves. Only C also has a lid over the water.",
          ),
          q(
            "Calculate changes",
            "How many degrees Celsius less did Cup C cool than Cup B in 15 minutes?",
            6,
            2,
            4,
            8,
            "The initial temperatures match. Subtract the final temperature in B from the final temperature in C.",
          ),
          q(
            "Experimental design",
            "Which additional treatment completes all combinations of a sleeve and a lid?",
            "A lid without a sleeve",
            "A sleeve without a lid",
            "A sleeve and a lid",
            "Neither a sleeve nor a lid",
            "The bare cup, sleeved cup and covered sleeved cup leave only the covered bare cup untested.",
          ),
          q(
            "Evaluate claims",
            "Which result challenges the claim that a sleeve alone prevents all cooling?",
            "Cup B cooled below its starting temperature.",
            "Cup C stayed warmer than Cup A.",
            "Cup A cooled at a steady rate.",
            "The three cups started at the same temperature.",
            "Cup B has a sleeve alone. Its decrease in temperature directly contradicts complete prevention of cooling.",
          ),
          q(
            "Rate",
            "What was the average cooling rate of Cup A in °C per minute?",
            a / 5,
            a,
            b / 5,
            3 * a,
            `Cup A lost ${3 * a} degrees in 15 minutes. Divide the total loss by the elapsed time.`,
          ),
          q(
            "Reliability",
            "How could the class estimate variation between trials of the same treatment?",
            "Repeat each setup independently with fresh water.",
            "Take readings more frequently in the original cups.",
            "Use a different sleeve thickness for each trial.",
            "Start each trial at a different temperature.",
            "Repeated runs under the same conditions reveal how much the result varies from trial to trial.",
          ),
        ],
      };
    },
  },
  {
    id: "sd-echo",
    kind: "viewpoints",
    make(r) {
      const t = r.int(5, 19),
        s = r.int(2, 8),
        dist = 17 * t;
      return {
        passage: {
          id: "echo",
          title: "A delayed sound",
          paragraphs: [
            `A microphone recorded a sharp pulse and then a second pulse ${t * 100} milliseconds later. The speaker and microphone were side by side facing a wall ${dist} meters away. Sound traveled at 340 meters per second. There are 1,000 milliseconds in a second.`,
            "Student 1: The second pulse is an echo. Sound travels to the wall and back. The time delay equals the total distance traveled divided by the speed of sound.",
            "Student 2: The recording device creates a delayed copy of every pulse. The delay is fixed by the electronics and is independent of the wall. The speaker emits only one pulse.",
            `For a second trial the students moved the speaker and microphone together ${17 * s} meters farther away from the wall. No settings on the equipment were changed.`,
          ],
        },
        questions: [
          q(
            "Model reasoning",
            "How far in meters did sound travel in the first trial according to the echo explanation, from emission to return?",
            2 * dist,
            dist,
            3 * dist,
            4 * dist,
            "The return path is as long as the outgoing path, so double the distance to the wall.",
          ),
          q(
            "Prediction",
            "What delay in milliseconds would Student 2 predict in the second trial?",
            100 * t,
            100 * (t + s),
            50 * t,
            100 * (t + s + 1),
            "The electronic delay is fixed in this model and does not depend on wall distance.",
          ),
          q(
            "Prediction",
            "What increase in delay in milliseconds would Student 1 predict in the second trial?",
            100 * s,
            50 * s,
            200 * s,
            0,
            `The extra round trip is ${34 * s} meters. Divide by 340 and multiply by 1,000 to convert seconds to milliseconds.`,
          ),
          q(
            "Common ground",
            "Both accounts are consistent with which statement?",
            "The speaker emits a single pulse.",
            "The wall creates the later pulse.",
            "The recording device adds a pulse.",
            "The delay must change with distance.",
            "Both accounts start with one emitted pulse and disagree on how the second recorded pulse arises.",
          ),
          q(
            "Testing models",
            "Which observation would most favor Student 2 over Student 1?",
            "The same delay persists when the wall is removed in an open field.",
            "The delay doubles when wall distance doubles.",
            "The delayed pulse disappears when the wall is removed.",
            "The delay falls when the equipment approaches the wall.",
            "A persistent delay without a reflecting wall agrees with an internal electronic copy and challenges the echo account.",
          ),
          q(
            "Units",
            "How many seconds separated the first pair of pulses?",
            t / 10,
            t / 100,
            t,
            t * 10,
            "Convert the observed milliseconds to seconds by dividing the recorded delay by one thousand.",
          ),
          q(
            "Assumptions",
            "For a fixed distance, which change would shorten the delay in Student 1’s equation?",
            "Increasing the speed of sound",
            "Decreasing the speed of sound",
            "Increasing the pulse volume alone",
            "Reducing the microphone sensitivity alone",
            "In the echo equation the speed is the denominator. A larger denominator reduces travel time.",
          ),
        ],
      };
    },
  },
];
