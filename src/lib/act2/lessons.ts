import type { Act2SubjectId } from "./subjects";

/** Original study notes for the ACT 2 subjects. Loaded only by the study pages. */
export type Act2Lesson = {
  id: string;
  title: string;
  /** What to know, in plain sentences. */
  points: readonly string[];
  example: { question: string; steps: readonly string[]; answer: string };
  mistake: string;
};

export const ACT2_LESSONS: Record<Act2SubjectId, readonly Act2Lesson[]> = {
  math1: [
    {
      id: "equations",
      title: "Linear equations and inequalities",
      points: [
        "Clear parentheses first, then move variable terms to one side and numbers to the other.",
        "When you multiply or divide an inequality by a negative number, turn the sign around.",
        "|x − a| < b means x is within b of a, so a − b < x < a + b.",
        "|x − a| > b splits into two parts: x < a − b or x > a + b.",
      ],
      example: {
        question: "Solve 11 − 3x ≤ 26.",
        steps: ["Subtract 11: −3x ≤ 15.", "Divide by −3 and turn the sign: x ≥ −5."],
        answer: "x ≥ −5",
      },
      mistake: "Forgetting to turn the sign after dividing by a negative number.",
    },
    {
      id: "lines",
      title: "Lines and systems",
      points: [
        "Slope is rise over run: m = (y₂ − y₁)/(x₂ − x₁).",
        "In y = mx + b, m is the slope and b is the y-intercept.",
        "Parallel lines have equal slopes. Perpendicular slopes multiply to −1.",
        "A system has one solution if the lines cross, none if they are parallel, and infinitely many if they are the same line.",
      ],
      example: {
        question: "Find the solution of 2x + y = 13 and x − y = 2.",
        steps: ["Add the equations: 3x = 15, so x = 5.", "Then 5 − y = 2, so y = 3."],
        answer: "(5, 3)",
      },
      mistake: "Mixing up run and rise. The change in y always goes on top.",
    },
    {
      id: "exponents",
      title: "Exponents, radicals and polynomials",
      points: [
        "xᵃ · xᵇ = xᵃ⁺ᵇ, xᵃ/xᵇ = xᵃ⁻ᵇ and (xᵃ)ᵇ = xᵃᵇ.",
        "x⁰ = 1 for x ≠ 0, and x⁻ⁿ = 1/xⁿ.",
        "To simplify a square root, take out the largest perfect square: √72 = √36 · √2 = 6√2.",
        "When you subtract a polynomial, change the sign of every term inside the parentheses.",
      ],
      example: {
        question: "Simplify (5x² + x − 2) − (2x² − 4x + 7).",
        steps: ["Change the signs: 5x² + x − 2 − 2x² + 4x − 7.", "Combine like terms."],
        answer: "3x² + 5x − 9",
      },
      mistake: "Writing (x + 3)² as x² + 9. The middle term 6x is missing.",
    },
    {
      id: "quadratics",
      title: "Factoring and quadratics",
      points: [
        "Always look for a common factor first.",
        "For x² + bx + c, find two numbers that multiply to c and add to b.",
        "a² − b² = (a − b)(a + b).",
        "The discriminant b² − 4ac tells how many real solutions there are: two if positive, one if zero, none if negative.",
        "The vertex of y = ax² + bx + c is at x = −b/(2a).",
      ],
      example: {
        question: "Solve x² − 2x − 24 = 0.",
        steps: ["−6 and 4 multiply to −24 and add to −2.", "(x − 6)(x + 4) = 0."],
        answer: "x = 6 or x = −4",
      },
      mistake: "Reading the factors as the solutions. From (x − 6), the solution is +6.",
    },
    {
      id: "functions",
      title: "Functions, sequences and growth",
      points: [
        "A function gives exactly one output for each input.",
        "The domain is every allowed x. Avoid dividing by zero and square roots of negative numbers.",
        "f(x − 3) moves a graph right 3, and f(x) + 3 moves it up 3.",
        "Linear growth adds the same amount each step. Exponential growth multiplies by the same factor.",
        "An arithmetic sequence has nth term a₁ + (n − 1)d.",
      ],
      example: {
        question: "An arithmetic sequence starts 7, 11, 15. What is the 20th term?",
        steps: ["The common difference is 4.", "7 + 19 × 4 = 83."],
        answer: "83",
      },
      mistake: "Using n instead of n − 1. The first term has no steps added yet.",
    },
    {
      id: "data",
      title: "Ratios, percents, data and probability",
      points: [
        "Percent change = (new − old) ÷ old × 100.",
        "Changes in a row multiply: +20% then −20% is 1.2 × 0.8 = 0.96, a 4% drop.",
        "An extreme value pulls the mean much more than the median.",
        "Probability = favorable outcomes ÷ total outcomes.",
        "For two events in a row, multiply, and check whether the first item was put back.",
      ],
      example: {
        question:
          "A bag has 3 red and 5 blue marbles. Two are drawn without putting one back. What is the chance both are red?",
        steps: ["First red: 3/8. Second red: 2/7.", "3/8 × 2/7 = 6/56."],
        answer: "3/28",
      },
      mistake: "Finding percent change with the new value on the bottom. Use the old value.",
    },
    {
      id: "angles",
      title: "Angles, triangles and similarity",
      points: [
        "The angles of a triangle add to 180°, and an exterior angle equals the sum of the two far interior angles.",
        "The third side of a triangle is longer than the difference of the other two and shorter than their sum.",
        "Congruent triangles can be shown by SSS, SAS, ASA or AAS.",
        "In similar figures, sides scale by k, areas by k² and volumes by k³.",
        "In a right triangle: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.",
      ],
      example: {
        question:
          "Two similar triangles have matching sides of 6 and 9. The smaller has area 20. What is the area of the larger?",
        steps: ["The scale factor is 9/6 = 1.5.", "Area scales by 1.5² = 2.25: 20 × 2.25 = 45."],
        answer: "45",
      },
      mistake: "Scaling an area by the side ratio instead of its square.",
    },
    {
      id: "shapes",
      title: "Circles, polygons, solids and coordinates",
      points: [
        "Arc length and sector area are the same fraction of the circle: angle ÷ 360.",
        "An inscribed angle is half of the arc it cuts off.",
        "Interior angles of an n-sided polygon add to 180(n − 2)°.",
        "(x − h)² + (y − k)² = r² is a circle with center (h, k). Watch the signs.",
        "Reflecting over the y-axis changes the sign of x. A 90° counterclockwise turn sends (x, y) to (−y, x).",
      ],
      example: {
        question: "What is the area of a 60° sector of a circle with radius 12?",
        steps: ["The fraction is 60/360 = 1/6.", "1/6 × π × 144 = 24π."],
        answer: "24π",
      },
      mistake: "Using the diameter where the formula needs the radius.",
    },
  ],
  math2: [
    {
      id: "polynomials",
      title: "Polynomials and rational functions",
      points: [
        "If p(a) = 0, then (x − a) is a factor of p(x).",
        "The remainder when p(x) is divided by (x − a) is p(a).",
        "A rational function has a vertical asymptote where only the bottom is zero, and a hole where a factor cancels.",
        "If the top and bottom have the same degree, the horizontal asymptote is the ratio of the leading coefficients.",
      ],
      example: {
        question: "What is the remainder when x³ − 4x + 1 is divided by x − 2?",
        steps: ["Find p(2): 8 − 8 + 1."],
        answer: "1",
      },
      mistake: "Using p(−2) for division by x − 2.",
    },
    {
      id: "logs",
      title: "Exponentials and logarithms",
      points: [
        "log_b(x) = y means bʸ = x.",
        "log(xy) = log x + log y, log(x/y) = log x − log y and log(xⁿ) = n log x.",
        "To solve for an exponent, take the logarithm of both sides.",
        "Check answers: the input of a logarithm must be positive.",
      ],
      example: {
        question: "Solve log₂(x) + log₂(x − 2) = 3.",
        steps: ["x(x − 2) = 2³ = 8.", "x² − 2x − 8 = 0 gives x = 4 or x = −2.", "Reject −2."],
        answer: "x = 4",
      },
      mistake: "Splitting log(x + y) into log x + log y. That rule is only for products.",
    },
    {
      id: "complex",
      title: "Complex numbers, matrices and vectors",
      points: [
        "i² = −1, and powers of i repeat every four: i, −1, −i, 1.",
        "To divide by a + bi, multiply the top and bottom by a − bi.",
        "The matrix with rows (a, b) and (c, d) has determinant ad − bc.",
        "Two vectors are perpendicular when their dot product is 0.",
      ],
      example: {
        question: "Write (3 + i)(2 − 5i) in the form a + bi.",
        steps: ["6 − 15i + 2i − 5i².", "−5i² = +5, so 6 + 5 − 13i."],
        answer: "11 − 13i",
      },
      mistake: "Leaving i² as it is instead of replacing it with −1.",
    },
    {
      id: "trig",
      title: "Trigonometry",
      points: [
        "π radians = 180°.",
        "On the unit circle, cos θ is the x-coordinate and sin θ is the y-coordinate.",
        "y = a sin(bx) + d has amplitude |a|, period 2π/b and midline y = d.",
        "sin² θ + cos² θ = 1 and tan θ = sin θ/cos θ.",
        "Use the law of sines with a matching angle and side. Use the law of cosines with SAS or SSS.",
      ],
      example: {
        question: "What is the period of y = 3 sin(4x) + 1?",
        steps: ["The period is 2π/b with b = 4."],
        answer: "π/2",
      },
      mistake: "Working in degrees when the problem is in radians.",
    },
    {
      id: "conics",
      title: "Conics, polar and parametric forms",
      points: [
        "Circle: x² and y² have equal coefficients. Ellipse: same sign but different coefficients. Hyperbola: opposite signs.",
        "Complete the square to find a center.",
        "Polar to rectangular: x = r cos θ, y = r sin θ and r² = x² + y².",
        "To remove a parameter, solve one equation for t and put it in the other.",
      ],
      example: {
        question: "Find the center of x² + y² − 6x + 4y = 12.",
        steps: ["(x − 3)² − 9 + (y + 2)² − 4 = 12.", "(x − 3)² + (y + 2)² = 25."],
        answer: "(3, −2)",
      },
      mistake: "Reading the center with the wrong signs.",
    },
    {
      id: "series",
      title: "Sequences, probability and statistics",
      points: [
        "Arithmetic sum: n(first + last)/2.",
        "An infinite geometric series has a sum only if |r| < 1. The sum is a/(1 − r).",
        "Use combinations when order does not matter and permutations when it does.",
        "A z-score tells how many standard deviations a value is from the mean.",
      ],
      example: {
        question: "How many groups of 3 can be chosen from 7 people?",
        steps: ["Order does not matter: 7 × 6 × 5 ÷ (3 × 2 × 1)."],
        answer: "35",
      },
      mistake: "Counting the same group many times by using permutations.",
    },
  ],
  biology: [
    {
      id: "process",
      title: "Scientific process and data",
      points: [
        "The independent variable is what you change. The dependent variable is what you measure.",
        "A control group shows what happens without the treatment.",
        "Large random samples and repeated trials lower the effect of chance.",
        "Two things that change together do not always cause each other.",
        "A theory is a broad explanation supported by a lot of evidence, not a guess.",
      ],
      example: {
        question:
          "A plot of 25 m² holds 40 beetles. About how many beetles live in a 1,000 m² field?",
        steps: ["Density is 40 ÷ 25 = 1.6 per m².", "1.6 × 1,000 = 1,600."],
        answer: "1,600",
      },
      mistake: "Choosing an answer that goes further than the data shown in the table.",
    },
    {
      id: "molecules",
      title: "Molecules of life",
      points: [
        "Carbohydrates give quick energy, lipids store energy and form membranes, proteins do most of the work, and nucleic acids store information.",
        "Water is polar. Hydrogen bonds between its molecules cause cohesion and make ice less dense than water.",
        "Enzymes lower activation energy and are not used up.",
        "High temperature or the wrong pH can change an enzyme's shape and stop it from working.",
      ],
      example: {
        question: "An enzyme works best at 37 °C. Why does it work slowly at 10 °C?",
        steps: [
          "Molecules move slowly in the cold, so they collide less often.",
          "The enzyme is not destroyed. It works again when warmed.",
        ],
        answer: "Fewer collisions between enzyme and substrate",
      },
      mistake: "Saying that cold destroys enzymes. Heat does that. Cold only slows them.",
    },
    {
      id: "cells",
      title: "Cells and membranes",
      points: [
        "Prokaryotes have no nucleus. Eukaryotes have a nucleus and other membrane-bound organelles.",
        "Ribosomes make proteins, the Golgi apparatus ships them, and mitochondria release energy from food.",
        "Plant cells also have a cell wall, chloroplasts and a large central vacuole.",
        "Diffusion and osmosis need no energy. Active transport uses ATP to move substances from low to high concentration.",
        "Water moves toward the side with more dissolved substance.",
      ],
      example: {
        question: "A plant cell is placed in very salty water. What happens?",
        steps: ["There is more solute outside.", "Water leaves the cell by osmosis."],
        answer: "The cell loses water and its membrane pulls away from the wall",
      },
      mistake: "Thinking that only animal cells have mitochondria. Plant cells have them too.",
    },
    {
      id: "energy",
      title: "Photosynthesis and respiration",
      points: [
        "Photosynthesis: carbon dioxide + water + light → glucose + oxygen.",
        "Aerobic respiration: glucose + oxygen → carbon dioxide + water + ATP.",
        "Light reactions happen in the thylakoids and make ATP, NADPH and oxygen. The Calvin cycle happens in the stroma and makes sugar.",
        "Glycolysis happens in the cytoplasm. Most ATP comes from the electron transport chain in the mitochondria.",
        "Fermentation makes a little ATP without oxygen, and forms lactic acid or ethanol.",
      ],
      example: {
        question: "A plant is moved from bright light to darkness. Which process continues?",
        steps: ["Photosynthesis needs light.", "All living cells need ATP day and night."],
        answer: "Cellular respiration",
      },
      mistake: "Saying that plants respire only at night. They respire all the time.",
    },
    {
      id: "dna",
      title: "DNA, proteins and mutations",
      points: [
        "In DNA, A pairs with T and G pairs with C. RNA uses U in place of T.",
        "Transcription makes mRNA in the nucleus. Translation makes protein at a ribosome.",
        "Three mRNA bases make one codon, which codes for one amino acid.",
        "Adding or losing one base shifts the reading of every codon after it.",
        "Cells with the same DNA differ because different genes are active.",
      ],
      example: {
        question: "A template strand of DNA reads G-A-T. What is the mRNA codon?",
        steps: ["G pairs with C, A pairs with U and T pairs with A."],
        answer: "C-U-A",
      },
      mistake: "Writing T in an RNA answer.",
    },
    {
      id: "genetics",
      title: "Cell division and genetics",
      points: [
        "Mitosis makes 2 identical cells. Meiosis makes 4 different cells with half as many chromosomes.",
        "Aa × Aa gives 1 AA : 2 Aa : 1 aa, so 3 of 4 show the dominant trait.",
        "In incomplete dominance the traits blend. In codominance both appear fully.",
        "Males show X-linked recessive traits more often because they have one X.",
        "For independent genes, multiply the separate probabilities.",
      ],
      example: {
        question: "Bb × bb: what fraction of the offspring show the recessive trait?",
        steps: ["Half of the gametes of Bb carry b.", "The other parent always gives b."],
        answer: "1/2",
      },
      mistake: "Thinking that earlier children change the odds for the next child.",
    },
    {
      id: "evolution",
      title: "Evolution and classification",
      points: [
        "Natural selection needs inherited variation, more offspring than can survive, and unequal survival.",
        "Individuals do not evolve. Populations do.",
        "Homologous structures suggest a shared ancestor. Analogous ones only share a function.",
        "Genetic drift is change by chance and matters most in small populations.",
        "In Hardy-Weinberg problems, start with q² (the recessive fraction), then find q and p.",
      ],
      example: {
        question:
          "In a population in equilibrium, 4% show the recessive trait. How many are carriers?",
        steps: ["q² = 0.04, so q = 0.2 and p = 0.8.", "2pq = 2 × 0.8 × 0.2 = 0.32."],
        answer: "32%",
      },
      mistake: "Saying that an organism changes because it needs to.",
    },
    {
      id: "systems",
      title: "Plant and animal systems",
      points: [
        "Xylem carries water up. Phloem carries sugar both ways.",
        "Arteries carry blood away from the heart, and veins bring it back.",
        "Gas exchange happens in the alveoli, and most nutrient absorption happens in the small intestine.",
        "Insulin lowers blood sugar and glucagon raises it. This is negative feedback.",
        "Antibodies fit one antigen. Vaccines leave memory cells.",
      ],
      example: {
        question: "Why does the small intestine absorb nutrients so well?",
        steps: ["Villi fold its lining.", "Folding gives more surface area."],
        answer: "Its villi give it a very large surface",
      },
      mistake:
        "Thinking that every artery carries oxygen-rich blood. The one to the lungs does not.",
    },
    {
      id: "ecology",
      title: "Ecology",
      points: [
        "About 10% of energy passes to the next feeding level. The rest is mostly lost as heat.",
        "Matter is recycled, but energy flows one way.",
        "Carrying capacity is the largest population that an area can support.",
        "Mutualism helps both species, commensalism helps one, and parasitism helps one and harms the other.",
        "Primary succession starts on bare rock. Secondary succession starts with soil.",
      ],
      example: {
        question: "Plants hold 50,000 kJ. About how much reaches secondary consumers?",
        steps: ["Primary consumers: 5,000 kJ.", "Secondary consumers: 500 kJ."],
        answer: "500 kJ",
      },
      mistake: "Counting the producers as the first 10% step. The first step is to the herbivores.",
    },
  ],
  chemistry: [
    {
      id: "matter",
      title: "Matter and measurement",
      points: [
        "Elements and compounds are pure. Mixtures can be separated by physical methods.",
        "A chemical change makes a new substance. A gas, a solid or a lasting color change is a clue.",
        "Density = mass ÷ volume. An object floats if it is less dense than the liquid.",
        "When you add, keep the fewest decimal places. When you multiply, keep the fewest significant figures.",
        "Precise results are close together. Accurate results are close to the true value.",
      ],
      example: {
        question: "A 45 g solid raises water from 20 mL to 38 mL. What is its density?",
        steps: ["Volume is 38 − 20 = 18 mL.", "45 ÷ 18 = 2.5."],
        answer: "2.5 g/mL",
      },
      mistake: "Using the final water level as the volume of the object.",
    },
    {
      id: "atoms",
      title: "Atoms, isotopes and nuclear change",
      points: [
        "Protons identify the element. Protons + neutrons = mass number.",
        "Isotopes have the same protons but different neutrons.",
        "Average atomic mass weights each isotope by how common it is.",
        "Alpha decay lowers the mass by 4 and the atomic number by 2. Beta decay raises the atomic number by 1.",
        "After n half-lives, (1/2)ⁿ of the sample remains.",
      ],
      example: {
        question: "A 64 g sample has a half-life of 3 days. How much is left after 12 days?",
        steps: ["12 ÷ 3 = 4 half-lives.", "64 → 32 → 16 → 8 → 4."],
        answer: "4 g",
      },
      mistake: "Adding electrons to find a positive ion. Positive ions have lost electrons.",
    },
    {
      id: "formulas",
      title: "Formulas, names and moles",
      points: [
        "Ion charges in a formula must add to zero.",
        "Use Roman numerals for metals with more than one charge, and prefixes for two nonmetals.",
        "Moles = mass ÷ molar mass. One mole has 6.02 × 10²³ particles.",
        "For an empirical formula, change grams to moles and divide by the smallest number.",
      ],
      example: {
        question:
          "A compound has 24 g of carbon and 8 g of hydrogen. What is its empirical formula?",
        steps: ["C: 24 ÷ 12 = 2 mol. H: 8 ÷ 1 = 8 mol.", "2 : 8 = 1 : 4."],
        answer: "CH₄",
      },
      mistake: "Comparing grams instead of moles.",
    },
    {
      id: "equations",
      title: "Reactions and stoichiometry",
      points: [
        "Balance with coefficients. Never change the small numbers in a formula.",
        "Path for mass problems: grams → moles → mole ratio → moles → grams.",
        "The limiting reactant is the one that makes the least product.",
        "Percent yield = actual ÷ theoretical × 100.",
      ],
      example: {
        question:
          "2Na + Cl₂ → 2NaCl. How many grams of NaCl form from 46 g of Na? (Na = 23, NaCl = 58.5 g/mol)",
        steps: ["46 ÷ 23 = 2 mol Na, which makes 2 mol NaCl.", "2 × 58.5 = 117."],
        answer: "117 g",
      },
      mistake: "Using the coefficients as a ratio of grams. They are a ratio of moles.",
    },
    {
      id: "periodic",
      title: "Electrons and the periodic table",
      points: [
        "Fill order: 1s, 2s, 2p, 3s, 3p, 4s, 3d. An s holds 2, p holds 6 and d holds 10.",
        "Elements in one group have the same number of valence electrons.",
        "Across a period, atoms get smaller, and ionization energy and electronegativity generally rise.",
        "Down a group, atoms get larger and hold their outer electrons less tightly.",
        "Positive ions are smaller than their atoms, and negative ions are larger.",
      ],
      example: {
        question: "Which is larger, S²⁻ or S?",
        steps: [
          "S²⁻ has two extra electrons.",
          "More repulsion with the same nucleus makes it larger.",
        ],
        answer: "S²⁻",
      },
      mistake: "Thinking that atoms grow across a period because they are heavier.",
    },
    {
      id: "bonding",
      title: "Bonding, shape and forces",
      points: [
        "A metal and a nonmetal usually form ionic bonds. Two nonmetals share electrons.",
        "Shapes: 4 bonds = tetrahedral, 3 bonds + 1 lone pair = trigonal pyramidal, 2 bonds + 2 lone pairs = bent.",
        "A molecule with polar bonds is nonpolar if the pulls cancel, as in CO₂.",
        "Hydrogen bonds need H joined to N, O or F, and they raise the boiling point.",
        "Like dissolves like: polar in polar, nonpolar in nonpolar.",
      ],
      example: {
        question: "Which has the higher boiling point, CH₃OH or C₂H₆?",
        steps: [
          "Their masses are close.",
          "Only CH₃OH has H joined to O, so it forms hydrogen bonds.",
        ],
        answer: "CH₃OH",
      },
      mistake:
        "Thinking that covalent bonds break when water boils. Only the forces between molecules do.",
    },
    {
      id: "gases",
      title: "Gases and changes of state",
      points: [
        "P₁V₁/T₁ = P₂V₂/T₂, with temperature in kelvins.",
        "PV = nRT. At STP, 1 mole of gas fills 22.4 L.",
        "The partial pressures of a mixture add to the total pressure.",
        "During melting or boiling, the temperature stays the same while energy is added.",
        "A real gas acts most like an ideal gas at high temperature and low pressure.",
      ],
      example: {
        question:
          "A gas fills 5.0 L at 27 °C. What volume does it fill at 87 °C and equal pressure?",
        steps: ["Change to kelvins: 300 K and 360 K.", "5.0 × 360/300 = 6.0."],
        answer: "6.0 L",
      },
      mistake: "Putting Celsius temperatures into a gas law.",
    },
    {
      id: "solutions",
      title: "Solutions",
      points: [
        "Molarity = moles of solute ÷ liters of solution.",
        "For dilution, M₁V₁ = M₂V₂. The moles of solute stay the same.",
        "Most solids dissolve better in hot water. Gases dissolve better in cold water.",
        "Dissolved particles lower the freezing point and raise the boiling point.",
        "Sodium, potassium, ammonium and nitrate compounds are soluble.",
      ],
      example: {
        question: "How many mL of 2.0 M acid are needed to make 500 mL of 0.40 M acid?",
        steps: ["2.0 × V = 0.40 × 500.", "V = 200 ÷ 2.0 = 100."],
        answer: "100 mL",
      },
      mistake: "Forgetting to change mL to L in a molarity calculation.",
    },
    {
      id: "rates",
      title: "Energy, rates and equilibrium",
      points: [
        "Exothermic reactions give off heat (ΔH < 0). Endothermic reactions take it in (ΔH > 0).",
        "Reactions go faster with more heat, concentration, surface area or a catalyst.",
        "At equilibrium, forward and reverse rates are equal, not the amounts.",
        "A system shifts to use up what is added and to replace what is removed.",
        "ΔG = ΔH − TΔS. A negative ΔG means the change can happen without added energy.",
      ],
      example: {
        question: "CO + 2H₂ ⇌ CH₃OH (all gases). Which way does higher pressure shift it?",
        steps: [
          "The left side has 3 moles of gas and the right side has 1.",
          "It shifts to fewer moles.",
        ],
        answer: "Toward CH₃OH",
      },
      mistake: "Thinking that a catalyst makes more product. It only gets there faster.",
    },
    {
      id: "acids",
      title: "Acids, bases and redox",
      points: [
        "Acids donate H⁺ and bases accept it.",
        "pH = −log[H⁺]. Each step of 1 is a factor of 10. At 25 °C, pH + pOH = 14.",
        "At neutralization, moles of H⁺ = moles of OH⁻.",
        "A buffer is a weak acid with its salt, or a weak base with its salt.",
        "Oxidation is loss of electrons and reduction is gain. Oxidation happens at the anode.",
      ],
      example: {
        question: "30 mL of 0.20 M HCl neutralizes 40 mL of NaOH. What is the NaOH molarity?",
        steps: ["Moles of HCl: 0.030 × 0.20 = 0.0060.", "0.0060 ÷ 0.040 = 0.15."],
        answer: "0.15 M",
      },
      mistake: "Forgetting that H₂SO₄ gives two H⁺ ions for each molecule.",
    },
  ],
};
