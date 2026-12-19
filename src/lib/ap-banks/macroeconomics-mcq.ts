import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

/**
 * AP Macroeconomics Section I: 60 multiple-choice questions on the six CED units (basic
 * concepts, economic indicators, national income and price determination, the financial
 * sector, stabilization policies, the open economy). Seeded templates carry the calculations
 * (multipliers, real GDP, inflation, money creation, comparative advantage); written items
 * carry graphs described in words, scenarios and tables. Every country and firm is invented.
 */

const SK1 = "Basic economic concepts";
const SK2 = "Economic indicators and the business cycle";
const SK3 = "National income and price determination";
const SK4 = "Financial sector";
const SK5 = "Long-run consequences of stabilization policies";
const SK6 = "Open economy: international trade and finance";

/** Number with a true minus sign, at most d decimals, no trailing zeros. */
const N = (x: number, d = 1) => {
  const s = String(Math.round(x * 10 ** d) / 10 ** d);
  return s.replace("-", "−");
};
const C = (x: number) => Math.round(x).toLocaleString("en-US");

type Made = ReturnType<ApMcqTemplate["make"]>;
function mk(
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Made {
  const all = [answer, ...wrong].map((c) => c.trim());
  if (new Set(all).size !== 4) throw new Error("repeated choice");
  return { prompt, answer, wrong, explanation, ...(passage ? { passage } : {}) };
}
const tpl = (id: string, skill: string, make: ApMcqTemplate["make"]): ApMcqTemplate => ({
  id: `mac-t-${id}`,
  skill,
  make: (r) => {
    let last: unknown;
    for (let tries = 0; tries < 12; tries++) {
      try {
        return make(r);
      } catch (error) {
        last = error;
      }
    }
    throw last;
  },
});

type W = ApBank["mcq"][number];
let counter = 0;
/** A written item; the key is listed first and placed at a rotating position. */
const q = (
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): W => {
  const i = counter % 4;
  const choices = [...wrong];
  choices.splice(i, 0, key);
  const id = `mac-w${String(++counter).padStart(3, "0")}`;
  return { id, skill, prompt, choices, answer: i, explanation, ...(passage ? { passage } : {}) };
};

// ---------------------------------------------------------------- shared stimuli
const TRADE_SET: TrackPassage = {
  id: "mac-set-trade",
  title: "Output per worker-hour in Nordland and Sudmark",
  intro:
    "Two countries use only labor to produce wheat and cloth. The table shows what one worker can produce in one hour.",
  table: {
    caption: "Output per worker-hour",
    headers: ["Country", "Wheat (bushels)", "Cloth (yards)"],
    rows: [
      ["Nordland", "6", "3"],
      ["Sudmark", "2", "2"],
    ],
  },
};
const PPC_SET: TrackPassage = {
  id: "mac-set-ppc",
  title: "A production possibilities curve for Teralia",
  intro:
    "Teralia produces capital goods and consumer goods. Its production possibilities curve is bowed outward from the origin, with capital goods on the vertical axis. Point A lies on the curve, point B lies inside the curve, and point C lies outside the curve.",
  paragraphs: [
    "Point A shows 40 units of capital goods and 60 units of consumer goods. Point B shows 30 units of capital goods and 40 units of consumer goods. Point C shows 55 units of capital goods and 80 units of consumer goods.",
  ],
};
const LABOR_SET: TrackPassage = {
  id: "mac-set-labor",
  title: "Labor market data for Kestrel",
  intro: "Kestrel's statistics bureau reports the following for the civilian noninstitutional population aged 16 and over.",
  table: {
    caption: "Kestrel labor market (millions of people)",
    headers: ["Category", "People"],
    rows: [
      ["Employed", "120"],
      ["Unemployed and actively searching", "10"],
      ["Not in the labor force", "70"],
      ["Total population aged 16 and over", "200"],
    ],
  },
};
const CPI_SET: TrackPassage = {
  id: "mac-set-cpi",
  title: "Prices and wages in Brantland",
  intro: "A price index with base year 2020 and the average hourly nominal wage are reported for three years.",
  table: {
    caption: "Brantland price level and wages",
    headers: ["Year", "CPI (2020 = 100)", "Average hourly wage"],
    rows: [
      ["2022", "110", "$22.00"],
      ["2023", "121", "$23.10"],
      ["2024", "125.8", "$25.15"],
    ],
  },
};

// ---------------------------------------------------------------- written: units 1 and 2
const U1: W[] = [
  q(SK1, "Which statement best defines scarcity?", "Unlimited human wants exceed the limited resources available to satisfy them", ["Poor countries cannot afford to buy enough basic goods and services from wealthier countries", "Markets sometimes fail to produce the goods that people need", "Governments restrict output of goods that harm the environment"], "Scarcity arises because wants are unlimited while land, labor, capital and entrepreneurship are limited. It applies to rich and poor economies alike, not only to shortages caused by market failure or policy."),
  q(SK1, "A student spends two hours studying economics instead of working at a job that pays $15 per hour. Which is the opportunity cost of the two hours of studying?", "The $30 of wages forgone, which is the value of the next best use of the time", ["Zero, because the student paid nothing at the moment of studying", "The price of the economics textbook, because it is the only monetary cost", "The $30 of wages forgone plus the full purchase price of the required economics textbook"], "Opportunity cost is the value of the next best alternative given up. Here that is two hours of wages; the textbook is bought either way, so adding it double counts a cost unrelated to the choice."),
  q(SK1, "A production possibilities curve for guns and butter is bowed outward from the origin. This shape most directly reflects", "increasing opportunity costs, because resources are not equally well suited to both goods", ["constant opportunity costs, because the two goods use the same resources", "decreasing opportunity costs, because specialization raises productivity", "a point of allocative efficiency at every output combination, because every point on the curve matches consumer preferences"], "A bowed-out curve means each extra unit of one good costs more units of the other, since resources differ in suitability. A straight line would imply constant costs and identical resources."),
  q(SK1, "A major new technology doubles the output of capital goods but leaves the production of consumer goods unchanged. The production possibilities curve will", "pivot outward along the capital goods axis only", ["shift inward along both axes", "shift outward by the same amount along both axes", "stay in place, with the economy moving to a point outside it"], "Technology that improves only one industry raises the maximum of that good while the other axis intercept stays fixed, so the curve pivots. Only improvements in both sectors shift it out in parallel."),
  q(SK1, "A hurricane destroys much of a coastal economy's factories and ports, but no one is harmed. The economy's production possibilities curve will most likely", "shift inward because the stock of capital has fallen", ["shift outward because reconstruction raises output", "remain unchanged because the labor force is the same", "become a straight line because opportunity costs are constant"], "The curve depends on the quantity and quality of resources. Destroyed capital lowers the maximum possible output of both goods, so the whole curve moves inward, even if workers survive."),
  q(SK1, "In a given year an economy produces at a point inside its production possibilities curve. Which is the most likely explanation?", "Some resources are unemployed or used inefficiently", ["The economy has achieved productive efficiency and allocative efficiency", "The country has used up some of its nonrenewable resources", "The production possibilities curve has shifted outward"], "Points inside the curve mean the economy could produce more of at least one good without giving up any other. That is the signature of idle or misallocated resources, such as high unemployment."),
  q(SK1, "Every point on a production possibilities curve represents", "productive efficiency, because no more of one good can be made without making less of the other", ["allocative efficiency, because the mix matches consumer preferences", "full employment of consumers but unemployment of resources", "an output combination that the economy cannot currently attain with its present resources and technology"], "Productive efficiency means using resources fully so that more of one good requires less of the other. Whether the mix is what society wants (allocative efficiency) depends on preferences and is not guaranteed."),
  q(SK1, "A country receives a large inflow of working-age immigrants whose skills match its existing workforce. Its production possibilities curve will", "shift outward for both goods", ["shift inward for both goods", "shift outward for only the good that uses more labor", "not shift, because immigrants only change the point of production"], "More labor raises the quantity of a resource, expanding the maximum possible output of both goods. Because the skills match existing workers, both goods are affected rather than a single sector."),
  q(SK1, "Country X can produce a unit of a good at a lower opportunity cost than country Y. Country X therefore", "has a comparative advantage in that good", ["has an absolute advantage in that good", "must also have an advantage in all other goods", "cannot gain from trading that good with country Y"], "Comparative advantage is defined by lower opportunity cost, not by higher output per worker. A country can have it even without an absolute advantage, which is why both sides can gain from trade."),
  q(SK1, "Country A is more productive than country B in producing every good. According to the principle of comparative advantage,", "both countries can gain if each specializes in the good it produces at lower opportunity cost", ["country A should produce everything and not trade with country B", "country B cannot benefit from trade because it lacks any advantage", "trade benefits country A only, because it is more productive and gains more from each exchange with country B"], "Even when one country has an absolute advantage in everything, opportunity costs differ, so each has a comparative advantage somewhere. Specializing there and trading lets both consume more."),
  q(SK1, "Specialization according to comparative advantage and trade allow a country to", "consume combinations of goods outside its own production possibilities curve", ["produce combinations of goods outside its own production possibilities curve", "eliminate scarcity of the goods it imports", "raise its opportunity cost of producing the good it exports"], "Trade changes what a country can consume, not what it can produce; consumption can lie beyond the domestic curve. Scarcity remains, and the curve for production is unchanged by trade alone."),
  q(SK1, "A baker's industrial oven is an example of which factor of production, and what is the income it earns?", "Capital, which earns interest", ["Land, which earns rent", "Labor, which earns wages", "Entrepreneurship, which earns interest"], "Tools, machinery and buildings used to produce goods are capital, whose payment is interest. Land earns rent, labor earns wages and entrepreneurship earns profit."),
  q(SK1, "In the simple circular flow model with only households and firms, households", "sell resources in the factor market and receive income in return", ["sell goods in the product market and receive profit in return", "buy resources in the factor market and pay firms for them", "save all income in the financial market before spending any of it"], "Households own the factors of production and sell them to firms in factor markets for wages, rent, interest and profit. They then use that income to buy goods in product markets."),
  q(SK1, "A government that spends additional revenue on military equipment rather than on public schools illustrates", "opportunity cost, because the schools are the next best use of the funds", ["comparative advantage, because defense is cheaper to produce", "absolute advantage, because government is more productive than firms", "a movement to a point outside the production possibilities curve that the extra revenue makes attainable"], "Resources are scarce, so choosing one use means giving up another. The forgone schools measure the opportunity cost of the equipment, regardless of how the revenue was raised."),
  q(SK1, "A tariff on imported steel raises the domestic price of steel. Compared with free trade, the tariff will most likely", "reduce the total gains from trade between the two countries", ["increase the total gains from trade by protecting domestic producers", "lower the opportunity cost of steel in the importing country", "raise the importing country's consumption beyond its production possibilities"], "A tariff discourages specialization by comparative advantage, so each country moves toward producing goods it makes at higher cost. Domestic steel producers gain, but the combined gains from trade shrink."),
  q(SK1, "Which change would most clearly shift a country's production possibilities curve outward over time?", "An increase in the education and training of the workforce", ["A fall in the unemployment rate during an expansion", "A shift in consumer demand away from one good and toward another good", "An increase in the country's budget deficit"], "Higher human capital raises the quality of labor and therefore potential output. Falling unemployment moves production toward the curve, and demand shifts only change the mix, not the curve itself."),
  q(SK1, "Using the table, which country has a comparative advantage in producing wheat, and why?", "Nordland, because giving up half a yard of cloth per bushel is less costly than Sudmark giving up one yard", ["Sudmark, because its opportunity cost of wheat is one yard of cloth per bushel", "Nordland, because it produces more wheat per hour than Sudmark, so absolute and comparative advantage coincide", "Neither country, because each has a lower opportunity cost of cloth"], "Nordland gives up 3 ÷ 6 = 0.5 yard of cloth per bushel while Sudmark gives up 2 ÷ 2 = 1 yard. Lower opportunity cost, not greater output, defines comparative advantage.", TRADE_SET),
  q(SK1, "Based on the table, which statement is true?", "Nordland has an absolute advantage in both goods but a comparative advantage only in wheat", ["Nordland has a comparative advantage in both goods because it is more productive than Sudmark in each", "Sudmark has an absolute advantage in cloth because its opportunity cost is lower", "Neither country has an absolute advantage in either good"], "Nordland produces more of each good per hour, so it has absolute advantage in both. Its opportunity cost of cloth is 2 bushels versus Sudmark's 1, so Sudmark holds the comparative advantage in cloth.", TRADE_SET),
  q(SK1, "The two countries agree to trade. Which price for one yard of cloth, in bushels of wheat, would make both countries better off?", "1.5 bushels", ["0.5 bushel", "2.5 bushels", "3 bushels"], "A yard of cloth costs Nordland 2 bushels and Sudmark 1 bushel to make. A price between 1 and 2 bushels lets Sudmark sell cloth for more than its cost and Nordland buy it for less.", TRADE_SET),
  q(SK1, "If the countries specialize and trade, which pattern results?", "Nordland exports wheat and imports cloth", ["Nordland exports cloth and imports wheat", "Sudmark exports wheat and imports cloth", "Neither country imports, since each can produce both goods"], "Each country exports the good in which it has the lower opportunity cost. Nordland's lower cost is in wheat and Sudmark's in cloth, so Nordland sells wheat and buys cloth.", TRADE_SET),
  q(SK1, "Which point on the described curve is unattainable for Teralia given its current resources and technology?", "Point C, because it lies outside the curve", ["Point A, because it lies on the curve", "Point B, because it lies inside the curve", "Every point on the graph, because resources are scarce and wants are unlimited"], "Output combinations beyond the production possibilities curve require more resources or better technology than Teralia has. Points on or inside the curve are attainable, though inside points are inefficient.", PPC_SET),
  q(SK1, "Moving from point B to point A would require Teralia to", "put its idle or misallocated resources to productive use", ["give up some consumer goods to make more capital goods", "adopt a technology that raises productivity in both industries", "acquire more land and labor than it currently has"], "Point B is inside the curve, so moving to point A raises output of both goods with existing resources by eliminating waste. No resource growth or technological change is needed.", PPC_SET),
  q(SK1, "If Teralia devotes a larger share of its resources to capital goods today, its production possibilities curve in the future will most likely", "shift outward, because capital goods raise future production capacity", ["shift inward, because fewer consumer goods are made", "not change, because the curve depends only on current consumption", "become a straight line, because the opportunity cost of capital goods becomes constant"], "Investment adds to the capital stock, which raises potential output of both goods later. The cost is forgone consumer goods now, which is the trade-off the curve illustrates.", PPC_SET),
  q(SK1, "At point A, what is the opportunity cost to Teralia of producing the next unit of consumer goods?", "The units of capital goods that must be given up, which rise as more consumer goods are made", ["Zero, because point A is an efficient point", "A constant quantity of capital goods at every point on the curve, since resources are equally suited to both goods", "The units of consumer goods already produced at point B"], "Along a bowed-out curve the capital goods sacrificed per extra consumer good increase as the economy specializes more in consumer goods. Efficiency does not remove opportunity cost.", PPC_SET),
];

const U2: W[] = [
  q(SK2, "Which transaction is counted in the current year's gross domestic product?", "A newly built house sold by a construction company to a family", ["The resale of a house built ten years ago", "A government Social Security payment to a retiree", "The purchase of shares of stock in an existing company on a stock exchange"], "GDP counts the market value of final goods and services produced in the year. Resales, transfer payments and financial asset purchases do not reflect new production, so they are excluded."),
  q(SK2, "A bakery buys flour for $500 and sells bread made with it to consumers for $2,000. How should these transactions be treated in GDP?", "Only the $2,000 of bread is counted, because flour is an intermediate good", ["Both the $500 of flour and the $2,000 of bread are counted, for a total of $2,500", "Only the $500 of flour is counted, because it is the input", "Only the $1,500 profit is counted"], "Counting intermediate goods as well as final goods would double count the flour's value, which is already included in the bread's price. GDP counts final sales only."),
  q(SK2, "Which of the following is included in the investment component of GDP?", "A firm's purchase of a new delivery truck", ["A household's purchase of corporate bonds", "A worker's purchase of stock shares", "A government payment to unemployed workers"], "In national income accounting, investment is spending on new capital goods, new housing and inventory change. Buying financial assets or receiving transfers is not production of new capital."),
  q(SK2, "In an economy, gross investment is $900 billion and depreciation is $300 billion. Net investment is", "$600 billion, and the capital stock is growing", ["$1,200 billion, and the capital stock is growing", "$600 billion, and the capital stock is shrinking", "−$600 billion, and the capital stock is shrinking"], "Net investment equals gross investment minus depreciation, here 900 − 300 = 600. Because it is positive, new capital exceeds the capital wearing out and the stock expands."),
  q(SK2, "Which statement best explains why real GDP is a better measure of changes in output than nominal GDP?", "Real GDP removes the effect of price level changes", ["Real GDP includes the value of nonmarket household production", "Real GDP excludes the value of imports from other countries", "Real GDP is always larger than nominal GDP"], "Nominal GDP rises whenever prices rise even if output is flat. Real GDP values output at base-year prices, so changes reflect quantities produced rather than the price level."),
  q(SK2, "Why does the consumer price index tend to overstate the true rise in the cost of living?", "Consumers substitute toward cheaper goods and the fixed basket does not adjust", ["It includes the prices of goods that are produced only domestically and excludes imports", "It excludes the prices of services such as health care", "It measures prices of capital goods rather than consumer goods"], "The CPI prices a fixed basket, so it ignores substitution toward relatively cheaper goods and quality improvements. Both biases push measured inflation above the true change in living costs."),
  q(SK2, "Which of the following is the main difference between the GDP deflator and the consumer price index?", "The deflator covers all goods and services produced domestically, while the CPI covers a basket bought by consumers", ["The deflator covers only imported goods, while the CPI covers domestic goods", "The deflator uses a fixed basket, while the CPI changes its basket every month", "The deflator measures changes in nominal wages, while the CPI measures the prices of capital goods and equipment"], "The GDP deflator reflects prices of everything produced in the country, including investment and government goods, while the CPI uses a fixed basket of consumer purchases including imports."),
  q(SK2, "A computer programmer loses her job when her firm closes during a recession. Which type of unemployment is this?", "Cyclical unemployment", ["Frictional unemployment", "Structural unemployment", "Seasonal unemployment that is part of the natural rate"], "Job loss caused by a fall in aggregate demand during a downturn is cyclical. Frictional involves searching between jobs, and structural involves a mismatch of skills or location."),
  q(SK2, "A steelworker is laid off after the mill closes permanently and needs retraining for jobs that now exist in other industries. This is an example of", "structural unemployment", ["frictional unemployment", "cyclical unemployment", "underemployment that is not counted as unemployment"], "Structural unemployment results from a mismatch between workers' skills or locations and the available jobs, often after technology or trade permanently changes an industry."),
  q(SK2, "A recent graduate has quit one job and is searching for a better match. If the economy is at the natural rate of unemployment, this worker is included in", "frictional unemployment, which is part of the natural rate", ["cyclical unemployment, which is zero at the natural rate", "structural unemployment, which is zero at the natural rate", "the number of discouraged workers"], "The natural rate is the sum of frictional and structural unemployment. Cyclical unemployment is zero at the natural rate, while normal job searching is frictional and always present."),
  q(SK2, "A worker who has given up looking for a job because none seem available is counted as", "not in the labor force, which lowers the measured unemployment rate", ["unemployed, which raises the measured unemployment rate", "employed part-time, which lowers the labor force", "unemployed, with no effect on either the unemployment rate or the labor force participation rate"], "A discouraged worker is not actively searching, so is not counted among the unemployed or the labor force. Leaving the labor force lowers the measured unemployment rate without any new job."),
  q(SK2, "Using the table, what is Kestrel's unemployment rate?", "7.7 percent", ["5 percent", "6.7 percent", "8.3 percent"], "The labor force is employed plus unemployed, 120 + 10 = 130 million. The unemployment rate is 10 ÷ 130, which is about 7.7 percent; dividing by the population would give 5 percent.", LABOR_SET),
  q(SK2, "Using the table, what is Kestrel's labor force participation rate?", "65 percent", ["60 percent", "70 percent", "35 percent"], "The labor force is 130 million of a population of 200 million aged 16 and over, and 130 ÷ 200 is 65 percent. Dividing employment alone by the population gives 60 percent.", LABOR_SET),
  q(SK2, "Suppose 4 million of the unemployed workers in the table become discouraged and stop searching. Compared with the original figures, Kestrel's measured unemployment rate and labor force participation rate", "both fall", ["both rise", "the unemployment rate falls and participation is unchanged", "the unemployment rate is unchanged and participation falls"], "Unemployed falls to 6 million and the labor force to 126 million, so unemployment drops to about 4.8 percent and participation to 63 percent. No one has become employed.", LABOR_SET),
  q(SK2, "Which describes the business cycle phase when real GDP is falling from its peak?", "A contraction, during which cyclical unemployment rises", ["An expansion, during which cyclical unemployment rises", "A trough, during which inflation is always highest", "A recovery, during which cyclical unemployment is always zero"], "From the peak to the trough real GDP declines, firms cut production and cyclical unemployment rises. A prolonged, deep contraction is called a recession or depression."),
  q(SK2, "An economy experiences unanticipated inflation. Which group is most likely to gain?", "Borrowers who agreed to fixed nominal interest rates", ["Lenders who agreed to fixed nominal interest rates", "Workers whose wages are fixed by long-term contracts", "Retirees who live on a fixed pension"], "Unanticipated inflation reduces the real value of what borrowers repay, so debtors with fixed nominal rates gain and creditors lose. Fixed incomes also lose purchasing power."),
  q(SK2, "The nominal interest rate is 7 percent and the expected inflation rate is 3 percent. The expected real interest rate is approximately", "4 percent", ["3 percent", "7 percent", "10 percent"], "The real rate is the nominal rate minus expected inflation, 7 − 3 = 4 percent. Adding inflation would turn the real rate into a nominal one."),
  q(SK2, "Which is an example of a shoe-leather cost of inflation?", "Households make extra trips to the bank to hold less cash as prices rise", ["A restaurant spends money to print new menus", "A lender receives repayment in dollars that buy less", "Workers' wages rise faster than prices, so their purchasing power increases"], "Shoe-leather costs are the time and effort spent to economize on cash balances when inflation erodes their value. Reprinting menus is a menu cost."),
  q(SK2, "Using the table, what is the inflation rate from 2022 to 2023 in Brantland?", "10 percent", ["11 percent", "9.1 percent", "21 percent"], "Inflation is the percentage change in the price index, (121 − 110) ÷ 110, which is 10 percent. Dividing by the new index instead gives 9.1 percent.", CPI_SET),
  q(SK2, "Using the table, between 2023 and 2024 the average hourly wage rose by about 8.9 percent and prices rose by 4 percent. The real wage", "rose, because wages grew faster than prices", ["fell, because prices rose", "stayed the same, because both increased", "fell, because the CPI base year is 2020 rather than 2023"], "Real wages rise when nominal wages grow faster than the price level. Here wage growth exceeds the 4 percent inflation, so purchasing power increased by about 4.7 percent.", CPI_SET),
  q(SK2, "Which is the best interpretation of the value 125.8 for 2024 in the table?", "The basket that cost $100 in 2020 costs $125.80 in 2024", ["Prices have risen 125.8 percent per year on average since the base year 2020", "Real output is 25.8 percent greater than in 2020", "The average wage is $125.80"], "A CPI of 125.8 with base 100 means the basket's cost rose 25.8 percent over the base period, not that output or wages changed.", CPI_SET),
  q(SK2, "A country's real GDP per capita rises by 3 percent per year. Compared with a country whose real GDP per capita rises 1 percent per year, over several decades its standard of living will", "rise much faster because small growth rate differences compound", ["rise by the same amount because growth rates are small", "fall behind because per capita output cannot grow that fast", "stay unchanged because GDP does not measure living standards at all"], "Growth compounds, so a 3 percent rate doubles output in about 23 years while 1 percent takes about 70 years. Small rate differences become large income gaps."),
  q(SK2, "A country's GDP rises because of an increase in the value of illegal drug sales, which are not recorded. Which limitation of GDP does this reflect?", "Underground activity is excluded from measured GDP", ["Nonmarket production is double counted", "Transfer payments are included in GDP as government purchases of services", "GDP counts intermediate goods"], "GDP counts only recorded market production, so underground, illegal and household activity is missing. This understates total output rather than distorting prices."),
  q(SK2, "A worker is employed part-time but wants to work full-time. In official statistics this worker is counted as", "employed, so the unemployment rate does not reflect the underemployment", ["unemployed, which raises the unemployment rate", "not in the labor force, which lowers participation", "frictionally unemployed, which is included in the natural rate of unemployment"], "Anyone working even one paid hour is counted as employed. The unemployment rate therefore overlooks involuntary part-time work and understates labor market slack."),
];

const AD_SET: TrackPassage = {
  id: "mac-set-gap",
  title: "Short-run equilibrium in Valmora",
  intro:
    "In an aggregate demand and aggregate supply graph for Valmora, the aggregate demand curve and the short-run aggregate supply curve intersect at a price level of 110 and real GDP of $9 trillion. The long-run aggregate supply curve is vertical at real GDP of $10 trillion.",
};

const U3: W[] = [
  q(SK3, "Which of the following explains why the aggregate demand curve slopes downward?", "A lower price level raises the real value of wealth, lowers interest rates and makes domestic goods cheaper relative to foreign goods", ["A lower price level reduces the real value of money balances, raises interest rates and lowers net exports", "A higher price level shifts the curve to the left because it lowers consumer confidence and reduces investment spending", "A lower price level raises the real cost of production for firms, which shifts short-run aggregate supply to the left at every level of output"], "The wealth, interest-rate and exchange-rate effects all make the quantity of real output demanded larger at lower price levels, moving along the curve rather than shifting it."),
  q(SK3, "Which of the following would shift the aggregate demand curve to the right?", "A decrease in personal income taxes", ["A decrease in government purchases", "An increase in interest rates caused by monetary policy", "An increase in the price level"], "Lower income taxes raise disposable income and consumption at every price level. A price level change moves along the curve, and the other changes shift it left."),
  q(SK3, "The short-run aggregate supply curve shifts to the left as a result of", "an increase in the prices of key inputs such as oil", ["an increase in the price level", "an increase in labor productivity", "a decrease in the nominal wages that workers receive in the economy"], "Higher input costs reduce the quantity firms will produce at each price level, shifting short-run aggregate supply left. Productivity gains and lower wages shift it right."),
  q(SK3, "The long-run aggregate supply curve is vertical because", "in the long run output is determined by resources and technology rather than the price level", ["input prices never change in response to the price level", "firms cannot produce more than their short-run capacity", "the price level and nominal wages are fixed in the long run, so output cannot respond to price changes at any level of demand"], "In the long run wages and input prices fully adjust, so output depends on productive capacity, the same at every price level. Wage stickiness explains the upward-sloping short-run curve."),
  q(SK3, "Suppose aggregate demand decreases and the economy is at a short-run equilibrium below potential output. If wages and prices are flexible, in the long run", "nominal wages fall, short-run aggregate supply shifts right and output returns to potential", ["nominal wages rise, short-run aggregate supply shifts to the left and output returns to potential", "aggregate demand shifts right automatically with no change in wages", "the economy stays below potential output indefinitely"], "Unemployment above the natural rate puts downward pressure on nominal wages, lowering costs and shifting short-run aggregate supply right until output reaches potential at a lower price level."),
  q(SK3, "A negative supply shock shifts short-run aggregate supply left. In the short run, the result is", "a higher price level and lower real output", ["a lower price level and higher real output", "a higher price level and higher real output", "a lower price level and lower real output"], "A leftward shift raises the price level and lowers real GDP, producing stagflation. Demand-pull inflation, in contrast, raises output and prices together."),
  q(SK3, "Which situation describes an inflationary gap?", "Real GDP exceeds potential output and the unemployment rate is below the natural rate", ["Real GDP is below potential output and the unemployment rate is above the natural rate", "Real GDP equals potential output with a rising price level", "Potential output is below the natural rate of unemployment"], "An inflationary gap exists when short-run equilibrium output lies beyond long-run aggregate supply, pushing wages and prices up until output falls back to potential."),
  q(SK3, "The marginal propensity to consume is 0.75. The marginal propensity to save is", "0.25", ["0.75", "1.25", "4"], "Each additional dollar of disposable income is either consumed or saved, so MPC + MPS = 1 and MPS = 0.25. The number 4 is the multiplier, not the propensity."),
  q(SK3, "A fall in stock market prices reduces household wealth. This will most likely", "decrease consumption and shift aggregate demand left", ["increase consumption and shift aggregate demand right", "decrease investment and shift short-run aggregate supply left", "increase net exports and shift aggregate demand right"], "Lower wealth reduces consumption at each price level, shifting aggregate demand left. This is a shift in the curve, unlike the wealth effect from a changing price level."),
  q(SK3, "Which would be most likely to increase investment spending by firms?", "A fall in the real interest rate", ["An increase in the expected cost of new equipment", "A decline in business confidence about future sales", "An increase in taxes on business profits"], "Lower real interest rates reduce the cost of financing investment projects and raise the number that are profitable. The other changes reduce expected returns."),
  q(SK3, "In a certain economy an increase in government purchases of $10 billion leads to a total increase in real GDP of $50 billion. The marginal propensity to consume is", "0.8", ["0.5", "0.2", "5"], "The multiplier is 50 ÷ 10 = 5, which equals 1 ÷ (1 − MPC), so MPC = 0.8. The value 5 is the multiplier and 0.2 is the MPS."),
  q(SK3, "Which pair of events could together cause the price level to rise and the effect on real output to be ambiguous?", "Aggregate demand increases and short-run aggregate supply decreases", ["Aggregate demand increases and short-run aggregate supply increases", "Aggregate demand decreases and short-run aggregate supply increases", "Aggregate demand decreases and short-run aggregate supply decreases"], "Both a rightward demand shift and a leftward supply shift push the price level up, but they push output in opposite directions, so the net effect on real GDP depends on the sizes."),
  q(SK3, "Which statement about Valmora is true?", "There is a recessionary gap, and the unemployment rate exceeds the natural rate", ["There is an inflationary gap, and the unemployment rate is below the natural rate", "The economy is at full employment", "There is a recessionary gap, and the unemployment rate is below the natural rate"], "Equilibrium real GDP of $9 trillion is below potential $10 trillion, a recessionary gap that implies cyclical unemployment above the natural rate.", AD_SET),
  q(SK3, "With no policy response, the long-run adjustment in Valmora will", "lower the price level and restore output to $10 trillion as wages fall", ["raise the price level and restore output to $10 trillion as nominal wages rise sharply", "leave the price level unchanged and lower potential output", "shift long-run aggregate supply to the left to match $9 trillion"], "Slack in the labor market lowers nominal wages, shifting short-run aggregate supply right until it meets aggregate demand at potential output, with a lower price level.", AD_SET),
  q(SK3, "A table shows that when disposable income rises from $400 to $500 billion, consumption rises from $350 to $425 billion. The marginal propensity to consume is", "0.75", ["0.85", "0.25", "1.33"], "MPC is the change in consumption divided by the change in disposable income, 75 ÷ 100 = 0.75. Dividing by income levels gives average propensities instead."),
  q(SK3, "The government increases transfer payments by $20 billion when the MPC is 0.8. The maximum increase in aggregate demand is", "$80 billion", ["$100 billion", "$16 billion", "$20 billion"], "A change in transfers has a multiplier of MPC ÷ (1 − MPC) = 4, so the effect is 20 × 4 = 80. The government purchases multiplier of 5 would give $100 billion; the first round only is $16 billion."),
  q(SK3, "Which of the following is a cause of cost-push inflation?", "A rise in the world price of oil that raises production costs", ["An increase in government purchases that shifts aggregate demand right", "A rise in consumer confidence", "A decrease in the money supply"], "Cost-push inflation originates on the supply side, with higher input costs shifting short-run aggregate supply left. The other items shift aggregate demand."),
  q(SK3, "Sticky nominal wages in the short run imply that when the price level falls unexpectedly, firms", "reduce output because real wages are higher than before", ["increase output because real wages are lower than before", "keep output unchanged because costs and prices fall together", "increase output because nominal wages fall immediately"], "If wages do not fall with prices, real wage costs rise and firms hire fewer workers and produce less, which explains the upward slope of short-run aggregate supply."),
  q(SK3, "Which of the following increases potential output in the long run?", "An increase in the capital stock", ["An increase in aggregate demand", "A decrease in short-run aggregate supply", "A rise in the price level"], "Potential output depends on the quantity and quality of resources and on technology. Changes in demand or the price level affect actual output in the short run, not capacity."),
  q(SK3, "Which of the following best describes crowding out of investment in the loanable funds market?", "Government borrowing raises real interest rates and reduces private investment", ["Government spending lowers the demand for loanable funds", "A higher tax rate raises private saving and interest rates", "Private firms borrow less when the central bank buys bonds"], "Increased government borrowing increases demand for loanable funds, raising the real interest rate and discouraging some private investment, weakening the expansionary effect of a deficit."),
  q(SK3, "A new law requires firms to give workers more costly benefits, raising unit labor costs. In the short run, this will most likely", "decrease short-run aggregate supply, raising the price level and lowering output", ["increase long-run aggregate supply because workers are better off", "increase aggregate demand through higher household income", "lower the price level because benefits reduce wages"], "Higher per-unit costs shift short-run aggregate supply left, raising prices and lowering real GDP, a negative supply shock unless offset by productivity."),
  q(SK3, "Which is a reason the multiplier effect of an increase in government purchases may be smaller than the simple multiplier suggests?", "Higher interest rates crowd out some private investment", ["Households spend a larger share of each additional dollar", "Prices are sticky in the short run", "Imports fall as income rises"], "The simple multiplier ignores interest rate, price level, tax and import leakages. Crowding out from higher interest rates reduces investment and offsets part of the initial stimulus."),
  q(SK3, "In the aggregate expenditures model, when real GDP exceeds planned spending, unplanned inventories", "increase, and firms reduce output", ["decrease, and firms increase output", "increase, and firms increase output", "do not change"], "Output above planned expenditure leaves goods unsold, so inventories pile up and firms cut production until output equals planned spending."),
  q(SK3, "A sustained increase in aggregate demand when the economy is at potential output will in the long run", "raise the price level and leave real output at potential", ["raise the price level and raise potential output", "leave the price level unchanged and raise real output", "lower the price level and raise real output"], "At potential output, higher demand pulls up wages and costs, shifting short-run supply left until output returns to potential at a permanently higher price level."),
];

const BANK_SET: TrackPassage = {
  id: "mac-set-bank",
  title: "Balance sheet of Harbor National Bank",
  intro:
    "Harbor National Bank has the following balance sheet (in millions of dollars). The required reserve ratio is 10 percent, and the bank holds no currency. Borrowers keep all loan proceeds in checking accounts.",
  table: {
    caption: "Harbor National Bank",
    headers: ["Assets", "Amount", "Liabilities", "Amount"],
    rows: [
      ["Reserves", "150", "Checkable deposits", "1,000"],
      ["Loans", "700", "Net worth", "100"],
      ["Government bonds", "250", "", ""],
    ],
  },
};
const PHILLIPS_SET: TrackPassage = {
  id: "mac-set-phillips",
  title: "The Phillips curve in Ostrava",
  intro:
    "Ostrava's short-run Phillips curve is downward sloping, with the unemployment rate on the horizontal axis and the inflation rate on the vertical axis. The long-run Phillips curve is vertical at the natural rate of unemployment of 5 percent. The economy is currently at an unemployment rate of 5 percent and an inflation rate of 2 percent, which people expect to continue.",
};
const BOP_SET: TrackPassage = {
  id: "mac-set-bop",
  title: "Balance of payments of Candoria",
  intro: "The table shows Candoria's international transactions for a year, in billions of its currency.",
  table: {
    caption: "Candoria balance of payments",
    headers: ["Item", "Amount"],
    rows: [
      ["Exports of goods and services", "420"],
      ["Imports of goods and services", "500"],
      ["Net income and transfers from abroad", "+20"],
      ["Current account balance", "?"],
      ["Financial account (net capital inflow) balance", "?"],
    ],
  },
};

const U4: W[] = [
  q(SK4, "Which of the following is a function of money?", "A store of value, because it can be held and spent later", ["A source of resources, because it has intrinsic value as a commodity", "A factor of production, because firms use it to produce goods", "A measure of output, because it replaces the need for GDP"], "Money serves as a medium of exchange, a unit of account and a store of value. It is not itself a productive resource, and modern currency has little intrinsic value."),
  q(SK4, "Compared with M1, the broader money supply M2 includes", "savings deposits and small time deposits in addition to currency and checkable deposits", ["only currency held by the public", "government bonds and corporate stocks", "credit card limits and loans from banks"], "M1 is the most liquid money: currency and checkable deposits. M2 adds less liquid near-money such as savings accounts, small time deposits and retail money market funds."),
  q(SK4, "Which of the following is a reason the money supply can expand by a multiple of an initial deposit?", "Banks lend most of each deposit and the loans are redeposited elsewhere in the system", ["Banks must keep all of their deposits in reserve", "The central bank prints a new dollar for each dollar lent", "Banks are prohibited from lending out more than they borrow from the central bank"], "In a fractional reserve system each loan becomes a new deposit that supports further lending, so the deposits created are a multiple of the initial reserves."),
  q(SK4, "A bank has no excess reserves and the required reserve ratio is 20 percent. A customer deposits $1,000 in cash. The maximum amount the bank can lend is", "$800", ["$200", "$1,000", "$5,000"], "Required reserves on the deposit are 20 percent of $1,000, or $200, leaving $800 in excess reserves to lend. The $5,000 is the system-wide maximum change in the money supply."),
  q(SK4, "The required reserve ratio is 20 percent and banks hold no excess reserves. A $1,000 cash deposit can lead, through the banking system, to a maximum increase in checkable deposits of", "$5,000", ["$800", "$1,000", "$4,000"], "The money multiplier is 1 ÷ 0.20 = 5, so the deposit can support $5,000 of deposits in total. If the initial deposit is excluded, the new loans created amount to $4,000."),
  q(SK4, "Which action by the central bank would most likely increase the money supply?", "Buying government bonds from banks through open market operations", ["Raising the discount rate", "Raising the required reserve ratio", "Selling government bonds to the public"], "Purchasing bonds credits banks with reserves, raising excess reserves and lending. The other actions remove reserves or make borrowing and lending harder."),
  q(SK4, "In the money market graph, with the nominal interest rate on the vertical axis, an increase in the price level will", "increase the demand for money and raise the nominal interest rate", ["decrease the demand for money and lower the nominal interest rate", "shift the money supply curve to the right", "leave the interest rate unchanged"], "A higher price level means more money is needed for transactions, shifting money demand right. With a fixed money supply the nominal interest rate rises."),
  q(SK4, "An open market purchase of bonds by the central bank will in the money market", "shift the money supply to the right and lower the nominal interest rate", ["shift the money supply to the left and raise the nominal interest rate", "shift money demand to the right and raise the nominal interest rate", "leave the interest rate unchanged but raise real GDP"], "A larger money supply with unchanged demand pushes the nominal rate down. Lower rates raise investment and interest-sensitive spending, shifting aggregate demand right."),
  q(SK4, "A bond that pays a fixed $1,000 at maturity is selling at a lower price today because market interest rates have risen. This illustrates that", "bond prices and interest rates are inversely related", ["bond prices and interest rates are directly related", "higher interest rates raise the face value of bonds", "bond prices do not depend on interest rates"], "A fixed future payment is worth less today when the interest rate used for discounting rises, so bond prices fall. Buyers will not pay as much for a lower-yield bond."),
  q(SK4, "In the loanable funds market, an increase in the government budget deficit will", "raise the real interest rate and decrease private investment", ["lower the real interest rate and increase private investment", "lower the supply of loanable funds only through taxation", "have no effect, because deficits are financed by money creation"], "The government competes for private savings, shifting demand for loanable funds right and raising the real rate; some private borrowers are crowded out."),
  q(SK4, "An increase in households' willingness to save at every real interest rate will", "increase the supply of loanable funds and lower the real interest rate", ["decrease the supply of loanable funds and raise the real interest rate", "increase the demand for loanable funds and lower the real interest rate", "have no effect on the real interest rate"], "Greater saving shifts supply of loanable funds right, lowering the equilibrium real interest rate and raising the quantity of funds lent and invested."),
  q(SK4, "The quantity equation MV = PY holds. If the money supply is $500 billion and nominal GDP is $2,000 billion, the velocity of money is", "4", ["0.25", "1,500", "2,500"], "Velocity equals nominal GDP divided by the money supply, 2,000 ÷ 500 = 4 times per year. The reciprocal 0.25 inverts the formula."),
  q(SK4, "According to the quantity theory of money, if velocity and real output are constant, a 5 percent increase in the money supply will lead to", "a 5 percent increase in the price level", ["a 5 percent increase in real GDP", "no change in the price level", "a 5 percent decrease in velocity"], "With V and Y constant, MV = PY implies the price level moves in proportion to the money supply. This long-run link ties inflation to money growth."),
  q(SK4, "Which of the following is the interest rate that banks charge each other for overnight loans of reserves, which the central bank targets?", "The federal funds rate", ["The discount rate", "The prime rate", "The real interest rate"], "The federal funds rate is the overnight interbank rate for reserves. The discount rate is the rate the central bank charges banks directly, and the prime rate is a bank rate for business borrowers."),
  q(SK4, "Using the balance sheet for Harbor National Bank, how much are the bank's required reserves?", "$100 million", ["$15 million", "$150 million", "$1,000 million"], "Required reserves are 10 percent of checkable deposits of $1,000 million, which is $100 million. The total reserves of $150 million include excess reserves.", BANK_SET),
  q(SK4, "Using the balance sheet, the maximum amount the bank can lend out new loans, if no other bank is involved, is", "$50 million", ["$100 million", "$150 million", "$250 million"], "Excess reserves are total reserves less required reserves, 150 − 100 = $50 million, which the bank can lend. Bonds are an asset, not reserves, unless sold.", BANK_SET),
  q(SK4, "If the bank lends its full excess reserves and every dollar is redeposited in the banking system, the maximum total increase in checkable deposits in the entire banking system is", "$500 million", ["$50 million", "$100 million", "$1,000 million"], "The money multiplier is 1 ÷ 0.10 = 10, and excess reserves of $50 million can support up to 50 × 10 = $500 million of new deposits.", BANK_SET),
  q(SK4, "The central bank wants to lower inflation in an overheating economy. Which policy would it most likely use?", "Sell government bonds to raise the federal funds rate", ["Lower the discount rate to encourage borrowing", "Lower the required reserve ratio", "Buy government bonds from banks"], "Selling bonds drains reserves, tightens credit and raises the interest rate, reducing investment and consumption. The other options expand the money supply."),
  q(SK4, "A decrease in the demand for money, with no change in the money supply, will", "lower the nominal interest rate", ["raise the nominal interest rate", "increase the quantity of money supplied", "raise the real quantity of money demanded at each rate"], "Less demand for money at each interest rate shifts demand left, and with a fixed supply the equilibrium nominal interest rate falls."),
  q(SK4, "Which of the following best describes the nominal interest rate?", "The real interest rate plus the expected rate of inflation", ["The real interest rate minus the expected rate of inflation", "The rate set by the central bank for loans to the government", "The interest rate adjusted for the growth of real GDP"], "The Fisher relationship states that nominal interest = real interest + expected inflation. Lenders demand compensation for the purchasing power they expect to lose."),
  q(SK4, "A bank's excess reserves are", "reserves above those required by the central bank", ["deposits that customers withdrew from checking accounts", "loans that a bank has not yet collected from borrowers", "the difference between a bank's bond holdings and its net worth"], "Excess reserves equal actual reserves minus required reserves. They can be lent, which is how banks expand the money supply."),
];

const U5: W[] = [
  q(SK5, "Which of the following is an example of an automatic stabilizer?", "Unemployment insurance payments that rise when employment falls", ["A new highway construction program approved by Congress during a recession", "A decision by the central bank to change the discount rate", "A temporary tax rebate passed by legislators"], "Automatic stabilizers change government spending or revenue without new legislation as GDP changes, softening swings in aggregate demand. The other choices are discretionary decisions."),
  q(SK5, "To close an inflationary gap, the government could", "decrease government purchases or raise taxes", ["increase government purchases or lower taxes", "decrease the discount rate", "buy government securities in the open market"], "Contractionary fiscal policy shifts aggregate demand left, lowering the price level and bringing real GDP back to potential. The other options are expansionary."),
  q(SK5, "A recessionary gap could be closed by", "an expansionary fiscal policy that shifts aggregate demand right", ["a contractionary monetary policy that raises interest rates", "a decrease in government spending", "an increase in the required reserve ratio"], "To raise output toward potential, policymakers shift aggregate demand right through higher spending, lower taxes or lower interest rates."),
  q(SK5, "According to the long-run Phillips curve, a permanent increase in the inflation rate achieved through expansionary policy will", "leave the natural rate of unemployment unchanged", ["permanently lower the natural rate of unemployment", "permanently raise the natural rate of unemployment", "permanently lower potential output"], "In the long run the Phillips curve is vertical at the natural rate, so higher inflation does not permanently reduce unemployment once expectations adjust."),
  q(SK5, "The short-run Phillips curve shifts upward when", "expected inflation rises", ["the unemployment rate falls", "the inflation rate falls", "real GDP falls below potential"], "Higher inflation expectations raise nominal wage demands, so any unemployment rate corresponds to a higher inflation rate. Movements along the curve are caused by changes in demand."),
  q(SK5, "A negative supply shock such as a sharp rise in oil prices will most likely cause the short-run Phillips curve to", "shift upward, with higher inflation and unemployment at once", ["shift downward, with lower inflation and unemployment", "stay in place while the economy moves along it", "become vertical in the short run"], "Leftward short-run aggregate supply raises inflation and unemployment simultaneously, which appears as an upward shift of the short-run Phillips curve."),
  q(SK5, "In the short run, an expansionary fiscal policy that moves the economy along the short-run Phillips curve will", "lower the unemployment rate and raise the inflation rate", ["raise the unemployment rate and lower the inflation rate", "lower both the unemployment and inflation rates", "raise both the unemployment and inflation rates"], "Higher aggregate demand raises real output and employment and the price level, so inflation rises as unemployment falls along the curve."),
  q(SK5, "The government runs a budget deficit this year. The national debt will", "increase by the amount of the deficit", ["decrease by the amount of the deficit", "stay the same, because deficits are financed through taxes", "decrease only if GDP grows"], "A deficit means spending exceeds revenue; the shortfall is financed by new borrowing, which adds to the stock of national debt."),
  q(SK5, "Which would most likely raise the long-run growth rate of an economy?", "An increase in investment in new capital and technology", ["A one-time rise in government transfer payments", "A temporary increase in the price level", "A decrease in saving to boost consumption"], "Long-run growth comes from more and better resources and technology, which shift the production possibilities curve and long-run aggregate supply right."),
  q(SK5, "A tax cut that raises after-tax rewards for working and investing is meant to work mainly by", "shifting long-run aggregate supply to the right", ["shifting long-run aggregate supply to the left", "lowering the budget deficit immediately", "reducing the supply of loanable funds"], "Supply-side policy relies on incentives to increase labor supply and investment, raising potential output, though the effect on revenue and deficits is uncertain."),
  q(SK5, "Why might discretionary fiscal policy be less effective than predicted in closing a recessionary gap?", "Lags in recognizing the problem and enacting the policy may cause it to take effect after the economy has recovered", ["Government spending cannot affect aggregate demand", "Tax changes affect only long-run aggregate supply", "Fiscal policy raises the money multiplier"], "Recognition, legislative and implementation lags mean stimulus can arrive late and worsen later inflation. Fiscal policy does affect aggregate demand, so timing is the concern."),
  q(SK5, "A rise in the federal budget deficit financed by borrowing from private savers is most likely to", "increase real interest rates and reduce private investment", ["decrease real interest rates and raise private investment", "increase the money supply and lower real interest rates", "have no effect on the loanable funds market"], "Government borrowing adds to demand in the loanable funds market. A higher real rate crowds out private investment, partly offsetting the stimulus."),
  q(SK5, "Which of the following would be an expansionary monetary policy during a recession?", "Lowering the discount rate and buying government bonds", ["Raising the discount rate and selling bonds", "Raising taxes and cutting government spending", "Raising reserve requirements"], "Easing credit lowers interest rates, stimulating investment and consumption and shifting aggregate demand right. The other options tighten policy."),
  q(SK5, "A country with a large national debt as a percentage of GDP faces a long-run concern that", "a growing share of tax revenue must go to interest payments", ["the debt automatically raises potential output", "interest rates must fall below inflation", "the debt cancels out when the economy grows"], "Debt service competes with other spending and may require higher taxes later. It may also crowd out investment if interest rates rise."),
  q(SK5, "Using the description of the Phillips curve, suppose the central bank takes actions that lower the unemployment rate to 4 percent. In the short run the inflation rate will", "be above 2 percent, as the economy moves up along the short-run curve", ["be below 2 percent, as the economy moves along the long-run curve", "be unchanged at 2 percent, because the long-run curve is vertical", "fall, because lower unemployment reduces wage demands"], "Unemployment below the natural rate lies on the short-run curve at a higher inflation rate than expected. Tighter labor markets push wages and prices up.", PHILLIPS_SET),
  q(SK5, "If the unemployment rate stays at 4 percent for a long time, workers and firms adjust expectations. In the long run the economy will", "return to 5 percent unemployment with a higher inflation rate than before", ["stay at 4 percent unemployment with 2 percent inflation", "return to 5 percent unemployment with 2 percent inflation", "move to 4 percent unemployment with falling inflation"], "Higher actual inflation raises expected inflation, shifting the short-run curve up. The economy settles at the natural rate with permanently higher inflation.", PHILLIPS_SET),
  q(SK5, "A reduction in expected inflation in Ostrava, with no other change, will", "shift the short-run Phillips curve downward", ["shift the long-run Phillips curve to the right", "shift the short-run Phillips curve upward", "move the economy along the long-run curve"], "Lower inflation expectations reduce wage and price setting at each unemployment rate, shifting the short-run curve down; the natural rate fixes the long-run curve.", PHILLIPS_SET),
  q(SK5, "A permanent increase in the natural rate of unemployment, because of a decline in worker mobility, would", "shift the long-run Phillips curve to the right", ["shift the long-run Phillips curve to the left", "shift only the short-run Phillips curve down", "leave both curves in place"], "The long-run curve is vertical at the natural rate, so a higher natural rate moves it right. The short-run curve shifts with it, as potential output has decreased.", PHILLIPS_SET),
];

const U6: W[] = [
  q(SK6, "In a country's balance of payments, a current account deficit must be offset by", "a financial (capital) account surplus", ["a financial (capital) account deficit", "an increase in the country's potential output", "a decrease in the exchange rate"], "The two accounts together sum to zero, so a current account deficit means net capital inflows: foreigners acquire domestic assets or lend to the country to pay for the extra imports."),
  q(SK6, "Which of the following is recorded in the current account?", "Exports of goods and services", ["A foreign purchase of a domestic company's bonds", "A domestic firm's purchase of a factory abroad", "A loan from a foreign bank"], "The current account records trade in goods and services, net income and transfers. Transactions in assets and loans belong in the financial account."),
  q(SK6, "A foreign investor buys shares in a Candorian company. In Candoria's balance of payments this is a", "financial account inflow", ["current account export", "current account import", "financial account outflow"], "The sale of domestic assets to foreigners brings foreign currency into the country, a capital inflow in the financial account rather than a trade transaction."),
  q(SK6, "If the price of the dollar rises relative to the euro, then the dollar has", "appreciated, making U.S. exports more expensive for European buyers", ["depreciated, making U.S. exports less expensive for European buyers", "appreciated, making U.S. exports less expensive for European buyers", "depreciated, making U.S. imports more expensive"], "An appreciating dollar buys more euros, so American goods cost more in euros and exports fall while imports become cheaper, reducing net exports."),
  q(SK6, "Higher interest rates in the United States relative to other countries would most likely cause the dollar to", "appreciate, because foreign demand for dollar assets rises", ["depreciate, because capital leaves the United States", "appreciate, because the supply of dollars rises", "stay unchanged, because exchange rates depend only on trade"], "Higher returns attract foreign capital and increase the demand for dollars to buy U.S. assets, raising the dollar's value and lowering net exports."),
  q(SK6, "Which of the following would cause the euro to depreciate against the dollar?", "An increase in inflation in the eurozone relative to the United States", ["An increase in demand for European goods by American consumers", "A rise in European interest rates relative to U.S. rates", "A decrease in European demand for U.S. goods"], "Higher relative inflation makes eurozone goods less competitive, reducing demand for euros and raising their supply. Greater demand for euros would appreciate the currency."),
  q(SK6, "A depreciation of a country's currency, other things equal, will most likely", "increase net exports and shift aggregate demand to the right", ["decrease net exports and shift aggregate demand to the left", "increase imports and decrease exports", "leave aggregate demand unchanged"], "Domestic goods become cheaper to foreigners and imports become more expensive, so net exports and aggregate demand rise."),
  q(SK6, "A country with a trade deficit means that", "the value of its imports exceeds the value of its exports", ["its exports exceed its imports", "its government has a budget deficit", "its currency is overvalued"], "A trade deficit is the shortfall of exports compared with imports of goods and services; it is a different concept from a government budget deficit."),
  q(SK6, "A country raises tariffs on imports. In the foreign exchange market, the likely effect on its currency is", "appreciation, since fewer imports lowers the demand for foreign currency", ["depreciation, since fewer imports raise the supply of its currency", "no effect, because tariffs do not change trade flows", "depreciation, since exports rise immediately"], "Fewer imports reduce the need to buy foreign currency, raising the relative value of the domestic currency, which offsets some of the tariff's effect on net exports."),
  q(SK6, "Using the table, the current account balance for Candoria is", "−60 billion", ["−80 billion", "+20 billion", "+60 billion"], "The current account is exports minus imports plus net income and transfers: 420 − 500 + 20 = −60 billion. Omitting the income item gives −80 billion.", BOP_SET),
  q(SK6, "Using the table, the financial account balance for Candoria must be", "+60 billion, indicating a net capital inflow", ["−60 billion, indicating a net capital outflow", "+80 billion, indicating a net capital inflow", "0, indicating balanced payments"], "The balance of payments sums to zero, so a current account of −60 billion requires a financial account of +60 billion from foreigners lending to or investing in Candoria.", BOP_SET),
  q(SK6, "The pattern in the table implies that Candoria is", "a net borrower from the rest of the world", ["a net lender to the rest of the world", "running a trade surplus with the rest of the world", "experiencing an increase in its foreign exchange reserves"], "A current account deficit paid for by capital inflows means the country is acquiring more foreign goods than it sells and financing the difference with borrowing or asset sales.", BOP_SET),
  q(SK6, "A country's real interest rate falls relative to other countries. In the loanable funds market with an open economy, which is most likely?", "Net capital outflow increases and the currency depreciates", ["Net capital outflow decreases and the currency appreciates", "Net capital inflow increases and net exports fall", "The trade deficit increases"], "Lower relative returns send funds abroad, raising supply of the currency in foreign exchange markets and depreciating it, which raises net exports."),
  q(SK6, "Which of the following explains why a country with a large budget deficit often also runs a current account deficit?", "Higher interest rates attract foreign capital and appreciate the currency, lowering net exports", ["Government spending directly reduces exports", "Budget deficits depreciate the currency", "Deficits reduce the demand for loanable funds"], "Deficit borrowing raises domestic interest rates, drawing foreign capital and raising the currency's value, which makes exports less competitive and imports cheaper."),
  q(SK6, "If one dollar exchanges for 0.80 euros, a European tourist who wants to buy a $200 jacket in the United States needs", "160 euros", ["250 euros", "200 euros", "0.4 euro"], "Convert dollars to euros by multiplying by the exchange rate: 200 × 0.80 = 160 euros. Dividing would give 250 euros, a common mistake."),
  q(SK6, "Which factor would increase the demand for a country's currency in the foreign exchange market?", "Foreigners wanting to purchase more of the country's exports", ["Residents wanting to buy more foreign goods", "Residents wanting to invest in foreign bonds", "A decrease in foreign interest rates"], "To buy a country's goods, foreigners need its currency, raising demand and appreciating it. Residents buying foreign goods or assets supply the country's currency."),
];

// ---------------------------------------------------------------- seeded templates
const NATIONS = ["Valdoria", "Kestrel", "Brantland", "Ostrava", "Candoria", "Marenia", "Lorvan", "Tessaly", "Norvik", "Sarnia", "Pellara", "Quorin", "Ardenia", "Zelland"];
const GOODS: [string, string][] = [["wheat", "cloth"], ["coffee", "furniture"], ["steel", "grain"], ["tea", "software"], ["timber", "textiles"], ["fish", "machinery"], ["rice", "toys"], ["wine", "cement"]];
const nation = (r: ApRandom) => r.pick(NATIONS);
const two = (r: ApRandom) => {
  const a = nation(r);
  let b = nation(r);
  while (b === a) b = nation(r);
  return [a, b] as const;
};
const need = (ok: boolean) => {
  if (!ok) throw new Error("retry");
};
const bn = (x: number) => `$${N(x, 2)} billion`;
const pc = (x: number, d = 1) => `${N(x, d)} percent`;
const clean = (x: number) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;

const T: ApMcqTemplate[] = [
  tpl("opp-cost", SK1, (r) => {
    const [a] = two(r);
    const [x, y] = r.pick(GOODS);
    const qty = r.pick([20, 30, 40, 60, 80]);
    const ratio = r.pick([0.5, 1.5, 2, 2.5, 3, 4]);
    const other = qty * ratio;
    need(Number.isInteger(other));
    return mk(
      `${a} can use all of its resources to produce either ${qty} tons of ${x} or ${other} tons of ${y}, and its production possibilities curve is a straight line. What is the opportunity cost of producing one ton of ${x}?`,
      `${N(ratio)} tons of ${y}`,
      [`${N(1 / ratio, 2)} tons of ${y}`, `${other} tons of ${y}`, `${N(other / (qty + other), 2)} tons of ${y}`],
      `With a linear curve the cost of one ton of ${x} is the ${y} given up, ${other} ÷ ${qty} = ${N(ratio)}. Inverting gives the cost of a ton of ${y}, and the full intercept is not a per-unit cost.`,
    );
  }),
  tpl("comp-adv", SK1, (r) => {
    const [c1, c2] = two(r);
    const [x, y] = r.pick(GOODS);
    const a2 = r.int(2, 6);
    const b2 = r.int(2, 6);
    const n = r.int(2, 3);
    const m = n + r.int(1, 2);
    const a1 = a2 * m;
    const b1 = b2 * n;
    const p: TrackPassage = {
      id: `mac-tpl-ca-${c1}-${c2}-${a1}-${b1}-${a2}-${b2}`,
      title: `Output per worker-hour in ${c1} and ${c2}`,
      paragraphs: [`${c1} produces ${a1} units of ${x} or ${b1} units of ${y} per worker-hour; ${c2} produces ${a2} units of ${x} or ${b2} units of ${y}.`],
      table: {
        caption: "Output per worker-hour",
        headers: ["Country", `${x[0]!.toUpperCase()}${x.slice(1)}`, `${y[0]!.toUpperCase()}${y.slice(1)}`],
        rows: [[c1, String(a1), String(b1)], [c2, String(a2), String(b2)]],
      },
    };
    return mk(
      `According to the table for ${c1} and ${c2}, which statement about trade in ${x} is correct?`,
      `${c1} has the comparative advantage in ${x} and should export it`,
      [`${c2} has the comparative advantage in ${x} and should export it`, `${c1} should produce both goods, since it has an absolute advantage in each`, `Neither country gains from trade, because ${c1} is more productive in both goods`],
      `${c1}'s opportunity cost of a unit of ${x} is ${b1} ÷ ${a1} = ${N(b1 / a1, 2)} units of ${y}, versus ${N(b2 / a2, 2)} for ${c2}. Lower opportunity cost, not greater output, determines comparative advantage.`,
      p,
    );
  }),
  tpl("terms-of-trade", SK1, (r) => {
    const [a, b] = two(r);
    const lo = r.int(1, 5);
    const hi = lo + r.int(2, 5);
    const [x, y] = r.pick(GOODS);
    const ans = lo + 1 + (hi - lo - 2 > 0 ? r.int(0, hi - lo - 2) : 0);
    need(ans > lo && ans < hi);
    return mk(
      `In ${a}, the opportunity cost of one ton of ${x} is ${lo} tons of ${y}. In ${b}, the opportunity cost of one ton of ${x} is ${hi} tons of ${y}. Which price of one ton of ${x}, in tons of ${y}, would let both countries gain from trade?`,
      `${ans} tons`,
      [`${lo} tons`, `${hi} tons`, `${hi + 1} tons`],
      `${a} sells ${x} and gains only if it gets more than ${lo} tons of ${y}; ${b} buys ${x} and gains only if it pays less than ${hi} tons. A price of ${ans} lies strictly between the two opportunity costs.`,
    );
  }),
  tpl("gains-trade", SK1, (r) => {
    const [a] = two(r);
    const [x, y] = r.pick(GOODS);
    const t = r.pick([10, 20, 30, 40]);
    const price = r.pick([2, 3, 4, 5]);
    const q0 = t + r.pick([20, 30, 40]);
    return mk(
      `${a} specializes in producing ${y} and makes ${q0} tons. It then exports ${t} tons of ${y} in exchange for ${x} at a price of ${price} tons of ${x} per ton of ${y}. How many tons of ${x} does ${a} obtain through trade?`,
      `${t * price}`,
      [`${N(t / price)}`, `${(q0 - t) * price}`, `${q0 * price}`],
      `Each ton of ${y} exported buys ${price} tons of ${x}, so ${t} × ${price} = ${t * price} tons. Using the tons kept at home or all output would count goods that were not traded.`,
    );
  }),
  tpl("ppc-event", SK1, (r) => {
    const a = nation(r);
    const OUT = "The production possibilities curve shifts outward";
    const IN = "The production possibilities curve shifts inward";
    const ALONG = "The economy moves along the curve to a different mix of goods";
    const TOWARD = "The economy moves from inside the curve toward the curve";
    const events: [string, string][] = [
      [`${a} discovers a large new deposit of iron ore and coal`, OUT],
      [`A war destroys much of ${a}'s factories and railways`, IN],
      [`${a}'s unemployment rate falls as idle workers find jobs`, TOWARD],
      [`Consumers in ${a} shift their spending from food toward clothing, and firms move resources accordingly`, ALONG],
      [`A new production technology raises output per worker in every industry in ${a}`, OUT],
      [`A large share of ${a}'s skilled engineers emigrate permanently`, IN],
      [`${a} expands public education and job training`, OUT],
      [`${a} recovers from a recession by reopening idle factories`, TOWARD],
    ];
    const [ev, ans] = r.pick(events);
    const all = [OUT, IN, ALONG, TOWARD].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `Which best describes the effect on the production possibilities curve when the following occurs? ${ev}.`,
      ans,
      all,
      `Changes in resources, technology or education change the curve itself, while employment and the mix of output change where the economy sits relative to the curve. This event matches: ${ans.toLowerCase()}.`,
    );
  }),
  tpl("hours-opp-cost", SK1, (r) => {
    const [a] = two(r);
    const [x, y] = r.pick(GOODS);
    const hx = r.pick([2, 3, 4, 6, 8]);
    const hy = r.pick([1, 2, 3, 4, 5, 10]);
    need(hx !== hy);
    return mk(
      `In ${a}, a worker needs ${hx} hours to produce one unit of ${x} or ${hy} hours to produce one unit of ${y}. What is the opportunity cost of one unit of ${y}?`,
      `${N(hy / hx, 2)} units of ${x}`,
      [`${N(hx / hy, 2)} units of ${x}`, `${hy} units of ${x}`, `${hx + hy} units of ${x}`],
      `Hours spent on a unit of ${y} could have produced ${hy} ÷ ${hx} = ${N(hy / hx, 2)} units of ${x}. Reversing the ratio gives the cost of ${x} in terms of ${y}, and the raw hours are not a cost ratio.`,
    );
  }),
  tpl("real-gdp", SK2, (r) => {
    const a = nation(r);
    const real = r.pick([400, 500, 800, 1000, 1200, 2000]);
    const d = r.pick([80, 125, 110, 120, 140, 160, 200]);
    const nominal = (real * d) / 100;
    need(Number.isInteger(nominal));
    return mk(
      `In a recent year ${a} had nominal GDP of ${bn(nominal)} and a GDP deflator of ${d} (base year = 100). Real GDP, in base-year prices, was`,
      bn(real),
      [bn(nominal - (d - 100)), bn((nominal * d) / 100), bn((nominal * 100) / (d + 100))],
      `Real GDP equals nominal GDP divided by the deflator and multiplied by 100: ${nominal} ÷ ${d} × 100 = ${real}. Multiplying by the deflator, or subtracting index points, does not remove the price level.`,
    );
  }),
  tpl("gdp-expenditure", SK2, (r) => {
    const a = nation(r);
    const c = r.int(40, 90) * 10;
    const i = r.int(10, 30) * 10;
    const g = r.int(15, 40) * 10;
    const x = r.int(5, 20) * 10;
    const m = r.int(5, 20) * 10;
    need(x !== m);
    return mk(
      `In ${a}, consumption is ${bn(c)}, gross private investment is ${bn(i)}, government purchases are ${bn(g)}, exports are ${bn(x)} and imports are ${bn(m)}. GDP is`,
      bn(c + i + g + x - m),
      [bn(c + i + g + x + m), bn(c + i + g), bn(c + i + g + x)],
      `GDP = C + I + G + (X − M) = ${c} + ${i} + ${g} + (${x} − ${m}) = ${c + i + g + x - m}. Imports must be subtracted because consumption, investment and government figures include spending on foreign goods.`,
    );
  }),
  tpl("inflation-rate", SK2, (r) => {
    const a = nation(r);
    const y1 = r.pick([100, 110, 120, 125, 130, 150, 200]);
    const rate = r.pick([2, 3, 4, 5, 6, 8, 10]);
    const y2 = (y1 * (100 + rate)) / 100;
    need(Number.isInteger(y2 * 10));
    return mk(
      `The consumer price index in ${a} was ${N(y1)} last year and is ${N(y2)} this year. The inflation rate this year was`,
      pc(rate),
      [pc(((y2 - y1) / y2) * 100), `${N(y2 - y1)} percent`, pc((y2 / y1) * 100)],
      `Inflation is the percentage change in the price index: (${N(y2)} − ${N(y1)}) ÷ ${N(y1)} = ${N(rate / 100, 2)}, or ${rate} percent. Dividing by the new index or reporting index points does not give the rate.`,
    );
  }),
  tpl("unemployment-rate", SK2, (r) => {
    const a = nation(r);
    const lf = r.pick([100, 150, 200, 250]);
    const rate = r.pick([4, 5, 6, 8, 10]);
    const u = (lf * rate) / 100;
    const e = lf - u;
    const nilf = r.pick([40, 50, 60, 80, 100]);
    need(Number.isInteger(u));
    return mk(
      `In ${a}, ${N(e)} million people are employed, ${N(u)} million are unemployed and searching for work, and ${nilf} million adults are not in the labor force. The unemployment rate is`,
      pc(rate),
      [pc((u / (lf + nilf)) * 100), pc((u / e) * 100), pc((nilf / (lf + nilf)) * 100)],
      `The labor force is ${N(e)} + ${N(u)} = ${lf} million, so the rate is ${N(u)} ÷ ${lf} = ${rate} percent. Dividing by the whole adult population, by employment alone, or using people outside the labor force gives other measures.`,
    );
  }),
  tpl("lfpr", SK2, (r) => {
    const a = nation(r);
    const pop = r.pick([100, 150, 200, 250, 400]);
    const part = r.pick([60, 62.5, 65, 70, 75]);
    const lf = (pop * part) / 100;
    need(Number.isInteger(lf));
    const u = r.pick([4, 5, 8]);
    need(Number.isInteger((lf * u) / 100));
    return mk(
      `${a} has an adult civilian population of ${pop} million, of whom ${N(lf)} million are either employed or actively seeking work. The labor force participation rate is`,
      pc(part),
      [pc(100 - part), pc(part - u), pc(part * (1 - u / 100))],
      `Participation is the labor force divided by the adult population: ${N(lf)} ÷ ${pop} = ${N(part)} percent. The remainder are not in the labor force, and unemployment is a separate share of the labor force.`,
    );
  }),
  tpl("growth-rate", SK2, (r) => {
    const a = nation(r);
    const r1 = r.pick([800, 1000, 1200, 1500, 2000, 2500]);
    const g = r.pick([2, 2.5, 3, 4, 5, 6]);
    const r2 = (r1 * (100 + g)) / 100;
    need(Number.isInteger(r2));
    return mk(
      `Real GDP in ${a} was ${bn(r1)} in year 1 and ${bn(r2)} in year 2, while the price level rose 4 percent. The growth rate of real GDP in year 2 was`,
      pc(g),
      [pc(g + 4), pc(((r2 - r1) / r2) * 100), pc(g - 4)],
      `The growth rate is the change in real GDP over the starting level: (${r2} − ${r1}) ÷ ${r1} = ${N(g / 100, 3)}, or ${N(g)} percent. Real GDP is already adjusted for prices, so inflation is not added or subtracted.`,
    );
  }),
  tpl("real-interest", SK2, (r) => {
    const nom = r.int(4, 14);
    const inf = r.int(1, nom - 1);
    return mk(
      `A bank loan carries a nominal interest rate of ${nom} percent. Borrowers and lenders expect inflation of ${inf} percent over the year. The expected real interest rate is approximately`,
      `${nom - inf} percent`,
      [`${nom + inf} percent`, `${inf - nom} percent`, `${nom} percent`],
      `The real rate is the nominal rate minus expected inflation: ${nom} − ${inf} = ${nom - inf} percent. Adding inflation reverses the Fisher relationship, and the nominal rate alone ignores the loss of purchasing power.`,
    );
  }),
  tpl("cpi-basket", SK2, (r) => {
    const a = nation(r);
    const base = r.pick([200, 250, 400, 500, 800]);
    const idx = r.pick([104, 108, 112, 115, 120, 125, 130, 140]);
    const now = (base * idx) / 100;
    need(Number.isInteger(now));
    return mk(
      `A fixed market basket of goods in ${a} cost $${C(base)} in the base year and costs $${C(now)} this year. The consumer price index this year is`,
      N(idx),
      [N((base / now) * 100, 1), N(now - base), N(now / 10)],
      `The index equals the cost of the basket now divided by its base-year cost, times 100: ${now} ÷ ${base} × 100 = ${idx}. Inverting the ratio or subtracting costs gives numbers that do not measure the price level.`,
    );
  }),
  tpl("cyclical-unemp", SK2, (r) => {
    const a = nation(r);
    const nat = r.pick([4, 4.5, 5, 5.5, 6]);
    const act = nat + r.pick([1, 1.5, 2, 2.5, 3, 4]);
    return mk(
      `The natural rate of unemployment in ${a} is ${N(nat)} percent and the actual unemployment rate is ${N(act)} percent. The cyclical unemployment rate is`,
      `${N(act - nat)} percentage points`,
      [`${N(nat)} percentage points`, `${N(act)} percentage points`, `${N(act + nat)} percentage points`],
      `Cyclical unemployment is actual unemployment minus the natural rate, ${N(act)} − ${N(nat)} = ${N(act - nat)}. The natural rate already contains frictional and structural unemployment.`,
    );
  }),
  tpl("unemp-type", SK2, (r) => {
    const FR = "Frictional unemployment", ST = "Structural unemployment", CY = "Cyclical unemployment", SE = "Seasonal unemployment";
    const a = nation(r);
    const items: [string, string][] = [
      [`A new graduate in ${a} spends three months interviewing for the best available job`, FR],
      [`A weaver in ${a} loses her job when automated looms replace hand-weaving, and her skills do not match any open positions`, ST],
      [`Manufacturers in ${a} lay off thousands of workers when consumer spending collapses in a recession`, CY],
      [`Ski instructors in ${a} are out of work every spring when the lifts close`, SE],
      [`A worker in ${a} quits to move to another city and looks for a similar job there`, FR],
      [`Coal miners in ${a} lack the skills for jobs in the growing software sector after the mines close for good`, ST],
      [`Construction workers in ${a} lose jobs when aggregate demand falls and builders cancel projects`, CY],
      [`Fruit pickers in ${a} are unemployed each winter between harvests`, SE],
    ];
    const [d, ans] = r.pick(items);
    const wrong = [FR, ST, CY, SE].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `Which type of unemployment is described? ${d}.`,
      ans,
      wrong,
      `${ans} fits because of the cause described: searching, skill mismatch, a fall in aggregate demand or a predictable calendar pattern. Only cyclical unemployment disappears at the natural rate.`,
    );
  }),
  tpl("gdp-included", SK2, (r) => {
    const a = nation(r);
    const yes = [
      `A ${a} automaker's sale of a newly built truck to a delivery firm`,
      `A haircut at a ${a} salon`,
      `A new apartment block completed in ${a} this year`,
      `The wages paid to ${a} teachers in a public school`,
      `A ${a} bakery's sale of bread to a customer`,
    ];
    const no = [
      `A ${a} resident's purchase of a ten-year-old car from a neighbor`,
      `A pension payment from the ${a} government to a retired worker`,
      `The purchase of corporate stock by a ${a} saver`,
      `A parent's unpaid care of her own children in ${a}`,
      `A ${a} mill's purchase of flour that it then uses to make bread it sells`,
      `A gift of money from a ${a} grandparent to a grandchild`,
    ];
    const correct = r.pick(yes);
    const rest = r.shuffle(no).slice(0, 3) as [string, string, string];
    return mk(
      `Which of the following transactions would be counted in the current year's GDP of ${a}?`,
      correct,
      rest,
      `GDP includes only final goods and services newly produced and sold in the year. Used goods, transfers, financial assets, intermediate inputs and unpaid household work are not counted.`,
    );
  }),
  tpl("real-wage", SK2, (r) => {
    const w = r.int(3, 9);
    const i = r.int(1, 7);
    need(w !== i);
    return mk(
      `A worker's nominal wage rises ${w} percent in a year in which the price level rises ${i} percent. The worker's real wage changes by approximately`,
      `${N(w - i)} percent`,
      [`${N(w + i)} percent`, `${N(i - w)} percent`, `${w} percent`],
      `Real wages change by about nominal wage growth minus inflation: ${w} − ${i} = ${N(w - i)} percent. Ignoring inflation or adding it misstates purchasing power.`,
    );
  }),
  tpl("rule-70", SK5, (r) => {
    const a = nation(r);
    const g = r.pick([1, 2, 5, 7, 10]);
    return mk(
      `Real GDP per capita in ${a} grows at a steady ${g} percent per year. According to the rule of 70, approximately how many years will it take to double?`,
      `${N(70 / g)} years`,
      [`${N(100 / g)} years`, `${70 * g} years`, `${N(70 / (g + 1))} years`],
      `The rule of 70 gives doubling time as 70 divided by the percentage growth rate: 70 ÷ ${g} = ${N(70 / g)} years. Using 100, multiplying, or changing the rate does not match compound growth.`,
    );
  }),
  tpl("deflator", SK2, (r) => {
    const a = nation(r);
    const real = r.pick([500, 800, 1000, 1200, 2000]);
    const d = r.pick([105, 110, 120, 125, 150]);
    const nominal = (real * d) / 100;
    need(Number.isInteger(nominal));
    return mk(
      `${a}'s nominal GDP is ${bn(nominal)} and its real GDP is ${bn(real)}. The GDP deflator is`,
      N(d),
      [N((real / nominal) * 100, 1), N(nominal - real), N(nominal / real, 2)],
      `The deflator is nominal GDP divided by real GDP, times 100: ${nominal} ÷ ${real} × 100 = ${d}. Reversing the ratio, subtracting, or leaving out the 100 does not give an index.`,
    );
  }),
  tpl("spend-mult", SK3, (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const dg = r.pick([10, 20, 25, 40, 50]);
    const mult = 1 / (1 - mpc);
    const ans = dg * mult;
    return mk(
      `In ${a} the marginal propensity to consume is ${N(mpc, 2)}. If the government raises its purchases by ${bn(dg)}, the maximum increase in real GDP is`,
      bn(ans),
      [bn((dg * mpc) / (1 - mpc)), bn(dg * mpc), bn(dg / mpc)],
      `The spending multiplier is 1 ÷ (1 − ${N(mpc, 2)}) = ${N(mult, 2)}, so GDP rises by ${dg} × ${N(mult, 2)} = ${N(ans, 2)}. The tax-type multiplier, the first-round effect, or dividing by MPC understate or misstate the result.`,
    );
  }),
  tpl("tax-mult", SK3, (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const dt = r.pick([10, 20, 25, 40, 50]);
    const ans = (dt * mpc) / (1 - mpc);
    return mk(
      `The marginal propensity to consume in ${a} is ${N(mpc, 2)}. If the government cuts lump-sum taxes by ${bn(dt)}, the maximum increase in real GDP is`,
      bn(ans),
      [bn(dt / (1 - mpc)), bn(dt * mpc), bn(dt)],
      `The tax multiplier is MPC ÷ (1 − MPC) = ${N(mpc / (1 - mpc), 2)}, so GDP rises by ${N(ans, 2)}. Households save part of the tax cut, which is why this is smaller than the spending multiplier effect of ${N(dt / (1 - mpc), 2)}.`,
    );
  }),
  tpl("balanced-budget", SK3, (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const x = r.pick([10, 20, 30, 50, 100]);
    return mk(
      `${a}'s government increases its purchases by ${bn(x)} and, at the same time, raises lump-sum taxes by ${bn(x)}. The marginal propensity to consume is ${N(mpc, 2)}. The change in real GDP is`,
      bn(x),
      [bn(x / (1 - mpc)), bn((x * mpc) / (1 - mpc)), bn(0)],
      `The spending multiplier effect ${N(x / (1 - mpc), 2)} less the tax effect ${N((x * mpc) / (1 - mpc), 2)} equals ${x}, so the balanced budget multiplier is 1. Taxes do not fully offset the spending effect.`,
    );
  }),
  tpl("recess-gap-g", SK5, (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.75, 0.8, 0.9]);
    const full = r.pick([1000, 1200, 1500, 2000, 2500]);
    const gap = r.pick([20, 40, 50, 100, 150]);
    const dg = gap * (1 - mpc);
    need(clean(dg));
    return mk(
      `Potential real GDP in ${a} is ${bn(full)} and actual real GDP is ${bn(full - gap)}. The marginal propensity to consume is ${N(mpc, 2)}. By how much should the government raise purchases to close the gap, ignoring price level effects?`,
      bn(dg),
      [bn(gap), bn(gap / (1 - mpc)), bn(gap * mpc)],
      `The multiplier is ${N(1 / (1 - mpc), 2)}, so the required increase in spending is the gap divided by the multiplier: ${gap} × ${N(1 - mpc, 2)} = ${N(dg, 2)}. Raising purchases by the whole gap would overshoot.`,
    );
  }),
  tpl("infl-gap-tax", SK5, (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const gap = r.pick([30, 45, 60, 90, 120, 180]);
    const dt = (gap * (1 - mpc)) / mpc;
    need(clean(dt));
    return mk(
      `Real GDP in ${a} exceeds potential output by ${bn(gap)} and the marginal propensity to consume is ${N(mpc, 2)}. By how much would lump-sum taxes need to rise to close the inflationary gap, ignoring price level effects?`,
      bn(dt),
      [bn(gap * (1 - mpc)), bn(gap), bn(gap / mpc)],
      `The tax multiplier is −MPC ÷ (1 − MPC) = −${N(mpc / (1 - mpc), 2)}, so taxes must rise by ${gap} ÷ ${N(mpc / (1 - mpc), 2)} = ${N(dt, 2)}. The spending-multiplier answer ${N(gap * (1 - mpc), 2)} understates the needed tax increase.`,
    );
  }),
  tpl("adas-shift", SK3, (r) => {
    const a = nation(r);
    const UU = "The price level rises and real GDP rises";
    const UD = "The price level rises and real GDP falls";
    const DU = "The price level falls and real GDP rises";
    const DD = "The price level falls and real GDP falls";
    const ev: [string, string][] = [
      [`${a} cuts personal income taxes`, UU],
      [`Consumer confidence in ${a} surges`, UU],
      [`Foreign demand for ${a}'s exports rises`, UU],
      [`${a}'s firms become pessimistic about future profits and cut investment`, DD],
      [`${a}'s government sharply reduces its purchases`, DD],
      [`A drought raises the prices of key farm inputs in ${a}`, UD],
      [`The world price of oil rises sharply, raising production costs in ${a}`, UD],
      [`A productivity breakthrough lowers production costs in ${a}`, DU],
      [`Nominal wages in ${a} fall after a period of high unemployment`, DU],
    ];
    const [d, ans] = r.pick(ev);
    const wrong = [UU, UD, DU, DD].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `Starting from long-run equilibrium, which is the likely short-run effect of the following on ${a}'s economy? ${d}.`,
      ans,
      wrong,
      `Shifts in aggregate demand move price and output in the same direction, while shifts in short-run aggregate supply move them in opposite directions. This event gives: ${ans.toLowerCase()}.`,
    );
  }),
  tpl("consumption-fn", SK3, (r) => {
    const a = nation(r);
    const auto = r.pick([50, 100, 150, 200]);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const tax = r.pick([100, 200, 300]);
    const y = r.pick([1000, 1200, 1500, 2000]);
    const cons = auto + mpc * (y - tax);
    need(clean(cons));
    return mk(
      `In ${a}, consumption is C = ${auto} + ${N(mpc, 2)}(Y − T), in billions of dollars. National income Y is ${C(y)} and taxes T are ${tax}. Consumption equals`,
      bn(cons),
      [bn(auto + mpc * y), bn(mpc * (y - tax)), bn(auto + y - tax)],
      `Consumption uses disposable income Y − T = ${y - tax}: ${auto} + ${N(mpc, 2)} × ${y - tax} = ${N(cons, 2)}. Forgetting taxes, autonomous consumption, or the MPC gives the other values.`,
    );
  }),
  tpl("mps-saving", SK3, (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const dy = r.pick([100, 200, 300, 400, 500]);
    const s = dy * (1 - mpc);
    return mk(
      `In ${a}, household disposable income rises by ${bn(dy)} and the marginal propensity to consume is ${N(mpc, 2)}. By how much does saving rise?`,
      bn(s),
      [bn(dy * mpc), bn(dy), bn(dy / (1 - mpc))],
      `Saving rises by the MPS times the change in income: ${dy} × (1 − ${N(mpc, 2)}) = ${N(s, 2)}. The amount ${N(dy * mpc, 2)} is the rise in consumption, not saving.`,
    );
  }),
  tpl("invest-mult", SK3, (r) => {
    const a = nation(r);
    const mps = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]);
    const di = r.pick([20, 40, 60, 80]);
    const ans = di / mps;
    return mk(
      `In ${a} the marginal propensity to save is ${N(mps, 2)}. If firms raise investment by ${bn(di)}, the total change in real GDP is`,
      bn(ans),
      [bn(di * mps), bn(di / (1 - mps)), bn(di)],
      `The multiplier is 1 ÷ MPS = ${N(1 / mps, 2)}, so ${di} × ${N(1 / mps, 2)} = ${N(ans, 2)}. Using MPS as a multiplier, or 1 ÷ (1 − MPS), mixes up the propensities.`,
    );
  }),
  tpl("output-gap", SK3, (r) => {
    const a = nation(r);
    const pot = r.pick([800, 1000, 1250, 2000, 2500]);
    const pct = r.pick([2, 4, 5, 8, 10]);
    const sign = r.pick([-1, 1]);
    const act = (pot * (100 + sign * pct)) / 100;
    need(Number.isInteger(act));
    const sg = sign < 0 ? "−" : "+";
    return mk(
      `Potential real GDP in ${a} is ${bn(pot)} and actual real GDP is ${bn(act)}. The output gap, as a percentage of potential output, is`,
      `${sg}${pct} percent`,
      [`${sign < 0 ? "+" : "−"}${pct} percent`, `${sg}${N((Math.abs(act - pot) / act) * 100, 2)} percent`, `${sg}${N(Math.abs(act - pot))} percent`],
      `The gap is (actual − potential) ÷ potential = (${act} − ${pot}) ÷ ${pot} = ${sg}${pct} percent. The sign shows whether output is above or below potential, and dividing by actual output gives a slightly different number.`,
    );
  }),
  tpl("money-mult-deposit", SK4, (r) => {
    const a = nation(r);
    const rr = r.pick([0.1, 0.2, 0.25, 0.5]);
    const dep = r.pick([100, 200, 400, 500, 1000]);
    return mk(
      `The required reserve ratio in ${a} is ${N(rr * 100)} percent, banks hold no excess reserves, and no one holds cash. A new cash deposit of $${C(dep)} million is made. The maximum total increase in checkable deposits is`,
      `$${C(dep / rr)} million`,
      [`$${C((dep * (1 - rr)) / rr)} million`, `$${C(dep * (1 - rr))} million`, `$${C(dep * rr)} million`],
      `The money multiplier is 1 ÷ ${N(rr, 2)} = ${N(1 / rr, 2)}, so deposits can expand by ${dep} × ${N(1 / rr, 2)} = ${C(dep / rr)} million. The amount ${C((dep * (1 - rr)) / rr)} million counts only the new loans.`,
    );
  }),
  tpl("max-loan", SK4, (r) => {
    const a = nation(r);
    const rr = r.pick([0.1, 0.2, 0.25, 0.4]);
    const dep = r.pick([500, 800, 1000, 2000, 4000]);
    return mk(
      `A customer deposits $${C(dep)} in a checking account at a bank in ${a} that has no excess reserves. The reserve requirement is ${N(rr * 100)} percent. The most this single bank can lend is`,
      `$${C(dep * (1 - rr))}`,
      [`$${C(dep * rr)}`, `$${C(dep)}`, `$${C(dep / rr)}`],
      `The bank must hold ${N(rr * 100)} percent, $${C(dep * rr)}, in reserve and can lend the rest, $${C(dep * (1 - rr))}. The larger amount $${C(dep / rr)} is the whole system's potential deposit expansion, not one bank's loan.`,
    );
  }),
  tpl("excess-reserves", SK4, (r) => {
    const a = nation(r);
    const rr = r.pick([0.1, 0.2, 0.25]);
    const dep = r.pick([400, 600, 800, 1000, 2000]);
    const extra = r.pick([20, 40, 50, 100]);
    const res = dep * rr + extra;
    return mk(
      `A bank in ${a} has checkable deposits of $${C(dep)} million and total reserves of $${C(res)} million. The required reserve ratio is ${N(rr * 100)} percent. Its excess reserves are`,
      `$${C(extra)} million`,
      [`$${C(dep * rr)} million`, `$${C(res)} million`, `$${C(res + dep * rr)} million`],
      `Required reserves are ${N(rr, 2)} × ${dep} = ${C(dep * rr)}, so excess reserves are ${res} − ${C(dep * rr)} = ${extra} million. Required reserves and total reserves should not be confused with excess reserves.`,
    );
  }),
  tpl("omo-purchase", SK4, (r) => {
    const a = nation(r);
    const rr = r.pick([0.1, 0.2, 0.25, 0.5]);
    const b = r.pick([10, 20, 40, 50, 100]);
    return mk(
      `The central bank of ${a} buys $${b} million of government bonds from commercial banks. The reserve requirement is ${N(rr * 100)} percent and banks lend all excess reserves. The maximum increase in the money supply is`,
      `$${N(b / rr)} million`,
      [`$${N(b * (1 - rr) / rr)} million`, `$${N(b * rr)} million`, `$${b} million`],
      `The purchase adds $${b} million of reserves, and the multiplier of ${N(1 / rr, 2)} turns that into ${b} ÷ ${N(rr, 2)} = ${N(b / rr)} million of money. The first-round amount ignores repeated lending.`,
    );
  }),
  tpl("new-multiplier", SK4, (r) => {
    const a = nation(r);
    const old = r.pick([0.25, 0.2, 0.125, 0.1, 0.5]);
    const nw = r.pick([0.2, 0.1, 0.25, 0.125, 0.05]);
    need(old !== nw);
    return mk(
      `${a}'s central bank changes the reserve requirement from ${N(old * 100, 1)} percent to ${N(nw * 100, 1)} percent. Assuming banks hold no excess reserves, the money multiplier becomes`,
      N(1 / nw, 2),
      [N(1 / old, 2), N(nw, 3), N(1 / Math.abs(old - nw), 2)],
      `The multiplier is the reciprocal of the new requirement, 1 ÷ ${N(nw, 3)} = ${N(1 / nw, 2)}. The old reciprocal ${N(1 / old, 2)} ignores the change, and the difference of ratios is not a multiplier.`,
    );
  }),
  tpl("fed-action", SK4, (r) => {
    const a = nation(r);
    const E = "The money supply rises, the nominal interest rate falls and aggregate demand rises";
    const K = "The money supply falls, the nominal interest rate rises and aggregate demand falls";
    const M1 = "The money supply rises, the nominal interest rate rises and aggregate demand falls";
    const M2 = "The money supply falls, the nominal interest rate falls and aggregate demand rises";
    const ev: [string, string][] = [
      [`buys government bonds in the open market`, E],
      [`lowers the discount rate`, E],
      [`lowers the reserve requirement`, E],
      [`sells government bonds in the open market`, K],
      [`raises the discount rate`, K],
      [`raises the reserve requirement`, K],
    ];
    const [d, ans] = r.pick(ev);
    const wrong = [E, K, M1, M2].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `The central bank of ${a} ${d}. What is the likely effect in the short run, with other things equal?`,
      ans,
      wrong,
      `Monetary policy that adds reserves raises money supply and lowers rates, boosting investment and aggregate demand; the reverse tightens. This action gives: ${ans.toLowerCase()}.`,
    );
  }),
  tpl("loanable-funds", SK4, (r) => {
    const a = nation(r);
    const RU = "The real interest rate rises and private investment falls";
    const RD = "The real interest rate falls and private investment rises";
    const RUI = "The real interest rate rises and private investment rises";
    const RDI = "The real interest rate falls and private investment falls";
    const ev: [string, string][] = [
      [`the government of ${a} runs a larger budget deficit financed by borrowing`, RU],
      [`households in ${a} decide to save a larger share of their incomes`, RD],
      [`foreign savers send more funds to ${a}`, RD],
      [`the government of ${a} moves from a deficit to a budget surplus`, RD],
      [`${a} households spend more of their income on consumption and save less`, RU],
    ];
    const [d, ans] = r.pick(ev);
    const wrong = [RU, RD, RUI, RDI].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `In the loanable funds market for ${a}, which is the likely effect if ${d}?`,
      ans,
      wrong,
      `Changes in the supply of loanable funds or in government borrowing move the real interest rate, and private investment moves opposite to the rate. This event gives: ${ans.toLowerCase()}.`,
    );
  }),
  tpl("quantity-eq", SK4, (r) => {
    const a = nation(r);
    const m = r.pick([100, 200, 300, 400, 500]);
    const v = r.pick([2, 3, 4, 5]);
    const y = r.pick([200, 250, 400, 500, 600, 800]);
    const p = (m * v) / y;
    need(clean(p));
    return mk(
      `In ${a}, the money supply is $${m} billion, velocity is ${v} and real output is $${y} billion. According to the equation of exchange, the price level (as an index where 1.00 is the base) is`,
      N(p, 2),
      [N((m * y) / v, 2), N(y / (m * v), 2), N(m / (v * y), 2)],
      `MV = PY gives P = (${m} × ${v}) ÷ ${y} = ${N(p, 2)}. The other expressions rearrange the equation incorrectly.`,
    );
  }),
  tpl("money-growth", SK4, (r) => {
    const a = nation(r);
    const m = r.int(4, 12);
    const y = r.int(1, 4);
    const v = r.pick([0, 0, 1, -1]);
    const p = m + v - y;
    need(p > 0);
    return mk(
      `In ${a}, the money supply grows ${m} percent per year, real GDP grows ${y} percent and velocity ${v === 0 ? "is constant" : `${v > 0 ? "rises" : "falls"} ${Math.abs(v)} percent per year`}. According to the equation of exchange, the inflation rate is approximately`,
      `${p} percent`,
      [`${m - y - v} percent`, `${m + y + v} percent`, `${m} percent`],
      `From MV = PY, growth in P is growth in M plus growth in V minus growth in Y: ${m} + ${v} − ${y} = ${p} percent. Money growth alone ignores the extra output and any velocity change.`,
    );
  }),
  tpl("bond-price", SK4, (r) => {
    const a = nation(r);
    const i = r.pick([5, 10, 20, 25]);
    const price = r.pick([400, 500, 800, 1000, 2000]);
    const face = (price * (100 + i)) / 100;
    need(Number.isInteger(face));
    return mk(
      `A one-year bond issued in ${a} pays a single payment of $${C(face)} at maturity and has no other payments. If the market interest rate is ${i} percent, the price an investor would pay today is`,
      `$${C(price)}`,
      [`$${C(face * (1 - i / 100))}`, `$${C(face)}`, `$${C(face * (1 + i / 100))}`],
      `The price is the present value, $${C(face)} ÷ ${N(1 + i / 100, 2)} = $${C(price)}. Subtracting the rate from the payment, paying face value, or adding interest all misuse discounting.`,
    );
  }),
  tpl("fisher", SK4, (r) => {
    const real = r.int(1, 5);
    const inf = r.int(1, 6);
    need(real !== inf);
    return mk(
      `Lenders require a real return of ${real} percent and expect inflation of ${inf} percent. The nominal interest rate they will charge is approximately`,
      `${real + inf} percent`,
      [`${Math.abs(real - inf)} percent`, `${real * inf} percent`, `${real} percent`],
      `The nominal rate equals the real rate plus expected inflation: ${real} + ${inf} = ${real + inf} percent. Lenders must be compensated for lost purchasing power in addition to the real return.`,
    );
  }),
  tpl("debt-update", SK5, (r) => {
    const a = nation(r);
    const g = r.int(12, 40) * 10;
    const t = g - r.int(2, 8) * 10;
    const debt = r.pick([1000, 1500, 2000, 3000]);
    return mk(
      `${a}'s government has outstanding debt of ${bn(debt)}. This year it spends ${bn(g)} (including interest) and collects ${bn(t)} in taxes. At the end of the year its debt is`,
      bn(debt + g - t),
      [bn(debt - (g - t)), bn(debt + g), bn(g - t)],
      `The deficit is ${g} − ${t} = ${g - t}, which is financed by borrowing and added to the existing debt: ${debt} + ${g - t} = ${debt + g - t}. The deficit is a flow and the debt is the accumulated stock.`,
    );
  }),
  tpl("debt-ratio", SK5, (r) => {
    const a = nation(r);
    const gdp = r.pick([1000, 2000, 2500, 4000, 5000]);
    const ratio = r.pick([40, 50, 60, 80, 100, 120]);
    const debt = (gdp * ratio) / 100;
    need(Number.isInteger(debt));
    return mk(
      `${a} has national debt of ${bn(debt)} and nominal GDP of ${bn(gdp)}. The debt-to-GDP ratio is`,
      pc(ratio, 0),
      [pc((gdp / debt) * 100, 1), pc(((gdp - debt) / gdp) * 100, 1), pc(debt / 10, 1)],
      `The ratio is debt divided by GDP: ${debt} ÷ ${gdp} = ${N(ratio / 100, 2)}, or ${ratio} percent. Inverting or subtracting changes what is measured.`,
    );
  }),
  tpl("phillips-event", SK5, (r) => {
    const a = nation(r);
    const UP = "The short-run Phillips curve shifts upward";
    const DOWN = "The short-run Phillips curve shifts downward";
    const ALONG = "The economy moves along the short-run curve to higher inflation and lower unemployment";
    const LR = "The long-run Phillips curve shifts to the right";
    const ev: [string, string][] = [
      [`workers and firms in ${a} come to expect higher inflation`, UP],
      [`a sharp rise in oil prices raises production costs in ${a}`, UP],
      [`a productivity surge lowers costs and inflation expectations in ${a}`, DOWN],
      [`${a}'s government cuts taxes and aggregate demand increases`, ALONG],
      [`changes in labor laws permanently raise the natural rate of unemployment in ${a}`, LR],
    ];
    const [d, ans] = r.pick(ev);
    const wrong = [UP, DOWN, ALONG, LR].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `Which of the following best describes the effect on the Phillips curves when ${d}?`,
      ans,
      wrong,
      `Expectations and supply shocks shift the short-run curve, demand changes move the economy along it, and only a change in the natural rate shifts the long-run curve. This event: ${ans.toLowerCase()}.`,
    );
  }),
  tpl("policy-gap", SK5, (r) => {
    const a = nation(r);
    const nat = r.pick([4, 5, 6]);
    const high = r.int(0, 1) === 0;
    const act = high ? nat + r.int(2, 4) : nat - r.int(1, 2);
    const EXP = "Raise government purchases and buy government bonds";
    const CON = "Raise taxes and sell government bonds";
    const W1 = "Raise government purchases and sell government bonds";
    const W2 = "Raise taxes and buy government bonds";
    return mk(
      `${a}'s natural rate of unemployment is ${nat} percent, its actual rate is ${act} percent. Which pair of policies would best move the economy toward potential output?`,
      high ? EXP : CON,
      high ? [CON, W1, W2] : [EXP, W1, W2],
      `${high ? `Unemployment above ${nat} percent signals a recessionary gap, so policy should raise aggregate demand` : `Unemployment below ${nat} percent signals an inflationary gap, so policy should reduce aggregate demand`}. The mixed pairs push fiscal and monetary policy in opposite directions.`,
    );
  }),
  tpl("auto-stabilizer", SK5, (r) => {
    const a = nation(r);
    const auto = [
      `Unemployment benefits in ${a} rise as more workers lose jobs in a downturn`,
      `Income tax collections in ${a} fall automatically when household incomes decline`,
      `Spending on food assistance in ${a} increases during a recession without any new law`,
    ];
    const disc = [
      `${a}'s legislature passes a one-time stimulus bill funding new highways`,
      `${a}'s government mails temporary rebate checks to all households`,
      `${a}'s legislature votes to lower the corporate tax rate`,
      `${a}'s central bank lowers its target interest rate`,
    ];
    const key = r.pick(auto);
    const wrong = r.shuffle(disc).slice(0, 3) as [string, string, string];
    return mk(
      `Which of the following is an example of an automatic stabilizer in ${a}?`,
      key,
      wrong,
      `Automatic stabilizers change taxes or transfers by themselves as income changes, with no new decision. New laws are discretionary fiscal policy, and the central bank's rate is monetary policy.`,
    );
  }),
  tpl("lras-shift", SK5, (r) => {
    const a = nation(r);
    const R = "Long-run aggregate supply shifts right";
    const L = "Long-run aggregate supply shifts left";
    const SR = "Long-run aggregate supply does not shift; short-run aggregate supply shifts";
    const AD = "Long-run aggregate supply does not shift; aggregate demand shifts";
    const ev: [string, string][] = [
      [`${a} adopts a new technology that raises productivity across industries`, R],
      [`a large wave of working-age immigrants joins ${a}'s labor force`, R],
      [`a war destroys a large share of ${a}'s capital stock`, L],
      [`a temporary rise in the price of imported oil raises costs for ${a}'s firms`, SR],
      [`${a}'s central bank increases the money supply`, AD],
      [`${a}'s households become more optimistic and spend more`, AD],
    ];
    const [d, ans] = r.pick(ev);
    const wrong = [R, L, SR, AD].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `Which best describes the effect on ${a}'s aggregate supply when ${d}?`,
      ans,
      wrong,
      `Long-run aggregate supply moves only with changes in the quantity or quality of resources and technology. Temporary cost changes shift short-run supply, and spending changes shift demand.`,
    );
  }),
  tpl("bop-financial", SK6, (r) => {
    const a = nation(r);
    const x = r.int(20, 60) * 10;
    const m = r.int(20, 60) * 10;
    const t = r.pick([-30, -10, 10, 20, 30]);
    const ca = x - m + t;
    need(ca !== 0);
    return mk(
      `In a year ${a} has exports of ${bn(x)}, imports of ${bn(m)} and net income and transfers from abroad of ${bn(t)}. Assuming no official reserve transactions, its financial account balance is`,
      bn(-ca),
      [bn(ca), bn(x - m), bn(-(x - m))],
      `The current account is ${x} − ${m} + (${t}) = ${ca}, and the balance of payments sums to zero, so the financial account is ${-ca}. Using the trade balance alone leaves out income and transfers.`,
    );
  }),
  tpl("fx-price", SK6, (r) => {
    const [a, b] = two(r);
    const e = r.pick([2, 4, 5, 8, 10]);
    const p = r.pick([10, 25, 40, 50, 120]);
    return mk(
      `One ${a} dollar exchanges for ${e} ${b} marks. A ${a} firm sells a machine for ${a} $${C(p * 10)}. What is its price in ${b} marks?`,
      `${C(p * 10 * e)} marks`,
      [`${C((p * 10) / e)} marks`, `${C(p * 10 + e)} marks`, `${C(p * 10 - e)} marks`],
      `To convert dollars to marks multiply by the exchange rate: ${p * 10} × ${e} = ${p * 10 * e}. Dividing gives dollars per mark, and adding or subtracting the rate is not a conversion.`,
    );
  }),
  tpl("fx-change", SK6, (r) => {
    const [a, b] = two(r);
    const e1 = r.pick([4, 5, 8, 10, 20]);
    const pct = r.pick([5, 10, 20, 25]);
    const up = r.int(0, 1) === 0;
    const e2 = (e1 * (100 + (up ? pct : -pct))) / 100;
    need(Number.isInteger(e2 * 4));
    const word = (x: boolean) => (x ? "appreciated" : "depreciated");
    const alt = (Math.abs(e2 - e1) / e2) * 100;
    return mk(
      `Last year one ${a} dollar traded for ${N(e1, 2)} ${b} marks; this year it trades for ${N(e2, 2)} marks. The ${a} dollar has`,
      `${word(up)} by ${pct} percent against the mark`,
      [`${word(!up)} by ${pct} percent against the mark`, `${word(up)} by ${N(alt, 1)} percent against the mark`, `${word(!up)} by ${N(alt, 1)} percent against the mark`],
      `The dollar buys ${up ? "more" : "fewer"} marks, so it has ${word(up)}, and the change is ${N(Math.abs(e2 - e1))} ÷ ${N(e1, 2)} = ${pct} percent of the starting rate. Dividing by the new rate gives a different percentage.`,
    );
  }),
  tpl("fx-event", SK6, (r) => {
    const a = nation(r);
    const A = "The currency appreciates and net exports fall";
    const D = "The currency depreciates and net exports rise";
    const AU = "The currency appreciates and net exports rise";
    const DD = "The currency depreciates and net exports fall";
    const ev: [string, string][] = [
      [`real interest rates in ${a} rise relative to those abroad`, A],
      [`foreign investors become more eager to buy ${a}'s assets`, A],
      [`real interest rates abroad rise relative to those in ${a}`, D],
      [`investors in ${a} move savings into foreign bonds`, D],
      [`inflation in ${a} runs above that of its trading partners and its goods become less competitive`, D],
    ];
    const [d, ans] = r.pick(ev);
    const wrong = [A, D, AU, DD].filter((x) => x !== ans) as [string, string, string];
    return mk(
      `Other things equal, what is the effect on ${a}'s currency and net exports when ${d}?`,
      ans,
      wrong,
      `Changes that raise demand for the currency appreciate it and make exports costlier and imports cheaper, lowering net exports; the reverse depreciates it. This event: ${ans.toLowerCase()}.`,
    );
  }),
  tpl("net-exports", SK6, (r) => {
    const a = nation(r);
    const c = r.int(60, 120) * 10;
    const i = r.int(15, 30) * 10;
    const g = r.int(20, 40) * 10;
    const nx = r.pick([-80, -60, -40, 40, 60, 80]);
    const gdp = c + i + g + nx;
    return mk(
      `In ${a}, GDP is ${bn(gdp)}, consumption is ${bn(c)}, investment is ${bn(i)} and government purchases are ${bn(g)}. Net exports are`,
      bn(nx),
      [bn(-nx), bn(gdp - c), bn(gdp - c - i - g + 100)],
      `Net exports are GDP less domestic spending: ${gdp} − ${c} − ${i} − ${g} = ${nx}. A ${nx < 0 ? "negative value means imports exceed exports" : "positive value means exports exceed imports"}.`,
    );
  }),
];

export const MACROECONOMICS_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: [...U1, ...U2, ...U3, ...U4, ...U5, ...U6],
  mcqTemplates: T,
};
