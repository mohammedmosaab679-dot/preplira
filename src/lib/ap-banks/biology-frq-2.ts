import type { ApBank, ApFrq, ApFrqTemplate, ApRandom } from "../ap-forms";

/**
 * AP Biology free response, second set: three long questions (8-10 points) and seven short
 * questions (4 points) built from seeded, invented data, plus two written short questions.
 * Units covered: enzyme inhibition, photosynthetic pigments, meiosis and linkage, membrane
 * transport, signal transduction, eukaryotic gene regulation, speciation, population ecology,
 * community interactions and biogeochemical cycles. Every organism and data set is invented.
 */

const fmt = (x: number, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d);
const SKILL_DATA = "Interpreting and evaluating experimental results";
const SKILL_MODEL = "Representing and describing biological models";
const SKILL_CONCEPT = "Explaining biological concepts and processes";

const GENERA = [
  "Aqualis", "Verdana", "Limnara", "Phyllora", "Sorbella", "Teraxis", "Nivalia", "Corvina",
  "Elodria", "Marsilea", "Quinara", "Brevia", "Lutrix", "Ostrava", "Pelagra", "Zymora",
];
const SPECIES = ["lumina", "rubra", "minor", "gracilis", "aestiva", "borealis", "viridis", "cinerea"];
const organism = (r: ApRandom) => `${r.pick(GENERA)} ${r.pick(SPECIES)}`;
const code = (r: ApRandom) => `${r.pick(["Q", "K", "T", "M", "R", "Z", "V", "H"])}${r.int(2, 9)}${r.int(1, 9)}`;

// ------------------------------------------------------------------ long: enzyme inhibition
const enzymeInhibition: ApFrqTemplate = {
  id: "biof2-enzyme-inhibition",
  skill: SKILL_DATA,
  make: (r) => {
    const org = organism(r);
    const enzyme = r.pick(["phosphatase", "esterase", "dehydrogenase", "hydrolase", "decarboxylase"]);
    const inh = `compound ${code(r)}`;
    const km = r.pick([2, 4, 5, 8]);
    const vmax = r.pick([24, 30, 36, 40, 48, 60]);
    const ratio = r.pick([1, 2, 3]);
    const competitive = r.int(0, 1) === 0;
    const mult = [0.25, 0.5, 1, 2, 4, 16];
    const S = mult.map((m) => km * m);
    const v0 = S.map((s) => Math.round((vmax * s * 10) / (km + s)) / 10);
    const vi = S.map((s) =>
      competitive
        ? Math.round((vmax * s * 10) / (km * (1 + ratio) + s)) / 10
        : Math.round(((vmax / (1 + ratio)) * s * 10) / (km + s)) / 10,
    );
    const rows = S.map((s, i) => [fmt(s, 2), fmt(v0[i]!), fmt(vi[i]!)]);
    const pct = ((v0[2]! - vi[2]!) / v0[2]!) * 100;
    const rLow = vi[0]! / v0[0]!;
    const rHigh = vi[5]! / v0[5]!;
    const type = competitive ? "competitive" : "noncompetitive";
    return {
      skill: SKILL_DATA,
      title: `${type === "competitive" ? "An inhibitor" : "A new inhibitor"} of a ${enzyme} from ${org}`,
      stimulus: {
        id: `biof2-enzyme-inhibition-stim-${km}-${vmax}-${ratio}-${competitive ? "c" : "n"}`,
        title: `A ${enzyme} from ${org} and ${inh}`,
        paragraphs: [
          `A researcher purified a ${enzyme} from ${org} and measured its initial reaction rate at six substrate concentrations. Each reaction contained the same amount of enzyme at the same pH and temperature. The researcher repeated the series after adding the same amount of ${inh} to every tube. Each rate is the mean of three trials.`,
        ],
        table: {
          caption: `Table 1. Initial reaction rate with and without ${inh}`,
          headers: ["Substrate concentration (mM)", "Rate without inhibitor (µmol/min)", "Rate with inhibitor (µmol/min)"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt:
            "Identify the independent variable and the dependent variable of this investigation, and identify one variable that must be held constant in every tube.",
          guide: [
            "1 point: identifies the independent variable (substrate concentration, and presence of the inhibitor) AND the dependent variable (initial reaction rate).",
            "1 point: identifies a constant such as enzyme amount, pH, temperature or reaction time.",
          ],
          sample: `The independent variables are the substrate concentration and whether ${inh} is present, and the dependent variable is the initial reaction rate in µmol/min. The researcher must keep the amount of enzyme the same in every tube, because more enzyme would raise the rate for a reason unrelated to the inhibitor.`,
        },
        {
          label: "(b)",
          prompt:
            "Construct a graph of the data in Table 1 on the grid provided in your answer. Describe the axes, the scale and what you would plot, including how you would show the two conditions.",
          guide: [
            "1 point: substrate concentration on the horizontal axis and reaction rate on the vertical axis, both labeled with units.",
            `1 point: appropriate, uniform scales (for example 0 to ${fmt(S[5]!, 0)} mM and 0 to ${fmt(Math.ceil(vmax / 10) * 10, 0)} µmol/min), since the data are continuous.`,
            "1 point: plots both data sets accurately as two labeled curves or lines (with a key) that rise and level off.",
          ],
          sample: `I would label the x-axis 'Substrate concentration (mM)' from 0 to ${fmt(S[5]!, 0)} and the y-axis 'Reaction rate (µmol/min)' from 0 to ${fmt(Math.ceil(vmax / 10) * 10, 0)}, each with a uniform scale. I would plot the six points without the inhibitor as one smooth curve and the six points with the inhibitor as a second curve, with a key. Both curves rise steeply and then level off, and the inhibited curve lies below the other one.`,
        },
        {
          label: "(c)",
          prompt: `Calculate the percent decrease in reaction rate caused by ${inh} at a substrate concentration of ${fmt(S[2]!, 2)} mM. Show your work.`,
          guide: [
            `1 point: (${fmt(v0[2]!)} − ${fmt(vi[2]!)}) ÷ ${fmt(v0[2]!)} × 100 = ${fmt(pct)}% decrease, with work shown.`,
          ],
          sample: `The rate falls from ${fmt(v0[2]!)} to ${fmt(vi[2]!)} µmol/min, a change of ${fmt(v0[2]! - vi[2]!)}. Dividing by the original rate gives ${fmt(v0[2]! - vi[2]!)} ÷ ${fmt(v0[2]!)} = ${fmt((v0[2]! - vi[2]!) / v0[2]!, 3)}, so the rate decreased by ${fmt(pct)}%.`,
        },
        {
          label: "(d)",
          prompt: `Claim whether ${inh} is a competitive or a noncompetitive inhibitor. Support your claim with evidence from Table 1 and explain how the inhibitor acts on the enzyme.`,
          guide: [
            competitive
              ? `1 point: claims competitive inhibition AND supports it with data: the inhibited rate is only ${fmt(rLow * 100, 0)}% of the uninhibited rate at ${fmt(S[0]!, 2)} mM but ${fmt(rHigh * 100, 0)}% at ${fmt(S[5]!, 0)} mM, so the effect shrinks (the rates converge) as substrate rises.`
              : `1 point: claims noncompetitive inhibition AND supports it with data: the inhibited rate is about ${fmt(rLow * 100, 0)}% of the uninhibited rate at ${fmt(S[0]!, 2)} mM and still ${fmt(rHigh * 100, 0)}% at ${fmt(S[5]!, 0)} mM, so more substrate does not overcome the inhibition.`,
            competitive
              ? "1 point: explains that the inhibitor binds the active site and competes with substrate, so a high substrate concentration out-competes it."
              : "1 point: explains that the inhibitor binds a site other than the active site (allosteric site), changing the enzyme's shape so fewer enzyme molecules can work at any substrate concentration.",
          ],
          sample: competitive
            ? `The inhibitor is competitive. At ${fmt(S[0]!, 2)} mM the inhibited enzyme works at ${fmt(rLow * 100, 0)}% of the uninhibited rate, but at ${fmt(S[5]!, 0)} mM it works at ${fmt(rHigh * 100, 0)}%, so the inhibition weakens as substrate increases. This happens because the inhibitor binds the active site and competes with substrate, and extra substrate wins the competition.`
            : `The inhibitor is noncompetitive. The inhibited rate is about ${fmt(rLow * 100, 0)}% of the uninhibited rate at ${fmt(S[0]!, 2)} mM and still ${fmt(rHigh * 100, 0)}% at ${fmt(S[5]!, 0)} mM, so adding substrate does not overcome it. The inhibitor binds an allosteric site away from the active site and changes the enzyme's shape, so fewer enzyme molecules are working however much substrate is present.`,
        },
        {
          label: "(e)",
          prompt: `The researcher doubles the amount of enzyme in the tube containing ${fmt(S[5]!, 0)} mM substrate and ${inh}. Predict the effect on the reaction rate and justify your prediction.`,
          guide: [
            "1 point: predicts the rate increases (roughly doubles) AND justifies that there are twice as many active enzyme molecules, so more substrate is converted per minute.",
          ],
          sample:
            "The rate would increase, to about twice its value. At this high substrate concentration the enzyme is the limiting factor, and doubling the enzyme doubles the number of active sites that can convert substrate to product each minute, even with the inhibitor present.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ long: photosynthetic pigments
const actionSpectrum: ApFrqTemplate = {
  id: "biof2-action-spectrum",
  skill: SKILL_DATA,
  make: (r) => {
    const org = organism(r);
    const n = r.pick([9, 16, 25]);
    const rt = Math.sqrt(n);
    const blue = r.int(70, 96);
    const green = Math.round(blue * (0.22 + r.int(0, 12) / 100));
    const orange = Math.round(blue * (0.55 + r.int(0, 14) / 100));
    const red = Math.round(blue * (0.84 + r.int(0, 16) / 100));
    const lambdas = ["450 (blue)", "550 (green)", "600 (orange)", "680 (red)"];
    const means = [blue, green, orange, red];
    const se = means.map(() => r.int(1, 5) / 2);
    const sd = se.map((s) => s * rt);
    const rows = lambdas.map((l, i) => [l, String(means[i]), fmt(sd[i]!)]);
    const ci = (i: number) => [means[i]! - 2 * se[i]!, means[i]! + 2 * se[i]!] as const;
    const [bl, bh] = ci(0);
    const [rl, rh] = ci(3);
    const overlap = !(bl > rh || rl > bh);
    const hi = Math.ceil(Math.max(...means.map((m, i) => m + 2 * se[i]!)) / 10) * 10;
    return {
      skill: SKILL_DATA,
      title: `Light color and oxygen production in ${org}`,
      stimulus: {
        id: `biof2-action-spectrum-stim-${blue}-${green}-${n}`,
        title: `Oxygen production by ${org} under four colors of light`,
        paragraphs: [
          `A student placed sprigs of the aquatic plant ${org} in sealed tubes of bicarbonate solution, each lit by an LED of one wavelength at the same light intensity, and measured the volume of oxygen released in 10 minutes. Each tube held the same mass of plant and was kept at 22 °C. The table gives the mean for ${n} tubes per wavelength and the standard deviation (SD).`,
        ],
        table: {
          caption: "Table 1. Oxygen released in 10 minutes",
          headers: ["Wavelength (nm)", "Mean oxygen released (µL)", "Standard deviation (µL)"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt:
            "Identify the independent variable and the dependent variable, and describe a control tube that would let the student confirm the oxygen came from photosynthesis in the plant.",
          guide: [
            "1 point: independent variable is wavelength (color) of light; dependent variable is the volume of oxygen released.",
            "1 point: describes a control such as a tube with no plant, or a plant tube kept in darkness, expected to release little or no net oxygen.",
          ],
          sample:
            "The independent variable is the wavelength of light and the dependent variable is the volume of oxygen released in 10 minutes. A control tube would hold the same bicarbonate solution with no plant, or a plant kept in the dark, and it should release almost no oxygen, showing that the oxygen in the other tubes comes from the plant's photosynthesis.",
        },
        {
          label: "(b)",
          prompt:
            "Construct a bar graph of the means in Table 1. Describe how you would label and scale the axes, and how you would show the variation in each group using the 95% confidence interval, mean ± 2 SE.",
          guide: [
            "1 point: wavelength categories on the horizontal axis and mean oxygen released on the vertical axis, both labeled with units.",
            `1 point: a uniform vertical scale that fits every mean plus its error bar (for example 0 to ${hi} µL).`,
            "1 point: four accurately drawn bars, each with an error bar extending 2 SE above and below its mean.",
          ],
          sample: `I would label the x-axis 'Wavelength (nm)' with the four colors and the y-axis 'Mean oxygen released (µL)' from 0 to ${hi} in uniform steps. I would draw four bars to the heights ${means.join(", ")} µL and add an error bar of ±2 SE to each (SE = SD ÷ √${n}), so the bars have error bars of ±${means.map((_, i) => fmt(2 * se[i]!)).join(", ±")} µL.`,
        },
        {
          label: "(c)",
          prompt:
            "Calculate 2 SE for the 450 nm group and for the 680 nm group. Then use the intervals mean ± 2 SE to state whether the data support a difference in oxygen release between 450 nm and 680 nm light.",
          guide: [
            `1 point: SE = SD ÷ √n = ${fmt(sd[0]!)} ÷ ${fmt(rt, 0)} = ${fmt(se[0]!, 2)} so 2 SE = ${fmt(2 * se[0]!, 1)} µL for 450 nm; SE = ${fmt(sd[3]!)} ÷ ${fmt(rt, 0)} = ${fmt(se[3]!, 2)} so 2 SE = ${fmt(2 * se[3]!, 1)} µL for 680 nm.`,
            overlap
              ? `1 point: the intervals (${fmt(bl)}–${fmt(bh)} µL and ${fmt(rl)}–${fmt(rh)} µL) overlap, so the data do not support a real difference.`
              : `1 point: the intervals (${fmt(bl)}–${fmt(bh)} µL and ${fmt(rl)}–${fmt(rh)} µL) do not overlap, so the data support a real difference.`,
          ],
          sample: `For 450 nm, SE = ${fmt(sd[0]!)} ÷ ${fmt(rt, 0)} = ${fmt(se[0]!, 2)}, so 2 SE = ${fmt(2 * se[0]!, 1)} µL, and the interval is ${fmt(bl)} to ${fmt(bh)} µL. For 680 nm, SE = ${fmt(sd[3]!)} ÷ ${fmt(rt, 0)} = ${fmt(se[3]!, 2)}, so 2 SE = ${fmt(2 * se[3]!, 1)} µL, and the interval is ${fmt(rl)} to ${fmt(rh)} µL. The intervals ${overlap ? "overlap, so the data do not support a difference in oxygen release between blue and red light" : "do not overlap, so the data support a difference in oxygen release between blue and red light"}.`,
        },
        {
          label: "(d)",
          prompt: `Explain why oxygen release is lower at 550 nm (${means[1]} µL) than at 450 nm, in terms of the plant's pigments.`,
          guide: [
            "1 point: explains that chlorophylls and other pigments absorb blue and red light strongly but reflect or transmit most green light, so fewer photons drive the light reactions and less water is split to release oxygen.",
          ],
          sample:
            "Chlorophyll a and b absorb mostly blue and red wavelengths and reflect or transmit most green light. Less green light is absorbed, so fewer electrons are excited in the light reactions, less water is split, and less oxygen is released.",
        },
        {
          label: "(e)",
          prompt:
            "A mutant of this plant cannot make chlorophyll b but still makes chlorophyll a. Predict how oxygen release at 450 nm would change compared with the wild type, and justify your prediction.",
          guide: [
            "1 point: predicts oxygen release decreases AND justifies that chlorophyll b widens the range of light absorbed and passes energy to chlorophyll a, so less light energy reaches the reaction centers.",
          ],
          sample:
            "Oxygen release at 450 nm would decrease. Chlorophyll b absorbs blue light and passes the energy to chlorophyll a at the reaction center, so without it fewer photons are captured and the light reactions run more slowly.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ long: chi-square, meiosis and linkage
const linkageChiSquare: ApFrqTemplate = {
  id: "biof2-linkage-chi-square",
  skill: SKILL_DATA,
  make: (r) => {
    const org = organism(r);
    const traitSets = [
      ["gold wings", "gray wings", "long antennae", "short antennae"],
      ["striped bodies", "plain bodies", "red eyes", "brown eyes"],
      ["smooth legs", "hairy legs", "round eyes", "narrow eyes"],
      ["tall stalks", "short stalks", "purple stems", "green stems"],
    ] as const;
    const [a1, a2, b1, b2] = r.pick(traitSets);
    const N = r.pick([400, 600, 800, 1000]);
    const rf = r.pick([0.08, 0.12, 0.18, 0.24, 0.5, 0.5]);
    const j = Math.round(N / 50);
    const par = (N * (1 - rf)) / 2;
    const rec = (N * rf) / 2;
    const o1 = Math.round(par) + r.int(-j, j);
    const o2 = Math.round(par) + r.int(-j, j);
    const o3 = Math.round(rec) + r.int(-j, j);
    const o4 = N - o1 - o2 - o3;
    const obs = [o1, o2, o3, o4];
    const e = N / 4;
    const chi = obs.reduce((s, o) => s + (o - e) ** 2 / e, 0);
    const reject = chi > 7.81;
    const recFreq = ((o3 + o4) / N) * 100;
    const names = [`${a1}, ${b1}`, `${a2}, ${b2}`, `${a1}, ${b2}`, `${a2}, ${b1}`];
    const terms = obs.map((o) => `(${o} − ${fmt(e, 0)})² ÷ ${fmt(e, 0)}`).join(" + ");
    return {
      skill: SKILL_DATA,
      title: `Two genes in a testcross of ${org}`,
      stimulus: {
        id: `biof2-linkage-chi-square-stim-${N}-${o1}-${o2}-${o3}`,
        title: `A testcross of ${org}`,
        paragraphs: [
          `In ${org}, ${a1} and ${b1} are the dominant traits of two different genes. A researcher crossed a heterozygous individual (whose dominant alleles came from one parent and whose recessive alleles came from the other) with an individual homozygous recessive for both genes. The ${N} offspring are summarized in the table. The researcher hypothesized that the two genes assort independently.`,
        ],
        table: {
          caption: "Table 1. Phenotypes of offspring from the testcross",
          headers: ["Offspring phenotype", "Observed number"],
          rows: names.map((nm, i) => [nm, String(obs[i])]),
        },
      },
      parts: [
        {
          label: "(a)",
          prompt:
            "State the null hypothesis for a chi-square test of the researcher's hypothesis, and identify the ratio of offspring phenotypes the null hypothesis predicts.",
          guide: [
            "1 point: states that there is no significant difference between observed and expected numbers (the genes assort independently), predicting a 1:1:1:1 ratio.",
          ],
          sample:
            "The null hypothesis is that the two genes assort independently, so any difference between the observed and expected numbers is due to chance. Independent assortment in this testcross predicts a 1:1:1:1 ratio of the four phenotypes.",
        },
        {
          label: "(b)",
          prompt: "Calculate the chi-square value for the data. Show your work, including the expected number for each phenotype.",
          guide: [
            `1 point: expected value for each phenotype = ${N} ÷ 4 = ${fmt(e, 0)}.`,
            `1 point: χ² = Σ(o − e)² ÷ e = ${terms} = ${fmt(chi, 2)}.`,
          ],
          sample: `With ${N} offspring and four equally likely phenotypes, each expected number is ${N} ÷ 4 = ${fmt(e, 0)}. Then χ² = ${terms} = ${fmt(chi, 2)}.`,
        },
        {
          label: "(c)",
          prompt:
            "The critical value for 3 degrees of freedom at p = 0.05 is 7.81. State the degrees of freedom and whether you reject or fail to reject the null hypothesis.",
          guide: [
            "1 point: degrees of freedom = 4 phenotypes − 1 = 3.",
            reject
              ? `1 point: ${fmt(chi, 2)} is greater than 7.81, so the null hypothesis is rejected.`
              : `1 point: ${fmt(chi, 2)} is less than 7.81, so the researcher fails to reject the null hypothesis.`,
          ],
          sample: `There are four phenotype classes, so the degrees of freedom are 4 − 1 = 3. The value ${fmt(chi, 2)} is ${reject ? "greater" : "less"} than the critical value 7.81, so the researcher ${reject ? "rejects the null hypothesis: the difference from a 1:1:1:1 ratio is unlikely to be due to chance" : "fails to reject the null hypothesis: the difference from a 1:1:1:1 ratio can be explained by chance"}.`,
        },
        {
          label: "(d)",
          prompt:
            "Describe what the result indicates about the locations of the two genes, and calculate the percentage of offspring with a recombinant phenotype.",
          guide: [
            reject
              ? "1 point: indicates the genes are linked (close together on the same chromosome), so the parental allele combinations usually travel together."
              : "1 point: indicates the genes assort independently (on different chromosomes or far apart on the same chromosome).",
            `1 point: recombinants = (${o3} + ${o4}) ÷ ${N} × 100 = ${fmt(recFreq)}%.`,
          ],
          sample: reject
            ? `The two genes are linked: they are close together on the same chromosome, so the parental combinations (${names[0]} and ${names[1]}) are far more common than expected. The recombinant offspring are (${o3} + ${o4}) ÷ ${N} × 100 = ${fmt(recFreq)}% of the total.`
            : `The result is consistent with independent assortment: the genes are on different chromosomes (or very far apart on one), so all four phenotypes are about equally common. The recombinant offspring are (${o3} + ${o4}) ÷ ${N} × 100 = ${fmt(recFreq)}% of the total.`,
        },
        {
          label: "(e)",
          prompt: "Explain how an event in prophase I of meiosis produces the recombinant phenotypes.",
          guide: [
            "1 point: crossing over between homologous (nonsister) chromatids exchanges segments between the genes, creating gametes with new allele combinations.",
          ],
          sample:
            "In prophase I, homologous chromosomes pair up and nonsister chromatids exchange segments by crossing over. When the exchange happens between the two genes, a chromatid carries one allele from each parent, so the gamete carries a new combination that appears as a recombinant phenotype.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: membrane transport
const membraneTransport: ApFrqTemplate = {
  id: "biof2-membrane-transport",
  skill: SKILL_DATA,
  make: (r) => {
    const cell = r.pick(["root-hair cells", "gut lining cells", "kidney tubule cells", "algal cells", "yeast cells"]);
    const org = organism(r);
    const solute = r.pick(["a six-carbon sugar", "an amino acid", "a small nonpolar molecule", "a small ion"]);
    const mech = r.pick(["simple", "facilitated", "active"] as const);
    const conc = [0.5, 1, 2, 4, 8, 16];
    const vmax = r.pick([12, 16, 20, 24, 30]);
    const k = r.pick([1, 2, 4]);
    const slope = r.pick([1.5, 2, 2.5, 3, 4]);
    const base = conc.map((c) =>
      mech === "simple" ? Math.round(slope * c * 10) / 10 : Math.round((vmax * c * 10) / (k + c)) / 10,
    );
    const inh = base.map((v) => (mech === "active" ? Math.round(v) / 10 : v));
    const rows = conc.map((c, i) => [fmt(c, 1), fmt(base[i]!), fmt(inh[i]!)]);
    const dec = mech === "active" ? ((base[4]! - inh[4]!) / base[4]!) * 100 : 0;
    const name = {
      simple: "simple diffusion",
      facilitated: "facilitated diffusion",
      active: "active transport",
    }[mech];
    return {
      skill: SKILL_DATA,
      title: `Uptake of ${solute.replace(/^an? /, "")} by ${cell} of ${org}`,
      stimulus: {
        id: `biof2-membrane-transport-stim-${mech}-${vmax}-${k}-${slope}`,
        title: `Uptake of ${solute} by ${cell}`,
        paragraphs: [
          `A researcher measured the rate at which ${cell} of ${org} take up ${solute} from the surrounding solution. The cells were placed in solutions of different external concentrations, with and without a chemical that stops ATP production. The concentration inside the cells was kept near zero throughout the measurements.`,
        ],
        table: {
          caption: "Table 1. Uptake rate (nmol per minute per 10⁶ cells)",
          headers: ["External concentration (mM)", "Uptake, normal cells", "Uptake, ATP production blocked"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt:
            "Identify the type of transport (simple diffusion, facilitated diffusion or active transport) that best fits the data and justify your answer with evidence from the table.",
          guide: [
            `1 point: identifies ${name}.`,
            mech === "simple"
              ? `1 point: evidence that uptake rises in direct proportion to concentration (${fmt(base[0]!)} to ${fmt(base[5]!)} nmol per minute with no leveling off) and is unaffected by blocking ATP.`
              : mech === "facilitated"
                ? `1 point: evidence that uptake levels off near ${fmt(base[5]!)} nmol per minute at high concentration (a limited number of carriers) and is unaffected by blocking ATP.`
                : `1 point: evidence that uptake levels off at high concentration AND falls to ${fmt(inh[4]!)} when ATP production is blocked, so the process needs ATP.`,
          ],
          sample:
            mech === "simple"
              ? `The data fit simple diffusion. Uptake climbs in direct proportion to external concentration, from ${fmt(base[0]!)} at 0.5 mM to ${fmt(base[5]!)} at 16 mM, with no plateau, and blocking ATP does not change it.`
              : mech === "facilitated"
                ? `The data fit facilitated diffusion. Uptake rises and then levels off near ${fmt(base[5]!)} nmol per minute as the carriers saturate, and blocking ATP production changes nothing, so the movement is down the gradient without energy.`
                : `The data fit active transport. Uptake levels off at high concentration because the pumps saturate, and it falls from ${fmt(base[4]!)} to ${fmt(inh[4]!)} at 8 mM when ATP production is blocked, so the process requires ATP.`,
        },
        {
          label: "(b)",
          prompt: "Calculate the percent change in uptake at an external concentration of 8 mM caused by blocking ATP production.",
          guide: [
            `1 point: (${fmt(inh[4]!)} − ${fmt(base[4]!)}) ÷ ${fmt(base[4]!)} × 100 = ${fmt(-dec)}%${dec === 0 ? " (no change)" : ""}, with work shown.`,
          ],
          sample: `At 8 mM the rate changes from ${fmt(base[4]!)} to ${fmt(inh[4]!)}, a difference of ${fmt(inh[4]! - base[4]!)}. Dividing by ${fmt(base[4]!)} and multiplying by 100 gives ${fmt(-dec)}%, so ${dec === 0 ? "blocking ATP has no effect" : `uptake falls by ${fmt(dec)}%`}.`,
        },
        {
          label: "(c)",
          prompt: "Explain, in terms of the plasma membrane, why this type of transport behaves as the table shows.",
          guide: [
            mech === "simple"
              ? "1 point: explains that the solute crosses the phospholipid bilayer directly, so the rate depends only on the size of the concentration gradient."
              : mech === "facilitated"
                ? "1 point: explains that the solute crosses through a limited number of channel or carrier proteins, so the rate stops rising when every protein is in use."
                : "1 point: explains that membrane pump proteins use energy from ATP to move solute against its gradient, and there are a limited number of pumps, so the rate saturates.",
          ],
          sample:
            mech === "simple"
              ? "The solute can pass through the hydrophobic core of the phospholipid bilayer, so no protein is needed and the rate depends only on how steep the concentration gradient is."
              : mech === "facilitated"
                ? "The solute cannot cross the bilayer on its own, so it passes through channel or carrier proteins. Each membrane has a limited number of these proteins, so once all are busy the rate stops rising."
                : "Pump proteins in the membrane use the energy from ATP to move the solute against its gradient. The membrane holds a limited number of pumps, so uptake levels off, and without ATP the pumps stop.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: signal transduction
const signalKnockouts: ApFrqTemplate = {
  id: "biof2-signal-knockouts",
  skill: SKILL_MODEL,
  make: (r) => {
    const [p1, p2, p3] = r.shuffle(["Gax", "Pel", "Orn", "Dib", "Fen", "Hux", "Tav", "Zel", "Mir", "Kov"]).slice(0, 3) as [string, string, string];
    const cell = r.pick(["yeast cells", "cultured insect cells", "mouse fibroblasts", "zebrafish embryo cells"]);
    const lo = () => r.int(2, 8);
    const hi = () => r.int(85, 140);
    const rows = r.shuffle([
      ["Wild type", "None", String(lo())],
      ["Wild type", "Present", String(hi())],
      [`${p1} knocked out`, "Present", String(lo())],
      [`${p2} knocked out`, "Present", String(lo())],
      [`${p3} knocked out`, "Present", String(lo())],
      [`Always-active ${p3}, ${p2} knocked out`, "None", String(hi())],
      [`Always-active ${p1}, ${p3} knocked out`, "None", String(lo())],
      [`Always-active ${p2}, ${p1} knocked out`, "None", String(hi())],
    ]);
    const pickRow = (a: string, b: string) => rows.find((x) => x[0] === a && x[1] === b)!;
    const r6 = pickRow(`Always-active ${p3}, ${p2} knocked out`, "None");
    const r7 = pickRow(`Always-active ${p1}, ${p3} knocked out`, "None");
    return {
      skill: SKILL_MODEL,
      title: `A signaling pathway of three proteins in ${cell}`,
      stimulus: {
        id: `biof2-signal-knockouts-stim-${p1}-${p2}-${p3}`,
        title: `Proteins ${p1}, ${p2} and ${p3}`,
        paragraphs: [
          `Researchers studying a signaling pathway in ${cell} found that a ligand causes cells to turn on a reporter gene. Three proteins, ${p1}, ${p2} and ${p3}, each carry the signal in a linear pathway, but the order is unknown. The researchers measured reporter activity in genetically altered cells. An always-active protein signals even with no ligand present.`,
        ],
        table: {
          caption: "Table 1. Reporter activity (relative units)",
          headers: ["Cell type", "Ligand", "Reporter activity"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt: "Determine the order in which the three proteins pass the signal, from first to last, and justify your answer with evidence from Table 1.",
          guide: [
            `1 point: correct order: ${p1}, then ${p2}, then ${p3}.`,
            `1 point: evidence: always-active ${p3} still turns on the reporter (${r6[2]}) when ${p2} is knocked out, so ${p3} acts after ${p2}; always-active ${p1} cannot turn it on (${r7[2]}) when ${p3} is knocked out, so ${p1} depends on ${p3}.`,
          ],
          sample: `The order is ${p1}, ${p2}, ${p3}. An always-active ${p3} gives high reporter activity (${r6[2]}) even without ${p2}, so ${p3} works downstream of ${p2}. An always-active ${p1} gives only ${r7[2]} when ${p3} is missing, so ${p1} needs ${p3} to reach the reporter and works upstream.`,
        },
        {
          label: "(b)",
          prompt: `Predict the reporter activity in cells with an always-active ${p2} and ${p3} knocked out, with no ligand present, and justify your prediction.`,
          guide: [
            `1 point: predicts low reporter activity (similar to ${rows.find((x) => x[1] === "None" && x[0] === "Wild type")![2]}) AND justifies that ${p3} is downstream, so the signal from ${p2} cannot reach the reporter without it.`,
          ],
          sample: `Reporter activity would be low. ${p3} acts after ${p2}, so with ${p3} knocked out the signal from ${p2} has no way to turn on the reporter gene.`,
        },
        {
          label: "(c)",
          prompt: "Explain how the cells' response to the ligand differs from a cell with the ligand absent, in terms of what the first protein does when it binds the ligand.",
          guide: [
            `1 point: explains that ligand binding changes the shape or activity of the first protein (receptor, ${p1}), starting the series of events (such as phosphorylation) that relay the signal to the reporter gene.`,
          ],
          sample: `When the ligand binds, ${p1} changes shape and becomes active, which begins a relay of events such as phosphorylation that passes the signal on to ${p2} and then ${p3}. Without the ligand ${p1} stays inactive, so the signal is not relayed and the reporter stays off.`,
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: eukaryotic gene regulation
const eukaryoteRegulation: ApFrqTemplate = {
  id: "biof2-eukaryote-regulation",
  skill: SKILL_DATA,
  make: (r) => {
    const gene = `${r.pick(["GLX", "TRM", "BNK", "PRD", "SOL", "FEN"])}${r.int(1, 9)}`;
    const tissue = r.pick(["liver cells", "skin cells", "neurons", "muscle cells", "kidney cells"]);
    const control = r.pick([20, 30, 40, 50, 60]);
    const fold = r.pick([2, 3, 4, 5]);
    const del = Math.round(control * (r.int(8, 20) / 100));
    const ko = Math.round(control * (r.int(5, 15) / 100));
    const rows = [
      ["Untreated control", String(control)],
      ["Enhancer sequence deleted", String(del)],
      ["Activator protein gene knocked out", String(ko)],
      ["HDAC inhibitor added", String(control * fold)],
    ];
    return {
      skill: SKILL_DATA,
      title: `Regulating the ${gene} gene in ${tissue}`,
      stimulus: {
        id: `biof2-eukaryote-regulation-stim-${gene}-${control}-${fold}`,
        title: `Expression of ${gene}`,
        paragraphs: [
          `A researcher studied the eukaryotic gene ${gene} in cultured ${tissue}. Transcription of ${gene} normally depends on an activator protein that binds an enhancer sequence far upstream of the promoter. The researcher measured ${gene} mRNA in ${tissue} after four treatments. HDAC enzymes remove acetyl groups from histone proteins.`,
        ],
        table: {
          caption: `Table 1. ${gene} mRNA per cell`,
          headers: ["Treatment", "Mean mRNA copies per cell"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the fold change in ${gene} mRNA caused by the HDAC inhibitor compared with the untreated control.`,
          guide: [`1 point: ${control * fold} ÷ ${control} = ${fold}-fold increase.`],
          sample: `The mRNA rises from ${control} to ${control * fold} copies per cell, and ${control * fold} ÷ ${control} = ${fold}, a ${fold}-fold increase.`,
        },
        {
          label: "(b)",
          prompt: "Explain, at the molecular level, how inhibiting HDAC enzymes increases transcription of the gene.",
          guide: [
            "1 point: explains that histones stay acetylated, which loosens the chromatin so transcription factors and RNA polymerase can reach the promoter.",
          ],
          sample:
            "Without HDAC activity the histones keep their acetyl groups, which reduces their attraction to DNA and loosens the chromatin. Transcription factors and RNA polymerase can then bind the promoter more easily, so more mRNA is made.",
        },
        {
          label: "(c)",
          prompt: `The researcher deletes the enhancer and then adds the HDAC inhibitor. Predict how ${gene} mRNA would compare with the HDAC inhibitor alone, and justify your prediction.`,
          guide: [
            "1 point: predicts much lower mRNA than with the inhibitor alone (close to the enhancer-deleted level).",
            "1 point: justifies that the activator protein can no longer bind the enhancer, so open chromatin alone does not recruit enough transcription machinery.",
          ],
          sample: `The mRNA would be much lower than ${control * fold}, near the ${del} copies seen with the enhancer deleted. Open chromatin makes the promoter reachable, but without the enhancer the activator protein cannot bind and help recruit RNA polymerase, so transcription stays low.`,
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: speciation
const speciationBarriers: ApFrqTemplate = {
  id: "biof2-speciation-barriers",
  skill: SKILL_CONCEPT,
  make: (r) => {
    const sp = organism(r);
    const kind = r.pick(["stickleback-like fish", "cricket", "flowering herb", "frog"]);
    const weak = r.pick(["mating", "hatch", "fertile"] as const);
    const low = () => r.pick([10, 15, 20, 25]);
    const high = () => r.pick([75, 80, 85, 90, 95]);
    const hyb = (stage: "mating" | "hatch" | "fertile") => (weak === stage ? low() : high());
    const m = hyb("mating");
    const h = hyb("hatch");
    const f = hyb("fertile");
    const m2 = Math.max(5, m + r.pick([-5, 0, 5]));
    const rows = [
      ["Population X × Population X", String(high()), String(high()), String(high())],
      ["Population Y × Population Y", String(high()), String(high()), String(high())],
      ["X female × Y male", String(m), String(h), String(f)],
      ["Y female × X male", String(m2), String(h), String(f)],
    ];
    const overall = (m * h * f) / 10000;
    const kindName = { mating: "behavioral isolation", hatch: "hybrid inviability", fertile: "hybrid sterility" }[weak];
    const cls = weak === "mating" ? "prezygotic" : "postzygotic";
    return {
      skill: SKILL_CONCEPT,
      title: `Reproductive barriers between two populations of ${sp}`,
      stimulus: {
        id: `biof2-speciation-barriers-stim-${weak}-${m}-${h}-${f}`,
        title: `Two populations of a ${kind}`,
        paragraphs: [
          `Populations X and Y of ${sp}, a ${kind}, live on opposite sides of a mountain range and have been separated for many generations. A researcher paired individuals in the laboratory and recorded three outcomes at each stage: the percentage of pairings that mated, the percentage of fertilized eggs or seeds that developed to adulthood, and the percentage of those adult offspring that were fertile.`,
        ],
        table: {
          caption: "Table 1. Outcomes of laboratory crosses (percent)",
          headers: ["Cross", "Pairings that mated", "Offspring developing to adulthood", "Adults that were fertile"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt: "Identify the reproductive barrier that most limits gene flow between X and Y, and state whether it is prezygotic or postzygotic.",
          guide: [
            `1 point: identifies ${kindName} (the stage with the lowest value in the between-population crosses, ${fmt(Math.min(m, h, f), 0)}%).`,
            `1 point: classifies it as ${cls}.`,
          ],
          sample: `The strongest barrier is ${kindName}, because only ${fmt(Math.min(m, h, f), 0)}% of the crosses between populations succeed at that stage, far below the within-population value. This is a ${cls} barrier.`,
        },
        {
          label: "(b)",
          prompt: "Calculate the percentage of X female × Y male pairings that produce a fertile adult offspring. Show your work.",
          guide: [
            `1 point: (${m} ÷ 100) × (${h} ÷ 100) × (${f} ÷ 100) × 100 = ${fmt(overall * 100, 1)}%.`,
          ],
          sample: `The probabilities multiply: ${fmt(m / 100, 2)} × ${fmt(h / 100, 2)} × ${fmt(f / 100, 2)} = ${fmt(overall, 4)}, which is ${fmt(overall * 100, 1)}% of pairings.`,
        },
        {
          label: "(c)",
          prompt: "Explain how geographic separation of the two populations could have led to the differences between them.",
          guide: [
            "1 point: explains that with no gene flow, mutation, natural selection in different environments and genetic drift cause the allele frequencies of the two populations to diverge.",
          ],
          sample:
            "With the mountains blocking gene flow, each population accumulates its own mutations, and natural selection in different environments plus genetic drift change allele frequencies independently, so over many generations the populations diverge until they cannot interbreed successfully.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: population ecology
const markRecapture: ApFrqTemplate = {
  id: "biof2-mark-recapture",
  skill: SKILL_DATA,
  make: (r) => {
    const sp = r.pick(["salamander", "vole", "beetle", "minnow", "lizard"]);
    const org = organism(r);
    const M = r.pick([40, 50, 60, 80, 100]);
    const R = r.pick([8, 10, 12, 15, 20]);
    const k = r.pick([4, 5, 6, 8, 10]);
    const C = k * R;
    const N = M * k;
    const lam = r.pick([0.8, 1.1, 1.2, 1.3, 1.5]);
    const N2 = Math.round(N * lam);
    const rate = (N2 - N) / N;
    const site = r.pick(["a wetland", "a pine forest", "a coastal dune", "a mountain meadow"]);
    return {
      skill: SKILL_DATA,
      title: `Estimating the size of a ${sp} population (${org})`,
      stimulus: {
        id: `biof2-mark-recapture-stim-${M}-${R}-${k}-${lam}`,
        title: `A mark-recapture study of ${org} in ${site}`,
        paragraphs: [
          `Researchers estimated the population of ${org}, a ${sp}, in ${site}. In June they captured and marked ${M} individuals and released them. One week later they captured ${C} individuals, of which ${R} were marked. A survey of the same area one year later estimated the population at ${N2} individuals. The estimate assumes the marked animals mix at random with the unmarked ones.`,
        ],
      },
      parts: [
        {
          label: "(a)",
          prompt: "Calculate the estimated population size in June using the proportion of marked animals in the second sample. Show your work.",
          guide: [`1 point: ${M} ÷ N = ${R} ÷ ${C}, so N = (${M} × ${C}) ÷ ${R} = ${N}.`],
          sample: `The marked fraction in the second sample, ${R} ÷ ${C}, should equal the marked fraction of the whole population, ${M} ÷ N. Solving, N = ${M} × ${C} ÷ ${R} = ${N} individuals.`,
        },
        {
          label: "(b)",
          prompt: "Calculate the per capita growth rate of the population over the year. Show your work.",
          guide: [`1 point: (${N2} − ${N}) ÷ ${N} = ${fmt(rate, 2)} per individual per year.`],
          sample: `The population changed by ${N2} − ${N} = ${N2 - N} individuals. Dividing by the starting size gives ${N2 - N} ÷ ${N} = ${fmt(rate, 2)} per individual per year.`,
        },
        {
          label: "(c)",
          prompt: "Identify one density-dependent factor that could limit the growth of this population and explain how it operates.",
          guide: [
            "1 point: identifies a density-dependent factor (competition for food or space, disease, predation, waste buildup) AND explains that its effect strengthens as population density increases, lowering birth or survival rates.",
          ],
          sample:
            "Competition for food is density dependent. As more individuals share the same food supply, each gets less, so birth rates fall and death rates rise as the population becomes denser, which slows growth near the carrying capacity.",
        },
        {
          label: "(d)",
          prompt: `Suppose the marked ${sp}s avoid the traps after their first capture. Predict how this would affect the population estimate in part (a) and justify your prediction.`,
          guide: [
            "1 point: predicts the estimate is too high AND justifies that fewer marked animals are recaptured, which makes the marked fraction in the sample smaller than the true marked fraction.",
          ],
          sample:
            "The estimate would be too high. If marked animals avoid the traps, fewer of them appear in the second sample, so the number of recaptures R falls, and N = M × C ÷ R becomes larger than the true population size.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: community interactions
const keystonePredator: ApFrqTemplate = {
  id: "biof2-keystone-predator",
  skill: SKILL_DATA,
  make: (r) => {
    const predator = r.pick(["sea star", "sea otter", "wolf", "crab", "starfish"]);
    const dominant = r.pick(["mussel", "kelp", "grass", "barnacle", "urchin"]);
    const site = r.pick(["a rocky shore", "a kelp bed", "a prairie", "a tidal flat"]);
    const org = organism(r);
    const s0 = r.int(14, 18);
    const a = r.int(1, 3);
    const b = r.int(1, 3);
    const c = r.int(1, 3);
    const s1 = s0 - a;
    const s2 = s1 - b;
    const s3 = s2 - c;
    const ctrl = (y: number) => s0 + (y === 2 ? 1 : 0);
    const cc0 = r.int(18, 30);
    const cc3 = cc0 + r.int(0, 4);
    const rc3 = r.int(60, 90);
    const rows = [
      ["0", String(ctrl(0)), String(s0), String(cc0), String(cc0)],
      ["1", String(ctrl(1)), String(s1), String(cc0 + 1), String(cc0 + 14)],
      ["2", String(ctrl(2)), String(s2), String(cc0 + 2), String(Math.round((cc0 + 14 + rc3) / 2))],
      ["3", String(ctrl(3)), String(s3), String(cc3), String(rc3)],
    ];
    const pct = ((s3 - s0) / s0) * 100;
    return {
      skill: SKILL_DATA,
      title: `Removing a ${predator} from ${site}`,
      stimulus: {
        id: `biof2-keystone-predator-stim-${s0}-${a}-${b}-${c}`,
        title: `A predator-removal experiment (${org})`,
        paragraphs: [
          `Ecologists on ${site} removed the predatory ${predator} (${org}) from several study plots and left matching plots untouched. Each year they counted the number of species in each plot and measured the percent of space covered by the ${dominant}, a strong competitor for space. Values are means for plots in each group.`,
        ],
        table: {
          caption: "Table 1. Species richness and cover of the dominant competitor",
          headers: ["Year", "Species, untouched plots", "Species, predator removed", `${dominant} cover (%), untouched`, `${dominant} cover (%), removed`],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt: "Calculate the percent change in the number of species in the plots with the predator removed between year 0 and year 3.",
          guide: [`1 point: (${s3} − ${s0}) ÷ ${s0} × 100 = ${fmt(pct)}%.`],
          sample: `The number of species fell from ${s0} to ${s3}, a change of ${s3 - s0}. Dividing by ${s0} and multiplying by 100 gives ${fmt(pct)}%.`,
        },
        {
          label: "(b)",
          prompt: `Identify the ${predator} as a keystone species or not, and justify your answer with two pieces of evidence from the data.`,
          guide: [
            `1 point: identifies the ${predator} as a keystone species.`,
            `1 point: cites evidence: richness fell from ${s0} to ${s3} when it was removed while untouched plots stayed near ${ctrl(3)}, AND ${dominant} cover rose to ${rc3}% in the removal plots.`,
          ],
          sample: `The ${predator} is a keystone species. When it was removed, richness dropped from ${s0} to ${s3} species while untouched plots stayed near ${ctrl(3)}, and ${dominant} cover rose from ${cc0}% to ${rc3}%, showing a small change in one species had a large effect on the community.`,
        },
        {
          label: "(c)",
          prompt: `Explain how removing the ${predator} led to the loss of species.`,
          guide: [
            `1 point: explains that the predator normally keeps the ${dominant} in check, so without it the ${dominant} outcompetes other species for space or resources (competitive exclusion), and those species die out.`,
          ],
          sample: `The ${predator} eats the ${dominant}, which keeps the ${dominant} from taking over. With the predator gone, the ${dominant} spreads and outcompetes the other species for space, so those species are excluded from the plots.`,
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ short: biogeochemical cycles
const nitrogenCycle: ApFrqTemplate = {
  id: "biof2-nitrogen-cycle",
  skill: SKILL_DATA,
  make: (r) => {
    const soil = r.pick(["prairie soil", "pasture soil", "forest soil", "garden soil", "wetland-edge soil"]);
    const nh0 = r.pick([40, 50, 60, 80]);
    const no0 = r.pick([10, 20, 30]);
    const f = r.pick([0.5, 0.6, 0.75, 0.8]);
    const nhC = Math.round(nh0 * (1 - f));
    const noC = Math.round(no0 + nh0 * f * 0.9);
    const nhI = Math.round(nh0 * 0.95);
    const noI = no0 + r.int(0, 2);
    const nhW = Math.round(nh0 * (r.int(85, 95) / 100));
    const noW = Math.round(no0 * (r.int(10, 25) / 100));
    const rows = [
      ["Well aerated (control)", String(nh0), String(nhC), String(no0), String(noC)],
      ["Well aerated + nitrification inhibitor", String(nh0), String(nhI), String(no0), String(noI)],
      ["Waterlogged (little oxygen)", String(nh0), String(nhW), String(no0), String(noW)],
    ];
    const dec = ((nh0 - nhC) / nh0) * 100;
    return {
      skill: SKILL_DATA,
      title: `Nitrogen transformations in ${soil}`,
      stimulus: {
        id: `biof2-nitrogen-cycle-stim-${nh0}-${no0}-${f}-${noW}`,
        title: `A 14-day soil incubation`,
        paragraphs: [
          `A student incubated samples of ${soil} for 14 days under three conditions and measured the nitrogen in two inorganic forms, ammonium (NH₄⁺) and nitrate (NO₃⁻), at the start and the end. Concentrations are in mg of nitrogen per kg of soil.`,
        ],
        table: {
          caption: "Table 1. Soil nitrogen at day 0 and day 14 (mg N per kg soil)",
          headers: ["Condition", "NH₄⁺ day 0", "NH₄⁺ day 14", "NO₃⁻ day 0", "NO₃⁻ day 14"],
          rows,
        },
      },
      parts: [
        {
          label: "(a)",
          prompt: "Calculate the percent decrease in ammonium in the well aerated control during the 14 days.",
          guide: [`1 point: (${nh0} − ${nhC}) ÷ ${nh0} × 100 = ${fmt(dec)}%.`],
          sample: `Ammonium fell from ${nh0} to ${nhC}, a drop of ${nh0 - nhC}. Dividing by ${nh0} and multiplying by 100 gives ${fmt(dec)}%.`,
        },
        {
          label: "(b)",
          prompt: "Identify the process that explains the rise in nitrate in the control, and identify the type of organism that carries it out.",
          guide: [
            "1 point: identifies nitrification (ammonium converted to nitrite and then nitrate) carried out by nitrifying bacteria (or archaea) that need oxygen.",
          ],
          sample:
            "The nitrate rose because of nitrification, in which nitrifying bacteria use oxygen to convert ammonium first to nitrite and then to nitrate. The nitrification inhibitor kept ammonium high and nitrate low, which supports this.",
        },
        {
          label: "(c)",
          prompt: "Explain why nitrate decreased in the waterlogged samples.",
          guide: [
            "1 point: explains that in low oxygen, denitrifying bacteria use nitrate and release nitrogen gas (N₂) to the atmosphere, so nitrate is lost from the soil.",
          ],
          sample: `With little oxygen, denitrifying bacteria use nitrate in place of oxygen and convert it to nitrogen gas, which escapes to the atmosphere. This is why nitrate fell from ${no0} to ${noW} mg N per kg.`,
        },
        {
          label: "(d)",
          prompt: "Explain why plants cannot use atmospheric nitrogen gas directly, and name one process that makes nitrogen available to them.",
          guide: [
            "1 point: explains that N₂ has a strong triple bond plants cannot break, and names nitrogen fixation by bacteria (or decomposition and ammonification) as a process that supplies usable forms.",
          ],
          sample:
            "The two nitrogen atoms in N₂ are held together by a very strong triple bond that plants cannot break. Nitrogen-fixing bacteria convert N₂ into ammonia, which plants can take up or which nitrifiers can convert to nitrate.",
        },
      ],
    };
  },
};

// ------------------------------------------------------------------ written short questions
const frq: ApFrq[] = [
  {
    id: "biof2-photosystem-electron-flow",
    skill: SKILL_MODEL,
    title: "A herbicide that blocks electron flow in thylakoids",
    stimulus: {
      id: "biof2-photosystem-electron-flow-stim",
      title: "The light reactions and a blocking chemical",
      paragraphs: [
        "A model of the light reactions shows light exciting electrons in photosystem II. The electrons pass along an electron transport chain to photosystem I and then to NADP⁺. As electrons pass along the chain, protons are pumped into the thylakoid space, and the proton gradient drives ATP synthase. A new herbicide, compound DX-4, binds a carrier in the chain between the two photosystems and stops electrons from moving past it. Water is split at photosystem II to replace the electrons it loses.",
      ],
    },
    parts: [
      {
        label: "(a)",
        prompt: "Predict the effect of DX-4 on the production of NADPH, and justify your prediction using the model.",
        guide: [
          "1 point: predicts NADPH production decreases AND justifies that electrons cannot reach photosystem I and NADP⁺, the final electron acceptor.",
        ],
        sample:
          "NADPH production would fall. DX-4 blocks the chain between the photosystems, so electrons cannot reach photosystem I and NADP⁺ does not receive electrons to form NADPH.",
      },
      {
        label: "(b)",
        prompt: "Explain why ATP production in the thylakoids would also decrease.",
        guide: [
          "1 point: explains that blocked electron flow stops proton pumping into the thylakoid space, so the proton gradient is lost and ATP synthase makes less ATP.",
        ],
        sample:
          "Protons are pumped into the thylakoid space only while electrons move down the chain. With flow blocked, the proton gradient collapses and ATP synthase has no driving force to make ATP.",
      },
      {
        label: "(c)",
        prompt: "Describe the effect of DX-4 on the Calvin cycle in a treated leaf.",
        guide: [
          "1 point: describes that the Calvin cycle slows or stops because it depends on ATP and NADPH from the light reactions to reduce carbon dioxide into sugar.",
        ],
        sample:
          "The Calvin cycle would slow down and eventually stop, because it needs the ATP and NADPH produced by the light reactions to convert CO₂ into three-carbon sugars.",
      },
      {
        label: "(d)",
        prompt: "A scientist claims the herbicide would also stop oxygen release even if photosystem II were unaffected. Evaluate the claim.",
        guide: [
          "1 point: evaluates correctly that oxygen release would eventually fall, because once the chain backs up, photosystem II cannot pass electrons on and water is no longer split to replace them.",
        ],
        sample:
          "The claim is reasonable. If electrons cannot move past the blocked carrier, photosystem II has no place to send electrons, so it cannot accept replacement electrons from water and the splitting of water that releases oxygen stops.",
      },
    ],
  },
  {
    id: "biof2-paramecium-competition",
    skill: SKILL_DATA,
    title: "Two ciliate species in the same culture",
    stimulus: {
      id: "biof2-paramecium-competition-stim",
      title: "Population densities of two ciliates",
      paragraphs: [
        "A student grew two invented ciliate species, species R and species T, that feed on the same bacteria. Each species was grown alone and then both were grown together in tubes of the same volume with the same daily food. The table gives the mean population density on day 16.",
      ],
      table: {
        caption: "Table 1. Cells per mL on day 16",
        headers: ["Culture", "Species R", "Species T"],
        rows: [
          ["R alone", "480", "0"],
          ["T alone", "0", "320"],
          ["R and T together", "410", "35"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt: "Calculate the percent decrease in the density of species T when it is grown with species R compared with alone.",
        guide: ["1 point: (320 − 35) ÷ 320 × 100 = 89%."],
        sample: "The density of T falls from 320 to 35 cells per mL, a drop of 285. Dividing by 320 and multiplying by 100 gives 89%.",
      },
      {
        label: "(b)",
        prompt: "Identify the type of interaction between the two species shown by the data and justify your answer.",
        guide: [
          "1 point: identifies interspecific competition AND justifies that both species lower each other's density (R falls from 480 to 410 and T from 320 to 35) because they share the same food.",
        ],
        sample:
          "The data show interspecific competition. Each species does worse in the mixed culture than alone, R from 480 to 410 and T from 320 to 35, because both depend on the same bacteria.",
      },
      {
        label: "(c)",
        prompt: "Predict what would happen to species T if the experiment continued for many more days, and relate it to the competitive exclusion principle.",
        guide: [
          "1 point: predicts that T declines toward zero AND explains that two species with the same niche cannot coexist, so the better competitor excludes the other.",
        ],
        sample:
          "Species T would probably decline toward zero. The competitive exclusion principle says two species that use the same limiting resource cannot coexist indefinitely, and R is the better competitor for the bacteria.",
      },
      {
        label: "(d)",
        prompt: "Describe one change in how T uses its environment that could allow the two species to coexist.",
        guide: [
          "1 point: describes niche partitioning such as feeding on a different food, or occupying a different part of the tube, which reduces overlap and competition.",
        ],
        sample:
          "If species T evolved to eat a different kind of bacteria than R eats, the two species would no longer compete for the same resource, and the difference in their niches would let them coexist.",
      },
    ],
  },
];

export const BIOLOGY_FRQ_2: Partial<Pick<ApBank, "frq" | "frqTemplates">> = {
  frq,
  frqTemplates: [
    enzymeInhibition,
    actionSpectrum,
    linkageChiSquare,
    membraneTransport,
    signalKnockouts,
    eukaryoteRegulation,
    speciationBarriers,
    markRecapture,
    keystonePredator,
    nitrogenCycle,
  ],
};
