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
@s1 Some heat escaped from metal 2 while it was carried to the cup. How does this affect the specific heat calculated for it? | The calculated value is too low. | The calculated value is too high. | The calculated value is not changed. | The calculated value becomes negative. | The water warms less than it should, so the metal seems to have given up less heat and to have a smaller specific heat.
@s5 Based on the data, which starting mixture should give a rate of 0.0320 M/s? | 0.40 M A and 0.20 M B | 0.20 M A and 0.40 M B | 0.40 M A and 0.10 M B | 0.40 M A and 0.40 M B | This is twice the rate of experiment 3. Doubling A while keeping B at 0.20 M gives it.
Why should a measurement be repeated several times? | To reduce the effect of random error | To change the independent variable | To make every result identical | To remove the need for a control | The average of several trials is more reliable than a single one.
@s15 Which result would best show that MnO₂ is a catalyst and not a reactant? | The dry powder has the same mass before and after. | The powder can still be seen after 30 minutes. | The solution gives off more gas with more H₂O₂. | The solution becomes warmer during the reaction. | A catalyst is not used up, so its mass should not change. Powder that is merely visible could still have been partly used.
# Classifying matter
@s17 Which observation best shows that sea water is a mixture and not a compound? | Boiling it leaves a solid whose amount differs from sea to sea. | It has a pH above 7 and is clear when it is held up to light. | It contains the elements hydrogen and oxygen in a fixed ratio. | It reacts with silver nitrate solution to give a new solid. | A mixture can be separated by a physical change and can have any proportions. A compound has a fixed composition.
Heating a pure red powder gives a silvery liquid and a gas that makes a glowing splint burst into flame. Neither product can be broken down further by chemical means. What is the red powder? | A compound of two elements | A mixture of two elements | An element with two forms | A mixture of two compounds | Neither product can be broken down chemically, so both are elements. A pure powder that breaks down into two elements is a compound.
A substance cannot be broken into simpler substances by chemical means. What is it? | An element | A compound | A solution | A mixture | Elements contain only one kind of atom.
How does a compound differ from a mixture? | Its elements are in a fixed ratio. | It can be separated by filtering. | It keeps each element's properties. | It can have any composition. | Compounds always have the same proportions by mass.
# Physical and chemical change
Which is a chemical change? | Iron rusting | Ice melting | Sugar dissolving | Glass breaking | Rust is a new substance made from iron and oxygen.
Which observation is the best evidence of a chemical reaction? | A solid forms when two clear solutions are mixed. | A liquid takes the shape of its container. | A metal bends when pushed. | Water boils at 100 °C. | A precipitate is a new substance.
Which is a physical property of copper? | It conducts electricity. | It reacts with nitric acid. | It forms a green coating in moist air. | It combines with chlorine. | Conductivity can be observed without changing copper into another substance.
@s20 The sample is turned into a different compound of iodine and heated to 200 °C. How does its half-life change? | It does not change. | It becomes shorter than 8 days. | It becomes longer than 8 days. | It becomes zero until the sample cools. | Chemical reactions and heating affect electrons, not the nucleus, so the rate of decay stays the same.
# Separating mixtures
@s17 All the water is boiled away from 250 mL of the sea water. What mass of solid is left, in grams? | 8.75 | 35.0 | 8,750 | 140 | 35,000 mg/L × 0.250 L = 8,750 mg = 8.75 g. | =35000*0.25/1000
A solid mixture holds sand, salt and iodine. Iodine turns into a gas when warmed gently. Which order of steps separates all three? | Warm and collect the iodine, add water, filter, evaporate | Add water, filter, evaporate, then add water again | Filter, warm and collect the iodine, then evaporate | Evaporate, add water, then warm and collect the iodine | Warming removes the iodine. Water dissolves only the salt, a filter holds back the sand, and evaporation leaves the salt.
@s10 Which method would best separate a mixture of hexane and octane? | Heat it slowly and collect the vapor that forms near 69 °C. | Add water, shake it and pour off the layer that forms on top. | Pass it through filter paper and collect the drops below. | Let it stand until the denser liquid sinks to the bottom. | The two liquids mix with each other and have boiling points far apart, so distillation separates them.
@s16 A solution contains both Ba²⁺ and Cu²⁺. What should be done first to separate them? | Add Na₂SO₄ solution and filter the mixture | Add Na₂CO₃ solution and filter the mixture | Add NaCl solution and filter the mixture | Boil off the water and collect the solid | Sulfate forms a solid with Ba²⁺ only. After filtering, Cu²⁺ is left in the liquid. Carbonate would remove both ions.
# Density
@s1 The sample of metal 3 raises the water level in a cylinder from 40.0 mL to 44.4 mL. What is its density, in g/cm³? | 11.4 | 1.1 | 0.088 | 12.5 | The volume is 4.4 mL, so the density is 50.0/4.4 = 11.4 g/cm³. | ~=50/4.4
A stone raises the water level in a cylinder from 30 mL to 42 mL. Its mass is 36 g. What is its density, in g/mL? | 3.0 | 0.86 | 1.2 | 0.33 | The volume is 12 mL, and 36 ÷ 12 = 3.0. | =36/12
@s10 A 50.0 mL sample of one of these liquids has a mass of 35.0 g. Which liquid is it? | Octane | Hexane | Ethanol | Water | 35.0/50.0 = 0.70 g/mL, the density of octane.
An object with a density of 0.6 g/cm³ is placed in water. What happens? | It floats. | It sinks. | It dissolves. | It stays in the middle. | Its density is less than that of water, 1.0 g/cm³.
# Measurement and significant figures
How many significant figures are in 0.00450 g? | 3 | 2 | 5 | 6 | The zeros in front only place the decimal. The final zero counts. | =3
@s7 What was the purpose of the third heating? | To show that no water was left in the solid | To replace the water lost in the second heating | To find the melting point of the white solid | To correct the mass of the empty crucible | The mass did not change between the second and third heatings, so all of the water had already been driven off.
Three measurements of a 10.0 g mass are 8.1 g, 8.1 g and 8.2 g. How should they be described? | Precise but not accurate | Accurate but not precise | Both accurate and precise | Neither accurate nor precise | They agree with each other but are far from the true value.
A student measures 19.0 g for a sample whose true mass is 20.0 g. What is the percent error? | 5% | 1% | 95% | 19% | 1.0 ÷ 20.0 = 0.05, which is 5%. | =1/20*100
# Units and conversions
A patient needs 5.0 mg of a medicine for each kilogram of body mass. The medicine comes as a solution of 25 mg/mL. How many milliliters does a 60 kg patient need? | 12 | 300 | 7.5 | 0.083 | 60 × 5.0 = 300 mg, and 300/25 = 12 mL. | =60*5/25
A car uses 6.0 L of gasoline for each 100 km. The density of gasoline is 0.75 g/mL. What mass of gasoline does the car use in 250 km, in kilograms? | 11 | 15 | 4.5 | 20 | 6.0 × 2.5 = 15 L, or 15,000 mL. 15,000 × 0.75 = 11,250 g, about 11 kg. | ~=6*2.5*0.75
A tablet holds 325 mg of medicine. How many grams are in 4 tablets? | 1.3 | 1,300 | 0.325 | 13 | 4 × 325 = 1,300 mg, which is 1.3 g. | =4*325/1000
@s20 The sample may be thrown away once its rate falls to 5 counts per second. After how many weeks is this? | 8 | 7 | 56 | 4 | 640/5 = 128 = 2⁷, so seven half-lives must pass: 56 days, or 8 weeks. | =Math.log2(640/5)*8/7
# Lab safety and equipment
How should acid be diluted? | Add acid slowly to water | Add water quickly to acid | Mix equal amounts at once | Heat the acid before adding water | The larger amount of water takes in the heat that is released.
Which tool delivers an exact volume during a titration? | Burette | Beaker | Funnel | Crucible | A burette has a valve and fine marks.
What is the correct way to smell a chemical? | Wave the vapor toward the nose | Put the nose over the opening | Heat it and breathe in | Taste it first | Wafting keeps the amount breathed in small.
Where should a reaction that gives off a harmful gas be carried out? | In a fume hood | On a low shelf | In a closed cupboard | Next to a heater | A fume hood pulls the gas away from people.
# Atomic structure
An atom has 17 protons, 18 neutrons and 17 electrons. What is its mass number? | 35 | 17 | 34 | 52 | Add protons and neutrons: 17 + 18 = 35. | =17+18
Atom 1 has 26 protons and 30 neutrons. Atom 2 has 26 protons and 28 neutrons. Atom 3 has 27 protons and 29 neutrons. Which statement is correct? | Atoms 1 and 2 are the same element, and atoms 1 and 3 have the same mass number. | Atoms 1 and 3 are the same element, and atoms 1 and 2 have the same mass number. | Atoms 1 and 2 are the same element, and atoms 2 and 3 have the same mass number. | The three atoms are different elements, and no two have the same mass number. | The number of protons sets the element: 26 in atoms 1 and 2. Mass numbers are 56, 54 and 56.
How many electrons does an Al³⁺ ion have? (Aluminum has atomic number 13.) | 10 | 13 | 16 | 3 | Losing 3 electrons leaves 13 − 3 = 10. | =13-3
@s20 What are the numbers of protons and neutrons in the atom that forms when an iodine-131 atom gives off a beta particle? | 54 protons and 77 neutrons | 52 protons and 79 neutrons | 53 protons and 77 neutrons | 54 protons and 78 neutrons | Iodine-131 has 53 protons and 78 neutrons. In beta decay, one neutron becomes a proton.
# Isotopes and average mass
Chlorine has two isotopes, of mass 35 and 37. A machine that measures the mass of Cl₂ molecules finds three peaks, at 70, 72 and 74. Why is there a peak at 72? | Some molecules have one atom of each isotope. | Some molecules have gained two extra electrons. | Some atoms of chlorine have a mass of exactly 36. | Some molecules have joined with a hydrogen molecule. | 35 + 37 = 72. The peaks at 70 and 74 come from molecules with two atoms of the same isotope.
An element is 75% atoms of mass 35 and 25% atoms of mass 37. What is its average atomic mass? | 35.5 | 36.0 | 36.5 | 35.0 | 0.75 × 35 + 0.25 × 37 = 35.5. | =0.75*35+0.25*37
An element has two isotopes, of mass 10 and 11. Its average atomic mass is 10.8. What percent of its atoms have mass 11? | 80% | 20% | 50% | 108% | 10 + x = 10.8 gives x = 0.8. | =80
A sample of an element is 79% atoms of mass 24, 10% atoms of mass 25 and 11% atoms of mass 26. What is the average atomic mass? | 24.3 | 25.0 | 24.0 | 25.3 | 0.79 × 24 + 0.10 × 25 + 0.11 × 26 = 24.32. | ~=0.79*24+0.1*25+0.11*26
# Models of the atom
Rutherford fired alpha particles at gold foil, and a few bounced back. What did this show? | Atoms have a small, dense nucleus. | Electrons have a positive charge. | Gold atoms are solid spheres. | Atoms contain no empty space. | Only a tiny, heavy, positive center could turn the particles back.
Cathode rays made with electrodes of different metals all bend toward a positive plate and all have the same charge-to-mass ratio. What do these results best support? | All atoms contain the same negative particles. | Each metal is made of its own kind of negative particle. | Atoms have a small, dense nucleus with a positive charge. | Electrons move only in orbits with fixed amounts of energy. | The rays are negative and identical for every metal, so the particle, the electron, is part of all atoms.
In Bohr's model, what happens when an electron falls to a lower energy level? | Light is given off. | Light is absorbed. | A proton is lost. | The atom splits. | The energy difference leaves as light of a certain color.
Which part of Dalton's theory is now known to be incorrect? | Atoms cannot be divided. | Matter is made of atoms. | Atoms combine in simple ratios. | Compounds contain more than one element. | Atoms contain protons, neutrons and electrons.
# Nuclear change
A detector near a sample reads 820 counts per minute. With paper in the way it reads 310, with 3 mm of aluminum 308, and with thick lead 40. Which kinds of radiation does the sample give off? | Alpha and gamma | Alpha and beta | Beta and gamma | Only alpha | Paper stops alpha particles, so the count falls. Aluminum, which stops beta particles, changes nothing more. Lead then stops most of the gamma rays.
A radioactive sample of 80 g has a half-life of 6 hours. How many grams remain after 18 hours? | 10 | 20 | 40 | 27 | 18 hours is 3 half-lives: 80 → 40 → 20 → 10. | =80/8
Uranium-238 gives off one alpha particle, and the nuclei that follow give off two beta particles, one after the other. Which atom is left? (Uranium has atomic number 92.) | Uranium-234 | Thorium-234 | Plutonium-238 | Radium-234 | Alpha decay lowers the mass number by 4 and the atomic number by 2. Each beta decay raises the atomic number by 1, back to 92.
@s20 What will the count rate be after 40 days, in counts per second? | 20 | 40 | 0 | 16 | The rate halves every 8 days. After 40 days, five half-lives have passed: 640/32 = 20. | =640/2**5
# Naming ionic compounds
What is the formula of calcium chloride? | CaCl₂ | CaCl | Ca₂Cl | CaCl₃ | Ca²⁺ needs two Cl⁻ ions to balance the charge.
What is the name of Fe₂O₃? | Iron(III) oxide | Iron(II) oxide | Diiron oxide | Iron(VI) oxide | Three O²⁻ give −6, so each of the two iron ions is +3.
What is the formula of ammonium sulfate? | (NH₄)₂SO₄ | NH₄SO₄ | NH₄(SO₄)₂ | (NH₃)₂SO₄ | Two NH₄⁺ ions balance one SO₄²⁻ ion.
@s16 What is the formula of the blue solid in the table? | Cu(OH)₂ | CuOH | Cu₂OH | CuCO₃ | One Cu²⁺ ion needs two OH⁻ ions to balance its charge.
# Naming molecules and acids
What is the name of N₂O₄? | Dinitrogen tetroxide | Nitrogen dioxide | Nitrogen tetroxide | Tetranitrogen dioxide | "Di" means two and "tetra" means four.
What is the formula of phosphorus trichloride? | PCl₃ | P₃Cl | PCl₅ | P₃Cl₃ | "Tri" means three chlorine atoms.
What is the name of HCl dissolved in water? | Hydrochloric acid | Chloric acid | Chlorous acid | Hydrogen chlorate | Acids without oxygen begin with "hydro" and end in "ic."
What is the formula of sulfuric acid? | H₂SO₄ | HSO₄ | H₂SO₃ | H₂S | Two H⁺ ions balance one SO₄²⁻ ion.
# Moles and particles
A 0.50 mol sample of an element has a mass of 28 g. How many atoms are in 7.0 g of the element? | 7.5 × 10²² | 1.5 × 10²³ | 3.0 × 10²³ | 1.1 × 10²² | The molar mass is 28/0.50 = 56 g/mol, so 7.0 g is 0.125 mol. 0.125 × 6.0 × 10²³ = 7.5 × 10²².
@s7 How many moles of water were driven off? | 0.100 | 0.089 | 0.011 | 0.178 | 29.50 − 27.70 = 1.80 g, and 1.80/18 = 0.100 mol. | =(29.5-27.7)/18
What is the mass of 0.25 mol of CaCO₃, in grams? (CaCO₃ = 100 g/mol) | 25 | 400 | 100 | 2.5 | 0.25 × 100 = 25. | =0.25*100
How many moles of oxygen atoms are in 3 moles of Al₂(SO₄)₃? | 36 | 12 | 9 | 21 | Each formula unit has 12 oxygen atoms: 3 × 12 = 36. | =3*12
# Molar mass and percent composition
What is the molar mass of Mg(OH)₂, in g/mol? (Mg = 24, O = 16, H = 1) | 58 | 41 | 42 | 57 | 24 + 2(16 + 1) = 58. | =24+2*17
@s7 What percent of the mass of the blue solid is water? | 36% | 6.1% | 56% | 64% | 1.80 g of the 5.00 g sample is water, which is 36%. | =(29.5-27.7)/(29.5-24.5)*100
Which compound has the greatest percent of nitrogen by mass? (N = 14, H = 1, O = 16) | NH₃ | NO | NO₂ | N₂O | NH₃ is 14/17, about 82% nitrogen. The others are 64% or less.
How many grams of oxygen are in 88 g of CO₂? (C = 12, O = 16) | 64 | 24 | 32 | 16 | CO₂ is 32/44 oxygen: 88 × 32/44 = 64. | =88*32/44
# Empirical and molecular formulas
A compound of only carbon and hydrogen burns to give 4.4 g of CO₂ and 2.7 g of H₂O. What is its empirical formula? (CO₂ = 44 g/mol, H₂O = 18 g/mol) | CH₃ | CH₂ | CH₄ | C₂H₃ | There are 0.10 mol of C and 2 × 0.15 = 0.30 mol of H, a ratio of 1 to 3.
@s7 What is the value of x in the formula of the blue solid? | 5 | 2 | 6 | 10 | The dry solid is 3.20 g, or 0.0200 mol. The ratio of water to CuSO₄ is 0.100/0.0200 = 5. | =((29.5-27.7)/18)/((27.7-24.5)/160)
A compound has the empirical formula CH₂ and a molar mass of 56 g/mol. What is its molecular formula? (C = 12, H = 1) | C₄H₈ | C₂H₄ | C₃H₆ | C₅H₁₀ | CH₂ has a mass of 14, and 56 ÷ 14 = 4.
A 5.0 g hydrate is heated until 3.2 g of dry salt remains. What percent of the hydrate was water? | 36% | 64% | 18% | 56% | 1.8 ÷ 5.0 = 0.36. | =(5-3.2)/5*100
# Balancing equations
When C₃H₈ + O₂ → CO₂ + H₂O is balanced with the smallest whole numbers, what is the coefficient of O₂? | 5 | 3 | 4 | 10 | 3 CO₂ and 4 H₂O hold 10 oxygen atoms, which is 5 O₂. | =10/2
When Al + O₂ → Al₂O₃ is balanced with the smallest whole numbers, what is the sum of all coefficients? | 9 | 5 | 6 | 7 | 4 Al + 3 O₂ → 2 Al₂O₃, and 4 + 3 + 2 = 9. | =4+3+2
NH₃ burns in oxygen to form NO and H₂O. When the equation is balanced with the smallest whole numbers, how many moles of O₂ react with 8 moles of NH₃? | 10 | 5 | 8 | 12 | 4NH₃ + 5O₂ → 4NO + 6H₂O, so 8 moles of NH₃ need 8 × 5/4 = 10 moles of O₂. | =8*5/4
A hydrocarbon burns completely in oxygen: CₓHᵧ + 5O₂ → 3CO₂ + 4H₂O. What is the formula of the hydrocarbon? | C₃H₈ | C₃H₄ | C₃H₆ | C₆H₈ | There are 3 C and 8 H atoms on the right. The oxygen atoms, 10 on each side, are balanced too.
# Types of reactions
What type of reaction is 2H₂O₂ → 2H₂O + O₂? | Decomposition | Synthesis | Single replacement | Combustion | One compound breaks into simpler substances.
What type of reaction is Zn + CuSO₄ → ZnSO₄ + Cu? | Single replacement | Double replacement | Synthesis | Decomposition | Zinc takes the place of copper.
@s12 What forms when W reacts with hydrochloric acid? | WCl₂ and hydrogen gas | WCl and chlorine gas | WCl₂ and oxygen gas | WCl₂ and water | W replaces hydrogen in a single replacement reaction: W + 2HCl → WCl₂ + H₂.
What type of reaction is AgNO₃ + NaCl → AgCl + NaNO₃? | Double replacement | Single replacement | Combustion | Synthesis | The two compounds trade ions.
# Mole ratios
In N₂ + 3H₂ → 2NH₃, how many moles of NH₃ form from 6 moles of H₂? (N₂ is in excess.) | 4 | 6 | 9 | 3 | 6 × 2/3 = 4. | =6*2/3
@f2 Which equation matches the changes in concentration? | A ⇌ 2B | 2A ⇌ B | A ⇌ B | 2A ⇌ 3B | A falls by 0.60 M while B rises by 1.20 M, so two moles of B form for each mole of A.
In 4Fe + 3O₂ → 2Fe₂O₃, how many moles of O₂ react with 8 moles of Fe? | 6 | 3 | 8 | 10.7 | 8 × 3/4 = 6. | =8*3/4
@s15 How many moles of O₂ form in the sample with MnO₂ during the first 20 minutes? | 0.375 | 0.750 | 1.50 | 0.125 | 1.00 − 0.25 = 0.75 mol of H₂O₂ breaks down, and two moles give one mole of O₂: 0.375 mol. | =(1-0.25)/2
# Mass calculations
In 2H₂ + O₂ → 2H₂O, how many grams of water form from 8 g of H₂? (H₂ = 2, H₂O = 18 g/mol) | 72 | 36 | 144 | 18 | 8 g is 4 mol H₂, which gives 4 mol H₂O: 4 × 18 = 72. | =8/2*18
In 2Mg + O₂ → 2MgO, how many grams of Mg are needed to make 80 g of MgO? (Mg = 24, MgO = 40 g/mol) | 48 | 24 | 96 | 40 | 80 g is 2 mol MgO, which needs 2 mol Mg: 48 g. | =80/40*24
In CaCO₃ → CaO + CO₂, 50 g of CaCO₃ breaks down fully. How many grams of CO₂ form? (CaCO₃ = 100, CO₂ = 44 g/mol) | 22 | 44 | 28 | 88 | 50 g is 0.5 mol, which gives 0.5 × 44 = 22 g. | =50/100*44
A 10 g sample of A reacts fully with 6 g of B to give only C and 9 g of D. What mass of C forms, in grams? | 7 | 16 | 25 | 13 | Mass is conserved: 16 − 9 = 7. | =10+6-9
# Limiting reactants
@s3 Why is the volume of hydrogen the same for 0.180 g and 0.240 g of magnesium? | All the acid was used up in both trials. | All the magnesium was used up in both trials. | The magnesium stopped the acid from ionizing. | The extra hydrogen dissolved in the acid that was left. | Beyond 0.180 g, magnesium is in excess and the acid limits how much hydrogen forms.
In N₂ + 3H₂ → 2NH₃, 5.6 g of N₂ is mixed with 1.0 g of H₂. What is the greatest mass of NH₃ that can form, in grams? (N₂ = 28, H₂ = 2, NH₃ = 17 g/mol) | 5.7 | 6.8 | 6.6 | 8.5 | There are 0.20 mol of N₂ and 0.50 mol of H₂. H₂ runs out first and gives 0.50 × 2/3 = 0.333 mol of NH₃, or 5.7 g. | ~=0.5*2/3*17
In N₂ + 3H₂ → 2NH₃, 2 mol of N₂ and 9 mol of H₂ react. How many moles of H₂ are left over? | 3 | 6 | 7 | 0 | 2 mol of N₂ uses 6 mol of H₂, leaving 3. | =9-6
A sandwich needs 2 slices of bread and 3 slices of cheese. With 20 bread slices and 24 cheese slices, how many sandwiches can be made? | 8 | 10 | 22 | 12 | Bread allows 10, but cheese allows only 24 ÷ 3 = 8. | =24/3
# Percent yield
In CaCO₃ → CaO + CO₂, heating 10.0 g of CaCO₃ gives 4.2 g of CaO. What is the percent yield? (CaCO₃ = 100 g/mol, CaO = 56 g/mol) | 75% | 42% | 56% | 58% | 0.100 mol of CaCO₃ could give 5.6 g of CaO, and 4.2/5.6 = 75%. | =4.2/(10/100*56)*100
A reaction has a yield of 80%. The theoretical yield is 25 g. How many grams are collected? | 20 | 31 | 5 | 24 | 0.80 × 25 = 20. | =0.8*25
A student makes a solid by precipitation. The calculated yield is 112%, although the balance is correct. What should the student do next? | Dry the solid again until its mass stays the same | Add more of the limiting reactant and weigh it again | Report 100%, since no yield can be above that | Repeat the calculation with a smaller molar mass | A yield above 100% often means that the solid is still wet. Drying to a constant mass removes the water.
At 60% yield, how many grams must the theoretical yield be in order to collect 18 g? | 30 | 10.8 | 78 | 24 | 18 ÷ 0.60 = 30. | =18/0.6
# Conservation of mass
A candle burns in a sealed jar on a balance. What happens to the reading? | It stays the same. | It goes down. | It goes up. | It drops to zero. | No matter can leave the sealed jar.
Steel wool is heated in open air, and its mass increases. Why? | Oxygen joins with the iron. | Iron atoms become larger. | Heat has mass. | Water leaves the wool. | The new oxide contains the iron and oxygen from the air.
When 12 g of carbon burns completely, 44 g of CO₂ forms. How many grams of oxygen are used? | 32 | 56 | 44 | 16 | 44 − 12 = 32. | =44-12
A tablet fizzes in an open cup, and the total mass falls by 0.8 g. What explains this? | A gas escaped. | Atoms were destroyed. | The water froze. | The tablet dissolved. | The missing mass is the gas that left the cup.
# Heat and specific heat
@s1 What is the specific heat of metal 1, in J/g·°C? | 0.90 | 0.42 | 1.8 | 0.65 | Heat gained by water = 100.0 × 4.18 × 7.8 = 3,260 J. The metal cooled by 72.2 °C, so c = 3,260/(50.0 × 72.2) = 0.90. | ~=(100*4.18*7.8)/(50*72.2)
Equal masses of metal A (0.4 J/g·°C) and metal B (0.9 J/g·°C) take in the same heat. Which one gets hotter? | Metal A | Metal B | Both rise equally | Neither one changes | A lower specific heat means a larger temperature rise.
@f4 What is the specific heat of the liquid, in J/g·°C? | 2.0 | 0.20 | 1.25 | 4.0 | The liquid warms from 60 to 160 °C while 2,000 J is added: 2,000/(10.0 × 100) = 2.0. | =2000/(10*100)
@s14 Burning 0.46 g of ethanol warms 200 g of water by 12 °C. About what percent of the energy released reaches the water? (Specific heat of water = 4.18 J/g·°C) | 73% | 27% | 100% | 7.3% | The water gains 200 × 4.18 × 12 = 10.0 kJ. Burning 0.010 mol releases 13.7 kJ, and 10.0/13.7 = 73%. | ~=200*4.18*12/1000/13.67*100
# Energy in reactions
@f1 What is the energy change of the forward reaction, and what does it mean? | +30 kJ; heat is taken in | −30 kJ; heat is given off | +120 kJ; heat is taken in | −90 kJ; heat is given off | The products are at 70 kJ and the reactants at 40 kJ. The products hold 30 kJ more, so heat is taken in.
When 50.0 mL of 1.0 M HCl is mixed with 50.0 mL of 1.0 M NaOH, the 100 g of solution warms by 6.8 °C. How much heat is released per mole of acid, in kJ? (Specific heat = 4.18 J/g·°C) | 57 | 2.8 | 28 | 114 | q = 100 × 4.18 × 6.8 = 2,840 J from 0.050 mol, which is about 57 kJ/mol. | ~=100*4.18*6.8/1000/0.05
@s9 Which statement best explains the energy change when X₂ becomes 2X? | Energy goes in to break a bond, and no new bond forms. | Energy comes out when a bond breaks, and no new bond forms. | Energy goes in to form a bond that is stronger than the old one. | Energy comes out because two particles hold less than one. | Breaking the bond in X₂ needs energy. Since no new bond forms, none is given back.
@s14 Which fuel releases the most energy per gram? | Hydrogen | Propane | Ethanol | Methanol | Per gram, hydrogen gives about 143 kJ, propane 50, ethanol 30 and methanol 23. Hydrogen is highest, although it releases the least per mole.
`;
