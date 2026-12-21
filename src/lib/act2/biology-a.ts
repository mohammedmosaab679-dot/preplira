// Original Biology items: science practice (11 topics), then biochemistry and cells (19 topics), four rows each.
// "@id" at the start of a prompt attaches a data table from BIOLOGY_TABLES.
export const BIOLOGY_TABLES = `
b1;Bubbles released by a water plant in one minute;Distance from lamp (cm)~Trial 1~Trial 2~Trial 3;10~42~45~42;20~28~26~30;30~15~13~14;40~8~7~9
b2;Activity of an enzyme at different temperatures (pH held at 7);Temperature (°C)~Product formed (mg/min);10~4;20~9;30~17;40~22;50~11;60~0
b3;Mean height of bean seedlings after 14 days;Fertilizer (g/L)~Plants~Mean height (cm);0~20~12.1;2~20~16.4;4~20~19.8;6~20~14.0
b4;Change in mass of potato cylinders after one hour in salt solution;Salt (%)~Starting mass (g)~Final mass (g);0~5.0~5.6;1~5.0~5.0;2~5.0~4.6;4~5.0~4.1
`;
export const BIOLOGY_A = `
# Reading data
@b1 What is the mean number of bubbles per minute at 20 cm? | 28 | 26 | 84 | 30 | (28 + 26 + 30)/3 = 28. | =(28+26+30)/3
@b2 At which tested temperature did the enzyme work fastest? | 40 °C | 30 °C | 50 °C | 60 °C | The most product per minute, 22 mg, was formed at 40 °C.
@b3 How much taller, on average, were plants given 4 g/L than plants given none, in cm? | 7.7 | 4.3 | 19.8 | 1.9 | 19.8 − 12.1 = 7.7. | =19.8-12.1
@b4 What was the percent change in mass in the 2% solution? | −8% | −0.4% | −4.6% | +8% | The cylinder lost 0.4 g of 5.0 g, which is 8%. | =(4.6-5)/5*100
# Explaining data
@b1 Which conclusion do the data support? | Photosynthesis is faster in brighter light. | Photosynthesis needs no light. | Oxygen slows plant growth. | Plants release more bubbles when farther from light. | Plants nearer the lamp received more light and released more bubbles, which is evidence of faster photosynthesis.
@b2 Why was no product formed at 60 °C? | The enzyme lost its working shape. | The enzyme was used up. | The substrate froze. | The reaction finished at once. | High heat changes the shape of the active site, so the substrate no longer fits.
@b3 What do the data suggest about 6 g/L of fertilizer? | It is past the best amount for growth. | It gives the tallest plants. | It kills every plant. | It has the same effect as no fertilizer. | Mean height rises up to 4 g/L and then falls at 6 g/L, so more is not always better.
@b4 Why did the cylinder in 4% salt lose mass? | Water left its cells by osmosis. | Salt dissolved its cell walls. | Its cells used up all their starch. | Water entered its cells by osmosis. | The solution outside had less water than the cells, so water moved out.
# Variables and controls
@b1 Which factor should be kept the same in all trials? | Water temperature | Distance from the lamp | Number of bubbles | Light reaching the plant | Temperature also affects photosynthesis, so it must be controlled. Distance is what the student changes.
@b2 What is the dependent variable? | Rate of product formation | Temperature | pH | Mass of enzyme added at the start | The dependent variable is what is measured: product formed per minute.
@b3 What is the purpose of the group given 0 g/L? | To give a baseline for comparison | To test the strongest dose | To replace plants that die | To remove the effect of light | The control group shows how plants grow without the treatment.
@b4 Near which salt level do the cells and the solution have equal water concentration? | 1% | 0% | 2% | 4% | Mass did not change at 1%, so there was no net movement of water.
# Designing experiments
A student thinks caffeine raises the heart rate of water fleas. Which design tests this best? | Compare fleas with and without caffeine, all else equal | Give every flea caffeine and count beats once | Compare two species, each with caffeine | Give caffeine only to the largest fleas | A fair test changes one factor and compares the result with a control group.
Why do scientists repeat an experiment many times? | To lower the effect of chance errors | To change the hypothesis | To avoid needing a control | To make sure that the hypothesis is proved | Repeated trials show whether a result is consistent and reduce the effect of random error.
In a drug trial, neither patients nor doctors know who gets the real drug. What does this prevent? | Bias from expectations | Side effects | Random assignment | Use of a placebo | A double-blind design keeps beliefs about the drug from affecting the results.
Which question can be tested by an experiment? | Does pH affect how fast seeds sprout? | Are roses prettier than tulips? | Should zoos be closed? | Is it wrong to clone animals? | Only the question about pH can be answered by measuring. The others ask for values or opinions.
# Hypotheses and theories
Which statement is written as a testable hypothesis? | If soil has more nitrogen, then corn grows taller. | Corn is the most useful crop. | Nitrogen is an element. | Nitrogen is the most important element for any living farm crop. | It names a change and a result that can be measured.
In science, what is a theory? | A broad explanation supported by much evidence | A guess made before an experiment | A rule that can never change | An untested idea that explains one single observation | Theories such as cell theory explain many observations and have been tested many times.
New data do not support a student's hypothesis. What should the student do? | Revise the hypothesis and test again | Discard the data | Change the data to fit | Repeat only the trials that agree | Results that do not support a hypothesis are still useful and can guide a new one.
Which is an observation rather than an inference? | The leaf has seven brown spots. | The leaf is infected by a fungus. | The plant needs more water. | The spots will spread. | An observation is noticed directly. The other statements explain or predict.
# Measurement and tools
A cell measures 0.05 mm across. What is this in micrometers? | 50 | 5 | 500 | 0.5 | 1 mm = 1,000 µm, so 0.05 mm = 50 µm. | =0.05*1000
A microscope has a 10× eyepiece and a 40× objective. What is the total magnification? | 400× | 50× | 30× | 4× | Multiply the two lenses: 10 × 40 = 400. | =10*40
Which tool measures 25 mL of liquid most precisely? | Graduated cylinder | Beaker | Test tube | Large conical flask | A graduated cylinder has fine, evenly spaced marks for volume.
Which instrument is needed to see the inner membranes of a mitochondrion? | Transmission electron microscope | Hand lens | Compound light microscope | High-power compound light microscope | These membranes are too small to be resolved with light.
# Characteristics of life
Which feature is shared by all living things? | They are made of one or more cells. | They can move from place to place. | They make their own food. | They reproduce with a partner. | Every organism is made of cells. Many cannot move, photosynthesize or reproduce sexually.
Why are viruses often not counted as living? | They cannot reproduce outside a host cell. | They contain no genetic material. | They are larger than bacteria. | They have cells that are too small to count. | Viruses have genes but must use a host cell's machinery to make copies.
A person shivers when cold and sweats when hot. This is an example of | homeostasis. | evolution. | metabolism only. | reproduction. | Homeostasis is keeping internal conditions, such as temperature, nearly constant.
Which list goes from smallest to largest? | Cell, tissue, organ, organ system | Tissue, cell, organ, organ system | Organ, tissue, cell, organ system | Cell, organ, tissue, organ system | Cells form tissues, tissues form organs, and organs work together in systems.
# Graphs in biology
A graph of a population over time is S-shaped. What does the flat top part show? | The population is near carrying capacity. | The population has died out. | Births have stopped. | Every individual has stopped having offspring. | The curve levels off when resources limit further growth.
Which graph is best for comparing the mean mass of four bird species? | Bar graph | Line graph | Pie chart | Scatterplot | Species are separate groups, and bars compare a value across groups.
On a graph, reaction rate rises with substrate and then becomes flat. Why? | All the enzyme's active sites are busy. | The enzyme has been destroyed. | The substrate has run out. | The products have changed back into substrate. | Once every active site is occupied, extra substrate cannot raise the rate.
A line on a graph of mass against age rises steeply, then slowly. What does the change show? | Growth became slower with age. | The animal lost mass. | Growth became faster with age. | The animal stopped aging. | A less steep line means a smaller gain in mass in each unit of time.
# Working with numbers
A culture of 200 bacteria doubles every 20 minutes. How many are there after 1 hour? | 1,600 | 600 | 800 | 1,200 | One hour holds 3 doublings: 200 × 8 = 1,600. | =200*8
A student counts 18 snails in five 1 m² squares. The field is 200 m². What is the best estimate of the number of snails? | 720 | 3,600 | 90 | 360 | The density is 18/5 = 3.6 per m², and 3.6 × 200 = 720. | =18/5*200
A heart beats 72 times per minute and pumps 70 mL each beat. About how many liters does it pump each minute? | 5.0 | 50.4 | 1.0 | 0.97 | 72 × 70 = 5,040 mL, or about 5.0 L. | ~=72*70/1000
A drawing of a cell is 60 mm wide. The real cell is 0.03 mm wide. What is the magnification? | 2,000× | 200× | 1.8× | 20,000× | Divide drawing size by real size: 60 ÷ 0.03 = 2,000. | =60/0.03
# Lab safety and ethics
What should a student do first after spilling acid on skin? | Rinse with plenty of water | Rub on a base | Cover it with a bandage | Wait to see if it burns | Rinsing quickly dilutes and removes the acid.
Why must a scientist report results that do not support the hypothesis? | Honest reporting lets others judge the evidence. | Unsupported results are always wrong. | It makes the experiment shorter. | Reporting them turns the hypothesis into a theory. | Science depends on complete evidence, including results that were not expected.
Before publishing, a paper is checked by other experts. What is this called? | Peer review | Replication | Control testing | Randomizing | In peer review, experts look for errors in the methods and conclusions.
How should an open culture of unknown bacteria be handled after use? | Sterilize it before throwing it away | Pour it into the sink | Put it in a normal bin | Seal it with tape and put it in a normal bin | Heat or disinfectant kills the microbes so they do not spread.
# Samples and evidence
A study of 12 people claims a vitamin prevents colds. What is the main weakness? | The sample is too small. | Vitamins cannot be studied. | Colds are not real illnesses. | It measured too many people. | With so few people, chance differences could explain the result.
Ice cream sales and sunburns rise together. What is the best explanation? | Hot, sunny weather raises both. | Ice cream causes sunburn. | Sunburn causes hunger. | The data must be wrong. | A third factor can link two events that do not cause each other.
To study a forest's trees fairly, how should plots be chosen? | At random | Only beside the path | Where trees look healthy | Where the most species grow | Random plots reduce bias in the sample.
Which evidence best supports the claim that a new species of frog has been found? | Its DNA and mating calls differ from known species | It was found in a new place | It is larger than most frogs | It was seen in a pond where frogs had not been recorded | Genetic and reproductive differences are what separate one species from another.
# Water and chemistry of life
Which property of water lets some insects walk on a pond? | Cohesion, which causes surface tension | High density when frozen | Its neutral pH | Evaporation, which cools the surface | Hydrogen bonds pull surface molecules together and form a thin "skin."
Why does ice float on liquid water? | Its molecules are farther apart, so it is less dense. | It is heavier than liquid water. | It has fewer hydrogen atoms. | It traps dissolved salt, so its mass becomes smaller. | Hydrogen bonds hold frozen water in an open pattern that takes more space.
Which bond forms between two neighboring water molecules? | Hydrogen bond | Ionic bond | Covalent bond | Peptide bond | The slightly positive hydrogen of one molecule attracts the slightly negative oxygen of another.
A solution has a pH of 3. Compared with a solution of pH 5, it has | 100 times as many H⁺ ions. | 2 times as many H⁺ ions. | 100 times fewer H⁺ ions. | 20 times as many H⁺ ions. | Each pH unit is a factor of 10, so two units are a factor of 100.
# Carbohydrates and lipids
Which molecule do plants use to store energy? | Starch | Cellulose | Glycogen | Chitin | Starch is the storage form of glucose in plants. Animals use glycogen.
Which molecules form most of a cell membrane? | Phospholipids | Nucleic acids | Starches | Steroid hormones | Phospholipids form the double layer of every cell membrane.
Gram for gram, which nutrient stores the most energy? | Fat | Sugar | Protein | Starch | Fats give about 9 kcal per gram. Carbohydrates and proteins give about 4.
Why can humans not digest cellulose? | They lack the enzyme that breaks its bonds. | It is a protein. | It contains no energy. | Its molecules are too small for enzymes to grip. | Cellulose is made of glucose, but human enzymes do not fit its bonds.
# Proteins and enzymes
What are the building blocks of proteins? | Amino acids | Fatty acids | Nucleotides | Simple sugars | Amino acids join by peptide bonds to form proteins.
How does an enzyme speed up a reaction? | It lowers the activation energy. | It raises the temperature. | It adds energy to the products. | It becomes part of the product. | With less energy needed to start, more molecules react each second.
A molecule that looks like the substrate blocks an enzyme's active site. What is it called? | A competitive inhibitor | A coenzyme | A product | An activating coenzyme | It competes with the substrate for the same place on the enzyme.
Pepsin works in the stomach but not in the small intestine. What best explains this? | The two places have different pH levels. | The intestine is much hotter. | Pepsin is a carbohydrate. | The intestine contains no protein. | Pepsin works best in strong acid, and the small intestine is slightly basic.
# Nucleic acids and ATP
Which three parts make up a nucleotide? | A sugar, a phosphate and a base | A sugar, a lipid and a base | An amino acid, a sugar and a base | A phosphate, a lipid and an acid | Nucleotides join to form DNA and RNA.
How does ATP release energy for the cell? | It loses a phosphate group. | It gains a phosphate group. | It turns into glucose. | It joins with oxygen. | Breaking off the last phosphate gives ADP and energy the cell can use.
Which base is found in RNA but not in DNA? | Uracil | Thymine | Adenine | Guanine | RNA has uracil in the place where DNA has thymine.
Which element is found in nucleic acids but not in simple sugars? | Phosphorus | Carbon | Hydrogen | Oxygen | The phosphate groups contain phosphorus. Sugars contain only carbon, hydrogen and oxygen.
# Prokaryotes and eukaryotes
Which structure is found in both bacteria and animal cells? | Ribosome | Nucleus | Mitochondrion | Golgi apparatus | All cells make proteins, so all cells have ribosomes.
Where is the main DNA of a bacterium? | Loose in the cytoplasm | Inside a nucleus | In the mitochondria | In the cell wall | Bacteria are prokaryotes and have no nucleus.
An unknown cell has a nucleus, a cell wall and chloroplasts. It most likely comes from | a plant. | an animal. | a bacterium. | a fungus. | Fungi have walls but no chloroplasts, and bacteria have no nucleus.
Which idea is part of cell theory? | New cells come from existing cells. | All cells have a nucleus. | Cells are visible to the naked eye. | Every cell contains chloroplasts. | Cell theory also says that all living things are made of cells.
# Organelles that make and ship
A cell makes large amounts of a protein to export. Which organelle would be most plentiful? | Rough endoplasmic reticulum | Smooth endoplasmic reticulum | Vacuole | Centriole | Its ribosomes make proteins that will be sent out of the cell.
Which organelle sorts and packs proteins for transport? | Golgi apparatus | Lysosome | Nucleolus | Chloroplast | The Golgi modifies proteins and sends them out in vesicles.
Where are ribosome parts assembled? | In the nucleolus | In the lysosome | In the vacuole | In the cell membrane | The nucleolus makes ribosomal RNA and joins it with proteins.
Liver cells that break down poisons have large amounts of which organelle? | Smooth endoplasmic reticulum | Central vacuole | Chloroplast | Large central storage vacuole | Smooth ER makes lipids and helps detoxify harmful substances.
# Organelles for energy and cleanup
Which cells would you expect to have the most mitochondria? | Heart muscle cells | Skin surface cells | Red blood cells | Hair cells | Heart muscle works without rest and needs a constant supply of ATP.
Which organelle contains enzymes that digest worn-out cell parts? | Lysosome | Ribosome | Nucleus | Centriole | Lysosomes break down waste, old organelles and engulfed material.
Mitochondria have their own DNA and a double membrane. What idea does this support? | They came from bacteria living inside cells. | They are made by the nucleus. | They were once viruses. | They formed when the nucleus split into two parts. | This is the endosymbiotic theory, which also applies to chloroplasts.
A wilted plant is watered and stands upright again. Which structure filled with water? | Central vacuole | Mitochondrion | Nucleus | Golgi apparatus | A full vacuole pushes on the cell wall and creates turgor pressure.
# Membrane structure
Why can oxygen pass straight through the cell membrane? | It is small and nonpolar. | It carries a charge. | It is a large molecule. | It is pumped by ATP. | Small nonpolar molecules slip between the phospholipids.
Which part of a phospholipid faces the inside of the membrane? | The fatty acid tails | The phosphate head | The protein channel | The sugar chain | The tails avoid water, so they point toward each other in the middle.
How do most ions cross a cell membrane? | Through protein channels | Directly between lipids | Through the nucleus | They cannot cross it. | Charged particles cannot pass the oily middle layer without help.
Which membrane molecule helps cells recognize each other? | Carbohydrate chains on the surface | Cholesterol in the middle | Fatty acid tails | Cholesterol in the middle of the membrane | Sugar chains attached to proteins and lipids act like name tags.
# Diffusion and osmosis
A red blood cell is placed in pure water. What happens? | It swells and may burst. | It shrinks. | It stays the same. | It shrinks as water leaves. | Water moves in, because the cell has more dissolved material than pure water.
Perfume spreads across a room. Which process is this? | Diffusion | Osmosis | Active transport | Endocytosis | Molecules move from where they are crowded to where they are less crowded.
Why does eating salty snacks make a person's cells lose water? | Salt outside the cells draws water out. | Salt destroys the cell membrane. | Salt blocks the lungs. | Cells pump salt inward. | Water moves toward the side with more dissolved material.
Two solutions separated by a membrane reach equilibrium. What are the molecules doing? | Moving equally in both directions | Standing still | Moving only to the left | Changing into other molecules | At equilibrium, movement continues but there is no net change.
# Active and bulk transport
Which process needs energy from the cell? | Moving ions from low to high concentration | Diffusion of oxygen into blood | Osmosis into a root | Oxygen moving from high to low concentration | Moving against a concentration gradient requires ATP.
A white blood cell surrounds and takes in a bacterium. What is this called? | Phagocytosis | Exocytosis | Osmosis | Facilitated diffusion | The membrane folds around a large particle and brings it inside.
What does the sodium-potassium pump do? | Moves sodium out and potassium in | Moves both ions out | Moves sodium in and potassium out | Lets both ions diffuse freely | It uses ATP to keep the difference that nerve cells rely on.
How do nerve cells release chemical signals? | By exocytosis | By osmosis | By phagocytosis | By simple diffusion through the wall | Vesicles join the membrane and empty their contents outside.
# Photosynthesis overview
Which substances are used up in photosynthesis? | Carbon dioxide and water | Glucose and oxygen | Oxygen and water | Carbon dioxide and glucose | Light energy turns carbon dioxide and water into glucose and oxygen.
Where does the oxygen released in photosynthesis come from? | Water | Carbon dioxide | Glucose | Soil minerals | Water molecules are split in the light reactions, which releases oxygen.
Why do most leaves look green? | Chlorophyll reflects green light. | Chlorophyll absorbs green light best. | Leaves contain copper. | Oxygen is green. | Red and blue light are absorbed, and green light bounces back to our eyes.
A plant is kept in the dark for two days. Its leaves contain little starch. Why? | It used stored starch without making more. | Darkness destroys cellulose. | It absorbed too much carbon dioxide. | Starch evaporates at night. | The plant keeps respiring but cannot photosynthesize without light.
# Photosynthesis stages
Where do the light reactions take place? | In the thylakoid membranes | In the stroma | In the mitochondria | In the fluid of the stroma | Chlorophyll sits in the thylakoid membranes of the chloroplast.
What does the Calvin cycle produce? | Sugar | Oxygen | Light | Chlorophyll | It uses ATP and NADPH to build sugar from carbon dioxide.
Which two products of the light reactions power the Calvin cycle? | ATP and NADPH | Glucose and oxygen | Water and carbon dioxide | ADP and glucose | They carry energy and electrons from the thylakoids to the stroma.
Leaf pores close on a hot, dry day. What happens to photosynthesis? | It slows because less carbon dioxide enters. | It speeds up because more water is kept. | It stops needing light. | It produces more oxygen. | Closed stomata save water but also block carbon dioxide.
# Cellular respiration
Which equation part is a product of aerobic respiration? | Carbon dioxide | Oxygen | Glucose | Starch | Glucose and oxygen are used, and carbon dioxide, water and ATP are produced.
Where does glycolysis take place? | In the cytoplasm | In the mitochondrial matrix | In the chloroplast | In the nucleus | Glycolysis splits glucose in the cytoplasm and needs no oxygen.
Which stage of aerobic respiration makes the most ATP? | The electron transport chain | Glycolysis | The Krebs cycle | Lactic acid fermentation | Electrons passed along the chain power the making of most of the cell's ATP.
What is oxygen's job in cellular respiration? | It accepts electrons at the end of the chain. | It carries glucose into the cell. | It splits glucose. | It breaks glucose apart at the start of glycolysis. | Oxygen takes in electrons and hydrogen ions and forms water.
# Fermentation
What builds up in human muscle during hard exercise without enough oxygen? | Lactic acid | Ethanol | Oxygen | Starch | Muscle cells switch to lactic acid fermentation.
Why does bread dough rise? | Yeast releases carbon dioxide. | Yeast releases oxygen. | Flour expands with salt. | Water turns to ice. | Alcoholic fermentation makes gas bubbles that stretch the dough.
What is the main benefit of fermentation for a cell? | It lets glycolysis continue without oxygen. | It makes more ATP than aerobic respiration. | It produces oxygen. | It stores fat. | Fermentation restores the NAD⁺ that glycolysis needs.
Compared with aerobic respiration, fermentation of one glucose molecule gives | far less ATP. | far more ATP. | the same ATP. | no ATP at all. | Fermentation gives 2 ATP, and aerobic respiration gives more than 30.
# DNA structure
One strand of DNA reads A-T-G-C-C-A. What does the matching strand read? | T-A-C-G-G-T | A-T-G-C-C-A | U-A-C-G-G-U | G-C-A-T-T-G | A pairs with T, and G pairs with C.
In a DNA sample, 30% of the bases are adenine. What percent are guanine? | 20% | 30% | 40% | 70% | T is also 30%, which leaves 40% to share equally between G and C. | =(100-60)/2
What holds the two strands of DNA together? | Hydrogen bonds between bases | Peptide bonds | Bonds between sugars | Ionic bonds between phosphates | These weak bonds let the strands separate for copying.
Whose X-ray images helped reveal that DNA is a helix? | Rosalind Franklin | Gregor Mendel | Charles Darwin | Louis Pasteur | Franklin's images gave Watson and Crick key evidence for the double helix.
# DNA replication
What does it mean that DNA replication is semiconservative? | Each new molecule keeps one old strand. | Only half of the DNA is copied. | Both old strands stay together. | Each new molecule is made of two new strands. | Each new double helix has one original strand and one new strand.
Which enzyme adds new nucleotides to a growing DNA strand? | DNA polymerase | Helicase | Lipase | Amylase | Helicase unzips the DNA, and DNA polymerase builds the new strands.
When does a cell copy its DNA? | Before it divides | During cytokinesis | After it dies | Only when damaged | DNA is copied in the S phase so that each new cell gets a full set.
An error in copying DNA is not repaired. What is this change called? | A mutation | A translation | A codon | A gene pool | A mutation is a lasting change in the DNA sequence.
# Transcription
What is made during transcription? | Messenger RNA | A protein | A new DNA helix | A ribosome | RNA polymerase reads a DNA strand and builds a matching RNA.
A DNA template reads T-A-C-G. What is the matching mRNA? | A-U-G-C | A-T-G-C | U-A-C-G | T-U-G-C | In RNA, U pairs with A. So T gives A, A gives U, C gives G and G gives C.
Where does transcription happen in a eukaryotic cell? | In the nucleus | At the ribosome | In the lysosome | At the cell membrane | DNA stays in the nucleus, and the mRNA carries its message out.
What happens to introns before mRNA leaves the nucleus? | They are cut out. | They are translated. | They are copied twice. | They turn into DNA. | Introns are removed, and the exons are joined together.
# Translation
How many bases of mRNA code for one amino acid? | 3 | 1 | 4 | 20 | A codon is a group of three bases. | =3
A protein has 150 amino acids. At least how many mRNA bases code for these amino acids? | 450 | 50 | 150 | 300 | Each amino acid needs 3 bases: 150 × 3 = 450. | =150*3
Which molecule brings amino acids to the ribosome? | Transfer RNA | Messenger RNA | DNA | ATP | Each tRNA has an anticodon that matches a codon on the mRNA.
What happens when a ribosome reaches a stop codon? | The finished protein is released. | A new gene is copied. | The mRNA becomes DNA. | The first amino acid is added. | No tRNA matches a stop codon, so translation ends there.
# Cell signals and specialization
A nerve cell and a skin cell of one person have the same DNA. Why are they different? | Different genes are switched on. | They have different chromosomes. | One has lost its genes. | They come from different parents. | Cells specialize by using different sets of genes.
Which cells can develop into many different cell types? | Stem cells | Red blood cells | Neurons | Sperm cells | Stem cells have not yet specialized.
Insulin affects only certain cells. What must those cells have? | A receptor that fits insulin | A cell wall | Extra chromosomes | Extra copies of the insulin gene | A signal works only on cells with a matching receptor.
What is the shape of a red blood cell best suited for? | Exchanging gases quickly | Storing DNA | Sending electrical signals | Making antibodies | Its thin, dimpled disk gives a large surface for its volume.
`;
