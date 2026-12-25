import type { HardSet } from "./act-hard-kit";

/** Hard biology questions. The data are invented, and the values are worked out from the models. */
export const ACT_HARD_BIOLOGY: readonly HardSet[] = [
  {
    id: "h1",
    passage: {
      title: "Experiment",
      paragraphs: [
        "An enzyme was tested alone, with substance X, and with substance Y. The amounts of enzyme, X and Y were the same in every tube that held them.",
      ],
      table: {
        caption: "Reaction rate (µmol/min)",
        headers: ["Substrate (mM)", "Enzyme alone", "Enzyme with X", "Enzyme with Y"],
        rows: [
          ["2", "50", "25", "20"],
          ["6", "75", "50", "30"],
          ["18", "90", "75", "36"],
          ["38", "95", "86", "38"],
        ],
      },
    },
    rows: [
      {
        skill: "Explaining data",
        prompt:
          "As the substrate increases, which substance takes away a smaller and smaller percentage of the enzyme's activity, compared with the enzyme alone?",
        choices: ["X only", "Y only", "Both X and Y", "Neither X nor Y"],
        why: "Compare each rate with the enzyme alone. With X the rate climbs from 50% of normal at 2 mM to about 91% at 38 mM. With Y it is 40% of normal at every level, even though the rate itself rises from 20 to 38.",
      },
      {
        skill: "Reading data",
        prompt:
          "Assume that X is a reversible competitive inhibitor and that the enzyme alone levels off near 100 µmol/min. If the substrate is raised far above 38 mM, about what rate will the tube with X approach, in µmol/min?",
        choices: ["100", "86", "50", "40"],
        why: "A competitive inhibitor is crowded out by enough substrate, so the tube with X approaches the same maximum. Stopping at 86 treats the last value in the table as the limit.",
      },
      {
        skill: "Working with numbers",
        prompt: "By what percent does Y lower the rate of the enzyme at 18 mM substrate?",
        choices: ["60%", "40%", "54%", "36%"],
        why: "The rate falls from 90 to 36, a drop of 54. As a share of the original rate, 54/90 = 60%. The rate that is left is 40% of normal.",
      },
      {
        skill: "Working with numbers",
        prompt:
          "The tube with Y at 6 mM substrate is changed in two ways: the enzyme is doubled, and the substrate is raised to 18 mM. Y is still present in a large excess. By what percent should the rate rise?",
        choices: ["140%", "240%", "100%", "120%"],
        why: "With Y at 18 mM the rate is 36, and twice the enzyme gives 72. The rate rises from 30 to 72, a gain of 42, and 42/30 = 140%. The value 240% is the new rate as a share of the old one, and 120% adds the two changes, 100% and 20%, without combining them.",
      },
    ],
  },
  {
    id: "h2",
    passage: {
      title: "Experiment",
      paragraphs: [
        "In a fly, gray body (G) is dominant to black (g), and long wings (N) are dominant to short (n). A gray, long-winged female with genotype GgNn was crossed with a black, short-winged male. The offspring were counted.",
      ],
      table: {
        caption: "Offspring of the cross",
        headers: ["Body", "Wings", "Number"],
        rows: [
          ["Gray", "Long", "412"],
          ["Black", "Short", "408"],
          ["Gray", "Short", "92"],
          ["Black", "Long", "88"],
        ],
      },
    },
    rows: [
      {
        skill: "Linked genes and chromosomes",
        prompt:
          "What percent of the offspring inherited a chromosome from the female with a combination of alleles that neither of her own two chromosomes had?",
        choices: ["18%", "82%", "9%", "50%"],
        why: "The two rare classes carry the new combinations: 92 + 88 = 180 of 1,000, or 18%. Counting only one of the two classes gives about 9%.",
      },
      {
        skill: "Linked genes and chromosomes",
        prompt: "How were the alleles arranged on the female's pair of chromosomes?",
        choices: [
          "G and N on one, g and n on the other",
          "G and n on one, g and N on the other",
          "G and g on one, N and n on the other",
          "G and N on both of them",
        ],
        why: "The most common offspring show the arrangement that was passed on without crossing over. Those are gray with long wings (G with N) and black with short wings (g with n). Two alleles of one gene are never on the same chromosome of a pair.",
      },
      {
        skill: "Inheritance and probability",
        prompt:
          "If the two genes had been on different chromosomes, about how many more gray, short-winged offspring would be expected than were counted?",
        choices: ["158", "250", "92", "408"],
        why: "With independent genes, each of the four classes would make up about 1/4 of 1,000, or 250. The count was 92, so the difference is 250 − 92 = 158.",
      },
      {
        skill: "Inheritance and probability",
        prompt:
          "A gray, long-winged son from the cross mates with a gray, long-winged daughter. Each has G and N on one chromosome and g and n on the other. If no crossing over takes place, what fraction of their offspring should be black with short wings?",
        choices: ["1/4", "1/16", "3/16", "1/2"],
        why: "Without crossing over, G and N travel together, so each parent makes only two kinds of gametes, GN and gn. The chance of gn from both is 1/2 × 1/2 = 1/4. The value 1/16 would hold for genes on different chromosomes.",
      },
    ],
  },
  {
    id: "h3",
    passage: {
      title: "Data table",
      paragraphs: [
        "The table shows the energy that enters each feeding level of a lake in one year.",
      ],
      table: {
        caption: "Energy in a lake (kJ per square meter per year)",
        headers: ["Feeding level", "Energy"],
        rows: [
          ["Producers", "24,000"],
          ["Plant eaters", "2,880"],
          ["Small fish", "288"],
          ["Large fish", "23"],
        ],
      },
    },
    rows: [
      {
        skill: "Energy in ecosystems",
        prompt:
          "Which list puts the three transfers of energy in order from the most efficient to the least efficient?",
        choices: [
          "Producers to plant eaters, plant eaters to small fish, small fish to large fish",
          "Small fish to large fish, plant eaters to small fish, producers to plant eaters",
          "Plant eaters to small fish, producers to plant eaters, small fish to large fish",
          "Producers to plant eaters, small fish to large fish, plant eaters to small fish",
        ],
        why: "Divide each level by the one below it. 2,880/24,000 = 12%, 288/2,880 = 10%, and 23/288 = 8%. The size of the energy lost does not decide the order.",
      },
      {
        skill: "Energy in ecosystems",
        prompt:
          "Pollution cuts the energy of the producers to 18,000. If the efficiency of each transfer stays the same, how much energy will reach the small fish?",
        choices: ["216", "288", "180", "2,160"],
        why: "The producers fall to 3/4 of their former energy, so every higher level does too: 288 × 3/4 = 216. The value 2,160 is for the plant eaters.",
      },
      {
        skill: "Energy in ecosystems",
        prompt: "Which single change would double the energy of the large fish?",
        choices: [
          "Producers to plant eaters rises from 12% to 24%.",
          "Small fish to large fish rises from 8% to 10%.",
          "Plant eaters to small fish rises from 10% to 12%.",
          "Each of the three transfers rises by one percentage point.",
        ],
        why: "The energy of the large fish is the producers' energy times the three efficiencies, so doubling any one of them doubles it, wherever it is in the chain. Raising 8% to 10% gives 1.25 times as much, 10% to 12% gives 1.2 times, and one point on each gives about 1.3 times.",
      },
      {
        skill: "Energy in ecosystems",
        prompt:
          "People can use 60% of the energy that enters the large fish but only 30% of the energy that enters the plant eaters. About how many times as much usable energy would people get by eating the plant eaters instead of the large fish?",
        choices: ["63", "125", "250", "30"],
        why: "The plant eaters give 0.30 × 2,880 = 864, and the large fish give 0.60 × 23 = 13.8. The ratio is about 63. The levels alone differ by a factor of 125, and using the percentages the wrong way around gives 250.",
      },
    ],
  },
  {
    id: "h4",
    rows: [
      {
        skill: "Allele frequencies",
        prompt:
          "In a large population in Hardy–Weinberg equilibrium, 9% of the people show a recessive trait. About what percent of the people who do not show the trait are carriers?",
        choices: ["46%", "42%", "49%", "21%"],
        why: "q² = 0.09, so q = 0.3 and p = 0.7. Carriers make up 2pq = 0.42 of everyone. Only 0.91 of the people lack the trait, so the share is 0.42/0.91, or about 46%.",
      },
      {
        skill: "Moving across membranes",
        prompt:
          "A cell holds dissolved particles at 0.30 M that cannot leave it. It is placed in a large volume of solution that is 0.20 M sucrose and 0.20 M urea. The membrane lets urea and water pass but not sucrose. What is true of the cell in the end?",
        choices: [
          "It has gained water, because only the sucrose outside keeps holding water there.",
          "It has lost water, because the total outside, 0.40 M, is greater than 0.30 M.",
          "Its volume has not changed, because urea and sucrose balance each other.",
          "It has gained water, because sucrose enters the cell and draws water in.",
        ],
        why: "Urea spreads until it is equal on both sides, so in the end it does not favor either side. The particles that cannot cross decide the result: 0.30 M inside against 0.20 M outside. Water moves in until the trapped particles are diluted to about 0.20 M.",
      },
      {
        skill: "DNA replication",
        prompt:
          "Bacteria whose DNA is labeled with heavy nitrogen are moved to food with only light nitrogen. After three rounds of DNA replication, what fraction of the DNA molecules contains any heavy nitrogen?",
        choices: ["1/4", "1/8", "1/2", "0"],
        why: "One molecule becomes 8 after three rounds. The two original heavy strands are never broken up, and each is now in a different molecule. So 2 of the 8 molecules, or 1/4, contain heavy nitrogen. By single strands the share would be 2 of 16.",
      },
      {
        skill: "Meiosis",
        prompt:
          "A cell has 12 picograms of DNA before its DNA is copied. It then goes through meiosis. How much DNA is in each cell just after the first division, and how much is in each gamete?",
        choices: [
          "12 picograms, then 6 picograms",
          "6 picograms, then 3 picograms",
          "12 picograms, then 12 picograms",
          "24 picograms, then 12 picograms",
        ],
        why: "Copying raises the amount from 12 to 24 picograms. The first division halves it to 12, and the second halves it to 6. Leaving out the copying gives 6 and then 3.",
      },
      {
        skill: "Inheritance and probability",
        prompt:
          "A healthy woman has a brother with a recessive disease. Their parents are healthy. She has a child with a man who is known to be a carrier. What is the chance that the child has the disease?",
        choices: ["1/6", "1/4", "1/8", "1/3"],
        why: "Both of her parents must be carriers. She is healthy, so she cannot be aa, and her chance of being a carrier is 2/3. If she is, the chance of an affected child is 1/4. The answer is 2/3 × 1/4 = 1/6. Using 1/2 for her chance gives 1/8.",
      },
      {
        skill: "Hormones and feedback",
        prompt:
          "The brain releases hormone 1, which makes the pituitary gland release hormone 2, which makes the thyroid gland release thyroid hormone. Thyroid hormone slows the release of hormones 1 and 2. A patient has low thyroid hormone and high hormone 2. After an injection of hormone 1, hormone 2 rises further, but thyroid hormone stays low. Where is the fault most likely to be?",
        choices: [
          "In the thyroid gland",
          "In the pituitary gland",
          "In the part of the brain that makes hormone 1",
          "In the pituitary's ability to sense thyroid hormone",
        ],
        why: "The pituitary answers hormone 1 and is already releasing a great deal of hormone 2, so the steps before the thyroid work. The thyroid does not answer. Low thyroid hormone can by itself explain the high hormone 2, because there is little to slow its release.",
      },
      {
        skill: "Photosynthesis stages",
        prompt:
          "In the Calvin cycle, carbon dioxide joins a five-carbon molecule, and a first product called 3-PGA forms. ATP and NADPH from the light reactions are then used to change 3-PGA and to rebuild the five-carbon molecule. The light over a leaf is suddenly switched off, but carbon dioxide is still supplied. What happens just after ATP and NADPH begin to run out?",
        choices: [
          "3-PGA builds up, and the five-carbon molecule runs low.",
          "The five-carbon molecule builds up, and 3-PGA runs low.",
          "Both kinds of molecules build up, because carbon dioxide is still entering.",
          "Neither amount changes, because the Calvin cycle does not use light directly.",
        ],
        why: "Without light, ATP and NADPH run out, so 3-PGA is no longer changed and the five-carbon molecule is no longer rebuilt. Joining carbon dioxide needs neither, so it goes on for a moment, using up one and adding to the other. The cycle uses no light directly but depends on its products.",
      },
      {
        skill: "Natural selection",
        prompt:
          "Bacteria grow into colonies on a plate without an antibiotic. A cloth pressed on this plate is used to copy the pattern of colonies onto three plates that contain the antibiotic. A few colonies grow on each of the three, always in the same three positions. What does this show?",
        choices: [
          "The resistant bacteria were already present before they met the antibiotic.",
          "The antibiotic caused the same mutation in three different places.",
          "Most of the bacteria on the first plate were resistant.",
          "The bacteria became resistant slowly as they grew on the new plates.",
        ],
        why: "If the antibiotic caused resistance, the survivors would be likely to appear at different places on each plate. The same three positions on every plate are far more likely if those colonies were already resistant on the first plate, which had no antibiotic. Only a few colonies survived, so most were not resistant.",
      },
    ],
  },
];
