import type { ApBank, ApFrq, ApFrqPart, ApFrqTemplate, ApRandom } from "../ap-forms";

type RawTpl = { id: string; skill: string; make: (r: ApRandom) => Omit<ApFrq, "id" | "skill"> };
/** Draws again when a seed makes the numbers collide, and adds the skill. */
const seeded = (t: RawTpl): ApFrqTemplate => ({
  id: t.id,
  skill: t.skill,
  make: (r) => {
    let last: unknown;
    for (let tries = 0; tries < 40; tries++) {
      try {
        return { skill: t.skill, ...t.make(r) };
      } catch (error) {
        last = error;
      }
    }
    throw last;
  },
});

/**
 * AP Macroeconomics free response: five long questions (10 points) and nine short questions
 * (5 points), all seeded from invented countries and numbers. Long: production possibilities and
 * trade, AD-AS and fiscal policy, banking and the money market, the open economy, indicators and
 * the Phillips curve. Short: multipliers, real GDP, money creation, loanable funds, comparative
 * advantage, the Phillips curve, exchange rates, inflation and unemployment, and policy for an
 * inflationary gap. Graphs are described in words, with the labelled elements in each guide.
 */

const N = (x: number, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d).replace("-", "−");
const need = (ok: boolean) => {
  if (!ok) throw new Error("retry");
};
const NATIONS = ["Valdoria", "Kestrel", "Brantland", "Ostrava", "Candoria", "Marenia", "Lorvan", "Tessaly", "Norvik", "Sarnia", "Pellara", "Quorin", "Ardenia", "Zelland"];
const nation = (r: ApRandom) => r.pick(NATIONS);
const two = (r: ApRandom) => {
  const a = nation(r);
  let b = nation(r);
  while (b === a) b = nation(r);
  return [a, b] as const;
};
const GOODS: [string, string][] = [["wheat", "cloth"], ["coffee", "furniture"], ["steel", "grain"], ["tea", "software"], ["timber", "textiles"], ["fish", "machinery"], ["rice", "toys"], ["wine", "cement"]];
const part = (label: string, prompt: string, guide: string[], sample: string): ApFrqPart => ({ label, prompt, guide, sample });

const SK_GRAPH = "Graphing and modelling the macroeconomy";
const SK_CALC = "Calculating and interpreting macroeconomic measures";
const SK_POLICY = "Explaining policy effects";

// ================================================================ LONG QUESTIONS (10 points)

const longTrade: RawTpl = {
  id: "macf-long-trade",
  skill: SK_GRAPH,
  make: (r) => {
    const [a, b] = two(r);
    const [x, y] = r.pick(GOODS);
    const a1 = r.pick([20, 30, 40, 60]);
    const rA = r.pick([0.5, 1, 1.5, 2]);
    const b1 = a1 * rA;
    const a2 = r.pick([10, 20, 30, 40]);
    const rB = r.pick([2.5, 3, 4, 5]);
    const b2 = a2 * rB;
    need(Number.isInteger(b1) && Number.isInteger(b2) && rA < rB);
    const price = (rA + rB) / 2;
    const t = r.pick([4, 6, 8, 10]);
    need(t < a1);
    const gain = t * price;
    return {
      title: `Production possibilities and trade: ${a} and ${b}`,
      intro: `${a} and ${b} each use all of their resources to produce only ${x} and ${y}, with constant opportunity costs. ${a} can produce at most ${a1} tons of ${x} or ${b1} tons of ${y}. ${b} can produce at most ${a2} tons of ${x} or ${b2} tons of ${y}.`,
      parts: [
        part("(a)", `Calculate the opportunity cost of producing one ton of ${x} in each country. Show your work.`, [
          `1 point: ${a}'s opportunity cost of one ton of ${x} = ${b1} ÷ ${a1} = ${N(rA)} tons of ${y}.`,
          `1 point: ${b}'s opportunity cost of one ton of ${x} = ${b2} ÷ ${a2} = ${N(rB)} tons of ${y}.`,
        ], `${a} gives up ${b1} ÷ ${a1} = ${N(rA)} tons of ${y} for each ton of ${x}. ${b} gives up ${b2} ÷ ${a2} = ${N(rB)} tons of ${y} for each ton of ${x}.`),
        part("(b)", `Identify which country has the comparative advantage in producing ${x} and which has it in producing ${y}. Justify each answer using opportunity cost.`, [
          `1 point: ${a} has the comparative advantage in ${x} because its opportunity cost (${N(rA)} tons of ${y}) is lower than ${b}'s (${N(rB)}).`,
          `1 point: ${b} has the comparative advantage in ${y} because its opportunity cost of a ton of ${y} (${N(1 / rB, 3)} tons of ${x}) is lower than ${a}'s (${N(1 / rA, 3)}).`,
        ], `${a} has the comparative advantage in ${x} because it gives up only ${N(rA)} tons of ${y} per ton, less than ${b}'s ${N(rB)}. Since opportunity costs are reciprocals, ${b} gives up only ${N(1 / rB, 3)} tons of ${x} per ton of ${y} against ${a}'s ${N(1 / rA, 3)}, so ${b} has the comparative advantage in ${y}.`),
        part("(c)", `Identify a price of one ton of ${x}, in tons of ${y}, at which both countries would gain from trade, and explain why each country gains at that price.`, [
          `1 point: a price strictly between ${N(rA)} and ${N(rB)} tons of ${y}, such as ${N(price)} tons.`,
          `1 point: explains that each country buys the good at a price below its own opportunity cost (${a} receives more ${y} per ton of ${x} than it gives up; ${b} pays less than ${N(rB)} tons of ${y} per ton of ${x}).`,
        ], `A price of ${N(price)} tons of ${y} per ton of ${x} works because it lies between ${N(rA)} and ${N(rB)}. ${a} receives ${N(price)} tons of ${y} for a ton of ${x}, more than the ${N(rA)} it gives up producing it, and ${b} pays only ${N(price)} tons of ${y} for a ton of ${x} that would cost it ${N(rB)} to make.`),
        part("(d)", `Draw a correctly labeled production possibilities curve for ${a}, with ${x} on the horizontal axis. Label both intercepts and show the shape that reflects constant opportunity cost.`, [
          `1 point: axes labeled (tons of ${x} on the horizontal axis and tons of ${y} on the vertical axis), with the curve labeled PPC.`,
          `1 point: a straight line (constant opportunity cost) with intercepts of ${a1} on the ${x} axis and ${b1} on the ${y} axis.`,
        ], `Draw tons of ${x} on the horizontal axis and tons of ${y} on the vertical axis. The PPC is a straight downward-sloping line from ${b1} on the vertical axis to ${a1} on the horizontal axis, straight because opportunity cost is constant.`),
        part("(e)", `Suppose ${a} specializes completely in ${x} and exports ${t} tons of ${x} at the price you identified in part (c). Calculate the tons of ${y} ${a} receives, and explain how trade allows ${a} to consume a combination of goods that is not possible without trade.`, [
          `1 point: ${t} × ${N(price)} = ${N(gain)} tons of ${y} received.`,
          `1 point: explains that ${a}'s consumption can lie outside its own production possibilities curve because it obtains ${y} at a lower opportunity cost than producing it itself.`,
        ], `${a} receives ${t} × ${N(price)} = ${N(gain)} tons of ${y}. Without trade, giving up ${t} tons of ${x} would yield only ${N(t * rA)} tons of ${y}, so with trade ${a} can consume a combination beyond its PPC.`),
      ],
    };
  },
};

const longAdas: RawTpl = {
  id: "macf-long-adas",
  skill: SK_GRAPH,
  make: (r) => {
    const a = nation(r);
    const yf = r.pick([1000, 1200, 1500, 2000]);
    const g = r.pick([50, 100, 150, 200]);
    const mpc = r.pick([0.5, 0.75, 0.8]);
    const mult = 1 / (1 - mpc);
    const dg = g / mult;
    const unemp = r.pick([7, 8, 9, 10]);
    const nat = r.pick([4, 5, 6]);
    need(unemp > nat);
    return {
      title: `Closing a recessionary gap in ${a}`,
      intro: `${a} is in short-run equilibrium with real GDP of $${yf - g} billion, while potential output is $${yf} billion. Its unemployment rate is ${unemp} percent and the natural rate is ${nat} percent. The marginal propensity to consume is ${N(mpc)}. Assume no crowding out and a constant price level when computing multiplier effects.`,
      parts: [
        part("(a)", `Draw a correctly labeled graph of aggregate demand and aggregate supply for ${a} showing the short-run equilibrium and potential output. Label the axes, AD, SRAS, LRAS, the equilibrium price level (PL₁) and equilibrium real GDP.`, [
          "1 point: axes labeled (price level on the vertical axis and real GDP on the horizontal axis), with a downward-sloping AD curve and an upward-sloping SRAS curve labeled.",
          `1 point: a vertical LRAS curve at $${yf} billion, with the equilibrium (PL₁, Y₁ = $${yf - g} billion) shown to the left of LRAS.`,
        ], `The graph has price level on the vertical axis and real GDP on the horizontal axis. AD slopes down and SRAS slopes up, and they cross at PL₁ and Y₁ = $${yf - g} billion, to the left of the vertical LRAS line at $${yf} billion.`),
        part("(b)", `Identify the type and size of the output gap, and state how the actual unemployment rate compares with the natural rate.`, [
          `1 point: a recessionary gap of $${g} billion (${yf} − ${yf - g}).`,
          "1 point: actual unemployment exceeds the natural rate, so cyclical unemployment is positive.",
        ], `The economy has a recessionary gap of $${yf} − $${yf - g} = $${g} billion. Unemployment of ${unemp} percent is above the natural rate of ${nat} percent, so there is ${unemp - nat} points of cyclical unemployment.`),
        part("(c)", "Calculate the spending multiplier, and the increase in government purchases required to close the gap. Show your work.", [
          `1 point: multiplier = 1 ÷ (1 − ${N(mpc)}) = ${N(mult)}.`,
          `1 point: required increase in government purchases = ${g} ÷ ${N(mult)} = $${N(dg)} billion.`,
        ], `The multiplier is 1 ÷ (1 − ${N(mpc)}) = ${N(mult)}. To raise real GDP by $${g} billion, government purchases must rise by ${g} ÷ ${N(mult)} = $${N(dg)} billion.`),
        part("(d)", "Show on your graph the effect of the increase in government purchases, and state the effect on the price level.", [
          `1 point: AD shifts to the right to AD₂, intersecting SRAS at real GDP of $${yf} billion.`,
          "1 point: the price level rises (to PL₂, above PL₁).",
        ], `AD shifts right to AD₂, which crosses SRAS at the vertical LRAS line, so real GDP rises to $${yf} billion. The intersection is higher up, so the price level increases to PL₂.`),
        part("(e)", `Suppose instead that ${a} takes no policy action. Explain how the economy would return to potential output in the long run, and state the effect on the price level.`, [
          "1 point: high unemployment puts downward pressure on nominal wages, lowering production costs and shifting SRAS to the right.",
          `1 point: the economy returns to $${yf} billion (potential) at a lower price level than PL₁.`,
        ], `Because unemployment exceeds the natural rate, nominal wages fall over time. Lower costs shift SRAS right until it meets AD at LRAS, so output returns to $${yf} billion at a price level lower than PL₁.`),
      ],
    };
  },
};

const longBank: RawTpl = {
  id: "macf-long-bank",
  skill: SK_CALC,
  make: (r) => {
    const a = nation(r);
    const rr = r.pick([0.1, 0.2, 0.25]);
    const dep = r.pick([400, 800, 1000, 2000]);
    const excess = r.pick([20, 40, 50, 80]);
    const res = dep * rr + excess;
    const mult = 1 / rr;
    const omo = r.pick([20, 40, 50, 100]);
    return {
      title: `Banking and the money market in ${a}`,
      intro: `A commercial bank in ${a} has checkable deposits of $${dep} million and reserves of $${N(res)} million. The required reserve ratio set by the central bank is ${N(rr * 100, 1)} percent. Banks hold no excess reserves unless stated, no one holds currency, and all loans are redeposited in checkable accounts.`,
      parts: [
        part("(a)", "Calculate this bank's required reserves and its excess reserves.", [
          `1 point: required reserves = ${N(rr, 3)} × ${dep} = $${N(dep * rr)} million.`,
          `1 point: excess reserves = ${N(res)} − ${N(dep * rr)} = $${excess} million.`,
        ], `Required reserves are ${N(rr, 3)} × $${dep} million = $${N(dep * rr)} million. Excess reserves are $${N(res)} million − $${N(dep * rr)} million = $${excess} million.`),
        part("(b)", "What is the maximum new loan this bank can make?", [`1 point: $${excess} million, equal to its excess reserves.`], `The bank can lend at most its excess reserves, $${excess} million.`),
        part("(c)", "Calculate the money multiplier and the maximum total increase in checkable deposits in the banking system that this bank's excess reserves could support.", [
          `1 point: money multiplier = 1 ÷ ${N(rr, 3)} = ${N(mult)}.`,
          `1 point: maximum change in deposits = ${excess} × ${N(mult)} = $${N(excess * mult)} million.`,
        ], `The multiplier is 1 ÷ ${N(rr, 3)} = ${N(mult)}, so the excess reserves of $${excess} million can support up to $${excess} × ${N(mult)} = $${N(excess * mult)} million of new deposits.`),
        part("(d)", `The central bank buys $${omo} million of government bonds from commercial banks. Draw a correctly labeled graph of the money market showing the effect on the nominal interest rate. Label the axes, money demand, the original and the new money supply curves, and the interest rates.`, [
          "1 point: axes labeled (nominal interest rate and quantity of money), with a downward-sloping money demand curve and a vertical money supply curve (MS₁).",
          "1 point: MS shifts right to MS₂ and the nominal interest rate falls from i₁ to i₂.",
        ], `Nominal interest rate is on the vertical axis and quantity of money on the horizontal axis. Demand slopes down and the original supply MS₁ is vertical. The bond purchase adds reserves, so supply shifts right to MS₂ and the nominal rate falls from i₁ to i₂.`),
        part("(e)", `Calculate the maximum change in the money supply from the bond purchase, and explain how it will affect investment, aggregate demand and real GDP in the short run.`, [
          `1 point: maximum change in money supply = ${omo} × ${N(mult)} = $${N(omo * mult)} million.`,
          "1 point: lower interest rates raise investment (and interest-sensitive consumption).",
          "1 point: aggregate demand shifts right, raising real GDP and the price level in the short run.",
        ], `The maximum change is $${omo} million × ${N(mult)} = $${N(omo * mult)} million. The lower interest rate makes borrowing cheaper, so investment rises. Higher investment shifts aggregate demand right, increasing real GDP and the price level in the short run.`),
      ],
    };
  },
};

const longOpen: RawTpl = {
  id: "macf-long-open",
  skill: SK_GRAPH,
  make: (r) => {
    const [a, b] = two(r);
    const x = r.int(20, 60) * 10;
    const m = x + r.pick([60, 80, 100, 120]);
    const tr = r.pick([10, 20, 30]);
    const ca = x - m + tr;
    return {
      title: `The open economy of ${a}`,
      intro: `In one year ${a} exports $${x} billion of goods and services and imports $${m} billion. It also receives net income and transfers from abroad of $${tr} billion. The exchange rate is measured in ${b} units per ${a} dollar. Assume no official reserve transactions.`,
      parts: [
        part("(a)", `Calculate ${a}'s balance of trade and its current account balance.`, [
          `1 point: balance of trade = ${x} − ${m} = −$${m - x} billion.`,
          `1 point: current account = ${x} − ${m} + ${tr} = −$${-ca} billion.`,
        ], `The balance of trade is $${x} billion − $${m} billion = −$${m - x} billion. Adding net income and transfers of $${tr} billion gives a current account of −$${-ca} billion.`),
        part("(b)", `Calculate the financial account balance and explain what it means for ${a}'s international borrowing.`, [
          `1 point: financial account = +$${-ca} billion, since the two accounts sum to zero.`,
          `1 point: ${a} has a net capital inflow, meaning foreigners acquire more of its assets or lend it more than it lends abroad, financing the deficit.`,
        ], `The current and financial accounts sum to zero, so the financial account is +$${-ca} billion. That is a net capital inflow: ${a} is a net borrower, financing its excess of imports with foreign funds.`),
        part("(c)", `Suppose real interest rates in ${a} rise relative to those in ${b}. Draw a correctly labeled graph of the foreign exchange market for the ${a} dollar showing the effect. Label the axes, demand, supply and the equilibrium exchange rates.`, [
          `1 point: axes labeled (exchange rate in ${b} units per ${a} dollar on the vertical axis and quantity of ${a} dollars on the horizontal axis), with downward-sloping demand and upward-sloping supply curves.`,
          "1 point: demand shifts right, from D₁ to D₂, raising the exchange rate from e₁ to e₂.",
        ], `The vertical axis shows ${b} units per ${a} dollar and the horizontal axis the quantity of ${a} dollars. Higher ${a} interest rates attract foreign funds, so demand shifts right from D₁ to D₂ and the equilibrium exchange rate rises from e₁ to e₂.`),
        part("(d)", `State whether the ${a} dollar appreciates or depreciates, and explain the effect on ${a}'s net exports.`, [
          `1 point: the ${a} dollar appreciates.`,
          `1 point: exports become more expensive for ${b} buyers and imports cheaper for ${a} buyers, so net exports fall.`,
        ], `The ${a} dollar appreciates. ${a}'s goods now cost more in ${b} units while foreign goods cost less in dollars, so exports fall, imports rise and net exports decrease.`),
        part("(e)", `Explain the effect of the change in net exports on aggregate demand and on real GDP in the short run.`, [
          "1 point: net exports are a component of aggregate demand, so AD shifts left.",
          "1 point: real GDP and the price level fall in the short run.",
        ], `Because net exports are part of aggregate spending, their fall shifts aggregate demand left. Along the SRAS curve, real GDP and the price level both decrease in the short run.`),
      ],
    };
  },
};

const longIndicators: RawTpl = {
  id: "macf-long-indicators",
  skill: SK_CALC,
  make: (r) => {
    const a = nation(r);
    const lf = r.pick([100, 150, 200]);
    const rate = r.pick([5, 8, 10]);
    const u = (lf * rate) / 100;
    const e = lf - u;
    const pop = lf + r.pick([40, 50, 60]);
    const k = r.pick([2, 3, 4, 5]);
    need(k < u);
    const newU = u - k;
    const newLf = lf - k;
    const real1 = r.pick([800, 1000, 1200]);
    const growth = r.pick([2, 3, 4, 5]);
    const d1 = 100;
    const infl = r.pick([2, 4, 5]);
    const d2 = d1 + infl;
    const real2 = (real1 * (100 + growth)) / 100;
    need(Number.isInteger(real2));
    const nom1 = (real1 * d1) / 100;
    const nom2 = (real2 * d2) / 100;
    return {
      title: `Economic indicators and the Phillips curve in ${a}`,
      intro: `${a} reports ${N(e, 1)} million employed, ${N(u, 1)} million unemployed and actively looking for work, and an adult civilian population of ${pop} million. Nominal GDP was $${N(nom1, 1)} billion in year 1 (GDP deflator ${d1}) and $${N(nom2, 1)} billion in year 2 (GDP deflator ${d2}).`,
      parts: [
        part("(a)", "Calculate the unemployment rate and the labor force participation rate.", [
          `1 point: unemployment rate = ${N(u, 1)} ÷ ${lf} = ${rate} percent.`,
          `1 point: participation rate = ${lf} ÷ ${pop} = ${N((lf / pop) * 100, 1)} percent.`,
        ], `The labor force is ${N(e, 1)} + ${N(u, 1)} = ${lf} million, so the unemployment rate is ${rate} percent. Participation is ${lf} ÷ ${pop} = ${N((lf / pop) * 100, 1)} percent.`),
        part("(b)", `Suppose ${k} million of the unemployed become discouraged and stop searching. Calculate the new unemployment rate, and explain why the decline does not show an improvement in the labor market.`, [
          `1 point: new rate = ${N(newU, 1)} ÷ ${newLf} = ${N((newU / newLf) * 100, 1)} percent.`,
          "1 point: the workers have left the labor force rather than found jobs, so employment has not risen.",
        ], `The new unemployment rate is ${N(newU, 1)} ÷ ${newLf} = ${N((newU / newLf) * 100, 1)} percent. It falls only because discouraged workers are no longer counted in the labor force, while no one gained a job.`),
        part("(c)", "Calculate real GDP in year 1 and in year 2.", [
          `1 point: year 1 real GDP = ${N(nom1, 1)} ÷ ${d1} × 100 = $${N(real1, 1)} billion.`,
          `1 point: year 2 real GDP = ${N(nom2, 1)} ÷ ${d2} × 100 = $${N(real2, 1)} billion.`,
        ], `Year 1 real GDP is ${N(nom1, 1)} ÷ ${d1} × 100 = $${N(real1, 1)} billion. Year 2 real GDP is ${N(nom2, 1)} ÷ ${d2} × 100 = $${N(real2, 1)} billion.`),
        part("(d)", "Calculate the growth rate of real GDP and the inflation rate measured by the GDP deflator from year 1 to year 2.", [
          `1 point: real growth = (${N(real2, 1)} − ${N(real1, 1)}) ÷ ${N(real1, 1)} = ${growth} percent.`,
          `1 point: inflation = (${d2} − ${d1}) ÷ ${d1} = ${infl} percent.`,
        ], `Real GDP grew (${N(real2, 1)} − ${N(real1, 1)}) ÷ ${N(real1, 1)} = ${growth} percent, and the deflator rose (${d2} − ${d1}) ÷ ${d1} = ${infl} percent.`),
        part("(e)", `${a} starts at its natural rate of unemployment with expected inflation of ${infl} percent. On a correctly labeled Phillips curve graph, show what happens to the short-run Phillips curve when expected inflation rises, and state the effect on the long-run Phillips curve.`, [
          "1 point: a downward-sloping short-run Phillips curve and a vertical long-run Phillips curve at the natural rate, with axes labeled (unemployment rate and inflation rate).",
          "1 point: the short-run curve shifts upward when expected inflation rises, while the long-run curve does not shift.",
        ], `Draw unemployment on the horizontal axis and inflation on the vertical axis, with a vertical LRPC at the natural rate and a downward-sloping SRPC through it. Higher expected inflation shifts the SRPC up, but the LRPC stays where it is, because the natural rate has not changed.`),
      ],
    };
  },
};

// ================================================================ SHORT QUESTIONS (5 points)

const shortMultiplier: RawTpl = {
  id: "macf-short-multiplier",
  skill: SK_CALC,
  make: (r) => {
    const a = nation(r);
    const mpc = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]);
    const dg = r.pick([10, 20, 25, 40, 50]);
    const m = 1 / (1 - mpc);
    const tm = mpc / (1 - mpc);
    return {
      title: `Fiscal multipliers in ${a}`,
      intro: `The government of ${a} is considering a fiscal stimulus of $${dg} billion. The marginal propensity to consume is ${N(mpc)}. Assume the price level is constant and there is no crowding out.`,
      parts: [
        part("(a)", "Calculate the spending multiplier.", [`1 point: 1 ÷ (1 − ${N(mpc)}) = ${N(m)}.`], `The spending multiplier is 1 ÷ (1 − ${N(mpc)}) = ${N(m)}.`),
        part("(b)", `Calculate the change in real GDP if the government raises its purchases by $${dg} billion.`, [`1 point: ${dg} × ${N(m)} = $${N(dg * m)} billion.`], `GDP rises by $${dg} billion × ${N(m)} = $${N(dg * m)} billion.`),
        part("(c)", `Calculate the tax multiplier and the change in real GDP if the government instead cuts taxes by $${dg} billion.`, [
          `1 point: tax multiplier = ${N(mpc)} ÷ (1 − ${N(mpc)}) = ${N(tm)} (in absolute value).`,
          `1 point: change in GDP = ${dg} × ${N(tm)} = $${N(dg * tm)} billion.`,
        ], `The tax multiplier is ${N(mpc)} ÷ ${N(1 - mpc)} = ${N(tm)}, so a $${dg} billion tax cut raises GDP by $${N(dg * tm)} billion.`),
        part("(d)", "Explain why the tax cut raises GDP by less than an equal increase in government purchases.", [
          "1 point: households save part of the tax cut, so the first round of spending is only MPC times the cut, while government purchases are spent in full.",
        ], `Households save part of a tax cut, so only a fraction, the MPC, becomes new spending in the first round. Government purchases add the entire amount to spending immediately, so the multiplier effect is larger.`),
      ],
    };
  },
};

const shortRealGdp: RawTpl = {
  id: "macf-short-realgdp",
  skill: SK_CALC,
  make: (r) => {
    const a = nation(r);
    const real1 = r.pick([500, 800, 1000, 1200, 2000]);
    const g = r.pick([2, 4, 5, 10]);
    const real2 = (real1 * (100 + g)) / 100;
    const d1 = r.pick([100, 105, 110, 120]);
    const infl = r.pick([2, 4, 5]);
    const d2 = d1 * (100 + infl) / 100;
    need(Number.isInteger(real2) && Number.isInteger(d2));
    const nom1 = (real1 * d1) / 100;
    const nom2 = (real2 * d2) / 100;
    return {
      title: `Nominal and real GDP in ${a}`,
      intro: `${a}'s nominal GDP was $${N(nom1, 1)} billion in year 1, when its GDP deflator was ${d1}, and $${N(nom2, 1)} billion in year 2, when its GDP deflator was ${N(d2, 1)}.`,
      parts: [
        part("(a)", "Calculate real GDP in each year.", [
          `1 point: year 1 real GDP = ${N(nom1, 1)} ÷ ${d1} × 100 = $${N(real1, 1)} billion.`,
          `1 point: year 2 real GDP = ${N(nom2, 1)} ÷ ${N(d2, 1)} × 100 = $${N(real2, 1)} billion.`,
        ], `Year 1: ${N(nom1, 1)} ÷ ${d1} × 100 = $${N(real1, 1)} billion. Year 2: ${N(nom2, 1)} ÷ ${N(d2, 1)} × 100 = $${N(real2, 1)} billion.`),
        part("(b)", "Calculate the growth rate of real GDP from year 1 to year 2.", [`1 point: (${N(real2, 1)} − ${N(real1, 1)}) ÷ ${N(real1, 1)} = ${g} percent.`], `Real GDP grew by (${N(real2, 1)} − ${N(real1, 1)}) ÷ ${N(real1, 1)} = ${g} percent.`),
        part("(c)", "Calculate the inflation rate implied by the GDP deflator.", [`1 point: (${N(d2, 1)} − ${d1}) ÷ ${d1} = ${infl} percent.`], `The deflator rose from ${d1} to ${N(d2, 1)}, which is ${infl} percent.`),
        part("(d)", "Explain why real GDP growth is a better measure of the change in output than nominal GDP growth.", ["1 point: nominal GDP rises with prices even when output is unchanged, while real GDP holds prices constant and so isolates changes in quantities produced."], `Nominal GDP can rise purely because prices rise. Real GDP values output at base-year prices, so changes reflect real production rather than inflation.`),
      ],
    };
  },
};

const shortMoney: RawTpl = {
  id: "macf-short-money",
  skill: SK_CALC,
  make: (r) => {
    const a = nation(r);
    const rr = r.pick([0.1, 0.2, 0.25, 0.5]);
    const dep = r.pick([200, 400, 500, 800, 1000]);
    return {
      title: `Money creation in ${a}`,
      intro: `A customer deposits $${dep} million in cash into a checking account at a bank in ${a}. The required reserve ratio is ${N(rr * 100, 1)} percent, and the bank had no excess reserves before the deposit.`,
      parts: [
        part("(a)", "Calculate the bank's required reserves from the deposit and the maximum amount it can lend.", [
          `1 point: required reserves = ${N(rr, 3)} × ${dep} = $${N(dep * rr)} million.`,
          `1 point: maximum loan = ${dep} − ${N(dep * rr)} = $${N(dep * (1 - rr))} million.`,
        ], `Required reserves are ${N(rr, 3)} × $${dep} million = $${N(dep * rr)} million, so the bank can lend $${dep} − $${N(dep * rr)} = $${N(dep * (1 - rr))} million.`),
        part("(b)", "Calculate the money multiplier.", [`1 point: 1 ÷ ${N(rr, 3)} = ${N(1 / rr)}.`], `The multiplier is 1 ÷ ${N(rr, 3)} = ${N(1 / rr)}.`),
        part("(c)", "Calculate the maximum total increase in checkable deposits in the banking system.", [`1 point: ${dep} × ${N(1 / rr)} = $${N(dep / rr)} million.`], `Maximum deposits created are $${dep} million × ${N(1 / rr)} = $${N(dep / rr)} million.`),
        part("(d)", "Explain why the actual increase in the money supply might be smaller than the maximum.", ["1 point: banks may hold excess reserves, or borrowers may hold some of the loan proceeds as currency rather than redepositing it, which reduces the lending in each round."], `If banks keep excess reserves or borrowers keep part of the loan as cash, less money is redeposited and lent in each round, so the real expansion is smaller than the maximum.`),
      ],
    };
  },
};

const shortLoanable: RawTpl = {
  id: "macf-short-loanable",
  skill: SK_GRAPH,
  make: (r) => {
    const a = nation(r);
    const nom = r.int(5, 12);
    const inf = r.int(1, 4);
    const def = r.pick([50, 80, 100, 150, 200]);
    return {
      title: `Government borrowing in ${a}`,
      intro: `The government of ${a} increases its budget deficit by $${def} billion, financing it by borrowing from domestic savers. Before the change, the nominal interest rate was ${nom} percent and expected inflation was ${inf} percent.`,
      parts: [
        part("(a)", "Draw a correctly labeled graph of the loanable funds market showing the initial equilibrium. Label the axes, supply, demand and the real interest rate.", ["1 point: axes labeled (real interest rate and quantity of loanable funds), upward-sloping supply, downward-sloping demand, and the equilibrium real rate r₁ shown."], `Draw the real interest rate on the vertical axis and the quantity of loanable funds on the horizontal axis, with upward-sloping supply, downward-sloping demand and equilibrium at r₁.`),
        part("(b)", "Show the effect of the larger deficit on your graph.", ["1 point: demand for loanable funds shifts right (D₁ to D₂) and the real interest rate rises to r₂."], `The government's extra borrowing shifts demand for loanable funds right, from D₁ to D₂, and the real interest rate rises to r₂.`),
        part("(c)", "Explain the effect on private investment.", ["1 point: the higher real interest rate crowds out some private investment."], `The higher real interest rate makes borrowing costlier for firms, so some private investment is crowded out.`),
        part("(d)", "Explain how the change in private investment would affect long-run aggregate supply.", ["1 point: lower investment slows capital accumulation, so long-run aggregate supply grows more slowly (shifts right by less)."], `With less investment the capital stock grows more slowly, so potential output and long-run aggregate supply expand less than they would have.`),
        part("(e)", "Calculate the initial real interest rate.", [`1 point: ${nom} − ${inf} = ${nom - inf} percent.`], `The real interest rate equals the nominal rate minus expected inflation, ${nom} − ${inf} = ${nom - inf} percent.`),
      ],
    };
  },
};

const shortCompAdv: RawTpl = {
  id: "macf-short-compadv",
  skill: SK_CALC,
  make: (r) => {
    const [a, b] = two(r);
    const [x, y] = r.pick(GOODS);
    const hx1 = r.pick([2, 3, 4]);
    const hy1 = hx1 + r.pick([1, 2, 3]);
    const hx2 = hx1 * r.pick([2, 3]);
    const hy2 = hy1 * r.pick([2, 3, 4]);
    const o1 = hx1 / hy1;
    const o2 = hx2 / hy2;
    need(Math.abs(o1 - o2) > 0.05);
    const lowX = o1 < o2 ? a : b;
    const lowY = o1 < o2 ? b : a;
    const lo = Math.min(o1, o2);
    const hi = Math.max(o1, o2);
    const mid = (lo + hi) / 2;
    return {
      title: `Comparative advantage: ${a} and ${b}`,
      intro: `In ${a}, a worker needs ${hx1} hours to produce one unit of ${x} or ${hy1} hours to produce one unit of ${y}. In ${b}, a worker needs ${hx2} hours to produce one unit of ${x} or ${hy2} hours to produce one unit of ${y}.`,
      parts: [
        part("(a)", `Calculate each country's opportunity cost of producing one unit of ${x}, in units of ${y}.`, [
          `1 point: ${a}: ${hx1} ÷ ${hy1} = ${N(o1, 3)} units of ${y}.`,
          `1 point: ${b}: ${hx2} ÷ ${hy2} = ${N(o2, 3)} units of ${y}.`,
        ], `${a} gives up ${hx1} ÷ ${hy1} = ${N(o1, 3)} units of ${y} per unit of ${x}. ${b} gives up ${hx2} ÷ ${hy2} = ${N(o2, 3)}.`),
        part("(b)", `Which country has the comparative advantage in ${x}, and which in ${y}?`, [`1 point: ${lowX} in ${x} (lower opportunity cost) and ${lowY} in ${y}.`], `${lowX} has the comparative advantage in ${x} because of its lower opportunity cost, so ${lowY} has it in ${y}.`),
        part("(c)", `Identify a price for one unit of ${x}, in units of ${y}, that would benefit both countries.`, [`1 point: any price strictly between ${N(lo, 3)} and ${N(hi, 3)}, such as ${N(mid, 3)} units of ${y}.`], `A price of ${N(mid, 3)} units of ${y} per unit of ${x} lies between ${N(lo, 3)} and ${N(hi, 3)}, so both gain.`),
        part("(d)", "Explain why each country gains at that price.", [`1 point: each country obtains the good it imports at a lower opportunity cost through trade than by producing it, so both can consume beyond their own production possibilities.`], `The exporter receives more of the other good than it gives up, and the importer pays less than its own opportunity cost, so both can consume more than they could produce alone.`),
      ],
    };
  },
};

const shortPhillips: RawTpl = {
  id: "macf-short-phillips",
  skill: SK_GRAPH,
  make: (r) => {
    const a = nation(r);
    const nat = r.pick([4, 5, 6]);
    const inf = r.pick([2, 3]);
    const target = nat - r.pick([1, 2]);
    return {
      title: `The Phillips curve in ${a}`,
      intro: `${a}'s natural rate of unemployment is ${nat} percent. It is at its natural rate with inflation of ${inf} percent, which everyone expects to continue. Policymakers attempt to hold unemployment at ${target} percent using expansionary policy.`,
      parts: [
        part("(a)", "Draw a correctly labeled graph with a short-run and a long-run Phillips curve, showing the initial point.", [`1 point: axes labeled (unemployment rate and inflation rate), a downward-sloping SRPC, a vertical LRPC at ${nat} percent, and the initial point at (${nat}, ${inf}).`], `The horizontal axis is the unemployment rate and the vertical axis the inflation rate. The LRPC is vertical at ${nat} percent, and the SRPC slopes down through (${nat} percent, ${inf} percent).`),
        part("(b)", "Show on the graph the short-run effect of the expansionary policy.", [`1 point: movement up along the SRPC to unemployment of ${target} percent and higher inflation.`], `The economy moves up the SRPC to ${target} percent unemployment, where inflation is above ${inf} percent.`),
        part("(c)", "Explain what happens as workers and firms come to expect the higher inflation.", ["1 point: higher expected inflation raises wage demands, shifting the SRPC upward."], `Higher expected inflation raises nominal wage demands and prices, shifting the SRPC upward.`),
        part("(d)", "State the long-run unemployment rate and explain the long-run effect on inflation.", [
          `1 point: unemployment returns to ${nat} percent, the natural rate.`,
          "1 point: inflation is permanently higher because the SRPC has shifted up.",
        ], `Unemployment returns to ${nat} percent because the LRPC is vertical there. Inflation stays higher because the expansionary policy raised inflation expectations.`),
      ],
    };
  },
};

const shortFx: RawTpl = {
  id: "macf-short-fx",
  skill: SK_CALC,
  make: (r) => {
    const [a, b] = two(r);
    const e1 = r.pick([4, 5, 8, 10]);
    const pct = r.pick([10, 20, 25]);
    const e2 = (e1 * (100 + pct)) / 100;
    const price = r.pick([100, 200, 250, 400, 500]);
    need(Number.isInteger(e2));
    return {
      title: `Exchange rates and net exports: ${a} and ${b}`,
      intro: `One ${a} dollar exchanges for ${e1} ${b} marks. A ${a} firm sells a machine for ${a} $${price}. Later the exchange rate changes to ${e2} ${b} marks per ${a} dollar. Assume the ${a} dollar price of the machine does not change.`,
      parts: [
        part("(a)", `Calculate the price of the machine in ${b} marks at the original exchange rate.`, [`1 point: ${price} × ${e1} = ${price * e1} marks.`], `The price is ${price} × ${e1} = ${price * e1} marks.`),
        part("(b)", "Calculate the new price in marks after the exchange rate changes, and state whether the dollar appreciated or depreciated.", [
          `1 point: ${price} × ${e2} = ${price * e2} marks.`,
          `1 point: the ${a} dollar appreciated (it buys more marks).`,
        ], `The new price is ${price} × ${e2} = ${price * e2} marks, and since a dollar buys more marks, the ${a} dollar has appreciated.`),
        part("(c)", `Explain the effect on ${a}'s exports and net exports.`, [`1 point: exports fall because ${a} goods cost more in ${b}, so net exports decrease.`], `${b} buyers now pay more marks, so they buy fewer ${a} goods and imports become cheaper, which lowers net exports.`),
        part("(d)", "Explain the effect on aggregate demand.", ["1 point: lower net exports shift aggregate demand to the left."], `Net exports are part of aggregate demand, so a fall in net exports shifts the AD curve to the left.`),
      ],
    };
  },
};

const shortInflation: RawTpl = {
  id: "macf-short-inflation",
  skill: SK_CALC,
  make: (r) => {
    const a = nation(r);
    const c1 = r.pick([100, 110, 120, 125, 150]);
    const infl = r.pick([2, 4, 5, 8, 10]);
    const c2 = (c1 * (100 + infl)) / 100;
    const w = infl + r.pick([-2, 1, 3]);
    need(w > 0 && w !== infl);
    const kind = r.pick([
      ["an auto worker is laid off during a recession when demand for cars falls", "cyclical unemployment", "it is caused by a downturn in aggregate demand, not by job search or skills"],
      ["a coal miner is out of work because the mines have closed permanently and she lacks the skills for new jobs", "structural unemployment", "her skills do not match the available jobs"],
      ["a new graduate spends several months searching for the best job", "frictional unemployment", "it comes from the time needed to match workers with jobs"],
    ]);
    return {
      title: `Inflation and unemployment in ${a}`,
      intro: `The consumer price index in ${a} was ${c1} last year and ${N(c2, 1)} this year. Nominal wages rose ${w} percent over the same year.`,
      parts: [
        part("(a)", "Calculate the inflation rate.", [`1 point: (${N(c2, 1)} − ${c1}) ÷ ${c1} = ${infl} percent.`], `The CPI rose from ${c1} to ${N(c2, 1)}, an inflation rate of ${infl} percent.`),
        part("(b)", "Calculate the approximate change in real wages, and state whether workers' purchasing power rose or fell.", [
          `1 point: ${w} − ${infl} = ${N(w - infl, 1)} percent.`,
          `1 point: purchasing power ${w > infl ? "rose" : "fell"}.`,
        ], `Real wages changed by about ${w} − ${infl} = ${N(w - infl, 1)} percent, so purchasing power ${w > infl ? "rose" : "fell"}.`),
        part("(c)", `Identify the type of unemployment in this case: ${kind[0]}, and explain.`, [`1 point: ${kind[1]}, because ${kind[2]}.`], `This is ${kind[1]} because ${kind[2]}.`),
        part("(d)", "State who gains from unanticipated inflation, a borrower or a lender with fixed nominal rates, and explain.", ["1 point: borrowers gain because they repay with dollars that have lost purchasing power."], `Borrowers gain, since fixed nominal repayments are worth less in real terms after unexpected inflation.`),
      ],
    };
  },
};

const shortGap: RawTpl = {
  id: "macf-short-gap",
  skill: SK_POLICY,
  make: (r) => {
    const a = nation(r);
    const yf = r.pick([1000, 1200, 1500, 2000]);
    const g = r.pick([40, 60, 80, 100]);
    const mpc = r.pick([0.5, 0.75, 0.8]);
    const dg = g * (1 - mpc);
    return {
      title: `Closing an inflationary gap in ${a}`,
      intro: `Real GDP in ${a} is $${yf + g} billion and potential output is $${yf} billion. The marginal propensity to consume is ${N(mpc)}. Assume the price level is constant when computing the multiplier effect.`,
      parts: [
        part("(a)", "Identify the type and size of the output gap.", [`1 point: an inflationary gap of $${g} billion.`], `Real GDP exceeds potential by ${yf + g} − ${yf} = $${g} billion, an inflationary gap.`),
        part("(b)", "Draw a correctly labeled AD-AS graph showing the gap.", [`1 point: labeled axes, AD, SRAS and a vertical LRAS at $${yf} billion, with the equilibrium to the right of LRAS.`], `With price level and real GDP on the axes, AD and SRAS cross at output $${yf + g} billion, right of the vertical LRAS at $${yf} billion.`),
        part("(c)", "Calculate the decrease in government purchases that would close the gap.", [`1 point: ${g} × (1 − ${N(mpc)}) = $${N(dg)} billion.`], `The multiplier is ${N(1 / (1 - mpc))}, so purchases must fall by ${g} ÷ ${N(1 / (1 - mpc))} = $${N(dg)} billion.`),
        part("(d)", "Describe one monetary policy action the central bank could take to close the gap and its effect on the interest rate.", ["1 point: selling government bonds (or raising the discount rate or reserve requirement) reduces the money supply and raises the nominal interest rate."], `Selling bonds drains reserves, shifting money supply left and raising the nominal interest rate.`),
        part("(e)", "Explain the effect of the policy on aggregate demand and the price level.", ["1 point: AD shifts left, lowering the price level and real GDP toward potential."], `Higher interest rates reduce investment, shifting AD left, which lowers the price level and brings output back toward potential.`),
      ],
    };
  },
};

export const MACROECONOMICS_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq: [],
  frqTemplates: [
    longTrade,
    longAdas,
    longBank,
    longOpen,
    longIndicators,
    shortMultiplier,
    shortRealGdp,
    shortMoney,
    shortLoanable,
    shortCompAdv,
    shortPhillips,
    shortFx,
    shortInflation,
    shortGap,
  ].map(seeded),
};
