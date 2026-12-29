import type { EstPaper } from "../types";

export const PAPER: EstPaper = {
  subject: "chemistry",
  form: 1,
  passages: [
    {
      id: "atoms",
      title: "Models of the atom",
      intro:
        "Match each contribution to the scientist who made it. A name may be used once, more than once or not at all.",
    },
    {
      id: "shapes",
      title: "Molecular geometry",
      intro:
        "Select the molecular shape around the central atom in each molecule. A shape may be used once, more than once or not at all.",
    },
    {
      id: "organic",
      title: "Organic compounds",
      intro:
        "Identify the class of each compound from its condensed formula. A class may be used once, more than once or not at all.",
    },
    {
      id: "constants",
      title: "Constants in chemical equations",
      intro:
        "Match each description to the conventional symbol for the constant. A symbol may be used once, more than once or not at all.",
    },
    {
      id: "ions",
      title: "Precipitation tests",
      intro:
        "Each cell gives the result of mixing aqueous solutions containing the indicated ions.",
      table: {
        caption: "Visible precipitates",
        headers: ["Ion", "Cl⁻", "SO₄²⁻", "CO₃²⁻", "OH⁻"],
        rows: [
          ["Ba²⁺", "None", "White", "White", "None"],
          ["Pb²⁺", "White", "White", "White", "White"],
          ["Cu²⁺", "None", "None", "Blue-green", "Blue"],
          ["Na⁺", "None", "None", "None", "None"],
        ],
      },
    },
    {
      id: "rates",
      title: "Initial rates",
      intro:
        "The reaction A + 2B → C was studied at one temperature. Assume a single power law fits the concentration range studied.",
      table: {
        caption: "Measurements at the start of each experiment",
        headers: ["Experiment", "[A] (M)", "[B] (M)", "Rate (M/s)"],
        rows: [
          ["1", "0.10", "0.10", "0.0020"],
          ["2", "0.20", "0.10", "0.0040"],
          ["3", "0.20", "0.20", "0.0160"],
        ],
      },
    },
    {
      id: "hydrate",
      title: "Water of hydration",
      intro:
        "Heating blue CuSO₄·xH₂O drives off water, leaving white CuSO₄. The student cools the crucible before each weighing. Molar masses are 160 g/mol for CuSO₄ and 18 g/mol for H₂O.",
      table: {
        caption: "Mass readings",
        headers: ["Crucible", "Mass (g)"],
        rows: [
          ["Empty", "24.50"],
          ["With blue solid", "29.50"],
          ["After first heating", "27.90"],
          ["After second heating", "27.70"],
          ["After third heating", "27.70"],
        ],
      },
    },
    {
      id: "acids",
      title: "Comparing monoprotic acids",
      intro: "A student titrates 25.0 mL of each 0.10 M acid with 0.10 M NaOH at 25 °C.",
      table: {
        caption: "Initial pH and volume of base at equivalence",
        headers: ["Acid", "Initial pH", "NaOH (mL)"],
        rows: [
          ["HNO₃", "1.0", "25.0"],
          ["HF", "2.1", "25.0"],
          ["HOCl", "4.3", "25.0"],
        ],
      },
    },
    {
      id: "vinegar",
      title: "Acetic acid in vinegar",
      intro:
        "Each 10.00 mL sample of vinegar is titrated with 0.400 M NaOH. Acetic acid is the only acid present and reacts with NaOH in a 1:1 mole ratio.",
      table: {
        caption: "Burette readings",
        headers: ["Trial", "Start (mL)", "End (mL)"],
        rows: [
          ["1", "0.00", "21.60"],
          ["2", "0.50", "21.10"],
          ["3", "1.20", "21.78"],
          ["4", "0.75", "21.37"],
        ],
      },
    },
    {
      id: "heating",
      title: "Heating a pure sample",
      intro: "A heater transfers energy to the sample at a constant rate under constant pressure.",
      table: {
        caption: "Observations during heating",
        headers: ["Time (min)", "Temperature (°C)", "State"],
        rows: [
          ["0", "20", "Solid"],
          ["4", "80", "Solid"],
          ["8", "80", "Solid and liquid"],
          ["12", "80", "Solid and liquid"],
          ["16", "110", "Liquid"],
        ],
      },
    },
    {
      id: "dissociation",
      title: "Gas in a sealed flask",
      intro: "Colorless X₂ and brown X reach equilibrium according to X₂(g) ⇌ 2X(g).",
      table: {
        caption: "Equilibrium measurements",
        headers: ["Temperature (K)", "Kc"],
        rows: [
          ["300", "0.010"],
          ["350", "0.20"],
          ["400", "2.5"],
        ],
      },
    },
    {
      id: "fuels",
      title: "Fuel comparison",
      table: {
        caption: "Complete combustion under the same conditions",
        headers: ["Fuel", "Molar mass (g/mol)", "Energy released (kJ/mol)"],
        rows: [
          ["Hydrogen", "2", "286"],
          ["Methanol", "32", "726"],
          ["Propane", "44", "2,220"],
          ["Ethanol", "46", "1,367"],
        ],
      },
    },
    {
      id: "flasks",
      title: "Mass of a volatile liquid",
      intro:
        "A flask with a pinhole cap contains only sample vapor at 100 °C and atmospheric pressure. As it cools, air enters and the vapor condenses. Assume negligible evaporation after cooling and ignore air buoyancy.",
      table: {
        caption: "Recorded measurements",
        headers: ["Quantity", "Reading"],
        rows: [
          ["Flask and cap, empty", "61.32 g"],
          ["Flask, cap and condensate", "61.62 g"],
          ["Flask capacity", "205 mL"],
          ["Atmospheric pressure", "1.00 atm"],
        ],
      },
    },
    {
      id: "photo",
      title: "Light incident on a clean surface",
      table: {
        caption: "Electron emission at equal exposure times",
        headers: ["Wavelength (nm)", "Relative intensity", "Electrons detected"],
        rows: [
          ["620", "1", "0"],
          ["620", "8", "0"],
          ["500", "1", "240"],
          ["500", "2", "480"],
          ["410", "1", "215"],
        ],
      },
    },
  ],
  questions: [
    {
      id: "est-chemistry-1-1",
      part: "a",
      passageId: "atoms",
      domain: "Foundations of Chemistry",
      skill: "Nuclear model",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Interpreted large deflections of alpha particles as evidence for a tiny, positively charged center in the atom.",
      choices: [
        "John Dalton",
        "J. J. Thomson",
        "Ernest Rutherford",
        "Niels Bohr",
        "James Chadwick",
      ],
      answer: 2,
      explanation:
        "Rutherford attributed the rare large deflections to repulsion by a concentrated positive charge. Thomson had spread that charge throughout the atom.",
    },
    {
      id: "est-chemistry-1-2",
      part: "a",
      passageId: "atoms",
      domain: "Foundations of Chemistry",
      skill: "Atomic energy levels",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Explained the hydrogen line spectrum by proposing specific allowed orbits for the electron.",
      choices: [
        "John Dalton",
        "J. J. Thomson",
        "Ernest Rutherford",
        "Niels Bohr",
        "James Chadwick",
      ],
      answer: 3,
      explanation:
        "Bohr linked each spectral line to a transition between allowed energies. Rutherford's nuclear model alone left the line spacing unexplained.",
    },
    {
      id: "est-chemistry-1-3",
      part: "a",
      passageId: "atoms",
      domain: "Foundations of Chemistry",
      skill: "Discovery of subatomic particles",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Identified a neutral particle with nearly the mass of a proton by studying radiation from beryllium.",
      choices: [
        "John Dalton",
        "J. J. Thomson",
        "Ernest Rutherford",
        "Niels Bohr",
        "James Chadwick",
      ],
      answer: 4,
      explanation:
        "Chadwick showed that neutral particles ejected from beryllium could knock protons out of wax. Thomson's cathode rays consisted of much lighter, charged particles.",
    },
    {
      id: "est-chemistry-1-4",
      part: "a",
      passageId: "atoms",
      domain: "Foundations of Chemistry",
      skill: "Cathode rays",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Measured the charge-to-mass ratio of cathode-ray particles and concluded that they were constituents of atoms.",
      choices: [
        "John Dalton",
        "J. J. Thomson",
        "Ernest Rutherford",
        "Niels Bohr",
        "James Chadwick",
      ],
      answer: 1,
      explanation:
        "Thomson found the same negative particles with different electrode materials. Dalton treated atoms as indivisible units.",
    },
    {
      id: "est-chemistry-1-5",
      part: "a",
      passageId: "shapes",
      domain: "Foundations of Chemistry",
      skill: "Shape of a hydride",
      level: "knowledge",
      difficulty: "easy",
      prompt: "The molecular shape of PH₃, with phosphorus at the center",
      choices: ["Trigonal pyramidal", "Linear", "Tetrahedral", "Bent", "Trigonal planar"],
      answer: 0,
      explanation:
        "Phosphorus has three bonds and one lone pair. The lone pair occupies the fourth electron region, so the three hydrogens form a pyramid with phosphorus at its apex.",
    },
    {
      id: "est-chemistry-1-6",
      part: "a",
      passageId: "shapes",
      domain: "Foundations of Chemistry",
      skill: "Geometry of double bonds",
      level: "knowledge",
      difficulty: "easy",
      prompt: "The arrangement of the sulfur atoms about carbon in CS₂",
      choices: ["Trigonal pyramidal", "Linear", "Tetrahedral", "Bent", "Trigonal planar"],
      answer: 1,
      explanation:
        "Each double bond counts as one region of electron density. The two regions point in opposite directions, and carbon has no lone pair to bend the molecule.",
    },
    {
      id: "est-chemistry-1-7",
      part: "a",
      passageId: "shapes",
      domain: "Foundations of Chemistry",
      skill: "Three bonding regions",
      level: "knowledge",
      difficulty: "medium",
      prompt: "The geometry at carbon in methanal, H₂C=O",
      choices: ["Trigonal pyramidal", "Linear", "Tetrahedral", "Bent", "Trigonal planar"],
      answer: 4,
      explanation:
        "Carbon has two single bonds and one double bond, all in the same plane. Counting the two shared pairs in the double bond as separate directions would give four regions.",
    },
    {
      id: "est-chemistry-1-8",
      part: "a",
      passageId: "shapes",
      domain: "Foundations of Chemistry",
      skill: "Lone pairs and molecular shape",
      level: "knowledge",
      difficulty: "easy",
      prompt: "The shape formed by the three nuclei in OF₂",
      choices: ["Trigonal pyramidal", "Linear", "Tetrahedral", "Bent", "Trigonal planar"],
      answer: 3,
      explanation:
        "Oxygen has two bonds and two lone pairs. Its four electron regions are arranged tetrahedrally, but only the two bonds count in naming the bent molecular shape.",
    },
    {
      id: "est-chemistry-1-9",
      part: "a",
      passageId: "organic",
      domain: "Chemical Behavior",
      skill: "Ether group",
      level: "knowledge",
      difficulty: "easy",
      prompt: "CH₃CH₂OCH₃",
      choices: ["Ketone", "Alcohol", "Ether", "Ester", "Aldehyde"],
      answer: 2,
      explanation:
        "The oxygen links two carbon groups through single bonds. An ester would also have a carbonyl group next to that oxygen.",
    },
    {
      id: "est-chemistry-1-10",
      part: "a",
      passageId: "organic",
      domain: "Chemical Behavior",
      skill: "Carbonyl position",
      level: "knowledge",
      difficulty: "easy",
      prompt: "CH₃C(=O)CH₂CH₃",
      choices: ["Ketone", "Alcohol", "Ether", "Ester", "Aldehyde"],
      answer: 0,
      explanation:
        "The carbonyl carbon bonds to two carbon atoms, identifying a ketone. An aldehyde has at least one hydrogen on the carbonyl carbon.",
    },
    {
      id: "est-chemistry-1-11",
      part: "a",
      passageId: "organic",
      domain: "Chemical Behavior",
      skill: "Ester group",
      level: "knowledge",
      difficulty: "medium",
      prompt: "HC(=O)OCH₂CH₃",
      choices: ["Ketone", "Alcohol", "Ether", "Ester", "Aldehyde"],
      answer: 3,
      explanation:
        "The carbonyl carbon is joined directly to an oxygen bearing an ethyl group. That makes this an ester even though the carbonyl carbon also carries hydrogen.",
    },
    {
      id: "est-chemistry-1-12",
      part: "a",
      passageId: "organic",
      domain: "Chemical Behavior",
      skill: "Hydroxyl group",
      level: "knowledge",
      difficulty: "easy",
      prompt: "CH₃CH(OH)CH₃",
      choices: ["Ketone", "Alcohol", "Ether", "Ester", "Aldehyde"],
      answer: 1,
      explanation:
        "The middle carbon bears an –OH group, which makes this an alcohol. A ketone at that position would have a double bond to oxygen.",
    },
    {
      id: "est-chemistry-1-13",
      part: "a",
      passageId: "constants",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Solubility product",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Describes the equilibrium between a sparingly soluble salt and its ions in a saturated solution.",
      choices: ["Ka", "Ksp", "Kw", "Kc", "Kb"],
      answer: 1,
      explanation:
        "Ksp is the product of the equilibrium ion concentrations raised to their stoichiometric powers. Kw refers specifically to the ions formed by water itself.",
    },
    {
      id: "est-chemistry-1-14",
      part: "a",
      passageId: "constants",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Base ionization",
      level: "knowledge",
      difficulty: "medium",
      prompt: "Measures the tendency of a dissolved base to accept a proton from water.",
      choices: ["Ka", "Ksp", "Kw", "Kc", "Kb"],
      answer: 4,
      explanation:
        "Kb describes the formation of a conjugate acid and hydroxide from a base and water. Ka describes proton donation by an acid.",
    },
    {
      id: "est-chemistry-1-15",
      part: "a",
      passageId: "constants",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Concentration equilibrium constant",
      level: "knowledge",
      difficulty: "easy",
      prompt: "For H₂(g) + I₂(g) ⇌ 2HI(g), equals [HI]² divided by [H₂][I₂] at equilibrium.",
      choices: ["Ka", "Ksp", "Kw", "Kc", "Kb"],
      answer: 3,
      explanation:
        "Kc uses equilibrium concentrations, with coefficients as exponents. Despite the hydrogen in HI, this gas reaction involves no proton transfer to water, so Ka does not apply.",
    },
    {
      id: "est-chemistry-1-16",
      part: "a",
      passageId: "constants",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Autoionization of water",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Equals the product of the hydronium and hydroxide concentrations in dilute aqueous solutions at a given temperature.",
      choices: ["Ka", "Ksp", "Kw", "Kc", "Kb"],
      answer: 2,
      explanation:
        "Water transfers a proton between two molecules to form H₃O⁺ and OH⁻. Their concentration product is Kw, even when added acid makes the two concentrations unequal.",
    },
    {
      id: "est-chemistry-1-17",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Isotope abundance",
      level: "application",
      difficulty: "medium",
      prompt:
        "An element has only two isotopes, with masses of 10 u and 11 u. Its mean atomic mass is 10.8 u. What percentage of its atoms have a mass of 11 u?",
      choices: ["20%", "50%", "80%", "90%", "98%"],
      answer: 2,
      check: "(10.8-10)/(11-10)*100",
      explanation:
        "The mean lies 0.8 of the way from 10 to 11, so 80% of the atoms are heavier. The remaining 20% are the lighter isotope.",
    },
    {
      id: "est-chemistry-1-18",
      part: "b",
      domain: "Experimental Chemistry",
      skill: "Accuracy and precision",
      level: "application",
      difficulty: "easy",
      prompt:
        "A student weighs a 10.0 g reference mass three times and records 8.1 g, 8.1 g and 8.2 g. Which description best fits the results?",
      choices: [
        "High precision, low accuracy",
        "Low precision, high accuracy",
        "High precision, high accuracy",
        "Low precision, low accuracy",
        "High precision, unknown accuracy",
      ],
      answer: 0,
      explanation:
        "The readings agree within 0.1 g, so precision is high. The known reference value lets us judge accuracy too. Every reading is nearly 2 g low.",
    },
    {
      id: "est-chemistry-1-19",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Balancing combustion",
      level: "application",
      difficulty: "easy",
      prompt:
        "A hydrocarbon burns completely according to CₓHᵧ + 5O₂ → 3CO₂ + 4H₂O. Which formula balances the equation?",
      choices: ["C₃H₄", "C₃H₆", "C₆H₈", "C₅H₁₀", "C₃H₈"],
      answer: 4,
      explanation:
        "Three CO₂ molecules account for three carbon atoms. Four water molecules supply eight hydrogen atoms, since each contains two. Counting water molecules as hydrogen atoms gives only four.",
    },
    {
      id: "est-chemistry-1-20",
      part: "b",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Rate and equilibrium yield",
      level: "application",
      difficulty: "medium",
      prompt:
        "N₂(g) + 3H₂(g) ⇌ 2NH₃(g) releases heat. At a fixed pressure the equilibrium yield of ammonia is higher at 200 °C than at 450 °C. Why might a factory still choose 450 °C?",
      choices: [
        "Heating increases the equilibrium constant.",
        "Heating speeds up the approach to equilibrium.",
        "Heating suppresses the reverse reaction.",
        "Heating turns the forward reaction endothermic.",
        "Heating raises the gas density at fixed pressure.",
      ],
      answer: 1,
      explanation:
        "At higher temperature more collisions overcome the activation barrier, so production can be faster. The equilibrium constant actually falls as this exothermic reaction is heated.",
    },
    {
      id: "est-chemistry-1-21",
      part: "b",
      domain: "Chemical Behavior",
      skill: "Mixing solutions",
      level: "application",
      difficulty: "medium",
      prompt:
        "A student mixes 100 mL of 0.30 M NaCl with 200 mL of 0.60 M NaCl. Assuming the volumes add, what is the final NaCl concentration?",
      choices: ["0.30 M", "0.40 M", "0.45 M", "0.50 M", "0.90 M"],
      answer: 3,
      check: "(0.100*0.30+0.200*0.60)/0.300",
      explanation:
        "The solutions contribute 0.030 and 0.120 mol. Dividing 0.150 mol by 0.300 L gives 0.50 M. The simple average, 0.45 M, would require equal volumes.",
    },
    {
      id: "est-chemistry-1-22",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Successive ionization energies",
      level: "application",
      difficulty: "medium",
      prompt:
        "The first four successive ionization energies of a main-group element are 578, 1,817, 2,745 and 11,577 kJ/mol. To which group does the element belong?",
      choices: ["1", "2", "13", "14", "15"],
      answer: 2,
      check:
        "(() => { const gaps = [1817-578, 2745-1817, 11577-2745]; const valence = gaps.indexOf(Math.max(...gaps)) + 1; return valence > 2 ? valence + 10 : valence; })()",
      explanation:
        "The large jump comes after three electrons have been removed. The fourth is a core electron, so the atom has three valence electrons and belongs to group 13. Group 14 would show the jump after four.",
    },
    {
      id: "est-chemistry-1-23",
      part: "b",
      passageId: "ions",
      domain: "Experimental Chemistry",
      skill: "Selective precipitation",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "A solution contains both Ba²⁺ and Cu²⁺. Which procedure removes the barium ions as a solid while keeping copper ions in the filtrate?",
      choices: [
        "Add Na₂CO₃ solution and filter.",
        "Add NaCl solution and filter.",
        "Add NaOH solution and filter.",
        "Evaporate the mixture to dryness.",
        "Add Na₂SO₄ solution and filter.",
      ],
      answer: 4,
      explanation:
        "Sulfate precipitates barium while copper stays dissolved. Carbonate would carry both ions into the solid, and hydroxide would remove copper instead.",
    },
    {
      id: "est-chemistry-1-24",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Percent yield",
      level: "application",
      difficulty: "medium",
      prompt:
        "Heating 10.0 g of CaCO₃ produces 4.2 g of CaO by the reaction CaCO₃ → CaO + CO₂. What is the percent yield of CaO? The molar masses of CaCO₃ and CaO are 100 and 56 g/mol, respectively.",
      choices: ["75%", "42%", "56%", "58%", "133%"],
      answer: 0,
      check: "4.2/(10/100*56)*100",
      explanation:
        "The 0.100 mol of carbonate could give 0.100 mol of oxide, or 5.6 g. The yield is 4.2/5.6 × 100 = 75%. Dividing by 10.0 g compares the product with the reactant mass.",
    },
    {
      id: "est-chemistry-1-25",
      part: "b",
      passageId: "rates",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Orders from initial rates",
      level: "reasoning",
      difficulty: "medium",
      prompt: "Which rate law accounts for both changes in the measured initial rate?",
      choices: [
        "Rate = k[A]²[B]",
        "Rate = k[A][B]",
        "Rate = k[A]²[B]²",
        "Rate = k[A][B]²",
        "Rate = k[B]²",
      ],
      answer: 3,
      explanation:
        "Doubling [A] alone doubles the rate in experiments 1 and 2. Doubling [B] alone quadruples it in experiments 2 and 3. A first power of [B] would predict only a doubling.",
    },
    {
      id: "est-chemistry-1-26",
      part: "b",
      passageId: "rates",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Predicting an initial rate",
      level: "application",
      difficulty: "medium",
      prompt:
        "Which pair of initial concentrations should give a rate of 0.0320 M/s at the same temperature?",
      choices: [
        "0.20 M A and 0.40 M B",
        "0.40 M A and 0.20 M B",
        "0.40 M A and 0.10 M B",
        "0.40 M A and 0.40 M B",
        "0.10 M A and 0.20 M B",
      ],
      answer: 1,
      check: "0.20*(0.0320/0.0160)*(0.20/0.20)**2",
      explanation:
        "The target is twice the rate in experiment 3. Experiments 1 and 2 show that doubling [A] alone gives this factor. Doubling [B] alone would multiply the rate by four.",
    },
    {
      id: "est-chemistry-1-27",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Gas pressure and molecular speed",
      level: "application",
      difficulty: "medium",
      prompt:
        "Identical flasks at 300 K contain equal numbers of atoms. One holds helium and the other neon. Treat both as ideal gases. How do their pressures and average atomic speeds compare?",
      choices: [
        "Equal pressures, faster helium",
        "Equal pressures, equal speeds",
        "Higher neon pressure, faster neon",
        "Higher helium pressure, faster helium",
        "Higher neon pressure, equal speeds",
      ],
      answer: 0,
      explanation:
        "Equal particle counts, volumes and temperatures give equal pressures. At the same average kinetic energy, lighter helium atoms move faster. Equal energy does not imply equal speed.",
    },
    {
      id: "est-chemistry-1-28",
      part: "b",
      domain: "Chemical Behavior",
      skill: "Hydrogen bonding in pure liquids",
      level: "application",
      difficulty: "easy",
      prompt:
        "Ethanol, CH₃CH₂OH, boils at 78 °C and dimethyl ether, CH₃OCH₃, at −24 °C under the same pressure. Which difference best accounts for the higher boiling point of ethanol?",
      choices: [
        "Ethanol has a greater molar mass.",
        "Ether lacks lone pairs on oxygen.",
        "Ethanol has stronger C–H bonds.",
        "Ether has no polar covalent bonds.",
        "Ethanol forms hydrogen bonds with itself.",
      ],
      answer: 4,
      explanation:
        "Ethanol has an O–H group that can donate a hydrogen bond to a neighboring oxygen. Ether has lone pairs but lacks an O–H donor. Both compounds have the same molar mass.",
    },
    {
      id: "est-chemistry-1-29",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Limiting reagent by mass",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A vessel holds 5.6 g of N₂ and 1.0 g of H₂. For N₂ + 3H₂ → 2NH₃, what is the theoretical yield of ammonia? Use molar masses of 28, 2 and 17 g/mol for N₂, H₂ and NH₃, respectively.",
      choices: ["3.4 g", "5.7 g", "6.6 g", "6.8 g", "8.5 g"],
      answer: 1,
      check: "Math.min(5.6/28,1/2/3)*2*17",
      explanation:
        "The 0.20 mol of N₂ would need 0.60 mol of H₂, but only 0.50 mol is available. Hydrogen limits the yield to 0.50 × 2/3 × 17 ≈ 5.7 g. The 6.8 g estimate assumes all the nitrogen reacts.",
    },
    {
      id: "est-chemistry-1-30",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Molecular dipoles",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "BF₃ and NF₃ each have three polar bonds to fluorine. BF₃ has zero net dipole, whereas NF₃ has a net dipole. Which feature accounts for this difference?",
      choices: [
        "Boron has a lone pair that bends its bonds.",
        "Nitrogen makes three identical flat bond angles of 120°.",
        "Boron forms one double bond and two single bonds.",
        "Nitrogen has a lone pair that gives NF₃ a pyramidal shape.",
        "Fluorine has fewer lone pairs in BF₃ than in NF₃.",
      ],
      answer: 3,
      explanation:
        "The three B–F dipoles cancel in a symmetric plane. Nitrogen has one lone pair, so its three bonds point out of a plane and their dipoles do not cancel. The central boron has no lone pair.",
    },
    {
      id: "est-chemistry-1-31",
      part: "b",
      domain: "Experimental Chemistry",
      skill: "Separating a solid mixture",
      level: "application",
      difficulty: "medium",
      prompt:
        "A closed apparatus collects iodine vapor on a cold surface when a dry mixture of iodine, sand and sodium chloride is gently warmed. Which sequence recovers all three substances separately?",
      choices: [
        "Dissolve the salt, filter, then dry only the filtrate.",
        "Collect the iodine, add water, then evaporate before filtering.",
        "Collect the iodine, add water, filter, then evaporate the filtrate.",
        "Add water, evaporate it, then collect the iodine and cool.",
        "Collect the iodine, filter the dry solids, then add water.",
      ],
      answer: 2,
      explanation:
        "Iodine sublimes first. Water then dissolves the salt, leaving sand on the filter, and evaporation recovers salt. Evaporating before filtration would mix the salt back into the sand.",
    },
    {
      id: "est-chemistry-1-32",
      part: "b",
      domain: "Chemical Behavior",
      skill: "Oxidation state of nitrogen",
      level: "application",
      difficulty: "medium",
      prompt:
        "In 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O, how does the oxidation number of the nitrogen that becomes NO change?",
      choices: [
        "From +5 to −2",
        "From +2 to +5",
        "From +6 to +2",
        "From +5 to +4",
        "From +5 to +2",
      ],
      answer: 4,
      explanation:
        "In neutral HNO₃, one hydrogen contributes +1 and three oxygens contribute −6, leaving +5 for nitrogen. In NO the oxygen contributes −2, so nitrogen must be +2. Ignoring hydrogen gives an initial value of +6.",
    },
    {
      id: "est-chemistry-1-33",
      part: "b",
      passageId: "hydrate",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Hydrate formula from mass loss",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Assuming only water is lost and the final solid is anhydrous, what is x in CuSO₄·xH₂O?",
      choices: ["2", "5", "6", "9", "10"],
      answer: 1,
      check: "((29.50-27.70)/18)/((27.70-24.50)/160)",
      explanation:
        "The loss of 1.80 g represents 0.100 mol of water. The dry salt weighs 27.70 − 24.50 = 3.20 g, or 0.0200 mol. Dividing gives five waters per formula unit. The first heating alone leaves some water behind.",
    },
    {
      id: "est-chemistry-1-34",
      part: "b",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Equilibrium composition",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A rigid flask initially contains 1.00 M A and no B. For A(g) ⇌ 2B(g), the equilibrium concentration of A is 0.60 M. What is Kc?",
      choices: ["1.07", "0.67", "1.33", "0.27", "0.53"],
      answer: 0,
      check: "(2*(1-0.60))**2/0.60",
      explanation:
        "The loss of 0.40 M A produces 0.80 M B. Thus Kc = [B]²/[A] = 0.80²/0.60 ≈ 1.07. Using 0.40 M for B overlooks the coefficient of two.",
    },
    {
      id: "est-chemistry-1-35",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Isoelectronic radii",
      level: "application",
      difficulty: "medium",
      prompt:
        "Each of S²⁻, Cl⁻, K⁺ and Ca²⁺ has 18 electrons. Which sequence lists the ions in order of decreasing radius?",
      choices: [
        "Ca²⁺, K⁺, Cl⁻, S²⁻",
        "Cl⁻, S²⁻, K⁺, Ca²⁺",
        "S²⁻, Cl⁻, K⁺, Ca²⁺",
        "K⁺, Ca²⁺, S²⁻, Cl⁻",
        "S²⁻, Cl⁻, Ca²⁺, K⁺",
      ],
      answer: 2,
      explanation:
        "With the same electron configuration, more protons pull the cloud closer. Nuclear charge rises from 16 to 17 to 19 to 20, so Ca²⁺ is smaller than K⁺ despite calcium's larger atomic number.",
    },
    {
      id: "est-chemistry-1-36",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Heat per mole of acid",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Mixing 50.0 mL of 1.0 M HCl and 50.0 mL of 1.0 M NaOH raises the temperature of 100 g of solution by 6.8 °C. If the specific heat is 4.18 J/(g·°C) and heat loss is negligible, how much heat is released per mole of HCl consumed?",
      choices: ["2.8 kJ/mol", "28 kJ/mol", "114 kJ/mol", "57 kJ/mol", "5.7 kJ/mol"],
      answer: 3,
      check: "100*4.18*6.8/1000/(0.050*1)",
      explanation:
        "The solution absorbs 100 × 4.18 × 6.8 ≈ 2,842 J. Dividing 2.842 kJ by 0.050 mol of acid gives about 57 kJ/mol. Using the combined moles of acid and base halves the result.",
    },
    {
      id: "est-chemistry-1-37",
      part: "b",
      passageId: "acids",
      domain: "Chemical Behavior",
      skill: "Acid strength and equivalence",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Why do the three samples require equal volumes of NaOH even though their initial pH values differ?",
      choices: [
        "All three acids ionize completely at the start.",
        "Each sample contains the same total moles of ionizable protons.",
        "Each sample has the same initial hydronium concentration.",
        "Only the initially ionized acid reacts with the added base.",
        "The three conjugate bases have equal strengths in water.",
      ],
      answer: 1,
      explanation:
        "Equal volumes and molarities give equal moles of monoprotic acid. As hydroxide consumes hydronium, more weak acid ionizes. Counting only the initial hydronium would underestimate the base needed for HOCl.",
    },
    {
      id: "est-chemistry-1-38",
      part: "b",
      passageId: "vinegar",
      domain: "Experimental Chemistry",
      skill: "Indicator error",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "The equivalence point is near pH 8.7. A student starts below pH 4 and stops when an indicator changes color at pH 4. How will this affect the reported acetic acid concentration?",
      choices: [
        "Too high, because the base volume is too small",
        "Too high, because the base volume is too large",
        "Correct, because the mole ratio stays fixed",
        "Too low, because the base volume is too large",
        "Too low, because the base volume is too small",
      ],
      answer: 4,
      explanation:
        "The pH rises during the titration, so the indicator changes before equivalence. The recorded volume is too small and gives too few moles of acid. The correct mole ratio cannot compensate for an early stop.",
    },
    {
      id: "est-chemistry-1-39",
      part: "b",
      passageId: "vinegar",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Concordant titres",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Using the mean of the three delivered volumes that agree within 0.05 mL, what is the molarity of acetic acid in the vinegar?",
      choices: ["0.194 M", "0.412 M", "0.824 M", "0.834 M", "0.857 M"],
      answer: 2,
      check: "((21.10-0.50)+(21.78-1.20)+(21.37-0.75))/3*0.400/10",
      explanation:
        "Subtracting each start reading gives 21.60, 20.60, 20.58 and 20.62 mL. The last three average 20.60 mL. The acid concentration is 0.400 × 20.60/10.00 = 0.824 M. Including the outlier gives 0.834 M.",
    },
    {
      id: "est-chemistry-1-40",
      part: "b",
      passageId: "heating",
      domain: "Foundations of Chemistry",
      skill: "Energy during melting",
      level: "application",
      difficulty: "easy",
      prompt:
        "What happens to the energy supplied between minutes 4 and 12 while the thermometer reading stays constant?",
      choices: [
        "It increases the potential energy of the particles.",
        "It steadily increases the average kinetic energy.",
        "It raises the melting point of the remaining solid.",
        "It makes the particles settle into more ordered positions.",
        "It escapes entirely to the surroundings as heat.",
      ],
      answer: 0,
      explanation:
        "During melting, energy loosens the attractions holding particles in place. Their potential energy increases. A sustained rise in average kinetic energy would raise the temperature.",
    },
    {
      id: "est-chemistry-1-41",
      part: "b",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Solubility and ion concentrations",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The molar solubility of CaF₂ in pure water at a certain temperature is 2.0 × 10⁻⁴ mol/L. Assuming complete dissociation of the dissolved salt and negligible side reactions, what is Ksp?",
      choices: ["4.0 × 10^-8", "1.6 × 10^-11", "8.0 × 10^-12", "3.2 × 10^-11", "1.6 × 10^-7"],
      answer: 3,
      check: "2e-4*(2*2e-4)**2",
      explanation:
        "Each formula unit gives one Ca²⁺ and two F⁻, so Ksp = [Ca²⁺][F⁻]² = (2.0 × 10⁻⁴)(4.0 × 10⁻⁴)². The factor of two is squared along with the fluoride concentration. Using equal concentrations gives only 8.0 × 10⁻¹².",
    },
    {
      id: "est-chemistry-1-42",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Combustion analysis",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Complete combustion of a hydrocarbon gives 4.4 g of CO₂ and 2.7 g of H₂O. What is its empirical formula? Use 44 g/mol for CO₂ and 18 g/mol for H₂O.",
      choices: ["C₂H₃", "CH₃", "CH₄", "CH₂", "C₂H₆"],
      answer: 1,
      explanation:
        "The products contain 4.4/44 = 0.10 mol of carbon atoms and 2 × 2.7/18 = 0.30 mol of hydrogen atoms. The simplest ratio is 1:3. C₂H₆ has the right proportions but is not reduced.",
    },
    {
      id: "est-chemistry-1-43",
      part: "b",
      domain: "Chemical Behavior",
      skill: "Electron transfer in electrolysis",
      level: "application",
      difficulty: "medium",
      prompt:
        "How many moles of electrons must reach the cathode to produce 54 g of aluminum from Al³⁺ in a molten electrolyte? Assume complete current efficiency and use 27 g/mol for Al.",
      choices: ["6.0 mol", "2.0 mol", "3.0 mol", "9.0 mol", "18 mol"],
      answer: 0,
      check: "54/27*3",
      explanation:
        "The mass corresponds to 2.0 mol of aluminum. Each Al³⁺ gains three electrons, so the total is 6.0 mol of electrons. Three moles would deposit only one mole of metal.",
    },
    {
      id: "est-chemistry-1-44",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Gas pressure on an absolute scale",
      level: "application",
      difficulty: "medium",
      prompt:
        "Air in a tire starts at 17 °C and an absolute pressure of 3.0 atm. After a drive the absolute pressure is 3.3 atm. If volume and amount of air are constant, what is the new temperature to the nearest degree?",
      choices: ["19 °C", "29 °C", "32 °C", "319 °C", "46 °C"],
      answer: 4,
      check: "(17+273.15)*3.3/3-273.15",
      explanation:
        "Pressure scales with absolute temperature. The new temperature is 290 × 3.3/3.0 = 319 K, or about 46 °C. Multiplying 17 °C by the pressure ratio gives 19 °C because it uses the wrong zero.",
    },
    {
      id: "est-chemistry-1-45",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Redox titration stoichiometry",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "In acidic solution, MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. At equivalence, 20.0 mL of 0.0200 M permanganate has reacted with 25.0 mL of iron(II) solution. What was the original Fe²⁺ concentration?",
      choices: ["0.00320 M", "0.0160 M", "0.0800 M", "0.100 M", "0.125 M"],
      answer: 2,
      check: "20*0.0200*5/25",
      explanation:
        "The titrant supplies 0.400 mmol of permanganate, which oxidizes 2.00 mmol of Fe²⁺. Dividing by 25.0 mL gives 0.0800 M. A 1:1 ratio would give only 0.0160 M.",
    },
    {
      id: "est-chemistry-1-46",
      part: "b",
      domain: "Experimental Chemistry",
      skill: "Checking a precipitate mass",
      level: "application",
      difficulty: "easy",
      prompt:
        "A student weighs a freshly filtered precipitate and calculates a yield of 112%. The balance reads correctly. Which step most directly tests whether retained water inflated the yield?",
      choices: [
        "Dry, cool and reweigh to constant mass.",
        "Recalculate using the excess reagent.",
        "Rinse the solid and weigh it immediately.",
        "Repeat the weighing with a larger sample.",
        "Add more precipitating agent and filter again.",
      ],
      answer: 0,
      explanation:
        "Retained water adds to the apparent product mass. Repeating the drying and weighing cycle shows whether that mass falls. Weighing immediately after rinsing leaves the same source of error.",
    },
    {
      id: "est-chemistry-1-47",
      part: "b",
      passageId: "dissociation",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Temperature dependence of equilibrium",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Which conclusion about the dissociation of X₂ follows from the change in Kc as the flask is heated?",
      choices: [
        "It absorbs heat because heating favors X.",
        "It releases heat because heating favors X.",
        "It absorbs heat because heating favors X₂.",
        "It releases heat because heating favors X₂.",
        "It has no heat effect because both rates rise.",
      ],
      answer: 0,
      explanation:
        "Kc rises from 0.010 to 2.5, so higher temperature favors products. The forward reaction therefore takes in heat. Faster collisions alone cannot explain which side is favored.",
    },
    {
      id: "est-chemistry-1-48",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Branching and dispersion forces",
      level: "application",
      difficulty: "medium",
      prompt:
        "Straight-chain pentane boils at 36 °C and compact, nearly spherical neopentane boils at 10 °C. Both have formula C₅H₁₂. What best explains the higher boiling point of straight-chain pentane?",
      choices: [
        "Its molecules have a larger electron count.",
        "Its molecules form more hydrogen bonds.",
        "Its individual carbon bonds take more heat to break.",
        "Its molecules have a much greater molar mass.",
        "Its molecules can touch over a greater surface area.",
      ],
      answer: 4,
      explanation:
        "Long chains can lie alongside each other, allowing stronger dispersion attractions. The two isomers have equal electron counts and molar masses. Boiling separates molecules while their carbon bonds stay intact.",
    },
    {
      id: "est-chemistry-1-49",
      part: "b",
      passageId: "fuels",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Energy transfer efficiency",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A burner consumes 0.46 g of ethanol completely and warms 200 g of water by 12 °C. What percentage of the released energy reaches the water? Use 4.18 J/(g·°C) for the specific heat of water.",
      choices: ["7.3%", "27%", "73%", "100%", "136%"],
      answer: 2,
      check: "200*4.18*12/1000/(0.46/46*1367)*100",
      explanation:
        "The water gains 10.032 kJ. The burner consumes 0.010 mol of ethanol, releasing 13.67 kJ. The fraction reaching the water is 10.032/13.67 ≈ 0.73. The other 27% goes elsewhere.",
    },
    {
      id: "est-chemistry-1-50",
      part: "b",
      domain: "Chemical Behavior",
      skill: "Relative oxidizing strength",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Chlorine added to aqueous NaBr produces orange Br₂. Bromine added to aqueous NaCl produces no detectable Cl₂ under comparable conditions. Which conclusion follows?",
      choices: [
        "Br₂ accepts electrons more readily than Cl₂.",
        "Cl₂ accepts electrons more readily than Br₂.",
        "Na⁺ transfers electrons to dissolved chlorine.",
        "Cl⁻ gives up electrons more readily than Br⁻.",
        "Both halogens oxidize each other equally well.",
      ],
      answer: 1,
      explanation:
        "Chlorine takes electrons from Br⁻ to form Cl⁻ as Br₂ appears. The reverse displacement fails, so Br₂ is the weaker oxidant. Sodium ions are spectators in both tests.",
    },
    {
      id: "est-chemistry-1-51",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Energy from bond strengths",
      level: "application",
      difficulty: "medium",
      prompt:
        "For H₂(g) + Cl₂(g) → 2HCl(g), estimate the net energy change for the reaction as written. Bond energies in kJ/mol are H–H 436, Cl–Cl 243 and H–Cl 431. Use a negative sign for energy released.",
      choices: ["+183 kJ", "−248 kJ", "+248 kJ", "−183 kJ", "−862 kJ"],
      answer: 3,
      check: "436+243-2*431",
      explanation:
        "Breaking the reactant bonds costs 436 + 243 = 679 kJ. Forming two H–Cl bonds releases 862 kJ, giving 679 − 862 = −183 kJ. Counting only one H–Cl bond gives +248 kJ.",
    },
    {
      id: "est-chemistry-1-52",
      part: "b",
      domain: "Chemical Kinetics and Equilibrium",
      skill: "Comparing the reaction quotient with Kc",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "At equilibrium for 2NO₂(g) ⇌ N₂O₄(g), a piston suddenly halves the volume at constant temperature. Immediately after compression, before any reaction occurs, how does Qc compare with Kc, and which gas then increases in amount?",
      choices: [
        "Qc = 2Kc, NO₂ increases",
        "Qc = Kc, neither increases",
        "Qc = 4Kc, NO₂ increases",
        "Qc = Kc/4, N₂O₄ increases",
        "Qc = Kc/2, N₂O₄ increases",
      ],
      answer: 4,
      explanation:
        "Both concentrations double. In [N₂O₄]/[NO₂]² the numerator doubles while the denominator quadruples, giving Kc/2. More N₂O₄ then forms. Counting only the denominator change gives Kc/4.",
    },
    {
      id: "est-chemistry-1-53",
      part: "b",
      domain: "Foundations of Chemistry",
      skill: "Unpaired electrons in ions",
      level: "application",
      difficulty: "medium",
      prompt:
        "A ground-state ion has 13 protons and a charge of +1. How many unpaired electrons does it have?",
      choices: ["0", "1", "2", "3", "4"],
      answer: 0,
      check: "(() => { const electronsIn3s = 13 - 1 - 10; return electronsIn3s === 1 ? 1 : 0; })()",
      explanation:
        "Removing one electron from aluminum leaves 12 electrons, with configuration 1s² 2s² 2p⁶ 3s². Both 3s electrons are paired. The single unpaired 3p electron belongs to the neutral atom.",
    },
    {
      id: "est-chemistry-1-54",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Purity by back titration",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 2.00 g sample of impure MgO reacts with 50.0 mL of 2.00 M HCl. The leftover acid requires 20.0 mL of 1.00 M NaOH for neutralization. Only MgO reacts with the acid, according to MgO + 2HCl → MgCl₂ + H₂O. What percent of the sample is MgO (40.0 g/mol)?",
      choices: ["20%", "40%", "60%", "80%", "100%"],
      answer: 3,
      check: "(0.050*2-0.020*1)/2*40/2*100",
      explanation:
        "The sample consumes 0.100 − 0.020 = 0.080 mol of HCl. That corresponds to 0.040 mol of MgO, or 1.60 g out of 2.00 g. Using the full 0.100 mol ignores the acid left over.",
    },
    {
      id: "est-chemistry-1-55",
      part: "b",
      passageId: "flasks",
      domain: "Experimental Chemistry",
      skill: "Systematic error in vapor measurements",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A student uses M = mRT/(PV) to estimate the molar mass of the vapor. A drop of bath water clings to the outside during the final weighing only. Which pair gives the estimate with the recorded data and the direction of the error? Use R = 0.0821 L·atm/(mol·K).",
      choices: [
        "12 g/mol, too low",
        "45 g/mol, too high",
        "45 g/mol, too low",
        "90 g/mol, too high",
        "12 g/mol, too high",
      ],
      answer: 1,
      check: "(61.62-61.32)*0.0821*(100+273.15)/(1*0.205)",
      explanation:
        "The apparent vapor mass is 0.30 g. Substitution gives 0.30 × 0.0821 × 373/0.205 ≈ 45 g/mol. The drop adds to the mass alone, raising the estimate. Using 100 in place of kelvins gives about 12 g/mol.",
    },
    {
      id: "est-chemistry-1-56",
      part: "b",
      domain: "Chemical Behavior",
      skill: "Particle concentration after dissociation",
      level: "application",
      difficulty: "medium",
      prompt:
        "At the same temperature, which sample has the greatest osmotic pressure against pure water through a membrane permeable only to water? Assume ideal dilute solutions and complete dissociation of the salts.",
      choices: ["0.11 M glucose", "0.055 M NaCl", "0.040 M CaCl₂", "0.025 M K₂SO₄", "Pure water"],
      answer: 2,
      explanation:
        "The solute particle concentrations are 0.11, 0.11, 0.12, 0.075 and 0 mol/L. Calcium chloride gives the most particles and the highest osmotic pressure. Glucose stays intact despite its higher formula concentration.",
    },
    {
      id: "est-chemistry-1-57",
      part: "b",
      passageId: "photo",
      domain: "Foundations of Chemistry",
      skill: "Threshold wavelength",
      level: "application",
      difficulty: "medium",
      prompt:
        "Assume detection is reliable and emission occurs at or below a threshold wavelength. Which interval contains the longest wavelength λ that can eject an electron from this surface?",
      choices: [
        "500 nm ≤ λ < 620 nm",
        "410 nm ≤ λ < 500 nm",
        "620 nm ≤ λ < 700 nm",
        "0 nm < λ < 410 nm",
        "700 nm ≤ λ < 800 nm",
      ],
      answer: 0,
      check: "Math.max(...[620,620,500,500,410].filter((_, i) => [0,0,240,480,215][i] > 0))",
      explanation:
        "The surface emits at 500 nm, so the limit must reach at least that wavelength. Even intense 620 nm light fails, placing the limit below 620 nm. The smaller count at 410 nm does not set the threshold.",
    },
    {
      id: "est-chemistry-1-58",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Gas collection and decomposition",
      level: "application",
      difficulty: "hard",
      prompt:
        "Oxygen from 2KClO₃ → 2KCl + 3O₂ is collected over water at 300 K. The gas occupies 0.750 L at 100 kPa, including 3.6 kPa of water vapor. What mass of KClO₃ decomposed? Use R = 8.31 L·kPa/(mol·K) and 122.5 g/mol for KClO₃.",
      choices: ["1.18 g", "2.46 g", "3.55 g", "5.33 g", "2.37 g"],
      answer: 4,
      check: "(100-3.6)*0.750/(8.31*300)*2/3*122.5",
      explanation:
        "Oxygen accounts for 96.4 kPa, so its amount is 96.4 × 0.750/(8.31 × 300) ≈ 0.0290 mol. Multiplying by 2/3 and then by 122.5 gives 2.37 g. Using the total pressure includes water vapor and gives 2.46 g.",
    },
    {
      id: "est-chemistry-1-59",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Residual ion concentration",
      level: "application",
      difficulty: "hard",
      prompt:
        "A student mixes 60.0 mL of 0.150 M AgNO₃ with 40.0 mL of 0.100 M CaCl₂. Assume Ag⁺ + Cl⁻ → AgCl(s) proceeds to completion and volumes add. What is the concentration of Ag⁺ left in the liquid?",
      choices: ["0.000 M", "0.0500 M", "0.0900 M", "0.0100 M", "0.0167 M"],
      answer: 3,
      check: "(60*0.150-2*40*0.100)/(60+40)",
      explanation:
        "There are 9.00 mmol of Ag⁺ and 8.00 mmol of Cl⁻ because each CaCl₂ supplies two chlorides. The remaining 1.00 mmol of Ag⁺ occupies 100.0 mL, giving 0.0100 M. Counting one chloride per formula unit gives 0.0500 M.",
    },
    {
      id: "est-chemistry-1-60",
      part: "b",
      domain: "Chemical Reactions and Quantitative Chemistry",
      skill: "Composition of two carbonates",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 9.20 g mixture contains only MgCO₃ and CaCO₃. Excess acid releases 4.40 g of CO₂, one mole per mole of either carbonate. What mass of MgCO₃ was present? Molar masses in g/mol are MgCO₃ 84.0, CaCO₃ 100.0 and CO₂ 44.0.",
      choices: ["0.80 g", "4.60 g", "4.20 g", "5.00 g", "8.40 g"],
      answer: 2,
      check: "(4.40/44*100-9.20)/(100-84)*84",
      explanation:
        "The gas represents 0.100 mol of carbonates. Pure CaCO₃ at that amount would weigh 10.0 g. Each mole replaced by MgCO₃ cuts 16.0 g, so the 0.80 g shortfall means 0.050 mol of MgCO₃, or 4.20 g. Equal mole amounts give unequal masses.",
    },
  ],
};
