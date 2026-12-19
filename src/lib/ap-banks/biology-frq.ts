import type { ApBank, ApFrq, ApRandom } from "../ap-forms";

/**
 * AP Biology free response: two long questions (8-10 points, data and graphing) and four short
 * questions (4 points each) per test. Every organism, experiment and data set below is invented.
 */

const frq: ApFrq[] = [
  // ---------------------------------------------------------------- long questions
  {
    id: "biof-peroxidase-temperature",
    skill: "Interpreting and evaluating experimental results",
    title: "Temperature and a root peroxidase",
    stimulus: {
      id: "biof-peroxidase-temperature-stim",
      title: "Peroxidase from turnip root",
      paragraphs: [
        "A student extracted peroxidase from turnip root. The enzyme converts hydrogen peroxide and a colorless dye (guaiacol) into a brown product. The student mixed equal volumes of extract, dye and hydrogen peroxide in tubes held at six temperatures. After 60 seconds a colorimeter measured the absorbance of the brown product at 470 nm. Each value is the mean of three trials; higher absorbance means more product.",
      ],
      table: {
        caption: "Table 1. Product absorbance after 60 seconds",
        headers: ["Temperature (°C)", "Mean absorbance at 470 nm"],
        rows: [
          ["10", "0.12"],
          ["20", "0.27"],
          ["30", "0.51"],
          ["40", "0.78"],
          ["50", "0.45"],
          ["60", "0.06"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "Identify one variable the student must keep constant at every temperature, and describe a negative control tube that would let the student confirm the brown color comes from enzyme activity.",
        guide: [
          "1 point: identifies a variable held constant (for example volume or concentration of extract, hydrogen peroxide or dye; pH; reaction time).",
          "1 point: describes a control that lacks active enzyme (for example boiled extract or buffer in place of extract) and states that it should produce little or no color.",
        ],
        sample:
          "The student must keep the pH of the buffer the same in every tube, because pH also changes enzyme shape. A negative control tube would contain boiled extract in place of fresh extract, and it should stay nearly colorless, showing the brown color needs active enzyme.",
      },
      {
        label: "(b)",
        prompt:
          "Construct a graph of the data in Table 1 on the grid provided in your answer. Describe how you would label and scale the axes and what you would plot.",
        guide: [
          "1 point: places temperature on the horizontal axis and absorbance on the vertical axis, each labeled with units.",
          "1 point: uses a uniform, appropriate scale on each axis (for example 0 to 70 °C in steps of 10, and 0 to 0.9 in steps of 0.1).",
          "1 point: plots all six points accurately and connects them with a line or smooth curve.",
        ],
        sample:
          "I would label the x-axis 'Temperature (°C)' from 0 to 70 in steps of 10 and the y-axis 'Mean absorbance at 470 nm' from 0 to 0.9 in steps of 0.1. I would plot (10, 0.12), (20, 0.27), (30, 0.51), (40, 0.78), (50, 0.45) and (60, 0.06), then connect the points with a line that rises to a peak at 40 °C and falls steeply after that.",
      },
      {
        label: "(c)",
        prompt:
          "Describe the trend in the data from 10 °C to 60 °C and explain, at the molecular level, why absorbance is lower at 60 °C than at 40 °C.",
        guide: [
          "1 point: describes that absorbance increases from 10 °C to 40 °C and then decreases from 40 °C to 60 °C.",
          "1 point: explains that high temperature denatures the enzyme, changing the shape of the active site so substrate no longer binds and less product forms.",
        ],
        sample:
          "Absorbance rises as temperature goes from 10 °C up to 40 °C, then falls sharply at 50 °C and 60 °C. At 60 °C the heat breaks the weak bonds that hold the enzyme's tertiary structure, so the active site loses its shape, substrate cannot bind well, and little product forms.",
      },
      {
        label: "(d)",
        prompt:
          "Calculate the average rate of change in absorbance per degree Celsius between 20 °C and 30 °C. Show your work.",
        guide: [
          "1 point: (0.51 − 0.27) ÷ (30 − 20) = 0.024 absorbance units per °C, with work shown.",
        ],
        sample:
          "The change in absorbance is 0.51 − 0.27 = 0.24 over a 10 °C change, so the rate is 0.24 ÷ 10 = 0.024 absorbance units per °C.",
      },
      {
        label: "(e)",
        prompt:
          "A competitive inhibitor is added to the tube held at 40 °C. Predict the effect on absorbance and justify your prediction.",
        guide: [
          "1 point: predicts absorbance decreases (less product forms in 60 seconds) AND justifies that the inhibitor competes with the substrate for the active site, reducing the number of enzyme-substrate complexes.",
        ],
        sample:
          "Absorbance at 40 °C would decrease, because the competitive inhibitor binds to the active site and blocks hydrogen peroxide or dye from binding, so fewer enzyme-substrate complexes form and less brown product accumulates in 60 seconds.",
      },
    ],
  },
  {
    id: "biof-leaf-disk-light",
    skill: "Interpreting and evaluating experimental results",
    title: "Light intensity and leaf-disk flotation",
    stimulus: {
      id: "biof-leaf-disk-light-stim",
      title: "Sun leaves and shade leaves",
      paragraphs: [
        "Students compared photosynthesis in leaves collected from a shrub growing in full sun and from the same species growing under a dense canopy. They punched 10 disks from each kind of leaf, removed the air from the disks, and placed them in a bicarbonate solution under lamps of different intensity. They counted how many disks floated after 10 minutes. Values are means of five trials.",
      ],
      table: {
        caption: "Table 1. Mean number of disks floating after 10 minutes",
        headers: [
          "Light intensity (µmol photons m⁻² s⁻¹)",
          "Sun-leaf disks floating",
          "Shade-leaf disks floating",
        ],
        rows: [
          ["0", "0", "0"],
          ["100", "2", "3"],
          ["200", "4", "5"],
          ["400", "7", "6"],
          ["800", "9", "6"],
          ["1200", "9", "6"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "State a null hypothesis for the comparison of sun leaves and shade leaves at a light intensity of 800 µmol photons m⁻² s⁻¹.",
        guide: [
          "1 point: states that there is no difference (any difference is due to chance) in the number of disks floating between sun leaves and shade leaves at 800 µmol photons m⁻² s⁻¹.",
        ],
        sample:
          "There is no significant difference between the mean number of sun-leaf disks and shade-leaf disks that float at 800 µmol photons m⁻² s⁻¹; any difference is due to chance.",
      },
      {
        label: "(b)",
        prompt:
          "Construct a graph of the data for both kinds of leaves. Describe the axes, the scale, and how the two data sets are shown.",
        guide: [
          "1 point: places light intensity on the horizontal axis and number of disks floating on the vertical axis, with labels and units.",
          "1 point: uses appropriate, uniform scales (for example 0 to 1200 and 0 to 10).",
          "1 point: plots both data sets as separate, identified lines or point sets and plots all points correctly.",
        ],
        sample:
          "The x-axis is 'Light intensity (µmol photons m⁻² s⁻¹)' from 0 to 1200 in equal steps and the y-axis is 'Mean disks floating after 10 min' from 0 to 10. I would plot sun leaves as one line and shade leaves as a second line with a legend, and each line would use every point in Table 1.",
      },
      {
        label: "(c)",
        prompt:
          "Identify which kind of leaf reaches its maximum response at the lower light intensity, and support your answer with data.",
        guide: [
          "1 point: identifies shade leaves AND supports with data (the response levels off at 6 disks from 400 µmol, while sun leaves keep rising to 800 µmol).",
        ],
        sample:
          "Shade leaves reach their maximum at the lower intensity, since they stay at 6 floating disks from 400 µmol photons m⁻² s⁻¹ onward, while sun leaves keep increasing until 800 µmol photons m⁻² s⁻¹.",
      },
      {
        label: "(d)",
        prompt:
          "Explain why the disks float as photosynthesis proceeds, and explain why sodium bicarbonate is added to the solution.",
        guide: [
          "1 point: explains that oxygen produced in photosynthesis collects in the air spaces of the disk, lowering its density so it floats.",
          "1 point: explains that bicarbonate supplies carbon dioxide, which is needed for carbon fixation in the Calvin cycle.",
        ],
        sample:
          "Photosynthesis in the disk releases oxygen gas, which collects in the air spaces and makes the disk less dense than the solution, so it rises. The bicarbonate solution is a source of carbon dioxide, which the disks need for carbon fixation in the Calvin cycle.",
      },
      {
        label: "(e)",
        prompt:
          "Calculate the percent increase in the mean number of sun-leaf disks floating when light intensity increases from 200 to 400 µmol photons m⁻² s⁻¹.",
        guide: ["1 point: (7 − 4) ÷ 4 × 100 = 75% increase, with work shown."],
        sample:
          "The increase is 7 − 4 = 3 disks, and 3 ÷ 4 = 0.75, so the number of sun-leaf disks floating increases by 75%.",
      },
      {
        label: "(f)",
        prompt:
          "The sun-leaf response stays at 9 disks between 800 and 1200 µmol photons m⁻² s⁻¹. Justify why increasing the light further does not increase the response.",
        guide: [
          "1 point: justifies that light is no longer the limiting factor; another factor (carbon dioxide supply, enzyme such as rubisco, or the number of photosystems) limits the rate, so extra light is not used.",
        ],
        sample:
          "At these intensities the light reactions already supply more energy than the rest of the process can use, so another factor such as carbon dioxide availability or the amount of rubisco limits the rate, and extra light cannot raise it.",
      },
    ],
  },
  {
    id: "biof-operon-strains",
    skill: "Interpreting and evaluating experimental results",
    title: "Regulation of a sugar-digesting operon",
    stimulus: {
      id: "biof-operon-strains-stim",
      title: "Four strains of a bacterium",
      paragraphs: [
        "In a bacterium, genes for digesting the sugar lactose are controlled as an inducible operon. A repressor protein is encoded by a separate gene. Researchers grew four strains with and without lactose and measured the activity of the enzyme β-galactosidase, which is encoded by the operon, in arbitrary units. Strain 1 is the wild type. Strain 2 has a mutation in the operator. Strain 3 has a deletion of the gene that encodes the repressor. Strain 4 has a mutation in the promoter that prevents RNA polymerase from binding.",
      ],
      table: {
        caption: "Table 1. β-galactosidase activity (arbitrary units)",
        headers: ["Strain", "No lactose", "With lactose"],
        rows: [
          ["1 (wild type)", "1", "100"],
          ["2 (operator mutation)", "95", "98"],
          ["3 (repressor gene deleted)", "92", "96"],
          ["4 (promoter mutation)", "1", "2"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "Describe how the repressor controls expression of the operon in the wild-type strain when no lactose is present.",
        guide: [
          "1 point: describes that the repressor binds to the operator and blocks RNA polymerase, so the genes are not transcribed.",
        ],
        sample:
          "Without lactose the repressor protein binds to the operator, which physically blocks RNA polymerase from moving along the DNA, so the enzyme genes are not transcribed and activity stays near 1.",
      },
      {
        label: "(b)",
        prompt:
          "Explain why β-galactosidase activity in the wild type increases when lactose is added.",
        guide: [
          "1 point: explains that lactose (or its isomer) binds to the repressor, changing its shape so it releases the operator, allowing RNA polymerase to transcribe the genes.",
        ],
        sample:
          "A lactose derivative binds to the repressor and changes its shape, so it can no longer stay on the operator. RNA polymerase can then transcribe the operon, and more β-galactosidase is made.",
      },
      {
        label: "(c)",
        prompt:
          "Identify the two strains whose results are most similar, and explain how mutations in two different locations can produce the same phenotype.",
        guide: [
          "1 point: identifies Strains 2 and 3.",
          "1 point: explains that in each strain the operator is not occupied by a functional repressor (the operator cannot bind it, or no repressor exists), so transcription occurs without lactose.",
        ],
        sample:
          "Strains 2 and 3 give nearly the same results. In Strain 2 the repressor cannot recognize the altered operator, and in Strain 3 no repressor is made, so in both cases nothing blocks RNA polymerase and the operon is transcribed whether or not lactose is present.",
      },
      {
        label: "(d)",
        prompt:
          "Predict the activity of Strain 4 grown with lactose, and justify your prediction using the data and your knowledge of transcription.",
        guide: [
          "1 point: predicts activity stays low (about 1 to 2 units).",
          "1 point: justifies that without a functional promoter RNA polymerase cannot bind, so transcription cannot start even when the repressor is released from the operator.",
        ],
        sample:
          "Strain 4 would stay low, about 1 to 2 units, even with lactose, as the data show. Lactose releases the repressor, but RNA polymerase cannot bind the mutated promoter, so transcription of the operon cannot begin.",
      },
      {
        label: "(e)",
        prompt:
          "Construct a bar graph of the data in Table 1. Describe how you would label and scale the axes and arrange the bars.",
        guide: [
          "1 point: labels the horizontal axis with the strains (and the vertical axis 'β-galactosidase activity (arbitrary units)').",
          "1 point: uses an appropriate scale for the vertical axis (for example 0 to 100 or 0 to 110 in equal steps).",
          "1 point: draws paired bars (no lactose and with lactose) for each strain with a key, at the correct heights.",
        ],
        sample:
          "The x-axis would list Strains 1 through 4 and the y-axis would be 'β-galactosidase activity (arbitrary units)' from 0 to 110 in steps of 10. Each strain would have two adjacent bars, one for no lactose and one for with lactose, shaded differently with a key, at heights matching Table 1.",
      },
      {
        label: "(f)",
        prompt:
          "Calculate how many times greater the activity in the wild type is with lactose than without lactose.",
        guide: ["1 point: 100 ÷ 1 = 100-fold increase."],
        sample:
          "Activity with lactose is 100 and activity without lactose is 1, so 100 ÷ 1 shows the wild type has a 100-fold increase in activity when lactose is present.",
      },
    ],
  },
  {
    id: "biof-beetle-chi-square",
    skill: "Interpreting and evaluating experimental results",
    title: "Inheritance of two traits in a beetle",
    stimulus: {
      id: "biof-beetle-chi-square-stim",
      title: "Wing texture and antenna length",
      paragraphs: [
        "In a species of beetle, wing texture and antenna length are each controlled by one gene. Smooth wings (S) are dominant to ridged wings (s). Long antennae (L) are dominant to short antennae (l). Researchers crossed beetles that were heterozygous for both genes and counted 640 offspring. In a second experiment they crossed a beetle heterozygous for both genes with a beetle that was homozygous recessive for both genes and counted 1,000 offspring.",
      ],
      tables: [
        {
          caption: "Table 1. Offspring of the cross SsLl × SsLl",
          headers: ["Phenotype", "Observed number"],
          rows: [
            ["Smooth, long", "372"],
            ["Smooth, short", "108"],
            ["Ridged, long", "126"],
            ["Ridged, short", "34"],
          ],
        },
        {
          caption: "Table 2. Offspring of the cross SsLl × ssll",
          headers: ["Phenotype", "Observed number"],
          rows: [
            ["Smooth, long", "420"],
            ["Ridged, short", "410"],
            ["Smooth, short", "85"],
            ["Ridged, long", "85"],
          ],
        },
      ],
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "State the null hypothesis for the cross in Table 1 that the researchers would test with a chi-square test.",
        guide: [
          "1 point: states that there is no difference between observed and expected numbers (offspring follow a 9:3:3:1 ratio) because the genes assort independently.",
        ],
        sample:
          "The null hypothesis is that the two genes assort independently, so the observed offspring fit a 9:3:3:1 ratio and any difference from the expected numbers is due to chance.",
      },
      {
        label: "(b)",
        prompt:
          "Calculate the chi-square value for the data in Table 1. Show your expected numbers and your work. Use χ² = Σ (o − e)² ÷ e.",
        guide: [
          "1 point: calculates the expected numbers 360, 120, 120 and 40.",
          "1 point: calculates χ² = 0.40 + 1.20 + 0.30 + 0.90 = 2.8 (accept 2.8).",
        ],
        sample:
          "Expected numbers from 640 offspring are 360, 120, 120 and 40. Then χ² = (372−360)²/360 + (108−120)²/120 + (126−120)²/120 + (34−40)²/40 = 0.40 + 1.20 + 0.30 + 0.90 = 2.8.",
      },
      {
        label: "(c)",
        prompt:
          "The critical value at p = 0.05 is 7.81 for the appropriate degrees of freedom. State the degrees of freedom and explain whether the researchers should reject the null hypothesis.",
        guide: [
          "1 point: states 3 degrees of freedom (four phenotype classes minus 1).",
          "1 point: concludes that the researchers fail to reject the null hypothesis because 2.8 is less than 7.81, so the deviation can be due to chance.",
        ],
        sample:
          "There are four phenotype classes, so the degrees of freedom are 3. The calculated value, 2.8, is less than the critical value, 7.81, so the researchers fail to reject the null hypothesis; the differences are consistent with chance.",
      },
      {
        label: "(d)",
        prompt:
          "Describe the event in meiosis that produces a 9:3:3:1 ratio when two genes are on different chromosomes.",
        guide: [
          "1 point: describes independent assortment, the random orientation of homologous pairs at metaphase I, so alleles of the two genes separate into gametes independently.",
        ],
        sample:
          "Each homologous pair lines up at metaphase I in a random orientation, independent of other pairs, so the S and L alleles combine into gametes in all four ways equally often, which produces a 9:3:3:1 ratio after random fertilization.",
      },
      {
        label: "(e)",
        prompt:
          "Using Table 2, calculate the recombination frequency between the two genes, expressed as a percent.",
        guide: ["1 point: (85 + 85) ÷ 1000 × 100 = 17%, with work shown."],
        sample:
          "The recombinant offspring are smooth short and ridged long, 85 + 85 = 170, and 170 ÷ 1000 × 100 = 17% recombination, or 17 map units.",
      },
      {
        label: "(f)",
        prompt:
          "Explain how the data in Table 2 show that the two genes are linked rather than assorting independently.",
        guide: [
          "1 point: explains that independent assortment would give about 25% of each phenotype, but parental types are far more common (83%) than recombinants, so the genes are near each other on the same chromosome.",
        ],
        sample:
          "If the genes assorted independently, each of the four phenotypes would make up about 25% of the offspring. Instead, the two parental phenotypes make up 83% of the offspring, so the genes are linked on the same chromosome and are only separated by crossing over.",
      },
    ],
  },
  {
    id: "biof-potato-water-potential",
    skill: "Interpreting and evaluating experimental results",
    title: "Water potential in potato tissue",
    stimulus: {
      id: "biof-potato-water-potential-stim",
      title: "Potato cores in sucrose solutions",
      paragraphs: [
        "Students cut 12 cores from one potato and found the mass of each. They placed two cores in each of six beakers of sucrose solution of different molarity. After 24 hours at 22 °C they removed the cores, blotted them, and found each mass again. The table gives the mean percent change in mass.",
        "Equations: Ψ = Ψp + Ψs and Ψs = −iCRT, where i = 1 for sucrose, C is molarity, R = 0.0831 liter bars per mole K, and T is temperature in kelvin (K = °C + 273). Ψp of an open beaker is 0.",
      ],
      table: {
        caption: "Table 1. Mean percent change in mass of potato cores",
        headers: ["Sucrose molarity (M)", "Mean percent change in mass"],
        rows: [
          ["0.0", "+18"],
          ["0.2", "+9"],
          ["0.4", "+2"],
          ["0.6", "−6"],
          ["0.8", "−12"],
          ["1.0", "−17"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "Identify the dependent variable in this experiment, and explain why the students used percent change in mass instead of the final mass of each core.",
        guide: [
          "1 point: identifies the percent change in mass of the potato cores as the dependent variable.",
          "1 point: explains that percent change accounts for cores starting with different masses, so results can be compared.",
        ],
        sample:
          "The dependent variable is the percent change in mass of the potato cores. Percent change is used because the cores did not all begin with exactly the same mass, so a percentage lets the results be compared fairly.",
      },
      {
        label: "(b)",
        prompt:
          "Construct a graph of the data in Table 1. Describe the axes, scales, and how you would show the data, including how the graph can be used to find where the line crosses zero.",
        guide: [
          "1 point: labels the horizontal axis 'Sucrose molarity (M)' and the vertical axis 'Mean percent change in mass'.",
          "1 point: uses uniform scales that include negative values on the vertical axis (for example −20 to +20).",
          "1 point: plots all six points accurately and draws a line through them that crosses the horizontal axis.",
        ],
        sample:
          "The x-axis would be 'Sucrose molarity (M)' from 0 to 1.0 in steps of 0.2 and the y-axis 'Mean percent change in mass' from −20 to +20 in steps of 5. I would plot all six points and draw a line through them, which falls from +18 and crosses the x-axis between 0.4 M and 0.6 M.",
      },
      {
        label: "(c)",
        prompt:
          "Using your graph, estimate the sucrose molarity at which the potato cores neither gain nor lose mass.",
        guide: ["1 point: estimates about 0.45 M (accept 0.4 to 0.5 M)."],
        sample:
          "The line crosses zero percent change between 0.4 M (+2) and 0.6 M (−6), at about 0.45 M.",
      },
      {
        label: "(d)",
        prompt:
          "Calculate the solute potential of the sucrose solution at your estimate from part (c) at 22 °C. Show your work.",
        guide: [
          "1 point: Ψs = −(1)(0.45)(0.0831)(295) ≈ −11 bars (consistent with the student's estimate), with work shown.",
        ],
        sample:
          "T = 22 + 273 = 295 K, so Ψs = −iCRT = −(1)(0.45)(0.0831)(295) ≈ −11 bars. Since Ψp is 0 in an open beaker, the water potential of this solution equals the potato core's.",
      },
      {
        label: "(e)",
        prompt:
          "Describe the direction of net water movement for a core in the 1.0 M solution, and explain what happens to the cells of the core.",
        guide: [
          "1 point: net water movement out of the cells into the solution, because the solution has a lower water potential than the cells.",
          "1 point: explains that the cells lose turgor pressure (the protoplast shrinks away from the cell wall, plasmolysis), so the core becomes limp and loses mass.",
        ],
        sample:
          "Water moves out of the potato cells into the 1.0 M solution because the solution has the lower water potential. The cells lose turgor pressure and the cell membrane pulls away from the cell wall, so the core becomes soft and loses mass.",
      },
    ],
  },

  // ---------------------------------------------------------------- short questions
  {
    id: "biof-antibiotic-fungus",
    skill: "Scientific investigation",
    title: "A fungus extract and bacterial growth",
    intro:
      "A researcher isolates a soil fungus and suspects that an extract from it stops the growth of the bacterium Staphylococcus epidermidis. She plans to spread the bacteria evenly on agar plates, place small paper disks soaked in different liquids on each plate, incubate the plates for 24 hours, and measure the clear zone around each disk.",
    parts: [
      {
        label: "(a)",
        prompt:
          "Identify an appropriate negative control disk and explain its purpose in the investigation.",
        guide: [
          "1 point: identifies a disk soaked only in the solvent used to make the extract (sterile water or solvent).",
          "1 point: explains that this shows that any clear zone is caused by the extract and not by the solvent or the paper disk.",
        ],
        sample:
          "The negative control would be a disk soaked only in the solvent used to dissolve the extract. It shows that any clear zone around the extract disk is caused by the extract itself and not by the solvent or the paper.",
      },
      {
        label: "(b)",
        prompt:
          "Predict the result on the plate if the extract contains a substance that inhibits growth of the bacteria.",
        guide: [
          "1 point: predicts a clear zone (no bacterial growth) around the extract disk that is larger than around the control disk.",
        ],
        sample:
          "If the extract is effective, a clear zone with no bacterial growth would surround the extract disk, and it would be larger than any zone around the control disk.",
      },
      {
        label: "(c)",
        prompt:
          "Justify the use of several replicate plates for each treatment.",
        guide: [
          "1 point: justifies that replicates allow the researcher to average results and reduce the effect of random variation, so conclusions are more reliable.",
        ],
        sample:
          "Replicate plates let the researcher calculate a mean zone diameter, which reduces the effect of random variation between plates and makes the conclusion about the extract more reliable.",
      },
    ],
  },
  {
    id: "biof-uncoupler",
    skill: "Conceptual analysis",
    title: "A chemical that makes the inner mitochondrial membrane leaky",
    intro:
      "A researcher adds a chemical to isolated mitochondria that has plenty of pyruvate and oxygen. The chemical lets hydrogen ions pass freely through the inner mitochondrial membrane, but it does not inhibit any protein of the electron transport chain or ATP synthase.",
    parts: [
      {
        label: "(a)",
        prompt:
          "Describe how the electron transport chain normally creates a hydrogen ion gradient.",
        guide: [
          "1 point: describes that energy released as electrons move through the chain is used to pump H⁺ from the matrix into the intermembrane space.",
        ],
        sample:
          "As electrons pass between carriers of the electron transport chain, the energy released is used to pump hydrogen ions from the matrix across the inner membrane into the intermembrane space, creating a gradient.",
      },
      {
        label: "(b)",
        prompt:
          "Predict how the chemical will affect ATP synthesis and the rate of oxygen consumption, and justify each prediction.",
        guide: [
          "1 point: predicts ATP synthesis decreases AND justifies that without a gradient H⁺ does not flow through ATP synthase.",
          "1 point: predicts oxygen consumption stays the same or increases AND justifies that electron transport continues (and speeds up because no gradient opposes pumping), with oxygen as the final electron acceptor.",
        ],
        sample:
          "ATP synthesis would fall because hydrogen ions leak back across the membrane, so no gradient remains to drive ions through ATP synthase. Oxygen consumption would stay high or even rise, because the electron transport chain is not inhibited and keeps passing electrons to oxygen with no gradient pushing back.",
      },
      {
        label: "(c)",
        prompt: "Explain why the temperature of the mitochondria increases after the chemical is added.",
        guide: [
          "1 point: explains that the energy that would have been stored in the gradient and used to make ATP is released as heat.",
        ],
        sample:
          "The energy from electron transport is no longer stored in a gradient to make ATP, so it is released as heat, and the temperature of the mitochondria goes up.",
      },
    ],
  },
  {
    id: "biof-camp-signal",
    skill: "Analysis of a model or visual representation",
    title: "A cell-signaling pathway",
    stimulus: {
      id: "biof-camp-signal-stim",
      title: "Model of a hormone pathway in a liver cell",
      table: {
        caption: "Steps in the model",
        headers: ["Step", "Event"],
        rows: [
          ["1", "A hormone binds to a G protein-coupled receptor on the cell surface."],
          ["2", "The receptor activates a G protein."],
          ["3", "The G protein activates adenylyl cyclase, which converts ATP to cyclic AMP (cAMP)."],
          ["4", "cAMP activates protein kinase A."],
          ["5", "Protein kinase A phosphorylates enzymes that break down glycogen to glucose."],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt: "Identify the second messenger in the model.",
        guide: ["1 point: identifies cAMP (cyclic AMP)."],
        sample:
          "The second messenger in the model is cyclic AMP, which carries the signal from the receptor inside the cell.",
      },
      {
        label: "(b)",
        prompt: "Describe how the pathway can amplify the response to a small amount of hormone.",
        guide: [
          "1 point: describes that one activated enzyme (such as adenylyl cyclase or protein kinase A) acts on many molecules, so each step produces many more activated molecules.",
        ],
        sample:
          "One activated adenylyl cyclase makes many cAMP molecules, and each protein kinase A phosphorylates many enzymes, so a small amount of hormone produces a large cellular response.",
      },
      {
        label: "(c)",
        prompt:
          "A mutation makes adenylyl cyclase active all the time. Predict the effect on glucose release by the cell when no hormone is present, and justify your prediction.",
        guide: [
          "1 point: predicts the cell releases glucose (breaks down glycogen) even without hormone.",
          "1 point: justifies that cAMP is continually produced, so protein kinase A stays active without any signal from the receptor.",
        ],
        sample:
          "The cell would break down glycogen and release glucose even with no hormone present. The mutant adenylyl cyclase keeps making cAMP, which keeps protein kinase A active, so the pathway stays on without receptor signaling.",
      },
    ],
  },
  {
    id: "biof-finch-drought",
    skill: "Analysis of data",
    title: "Beak depth in a seed-eating bird after a drought",
    stimulus: {
      id: "biof-finch-drought-stim",
      title: "An island population of seed-eating finches",
      paragraphs: [
        "A drought on an island killed most of the small, soft seeds eaten by a population of ground finches, leaving mostly large, hard seeds. Researchers measured the beak depth of every adult bird before the drought and of the surviving adults and their offspring after the drought. Beak depth is strongly heritable in this species.",
      ],
      table: {
        caption: "Mean beak depth",
        headers: ["Group", "Mean beak depth (mm)"],
        rows: [
          ["Adults before the drought", "9.2"],
          ["Surviving adults after the drought", "9.8"],
          ["Offspring of the survivors", "9.7"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt: "Identify the type of natural selection shown by the data.",
        guide: ["1 point: identifies directional selection."],
        sample:
          "The data show directional selection, because the mean beak depth shifted toward one extreme, deeper beaks, after the drought.",
      },
      {
        label: "(b)",
        prompt:
          "Calculate the percent change in mean beak depth from the adults before the drought to the surviving adults.",
        guide: ["1 point: (9.8 − 9.2) ÷ 9.2 × 100 ≈ 6.5% increase, with work shown."],
        sample:
          "The change is 9.8 − 9.2 = 0.6 mm, and 0.6 ÷ 9.2 × 100 ≈ 6.5%, so mean beak depth increased by about 6.5%.",
      },
      {
        label: "(c)",
        prompt:
          "Explain how the drought led to the difference between the adults before the drought and the surviving adults.",
        guide: [
          "1 point: explains that birds with deeper beaks could crack the large, hard seeds, so they survived and reproduced more than birds with shallower beaks.",
        ],
        sample:
          "Large, hard seeds were the main food left, and birds with deeper beaks could open them, so those birds survived and reproduced more than birds with shallower beaks.",
      },
      {
        label: "(d)",
        prompt:
          "Justify the claim that the change in the offspring is evolution and not just a change in individual birds.",
        guide: [
          "1 point: justifies that the offspring also have deeper beaks (9.7 mm), showing the trait is inherited, so allele frequencies in the population changed between generations.",
        ],
        sample:
          "The offspring of the survivors also have a mean beak depth of 9.7 mm, which is deeper than the original population. Because the trait is passed on, the frequency of alleles for deep beaks in the population has changed, which is evolution.",
      },
    ],
  },
  {
    id: "biof-vertebrate-cladogram",
    skill: "Analysis of a model or visual representation",
    title: "Building a cladogram from shared traits",
    stimulus: {
      id: "biof-vertebrate-cladogram-stim",
      title: "Character table for five animals",
      table: {
        caption: "Presence (+) or absence (−) of traits",
        headers: ["Animal", "Jaws", "Four limbs", "Amniotic egg", "Hair"],
        rows: [
          ["Lamprey", "−", "−", "−", "−"],
          ["Trout", "+", "−", "−", "−"],
          ["Frog", "+", "+", "−", "−"],
          ["Lizard", "+", "+", "+", "−"],
          ["Mouse", "+", "+", "+", "+"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt: "Identify the outgroup in the set of animals and justify your choice.",
        guide: [
          "1 point: identifies the lamprey AND justifies that it lacks all the traits in the table, so it diverged earliest.",
        ],
        sample:
          "The lamprey is the outgroup, because it has none of the traits in the table, which means it branched off before the other animals evolved those traits.",
      },
      {
        label: "(b)",
        prompt:
          "Identify the animal most closely related to the mouse, and explain how the table supports your answer.",
        guide: [
          "1 point: identifies the lizard.",
          "1 point: explains that the lizard and the mouse share the amniotic egg, a derived trait that the frog does not have, so they share a more recent common ancestor.",
        ],
        sample:
          "The lizard is most closely related to the mouse. Both have an amniotic egg, a derived trait the frog lacks, which indicates that the lizard and mouse share a more recent common ancestor than either does with the frog.",
      },
      {
        label: "(c)",
        prompt:
          "A researcher adds a fifth trait, a backbone, that all five animals have. Explain why this trait would not help show the relationships among the five animals.",
        guide: [
          "1 point: explains that a trait shared by all taxa is an ancestral trait, so it does not separate any group from another.",
        ],
        sample:
          "A backbone present in every animal is an ancestral trait. Because all five animals have it, it cannot show which animals share a more recent common ancestor.",
      },
    ],
  },
  {
    id: "biof-onion-root-mitosis",
    skill: "Analysis of data",
    title: "Cell cycle stages in onion root tips",
    stimulus: {
      id: "biof-onion-root-mitosis-stim",
      title: "Counting cells in a root tip",
      paragraphs: [
        "A student examined 200 cells from the growing tip of an onion root and recorded the stage of the cell cycle of each cell. The complete cell cycle in this tissue takes 24 hours.",
      ],
      table: {
        caption: "Number of cells in each stage",
        headers: ["Stage", "Number of cells"],
        rows: [
          ["Interphase", "138"],
          ["Prophase", "28"],
          ["Metaphase", "14"],
          ["Anaphase", "8"],
          ["Telophase", "12"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt: "Calculate the percent of cells in interphase.",
        guide: ["1 point: 138 ÷ 200 × 100 = 69%."],
        sample: "138 of 200 cells are in interphase, and 138 ÷ 200 × 100 = 69% of the cells.",
      },
      {
        label: "(b)",
        prompt: "Estimate the number of hours a cell spends in prophase. Show your work.",
        guide: ["1 point: 28 ÷ 200 × 24 hours ≈ 3.4 hours."],
        sample:
          "Prophase cells are 28 ÷ 200 = 0.14 of the sample, and 0.14 × 24 hours ≈ 3.4 hours spent in prophase.",
      },
      {
        label: "(c)",
        prompt: "Explain why most cells in the sample are in interphase.",
        guide: [
          "1 point: explains that interphase (G1, S and G2) is the longest part of the cycle, when the cell grows and replicates DNA, so cells spend most of their time there.",
        ],
        sample:
          "Interphase includes G1, S and G2, when cells grow and copy their DNA, and it takes much longer than mitosis, so at any moment most cells are in interphase.",
      },
      {
        label: "(d)",
        prompt:
          "The root tip is treated with a chemical that prevents spindle fibers from forming. Predict the effect on the percent of cells in metaphase and justify your prediction.",
        guide: [
          "1 point: predicts the percent of cells in metaphase increases AND justifies that chromosomes cannot attach to spindle fibers and move apart, so cells stall before anaphase.",
        ],
        sample:
          "The percent of cells in metaphase would increase, because without spindle fibers the chromosomes cannot be pulled apart, so cells that reach metaphase stay there instead of moving into anaphase.",
      },
    ],
  },
  {
    id: "biof-energy-transfer",
    skill: "Analysis of data",
    title: "Energy flow in a salt marsh",
    stimulus: {
      id: "biof-energy-transfer-stim",
      title: "Energy captured at four trophic levels",
      table: {
        caption: "Energy available at each trophic level (kJ per m² per year)",
        headers: ["Trophic level", "Energy (kJ/m²/year)"],
        rows: [
          ["Producers (cordgrass and algae)", "41,000"],
          ["Primary consumers (snails)", "4,300"],
          ["Secondary consumers (crabs)", "380"],
          ["Tertiary consumers (herons)", "36"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "Calculate the percent of energy transferred from the producers to the primary consumers.",
        guide: ["1 point: 4,300 ÷ 41,000 × 100 ≈ 10.5%."],
        sample:
          "The transfer is 4,300 ÷ 41,000 = 0.105, so about 10.5% of the producers' energy reaches the primary consumers.",
      },
      {
        label: "(b)",
        prompt: "Identify one way energy is lost between trophic levels.",
        guide: [
          "1 point: identifies a loss such as heat released in cellular respiration, energy in waste or uneaten parts, or energy used in movement.",
        ],
        sample:
          "Much of the energy is lost as heat during cellular respiration, because organisms use the energy from food for their own life processes.",
      },
      {
        label: "(c)",
        prompt:
          "Explain why a food chain in this ecosystem is unlikely to support many more trophic levels above the herons.",
        guide: [
          "1 point: explains that so little energy (about 10% or less) passes up each level that an additional level would receive too little energy to support a population.",
        ],
        sample:
          "Only about a tenth of the energy moves up each level, and herons already receive just 36 kJ/m²/year, so a level above them would have too little energy to support a population.",
      },
      {
        label: "(d)",
        prompt:
          "A pesticide kills half of the snails. Predict the effect on the energy available to the herons and justify your prediction.",
        guide: [
          "1 point: predicts the energy available to herons decreases AND justifies that fewer snails means less energy reaches crabs and then herons.",
        ],
        sample:
          "The energy available to the herons would decrease. Fewer snails means less energy passes to the crabs that eat them, and so less passes up to the herons that eat the crabs.",
      },
    ],
  },
  {
    id: "biof-nondisjunction",
    skill: "Conceptual analysis",
    title: "Nondisjunction in meiosis",
    intro:
      "A diploid species of insect has 2n = 8 chromosomes. During meiosis in one cell, a single pair of homologous chromosomes fails to separate during the first division, but the rest of meiosis proceeds normally.",
    parts: [
      {
        label: "(a)",
        prompt: "Identify the stage of meiosis in which homologous chromosomes normally separate.",
        guide: ["1 point: identifies anaphase I (meiosis I)."],
        sample:
          "Homologous chromosomes normally separate during anaphase I, the first division of meiosis.",
      },
      {
        label: "(b)",
        prompt:
          "State the number of chromosomes in each of the four gametes produced by the cell with the error.",
        guide: [
          "1 point: two gametes with 5 chromosomes and two gametes with 3 chromosomes.",
        ],
        sample:
          "Both members of one pair go to the same cell in meiosis I, so two gametes end up with 5 chromosomes and the other two gametes end up with 3 chromosomes.",
      },
      {
        label: "(c)",
        prompt:
          "One of the gametes with 5 chromosomes fertilizes a normal gamete. Determine the number of chromosomes in the zygote and describe the condition.",
        guide: [
          "1 point: 9 chromosomes AND describes the condition as trisomy (three copies of one chromosome).",
        ],
        sample:
          "The normal gamete has 4 chromosomes, so the zygote has 5 + 4 = 9 chromosomes, which means it is trisomic for the chromosome that failed to separate.",
      },
      {
        label: "(d)",
        prompt:
          "Describe one way that normal meiosis increases genetic variation among gametes.",
        guide: [
          "1 point: describes crossing over in prophase I, or independent assortment of homologous pairs in metaphase I, producing new allele combinations.",
        ],
        sample:
          "In prophase I, crossing over exchanges segments between homologous chromosomes, which makes chromosomes with new combinations of alleles in the gametes.",
      },
    ],
  },
  {
    id: "biof-gene-mutations",
    skill: "Analysis of a model or visual representation",
    title: "Effects of mutations on a polypeptide",
    stimulus: {
      id: "biof-gene-mutations-stim",
      title: "A short gene segment",
      paragraphs: [
        "The template strand of a short gene segment is written 3′–TAC CGT TTG GCA ATT–5′. The table lists the codons relevant to this question.",
      ],
      table: {
        caption: "Selected mRNA codons",
        headers: ["Codon", "Amino acid"],
        rows: [
          ["AUG", "Met (start)"],
          ["GCA", "Ala"],
          ["AAC, AAU", "Asn"],
          ["CGU", "Arg"],
          ["CAA", "Gln"],
          ["ACC", "Thr"],
          ["GUU", "Val"],
          ["UAA", "Stop"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "Write the mRNA sequence transcribed from the template strand and the amino acid sequence that it codes for.",
        guide: [
          "1 point: mRNA 5′–AUG GCA AAC CGU UAA–3′ AND polypeptide Met-Ala-Asn-Arg (stop ends translation).",
        ],
        sample:
          "The mRNA is 5′–AUG GCA AAC CGU UAA–3′, which is translated into Met-Ala-Asn-Arg, and the UAA codon stops translation.",
      },
      {
        label: "(b)",
        prompt:
          "A mutation changes the template codon TTG to TTA. Predict the effect on the polypeptide and justify your answer.",
        guide: [
          "1 point: predicts no change in the amino acid sequence AND justifies that the new codon AAU still codes for Asn (the genetic code is redundant).",
        ],
        sample:
          "The polypeptide would not change. TTA on the template gives the mRNA codon AAU in place of AAC, and both code for Asn because the genetic code is redundant.",
      },
      {
        label: "(c)",
        prompt:
          "A different mutation deletes the C in the second template triplet, CGT. Describe the effect on the polypeptide.",
        guide: [
          "1 point: describes a frameshift that changes the reading frame, so every amino acid after Met is changed (Met-Gln-Thr-Val…) and the stop codon is lost.",
        ],
        sample:
          "Deleting one nucleotide shifts the reading frame, so the mRNA reads AUG CAA ACC GUU, giving Met-Gln-Thr-Val and losing the stop codon. Every amino acid after the first is different, so the protein will probably not function.",
      },
      {
        label: "(d)",
        prompt:
          "Explain why the deletion in part (c) is likely to have a greater effect on protein function than the substitution in part (b).",
        guide: [
          "1 point: explains that the substitution leaves the amino acid sequence unchanged, while the frameshift alters all downstream amino acids and so the protein's structure.",
        ],
        sample:
          "The substitution still codes for the same amino acid, so the protein is unchanged. The deletion changes every amino acid downstream, which alters the protein's folding and function.",
      },
    ],
  },
  {
    id: "biof-yeast-growth",
    skill: "Analysis of data",
    title: "Growth of a yeast population in a flask",
    stimulus: {
      id: "biof-yeast-growth-stim",
      title: "Yeast grown in a fixed volume of sugar solution",
      paragraphs: [
        "A student started a yeast culture in a closed flask with a fixed amount of glucose and counted the cells over twelve days.",
      ],
      table: {
        caption: "Yeast population size",
        headers: ["Day", "Cells (millions)"],
        rows: [
          ["0", "2"],
          ["2", "5"],
          ["4", "12"],
          ["6", "26"],
          ["8", "38"],
          ["10", "42"],
          ["12", "43"],
        ],
      },
    },
    parts: [
      {
        label: "(a)",
        prompt:
          "Calculate the average growth rate of the population between day 4 and day 6, in millions of cells per day.",
        guide: ["1 point: (26 − 12) ÷ (6 − 4) = 7 million cells per day."],
        sample:
          "The population grows from 12 to 26 million cells in 2 days, so the rate is (26 − 12) ÷ 2 = 7 million cells per day.",
      },
      {
        label: "(b)",
        prompt: "Estimate the carrying capacity of the flask for yeast and explain how the data support your estimate.",
        guide: [
          "1 point: estimates about 43 million cells AND explains that the population levels off (42 then 43 million) near this value.",
        ],
        sample:
          "The carrying capacity is about 43 million cells, because the population nearly stops changing between day 10 and day 12, at 42 and then 43 million.",
      },
      {
        label: "(c)",
        prompt:
          "Describe two factors that could cause the growth rate to slow as the population nears its carrying capacity.",
        guide: [
          "1 point: describes two limiting factors such as depletion of glucose, accumulation of waste products such as ethanol or acid, or limited space.",
        ],
        sample:
          "Glucose in the closed flask is used up, and waste products such as ethanol and acid build up, so both slow the growth of yeast as the population gets large.",
      },
      {
        label: "(d)",
        prompt:
          "The experiment is repeated with twice as much glucose. Predict the effect on the carrying capacity and justify your prediction.",
        guide: [
          "1 point: predicts the carrying capacity increases AND justifies that the limiting resource is more abundant, so more cells can be supported.",
        ],
        sample:
          "The carrying capacity would increase, because glucose limits the population and twice as much supports more yeast cells before it runs out.",
      },
    ],
  },
];

const hardyWeinberg = {
  id: "biof-hardy-weinberg",
  skill: "Analysis of data",
  make: (r: ApRandom): Omit<ApFrq, "id"> => {
    const n = r.pick([1000, 2000, 2500, 4000]);
    const qTenths = r.pick([2, 3, 4, 6]);
    const q = qTenths / 10;
    const p = Math.round((1 - q) * 10) / 10;
    const recessive = Math.round(q * q * n);
    const hets = Math.round(2 * p * q * n);
    const [species, trait, dominantTrait] = r.pick([
      ["flowering plants", "white petals", "purple petals"],
      ["field mice", "gray fur", "brown fur"],
      ["snails", "unbanded shells", "banded shells"],
      ["fruit flies", "short wings", "long wings"],
    ] as const);
    return {
      skill: "Analysis of data",
      title: "Allele frequencies in a population",
      stimulus: {
        id: `biof-hw-stim-${n}-${qTenths}`,
        title: "A population assumed to be in Hardy-Weinberg equilibrium",
        paragraphs: [
          `In a population of ${n.toLocaleString("en-US")} ${species}, ${trait} are caused by a recessive allele and ${dominantTrait} by a dominant allele at one gene. Researchers counted ${recessive.toLocaleString("en-US")} individuals with ${trait}. Assume the population is in Hardy-Weinberg equilibrium.`,
        ],
      },
      parts: [
        {
          label: "(a)",
          prompt: `Calculate the frequency of the recessive allele (q). Show your work.`,
          guide: [
            `1 point: q² = ${recessive} ÷ ${n} = ${(q * q).toFixed(2)}, so q = ${q.toFixed(1)}.`,
          ],
          sample: `The recessive phenotype is q², so q² = ${recessive} ÷ ${n} = ${(q * q).toFixed(2)}, and the square root gives q = ${q.toFixed(1)}.`,
        },
        {
          label: "(b)",
          prompt: "Calculate the frequency of the dominant allele (p).",
          guide: [`1 point: p = 1 − ${q.toFixed(1)} = ${p.toFixed(1)}.`],
          sample: `Since p + q = 1, p = 1 − ${q.toFixed(1)} = ${p.toFixed(1)}.`,
        },
        {
          label: "(c)",
          prompt: "Calculate the expected number of heterozygous individuals in the population.",
          guide: [
            `1 point: 2pq × ${n} = 2 × ${p.toFixed(1)} × ${q.toFixed(1)} × ${n} = ${hets}.`,
          ],
          sample: `The heterozygote frequency is 2pq = 2 × ${p.toFixed(1)} × ${q.toFixed(1)} = ${(2 * p * q).toFixed(2)}, so ${(2 * p * q).toFixed(2)} × ${n} = ${hets} individuals are heterozygous.`,
        },
        {
          label: "(d)",
          prompt:
            "A storm kills all but 12 individuals, chosen by chance. Predict whether the allele frequencies are likely to stay the same and justify your prediction.",
          guide: [
            "1 point: predicts the frequencies will probably change AND justifies that in a very small population random chance (genetic drift) can change allele frequencies.",
          ],
          sample:
            "The allele frequencies would probably change. With only 12 survivors, the alleles in this small sample are unlikely to match the original frequencies exactly, which is genetic drift.",
        },
      ],
    };
  },
};

export const BIOLOGY_FRQ: Pick<ApBank, "frq" | "frqTemplates"> = {
  frq,
  frqTemplates: [hardyWeinberg],
};
