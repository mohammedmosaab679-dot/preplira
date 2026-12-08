/**
 * Christmas in the Competitive section: the Christmas wheel, the Christmas crate (first one free)
 * and one Christmas question a day, all until the end of 26 December (Cairo time), like the Winter
 * update. The server checks every window (migration 0024). Answer keys live only in that migration;
 * keep the dates here in step with `christmas_question_key` there.
 */
import { WINTER_END, winterActive } from "./winter-update";

export const CHRISTMAS_END = WINTER_END;
export const CHRISTMAS_CRATE_COST = 6000;
export const CHRISTMAS_QUESTION_CREDITS = 100;

export function christmasActive(now: number) {
  return winterActive(now);
}

/** Today's date in Cairo as YYYY-MM-DD. */
export function cairoDay(now: number) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(now);
}

/** "3h 05m 09s" until a moment, never negative. */
export function countdown(until: number, now: number) {
  const total = Math.max(0, Math.floor((until - now) / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${hours}h ${pad(minutes)}m ${pad(seconds)}s`;
}

export type ChristmasQuestion = {
  subject: "English" | "Math";
  passage?: string;
  stem: string;
  choices: readonly [string, string, string, string];
};

export const CHRISTMAS_QUESTIONS: Readonly<Record<string, ChristmasQuestion>> = {
  "2026-12-08": {
    subject: "Math",
    stem: "A holiday bakery sells gingerbread cookies for $3 each and cups of cocoa for $4 each. On one day it sold 85 of these items for a total of $295. How many cups of cocoa did it sell?",
    choices: ["35", "40", "45", "50"],
  },
  "2026-12-09": {
    subject: "English",
    passage:
      "The town's winter market began as a small gathering of farmers selling preserved fruit. ______ it draws visitors from across the region, and its organizers now plan the event a full year in advance.",
    stem: "Which choice completes the text with the most logical transition?",
    choices: ["Today,", "Similarly,", "For example,", "Nevertheless,"],
  },
  "2026-12-10": {
    subject: "Math",
    stem: "A string of lights is 6 meters long. It has a bulb at each end and a bulb every 15 centimeters in between. How many bulbs are on the string?",
    choices: ["39", "40", "41", "42"],
  },
  "2026-12-11": {
    subject: "English",
    passage: "The heavy snow that fell overnight ______ the mountain roads impassable until noon.",
    stem: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["render", "rendering", "rendered", "to render"],
  },
  "2026-12-12": {
    subject: "Math",
    stem: "The function h(t) = −5t² + 20t + 1 gives the height, in meters, of a snowball t seconds after it is thrown. What is the maximum height, in meters, that the snowball reaches?",
    choices: ["19", "21", "20", "25"],
  },
  "2026-12-13": {
    subject: "English",
    passage:
      "Ice fishers on northern lakes once judged ice by its color: clear, dark ice was trusted, while white, cloudy ice was avoided. Researchers measuring ice strength have found the rule largely sound, because cloudy ice often forms from refrozen snow and holds trapped air that weakens it. Still, they caution that color alone cannot reveal thinning caused by currents beneath the surface.",
    stem: "Which choice best states the main idea of the text?",
    choices: [
      "Researchers have shown that clear ice is always safe to walk on.",
      "Ice fishers no longer rely on color to judge whether ice is safe.",
      "A traditional color rule for judging ice is mostly supported by research, though it has limits.",
      "Currents beneath frozen lakes are the main cause of cloudy ice.",
    ],
  },
  "2026-12-14": {
    subject: "Math",
    stem: "A gift box is a closed rectangular prism measuring 30 cm by 20 cm by 10 cm. What is the least area of wrapping paper, in square centimeters, that covers the whole box with no overlap?",
    choices: ["2,200", "1,100", "2,600", "6,000"],
  },
  "2026-12-15": {
    subject: "English",
    passage:
      "While researching a topic, a student has taken the following notes:\n• The Saint Lucia festival is celebrated in Sweden on 13 December.\n• A girl chosen to represent Lucia wears a crown of candles.\n• The festival falls during one of the darkest times of the year.",
    stem: "The student wants to emphasize the festival's connection to the season. Which choice most effectively uses relevant information from the notes to do this?",
    choices: [
      "Celebrated on 13 December, the Saint Lucia festival falls during one of the darkest times of the year.",
      "In Sweden, a girl chosen to represent Lucia wears a crown of candles.",
      "The Saint Lucia festival is celebrated in Sweden.",
      "During a Swedish festival, a crown of candles is worn by a girl chosen to represent Lucia.",
    ],
  },
  "2026-12-16": {
    subject: "Math",
    stem: "A winter coat priced at $160 is discounted by 25%. A 10% sales tax is then applied to the discounted price. What is the final price of the coat?",
    choices: ["$128", "$136", "$144", "$132"],
  },
  "2026-12-17": {
    subject: "English",
    passage:
      "Although the choir had rehearsed for weeks, its first holiday concert was ______: several singers missed their cues, and the piano drifted out of tune during the final carol.",
    stem: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["polished", "uneven", "celebrated", "lengthy"],
  },
  "2026-12-18": {
    subject: "Math",
    stem: "Mia wants to buy a $420 telescope. She already has $60 and saves $45 each week. After how many weeks will she first have enough money?",
    choices: ["6", "7", "8", "9"],
  },
  "2026-12-19": {
    subject: "English",
    passage:
      "The recipe for the holiday cake calls for three warming ______ cinnamon, ginger, and cloves.",
    stem: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["spices;", "spices:", "spices, and", "spices"],
  },
  "2026-12-20": {
    subject: "Math",
    stem: "A flat circular wreath has an outer diameter of 50 cm and an inner diameter of 30 cm. What is the area of the wreath, in square centimeters?",
    choices: ["400π", "100π", "800π", "1,600π"],
  },
  "2026-12-21": {
    subject: "English",
    passage:
      "The winter solstice, which falls on 21 or 22 December in the Northern Hemisphere, has the shortest period of daylight of the year. Yet the coldest weeks usually arrive later, in January, because oceans and land keep losing the heat they stored over the summer for weeks after the solstice.",
    stem: "According to the text, why do the coldest weeks usually come after the solstice?",
    choices: [
      "Days keep getting shorter through January.",
      "Oceans and land keep losing stored heat after the solstice.",
      "The solstice falls on a different date each year.",
      "Snow cover reflects more sunlight in January.",
    ],
  },
  "2026-12-22": {
    subject: "Math",
    stem: "A town's holiday light display used 2,000 bulbs in 2020, and the number of bulbs has increased by 10% each year since. Which expression gives the number of bulbs t years after 2020?",
    choices: ["2,000(0.1)ᵗ", "2,000 + 200t", "2,200t", "2,000(1.1)ᵗ"],
  },
  "2026-12-23": {
    subject: "English",
    passage:
      "Adult male reindeer shed their antlers in early winter. ______ pregnant females usually keep theirs until spring, which may help them defend feeding spots in the snow.",
    stem: "Which choice completes the text with the most logical transition?",
    choices: ["However,", "Therefore,", "Similarly,", "In addition,"],
  },
  "2026-12-24": {
    subject: "Math",
    stem: "Five friends sent 12, 15, 15, 20 and 38 holiday cards. If the value 38 is removed, which statement about the remaining four values is true?",
    choices: [
      "The mean and the median both decrease.",
      "Only the median decreases.",
      "The mean and the median both stay the same.",
      "Only the mean decreases.",
    ],
  },
  "2026-12-25": {
    subject: "English",
    passage:
      "On Christmas morning the house was so quiet that even the ticking of the hall clock seemed ______, as if it, too, were waiting for the children to wake.",
    stem: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["furious", "careless", "hesitant", "ancient"],
  },
  "2026-12-26": {
    subject: "Math",
    stem: "A snowplow clears a 12 km road. The distance left to clear, in km, t hours after it starts is d(t) = 12 − 1.5t. What does 1.5 represent?",
    choices: [
      "The number of hours needed to clear the road",
      "The total length of the road",
      "The distance left to clear after one hour",
      "The number of kilometers cleared each hour",
    ],
  },
};

export type ChristmasQuestionResult = {
  day: string;
  choice: number;
  correct: boolean;
  answer: number;
  credits: number;
};

export type ChristmasQuestionStatus = {
  open: boolean;
  day: string;
  resetsAt: string;
  result: ChristmasQuestionResult | null;
};
