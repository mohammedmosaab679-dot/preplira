// Original Chemistry items: introduction to chemistry, 29 topics of four rows each.
// "@id" at the start of a prompt attaches a data table from CHEMISTRY_TABLES.
export const CHEMISTRY_TABLES = `
c1;Heating a solid sample at a steady rate;Time (min)~Temperature (°C)~State;0~20~solid;4~80~solid;8~80~solid and liquid;12~80~solid and liquid;16~110~liquid
c2;Solubility in 100 g of water;Temperature (°C)~Salt X (g)~Salt Y (g);0~36~13;20~36~32;40~37~64;60~37~110
c3;Volume of gas collected when a metal reacts with acid;Time (s)~Powder (mL)~Solid strip (mL);10~24~8;20~40~15;30~48~21;40~48~26
c4;Properties of four unknown solids;Solid~Melting point (°C)~Conducts as a solid~Conducts in water;P~801~no~yes;Q~1,085~yes~does not dissolve;R~146~no~no;S~3,550~no~does not dissolve
`;
export const CHEMISTRY_A = `
# Reading chemical data
@c1 What is the melting point of the sample, in °C? | 80 | 20 | 110 | 95 | The temperature stays at 80 °C while solid and liquid are both present. | =80
@c2 How many grams of salt Y dissolve in 100 g of water at 40 °C? | 64 | 37 | 32 | 110 | Read across from 40 °C to the salt Y column. | =64
@c3 By how many mL was the powder's gas volume ahead of the strip's at 20 seconds? | 25 | 16 | 27 | 55 | 40 − 15 = 25. | =40-15
@c4 Which solid is most likely a metal? | Q | P | R | S | Only Q conducts electricity as a solid, which is typical of a metal.
# Explaining chemical data
@c1 Why does the temperature stay the same from 4 to 12 minutes? | The energy is separating the particles. | The heater has been switched off. | The sample is losing mass. | The particles have stopped moving. | During melting, added energy overcomes attractions between particles instead of raising the temperature.
@c2 A solution holds 100 g of salt Y in 100 g of water at 60 °C and is cooled to 20 °C. About how many grams of Y come out of solution? | 68 | 32 | 78 | 10 | Only 32 g stays dissolved at 20 °C: 100 − 32 = 68. | =100-32
@c3 Why does the powder react faster than the strip? | It has more surface touching the acid. | It is a different element. | It lowers the temperature. | It has fewer atoms. | More exposed surface means more collisions each second.
@c4 Which solid is most likely an ionic compound? | P | Q | R | S | P has a high melting point and conducts only when dissolved, because its ions are then free to move.
# Using evidence
@c1 In which state are the particles held in fixed positions? | Solid, at 0 minutes | Liquid, at 16 minutes | Both states at 16 minutes | None of the states shown | Particles of a solid vibrate in place.
@c2 Which statement is supported by the data? | Temperature affects salt Y far more than salt X. | Salt X is more soluble than Y at every temperature. | Both salts become less soluble when heated. | Salt Y cannot dissolve at 0 °C. | Y rises from 13 g to 110 g, but X changes by only 1 g.
@c3 Why does the powder's gas volume stop rising after 30 seconds? | One of the reactants has run out. | The gas has turned into a solid. | The powder has become a strip. | The reaction has reversed completely. | No more gas forms once a reactant is used up.
@c4 Solid S is very hard and does not conduct. Which type of solid fits best? | Covalent network | Molecular | Metallic | Ionic | A network of covalent bonds, as in diamond, gives a very high melting point.
# Planning an experiment
A student tests how temperature affects the rate of a reaction. Which variable should the student change? | Temperature | Rate of reaction | Type of reactant | Volume of the container | The independent variable is the one that is changed on purpose.
A student compares two brands of antacid tablets in acid. What must be kept the same? | The amount and strength of the acid | The brand of the tablet | The volume of gas made | The time of the reaction | Everything except the brand should be equal, so that the test is fair.
Why should a measurement be repeated several times? | To reduce the effect of random error | To change the independent variable | To make every result identical | To remove the need for a control | The average of several trials is more reliable than a single one.
Every reading on a balance is 0.5 g too high. What kind of error is this? | Systematic error | Random error | Rounding error | No error | It shifts every result in the same direction, so repeating trials does not remove it.
# Classifying matter
Which of these is a pure compound? | Distilled water | Air | Brass | Orange juice | Water has a fixed composition of two elements joined chemically.
Which of these is a homogeneous mixture? | Salt water | Sand and iron filings | Vegetable soup | Oil and water | Dissolved salt is spread evenly through the water.
A substance cannot be broken into simpler substances by chemical means. What is it? | An element | A compound | A solution | A mixture | Elements contain only one kind of atom.
How does a compound differ from a mixture? | Its elements are in a fixed ratio. | It can be separated by filtering. | It keeps each element's properties. | It can have any composition. | Compounds always have the same proportions by mass.
# Physical and chemical change
Which is a chemical change? | Iron rusting | Ice melting | Sugar dissolving | Glass breaking | Rust is a new substance made from iron and oxygen.
Which observation is the best evidence of a chemical reaction? | A solid forms when two clear solutions are mixed. | A liquid takes the shape of its container. | A metal bends when pushed. | Water boils at 100 °C. | A precipitate is a new substance.
Which is a physical property of copper? | It conducts electricity. | It reacts with nitric acid. | It forms a green coating in moist air. | It combines with chlorine. | Conductivity can be observed without changing copper into another substance.
Which is a chemical property? | Flammability | Density | Boiling point | Color | Flammability describes how a substance reacts with oxygen.
# Separating mixtures
Which method separates sand from salt water? | Filtration | Chromatography | Melting | Condensation | The sand stays on the filter paper, and the solution passes through.
Which property lets distillation separate alcohol from water? | Different boiling points | Different colors | Different masses of the samples | Different magnetism | The liquid with the lower boiling point turns to vapor first.
A student wants to recover solid salt from salt water. What should the student do? | Evaporate the water | Filter the solution | Use a magnet | Shake the solution | The water leaves as vapor, and the salt stays behind.
Ink spreads into bands of color on wet paper. What is this method called? | Chromatography | Distillation | Filtration | Decanting | Different dyes move different distances with the liquid.
# Density
A 54 g piece of metal has a volume of 20 cm³. What is its density, in g/cm³? | 2.7 | 0.37 | 34 | 1,080 | 54 ÷ 20 = 2.7. | =54/20
A stone raises the water level in a cylinder from 30 mL to 42 mL. Its mass is 36 g. What is its density, in g/mL? | 3.0 | 0.86 | 1.2 | 0.33 | The volume is 12 mL, and 36 ÷ 12 = 3.0. | =36/12
Ethanol has a density of 0.79 g/mL. What is the mass of 50 mL of ethanol, in grams? | 39.5 | 63.3 | 50.8 | 15.8 | 0.79 × 50 = 39.5. | =0.79*50
An object with a density of 0.6 g/cm³ is placed in water. What happens? | It floats. | It sinks. | It dissolves. | It stays in the middle. | Its density is less than that of water, 1.0 g/cm³.
# Measurement and significant figures
How many significant figures are in 0.00450 g? | 3 | 2 | 5 | 6 | The zeros in front only place the decimal. The final zero counts. | =3
What is 12.11 + 0.3 + 1.013, rounded to the correct number of decimal places? | 13.4 | 13.423 | 13.42 | 13 | The sum can have only one decimal place, because 0.3 has one. | =Math.round(134.23)/10
Three measurements of a 10.0 g mass are 8.1 g, 8.1 g and 8.2 g. How should they be described? | Precise but not accurate | Accurate but not precise | Both accurate and precise | Neither accurate nor precise | They agree with each other but are far from the true value.
A student measures 19.0 g for a sample whose true mass is 20.0 g. What is the percent error? | 5% | 1% | 95% | 19% | 1.0 ÷ 20.0 = 0.05, which is 5%. | =1/20*100
# Units and conversions
How many milligrams are in 0.25 g? | 250 | 25 | 2,500 | 0.00025 | 0.25 × 1,000 = 250. | =0.25*1000
What is 27 °C in kelvins? | 300 | 246 | 327 | 81 | 27 + 273 = 300. | =27+273
A tablet holds 325 mg of medicine. How many grams are in 4 tablets? | 1.3 | 1,300 | 0.325 | 13 | 4 × 325 = 1,300 mg, which is 1.3 g. | =4*325/1000
How many cubic centimeters are in 0.75 L? | 750 | 75 | 7.5 | 7,500 | 1 L = 1,000 cm³. | =0.75*1000
# Lab safety and equipment
How should acid be diluted? | Add acid slowly to water | Add water quickly to acid | Mix equal amounts at once | Heat the acid before adding water | The larger amount of water takes in the heat that is released.
Which tool delivers an exact volume during a titration? | Burette | Beaker | Funnel | Crucible | A burette has a valve and fine marks.
What is the correct way to smell a chemical? | Wave the vapor toward the nose | Put the nose over the opening | Heat it and breathe in | Taste it first | Wafting keeps the amount breathed in small.
Where should a reaction that gives off a harmful gas be carried out? | In a fume hood | On a low shelf | In a closed cupboard | Next to a heater | A fume hood pulls the gas away from people.
# Atomic structure
An atom has 17 protons, 18 neutrons and 17 electrons. What is its mass number? | 35 | 17 | 34 | 52 | Add protons and neutrons: 17 + 18 = 35. | =17+18
Which particle has almost no mass compared with the others? | Electron | Proton | Neutron | Nucleus | An electron has about 1/1,836 of a proton's mass.
How many electrons does an Al³⁺ ion have? (Aluminum has atomic number 13.) | 10 | 13 | 16 | 3 | Losing 3 electrons leaves 13 − 3 = 10. | =13-3
What determines which element an atom is? | Its number of protons | Its number of neutrons | Its number of electrons | Its mass | The atomic number is the number of protons.
# Isotopes and average mass
How do carbon-12 and carbon-14 differ? | In number of neutrons | In number of protons | In number of electrons | In chemical symbol | Isotopes have the same protons but different neutrons.
An element is 75% atoms of mass 35 and 25% atoms of mass 37. What is its average atomic mass? | 35.5 | 36.0 | 36.5 | 35.0 | 0.75 × 35 + 0.25 × 37 = 35.5. | =0.75*35+0.25*37
An element has two isotopes, of mass 10 and 11. Its average atomic mass is 10.8. What percent of its atoms have mass 11? | 80% | 20% | 50% | 108% | 10 + x = 10.8 gives x = 0.8. | =80
How many neutrons are in an atom of ⁵⁶Fe? (Iron has atomic number 26.) | 30 | 26 | 56 | 82 | 56 − 26 = 30. | =56-26
# Models of the atom
Rutherford fired alpha particles at gold foil, and a few bounced back. What did this show? | Atoms have a small, dense nucleus. | Electrons have a positive charge. | Gold atoms are solid spheres. | Atoms contain no empty space. | Only a tiny, heavy, positive center could turn the particles back.
Who discovered the electron by studying cathode rays? | J. J. Thomson | John Dalton | Niels Bohr | Dmitri Mendeleev | Thomson showed that cathode rays are made of negative particles.
In Bohr's model, what happens when an electron falls to a lower energy level? | Light is given off. | Light is absorbed. | A proton is lost. | The atom splits. | The energy difference leaves as light of a certain color.
Which part of Dalton's theory is now known to be incorrect? | Atoms cannot be divided. | Matter is made of atoms. | Atoms combine in simple ratios. | Compounds contain more than one element. | Atoms contain protons, neutrons and electrons.
# Nuclear change
Which particle is given off when uranium-238 becomes thorium-234? | Alpha particle | Beta particle | Neutron | Gamma ray only | The mass falls by 4 and the atomic number by 2, which is a helium nucleus.
A radioactive sample of 80 g has a half-life of 6 hours. How many grams remain after 18 hours? | 10 | 20 | 40 | 27 | 18 hours is 3 half-lives: 80 → 40 → 20 → 10. | =80/8
What happens to the atomic number when an atom gives off a beta particle? | It rises by 1. | It falls by 1. | It falls by 2. | It does not change. | A neutron becomes a proton and an electron.
What happens in nuclear fusion? | Small nuclei join into a larger one. | A large nucleus splits. | Electrons move between atoms. | Molecules break apart. | Fusion of hydrogen powers the Sun.
# Naming ionic compounds
What is the formula of calcium chloride? | CaCl₂ | CaCl | Ca₂Cl | CaCl₃ | Ca²⁺ needs two Cl⁻ ions to balance the charge.
What is the name of Fe₂O₃? | Iron(III) oxide | Iron(II) oxide | Diiron oxide | Iron(VI) oxide | Three O²⁻ give −6, so each of the two iron ions is +3.
What is the formula of ammonium sulfate? | (NH₄)₂SO₄ | NH₄SO₄ | NH₄(SO₄)₂ | (NH₃)₂SO₄ | Two NH₄⁺ ions balance one SO₄²⁻ ion.
What is the name of NaNO₃? | Sodium nitrate | Sodium nitrite | Sodium nitride | Sodium trioxide | NO₃⁻ is the nitrate ion.
# Naming molecules and acids
What is the name of N₂O₄? | Dinitrogen tetroxide | Nitrogen dioxide | Nitrogen tetroxide | Tetranitrogen dioxide | "Di" means two and "tetra" means four.
What is the formula of phosphorus trichloride? | PCl₃ | P₃Cl | PCl₅ | P₃Cl₃ | "Tri" means three chlorine atoms.
What is the name of HCl dissolved in water? | Hydrochloric acid | Chloric acid | Chlorous acid | Hydrogen chlorate | Acids without oxygen begin with "hydro" and end in "ic."
What is the formula of sulfuric acid? | H₂SO₄ | HSO₄ | H₂SO₃ | H₂S | Two H⁺ ions balance one SO₄²⁻ ion.
# Moles and particles
How many molecules are in 2.0 moles of CO₂? | 1.2 × 10²⁴ | 6.0 × 10²³ | 3.0 × 10²³ | 1.2 × 10²³ | 2.0 × 6.02 × 10²³ = 1.2 × 10²⁴.
How many moles are in 36 g of water? (H₂O = 18 g/mol) | 2.0 | 0.50 | 18 | 648 | 36 ÷ 18 = 2.0. | =36/18
What is the mass of 0.25 mol of CaCO₃, in grams? (CaCO₃ = 100 g/mol) | 25 | 400 | 100 | 2.5 | 0.25 × 100 = 25. | =0.25*100
How many moles of oxygen atoms are in 3 moles of Al₂(SO₄)₃? | 36 | 12 | 9 | 21 | Each formula unit has 12 oxygen atoms: 3 × 12 = 36. | =3*12
# Molar mass and percent composition
What is the molar mass of Mg(OH)₂, in g/mol? (Mg = 24, O = 16, H = 1) | 58 | 41 | 42 | 57 | 24 + 2(16 + 1) = 58. | =24+2*17
What percent of the mass of CH₄ is carbon? (C = 12, H = 1) | 75% | 25% | 20% | 80% | 12 ÷ 16 = 0.75. | =12/16*100
Which compound has the greatest percent of nitrogen by mass? (N = 14, H = 1, O = 16) | NH₃ | NO | NO₂ | N₂O | NH₃ is 14/17, about 82% nitrogen. The others are 64% or less.
How many grams of oxygen are in 88 g of CO₂? (C = 12, O = 16) | 64 | 24 | 32 | 16 | CO₂ is 32/44 oxygen: 88 × 32/44 = 64. | =88*32/44
# Empirical and molecular formulas
A compound contains 40 g of calcium, 12 g of carbon and 48 g of oxygen. What is its empirical formula? (Ca = 40, C = 12, O = 16) | CaCO₃ | CaCO₂ | Ca₂CO₃ | CaC₂O₄ | The moles are 1 : 1 : 3.
What is the empirical formula of C₆H₁₂O₆? | CH₂O | C₆H₁₂O₆ | C₂H₄O₂ | CHO | Divide every subscript by 6.
A compound has the empirical formula CH₂ and a molar mass of 56 g/mol. What is its molecular formula? (C = 12, H = 1) | C₄H₈ | C₂H₄ | C₃H₆ | C₅H₁₀ | CH₂ has a mass of 14, and 56 ÷ 14 = 4.
A 5.0 g hydrate is heated until 3.2 g of dry salt remains. What percent of the hydrate was water? | 36% | 64% | 18% | 56% | 1.8 ÷ 5.0 = 0.36. | =(5-3.2)/5*100
# Balancing equations
When C₃H₈ + O₂ → CO₂ + H₂O is balanced with the smallest whole numbers, what is the coefficient of O₂? | 5 | 3 | 4 | 10 | 3 CO₂ and 4 H₂O hold 10 oxygen atoms, which is 5 O₂. | =10/2
When Al + O₂ → Al₂O₃ is balanced with the smallest whole numbers, what is the sum of all coefficients? | 9 | 5 | 6 | 7 | 4 Al + 3 O₂ → 2 Al₂O₃, and 4 + 3 + 2 = 9. | =4+3+2
Why must a chemical equation be balanced? | Atoms are not created or destroyed. | Molecules are never broken. | Reactions always make gases. | The masses of products are always larger. | The same atoms must appear on both sides.
Which equation is balanced? | 2Na + Cl₂ → 2NaCl | Na + Cl₂ → NaCl | H₂ + O₂ → H₂O | Mg + O₂ → 2MgO | It has 2 Na and 2 Cl on each side.
# Types of reactions
What type of reaction is 2H₂O₂ → 2H₂O + O₂? | Decomposition | Synthesis | Single replacement | Combustion | One compound breaks into simpler substances.
What type of reaction is Zn + CuSO₄ → ZnSO₄ + Cu? | Single replacement | Double replacement | Synthesis | Decomposition | Zinc takes the place of copper.
Which products form when a hydrocarbon burns completely? | Carbon dioxide and water | Carbon and hydrogen | Carbon monoxide and hydrogen | Oxygen and water | With plenty of oxygen, carbon becomes CO₂ and hydrogen becomes H₂O.
What type of reaction is AgNO₃ + NaCl → AgCl + NaNO₃? | Double replacement | Single replacement | Combustion | Synthesis | The two compounds trade ions.
# Mole ratios
In N₂ + 3H₂ → 2NH₃, how many moles of NH₃ form from 6 moles of H₂? (N₂ is in excess.) | 4 | 6 | 9 | 3 | 6 × 2/3 = 4. | =6*2/3
In 2KClO₃ → 2KCl + 3O₂, how many moles of KClO₃ are needed to make 9 moles of O₂? | 6 | 9 | 13.5 | 3 | 9 × 2/3 = 6. | =9*2/3
In 4Fe + 3O₂ → 2Fe₂O₃, how many moles of O₂ react with 8 moles of Fe? | 6 | 3 | 8 | 10.7 | 8 × 3/4 = 6. | =8*3/4
In CH₄ + 2O₂ → CO₂ + 2H₂O, 5 moles of CH₄ burn. How many moles of product molecules form in all? | 15 | 10 | 5 | 20 | Each CH₄ gives 3 product molecules: 5 × 3 = 15. | =5*3
# Mass calculations
In 2H₂ + O₂ → 2H₂O, how many grams of water form from 8 g of H₂? (H₂ = 2, H₂O = 18 g/mol) | 72 | 36 | 144 | 18 | 8 g is 4 mol H₂, which gives 4 mol H₂O: 4 × 18 = 72. | =8/2*18
In 2Mg + O₂ → 2MgO, how many grams of Mg are needed to make 80 g of MgO? (Mg = 24, MgO = 40 g/mol) | 48 | 24 | 96 | 40 | 80 g is 2 mol MgO, which needs 2 mol Mg: 48 g. | =80/40*24
In CaCO₃ → CaO + CO₂, 50 g of CaCO₃ breaks down fully. How many grams of CO₂ form? (CaCO₃ = 100, CO₂ = 44 g/mol) | 22 | 44 | 28 | 88 | 50 g is 0.5 mol, which gives 0.5 × 44 = 22 g. | =50/100*44
A 10 g sample of A reacts fully with 6 g of B to give only C and 9 g of D. What mass of C forms, in grams? | 7 | 16 | 25 | 13 | Mass is conserved: 16 − 9 = 7. | =10+6-9
# Limiting reactants
In 2H₂ + O₂ → 2H₂O, 6 mol of H₂ and 2 mol of O₂ are mixed. How many moles of water can form? | 4 | 6 | 2 | 8 | 2 mol of O₂ needs only 4 mol of H₂, so O₂ runs out first and 4 mol of water form. | =2*2
What does the limiting reactant decide? | The greatest amount of product possible | The color of the product | The speed of the reaction | The temperature of the products | The reaction stops when it is used up.
In N₂ + 3H₂ → 2NH₃, 2 mol of N₂ and 9 mol of H₂ react. How many moles of H₂ are left over? | 3 | 6 | 7 | 0 | 2 mol of N₂ uses 6 mol of H₂, leaving 3. | =9-6
A sandwich needs 2 slices of bread and 3 slices of cheese. With 20 bread slices and 24 cheese slices, how many sandwiches can be made? | 8 | 10 | 22 | 12 | Bread allows 10, but cheese allows only 24 ÷ 3 = 8. | =24/3
# Percent yield
A reaction should make 40 g of product but makes 30 g. What is the percent yield? | 75% | 133% | 25% | 70% | 30 ÷ 40 = 0.75. | =30/40*100
A reaction has a yield of 80%. The theoretical yield is 25 g. How many grams are collected? | 20 | 31 | 5 | 24 | 0.80 × 25 = 20. | =0.8*25
Which could make a percent yield look higher than 100%? | The product was still wet. | Some product was spilled. | The reaction did not finish. | A gas product escaped. | Extra water adds mass that is not product.
At 60% yield, how many grams must the theoretical yield be in order to collect 18 g? | 30 | 10.8 | 78 | 24 | 18 ÷ 0.60 = 30. | =18/0.6
# Conservation of mass
A candle burns in a sealed jar on a balance. What happens to the reading? | It stays the same. | It goes down. | It goes up. | It drops to zero. | No matter can leave the sealed jar.
Steel wool is heated in open air, and its mass increases. Why? | Oxygen joins with the iron. | Iron atoms become larger. | Heat has mass. | Water leaves the wool. | The new oxide contains the iron and oxygen from the air.
When 12 g of carbon burns completely, 44 g of CO₂ forms. How many grams of oxygen are used? | 32 | 56 | 44 | 16 | 44 − 12 = 32. | =44-12
A tablet fizzes in an open cup, and the total mass falls by 0.8 g. What explains this? | A gas escaped. | Atoms were destroyed. | The water froze. | The tablet dissolved. | The missing mass is the gas that left the cup.
# Heat and specific heat
How much heat, in joules, warms 50 g of water by 10 °C? (Specific heat = 4.2 J/g·°C) | 2,100 | 210 | 500 | 21,000 | q = 50 × 4.2 × 10 = 2,100. | =50*4.2*10
Equal masses of metal A (0.4 J/g·°C) and metal B (0.9 J/g·°C) take in the same heat. Which one gets hotter? | Metal A | Metal B | Both rise equally | Neither one changes | A lower specific heat means a larger temperature rise.
A 200 g block takes in 3,600 J and warms by 20 °C. What is its specific heat, in J/g·°C? | 0.90 | 14.4 | 1.1 | 9.0 | 3,600 ÷ (200 × 20) = 0.90. | =3600/(200*20)
A hot coin is dropped in cool water. When does heat stop flowing between them? | When they reach the same temperature | When the coin reaches 0 °C | When the water boils | It never stops | Heat flows from hot to cold until the temperatures are equal.
# Energy in reactions
A cold pack becomes cold when its chemicals mix. What type of process is this? | Endothermic | Exothermic | Nuclear | Combustion | It takes in heat from its surroundings.
In an exothermic reaction, how do the energies compare? | Products have less energy than reactants. | Products have more energy than reactants. | They are equal. | Only the reactants have energy. | The difference is given off as heat.
Breaking a chemical bond always | requires energy. | releases energy. | creates new atoms. | destroys mass. | Energy is needed to pull bonded atoms apart. It is released when bonds form.
Burning 1 mol of CH₄ releases 890 kJ. How many kJ are released by burning 8 g? (CH₄ = 16 g/mol) | 445 | 890 | 1,780 | 111 | 8 g is 0.5 mol: 0.5 × 890 = 445. | =8/16*890
`;
