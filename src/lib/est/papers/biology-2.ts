import type { EstPaper } from "../types";

export const PAPER: EstPaper = {
  subject: "biology",
  form: 2,
  passages: [
    {
      id: "bio2-links",
      title: "Chemical bonds in cells",
      intro:
        "Match each description to a bond. Each bond may be used once, more than once, or not at all.",
    },
    {
      id: "bio2-land",
      title: "Environmental changes",
      intro:
        "Choose the process that most directly accounts for each observation. A process may be used once, more than once, or not at all.",
    },
    {
      id: "bio2-chromosomes",
      title: "Parts of a chromosome",
      intro:
        "Identify the region described. Each region may be used once, more than once, or not at all.",
    },
    {
      id: "bio2-flow",
      title: "Human blood vessels",
      intro:
        "Trace the path of blood by selecting the vessel described. A vessel may be used once, more than once, or not at all.",
    },
    {
      id: "bio2-bubbles",
      title: "A pond plant under a lamp",
      table: {
        caption: "Bubbles released by a water plant in one minute",
        headers: ["Distance from lamp (cm)", "Trial 1", "Trial 2", "Trial 3"],
        rows: [
          ["10", "42", "45", "42"],
          ["20", "28", "26", "30"],
          ["30", "15", "13", "14"],
          ["40", "8", "7", "9"],
        ],
      },
    },
    {
      id: "bio2-beans",
      title: "Fertilizer and growth",
      paragraphs: [
        "Bean seedlings were assigned at random to four groups. Each group received the same volume of solution under the same growing conditions.",
      ],
      table: {
        caption: "Mean height of bean seedlings after 14 days",
        headers: ["Fertilizer (g/L)", "Plants", "Mean height (cm)"],
        rows: [
          ["0", "20", "12.1"],
          ["2", "20", "16.4"],
          ["4", "20", "19.8"],
          ["6", "20", "14.0"],
        ],
      },
    },
    {
      id: "bio2-potato",
      title: "Water movement in potato tissue",
      table: {
        caption: "Change in mass of potato cylinders after one hour in salt solution",
        headers: ["Salt (%)", "Starting mass (g)", "Final mass (g)"],
        rows: [
          ["0", "5.0", "5.6"],
          ["1", "5.0", "5.0"],
          ["2", "5.0", "4.6"],
          ["4", "5.0", "4.1"],
        ],
      },
    },
    {
      id: "bio2-trial",
      title: "Testing a vaccine",
      paragraphs: [
        "Volunteers were randomly assigned to three groups. Neither the volunteers nor the nurses knew which injections each person received. Researchers recorded cases over six months.",
      ],
      table: {
        caption: "Results of a vaccine trial",
        headers: ["Group", "People", "Cases of illness", "Mean antibody level (units)"],
        rows: [
          ["Two doses", "2,000", "8", "640"],
          ["One dose", "2,000", "32", "150"],
          ["Salt water only", "2,000", "80", "12"],
        ],
      },
    },
    {
      id: "bio2-tree",
      title: "Vertebrate relationships",
      paragraphs: [
        "Each numbered mark indicates the origin of a trait. For this model, assume that descendants retain each trait once it appears.",
      ],
      figure: {
        kind: "tree",
        caption: "Relationships among six animals",
        groups: ["Shark", "Frog", "Mouse", "Lizard", "Crocodile", "Pigeon"],
        traits: [
          "four limbs",
          "egg with a water-holding membrane",
          "two skull openings behind each eye",
          "skull opening in front of each eye",
        ],
      },
    },
    {
      id: "bio2-peas",
      title: "Respiration in pea seeds",
      paragraphs: [
        "Students sealed equal masses of sprouting and dry peas in separate tubes at each temperature. A chemical absorbed the carbon dioxide released. At constant temperature and pressure, the decrease in gas volume measured oxygen uptake.",
      ],
      table: {
        caption: "Oxygen used by pea seeds",
        headers: ["Temperature (°C)", "Sprouting seeds (mL/h)", "Dry seeds (mL/h)"],
        rows: [
          ["10", "1.2", "0.1"],
          ["20", "2.6", "0.1"],
          ["30", "4.9", "0.2"],
          ["45", "1.0", "0.0"],
        ],
      },
    },
    {
      id: "bio2-codons",
      title: "Changes in an enzyme gene",
      paragraphs: [
        "Researchers altered a bacterial gene and tested the activity of its enzyme. Three adjacent mRNA codons from the middle of the coding region are shown. GAA and GAG specify glutamate, GUA specifies valine, CUU specifies leucine and UGG specifies tryptophan. UGA signals termination.",
      ],
      table: {
        caption: "Codons and enzyme activity in four strains",
        headers: ["Strain", "Codon 1", "Codon 2", "Codon 3", "Activity (%)"],
        rows: [
          ["Normal", "GAA", "CUU", "UGG", "100"],
          ["M1", "GAG", "CUU", "UGG", "100"],
          ["M2", "GUA", "CUU", "UGG", "12"],
          ["M3", "GAA", "CUU", "UGA", "0"],
        ],
      },
    },
    {
      id: "bio2-stream",
      title: "A river beside a golf course",
      paragraphs: [
        "The river was sampled at four stations on one afternoon in July. Distances are measured downstream from the course.",
      ],
      table: {
        caption: "Conditions at four river stations",
        headers: ["Place", "Nitrate (mg/L)", "Algae (units)", "Oxygen (mg/L)", "Fish species"],
        rows: [
          ["Upstream of the course", "0.7", "5", "8.8", "14"],
          ["At the course", "4.9", "17", "7.6", "10"],
          ["3 km below", "3.8", "41", "2.7", "3"],
          ["14 km below", "0.9", "8", "8.1", "12"],
        ],
      },
    },
  ],
  questions: [
    {
      id: "est-biology-2-1",
      part: "a",
      passageId: "bio2-links",
      domain: "Cell Structure and Molecular Biology",
      skill: "Protein backbone",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which bond joins the carboxyl group of one amino acid to the amino group of the next in a polypeptide?",
      choices: [
        "Hydrogen bond",
        "Ester bond",
        "Peptide bond",
        "Glycosidic bond",
        "Phosphodiester bond",
      ],
      answer: 2,
      explanation:
        "A peptide bond links the carbonyl carbon of one residue to the nitrogen of the next. Hydrogen bonds help the chain fold but do not form its backbone.",
    },
    {
      id: "est-biology-2-2",
      part: "a",
      passageId: "bio2-links",
      domain: "Cell Structure and Molecular Biology",
      skill: "Nucleic acid backbone",
      level: "knowledge",
      difficulty: "medium",
      prompt: "Which bond links adjacent sugars through a phosphate group along one strand of DNA?",
      choices: [
        "Hydrogen bond",
        "Ester bond",
        "Peptide bond",
        "Glycosidic bond",
        "Phosphodiester bond",
      ],
      answer: 4,
      explanation:
        "The phosphate forms an ester linkage to each of two sugars, making a phosphodiester bridge. A glycosidic bond attaches a base to its sugar.",
    },
    {
      id: "est-biology-2-3",
      part: "a",
      passageId: "bio2-links",
      domain: "Cell Structure and Molecular Biology",
      skill: "Lipid structure",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "Which bond is broken when a lipase releases a fatty acid from glycerol in a triglyceride?",
      choices: [
        "Hydrogen bond",
        "Ester bond",
        "Peptide bond",
        "Glycosidic bond",
        "Phosphodiester bond",
      ],
      answer: 1,
      explanation:
        "Each fatty acid forms an ester with a hydroxyl group of glycerol. A phosphodiester linkage would require a phosphate group, which a triglyceride lacks.",
    },
    {
      id: "est-biology-2-4",
      part: "a",
      passageId: "bio2-links",
      domain: "Cell Structure and Molecular Biology",
      skill: "Protein folding",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "Which bond stabilizes an alpha helix by linking a backbone carbonyl oxygen to a nearby backbone N–H group?",
      choices: [
        "Hydrogen bond",
        "Ester bond",
        "Peptide bond",
        "Glycosidic bond",
        "Phosphodiester bond",
      ],
      answer: 0,
      explanation:
        "An oxygen attracts the partially positive hydrogen of an N–H group several residues away. Peptide bonds connect successive residues along the chain.",
    },
    {
      id: "est-biology-2-5",
      part: "a",
      passageId: "bio2-land",
      domain: "Ecology",
      skill: "Soil salinization",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Irrigation water evaporates from poorly drained farmland, leaving a crust of mineral salts that hinders root growth.",
      choices: [
        "Soil erosion",
        "Ozone depletion",
        "Acid deposition",
        "Salinization",
        "Greenhouse warming",
      ],
      answer: 3,
      explanation:
        "Evaporating water leaves its dissolved salts behind. Repeated irrigation concentrates them in the soil, whereas erosion carries soil away.",
    },
    {
      id: "est-biology-2-6",
      part: "a",
      passageId: "bio2-land",
      domain: "Ecology",
      skill: "Atmospheric protection",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "More ultraviolet B radiation reaches seedlings after chlorine compounds destroy molecules in the stratosphere.",
      choices: [
        "Soil erosion",
        "Ozone depletion",
        "Acid deposition",
        "Salinization",
        "Greenhouse warming",
      ],
      answer: 1,
      explanation:
        "Stratospheric ozone absorbs much of the incoming ultraviolet B radiation. Greenhouse gases affect the escape of infrared radiation from Earth.",
    },
    {
      id: "est-biology-2-7",
      part: "a",
      passageId: "bio2-land",
      domain: "Ecology",
      skill: "Topsoil loss",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "After workers clear a slope, a storm leaves the darker surface layer of the field in a ditch downhill.",
      choices: [
        "Soil erosion",
        "Ozone depletion",
        "Acid deposition",
        "Salinization",
        "Greenhouse warming",
      ],
      answer: 0,
      explanation:
        "Rainwater carries exposed topsoil downhill once roots and ground cover are removed. Salinization changes the salt content of soil in place.",
    },
    {
      id: "est-biology-2-8",
      part: "a",
      passageId: "bio2-land",
      domain: "Ecology",
      skill: "Acid deposition",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "Downwind of a sulfur dioxide source, rain gradually lowers the pH of lakes on bedrock that provides little buffering.",
      choices: [
        "Soil erosion",
        "Ozone depletion",
        "Acid deposition",
        "Salinization",
        "Greenhouse warming",
      ],
      answer: 2,
      explanation:
        "Sulfur dioxide can form sulfuric acid in the atmosphere. Rain delivers the acid to the lakes. Erosion may cloud water but does not explain the link to airborne sulfur.",
    },
    {
      id: "est-biology-2-9",
      part: "a",
      passageId: "bio2-land",
      domain: "Ecology",
      skill: "Infrared absorption",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "As atmospheric methane increases, more of the infrared radiation emitted by the ground is absorbed and reemitted toward the surface.",
      choices: [
        "Soil erosion",
        "Ozone depletion",
        "Acid deposition",
        "Salinization",
        "Greenhouse warming",
      ],
      answer: 4,
      explanation:
        "Methane absorbs outgoing infrared radiation and emits some back toward Earth, warming the surface. Ozone depletion mainly increases exposure to ultraviolet radiation.",
    },
    {
      id: "est-biology-2-10",
      part: "a",
      passageId: "bio2-chromosomes",
      domain: "Genetics and Heredity",
      skill: "Chromosome ends",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which region consists of repeated DNA that protects the end of a linear chromosome?",
      choices: ["Promoter", "Centromere", "Intron", "Telomere", "Exon"],
      answer: 3,
      explanation:
        "Telomeres cap the ends of linear chromosomes. The centromere is the region where the kinetochore forms during cell division.",
    },
    {
      id: "est-biology-2-11",
      part: "a",
      passageId: "bio2-chromosomes",
      domain: "Genetics and Heredity",
      skill: "Initiation of transcription",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "At which region does the transcription machinery assemble to begin making an RNA copy of a gene?",
      choices: ["Promoter", "Centromere", "Intron", "Telomere", "Exon"],
      answer: 0,
      explanation:
        "The promoter directs the assembly of RNA polymerase and associated factors. An exon contributes sequence to the processed RNA and need not contain the site of assembly.",
    },
    {
      id: "est-biology-2-12",
      part: "a",
      passageId: "bio2-chromosomes",
      domain: "Genetics and Heredity",
      skill: "Spindle attachment",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which region of a chromosome is the usual site of kinetochore assembly for spindle attachment?",
      choices: ["Promoter", "Centromere", "Intron", "Telomere", "Exon"],
      answer: 1,
      explanation:
        "Spindle microtubules attach to a kinetochore assembled at the centromere. Telomeres protect chromosome ends but do not usually anchor spindle fibers.",
    },
    {
      id: "est-biology-2-13",
      part: "a",
      passageId: "bio2-flow",
      domain: "Body Systems and Plants",
      skill: "Pulmonary circulation",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which vessel returns oxygen-rich blood from a lung to the left atrium?",
      choices: [
        "Aorta",
        "Pulmonary artery",
        "Hepatic portal vein",
        "Inferior vena cava",
        "Pulmonary vein",
      ],
      answer: 4,
      explanation:
        "Pulmonary veins return blood to the heart after gas exchange. The pulmonary artery carries blood in the opposite direction, from the right ventricle to the lungs.",
    },
    {
      id: "est-biology-2-14",
      part: "a",
      passageId: "bio2-flow",
      domain: "Body Systems and Plants",
      skill: "Hepatic portal circulation",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "Which vessel carries glucose absorbed by intestinal capillaries to a second capillary bed in the liver?",
      choices: [
        "Aorta",
        "Pulmonary artery",
        "Hepatic portal vein",
        "Inferior vena cava",
        "Pulmonary vein",
      ],
      answer: 2,
      explanation:
        "The hepatic portal vein connects the digestive tract to the liver. Blood leaving the liver enters the inferior vena cava only after passing through the liver.",
    },
    {
      id: "est-biology-2-15",
      part: "a",
      passageId: "bio2-flow",
      domain: "Body Systems and Plants",
      skill: "Systemic circulation",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which vessel receives blood directly from the left ventricle when its outflow valve opens?",
      choices: [
        "Aorta",
        "Pulmonary artery",
        "Hepatic portal vein",
        "Inferior vena cava",
        "Pulmonary vein",
      ],
      answer: 0,
      explanation:
        "The left ventricle pumps into the aorta to supply the body. The pulmonary artery also receives blood from a ventricle, but that ventricle is on the right.",
    },
    {
      id: "est-biology-2-16",
      part: "b",
      passageId: "bio2-bubbles",
      domain: "Cell Structure and Molecular Biology",
      skill: "Mean bubble count",
      level: "application",
      difficulty: "easy",
      prompt:
        "What was the mean number of bubbles released per minute with the lamp 20 cm from the plant?",
      choices: ["26", "30", "84", "28", "14"],
      answer: 3,
      check: "(28+26+30)/3",
      explanation:
        "The three counts at 20 cm total 84. Dividing by three trials gives 28 bubbles per minute. The total alone covers three minutes of observation.",
    },
    {
      id: "est-biology-2-17",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Chromosome number in mitosis",
      level: "application",
      difficulty: "easy",
      prompt:
        "An onion root cell has 16 chromosomes. It divides by mitosis, and both daughter cells divide by mitosis again. DNA is copied before each division. What is the final result?",
      choices: [
        "4 cells with 8 chromosomes each",
        "4 cells with 16 chromosomes each",
        "2 cells with 32 chromosomes each",
        "4 cells with 4 chromosomes each",
        "4 cells with 32 chromosomes each",
      ],
      answer: 1,
      check: "2**2 === 4 && 16*2/2*2/2 === 16",
      explanation:
        "Each round doubles the cell count, giving four cells. Replication supplies a copy of every chromosome to each daughter, so the count stays at 16. Halving it would confuse mitosis with a reduction division.",
    },
    {
      id: "est-biology-2-18",
      part: "b",
      domain: "Ecology",
      skill: "Biome identification",
      level: "application",
      difficulty: "medium",
      prompt:
        "Two sites each receive 15 cm of precipitation a year. At X, temperatures range from 38 °C by day to 5 °C at night. At Y, temperatures stay below 10 °C and the ground beneath the surface remains frozen year-round. Which biomes best fit X and Y, respectively?",
      choices: [
        "Tundra and hot desert",
        "Grassland and boreal forest",
        "Hot desert and grassland",
        "Savanna and temperate forest",
        "Hot desert and tundra",
      ],
      answer: 4,
      explanation:
        "The dry site with hot days and cool nights fits a hot desert. Permafrost and low temperatures point to tundra at Y. Low precipitation alone cannot distinguish these two biomes.",
    },
    {
      id: "est-biology-2-19",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Incomplete dominance",
      level: "application",
      difficulty: "easy",
      prompt:
        "True-breeding red and white flowers differ at one gene. All their offspring have petals that are uniformly pink. Which inheritance pattern best fits the petal color?",
      choices: [
        "Codominance",
        "Incomplete dominance",
        "Complete dominance",
        "Sex linkage",
        "Independent assortment",
      ],
      answer: 1,
      explanation:
        "The heterozygote has a color intermediate between the two parental colors. With codominance, the two parental traits would be distinguishable in the same flower.",
    },
    {
      id: "est-biology-2-20",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Smooth endoplasmic reticulum",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "After a rat receives a drug daily for a week, its liver cells have twice as much smooth endoplasmic reticulum. The same dose now wears off sooner. Which change most directly explains both findings?",
      choices: [
        "More ribosomes on the new membranes bind the drug.",
        "More of the drug is stored intact in the nucleus.",
        "More membrane enzymes break down the drug.",
        "More DNA is copied along the new membrane surfaces.",
        "More drug moves from the liver into the bloodstream.",
      ],
      answer: 2,
      explanation:
        "Liver cells process many drugs using enzymes embedded in smooth endoplasmic reticulum. More enzyme can clear a dose faster. Ribosomes mark rough endoplasmic reticulum and synthesize proteins.",
    },
    {
      id: "est-biology-2-21",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Capillary exchange",
      level: "application",
      difficulty: "easy",
      prompt:
        "In a person, blood travels at 30 cm/s in the aorta and 0.05 cm/s in the capillaries, which have a much larger combined cross-sectional area. How does the lower speed help tissues?",
      choices: [
        "It raises blood pressure as blood enters veins.",
        "It increases the distance gases can diffuse per second.",
        "It gives solutes more time to cross capillary walls.",
        "It gives red blood cells time to divide in each vessel.",
        "It prevents water from leaving the blood plasma.",
      ],
      answer: 2,
      explanation:
        "Slower blood spends longer alongside the thin exchange surface, allowing more time for diffusion. Slowing the stream does not increase the speed at which an individual molecule diffuses.",
    },
    {
      id: "est-biology-2-22",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Prezygotic barriers",
      level: "application",
      difficulty: "easy",
      prompt:
        "Two species of frogs breed in the same pond. One releases eggs only in March and the other only in June. Which barrier to interbreeding is evident?",
      choices: [
        "Temporal isolation",
        "Geographic isolation",
        "Hybrid sterility",
        "Mechanical isolation",
        "Gamete incompatibility",
      ],
      answer: 0,
      explanation:
        "Different breeding seasons keep the gametes apart in time. Geographic isolation would require separation in space, yet both species use the same pond.",
    },
    {
      id: "est-biology-2-23",
      part: "b",
      passageId: "bio2-beans",
      domain: "Body Systems and Plants",
      skill: "Growth experiment controls",
      level: "application",
      difficulty: "easy",
      prompt: "What can the students determine by including seedlings given 0 g/L of fertilizer?",
      choices: [
        "The mineral content of the original seeds",
        "The height reached without added fertilizer",
        "The highest dose the roots can tolerate",
        "The height of each seedling before treatment",
        "The amount of fertilizer taken up by each root",
      ],
      answer: 1,
      explanation:
        "The untreated group supplies a baseline after the same 14 days of growth. Its final height cannot substitute for a measurement made at the start.",
    },
    {
      id: "est-biology-2-24",
      part: "b",
      passageId: "bio2-beans",
      domain: "Body Systems and Plants",
      skill: "Fertilizer dose response",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Define the benefit of a fertilizer dose as the difference between its mean height and the untreated mean. At 6 g/L, about what percentage of the largest benefit observed in the trial was still present?",
      choices: ["16%", "29%", "71%", "75%", "25%"],
      answer: 4,
      check: "Math.round(100 * (14.0 - 12.1) / (19.8 - 12.1))",
      explanation:
        "The largest benefit was 19.8 − 12.1 = 7.7 cm at 4 g/L. At 6 g/L the benefit was only 14.0 − 12.1 = 1.9 cm. Dividing 1.9 by 7.7 gives about 25%. Dividing the two final heights gives 71% because it includes the height attained without fertilizer.",
    },
    {
      id: "est-biology-2-25",
      part: "b",
      passageId: "bio2-potato",
      domain: "Cell Structure and Molecular Biology",
      skill: "Percent mass change",
      level: "application",
      difficulty: "medium",
      prompt:
        "What was the percentage change in the cylinder's mass during the hour in 2% salt solution?",
      choices: ["−0.4%", "−4.6%", "−8%", "+8%", "−8.7%"],
      answer: 2,
      check: "(4.6-5.0)/5.0*100",
      explanation:
        "The change was 4.6 − 5.0 = −0.4 g. Dividing by the initial 5.0 g and multiplying by 100 gives −8%. Using the final mass as the denominator gives about −8.7%.",
    },
    {
      id: "est-biology-2-26",
      part: "b",
      passageId: "bio2-potato",
      domain: "Cell Structure and Molecular Biology",
      skill: "Water potential",
      level: "application",
      difficulty: "easy",
      prompt:
        "If water movement alone caused the mass changes, which tested solution most closely matched the initial water potential of the potato tissue?",
      choices: ["1% salt", "0% salt", "2% salt", "3% salt", "4% salt"],
      answer: 0,
      check: "[[0,5.6],[1,5.0],[2,4.6],[4,4.1]].find(([,mass]) => mass === 5.0)[0]",
      explanation:
        "At 1% the mass stayed at 5.0 g, indicating no net movement of water. Pure water gave the largest gain, so its water potential was higher than that of the tissue.",
    },
    {
      id: "est-biology-2-27",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Independent assortment",
      level: "application",
      difficulty: "medium",
      prompt:
        "A plant has genotype AaBbCc. If the three genes assort independently, how many distinct combinations of these alleles can occur in its pollen grains?",
      choices: ["3", "6", "9", "8", "27"],
      answer: 3,
      check: "2*2*2",
      explanation:
        "A pollen grain receives one allele from each pair. The two possibilities at each of three genes multiply to give eight combinations. Adding them gives six individual alleles, not combinations.",
    },
    {
      id: "est-biology-2-28",
      part: "b",
      passageId: "bio2-trial",
      domain: "Body Systems and Plants",
      skill: "Relative reduction in illness",
      level: "application",
      difficulty: "easy",
      prompt:
        "By what percentage did the number of cases in the two-dose group fall below the number in the salt water group?",
      choices: ["10%", "25%", "60%", "72%", "90%"],
      answer: 4,
      check: "(80-8)/80*100",
      explanation:
        "There were 72 fewer cases out of a baseline of 80. The reduction was 72 ÷ 80 × 100 = 90%. The 10% remaining is the fraction of cases still observed.",
    },
    {
      id: "est-biology-2-29",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Selection for resistance",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Before exposure to an antibiotic, a few bacteria in a sample already carry a heritable resistance allele. Most bacteria die during treatment. Later, nearly every bacterium carries that allele. Which explanation best fits the sequence?",
      choices: [
        "Resistant cells survived and left more descendants.",
        "The antibiotic caused the same mutation in each surviving cell.",
        "Sensitive cells adapted by using the drug as a nutrient.",
        "The drug increased the death rate of resistant cells most.",
        "Repeated exposure trained each cell to tolerate the drug.",
      ],
      answer: 0,
      explanation:
        "The allele was present before treatment. Its carriers survived at a higher rate and passed it on as they divided. A new mutation in every survivor is unnecessary to explain the increase.",
    },
    {
      id: "est-biology-2-30",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Fermentation",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "How does conversion of pyruvate to lactate allow glycolysis to continue when oxygen is scarce?",
      choices: [
        "It releases oxygen for the electron transport chain.",
        "It converts lactate directly into glucose for glycolysis.",
        "It regenerates NAD⁺ by accepting electrons from NADH.",
        "It supplies ATP by driving mitochondrial ATP synthase.",
        "It delivers electrons from pyruvate to oxygen.",
      ],
      answer: 2,
      explanation:
        "Reducing pyruvate to lactate oxidizes NADH back to NAD⁺. Glycolysis needs this electron acceptor. The ATP comes from glycolysis itself, so the lactate step need not drive ATP synthase.",
    },
    {
      id: "est-biology-2-31",
      part: "b",
      domain: "Ecology",
      skill: "Atmospheric oxygen cycle",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Rocks older than about 2.4 billion years preserve exposed iron minerals that would have oxidized in air rich in oxygen. Younger deposits contain widespread rust-colored iron oxides. Which biological change best explains this shift?",
      choices: [
        "Oxygen production by photosynthetic microbes exceeded uptake.",
        "Methane-producing microbes began to consume carbon dioxide.",
        "Bacteria began fixing atmospheric nitrogen into ammonia.",
        "Early microbes began using oxygen to oxidize glucose.",
        "Decomposers released carbon dioxide from buried organic material.",
      ],
      answer: 0,
      explanation:
        "Water-splitting photosynthesis supplied oxygen. Once oxygen production exceeded its removal, more was available to oxidize iron. Aerobic respiration uses oxygen and would oppose that buildup.",
    },
    {
      id: "est-biology-2-32",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Stomatal movement",
      level: "application",
      difficulty: "medium",
      prompt:
        "Potassium ions move out of guard cells in a leaf. Soon afterward, carbon dioxide enters the leaf more slowly. Which sequence accounts for the change?",
      choices: [
        "Water enters, guard cells swell and the pore narrows.",
        "Water leaves, guard cells lose turgor and the pore narrows.",
        "Water leaves, guard cells lose turgor and the pore widens.",
        "Water enters, guard cells gain turgor and the pore widens.",
        "Water leaves, guard cells gain turgor and the pore closes.",
      ],
      answer: 1,
      explanation:
        "Loss of solute favors water loss by osmosis. As guard cells lose pressure, the pore narrows and limits gas diffusion. Swollen guard cells generally open the pore.",
    },
    {
      id: "est-biology-2-33",
      part: "b",
      passageId: "bio2-tree",
      domain: "Classification and Evolution",
      skill: "Common ancestry",
      level: "application",
      difficulty: "easy",
      prompt: "Which animal on the tree shares the most recent common ancestor with the crocodile?",
      choices: ["Lizard", "Frog", "Shark", "Mouse", "Pigeon"],
      answer: 4,
      explanation:
        "Tracing the crocodile branch back to its first junction leads to the pigeon branch. The lizard shares several visible traits with the crocodile but diverges one split earlier.",
    },
    {
      id: "est-biology-2-34",
      part: "b",
      passageId: "bio2-tree",
      domain: "Classification and Evolution",
      skill: "Placing a lineage",
      level: "application",
      difficulty: "medium",
      prompt:
        "A fossil vertebrate had four limbs but produced eggs without the water-holding membrane shown on the tree. Under the model, where did its lineage diverge from the main line?",
      choices: [
        "Between marks 1 and 2",
        "Before mark 1",
        "Between marks 2 and 3",
        "Between marks 3 and 4",
        "Beyond mark 4",
      ],
      answer: 0,
      explanation:
        "Four limbs place the split after the first mark. A branch past the second mark would inherit the membrane, so the split belongs between the first two marks.",
    },
    {
      id: "est-biology-2-35",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "ABO inheritance",
      level: "application",
      difficulty: "medium",
      prompt:
        "One parent has genotype Iᴬi and the other has genotype Iᴮi. Under the usual ABO model, which set contains exactly the blood types possible among their children?",
      choices: ["A and B", "AB and O", "A, B and AB", "A, B, AB and O", "A, B and O"],
      answer: 3,
      explanation:
        "The possible allele pairs are IᴬIᴮ, Iᴬi, Iᴮi and ii. Both parents can pass on i, so type O is possible even though neither parent has that type.",
    },
    {
      id: "est-biology-2-36",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "DNA melting temperature",
      level: "application",
      difficulty: "medium",
      prompt:
        "Two double-stranded DNA samples of equal length are heated in the same buffer. Sample 1 separates into single strands at 72 °C and sample 2 at 88 °C. Which feature would best account for the higher temperature required by sample 2?",
      choices: [
        "A higher proportion of A–T pairs",
        "A higher proportion of unpaired bases",
        "More breaks in the sugar-phosphate backbone",
        "More mismatches between the two strands",
        "A higher proportion of G–C pairs",
      ],
      answer: 4,
      explanation:
        "G–C-rich DNA generally has a higher melting temperature because of base stacking and the three hydrogen bonds per G–C pair. A–T pairs form only two hydrogen bonds each.",
    },
    {
      id: "est-biology-2-37",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Sound conduction",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "A person hears a tuning fork poorly through the air but hears it clearly when its vibrating base touches the skull behind the ear. The ear canal is clear and the eardrum vibrates normally. Where is the defect most likely located?",
      choices: [
        "In the auditory cortex of the cerebrum",
        "In the sensory hair cells of the cochlea",
        "In the auditory nerve leading to the brain",
        "In the ossicles of the middle ear",
        "In the fluid receptors of the semicircular canals",
      ],
      answer: 3,
      explanation:
        "Vibrations through bone reach the cochlea while bypassing the middle-ear bones. Hearing by that route requires working cochlear receptors and an intact auditory pathway, making a hair cell defect less likely.",
    },
    {
      id: "est-biology-2-38",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Disruptive selection",
      level: "application",
      difficulty: "medium",
      prompt:
        "Only very small and very large seeds are available on an island. Birds with either extreme of heritable beak size leave more offspring than birds with intermediate beaks. Which pattern of selection is operating?",
      choices: [
        "Directional selection",
        "Stabilizing selection",
        "Disruptive selection",
        "Sexual selection",
        "Artificial selection",
      ],
      answer: 2,
      explanation:
        "Both ends of the distribution have an advantage over the middle. Directional selection would favor one end, while stabilizing selection would favor intermediate beaks.",
    },
    {
      id: "est-biology-2-39",
      part: "b",
      passageId: "bio2-peas",
      domain: "Cell Structure and Molecular Biology",
      skill: "Metabolism in dormant seeds",
      level: "reasoning",
      difficulty: "easy",
      prompt:
        "The dry peas were viable when tested for germination afterward. Which interpretation best accounts for their gas measurements across the temperature range?",
      choices: [
        "They photosynthesized rapidly enough to replace most oxygen used.",
        "They respired slowly, with uptake below detection at 45 °C.",
        "They respired as rapidly as the sprouting seeds at each temperature.",
        "They switched entirely to fermentation at all four temperatures.",
        "They used the most oxygen at the highest temperature tested.",
      ],
      answer: 1,
      explanation:
        "Dry seeds used small amounts of oxygen at three temperatures, consistent with slow aerobic metabolism. A reading of zero at 45 °C cannot establish that the seeds died, especially since they later sprouted.",
    },
    {
      id: "est-biology-2-40",
      part: "b",
      passageId: "bio2-peas",
      domain: "Cell Structure and Molecular Biology",
      skill: "Reversibility of heat effects",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A student suggests that the low rate at 45 °C reflects permanent damage to the sprouting seeds' respiratory machinery. Which follow-up would best distinguish lasting damage from a reversible effect of temperature?",
      choices: [
        "Keep the heated seeds at 45 °C and add more carbon dioxide absorber.",
        "Compare fresh dry seeds at 20 °C with fresh sprouting seeds at 45 °C.",
        "Compare two fresh groups at 30 °C using different masses of seeds.",
        "Warm seeds from 10 °C to 45 °C and record their rate while hot.",
        "Compare cooled seeds and unheated controls at 20 °C.",
      ],
      answer: 4,
      explanation:
        "A return toward the unheated rate of 2.6 mL/h would show recovery. Measuring only while the seeds are hot confounds the immediate effect of temperature with damage that persists after cooling.",
    },
    {
      id: "est-biology-2-41",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Reporter genes",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A researcher puts a jellyfish fluorescent protein gene under the control of a mouse gene's regulatory region. The construct is present in every nucleated cell. Only liver cells glow, although all tissues glow when a widely active control region is used instead. Which conclusion is best supported?",
      choices: [
        "Only liver cells contain the DNA sequence for the fluorescent protein.",
        "Only liver cells can translate the jellyfish messenger RNA.",
        "The jellyfish coding sequence determines which mouse cells glow.",
        "The mouse regulatory region directs expression in the liver.",
        "The mouse regulatory region is removed from DNA in other tissues.",
      ],
      answer: 3,
      explanation:
        "Changing only the regulatory region changes where the protein appears. The control shows that other tissues can make fluorescent protein, and DNA tests rule out loss of the construct outside the liver.",
    },
    {
      id: "est-biology-2-42",
      part: "b",
      domain: "Ecology",
      skill: "Energy across feeding levels",
      level: "application",
      difficulty: "medium",
      prompt:
        "Grass stores 10,000 kJ in new tissue. Mice feed on the grass, snakes eat the mice and hawks eat the snakes. If 10% of the energy passes to new tissue at each transfer, how much reaches the hawks?",
      choices: ["1 kJ", "10 kJ", "100 kJ", "1,000 kJ", "3,000 kJ"],
      answer: 1,
      check: "10000*0.1**3",
      explanation:
        "The mice receive 1,000 kJ, the snakes 100 kJ and the hawks 10 kJ. Stopping at 100 kJ counts just two of the three transfers.",
    },
    {
      id: "est-biology-2-43",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Energy-dependent uptake",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Potassium is more concentrated in root cells than in the soil solution. Measurements show that the electrical and concentration gradients together favor potassium leaving the cells. Uptake nearly stops when respiration is blocked and resumes when ATP levels recover. Which mechanism fits all three findings?",
      choices: [
        "Active transport moves potassium uphill using metabolic energy.",
        "Potassium diffuses through the membrane lipids down its net gradient.",
        "An open channel allows potassium to diffuse inward without energy.",
        "Water carries potassium inward by osmosis through aquaporins.",
        "A passive carrier equilibrates potassium while ATP stays constant.",
      ],
      answer: 0,
      explanation:
        "The net gradient favors outward movement, so uptake requires an energy source, directly or through a coupled gradient. A selective channel can speed passive flow but cannot reverse its favored direction.",
    },
    {
      id: "est-biology-2-44",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Dating fossil-bearing sequences",
      level: "application",
      difficulty: "medium",
      prompt:
        "A volcanic layer directly over a fossil bed has retained one quarter of its original potassium-40. The half-life is 1.3 billion years. If the layer has remained closed to exchange, what minimum age does it place on the fossils?",
      choices: [
        "0.325 billion years",
        "0.975 billion years",
        "1.3 billion years",
        "2.6 billion years",
        "3.9 billion years",
      ],
      answer: 3,
      check: "Math.log2(1/(1-3/4))*1.3",
      explanation:
        "The fraction remaining fell from one to one half to one quarter. Two half-lives took 2 × 1.3 = 2.6 billion years. The fossils below the layer were already present when it formed. Three quarters decayed is different from three half-lives.",
    },
    {
      id: "est-biology-2-45",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Neuromuscular transmission",
      level: "application",
      difficulty: "medium",
      prompt:
        "At a human neuromuscular junction, an enzyme normally breaks down acetylcholine soon after its release. What is the immediate effect of blocking that enzyme after a single nerve impulse?",
      choices: [
        "The nerve terminal stops releasing its stored transmitter.",
        "The muscle receptors lose their ability to bind transmitter.",
        "The muscle membrane stays stimulated for longer than usual.",
        "The nerve impulse reverses direction along the motor axon.",
        "The muscle membrane returns to its resting state sooner.",
      ],
      answer: 2,
      explanation:
        "Acetylcholine persists in the synaptic cleft and continues activating receptors. Blocking its breakdown prolongs the signal. Blocking its release would instead reduce stimulation.",
    },
    {
      id: "est-biology-2-46",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Spindle checkpoint",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A drug prevents spindle microtubules from attaching to chromosomes in dividing root cells. DNA replication is unaffected and the spindle checkpoint works normally. Which cells should accumulate after treatment?",
      choices: [
        "Cells with single chromatids enclosed in two new nuclei",
        "Cells with half the original chromosome number at each pole",
        "Cells with unreplicated DNA and an intact nuclear envelope",
        "Cells with separated chromatids and a nearly complete cell plate",
        "Cells with condensed, paired sister chromatids that have yet to separate",
      ],
      answer: 4,
      explanation:
        "The checkpoint delays anaphase when kinetochores lack attachments. DNA has already replicated, so sister chromatids remain paired. Two new nuclei would require the cell to progress past this arrest.",
    },
    {
      id: "est-biology-2-47",
      part: "b",
      passageId: "bio2-codons",
      domain: "Genetics and Heredity",
      skill: "Synonymous substitutions",
      level: "application",
      difficulty: "medium",
      prompt:
        "Which observation explains why the substitution in M1 can leave the amino acid sequence of the enzyme unchanged?",
      choices: [
        "The ribosome skips the first codon shown.",
        "The altered codon now specifies valine.",
        "The first codon shown precedes the coding region.",
        "The altered codon still specifies glutamate.",
        "The third codon now signals termination.",
      ],
      answer: 3,
      explanation:
        "GAA and GAG both specify glutamate. The change to valine occurs in M2, where the second base of the first codon changes.",
    },
    {
      id: "est-biology-2-48",
      part: "b",
      passageId: "bio2-codons",
      domain: "Genetics and Heredity",
      skill: "Premature termination",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "M3 contains as much full-length enzyme mRNA as the normal strain. Which product would most directly explain its lack of enzyme activity?",
      choices: [
        "A full-length protein with valine replacing glutamate",
        "A shortened chain ending just after the leucine shown",
        "A longer chain with an extra tryptophan at its end",
        "A full-length protein missing only the tryptophan shown",
        "A shortened chain ending just before the leucine shown",
      ],
      answer: 1,
      explanation:
        "The ribosome adds leucine at CUU and encounters UGA next. Translation ends there, losing the rest of the protein. Simply skipping one tryptophan would require translation to resume past the stop.",
    },
    {
      id: "est-biology-2-49",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Self-incompatibility",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Open flowers on a plant set seed, but flowers enclosed in fine mesh do not. Inside identical mesh bags, flowers brushed with their own pollen fail to set seed, while flowers brushed with pollen from another plant of the same species set seed. Both pollen samples germinate in culture. Which conclusion is best supported?",
      choices: [
        "The mesh prevents enough light from reaching the developing seeds.",
        "The plant's own pollen grains are unable to germinate in any setting.",
        "The flowers form seeds whenever a brush touches the stigma.",
        "The flowers accept pollen from another plant but reject their own.",
        "The flowers require insect contact even after pollen is delivered.",
      ],
      answer: 3,
      explanation:
        "Under the same mesh, changing the source of viable pollen changes seed formation. Successful hand pollination inside the bags rules out lack of light or insect contact as the sole cause of failure.",
    },
    {
      id: "est-biology-2-50",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Hardy–Weinberg proportions",
      level: "application",
      difficulty: "hard",
      prompt:
        "A flower color gene has two alleles with complete dominance. In a population at Hardy–Weinberg equilibrium, 16% of plants display the recessive color. What is the frequency of the dominant allele?",
      choices: ["0.16", "0.36", "0.60", "0.40", "0.84"],
      answer: 2,
      check: "1-Math.sqrt(0.16)",
      explanation:
        "The recessive phenotype has frequency q² = 0.16, giving q = 0.40. The other allele has frequency 1 − 0.40 = 0.60. Subtracting 0.16 from 1 gives the dominant phenotype frequency instead.",
    },
    {
      id: "est-biology-2-51",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Alternative splicing",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A single gene in a leaf cell produces two proteins. The mature mRNAs have identical ends, but one lacks an internal stretch of 300 bases. Both are made from the same primary transcript, and the genomic DNA is intact. What best explains the difference?",
      choices: [
        "A ribosome begins translation at a later start codon.",
        "RNA polymerase stops before it reaches the final exon.",
        "A segment is removed from the chromosome before transcription.",
        "The two DNA strands serve as templates for separate transcripts.",
        "Different sets of exons are joined during RNA processing.",
      ],
      answer: 4,
      explanation:
        "Alternative splicing can omit an internal exon while retaining both ends. A later translation start might shorten a protein, but it would leave the mRNA sequence intact.",
    },
    {
      id: "est-biology-2-52",
      part: "b",
      passageId: "bio2-stream",
      domain: "Ecology",
      skill: "Nitrate assimilation",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Flow is steady between the two downstream stations, with no tributaries entering. Scientists add nitrate labeled with heavy nitrogen 3 km below the course. Which result would most directly link the downstream decrease in dissolved nitrate to its incorporation into organic matter?",
      choices: [
        "The label reaches the far station later than it reaches the near one.",
        "The label remains dissolved as nitrate throughout the sampled reach.",
        "The label appears in amino acids made by rooted aquatic plants.",
        "The label is recovered as nitrogen gas escaping from the sediment.",
        "The label is found in water that has seeped into the river banks.",
      ],
      answer: 2,
      explanation:
        "Labeled nitrogen in plant amino acids traces dissolved nitrate into organic matter. Labeled nitrogen gas would support denitrification, a different route by which nitrate can disappear from the water.",
    },
    {
      id: "est-biology-2-53",
      part: "b",
      passageId: "bio2-stream",
      domain: "Ecology",
      skill: "Reducing nutrient runoff",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Assume that fertilizer runoff accounts for most of the nitrate increase at the course. Which measure would address that source and give more fish species a chance to survive at the station with the fewest species?",
      choices: [
        "Establish a strip of deep-rooted vegetation between the fairways and the water.",
        "Release more individuals of the three fish species already at that station.",
        "Clear the river banks to provide the algae with additional sunlight.",
        "Aerate the water just before it reaches the farthest sampling station.",
        "Move the fertilizer application to the day before heavy rainfall.",
      ],
      answer: 0,
      explanation:
        "A planted strip slows runoff and takes up nutrients before they enter the river. This can reduce blooms and oxygen depletion 3 km downstream. Stocking the three resident species increases their numbers without improving water quality.",
    },
    {
      id: "est-biology-2-54",
      part: "b",
      domain: "Body Systems and Plants",
      skill: "Nephron mass balance",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Fluid entering a human nephron contains 1.0 g/L of glucose and 0.3 g/L of urea. The final urine contains no glucose and 20 g/L of urea. Assume all filtered glucose is reabsorbed and the amount of urea excreted cannot exceed the amount filtered. For each liter filtered, what mass of glucose and what minimum volume of fluid return to the blood?",
      choices: [
        "0 g and 0.985 L",
        "1.0 g and 0.985 L",
        "1.0 g and 0.015 L",
        "0.3 g and 0.985 L",
        "1.0 g and 0.700 L",
      ],
      answer: 1,
      check: "1.0*1-0*(0.3/20) === 1 && (1-0.3/20) === 0.985",
      explanation:
        "One liter supplies 1.0 g of glucose and at most 0.3 g of urea for excretion. At 20 g/L the urine volume is at most 0.3 ÷ 20 = 0.015 L. That is the volume left in the tubule, so at least 0.985 L returns to the blood along with the full gram of glucose.",
    },
    {
      id: "est-biology-2-55",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Transitional fossils",
      level: "application",
      difficulty: "medium",
      prompt:
        "A fossil skeleton has impressions of flight feathers alongside jaws with teeth and a long tail supported by many vertebrae. What makes the fossil informative about the origin of birds?",
      choices: [
        "It combines birdlike plumage with skeletal traits of earlier dinosaurs.",
        "It identifies the exact individual ancestral to every living bird.",
        "It shows that a short bony tail was required for feathers to form.",
        "It places the loss of teeth before the appearance of feathers.",
        "It shows that feathers and teeth arose in separate, unrelated lineages.",
      ],
      answer: 0,
      explanation:
        "The fossil preserves a combination expected during the transition to modern birds. Its teeth show that feathers could be present before tooth loss. Such a combination does not establish direct ancestry.",
    },
    {
      id: "est-biology-2-56",
      part: "b",
      domain: "Cell Structure and Molecular Biology",
      skill: "Carbon fixation intermediates",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "In brightly lit algae, a five-carbon acceptor reacts with CO₂ to yield two molecules of a three-carbon product. Other reactions use that product to regenerate the acceptor. The CO₂ supply is suddenly cut off, but regeneration continues briefly. What happens to the two pools in the first few seconds?",
      choices: [
        "Both the acceptor and the product accumulate.",
        "The acceptor decreases and the product accumulates.",
        "Both the acceptor and the product decrease.",
        "The acceptor stays constant and the product accumulates.",
        "The acceptor accumulates and the product decreases.",
      ],
      answer: 4,
      explanation:
        "Carbon fixation stops consuming the acceptor and stops supplying the three-carbon product. Regeneration still drains the product to make more acceptor. The reverse pattern would follow a block in regeneration while fixation continued.",
    },
    {
      id: "est-biology-2-57",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Independent probabilities",
      level: "application",
      difficulty: "medium",
      prompt:
        "At an autosomal locus, one parent is Aa and the other is aa. Assume equal probabilities of XX and XY offspring, independent of this locus. What is the probability that their next child is both Aa and XX?",
      choices: ["1/2", "1/4", "1/8", "3/4", "1/16"],
      answer: 1,
      check: "(1/2)*1*(1/2)",
      explanation:
        "The heterozygous parent passes A half the time, and the other parent always passes a. Multiplying the probability of Aa by the independent probability of XX gives 1/2 × 1/2 = 1/4. The value 1/2 accounts for just one condition.",
    },
    {
      id: "est-biology-2-58",
      part: "b",
      passageId: "bio2-peas",
      domain: "Cell Structure and Molecular Biology",
      skill: "Gas balance in respiration",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "At 30 °C, students repeat the sprouting seed trial without the carbon dioxide absorber. The seeds oxidize glucose aerobically at the original rate. Half the carbon dioxide released now dissolves in the liquid. If oxygen comes entirely from the gas phase, by how much should gas volume decrease in one hour?",
      choices: ["2.45 mL", "0 mL", "4.90 mL", "7.35 mL", "9.80 mL"],
      answer: 0,
      check: "4.9 - 4.9*(6/6)*(1-0.5)",
      explanation:
        "Oxidizing glucose releases six carbon dioxide molecules for every six oxygen molecules used. Of the 4.9 mL of carbon dioxide produced, only 2.45 mL enters the gas phase. That replaces half the oxygen used. A zero decrease would require all the carbon dioxide to remain in the gas phase.",
    },
    {
      id: "est-biology-2-59",
      part: "b",
      domain: "Classification and Evolution",
      skill: "Adaptive radiation",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "One ancestral finch species reached an island chain. Its descendants now include seed crushers, insect catchers and nectar feeders. DNA evidence groups all these island species together, even though each resembles a different mainland bird with a similar diet. Which history best explains the island diversity?",
      choices: [
        "Several unrelated mainland specialists colonized the islands independently.",
        "A single population retained the same diet while its beaks changed by chance.",
        "The ancestral finches diversified into feeding specialists.",
        "Each island species arose by crossing two different mainland specialists.",
        "Separate mainland lineages acquired identical DNA as they adopted similar diets.",
      ],
      answer: 2,
      explanation:
        "A single island branch with many feeding specializations fits adaptive radiation. Resemblance to mainland birds could reflect similar feeding demands. Separate colonizations by those birds would usually group each island species with its mainland relative.",
    },
    {
      id: "est-biology-2-60",
      part: "b",
      domain: "Genetics and Heredity",
      skill: "Reading frame restoration",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A single base is deleted near the beginning of a coding sequence. A single base is then inserted farther along the same sequence, before the original stop codon. No stop codon occurs between the changes. Which prediction best describes translation if initiation is unaffected?",
      choices: [
        "Only the amino acid at the deletion can change because the final length is restored.",
        "Every codon after the insertion shifts by one more base in the same direction.",
        "The original amino acids are restored throughout because the two changes cancel.",
        "The frame shifts between the edits and is restored downstream.",
        "Translation ends at the deletion and restarts automatically at the inserted base.",
      ],
      answer: 3,
      explanation:
        "The deletion changes how bases are grouped into triplets. The insertion restores the original spacing downstream, but the intervening bases have already been read in a different frame. Equal final length does not guarantee an identical protein.",
    },
  ],
};
