import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage, TrackQuestion } from "../track-questions";

/**
 * AP Biology Section I: written items (many grouped on a shared stimulus, as on the real exam)
 * and seeded quantitative templates (chi-square, Hardy-Weinberg, water potential, rates,
 * surface area to volume, dilutions). All experiments, organisms and data are invented.
 */

type Item = Omit<TrackQuestion, "id"> & { id: string };

const KEY_SLOTS = [1, 3, 0, 2, 2, 0, 3, 1];
let slot = 0;
function q(
  id: string,
  skill: string,
  prompt: string,
  key: string,
  wrong: [string, string, string],
  explanation: string,
  passage?: TrackPassage,
): Item {
  const pos = KEY_SLOTS[slot++ % KEY_SLOTS.length]!;
  const choices = [...wrong];
  choices.splice(pos, 0, key);
  return {
    id: `bio-${id}`,
    skill,
    prompt,
    choices,
    answer: pos,
    explanation,
    ...(passage ? { passage } : {}),
  };
}

const U1 = "Chemistry of life";
const U2 = "Cells";
const U3 = "Cellular energetics";
const U4 = "Cell communication and cell cycle";
const U5 = "Heredity";
const U6 = "Gene expression and regulation";
const U7 = "Natural selection";
const U8 = "Ecology";

// ---------------------------------------------------------------- stimuli

const ENZYME: TrackPassage = {
  id: "bio-s-enzyme",
  title: "An enzyme from a hot-spring bacterium",
  paragraphs: [
    "Researchers purified an enzyme from a bacterium that lives in a hot spring. The enzyme breaks starch into maltose. They measured the rate of maltose production (µmol per minute) at several pH values at 40°C and at several temperatures at pH 7. Every tube contained an excess of starch, and each rate is the mean of three trials.",
  ],
  tables: [
    {
      caption: "Effect of pH on enzyme rate (40°C)",
      headers: ["pH", "Rate (µmol/min)"],
      rows: [
        ["3", "3"],
        ["5", "31"],
        ["7", "68"],
        ["9", "29"],
        ["11", "2"],
      ],
    },
    {
      caption: "Effect of temperature on enzyme rate (pH 7)",
      headers: ["Temperature (°C)", "Rate (µmol/min)"],
      rows: [
        ["20", "30"],
        ["40", "68"],
        ["60", "91"],
        ["80", "24"],
        ["95", "2"],
      ],
    },
  ],
};

const POTATO: TrackPassage = {
  id: "bio-s-potato",
  title: "Potato cores in sucrose solutions",
  paragraphs: [
    "Students cut potato cores of equal starting mass (about 3 g) and placed one core in each beaker of sucrose solution. After 90 minutes they blotted each core dry and reweighed it.",
  ],
  table: {
    caption: "Mean percent change in mass of potato cores (n = 5 per solution)",
    headers: ["Sucrose concentration (M)", "Mean change in mass (%)"],
    rows: [
      ["0.0", "+18.2"],
      ["0.2", "+8.9"],
      ["0.4", "+0.4"],
      ["0.6", "−8.1"],
      ["0.8", "−14.7"],
    ],
  },
};

const GLUCOSE: TrackPassage = {
  id: "bio-s-glucose",
  title: "Glucose uptake by red blood cells",
  paragraphs: [
    "A researcher incubated red blood cells in solutions with different glucose concentrations and measured the rate of glucose uptake. In a second trial, cells were first treated with a poison that stops all ATP production; uptake rates did not change.",
  ],
  table: {
    caption: "Rate of glucose uptake",
    headers: ["External glucose (mM)", "Uptake (µmol/min per 10⁹ cells)"],
    rows: [
      ["1", "9"],
      ["2", "17"],
      ["5", "31"],
      ["10", "43"],
      ["20", "49"],
      ["40", "50"],
    ],
  },
};

const DISKS: TrackPassage = {
  id: "bio-s-disks",
  title: "Leaf-disk floating assay",
  paragraphs: [
    "Ten disks were cut from spinach leaves, infiltrated with a dilute sodium bicarbonate solution (a source of CO₂) so that they sank, and placed in cups of the same solution under lamps of different colors with equal light energy. The time for five of the ten disks to float was recorded.",
  ],
  table: {
    caption: "Time for 5 of 10 disks to float",
    headers: ["Light", "Time (min)"],
    rows: [
      ["Red", "9"],
      ["Blue", "7"],
      ["Green", "28"],
      ["None (covered cup)", "No disks floated in 40 min"],
    ],
  },
};

const YEAST: TrackPassage = {
  id: "bio-s-yeast",
  title: "Yeast gas production",
  paragraphs: [
    "Equal volumes of yeast suspension were mixed with different sugars in tubes fitted with gas collectors. Tubes were kept at 30°C and the volume of CO₂ was recorded after 30 minutes.",
  ],
  table: {
    caption: "CO₂ collected in 30 minutes",
    headers: ["Tube", "Sugar added", "Oxygen", "CO₂ (mL)"],
    rows: [
      ["1", "Glucose", "Bubbled with air", "11.5"],
      ["2", "Glucose", "None (sealed, air removed)", "8.0"],
      ["3", "Lactose", "Bubbled with air", "0.6"],
      ["4", "None", "Bubbled with air", "0.5"],
    ],
  },
};

const SIGNAL: TrackPassage = {
  id: "bio-s-signal",
  title: "A hormone signaling pathway",
  paragraphs: [
    "Hormone H binds receptor R on the surface of liver cells. Receptor activation leads to activation of kinase K, which phosphorylates transcription factor T. Phosphorylated T enters the nucleus and promotes transcription of gene G. Researchers made cell lines with single mutations and measured G mRNA (percent of the maximum in normal cells).",
  ],
  table: {
    caption: "G mRNA level",
    headers: ["Cell line", "No hormone", "Hormone H added"],
    rows: [
      ["Normal", "5", "100"],
      ["Mutant 1: receptor R lacks its extracellular domain", "5", "5"],
      ["Mutant 2: kinase K is always active", "95", "97"],
      ["Mutant 3: factor T lacks its DNA-binding domain", "4", "4"],
    ],
  },
};

const FLOW: TrackPassage = {
  id: "bio-s-flow",
  title: "DNA content of cultured cells",
  paragraphs: [
    "Diploid cultured cells were grown with no drug or with one of two drugs for 24 hours. A flow cytometer measured the DNA content of each cell. Cells with 2C DNA have not replicated their DNA; cells with 4C DNA have replicated all of it; cells between 2C and 4C are replicating DNA.",
  ],
  table: {
    caption: "Percent of cells in each DNA-content class",
    headers: ["Treatment", "2C", "Between 2C and 4C", "4C"],
    rows: [
      ["No drug", "60", "25", "15"],
      ["Drug X", "15", "20", "65"],
      ["Drug Y", "85", "10", "5"],
    ],
  },
};

const LINKED: TrackPassage = {
  id: "bio-s-linked",
  title: "A testcross in a flowering plant",
  paragraphs: [
    "In a plant species, purple flowers (P) are dominant to white (p) and round seeds (R) are dominant to wrinkled (r). A plant heterozygous for both genes (PpRr, whose parents were PPRR and pprr) was crossed with a plant that had white flowers and wrinkled seeds (pprr). The cross produced 1,000 offspring.",
  ],
  table: {
    caption: "Offspring phenotypes",
    headers: ["Phenotype", "Number of offspring"],
    rows: [
      ["Purple, round", "440"],
      ["White, wrinkled", "430"],
      ["Purple, wrinkled", "65"],
      ["White, round", "65"],
    ],
  },
};

const PEDIGREE: TrackPassage = {
  id: "bio-s-pedigree",
  title: "A family with a rare condition",
  paragraphs: [
    "The table describes three generations of a family. The condition is caused by a single gene and is rare in the general population. No one who married into the family has the condition or a family history of it.",
  ],
  table: {
    caption: "Family members",
    headers: ["Person", "Sex", "Condition", "Parents"],
    rows: [
      ["I-1", "Male", "Unaffected", "—"],
      ["I-2", "Female", "Unaffected", "—"],
      ["II-1", "Female", "Affected", "I-1 and I-2"],
      ["II-2", "Male", "Unaffected", "I-1 and I-2"],
      ["II-3", "Female", "Unaffected", "Not related to the family"],
      ["III-1", "Male", "Unaffected", "II-2 and II-3"],
    ],
  },
};

const LAC: TrackPassage = {
  id: "bio-s-lac",
  title: "Mutations in the lac operon of E. coli",
  paragraphs: [
    "The lac operon encodes enzymes that use lactose. Its regulatory elements are the lacI gene (encodes a repressor that binds the operator and is released by allolactose), the promoter, and the operator. Activity also requires CAP, which binds when cAMP is high; cAMP is low when glucose is present. Researchers grew strains in different media and measured β-galactosidase activity (percent of the wild type with lactose and no glucose).",
  ],
  table: {
    caption: "β-galactosidase activity",
    headers: ["Strain", "No lactose", "Lactose, no glucose", "Lactose and glucose"],
    rows: [
      ["Wild type", "1", "100", "6"],
      ["A: lacI gene deleted", "92", "100", "9"],
      ["B: lacI product cannot bind allolactose", "1", "1", "1"],
      ["C: promoter deleted", "0", "0", "0"],
      ["D: operator sequence altered", "85", "100", "8"],
    ],
  },
};

const CODE: TrackPassage = {
  id: "bio-s-code",
  title: "Mutations in a short gene",
  paragraphs: [
    "A short gene is transcribed into the mRNA shown for the normal allele. Three mutant alleles each have a single change in the DNA. Selected mRNA codons: AUG = Met; GUG and GUA = Val; AAA = Lys; AAC = Asn; CAU = His; AUU = Ile; UAA, UAG and UGA = stop.",
  ],
  table: {
    caption: "mRNA from each allele (5′ to 3′) and the polypeptide made",
    headers: ["Allele", "mRNA", "Polypeptide"],
    rows: [
      ["Normal", "AUG GUG AAA CAU UAG", "Met–Val–Lys–His"],
      ["Mutant 1", "AUG GUA AAA CAU UAG", "Met–Val–Lys–His"],
      ["Mutant 2", "AUG GUG UAA CAU UAG", "Met–Val"],
      ["Mutant 3 (one base deleted in codon 3)", "AUG GUG AAC AUU AG…", "Met–Val–Asn–Ile–…"],
    ],
  },
};

const FINCH: TrackPassage = {
  id: "bio-s-finch",
  title: "Beak depth in an island finch population",
  paragraphs: [
    "A severe drought on a small island reduced the supply of small, soft seeds, leaving mostly large, hard seeds. Researchers measured the beak depth of every finch of one species before the drought and of the survivors. Beak depth is known to vary among individuals and to be partly determined by genes. After the survivors bred, the researchers measured their offspring.",
  ],
  table: {
    caption: "Mean beak depth",
    headers: ["Group", "Number of birds", "Mean beak depth (mm)"],
    rows: [
      ["Before the drought", "640", "9.2"],
      ["Survivors of the drought", "90", "10.1"],
      ["Offspring of the survivors", "210", "9.9"],
    ],
  },
};

const CYTC: TrackPassage = {
  id: "bio-s-cytc",
  title: "Cytochrome c sequences",
  paragraphs: [
    "Cytochrome c is a small protein in the electron transport chain of mitochondria. The table shows the number of amino acid positions, out of 104, at which each organism’s cytochrome c differs from the human protein.",
  ],
  table: {
    caption: "Differences from human cytochrome c",
    headers: ["Organism", "Differences"],
    rows: [
      ["Chimpanzee", "0"],
      ["Rhesus monkey", "1"],
      ["Dog", "10"],
      ["Chicken", "13"],
      ["Tuna", "21"],
      ["Yeast", "44"],
    ],
  },
};

const GROW: TrackPassage = {
  id: "bio-s-grow",
  title: "An introduced snail population",
  paragraphs: [
    "Biologists counted a population of snails on an island each year after a small number were accidentally introduced. Food plants on the island are limited, and a parasite spreads easily when snails are crowded.",
  ],
  table: {
    caption: "Population size",
    headers: ["Year", "Snails"],
    rows: [
      ["2010", "50"],
      ["2011", "90"],
      ["2012", "160"],
      ["2013", "280"],
      ["2014", "450"],
      ["2015", "600"],
      ["2016", "700"],
      ["2017", "740"],
      ["2018", "750"],
    ],
  },
};

const ENERGY: TrackPassage = {
  id: "bio-s-energy",
  title: "Energy flow in a grassland",
  paragraphs: [
    "Ecologists measured the energy stored in new biomass at each trophic level of a grassland in one year.",
  ],
  table: {
    caption: "Energy stored per year (kcal per m²)",
    headers: ["Trophic level", "Energy stored"],
    rows: [
      ["Producers", "50,000"],
      ["Primary consumers", "4,800"],
      ["Secondary consumers", "520"],
      ["Tertiary consumers", "48"],
    ],
  },
};

const GEL: TrackPassage = {
  id: "bio-s-gel",
  title: "Restriction digests of a plasmid",
  paragraphs: [
    "A circular plasmid of 5.0 kb was digested with EcoRI, with BamHI, and with both enzymes together. The digests were separated by gel electrophoresis, and the fragment sizes were determined.",
  ],
  table: {
    caption: "Fragments produced",
    headers: ["Digest", "Fragment sizes (kb)"],
    rows: [
      ["EcoRI", "3.2, 1.8"],
      ["BamHI", "3.4, 1.6"],
      ["EcoRI and BamHI", "2.2, 1.2, 1.0, 0.6"],
    ],
  },
};

const INHIBIT: TrackPassage = {
  id: "bio-s-inhibit",
  title: "Enzyme rate with and without an inhibitor",
  paragraphs: [
    "The rate of an enzyme-catalyzed reaction was measured at several substrate concentrations, with and without a small molecule that binds the enzyme at a site away from the active site.",
  ],
  table: {
    caption: "Reaction rate (µmol/min)",
    headers: ["Substrate (mM)", "No inhibitor", "With inhibitor"],
    rows: [
      ["5", "20", "10"],
      ["10", "33", "17"],
      ["20", "50", "25"],
      ["40", "67", "33"],
      ["80", "80", "40"],
    ],
  },
};

const PLOTS: TrackPassage = {
  id: "bio-s-plots",
  title: "Fertilizer and plant height",
  paragraphs: [
    "A student grew 10 tomato plants with fertilizer F and 10 with no fertilizer and measured final height. The table gives each mean with the standard error of the mean (SE). Error bars of two SE above and below the mean were drawn on a graph.",
  ],
  table: {
    caption: "Plant height (cm)",
    headers: ["Treatment", "Mean", "SE"],
    rows: [
      ["No fertilizer", "12.4", "1.8"],
      ["Fertilizer F", "13.1", "2.0"],
    ],
  },
};

const OXYGEN: TrackPassage = {
  id: "bio-s-mycorrhiza",
  title: "Fungus and seedling growth",
  paragraphs: [
    "Pine seedlings were grown with or without a root fungus in soil that was low or high in phosphorus. The fungus forms a network around the roots and extends into the soil. After 12 weeks, seedling dry mass was measured.",
  ],
  table: {
    caption: "Mean dry mass per seedling (g)",
    headers: ["Soil", "Without fungus", "With fungus"],
    rows: [
      ["Low phosphorus", "0.4", "1.3"],
      ["High phosphorus", "1.5", "1.4"],
    ],
  },
};

// ---------------------------------------------------------------- written items

const MCQ: Item[] = [
  // ---- Enzyme set
  q(
    "enzyme-ph",
    U3,
    "Which claim is best supported by the effect of pH on the rate of the enzyme?",
    "The enzyme’s rate depends on pH and is greatest near neutral pH, where the active site most likely keeps its functional shape.",
    [
      "The enzyme is permanently denatured at pH 5 and pH 9 because its rate there is less than half of the maximum rate measured.",
      "The enzyme is inactive below pH 7 because hydrogen ions are used up as the reaction proceeds in each tube of starch.",
      "The enzyme works best at pH 7 because pH 7 is the pH at which every enzyme reaches its maximum rate of reaction.",
    ],
    "Rates fall on both sides of pH 7, so activity depends on pH and peaks near neutral. The rates at pH 5 and 9 are low but not zero, so permanent denaturation is not shown, and other enzymes have different optima.",
    ENZYME,
  ),
  q(
    "enzyme-heat",
    U3,
    "Which best explains the decrease in rate between 60°C and 80°C?",
    "Heat disrupts the hydrogen bonds and other weak interactions that hold the enzyme in shape, so fewer substrate molecules fit the active site.",
    [
      "Heat breaks the covalent peptide bonds between amino acids, separating the enzyme into amino acids that compete for the starch.",
      "Heat lowers the activation energy so much that the reaction proceeds without the enzyme, and so the measured rate falls.",
      "Starch molecules move more slowly at high temperature, so collisions between substrate and enzyme occur less frequently.",
    ],
    "High temperature disrupts the weak bonds that maintain tertiary structure, changing the active site. Peptide bonds survive these temperatures, molecules move faster rather than slower when hot, and an enzyme lowers activation energy only while it keeps its shape.",
    ENZYME,
  ),
  q(
    "enzyme-reversible",
    U3,
    "A researcher wants to know whether the loss of activity at 95°C is reversible. Which procedure would best test this?",
    "Cool a sample held at 95°C back to 60°C, add starch, and compare its rate with that of a sample that was never heated.",
    [
      "Measure the rate at 95°C a second time after adding twice as much starch to every tube in the experiment.",
      "Measure the rate at 100°C to see whether the rate drops to zero, then compare it with the rate at 20°C.",
      "Hold a second sample at 95°C for twice as long and compare its rate with the rate of the first sample.",
    ],
    "Returning the heated enzyme to a favorable temperature and comparing it to an unheated control tests whether the shape and activity recover. The other plans keep the enzyme hot or change substrate, which cannot show recovery.",
    ENZYME,
  ),

  // ---- Potato set
  q(
    "potato-isotonic",
    U2,
    "Which is the best estimate of the solute concentration inside the potato cells?",
    "About 0.4 M, because cores in that solution showed almost no net change in mass.",
    [
      "About 0.0 M, because cores in that solution gained the most mass over the course of the experiment.",
      "About 0.8 M, because cores in that solution lost the greatest percentage of their mass during the experiment.",
      "About 0.6 M, because cores in that solution lost water, which shows the cells contained more solute than the solution did.",
    ],
    "When a core neither gains nor loses mass, water enters and leaves at equal rates, so the solution matches the cell’s water potential, near 0.4 M. At 0.6 M the cores lost water, so the cells hold less solute than that solution.",
    POTATO,
  ),
  q(
    "potato-direction",
    U2,
    "Which statement best describes the movement of water in the 0.8 M sucrose solution?",
    "Water moved out of the cells because the solution had a lower water potential than the cells did.",
    [
      "Water moved out of the cells because the cells had a lower water potential than the surrounding solution.",
      "Sucrose moved into the cells down its concentration gradient, and the water followed it into the cells.",
      "Water moved into the cells because the solution had a higher concentration of dissolved solutes.",
    ],
    "Water moves toward lower water potential, and the concentrated sucrose solution has the lower value, so cells lost water and the cores lost mass. Sucrose does not cross the membrane freely.",
    POTATO,
  ),
  q(
    "potato-nacl",
    U2,
    "The experiment is repeated with NaCl solutions of the same molarities. Which prediction is best?",
    "The concentration at which the mass does not change will be lower, because each NaCl unit produces about two dissolved particles.",
    [
      "The concentration at which the mass does not change will be higher, because Na⁺ and Cl⁻ pass freely through the cells.",
      "The concentration at which the mass does not change will be the same, because only the molarity of the solution matters.",
      "Mass will increase at every concentration, because ions are smaller than sucrose and enter the cells by diffusion.",
    ],
    "Water potential depends on the number of dissolved particles. NaCl dissociates into two ions, so a given molarity lowers water potential about twice as much as sucrose, and balance occurs at a lower molarity.",
    POTATO,
  ),

  // ---- Glucose transport
  q(
    "glucose-plateau",
    U2,
    "Which best explains why uptake changes little between 20 mM and 40 mM external glucose?",
    "The glucose transport proteins in the membrane are nearly all occupied, so added glucose cannot increase the rate.",
    [
      "The cells have used up their ATP supply, so the rate of glucose uptake cannot increase any further.",
      "The glucose molecules become too large to cross the phospholipid bilayer when their concentration rises.",
      "The inside of the cell reaches the same glucose concentration as the outside, so diffusion stops completely.",
    ],
    "A leveling-off rate shows a limited number of carrier proteins working at their maximum. Because the poison that stops ATP production had no effect, ATP supply is not what limits the rate.",
    GLUCOSE,
  ),
  q(
    "glucose-type",
    U2,
    "Which type of transport best accounts for all of the data?",
    "Facilitated diffusion, because uptake depends on membrane proteins and does not need cellular energy.",
    [
      "Simple diffusion, because glucose crosses the phospholipid bilayer faster as its concentration outside increases.",
      "Active transport, because the cell moves glucose into the cytoplasm until the rate of movement reaches a limit.",
      "Endocytosis, because the cell engulfs glucose in vesicles that form at a fixed rate at the cell surface.",
    ],
    "Saturation shows protein carriers are involved, and the unchanged rate without ATP shows no energy is needed, so the transport is facilitated diffusion down the gradient. Simple diffusion would not level off.",
    GLUCOSE,
  ),
  q(
    "glucose-inhibitor",
    U2,
    "A molecule that binds the transporter’s glucose-binding site, without being transported, is added. Which prediction is best?",
    "Uptake would be lower at low glucose concentrations but would approach the same maximum rate at very high glucose concentrations.",
    [
      "Uptake would be lower at every glucose concentration, including the highest ones, because the inhibitor lowers the maximum rate.",
      "Uptake would be unchanged at all concentrations, because the inhibitor is not transported into the cell by the carrier.",
      "Uptake would increase at low glucose concentrations, because the inhibitor makes more carrier proteins available to glucose.",
    ],
    "A molecule that competes for the same binding site slows uptake when glucose is scarce, but a large excess of glucose outcompetes it, so the maximum rate can still be reached.",
    GLUCOSE,
  ),

  // ---- Leaf disks
  q(
    "disk-float",
    U3,
    "Which process directly causes the leaf disks to float?",
    "Photosynthesis releases O₂ that collects in the air spaces of the leaf tissue and lowers the density of each disk.",
    [
      "Cellular respiration releases CO₂ that collects in the air spaces of the leaf tissue and lowers the density of each disk.",
      "Transpiration removes water from the leaf cells and makes each disk lighter than the bicarbonate solution.",
      "The bicarbonate ions diffuse into the cells and make the disks float by raising the solute concentration inside them.",
    ],
    "Floating requires gas to accumulate in the disk. Light-driven photosynthesis releases O₂ faster than respiration uses it, and the disks sink when no light is present because no net O₂ builds up.",
    DISKS,
  ),
  q(
    "disk-green",
    U3,
    "Which statement best explains the longer time to float under green light?",
    "Chlorophyll absorbs green light less strongly than red or blue light, so less light energy drives the light-dependent reactions.",
    [
      "Green light cannot pass through the cup of bicarbonate solution, so the disks receive no light at all in that cup.",
      "Chlorophyll absorbs green light more strongly than the other colors, which damages the thylakoid membranes in the disks.",
      "Green light supplies less CO₂ to the disks, and CO₂ is the energy source for the light-dependent reactions.",
    ],
    "Equal light energy was supplied, so the slower rate reflects absorption by pigments. Chlorophyll reflects much of the green light and absorbs red and blue light, so those colors drive more photosynthesis.",
    DISKS,
  ),
  q(
    "disk-co2",
    U3,
    "Which additional treatment would best test whether CO₂ availability limits the rate of photosynthesis in the red-light cups?",
    "Repeat the red-light treatment with a higher concentration of sodium bicarbonate and compare the times to float.",
    [
      "Repeat the red-light treatment with disks of a different color of leaf and compare the times to float.",
      "Repeat the red-light treatment at a lower temperature and compare the numbers of disks that sink.",
      "Repeat the treatment in the dark with a higher concentration of bicarbonate and compare the times to float.",
    ],
    "To test CO₂ as a limiting factor, change only the CO₂ source while holding light constant. A dark treatment cannot show a light-driven rate, and changing leaves or temperature changes other variables.",
    DISKS,
  ),

  // ---- Yeast set
  q(
    "yeast-lactose",
    U3,
    "Which statement best explains the low CO₂ production in the tube with lactose?",
    "Yeast lack the enzyme that breaks lactose into monosaccharides, so they cannot use it as a fuel for respiration or fermentation.",
    [
      "Lactose is a larger molecule than glucose, so it cannot fit through the yeast cell wall and into the cells.",
      "Lactose contains too little energy for yeast, so the cells make ATP only when glucose is present in the tube.",
      "Air bubbled through the tube removes lactose from the solution, so yeast have no sugar left after a few minutes.",
    ],
    "Yeast cells use sugars they have enzymes for. The similarity to the no-sugar tube shows that lactose was not metabolized, consistent with enzyme specificity.",
    YEAST,
  ),
  q(
    "yeast-sealed",
    U3,
    "Which process explains the CO₂ released in tube 2, and what is its role?",
    "Alcohol fermentation, which regenerates NAD⁺ so glycolysis can continue and make a small amount of ATP.",
    [
      "The Krebs cycle, which completes the oxidation of glucose and uses oxygen as the final electron acceptor.",
      "The Calvin cycle, which fixes CO₂ into sugar and releases the extra CO₂ the yeast cells produce.",
      "Lactic acid fermentation, which converts pyruvate to lactate and releases CO₂ from the pyruvate in the process.",
    ],
    "Without oxygen, yeast convert pyruvate to ethanol and CO₂, which regenerates NAD⁺ for glycolysis. Lactic acid fermentation releases no CO₂, and the Krebs cycle needs the electron transport chain to continue.",
    YEAST,
  ),
  q(
    "yeast-inhibitor",
    U3,
    "A chemical that blocks the electron transport chain is added to tube 1. Which prediction is best?",
    "ATP production per glucose would fall sharply, and the cells would rely on fermentation to keep glycolysis running.",
    [
      "ATP production per glucose would increase, because the electrons would be used for more reactions in the cytoplasm.",
      "ATP production would be unchanged, because most of the ATP in yeast comes from glycolysis in the cytoplasm.",
      "Glycolysis would stop at once, because the electron transport chain supplies the glucose that glycolysis requires.",
    ],
    "Blocking the chain stops oxidative phosphorylation, the largest source of ATP, and NADH is no longer reoxidized there. Yeast can regenerate NAD⁺ by fermentation, so glycolysis continues at a lower total ATP yield.",
    YEAST,
  ),

  // ---- Signaling
  q(
    "signal-mutant1",
    U4,
    "Which best explains the results for Mutant 1?",
    "Without its extracellular domain the receptor cannot bind hormone H, so the pathway is never activated.",
    [
      "The receptor loses its extracellular domain, so kinase K is permanently activated inside the cell.",
      "Hormone H enters the cell and binds directly to transcription factor T in the cytoplasm of the liver cell.",
      "The receptor binds hormone H but cannot reach the nucleus, where gene G is transcribed into mRNA.",
    ],
    "The ligand-binding domain sits outside the cell. Without it, H cannot bind, kinase K is not activated, and G mRNA stays at the baseline level even when the hormone is present.",
    SIGNAL,
  ),
  q(
    "signal-mutant2",
    U4,
    "Which conclusion about kinase K is best supported by the results for Mutant 2?",
    "K acts downstream of receptor R, and its activity alone is enough to turn on expression of gene G.",
    [
      "K acts upstream of receptor R, and it is required for hormone H to be able to bind to the receptor.",
      "K is a transcription factor that binds the DNA of gene G, and it does not require any other proteins.",
      "K is not part of the pathway, because gene G is expressed at a high level without hormone H.",
    ],
    "High G mRNA with no hormone shows that K activity bypasses the receptor and is sufficient to trigger expression, so K works downstream of the receptor in the pathway.",
    SIGNAL,
  ),
  q(
    "signal-mutant3",
    U4,
    "Which conclusion is best supported by the results for Mutant 3?",
    "The DNA-binding domain of T is required for the response, even though the upstream signaling steps are intact.",
    [
      "Transcription factor T is not needed for the response, because gene G is still transcribed at a low level.",
      "The DNA-binding domain of T is needed for T to bind hormone H at the cell surface of the liver cell.",
      "Transcription factor T acts upstream of kinase K, because the mutation prevents K from being activated.",
    ],
    "Mutant 3 has a normal receptor and kinase but no response, so the missing DNA-binding domain must be needed for T to turn on gene G in the nucleus.",
    SIGNAL,
  ),

  // ---- Cell cycle
  q(
    "cycle-drugx",
    U4,
    "Which is the most likely effect of Drug X?",
    "It blocks cells in G2 or early mitosis, so they have replicated DNA but cannot divide.",
    [
      "It blocks the start of DNA replication, so cells pile up at the border between G1 and S phase.",
      "It speeds up the cell cycle, so more cells complete mitosis and return to the 2C state quickly.",
      "It prevents DNA replication in S phase, so cells accumulate with an unreplicated 2C amount of DNA.",
    ],
    "With Drug X most cells have 4C DNA. DNA replication is complete, but cells fail to progress through G2 or mitosis, so they accumulate at 4C.",
    FLOW,
  ),
  q(
    "cycle-drugy",
    U4,
    "Drug Y most likely interferes with which process?",
    "Activation of the cyclin-dependent kinases needed to pass the G1 checkpoint and begin DNA replication.",
    [
      "Attachment of spindle microtubules to chromosomes, which is needed to move sister chromatids to opposite poles.",
      "Separation of the cytoplasm into two cells, which occurs after the sister chromatids have been separated.",
      "Condensation of the replicated chromosomes, which occurs after the S phase has been finished in the cell.",
    ],
    "Drug Y raised the 2C fraction and lowered the 4C fraction, so cells are held before DNA replication. CDKs and cyclins control the G1-to-S transition.",
    FLOW,
  ),
  q(
    "cycle-return",
    U4,
    "In untreated cells, which event returns cells from 4C to 2C DNA content?",
    "Separation of sister chromatids in anaphase followed by cytokinesis, which gives each daughter cell one copy of each chromosome.",
    [
      "Crossing over between homologous chromosomes in prophase, which halves the amount of DNA in the cell.",
      "Degradation of half of the replicated DNA in G2, which restores the DNA content of the cell.",
      "Replication of the DNA in S phase, which divides the DNA into two equal sets before mitosis begins.",
    ],
    "A 4C cell holds two chromatids per chromosome. Anaphase separates them and cytokinesis divides the cell, so each daughter returns to 2C. DNA is not degraded and crossing over does not change the total DNA.",
    FLOW,
  ),

  // ---- Linked genes
  q(
    "linked-conclusion",
    U5,
    "Which statement is best supported by the cross?",
    "The two genes are linked on the same chromosome, because the parental phenotypes are far more common than the recombinant phenotypes.",
    [
      "The two genes assort independently, because all four phenotypes appear among the offspring of the testcross.",
      "The two genes are on different chromosomes, because the purple, round and white, wrinkled classes are the largest.",
      "The purple allele is codominant to the white allele, because both phenotypes appear in the offspring of the cross.",
    ],
    "Independent assortment would give about 250 offspring in each class. The two parental classes are much larger, which indicates linked genes, and the small classes arise by crossing over.",
    LINKED,
  ),
  q(
    "linked-chi",
    U5,
    "A student calculates χ² = 547.8 for the null hypothesis that the genes assort independently (df = 3; critical value at p = 0.05 is 7.81). Which conclusion follows?",
    "Reject the null hypothesis, because the observed counts differ from an equal distribution by far more than chance would produce.",
    [
      "Fail to reject the null hypothesis, because the calculated value is greater than the critical value at p = 0.05.",
      "Reject the null hypothesis, because the calculated value is greater than the sum of the observed counts in the table.",
      "Fail to reject the null hypothesis, because both parental classes of offspring are equally large in the data.",
    ],
    "A calculated χ² that exceeds the critical value means the deviation from the expected counts is unlikely to be due to chance alone, so independent assortment is rejected.",
    LINKED,
  ),
  q(
    "linked-origin",
    U5,
    "Which process produced the purple, wrinkled and white, round offspring?",
    "Crossing over between the two genes in the heterozygous parent during prophase I of meiosis.",
    [
      "Independent assortment of the two genes in the white, wrinkled parent during metaphase I of meiosis.",
      "Nondisjunction of the chromosome that carries both genes during anaphase II in the heterozygous parent.",
      "A new mutation in each of the two genes, which appeared at the same time in the white, wrinkled parent.",
    ],
    "The pprr parent can only give p r gametes. New combinations in the offspring come from the PpRr parent, whose homologous chromosomes exchanged segments between the two genes in prophase I.",
    LINKED,
  ),

  // ---- Pedigree
  q(
    "pedigree-mode",
    U5,
    "Which is the most likely pattern of inheritance of the condition?",
    "Autosomal recessive, because two unaffected parents had an affected daughter.",
    [
      "Autosomal dominant, because an affected person must have at least one affected parent who passes on the allele.",
      "X-linked recessive, because the condition appears in the second generation after skipping the first generation.",
      "Y-linked, because the allele is passed from the father to the children that are affected by the condition.",
    ],
    "Two unaffected parents can have an affected child only if both carry a recessive allele. An affected daughter of an unaffected father rules out X-linked recessive inheritance, which would require an affected father.",
    PEDIGREE,
  ),
  q(
    "pedigree-carrier",
    U5,
    "What is the probability that II-2 is a carrier?",
    "2/3",
    ["1/2", "1/4", "1"],
    "Both parents are carriers, so unaffected offspring are AA, Aa or Aa in a 1:2 ratio. Among unaffected children, two of three genotypes are carriers, giving 2/3, not 1/2 or 1/4.",
    PEDIGREE,
  ),
  q(
    "pedigree-risk",
    U5,
    "Suppose II-3 is later found to be a carrier. What is the probability that III-1’s sibling, a future child of II-2 and II-3, is affected?",
    "1/6",
    ["1/4", "1/2", "1/3"],
    "II-2 is a carrier with probability 2/3, and two carriers have an affected child with probability 1/4. Multiplying 2/3 by 1/4 gives 1/6.",
    PEDIGREE,
  ),

  // ---- Lac operon
  q(
    "lac-repressor",
    U6,
    "Which statement best explains the activity of strain A when lactose is absent?",
    "Without the repressor protein nothing blocks the operator, so RNA polymerase transcribes the operon all the time.",
    [
      "Without the repressor gene, the cells make more allolactose, which activates the promoter in the absence of lactose.",
      "Without the repressor gene, the cell makes more CAP, which binds the operator even when glucose is absent.",
      "Without the repressor gene, the cell cannot make the enzymes that break down lactose, so lactose builds up.",
    ],
    "The lacI product is a repressor that normally binds the operator and blocks transcription. When it is missing the operon is expressed constitutively, whether or not lactose is present.",
    LAC,
  ),
  q(
    "lac-superrepressor",
    U6,
    "Which best explains why strain B shows no activity even when lactose is present?",
    "The repressor cannot bind allolactose, so it stays on the operator and RNA polymerase is blocked.",
    [
      "The repressor cannot bind the operator, so RNA polymerase is blocked from reaching the promoter sequence.",
      "The repressor binds allolactose too tightly, so allolactose cannot enter the cell and induce the operon.",
      "The repressor gene is deleted, so the operon is never transcribed unless glucose is also present.",
    ],
    "Induction normally works because allolactose binds the repressor and releases it from the operator. If the repressor cannot bind allolactose it remains on the operator and keeps the operon off.",
    LAC,
  ),
  q(
    "lac-operator",
    U6,
    "A plasmid carrying a normal lacI gene is added to strain D. Which result is expected?",
    "Expression will still occur without lactose, because the defect is in the DNA sequence where the repressor binds.",
    [
      "Expression will stop without lactose, because the new repressor binds the altered operator and blocks the promoter.",
      "Expression will stop in every medium, because two copies of lacI make enough repressor to block all transcription.",
      "Expression will rise even when glucose is present, because the new repressor activates CAP in the cell.",
    ],
    "Strain D has an operator that the repressor cannot recognize. A normal repressor from another gene copy cannot bind the altered site, so regulation is not restored. The defect is in the DNA site itself.",
    LAC,
  ),
  q(
    "lac-glucose",
    U6,
    "Which best explains why wild-type cells have low activity when both lactose and glucose are present?",
    "Glucose lowers cAMP, so CAP does not bind near the promoter and RNA polymerase transcribes the operon poorly.",
    [
      "Glucose binds the repressor and holds it on the operator, so the operon is switched off even with lactose present.",
      "Glucose lowers allolactose levels, so the repressor cannot be released from the operator in these cells.",
      "Glucose deletes the promoter of the operon, so RNA polymerase can no longer bind to the DNA there.",
    ],
    "Lactose removes the repressor, but full transcription also needs CAP bound with cAMP. High glucose lowers cAMP, so activation is weak and the cell uses glucose first.",
    LAC,
  ),

  // ---- Mutations
  q(
    "code-silent",
    U6,
    "Why does Mutant 1 make the same polypeptide as the normal allele?",
    "The genetic code is redundant, so GUA and GUG both specify valine.",
    [
      "The mutation occurred in an intron, so the change was removed before the mRNA was translated.",
      "The mutation changed the ribosome, so it reads GUA as if it were GUG during the process of translation.",
      "The mutation was in the template strand only, so the mRNA made from the gene was not changed by it.",
    ],
    "Several codons code for the same amino acid. A change from GUG to GUA still codes for valine, a silent mutation, so the polypeptide is the same.",
    CODE,
  ),
  q(
    "code-nonsense",
    U6,
    "What most likely explains the short polypeptide made by Mutant 2?",
    "A base substitution created a premature stop codon, so translation ended after the second amino acid.",
    [
      "A base substitution changed the start codon, so translation began at a later AUG in the same mRNA.",
      "A base was deleted in the third codon, so every following codon was read in a different reading frame.",
      "A base substitution changed lysine to a different amino acid, so the ribosome released the polypeptide early.",
    ],
    "The codon AAA became UAA, a stop codon. The ribosome released the chain after Met–Val, producing a truncated protein that is unlikely to function.",
    CODE,
  ),
  q(
    "code-frameshift",
    U6,
    "Why is the effect of Mutant 3 on the polypeptide likely to be more severe than a single base substitution?",
    "The deletion shifts the reading frame, so every codon after the deletion is read differently.",
    [
      "The deletion changes only the third amino acid, so the remaining amino acids stay the same as before.",
      "The deletion removes the promoter, so no mRNA can be transcribed from the gene at all.",
      "The deletion causes the ribosome to skip the start codon, so translation begins with a different tRNA.",
    ],
    "Ribosomes read codons in groups of three. Deleting one base shifts all codons downstream, changing many amino acids and often producing a nonfunctional protein; a substitution changes at most one codon.",
    CODE,
  ),

  // ---- Finches
  q(
    "finch-selection",
    U7,
    "Which best explains the change in mean beak depth of the survivors?",
    "Birds with deeper beaks could crack the hard seeds, so they survived and reproduced more than birds with shallower beaks.",
    [
      "Birds grew deeper beaks during the drought in response to eating hard seeds, and those beaks were passed on.",
      "The drought caused mutations that gave every bird a deeper beak so that all birds could crack hard seeds.",
      "Birds with shallower beaks migrated off the island, because their beaks were too small for the hard seeds.",
    ],
    "Variation existed before the drought, and the environmental change favored individuals with deeper beaks, which survived and bred. Acquired changes are not inherited and mutations are not directed.",
    FINCH,
  ),
  q(
    "finch-heritable",
    U7,
    "Which conclusion is best supported by the offspring data?",
    "Beak depth has a heritable component, because the offspring’s mean is closer to that of the survivors than to the earlier population’s mean.",
    [
      "Beak depth is entirely determined by genes, because the mean of the offspring is the same as that of the survivors.",
      "Beak depth is determined only by the diet of the young, because the offspring ate the same seeds as their parents.",
      "Beak depth did not change across generations, because the mean for the offspring is lower than for the survivors.",
    ],
    "Offspring averaged 9.9 mm, between the original mean and the survivors’ mean but closer to the survivors, so parents passed on some of the trait. It is not exactly equal, so the environment also contributes.",
    FINCH,
  ),
  q(
    "finch-prediction",
    U7,
    "Several wet years follow, producing plentiful small, soft seeds. Which prediction is best supported by natural selection?",
    "Mean beak depth may decrease over generations if birds with smaller beaks handle small seeds more efficiently and leave more offspring.",
    [
      "Mean beak depth will return to 9.2 mm, because populations always evolve back to the values they had before.",
      "Mean beak depth will continue to increase, because selection always moves traits in the same direction in each generation.",
      "Mean beak depth will not change, because the genes that determine beak depth cannot be altered by selection.",
    ],
    "Selection depends on the present environment, not on a goal. If a different phenotype becomes advantageous, its frequency can rise; evolution is neither reversible by necessity nor fixed in direction.",
    FINCH,
  ),

  // ---- Cytochrome c
  q(
    "cytc-divergence",
    U7,
    "Which conclusion is best supported by the data?",
    "Organisms with more amino acid differences in cytochrome c likely shared a common ancestor with humans longer ago.",
    [
      "Yeast evolved from tuna, because yeast has about twice as many differences from humans as tuna has.",
      "Chimpanzees are the ancestors of humans, because they show no differences in cytochrome c from humans.",
      "Dogs are more closely related to chickens than to humans, because the dog differs from both by a similar number.",
    ],
    "Differences accumulate over time after lineages split, so larger numbers suggest older divergence. The data show relatedness, not that one living species descended from another.",
    CYTC,
  ),
  q(
    "cytc-conserved",
    U7,
    "Which best explains why cytochrome c is so similar across a wide range of organisms?",
    "It is essential for electron transport, so most changes harm function and are removed by natural selection.",
    [
      "It is encoded by a gene that does not mutate, so its sequence stays the same in all organisms over time.",
      "It is acquired from the environment by each organism, so the protein is not passed down from the parents.",
      "It is made in the same way in all cells, so differences in the DNA never affect the amino acid sequence.",
    ],
    "A protein with an essential function is under strong purifying selection. Harmful changes are eliminated, so the sequence is conserved, though the gene still mutates.",
    CYTC,
  ),
  q(
    "cytc-placement",
    U7,
    "A newly sequenced mammal-like species differs from humans at 12 positions. Where would it most likely be placed on a tree built from these data?",
    "Branching from the human lineage after the lineages leading to tuna and yeast, at a point similar to those leading to the dog and chicken.",
    [
      "Branching from the human lineage before the lineages leading to tuna and yeast, near the base of the tree.",
      "Branching from the human lineage after the lineage leading to rhesus monkey, among the primates.",
      "Branching from the lineage that leads to yeast, because 12 is less than the 44 differences that yeast has.",
    ],
    "Twelve differences place the species between the dog (10) and chicken (13), so its lineage split from humans at a similar time. Primates would have very few differences, and yeast and tuna are more distant.",
    CYTC,
  ),

  // ---- Snail growth
  q(
    "grow-pattern",
    U8,
    "Which describes the growth pattern of the snail population and its most likely cause?",
    "Logistic growth, because limited food and parasite spread slowed growth as the population neared the carrying capacity.",
    [
      "Exponential growth, because the population gained a constant number of snails in every year of the data.",
      "Logistic growth, because the snails began to leave the island once the number of snails exceeded 700.",
      "Exponential growth, because each snail produced more offspring in later years than in the earlier years.",
    ],
    "Growth rose, then slowed and leveled near 750. That is logistic growth limited by carrying capacity. Exponential growth would keep accelerating, and the yearly increase is not constant.",
    GROW,
  ),
  q(
    "grow-fastest",
    U8,
    "Between which two consecutive years was the population growing fastest, in snails per year?",
    "2013 to 2014",
    ["2012 to 2013", "2014 to 2015", "2015 to 2016"],
    "The yearly changes are 40, 70, 120, 170, 150, 100, 40 and 10. The largest increase, 170 snails, occurs from 2013 to 2014, when the population is about half the carrying capacity.",
    GROW,
  ),
  q(
    "grow-density",
    U8,
    "Which is an example of a density-dependent factor affecting this population?",
    "Transmission of the parasite, which spreads more easily as snails become more crowded.",
    [
      "A hurricane that destroys the same fraction of the snails whether the island is crowded or sparsely populated.",
      "A freezing winter that kills most of the snails regardless of how many were living on the island.",
      "A drought that dries up a stream on the island, which is the same in every year of the data.",
    ],
    "A factor whose effect changes with population density is density dependent. Parasite spread increases with crowding, while storms, freezes and drought act regardless of density.",
    GROW,
  ),

  // ---- Energy
  q(
    "energy-efficiency",
    U8,
    "What is the approximate percentage of energy transferred from primary consumers to secondary consumers?",
    "About 11%",
    ["About 9%", "About 1%", "About 90%"],
    "Energy stored at the secondary level (520) divided by energy at the primary level (4,800) is about 0.108, or 11%. Dividing the tertiary value by the secondary value gives 9%, which is a different transfer.",
    ENERGY,
  ),
  q(
    "energy-loss",
    U8,
    "Which best explains why so little of the energy at one level is stored in the next?",
    "Most of the energy is lost as heat from cellular respiration or remains in uneaten or undigested material.",
    [
      "Most of the energy is destroyed when the organisms at the next trophic level die and are decomposed by fungi.",
      "Most of the energy is converted into matter by consumers, which cycles back to the producers in the soil.",
      "Most of the energy stays in the producers, since only organisms that carry out photosynthesis can store it.",
    ],
    "At each level, organisms use much of the energy for metabolism, lose it as heat, or leave parts uneaten or undigested. Energy flows one way and is not recycled the way matter is.",
    ENERGY,
  ),

  // ---- Gel
  q(
    "gel-migration",
    U6,
    "In the gel of the double digest, which fragment would be nearest the positive electrode, and why?",
    "The 0.6 kb fragment, because smaller DNA fragments move through the gel more quickly than larger ones.",
    [
      "The 2.2 kb fragment, because larger DNA fragments carry more negative charge and move farther in the gel.",
      "The 0.6 kb fragment, because positively charged DNA fragments are attracted to the positive electrode.",
      "The 1.2 kb fragment, because DNA fragments of intermediate size are the least slowed by the gel’s pores.",
    ],
    "DNA has a uniform negative charge per unit length, so it moves toward the positive electrode, and shorter fragments pass through the gel pores faster. The smallest fragment travels the farthest.",
    GEL,
  ),
  q(
    "gel-sites",
    U6,
    "Which statement about the EcoRI sites on the plasmid is consistent with the data?",
    "There are two EcoRI sites, because cutting a circular plasmid at two places gives two fragments.",
    [
      "There is one EcoRI site, because cutting a circular plasmid at one place gives two linear fragments.",
      "There are three EcoRI sites, because a plasmid cut by an enzyme gives one fewer fragment than sites.",
      "There are no EcoRI sites, because the sizes of the fragments from the digest add to 5.0 kb.",
    ],
    "A circular molecule cut once gives one linear fragment, so n cuts give n fragments. Two fragments mean two sites.",
    GEL,
  ),
  q(
    "gel-double",
    U6,
    "Into which fragments does BamHI cut the 3.2 kb EcoRI fragment?",
    "2.2 kb and 1.0 kb",
    ["2.2 kb and 1.2 kb", "1.2 kb and 0.6 kb", "1.0 kb and 0.6 kb"],
    "The two fragments from the 1.8 kb piece must sum to 1.8 (1.2 and 0.6), so the other two, 2.2 and 1.0, come from the 3.2 kb piece and sum to 3.2.",
    GEL,
  ),

  // ---- Inhibition
  q(
    "inhibit-type",
    U3,
    "Which best describes the inhibitor and the evidence from the data?",
    "A noncompetitive inhibitor, because it lowers the maximum rate and extra substrate cannot overcome the effect.",
    [
      "A competitive inhibitor, because it lowers the rate at every concentration of substrate that the researchers tested.",
      "A competitive inhibitor, because the rate with the inhibitor approaches the same maximum as the control at a high substrate concentration.",
      "An activator, because the inhibitor binds the enzyme at a site away from the active site and changes its shape.",
    ],
    "Rates with the inhibitor are half of the control at every concentration, so the maximum rate drops and adding substrate does not restore it. This pattern fits an inhibitor that binds elsewhere on the enzyme.",
    INHIBIT,
  ),

  // ---- Error bars
  q(
    "bars-overlap",
    U1,
    "Which conclusion is best supported by the data?",
    "The data do not show that the fertilizer changed plant height, because the error bars overlap extensively.",
    [
      "The fertilizer increased plant height, because the mean height with fertilizer is higher than without it.",
      "The fertilizer decreased plant variability, because the standard error of the mean is smaller than the mean.",
      "The fertilizer had no effect on any aspect of plant growth, because the heights are not significantly different.",
    ],
    "The intervals of two SE overlap widely (about 8.8–16.0 cm and 9.1–17.1 cm), so a difference of 0.7 cm could be chance. The data do not support a claim of an effect, but they also do not prove there is none on other traits.",
    PLOTS,
  ),

  // ---- Mycorrhiza
  q(
    "fungus-type",
    U8,
    "Which interpretation of the results is best supported?",
    "The relationship is mutualistic, and its benefit to the plant depends on the soil, since it helps when phosphorus is scarce.",
    [
      "The fungus is a parasite, because it did not increase growth in the soil that was high in phosphorus.",
      "The fungus is a commensal, because it benefits the plant and is not affected by the plant in any way.",
      "The fungus competes with the seedling for phosphorus, because seedlings grew less with it in high-phosphorus soil.",
    ],
    "The fungus improved growth about threefold in low-phosphorus soil and had little effect in high-phosphorus soil, so the benefit depends on conditions. The fungus also receives sugars from the plant, a mutualism.",
    OXYGEN,
  ),

  // ---------------------------------------------------------------- standalone
  q(
    "water-cohesion",
    U1,
    "Which property of water best explains how water can be pulled from the roots to the leaves in a tall tree?",
    "Hydrogen bonds between water molecules make them cohere, so a continuous column can be pulled upward as water evaporates.",
    [
      "Hydrogen bonds between water molecules make it a good solvent, so minerals in the soil help to push water up the xylem.",
      "The high specific heat of water prevents it from evaporating, so the water column stays in the xylem of the plant.",
      "The nonpolar nature of water allows it to pass through the plant cell walls without sticking to anything.",
    ],
    "Cohesion arises from hydrogen bonding among polar water molecules, and adhesion to xylem walls helps the column stay intact as transpiration pulls water upward. Water is polar, not nonpolar.",
  ),
  q(
    "sickle-primary",
    U1,
    "In sickle cell disease, valine replaces glutamate at one position in the β-globin chain. Which best explains why this single change can alter the protein’s behavior?",
    "A hydrophobic R group replaces a charged one on the surface, which changes interactions between hemoglobin molecules and causes them to aggregate.",
    [
      "The peptide bond between valine and its neighbors is weaker than the one for glutamate, so the chain breaks apart.",
      "The change alters the number of amino acids in the chain, so the protein has a different primary structure length.",
      "Valine contains sulfur, so a new covalent bond forms between hemoglobin molecules and links them to each other.",
    ],
    "Amino acid sequence determines how a protein folds and interacts. Replacing a polar, charged residue with a hydrophobic one on the surface produces sticky patches, and the sequence length is unchanged.",
  ),
  q(
    "phospholipid",
    U1,
    "Why do phospholipids in water form bilayers with the fatty acid tails pointing inward?",
    "The hydrophobic tails are shielded from water, while the polar heads form hydrogen bonds with water on both surfaces.",
    [
      "The hydrophilic tails are attracted to each other, while the nonpolar heads are repelled by the water outside.",
      "The tails form covalent bonds with each other, while the heads bond with proteins on both sides of the membrane.",
      "The tails are polar, so they form hydrogen bonds with one another and with the water on the outside of the cell.",
    ],
    "Phospholipids are amphipathic: polar heads interact with water and nonpolar tails avoid it, so the tails cluster in the interior. No covalent bonds form between the tails.",
  ),
  q(
    "protein-fold",
    U1,
    "A chemical treatment removes the hydrogen bonds and ionic interactions between R groups in a protein without breaking peptide bonds. Which structural level is most affected?",
    "Tertiary structure, because interactions among R groups hold the polypeptide in its folded three-dimensional shape.",
    [
      "Primary structure, because the order of amino acids depends on interactions between the R groups of the chain.",
      "Primary structure, because hydrogen bonds link each amino acid to the next one in the polypeptide.",
      "Quaternary structure only, because a single polypeptide has no folded shape of its own without other chains.",
    ],
    "Peptide bonds, which set the primary structure, remain intact. R-group interactions maintain tertiary folding, so the shape changes; secondary structure also depends on hydrogen bonds in the backbone.",
  ),
  q(
    "atp-coupling",
    U3,
    "Which statement best describes how the hydrolysis of ATP can drive an endergonic reaction in a cell?",
    "The phosphate group is transferred to a reactant or the enzyme, and the coupled process releases more energy than the reaction requires overall.",
    [
      "ATP stores energy in the bond between its adenine and ribose, and breaking that bond heats the cell to speed reactions.",
      "ATP catalyzes the endergonic reaction directly, because it is an enzyme that lowers the energy of the reactants.",
      "ATP hydrolysis is endergonic, so the energy it takes from the cell is used to build the product of the reaction.",
    ],
    "Coupling joins an exergonic reaction to an endergonic one so the net change in free energy is negative. ATP hydrolysis releases energy and usually transfers a phosphate group to the reactant.",
  ),
  q(
    "endosymbiosis",
    U2,
    "Which observation provides the strongest support for the hypothesis that mitochondria arose from an ancient prokaryote?",
    "Mitochondria contain their own circular DNA and ribosomes that are similar to those of bacteria and divide by a process like binary fission.",
    [
      "Mitochondria have a double membrane, which cells could only make by folding the plasma membrane inward.",
      "Mitochondria are found in nearly all eukaryotic cells, which shows that they were present in the first cells.",
      "Mitochondria make ATP, which prokaryotes are unable to produce without the help of other organelles.",
    ],
    "Bacteria-like circular DNA, ribosomes and binary-fission-like division suggest a former free-living ancestor. Prokaryotes do make ATP, and the double membrane alone does not discriminate between hypotheses.",
  ),
  q(
    "secretion-path",
    U2,
    "A protein made for secretion is labeled with a radioactive amino acid for a short time. In what order will the label appear in cell structures?",
    "Rough ER, then Golgi apparatus, then vesicles that fuse with the plasma membrane.",
    [
      "Golgi apparatus, then rough ER, then vesicles that fuse with the plasma membrane.",
      "Free ribosomes in the cytoplasm, then lysosomes, then vesicles that fuse with the nucleus.",
      "Nucleus, then smooth ER, then mitochondria, and then vesicles that fuse with the plasma membrane.",
    ],
    "Secreted proteins are made on ribosomes attached to the rough ER, modified and sorted in the Golgi apparatus, and exported in vesicles that fuse with the plasma membrane.",
  ),
  q(
    "cholesterol-fluidity",
    U2,
    "Fish living in cold water have membranes with a higher proportion of unsaturated fatty acids than fish in warm water. Which best explains the advantage?",
    "The kinks in unsaturated tails prevent tight packing, so the membrane stays fluid at low temperature.",
    [
      "Unsaturated tails form hydrogen bonds with water, so the membrane stays rigid and keeps the cell from freezing.",
      "Unsaturated tails pack more closely together, so the membrane is less permeable to water at a low temperature.",
      "Unsaturated tails have more carbon atoms, so the membrane is thicker and keeps heat inside the cell.",
    ],
    "Double bonds create bends that keep phospholipids from packing tightly, so the membrane stays fluid when cold. Saturated tails pack tightly and make membranes stiff.",
  ),
  q(
    "uncoupler",
    U3,
    "A chemical makes the inner mitochondrial membrane permeable to protons. Which effect is expected?",
    "Oxygen consumption continues, but less ATP is made because the proton gradient is dissipated and ATP synthase has little to drive it.",
    [
      "Oxygen consumption stops, because the electron transport chain cannot pass electrons when protons cross the membrane freely.",
      "ATP synthesis increases, because protons moving across the membrane faster supply more energy to ATP synthase.",
      "Glycolysis stops, because protons that reach the matrix inhibit enzymes that function in the cytoplasm of the cell.",
    ],
    "The chain still moves electrons to oxygen, and the energy is released as heat when protons leak back. Without a gradient, ATP synthase cannot make ATP efficiently.",
  ),
  q(
    "calvin-label",
    U3,
    "Chloroplasts are supplied with CO₂ containing radioactive carbon-14 and with H₂¹⁶O. Which molecule would contain no carbon-14 after a few minutes?",
    "The O₂ released, because it comes from the splitting of water in the light reactions.",
    [
      "Glyceraldehyde-3-phosphate, because it is made from the carbon fixed by the Calvin cycle.",
      "3-Phosphoglycerate, because it is the first stable product formed when CO₂ is fixed by rubisco.",
      "Glucose, because the sugars made in the Calvin cycle contain the carbon atoms from the CO₂.",
    ],
    "Carbon from CO₂ ends up in the Calvin cycle intermediates and sugars. The oxygen released in photosynthesis comes from water, and it contains no carbon at all.",
  ),
  q(
    "stomata-drought",
    U3,
    "During a drought, a plant’s guard cells close its stomata. Which is the most likely effect on the plant?",
    "The rate of photosynthesis decreases because less CO₂ enters the leaf, though less water is lost by transpiration.",
    [
      "The rate of photosynthesis increases because the leaf retains more O₂, which is needed for the Calvin cycle.",
      "The rate of photosynthesis is unchanged because the light reactions do not depend on gas exchange at all.",
      "The rate of respiration stops because the closed stomata prevent water from entering the root cells.",
    ],
    "Stomata admit CO₂ and release water vapor. Closing them conserves water but limits CO₂ for the Calvin cycle, so photosynthesis falls.",
  ),
  q(
    "feedback-insulin",
    U4,
    "After a meal, blood glucose rises, the pancreas releases insulin, cells take up glucose, and glucose falls and insulin secretion declines. This is an example of which kind of regulation?",
    "Negative feedback, because the response reduces the original stimulus and returns the level toward its set point.",
    [
      "Positive feedback, because the release of insulin leads to a larger release of insulin over time.",
      "Positive feedback, because the rise in glucose causes a rise in the number of cells that take it up.",
      "Negative feedback, because the response increases the level of glucose that began the response.",
    ],
    "Negative feedback counteracts a change and returns a variable toward a set point. Here insulin lowers glucose, which in turn reduces insulin release.",
  ),
  q(
    "apoptosis-digits",
    U4,
    "In a developing embryo, cells between the digits normally die. What is the most likely result if the caspases that carry out apoptosis cannot be activated?",
    "The cells would not die, and the digits would remain joined by webbing.",
    [
      "The cells would die by necrosis, and the digits would not form a normal structure.",
      "The cells would divide more slowly, and the digits would be shorter than normal.",
      "The cells would undergo meiosis, and the digits would contain extra chromosomes.",
    ],
    "Apoptosis is programmed cell death that shapes tissues in development. Without caspase activation the cells survive and the tissue between the digits remains.",
  ),
  q(
    "amplification",
    U4,
    "A single hormone molecule binding to one receptor can trigger a large cellular response. Which feature of signal transduction best explains this?",
    "Each activated enzyme in the pathway activates many molecules of the next component, so the signal is amplified.",
    [
      "The hormone enters the nucleus and makes many copies of itself, so more hormone is available to bind receptors.",
      "Each receptor binds many hormone molecules at once, so one receptor can act as many separate signaling pathways.",
      "The second messenger is destroyed as soon as it forms, so the cell continues to respond for a long time.",
    ],
    "Signal cascades use enzymes and second messengers, such as cAMP, so one activated receptor produces many activated molecules downstream, magnifying the effect.",
  ),
  q(
    "meiosis-variation",
    U4,
    "Which two events in meiosis contribute most to the genetic variation among gametes from one individual?",
    "Crossing over in prophase I and the random orientation of homologous pairs in metaphase I.",
    [
      "DNA replication in interphase and the separation of sister chromatids in anaphase II.",
      "Cytokinesis after telophase I and the formation of the spindle in prophase II.",
      "The separation of sister chromatids in anaphase I and the condensation of chromosomes in prophase II.",
    ],
    "Crossing over makes new allele combinations on a chromosome, and random alignment of homologs sorts maternal and paternal chromosomes independently. Replication and chromatid separation copy and divide genetic material without creating new combinations.",
  ),
  q(
    "gamete-types",
    U5,
    "An organism has 4 pairs of chromosomes. Ignoring crossing over, how many genetically different gametes can it produce?",
    "16",
    ["8", "4", "32"],
    "Each pair of homologs orients independently in metaphase I, so the number of combinations is 2⁴ = 16. Eight would be correct for 3 pairs.",
  ),
  q(
    "xlinked-cross",
    U5,
    "In fruit flies, white eyes are caused by a recessive allele on the X chromosome. A white-eyed female is crossed with a red-eyed male. What is the expected result?",
    "All female offspring have red eyes, and all male offspring have white eyes.",
    [
      "All offspring have red eyes, because red is dominant and the male parent is red-eyed.",
      "Half of the offspring of each sex have white eyes, because the female parent is homozygous recessive.",
      "All female offspring have white eyes, and all male offspring have red eyes.",
    ],
    "The female gives every offspring an X with the white allele. Daughters also receive the father’s X with the red allele and are red-eyed carriers; sons receive the father’s Y and show the white phenotype.",
  ),
  q(
    "epistasis",
    U5,
    "Two heterozygous squash plants (AaBb) are crossed and the offspring have a ratio of 9 purple : 3 red : 4 white. Which explanation fits best?",
    "A recessive genotype at one gene prevents the pigments from being made, which hides the effect of the other gene.",
    [
      "The two genes are linked and are inherited together in about 25 percent of the offspring.",
      "Each allele shows incomplete dominance, so the heterozygotes produce a color between those of the two parents.",
      "Both genes affect the same trait with additive effects, so the offspring fall into three groups.",
    ],
    "A 9:3:4 ratio is a modified dihybrid ratio in which two classes merge, typical of recessive epistasis, with one gene masking the expression of the other.",
  ),
  q(
    "nondisjunction",
    U5,
    "Nondisjunction occurs in anaphase I of meiosis in one parent. Which result is expected?",
    "Two of the four gametes carry an extra chromosome and two lack one, so fertilization can produce trisomic or monosomic zygotes.",
    [
      "All four gametes carry the normal number of chromosomes, but each has two copies of one chromatid.",
      "Two of the four gametes have an extra set of every chromosome, which gives a triploid zygote.",
      "Only one of the four gametes is affected, because the error occurs after the homologs have separated.",
    ],
    "If homologs fail to separate in meiosis I, both daughter cells are abnormal, producing four gametes: two n+1 and two n−1. Fertilization by a normal gamete gives 2n+1 or 2n−1.",
  ),
  q(
    "methylation",
    U6,
    "A drug removes methyl groups from cytosines in the promoter of a silenced gene. Which result is most likely?",
    "Transcription factors and RNA polymerase can bind more easily, so the gene is more likely to be expressed.",
    [
      "The DNA sequence of the gene is changed, so the protein made has a new amino acid sequence.",
      "The mRNA is degraded more quickly, so the cell makes less of the protein that the gene encodes.",
      "The chromatin becomes more tightly packed, so less of the gene is transcribed than before.",
    ],
    "DNA methylation is an epigenetic mark that tends to repress transcription. Removing it does not change the sequence, and it typically allows chromatin to open so the gene can be expressed.",
  ),
  q(
    "pcr-anneal",
    U6,
    "In PCR, why is the temperature lowered to about 55°C after the DNA has been heated to 95°C?",
    "So primers can form hydrogen bonds with their complementary sequences on the single-stranded template.",
    [
      "So the DNA strands can separate from each other and expose the base sequence of the template.",
      "So DNA polymerase can add nucleotides to the 5′ end of the primers at its optimal temperature.",
      "So the primers are broken down and replaced by fresh primers that will be used in the next cycle.",
    ],
    "Heating at 95°C denatures the template. At a lower temperature the short primers anneal to complementary sites, and extension then occurs at about 72°C with a heat-stable polymerase.",
  ),
  q(
    "alt-splice",
    U6,
    "The human genome has about 20,000 protein-coding genes but cells make many more different proteins. Which process contributes most to this?",
    "Alternative splicing, in which different combinations of exons from one pre-mRNA are joined to make different mRNAs.",
    [
      "Reverse transcription, in which a cell copies each mRNA back into DNA that encodes another protein.",
      "Replication, in which a gene is copied many times during S phase to make a larger variety of proteins.",
      "Translocation, in which a ribosome moves along the mRNA in the 3′ to 5′ direction to read new codons.",
    ],
    "Alternative splicing joins different exon combinations in pre-mRNA, so one gene can encode several proteins. Replication and reverse transcription do not create new protein sequences in this way.",
  ),
  q(
    "retrovirus",
    U6,
    "A drug blocks the enzyme reverse transcriptase in cells infected with a retrovirus. Which step in the viral life cycle is directly prevented?",
    "Synthesis of DNA from the viral RNA genome, which is needed to integrate the viral genes into the host chromosome.",
    [
      "Synthesis of viral proteins by host ribosomes, which translate the viral RNA genome into capsid proteins.",
      "Synthesis of RNA from the host DNA, which is needed for the infected cell to copy its own chromosomes.",
      "Assembly of new viral capsids, which occurs after the viral DNA has been copied from the host RNA.",
    ],
    "Reverse transcriptase copies RNA into DNA, which then integrates into the host genome. Blocking it stops the viral DNA from forming, so later steps cannot occur.",
  ),
  q(
    "gene-flow",
    U7,
    "Two populations of a flower species differ in the frequency of an allele for flower color. Pollen from one population regularly reaches the other. What is the most likely long-term effect?",
    "The allele frequencies of the two populations become more similar as a result of gene flow.",
    [
      "The allele frequencies of the two populations become more different as a result of gene flow.",
      "The frequency of the allele in both populations stays constant, because no new alleles are formed.",
      "Both populations become separate species, because pollen can carry mutations from one to the other.",
    ],
    "Movement of alleles between populations averages their allele frequencies and reduces genetic differences. Gene flow does not by itself create reproductive isolation.",
  ),
  q(
    "bottleneck",
    U7,
    "A disease reduces a population of 5,000 animals to 20 survivors, which then recover to 5,000. Compared with the original population, which is the most likely outcome?",
    "Lower genetic variation and allele frequencies that differ by chance, a result of genetic drift.",
    [
      "Higher genetic variation, because the survivors had the traits best suited to resist the disease.",
      "The same allele frequencies, because the survivors were a random sample of the original population.",
      "Greater fitness in every individual, because genetic drift selects the alleles that are best adapted.",
    ],
    "A bottleneck removes alleles at random and increases the role of chance in a small population, which lowers diversity. Drift changes frequencies by chance and does not favor the best-adapted alleles.",
  ),
  q(
    "antibiotic",
    U7,
    "After a hospital uses an antibiotic for years, most of the bacteria there are resistant to it. Which explanation is best?",
    "Resistant bacteria were already present at a low frequency, and the antibiotic killed more of the others, so resistant ones reproduced more.",
    [
      "The bacteria changed their own DNA in response to the antibiotic so that all of the cells became resistant.",
      "The antibiotic caused the resistance mutations, because it made the bacterial cells produce resistance proteins.",
      "Each bacterium became resistant by using the antibiotic more often, and it then passed its resistance to its offspring.",
    ],
    "Variation already existed. The antibiotic acts as a selective pressure, so survivors that carry resistance alleles reproduce and their frequency rises. Mutations are not caused by the need for them.",
  ),
  q(
    "speciation-time",
    U7,
    "Two groups of fruit flies feed on different fruits on the same island and mate only at the time of day when their own fruit ripens. Which best describes this reproductive barrier?",
    "A prezygotic barrier of temporal isolation, which prevents mating between the groups.",
    [
      "A postzygotic barrier of hybrid sterility, because the offspring of the two groups cannot reproduce.",
      "A prezygotic barrier of geographic isolation, because the groups are separated by a physical barrier.",
      "A postzygotic barrier of reduced hybrid viability, because few of the hybrid eggs hatch into larvae.",
    ],
    "Mating at different times prevents gametes from meeting, so it is prezygotic and temporal. Geographic isolation would involve physical separation, which does not apply on one island.",
  ),
  q(
    "homology",
    U7,
    "Which observation is the best evidence that bats and whales share a common ancestor?",
    "Their forelimbs have the same arrangement of bones, even though one is used for flight and the other for swimming.",
    [
      "Both forelimbs are used to move the animal through a fluid, even though one is air and the other water.",
      "Both animals have forelimbs that are shaped like a wing, even though bats fly and whales do not.",
      "Both animals live in habitats where they are the top predator, even though the habitats are different.",
    ],
    "Homologous structures share a similar underlying design because they were inherited from a common ancestor, even when functions differ. Similar functions alone could arise independently.",
  ),
  q(
    "rna-world",
    U7,
    "Which finding best supports the hypothesis that RNA preceded DNA and proteins in early life?",
    "Some RNA molecules, called ribozymes, can catalyze reactions as well as carry genetic information.",
    [
      "Some DNA molecules can replicate on their own without the enzymes that normally copy the DNA.",
      "Most RNA molecules in modern cells are much longer than the DNA molecules that they are made from.",
      "Proteins can be assembled from amino acids in a laboratory without the need for any other molecules.",
    ],
    "A molecule that can store information and catalyze reactions could have started self-replicating systems before DNA and enzymes. Ribozymes demonstrate that RNA has both abilities.",
  ),
  q(
    "keystone",
    U8,
    "In a rocky shore community a predatory sea star feeds mostly on the mussel that is the best competitor for space. What is the most likely result of removing the sea star?",
    "Mussels would increase and crowd out other species, so species diversity would decrease.",
    [
      "Mussels would decrease and other species would increase, so diversity would also rise by a large amount.",
      "Every species would decline equally, because the sea star was the only organism supplying energy.",
      "Mussels would be unchanged, because competition for space is not influenced by predators in a community.",
    ],
    "A keystone predator keeps a dominant competitor in check. Without it the competitor takes over space and excludes others, reducing diversity.",
  ),
  q(
    "carbon-cycle",
    U8,
    "Which best explains why burning fossil fuels and clearing forests together raise atmospheric CO₂?",
    "Burning releases carbon stored for millions of years, and fewer plants remain to take up CO₂ by photosynthesis.",
    [
      "Burning removes oxygen from the air, and clearing the forests stops decomposers from releasing carbon.",
      "Burning creates new carbon atoms from energy, and clearing the forests lets more sunlight reach the soil.",
      "Burning makes CO₂ that dissolves in plants, and clearing the forests reduces the carbon in the soil.",
    ],
    "Fossil fuel combustion moves long-stored carbon into the atmosphere, and deforestation removes a major sink and releases carbon from the biomass. Carbon atoms are conserved, not created.",
  ),
  q(
    "succession",
    U8,
    "A new volcanic island has only bare rock. Which event is most likely to occur first in the process of succession?",
    "Lichens and mosses colonize the rock and begin forming soil as they break down the rock and die.",
    [
      "Large trees grow from seeds carried by the wind, and they shade the rock so that soil can form.",
      "Grasses and shrubs form a dense cover, because the rock already contains the nutrients they need.",
      "Herbivores arrive and graze on the rock, and their waste forms the first soil on the island.",
    ],
    "Primary succession begins with pioneer species such as lichens that can grow on bare rock and begin forming soil, which later allows plants with larger root systems to grow.",
  ),
  q(
    "kin-selection",
    U8,
    "A ground squirrel that sees a predator gives an alarm call, which draws attention to itself but warns nearby relatives. Which best explains how this behavior could persist?",
    "Relatives share many of the caller’s alleles, so helping them survive can increase the caller’s inclusive fitness.",
    [
      "The caller gains greater direct fitness because predators always attack other squirrels first after the call.",
      "Alarm calling is learned from the other squirrels and has no genetic basis, so selection has no role in it.",
      "Calling allows the caller’s genes to be passed on to unrelated squirrels, which makes the species survive.",
    ],
    "If the allele for calling helps relatives that carry copies of it, its frequency can rise even if the caller is at some risk. Selection acts on genes, not for the good of the species.",
  ),
  q(
    "disturbance",
    U8,
    "Lightning-caused fires burn small patches of a grassland at different times, leaving patches at many stages of recovery. Which is the most likely effect on the grassland?",
    "Species richness is higher than in a grassland that is never burned, because the mix of patches supports many species.",
    [
      "Species richness is lower, because all disturbances reduce the number of species in the same way.",
      "Species richness is unchanged, because the same few species dominate the habitat after a fire.",
      "Species richness is highest immediately after a fire, because there is no competition for resources.",
    ],
    "Moderate, patchy disturbance prevents any competitor from dominating and creates habitats at different stages, so more species can coexist than in an undisturbed community.",
  ),
];

// Lengthen one distractor in items where the key was the single longest choice.
const PAD_IDS = new Set(
  "enzyme-ph glucose-inhibitor cytc-conserved water-cohesion cytc-divergence glucose-plateau disk-co2 signal-mutant3 protein-fold carbon-cycle kin-selection pcr-anneal phospholipid stomata-drought epistasis disk-green potato-nacl retrovirus linked-chi homology methylation".split(
    " ",
  ).map((x) => `bio-${x}`),
);
const TAILS = [
  " under the conditions described",
  " in the situation that is described here",
  " in the system that was studied",
];
function balanced(item: Item): Item {
  if (!PAD_IDS.has(item.id)) return item;
  const keyLen = item.choices[item.answer]!.length;
  const choices = [...item.choices];
  let idx = -1;
  choices.forEach((c, i) => {
    if (i !== item.answer && (idx < 0 || c.length > choices[idx]!.length)) idx = i;
  });
  let text = choices[idx]!.replace(/\.$/, "");
  let t = 0;
  while (text.length + 1 <= keyLen) text += TAILS[t++ % TAILS.length]!;
  choices[idx] = `${text}.`;
  return { ...item, choices };
}

// ---------------------------------------------------------------- templates

const sup = (n: number) =>
  String(n)
    .split("")
    .map((c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]))
    .join("");
const fix = (x: number, d = 2) => x.toFixed(d).replace("-", "−");
const clean = (x: number, d = 3) => String(Number(x.toFixed(d))).replace("-", "−");
const commas = (x: number) => x.toLocaleString("en-US");
const must = (ok: boolean, why: string) => {
  if (!ok) throw new Error(why);
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const frac = (n: number, d: number) => {
  const g = gcd(n, d);
  return n === 0 ? "0" : `${n / g}/${d / g}`;
};
function three(key: string, candidates: string[], r: ApRandom): [string, string, string] {
  const unique = [...new Set(candidates.filter((c) => c !== key))];
  must(unique.length >= 3, "too few distinct distractors");
  return r.shuffle(unique).slice(0, 3) as [string, string, string];
}

const CROSSES = [
  ["pea plants", "round seeds", "wrinkled seeds"],
  ["fruit flies", "gray bodies", "ebony bodies"],
  ["tomato plants", "hairy stems", "smooth stems"],
  ["squash plants", "white fruit", "yellow fruit"],
  ["snapdragons", "tall stems", "dwarf stems"],
] as const;

const CRITICAL: TrackPassage = {
  id: "bio-t-critical",
  title: "Chi-square critical values (p = 0.05)",
  table: {
    caption: "Critical values by degrees of freedom",
    headers: ["Degrees of freedom", "1", "2", "3", "4"],
    rows: [["Critical value", "3.84", "5.99", "7.81", "9.49"]],
  },
};

const TEMPLATES: ApMcqTemplate[] = [
  {
    id: "chi-value",
    skill: U5,
    make: (r) => {
      const [org, dom, rec] = r.pick(CROSSES);
      const N = r.pick([160, 200, 240, 280, 320, 400]);
      const e1 = N * 0.75;
      const e2 = N * 0.25;
      const dev = r.int(3, 15) * (r.int(0, 1) ? 1 : -1);
      const o1 = e1 + dev;
      const o2 = N - o1;
      const chi = (o1 - e1) ** 2 / e1 + (o2 - e2) ** 2 / e2;
      must(Math.abs(chi - (dev * dev * N) / (e1 * e2)) < 1e-9, "chi mismatch");
      const key = `χ² = ${fix(chi)}`;
      const swapped = (o1 - N / 4) ** 2 / (N / 4) + (o2 - 0.75 * N) ** 2 / (0.75 * N);
      return {
        prompt: `Two heterozygous ${org} are crossed, and ${N} offspring are counted: ${o1} with ${dom} and ${o2} with ${rec}. A student tests the null hypothesis that the offspring follow a 3 : 1 ratio. What is the chi-square value?`,
        answer: key,
        wrong: three(
          key,
          [
            `χ² = ${fix(dev ** 2 / e1)}`,
            `χ² = ${fix(dev ** 2 / o1 + dev ** 2 / o2)}`,
            `χ² = ${fix(swapped)}`,
            `χ² = ${fix(Math.abs(dev) / e1 + Math.abs(dev) / e2)}`,
          ],
          r,
        ),
        explanation: `The expected counts for a 3 : 1 ratio are ${e1} and ${e2}. Chi-square sums (observed − expected)² / expected over both classes, giving ${fix(chi)}; using one class, observed counts as denominators, or the wrong ratio gives other values.`,
      };
    },
  },
  {
    id: "chi-decision",
    skill: U5,
    make: (r) => {
      const crit = [0, 3.84, 5.99, 7.81, 9.49];
      const k = r.int(2, 5);
      const df = k - 1;
      const above = r.int(0, 1) === 1;
      const c = crit[df]!;
      const value = above ? c + r.int(2, 60) / 10 : c - r.int(2, Math.floor(c * 10) - 2) / 10;
      must(value > 0, "negative chi");
      const REJ =
        "Reject the null hypothesis; the observed counts differ from the expected ratio by more than chance alone would usually produce.";
      const FTR =
        "Fail to reject the null hypothesis; the difference between observed and expected counts is small enough to be explained by chance.";
      const W1 =
        "Accept the null hypothesis as proven; the genes must follow the expected ratio exactly in every cross.";
      const W2 =
        "Reject the null hypothesis; any chi-square value above zero shows that the expected ratio is wrong.";
      const W3 =
        "Fail to reject the null hypothesis; a chi-square value larger than the critical value means that the data fit the ratio.";
      const species = r.pick(["pea", "tomato", "squash", "snapdragon", "corn"]);
      return {
        prompt: `A student compares the offspring counts from a cross of ${species} plants with ${k} phenotype classes to the ratio predicted by a genetic model and calculates χ² = ${fix(value)}. Using the table of critical values at p = 0.05, what is the best conclusion?`,
        answer: above ? REJ : FTR,
        wrong: above ? [FTR, W1, W3] : [REJ, W2, W1],
        explanation: `With ${k} classes there are ${df} degrees of freedom, and the critical value is ${c}. A value of ${fix(value)} is ${above ? "greater" : "less"} than the critical value, so the null hypothesis is ${above ? "rejected" : "not rejected"}, though a statistical test never proves a model.`,
        passage: CRITICAL,
      };
    },
  },
  {
    id: "hw-heterozygotes",
    skill: U7,
    make: (r) => {
      const q = r.pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]);
      const p = Math.round((1 - q) * 10) / 10;
      const N = r.pick([500, 800, 1000, 2000, 2500]);
      const dom = Math.round((1 - q * q) * 100);
      const [trait] = r.pick([
        ["tail spots"],
        ["curled petals"],
        ["a striped shell"],
        ["tufted ears"],
        ["a red fruit"],
      ]);
      const key = Math.round(2 * p * q * N);
      must(Math.abs(key - (2 * (1 - q) * q * N)) < 1e-6, "het mismatch");
      return {
        prompt: `In a population of ${commas(N)} diploid organisms in Hardy-Weinberg equilibrium, ${dom}% of individuals have ${trait}, which is controlled by a dominant allele. About how many individuals are heterozygous?`,
        answer: commas(key),
        wrong: three(
          commas(key),
          [
            commas(Math.round(q * q * N)),
            commas(Math.round(p * p * N)),
            commas(Math.round(q * N)),
            commas(Math.round(p * q * N)),
          ],
          r,
        ),
        explanation: `The recessive phenotype is 100% − ${dom}% = ${100 - dom}%, so q² = ${clean(q * q, 2)} and q = ${q}. Then p = ${p}, and heterozygotes make up 2pq = ${clean(2 * p * q, 2)} of ${commas(N)}, which is ${commas(key)}.`,
      };
    },
  },
  {
    id: "hw-allele-count",
    skill: U7,
    make: (r) => {
      const N = r.pick([100, 200, 500, 1000]);
      const a = r.int(Math.floor(N / 10), Math.floor(N / 2));
      let b = r.int(Math.floor(N / 10), Math.floor(N / 2));
      if (b % 2) b += 1;
      const c = N - a - b;
      must(c >= N / 10, "few aa");
      const askA = r.int(0, 1) === 1;
      const fA = (2 * a + b) / (2 * N);
      const fa = (2 * c + b) / (2 * N);
      must(Math.abs(fA + fa - 1) < 1e-9, "alleles");
      const key = clean(askA ? fA : fa);
      return {
        prompt: `A sample of ${N} individuals contains ${a} with genotype AA, ${b} with genotype Aa, and ${c} with genotype aa. What is the frequency of allele ${askA ? "A" : "a"} in the sample?`,
        answer: key,
        wrong: three(
          key,
          [
            clean(b / N),
            clean((askA ? a : c) / N),
            clean(((askA ? a : c) + b) / N),
            clean(askA ? fa : fA),
          ],
          r,
        ),
        explanation: `Each individual carries two alleles, so there are ${2 * N} alleles. Allele ${askA ? "A" : "a"} appears ${askA ? 2 * a + b : 2 * c + b} times, so its frequency is ${key}; counting individuals or genotype frequencies gives other values.`,
      };
    },
  },
  {
    id: "water-potential",
    skill: U2,
    make: (r) => {
      const m = r.int(3, 12) / 10;
      const p = r.int(1, Math.round(m * 10) - 1) / 10;
      const psi = p - m;
      const key = `${fix(psi, 1)} MPa`;
      const where = r.pick(["a root cell", "a leaf cell", "a guard cell", "a potato cell"]);
      return {
        prompt: `${where[0]!.toUpperCase()}${where.slice(1)} has a solute potential of −${m.toFixed(1)} MPa and a pressure potential of +${p.toFixed(1)} MPa. What is the water potential of the cell?`,
        answer: key,
        wrong: three(
          key,
          [
            `${fix(-(m + p), 1)} MPa`,
            `+${(m - p).toFixed(1)} MPa`,
            `${fix(-m, 1)} MPa`,
            `+${(m + p).toFixed(1)} MPa`,
          ],
          r,
        ),
        explanation: `Water potential is the sum of solute potential and pressure potential: Ψ = Ψₛ + Ψₚ = −${m.toFixed(1)} + ${p.toFixed(1)} = ${fix(psi, 1)} MPa. Pressure potential raises the total, so subtracting it or using only Ψₛ gives errors.`,
      };
    },
  },
  {
    id: "solute-potential",
    skill: U2,
    make: (r) => {
      const i = r.pick([1, 2]);
      const C = r.int(1, 6) / 10;
      const t = r.pick([20, 25, 30]);
      const K = t + 273;
      const psi = -(i * C * 0.00831 * K);
      must(Math.abs(psi - -(0.00831 * K * C * i)) < 1e-12, "psi");
      const key = `${fix(psi, 3)} MPa`;
      return {
        prompt: `A ${C.toFixed(1)} M solution of ${i === 1 ? "sucrose (i = 1)" : "NaCl (i = 2)"} is at ${t}°C. Using Ψₛ = −iCRT with R = 0.00831 L·MPa/(mol·K), what is the solute potential of the solution?`,
        answer: key,
        wrong: three(
          key,
          [
            `${fix(-(i * C * 0.00831 * t), 3)} MPa`,
            `+${fix(-psi, 3)} MPa`,
            `${fix(psi * (i === 1 ? 2 : 0.5), 3)} MPa`,
            `${fix(psi * 10, 3)} MPa`,
          ],
          r,
        ),
        explanation: `The temperature must be in kelvin: ${t} + 273 = ${K} K. Then Ψₛ = −(${i})(${C.toFixed(1)})(0.00831)(${K}) = ${fix(psi, 3)} MPa; the sign is negative because solutes lower water potential.`,
      };
    },
  },
  {
    id: "water-flow",
    skill: U2,
    make: (r) => {
      const m = r.int(4, 12) / 10;
      const p = r.int(1, 3) / 10;
      const cell = p - m;
      let sol = -r.int(1, 14) / 10;
      must(Math.abs(sol - cell) > 0.05, "equal potentials");
      sol = Math.round(sol * 10) / 10;
      const into = sol > cell;
      const a = `${fix(into ? sol : cell, 1)} MPa`;
      const b = `${fix(into ? cell : sol, 1)} MPa`;
      const where = into ? "into" : "out of";
      const flip = into ? "out of" : "into";
      const hi = into ? "the solution" : "the cell";
      const lo = into ? "the cell" : "the solution";
      return {
        prompt: `A plant cell with a solute potential of −${m.toFixed(1)} MPa and a pressure potential of +${p.toFixed(1)} MPa is placed in an open beaker of solution whose water potential is ${fix(sol, 1)} MPa. Which statement describes the net movement of water?`,
        answer: `Water moves ${where} the cell, because water potential is higher in ${hi} (${a}) than in ${lo} (${b}).`,
        wrong: [
          `Water moves ${flip} the cell, because water potential is higher in ${lo} (${b}) than in ${hi} (${a}).`,
          `Water moves ${flip} the cell, because water moves toward the region of higher water potential.`,
          `There is no net movement of water, because the pressure potential of the cell balances its solute potential.`,
        ],
        explanation: `The cell’s water potential is −${m.toFixed(1)} + ${p.toFixed(1)} = ${fix(cell, 1)} MPa, compared with ${fix(sol, 1)} MPa outside. Water moves from higher to lower water potential, so it moves ${where} the cell.`,
      };
    },
  },
  {
    id: "gas-rate",
    skill: U3,
    make: (r) => {
      const v5 = r.int(20, 40) / 10;
      const D = r.int(10, 30) / 5;
      const v10 = Math.round((v5 + D / 2) * 10) / 10;
      const v15 = Math.round((v5 + D) * 10) / 10;
      const key = `${(D / 10).toFixed(2)} mL/min`;
      return {
        prompt: `A student measures the volume of O₂ released by a pondweed sample in bright light: 0 mL at 0 minutes, ${v5.toFixed(1)} mL at 5 minutes, ${v10.toFixed(1)} mL at 10 minutes, and ${v15.toFixed(1)} mL at 15 minutes. What is the mean rate of O₂ release between 5 and 15 minutes?`,
        answer: key,
        wrong: three(
          key,
          [
            `${(v15 / 15).toFixed(2)} mL/min`,
            `${(D / 15).toFixed(2)} mL/min`,
            `${D.toFixed(2)} mL/min`,
            `${(D / 5).toFixed(2)} mL/min`,
          ],
          r,
        ),
        explanation: `The change in volume from minute 5 to minute 15 is ${v15.toFixed(1)} − ${v5.toFixed(1)} = ${D.toFixed(1)} mL over 10 minutes, so the rate is ${(D / 10).toFixed(2)} mL/min. Using the whole 15 minutes or the wrong interval gives different rates.`,
      };
    },
  },
  {
    id: "sa-to-v",
    skill: U2,
    make: (r) => {
      const sphere = r.int(0, 1) === 1;
      const size = r.int(1, 9);
      const k = r.pick([2, 3, 4, 5]);
      const big = size * k;
      const f = sphere ? 3 / big : 6 / big;
      const small = sphere ? 3 / size : 6 / size;
      must(Math.abs(f * k - small) < 1e-9, "scaling");
      const shape = sphere ? "spherical" : "cube-shaped";
      const dim = sphere ? "radius" : "side length";
      const key = `${f.toFixed(2)} : 1`;
      return {
        prompt: `A ${shape} bacterial cell has a ${dim} of ${size} µm. After growing, its ${dim} is ${big} µm. What is the surface-area-to-volume ratio of the larger cell, in µm⁻¹?`,
        answer: key,
        wrong: three(
          key,
          [
            `${small.toFixed(2)} : 1`,
            `${(f * k * k).toFixed(2)} : 1`,
            `${(sphere ? 6 / big : 3 / big).toFixed(2)} : 1`,
            `${(f / k).toFixed(2)} : 1`,
          ],
          r,
        ),
        explanation: `For a ${shape} cell, surface area to volume is ${sphere ? "3/r" : "6/s"}, so with a ${dim} of ${big} µm the ratio is ${f.toFixed(2)}. It fell by a factor of ${k} from ${small.toFixed(2)}, because volume grows faster than surface area.`,
      };
    },
  },
  {
    id: "serial-dilution",
    skill: U1,
    make: (r) => {
      const c = r.int(31, 299);
      const d = r.int(3, 7);
      const key = `${c} × 10${sup(d + 1)} CFU/mL`;
      return {
        prompt: `A bacterial culture is serially diluted. A volume of 0.1 mL from the tube with a total dilution of 10${sup(-d)} is spread on an agar plate, and ${c} colonies grow. What was the concentration of the original culture?`,
        answer: key,
        wrong: three(
          key,
          [
            `${c} × 10${sup(d)} CFU/mL`,
            `${c} × 10${sup(d - 1)} CFU/mL`,
            `${c} × 10${sup(d + 2)} CFU/mL`,
            `${c} × 10${sup(-(d + 1))} CFU/mL`,
          ],
          r,
        ),
        explanation: `Each colony came from one cell in 0.1 mL, so the tube holds ${c} / 0.1 = ${c * 10} CFU/mL. Undoing the 10${sup(-d)} dilution multiplies by 10${sup(d)}, which gives ${c} × 10${sup(d + 1)} CFU/mL.`,
      };
    },
  },
  {
    id: "stock-dilution",
    skill: U1,
    make: (r) => {
      const C1 = r.pick([10, 20, 50, 100]);
      const C2 = r.pick([1, 2, 4, 5]);
      const V2 = r.pick([50, 100, 200, 250]);
      must(C2 < C1, "target above stock");
      const V1 = (C2 * V2) / C1;
      must(Number.isInteger(V1 * 10), "unclean volume");
      const w = V2 - V1;
      const k = `${clean(V1, 1)} mL of stock and ${clean(w, 1)} mL of water`;
      const swapped = `${clean(w, 1)} mL of stock and ${clean(V1, 1)} mL of water`;
      const noSub = `${clean(V1, 1)} mL of stock and ${V2} mL of water`;
      const sub = (V2 * (C1 - C2)) / C1;
      const wrongSub = `${clean(sub, 1)} mL of stock and ${clean(V2 - sub, 1)} mL of water`;
      const hide = `${clean(V1 * 2, 1)} mL of stock and ${clean(V2 - V1 * 2, 1)} mL of water`;
      return {
        prompt: `A technician has a ${C1} mg/mL stock solution of a dye and needs ${V2} mL of a ${C2} mg/mL solution. How much stock and water should be mixed?`,
        answer: k,
        wrong: three(k, [swapped, noSub, wrongSub, hide], r),
        explanation: `Use C₁V₁ = C₂V₂: V₁ = (${C2})(${V2}) / ${C1} = ${clean(V1, 1)} mL of stock. Water fills the rest of the ${V2} mL, so ${clean(w, 1)} mL is added; adding the full ${V2} mL of water would overshoot the final volume.`,
      };
    },
  },
  {
    id: "percent-mass",
    skill: U2,
    make: (r) => {
      const m0 = r.pick([2.0, 2.5, 4.0, 5.0]);
      const pct = r.pick([-1, 1]) * r.int(4, 24);
      const mf = Math.round(m0 * (1 + pct / 100) * 100) / 100;
      const actual = ((mf - m0) / m0) * 100;
      must(Math.abs(actual - pct) < 1e-6, "pct");
      const sign = (x: number) => (x > 0 ? `+${clean(x, 1)}%` : `−${clean(Math.abs(x), 1)}%`);
      const key = sign(pct);
      return {
        prompt: `A piece of tissue has a mass of ${m0.toFixed(2)} g before it is soaked in a salt solution and ${mf.toFixed(2)} g after it is blotted dry. What is the percent change in mass?`,
        answer: key,
        wrong: three(
          key,
          [
            sign(-pct),
            sign(((mf - m0) / mf) * 100),
            `${mf - m0 > 0 ? "+" : "−"}${clean(Math.abs(mf - m0), 2)} g`,
            sign((mf / m0) * 100),
          ],
          r,
        ),
        explanation: `Percent change is (final − initial) / initial × 100 = (${mf.toFixed(2)} − ${m0.toFixed(2)}) / ${m0.toFixed(2)} × 100 = ${key}. Dividing by the final mass, reporting grams, or flipping the sign gives different results.`,
      };
    },
  },
  {
    id: "logistic-growth",
    skill: U8,
    make: (r) => {
      const rate = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]);
      const K = r.pick([1000, 2000, 5000]);
      const f = r.pick([0.1, 0.2, 0.4, 0.5, 0.6, 0.8]);
      const N = K * f;
      const g = (rate * N * (K - N)) / K;
      must(Math.abs(g - rate * K * f * (1 - f)) < 1e-6, "logistic");
      const key = `${clean(g, 2)} individuals per year`;
      return {
        prompt: `A population of ${commas(N)} deer lives in a habitat with a carrying capacity of ${commas(K)}. The maximum per capita growth rate is ${rate} per year. Using dN/dt = rN(K − N)/K, what is the population growth rate?`,
        answer: key,
        wrong: three(
          key,
          [
            `${clean(rate * N, 2)} individuals per year`,
            `${clean(rate * (K - N), 2)} individuals per year`,
            `${clean((rate * N * N) / K, 2)} individuals per year`,
            `${clean(rate * K, 2)} individuals per year`,
          ],
          r,
        ),
        explanation: `Substitute into the logistic model: ${rate} × ${commas(N)} × (${commas(K)} − ${commas(N)}) / ${commas(K)} = ${clean(g, 2)} individuals per year. Using rN alone ignores the effect of carrying capacity.`,
      };
    },
  },
  {
    id: "energy-levels",
    skill: U8,
    make: (r) => {
      const E = r.pick([20000, 40000, 60000, 80000, 100000]);
      const e = r.pick([5, 10, 15, 20]);
      const level = r.int(2, 4);
      const names = ["", "", "primary consumers", "secondary consumers", "tertiary consumers"];
      const v = E * (e / 100) ** (level - 1);
      must(Math.abs(v - E * Math.pow(e / 100, level - 1)) < 1e-6, "energy");
      const key = `${commas(Math.round(v * 100) / 100)} kcal`;
      return {
        prompt: `Producers in a lake store ${commas(E)} kcal of energy per year. About ${e}% of the energy at one trophic level is stored at the next. How much energy is stored in the ${names[level]}?`,
        answer: key,
        wrong: three(
          key,
          [
            `${commas(Math.round(E * (e / 100) ** level * 100) / 100)} kcal`,
            `${commas(Math.round(E * (e / 100) ** (level - 2) * 100) / 100)} kcal`,
            `${commas(Math.round(E * (e / 100) * (level - 1) * 100) / 100)} kcal`,
            `${commas(Math.round(E * (1 - e / 100) ** (level - 1) * 100) / 100)} kcal`,
          ],
          r,
        ),
        explanation: `The ${names[level]} are ${level - 1} transfer${level === 2 ? "" : "s"} above the producers, so the energy is ${commas(E)} × ${e / 100}^${level - 1} = ${key}. Multiplying by the percentage instead of raising it to a power undercounts the loss.`,
      };
    },
  },
  {
    id: "mark-recapture",
    skill: U8,
    make: (r) => {
      const M = r.pick([20, 30, 40, 50, 60, 80]);
      const R = r.pick([4, 5, 6, 8, 10, 12]);
      const kk = r.int(3, 12);
      const C = R * kk;
      const N = M * kk;
      must(Math.abs(N - (M * C) / R) < 1e-9, "LP");
      const key = commas(N);
      const species = r.pick(["turtles", "mice", "beetles", "frogs", "crabs"]);
      return {
        prompt: `Researchers mark ${M} ${species} and release them. A week later they capture ${C} ${species}, and ${R} of them are marked. Using the mark-recapture method, what is the estimated population size?`,
        answer: key,
        wrong: three(
          key,
          [
            commas(M + C - R),
            commas((M * R) / C),
            commas((M + C) / R),
            commas(C * R),
          ],
          r,
        ),
        explanation: `The marked fraction in the second sample (${R}/${C}) estimates the marked fraction of the population (${M}/N), so N = (${M} × ${C}) / ${R} = ${key}. Adding or inverting the numbers does not follow that proportion.`,
      };
    },
  },
  {
    id: "map-units",
    skill: U5,
    make: (r) => {
      const N = r.pick([500, 1000, 2000]);
      const pct = r.int(4, 30);
      const rec = (pct * N) / 100;
      const rec1 = Math.floor(rec / 2) + r.int(0, 1);
      const rec2 = rec - rec1;
      const par = N - rec;
      const p1 = Math.ceil(par / 2) + r.int(0, 3);
      const p2 = par - p1;
      must(p1 + p2 + rec1 + rec2 === N, "total");
      const key = `${pct} map units`;
      return {
        prompt: `A testcross of AaBb × aabb gives ${p1} AB, ${p2} ab, ${rec1} Ab and ${rec2} aB offspring. What is the distance between the two genes, in map units?`,
        answer: key,
        wrong: three(
          key,
          [
            `${100 - pct} map units`,
            `${clean(pct / 2, 1)} map units`,
            `${clean((rec / par) * 100, 1)} map units`,
            `${pct * 2} map units`,
          ],
          r,
        ),
        explanation: `Recombinants are the Ab and aB classes: ${rec1} + ${rec2} = ${rec} of ${N}, which is ${pct}%. One map unit equals 1% recombination, so the genes are ${pct} map units apart; the nonrecombinant percentage is ${100 - pct}%.`,
      };
    },
  },
  {
    id: "gross-production",
    skill: U3,
    make: (r) => {
      const h = r.pick([2, 4, 5]);
      const net = r.int(1, 5);
      const resp = r.int(1, 4);
      const x = net * h;
      const y = resp * h;
      const key = `${net + resp} mg O₂/L per hour`;
      return {
        prompt: `A sealed bottle containing algae is placed in light for ${h} hours, and the dissolved O₂ rises by ${x} mg/L. An identical bottle kept in the dark for ${h} hours loses ${y} mg/L of O₂. What is the rate of gross primary production?`,
        answer: key,
        wrong: three(
          key,
          [
            `${net} mg O₂/L per hour`,
            `${resp} mg O₂/L per hour`,
            `${Math.abs(net - resp)} mg O₂/L per hour`,
            `${x + y} mg O₂/L per hour`,
          ],
          r,
        ),
        explanation: `The light bottle gives net production of ${x}/${h} = ${net} mg/L per hour, and the dark bottle shows respiration of ${y}/${h} = ${resp}. Gross production is net production plus respiration, so ${net + resp} mg/L per hour.`,
      };
    },
  },
  {
    id: "trihybrid-prob",
    skill: U5,
    make: (r) => {
      const traits: [string, string][] = [
        ["tall", "dwarf"],
        ["round seeds", "wrinkled seeds"],
        ["yellow seeds", "green seeds"],
        ["purple flowers", "white flowers"],
        ["axial flowers", "terminal flowers"],
        ["green pods", "yellow pods"],
      ];
      const pick = r.shuffle(traits).slice(0, 3);
      const bits = [r.int(0, 1), r.int(0, 1), r.int(0, 1)];
      const dominant = bits.reduce((s, b) => s + b, 0);
      const num = 3 ** dominant;
      const key = frac(num, 64);
      const cases = pick.map((t, i) => t[bits[i]! ? 0 : 1]);
      const all = ["27/64", "9/64", "3/64", "1/64", "1/8", "3/8", "9/16", "3/16"];
      return {
        prompt: `Two pea plants that are heterozygous for three independently assorting genes (AaBbCc × AaBbCc) are crossed. The dominant traits are ${pick.map((t) => t[0]).join(", ")}. What is the probability that an offspring has the phenotype ${cases.join(", ")}?`,
        answer: key,
        wrong: three(key, all.map((a) => frac(Number(a.split("/")[0]), Number(a.split("/")[1]))), r),
        explanation: `For each gene, the dominant phenotype has probability 3/4 and the recessive phenotype 1/4. With ${dominant} dominant and ${3 - dominant} recessive traits, the product is (3/4)^${dominant} × (1/4)^${3 - dominant} = ${key}.`,
      };
    },
  },
  {
    id: "carrier-children",
    skill: U5,
    make: (r) => {
      const n = r.int(2, 5);
      const k = r.int(1, n);
      const comb = (a: number, b: number): number => (b === 0 || b === a ? 1 : comb(a - 1, b - 1) + comb(a - 1, b));
      const num = comb(n, k) * 3 ** (n - k);
      const den = 4 ** n;
      const key = frac(num, den);
      const cond = r.pick([
        "cystic fibrosis",
        "phenylketonuria",
        "Tay-Sachs disease",
        "sickle cell disease",
        "albinism",
        "Hurler syndrome",
        "galactosemia",
        "Gaucher disease",
        "spinal muscular atrophy",
        "congenital deafness",
        "hemochromatosis",
      ]);
      const alt = [
        frac(1, 4 ** k),
        frac(comb(n, k), den),
        frac(k, n),
        frac(3 ** (n - k), den),
        frac(comb(n, k) * 3 ** k, den),
      ];
      return {
        prompt: `Two parents who are both carriers of the autosomal recessive allele for ${cond} plan to have ${n} children. What is the probability that exactly ${k} of the ${n} children will be affected?`,
        answer: key,
        wrong: three(key, alt, r),
        explanation: `Each child is affected with probability 1/4 and unaffected with 3/4. The number of ways to choose ${k} affected children is ${comb(n, k)}, so the probability is ${comb(n, k)} × (1/4)^${k} × (3/4)^${n - k} = ${key}.`,
      };
    },
  },
];

export const BIOLOGY_MCQ: Pick<ApBank, "mcq" | "mcqTemplates"> = {
  mcq: MCQ.map(balanced),
  mcqTemplates: TEMPLATES,
};
