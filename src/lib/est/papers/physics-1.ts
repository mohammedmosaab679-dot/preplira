import type { EstPaper } from "../types";

export const PAPER: EstPaper = {
  subject: "physics",
  form: 1,
  passages: [
    {
      id: "est-physics-1-motion",
      title: "Describing motion",
      intro:
        "Identify the quantity described. Each choice may be used once, more than once, or not at all.",
    },
    {
      id: "est-physics-1-forces",
      title: "Forces on objects",
      intro:
        "Select the force described in each situation. A choice may be used any number of times.",
    },
    {
      id: "est-physics-1-electric",
      title: "Electrical measurements",
      intro:
        "Match each description to an electrical quantity. A choice may be used any number of times.",
    },
    {
      id: "est-physics-1-waves",
      title: "Wave behavior",
      intro:
        "Identify the phenomenon that accounts for each observation. Choices may be used more than once or left unused.",
    },
    {
      id: "est-physics-1-nucleus",
      title: "Nuclear processes",
      intro:
        "Select the process described. Each choice may be used once, more than once, or not at all.",
    },
    {
      id: "est-physics-1-trolley",
      title: "A delivery trolley",
      figure: {
        kind: "lines",
        caption: "Velocity along a straight corridor",
        x: { label: "Time (s)", min: 0, max: 8, step: 1 },
        y: { label: "Velocity (m/s)", min: 0, max: 4, step: 1 },
        series: [
          {
            label: "Trolley",
            at: [4, 3.5],
            points: [
              [0, 0],
              [2, 3],
              [5, 3],
              [7, 0],
              [8, 0],
            ],
          },
        ],
      },
    },
    {
      id: "est-physics-1-wire",
      title: "Testing a wire",
      table: {
        caption: "Readings at constant temperature",
        headers: ["Voltage (V)", "Current (mA)"],
        rows: [
          ["0.6", "15"],
          ["1.2", "30"],
          ["1.8", "45"],
        ],
      },
    },
    {
      id: "est-physics-1-crate",
      title: "A crate on a loading platform",
      table: {
        caption: "Horizontal pulls on the same crate, starting from rest each time",
        headers: ["Pull (N)", "Motion after pull begins"],
        rows: [
          ["12", "Stays at rest"],
          ["18", "Stays at rest"],
          ["20", "Starts sliding"],
        ],
      },
    },
    {
      id: "est-physics-1-beam",
      title: "A horizontal display beam",
      figure: {
        kind: "shapes",
        caption: "The beam pivots at O. Both loads pull downward.",
        points: { L: [0, 2], O: [4, 2], R: [10, 2], _p: [3, 0], _q: [5, 0] },
        lines: ["L-O", "O-R", "_p-O", "O-_q", "_p-_q"],
        labels: [
          [2, 2.6, "0.8 m"],
          [7, 2.6, "1.2 m"],
          [0, 1, "60 N"],
          [10, 1, "W"],
        ],
        alt: "A 60 N load hangs 0.8 m left of the pivot. W hangs 1.2 m right of it.",
      },
    },
    {
      id: "est-physics-1-decay",
      title: "A sealed radioactive sample",
      table: {
        caption: "Mean count rates including a steady background of 20 counts per minute",
        headers: ["Time (min)", "Counts per minute"],
        rows: [
          ["0", "340"],
          ["6", "180"],
          ["12", "100"],
        ],
      },
    },
    {
      id: "est-physics-1-melt",
      title: "Heating a solid at a constant rate",
      figure: {
        kind: "lines",
        caption: "The sample melts during the horizontal section.",
        x: { label: "Time (min)", min: 0, max: 8, step: 1 },
        y: { label: "Temperature (°C)", min: 0, max: 60, step: 10 },
        series: [
          {
            label: "Sample",
            at: [4, 46],
            points: [
              [0, 10],
              [2, 40],
              [6, 40],
              [8, 60],
            ],
          },
        ],
      },
    },
    {
      id: "est-physics-1-string",
      title: "Resonances of a stretched string",
      table: {
        caption: "Three consecutive resonances with both ends fixed",
        headers: ["Frequency (Hz)", "Number of loops"],
        rows: [
          ["120", "3"],
          ["160", "4"],
          ["200", "5"],
        ],
      },
    },
    {
      id: "est-physics-1-bat",
      title: "A bat strikes a ball",
      figure: {
        kind: "lines",
        caption: "Horizontal force exerted by the bat",
        x: { label: "Time (ms)", min: 0, max: 6, step: 1 },
        y: { label: "Force (N)", min: 0, max: 600, step: 100 },
        series: [
          {
            label: "Force",
            at: [3.8, 510],
            points: [
              [0, 0],
              [2, 600],
              [6, 0],
            ],
          },
        ],
      },
    },
    {
      id: "est-physics-1-bulbs",
      title: "Lamps at their rated voltages",
      table: {
        caption: "Lamp markings",
        headers: ["Lamp", "Rated voltage (V)", "Rated power (W)"],
        rows: [
          ["X", "6", "3"],
          ["Y", "6", "6"],
          ["Z", "12", "6"],
        ],
      },
    },
    {
      id: "est-physics-1-sound",
      title: "Two loudspeakers",
      table: {
        caption: "Distances from two in-phase sources to seats in an open courtyard",
        headers: ["Seat", "From left (m)", "From right (m)"],
        rows: [
          ["P", "4.0", "4.0"],
          ["Q", "4.2", "4.6"],
          ["R", "4.6", "5.4"],
          ["S", "5.0", "6.6"],
          ["T", "5.2", "7.6"],
        ],
      },
    },
    {
      id: "est-physics-1-block",
      title: "A suspended block",
      table: {
        caption: "Spring scale readings with the block clear of the container",
        headers: ["Condition", "Reading (N)"],
        rows: [
          ["In air", "15"],
          ["Fully in water", "9"],
          ["Fully in liquid X", "7.5"],
        ],
      },
    },
    {
      id: "est-physics-1-ramp",
      title: "A cart on a test track",
      table: {
        caption: "Mechanical energy at three marks in order of travel",
        headers: ["Mark", "Kinetic energy (J)", "Gravitational potential energy (J)"],
        rows: [
          ["P", "4", "30"],
          ["Q", "16", "12"],
          ["R", "20", "0"],
        ],
      },
    },
    {
      id: "est-physics-1-photons",
      title: "Light incident on a metal",
      table: {
        caption: "Maximum kinetic energy of electrons emitted by the same surface",
        headers: ["Photon energy (eV)", "Maximum kinetic energy (eV)"],
        rows: [
          ["3.0", "0.5"],
          ["4.0", "1.5"],
          ["5.0", "2.5"],
        ],
      },
    },
  ],
  questions: [
    {
      id: "est-physics-1-1",
      part: "a",
      passageId: "est-physics-1-motion",
      domain: "Mechanics",
      skill: "Displacement",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which quantity points from a runner’s starting position to her finishing position, regardless of the route?",
      choices: ["Distance", "Average speed", "Displacement", "Acceleration", "Average velocity"],
      answer: 2,
      explanation:
        "Displacement joins the endpoints. Distance follows the route, speed and velocity require a time interval, and acceleration describes a change in velocity per unit time.",
    },
    {
      id: "est-physics-1-2",
      part: "a",
      passageId: "est-physics-1-motion",
      domain: "Mechanics",
      skill: "Acceleration",
      level: "knowledge",
      difficulty: "easy",
      prompt: "What does the slope of a velocity versus time graph give at an instant?",
      choices: ["Distance", "Average speed", "Displacement", "Acceleration", "Average velocity"],
      answer: 3,
      explanation:
        "The slope measures velocity change per second, or acceleration. Signed area gives displacement and absolute area gives distance. Dividing those areas by elapsed time gives the two averages.",
    },
    {
      id: "est-physics-1-3",
      part: "a",
      passageId: "est-physics-1-motion",
      domain: "Mechanics",
      skill: "Average speed",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "A cycling app divides the total length of a winding ride by the time from departure to return. What does it report?",
      choices: ["Distance", "Average speed", "Displacement", "Acceleration", "Average velocity"],
      answer: 1,
      explanation:
        "Total distance divided by elapsed time gives average speed. Distance alone lacks the division. Displacement and average velocity vanish on a round trip, and acceleration tracks changes in velocity.",
    },
    {
      id: "est-physics-1-4",
      part: "a",
      passageId: "est-physics-1-forces",
      domain: "Mechanics",
      skill: "Static friction",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "A conveyor belt speeds up on a horizontal section. Which force from the belt accelerates a parcel that moves with it without slipping?",
      choices: ["Tension", "Weight", "Kinetic friction", "Normal force", "Static friction"],
      answer: 4,
      explanation:
        "Static friction pulls the parcel forward because the surfaces stay together without sliding. Kinetic friction requires slip. Weight and the normal force are vertical, and no cord pulls the parcel.",
    },
    {
      id: "est-physics-1-5",
      part: "a",
      passageId: "est-physics-1-forces",
      domain: "Mechanics",
      skill: "Contact forces",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which force does a smooth inclined ramp exert perpendicular to its surface on a box sliding down it?",
      choices: ["Tension", "Weight", "Kinetic friction", "Normal force", "Static friction"],
      answer: 3,
      explanation:
        "The ramp pushes outward along its normal. Weight points vertically down on the incline, both kinds of friction act along a surface, and tension needs a stretched connector.",
    },
    {
      id: "est-physics-1-6",
      part: "a",
      passageId: "est-physics-1-forces",
      domain: "Mechanics",
      skill: "Tension",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which force does a taut vertical cable exert on a hanging stage light?",
      choices: ["Tension", "Weight", "Kinetic friction", "Normal force", "Static friction"],
      answer: 0,
      explanation:
        "The cable pulls along its length by tension. Earth supplies the weight. A supporting surface would supply a normal force and could exert friction along the surface.",
    },
    {
      id: "est-physics-1-7",
      part: "a",
      passageId: "est-physics-1-electric",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Potential difference",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which quantity gives the energy transferred per coulomb as charge passes through a lamp?",
      choices: ["Current", "Potential difference", "Resistance", "Power", "Charge"],
      answer: 1,
      explanation:
        "A volt is a joule per coulomb. Power measures joules per second, current measures coulombs per second, resistance relates voltage to current, and charge itself is measured in coulombs.",
    },
    {
      id: "est-physics-1-8",
      part: "a",
      passageId: "est-physics-1-electric",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Circuit junctions",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "Which quantity does Kirchhoff’s junction rule balance by adding the rates of charge flow into and out of a junction?",
      choices: ["Current", "Potential difference", "Resistance", "Power", "Charge"],
      answer: 0,
      explanation:
        "The rule balances currents, the rates at which charge enters and leaves. Charge is the amount transported. Voltages enter the loop rule, resistances describe components, and power measures energy transfer rate.",
    },
    {
      id: "est-physics-1-9",
      part: "a",
      passageId: "est-physics-1-electric",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Electrical power",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "What does the product of the voltage across a heater and the steady current through it measure?",
      choices: ["Current", "Potential difference", "Resistance", "Power", "Charge"],
      answer: 3,
      explanation:
        "Volts times amperes give watts of power. Voltage divided by current gives resistance. Charge requires current times time, while voltage and current are the two factors.",
    },
    {
      id: "est-physics-1-10",
      part: "a",
      passageId: "est-physics-1-electric",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Resistance",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "On a graph of voltage on the vertical axis against current on the horizontal axis for an ohmic resistor, what is the slope?",
      choices: ["Current", "Potential difference", "Resistance", "Power", "Charge"],
      answer: 2,
      explanation:
        "The slope is ΔV/ΔI, the resistance. Voltage and current are axis readings, their product is power, and the charge transported depends on time.",
    },
    {
      id: "est-physics-1-11",
      part: "a",
      passageId: "est-physics-1-electric",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Electric charge",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which quantity is transferred in discrete amounts when electrons rub off one insulating surface onto another?",
      choices: ["Current", "Potential difference", "Resistance", "Power", "Charge"],
      answer: 4,
      explanation:
        "Each electron carries one unit of negative elementary charge. Current measures the rate of transfer. Voltage, resistance and power describe energy per charge, opposition to current and energy per second.",
    },
    {
      id: "est-physics-1-12",
      part: "a",
      passageId: "est-physics-1-waves",
      domain: "Waves and Optical Phenomena",
      skill: "Diffraction",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Water waves spread into the sheltered region beyond a narrow gap in a straight barrier. Which phenomenon accounts for the spreading?",
      choices: ["Reflection", "Diffraction", "Refraction", "Resonance", "Doppler effect"],
      answer: 1,
      explanation:
        "Diffraction spreads waves at openings. Reflection sends them back and refraction bends them when speed changes. Resonance involves a natural frequency and the Doppler effect involves relative motion.",
    },
    {
      id: "est-physics-1-13",
      part: "a",
      passageId: "est-physics-1-waves",
      domain: "Waves and Optical Phenomena",
      skill: "Resonance",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "A tuning fork makes a nearby air column vibrate strongly only at certain column lengths. What produces these peaks in response?",
      choices: ["Reflection", "Diffraction", "Refraction", "Resonance", "Doppler effect"],
      answer: 3,
      explanation:
        "Resonance occurs when a natural frequency matches the drive. Reflection occurs even between peaks. Diffraction spreads waves, refraction changes their direction at a boundary, and Doppler shifts require relative motion.",
    },
    {
      id: "est-physics-1-14",
      part: "a",
      passageId: "est-physics-1-waves",
      domain: "Waves and Optical Phenomena",
      skill: "Refraction",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "A straight reed appears bent where it enters still pond water when viewed obliquely from above. What causes the apparent bend?",
      choices: ["Reflection", "Diffraction", "Refraction", "Resonance", "Doppler effect"],
      answer: 2,
      explanation:
        "Light from the submerged part refracts as it crosses into air. Reflection would return light to the water. The effect needs neither an aperture for diffraction, a resonant drive nor relative motion.",
    },
    {
      id: "est-physics-1-15",
      part: "a",
      passageId: "est-physics-1-waves",
      domain: "Waves and Optical Phenomena",
      skill: "Reflection",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process returns a short ultrasound pulse to a probe from a boundary between two tissues?",
      choices: ["Reflection", "Diffraction", "Refraction", "Resonance", "Doppler effect"],
      answer: 0,
      explanation:
        "Reflection sends part of the pulse back. Refraction affects the transmitted beam and diffraction spreads it. A frequency match or a motion-induced shift is unnecessary for an echo.",
    },
    {
      id: "est-physics-1-16",
      part: "a",
      passageId: "est-physics-1-nucleus",
      domain: "Modern Physics",
      skill: "Beta decay",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "In which process does a neutron in a nucleus become a proton while an electron and an antineutrino leave?",
      choices: [
        "Alpha decay",
        "Nuclear fusion",
        "Gamma emission",
        "Nuclear fission",
        "Beta-minus decay",
      ],
      answer: 4,
      explanation:
        "Beta-minus decay converts a neutron to a proton. Alpha decay ejects a helium nucleus and gamma emission releases a photon. Fusion joins nuclei and fission splits a heavy nucleus.",
    },
    {
      id: "est-physics-1-17",
      part: "a",
      passageId: "est-physics-1-nucleus",
      domain: "Modern Physics",
      skill: "Gamma emission",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "An excited nucleus loses energy by emitting a photon while keeping its proton and neutron counts. Which process occurs?",
      choices: [
        "Alpha decay",
        "Nuclear fusion",
        "Gamma emission",
        "Nuclear fission",
        "Beta-minus decay",
      ],
      answer: 2,
      explanation:
        "Gamma emission lowers nuclear energy without changing composition. Alpha decay removes nucleons, beta-minus decay changes a neutron into a proton, and fusion and fission rearrange nuclei.",
    },
    {
      id: "est-physics-1-18",
      part: "a",
      passageId: "est-physics-1-nucleus",
      domain: "Modern Physics",
      skill: "Nuclear fusion",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Two light nuclei combine to form a single heavier nucleus and release energy. What is this reaction called?",
      choices: [
        "Alpha decay",
        "Nuclear fusion",
        "Gamma emission",
        "Nuclear fission",
        "Beta-minus decay",
      ],
      answer: 1,
      explanation:
        "Fusion joins nuclei. Fission splits a nucleus. Alpha and beta-minus decays eject particles from one parent, while gamma emission releases excitation energy as radiation.",
    },
    {
      id: "est-physics-1-19",
      part: "b",
      passageId: "est-physics-1-trolley",
      domain: "Mechanics",
      skill: "Velocity graph area",
      level: "application",
      difficulty: "easy",
      prompt: "How far does the trolley travel in the first 8 s?",
      choices: ["9 m", "12 m", "10.5 m", "15 m", "21 m"],
      answer: 3,
      explanation:
        "The central rectangle contributes 3 × 3 = 9 m. Each triangular end adds 3 m, giving 15 m. Counting only one end gives 12 m. Using the peak speed for all 7 moving seconds gives 21 m, while using half that speed throughout gives 10.5 m.",
      check: "3 * (5 - 2) + 3 * (2 + 7 - 5) / 2",
    },
    {
      id: "est-physics-1-20",
      part: "b",
      passageId: "est-physics-1-wire",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Ohm’s law",
      level: "application",
      difficulty: "medium",
      prompt: "What resistance should be recorded for the wire?",
      choices: ["40 Ω", "0.04 Ω", "25 Ω", "120 Ω", "0.025 Ω"],
      answer: 0,
      explanation:
        "At 1.2 V the current is 0.030 A, so V/I = 40 Ω. Using milliamperes directly gives 0.04. Reversing the ratio gives 0.025 in amperes per volt or 25 in milliamperes per volt. Mixing the highest voltage with the lowest current gives 120 Ω.",
      check: "1.2 / (30 / 1000)",
    },
    {
      id: "est-physics-1-21",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Echo ranging",
      level: "application",
      difficulty: "easy",
      prompt:
        "A survey boat receives an echo from the lake bed 0.12 s after sending a pulse straight down. Sound travels at 1,500 m/s in the water. How deep is the water below the transmitter?",
      choices: ["20.4 m", "40.8 m", "45 m", "180 m", "90 m"],
      answer: 4,
      explanation:
        "The pulse covers 180 m on the round trip, so the depth is 90 m. Halving twice gives 45 m. Using the speed in air, about 340 m/s, gives 40.8 m for the trip or 20.4 m each way.",
      check: "1500 * 0.12 / 2",
    },
    {
      id: "est-physics-1-22",
      part: "b",
      domain: "Thermodynamics",
      skill: "Specific heat capacity",
      level: "application",
      difficulty: "medium",
      prompt:
        "A 0.50 kg metal plate absorbs 4,500 J as its temperature rises from 15°C to 35°C. What is its specific heat capacity in J/(kg·°C)?",
      choices: ["225", "450", "257", "600", "900"],
      answer: 1,
      explanation:
        "Divide the energy by mass times temperature rise to get 4,500/(0.50 × 20) = 450. The plate’s heat capacity is 225 J/°C. Using the final or initial temperature gives about 257 or 600, and halving the mass again gives 900.",
      check: "4500 / (0.5 * (35 - 15))",
    },
    {
      id: "est-physics-1-23",
      part: "b",
      passageId: "est-physics-1-crate",
      domain: "Mechanics",
      skill: "Limiting static friction",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "What can the trials establish about the maximum static friction force F on the crate?",
      choices: ["F = 12 N", "12 N < F < 18 N", "18 N ≤ F < 20 N", "F = 20 N", "F > 20 N"],
      answer: 2,
      explanation:
        "Friction can balance 18 N, ruling out 12 N and every value below 18 N. The crate starts moving under 20 N, so that pull exceeds the limit. The first successful pull gives an upper bound, not the limit itself.",
      check:
        "((held, slipped) => Math.max(...held) === 18 && Math.min(...slipped) === 20)([12, 18], [20])",
    },
    {
      id: "est-physics-1-24",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Shorted circuit elements",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Two identical resistors in series draw 0.30 A from an ideal battery. A switch closes a path of negligible resistance across just the second resistor. What currents now pass through the first and second resistors, respectively?",
      choices: [
        "0.30 A and 0 A",
        "0.60 A and 0 A",
        "0.15 A and 0.15 A",
        "0.60 A and 0.60 A",
        "0.30 A and 0.30 A",
      ],
      answer: 1,
      explanation:
        "The closed switch brings both ends of the second resistor to the same potential, so it carries zero current. The first now has the entire battery voltage and carries twice its original current. Keeping the old current misses the resistance change, and splitting it equally treats the wire as another resistor.",
      check:
        "((voltage, resistance) => voltage / resistance === 0.60 && (voltage - 0.60 * resistance) / resistance === 0)(0.30 * (1 + 1), 1)",
    },
    {
      id: "est-physics-1-25",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Index of refraction",
      level: "application",
      difficulty: "medium",
      prompt:
        "A ray passes from air into a transparent slab. The angles to the normal are 45° in air and 30° in the slab. Taking the index of air as 1, what is the slab’s refractive index?",
      choices: ["0.71", "0.82", "1.22", "1.41", "1.50"],
      answer: 3,
      explanation:
        "Snell’s law gives sin 45°/sin 30° = √2. Reversing the ratio gives 0.71. Using cosines gives 0.82 or 1.22 depending on the order, and dividing angles directly gives 1.50.",
      check: "Math.sin(Math.PI / 4) / Math.sin(Math.PI / 6)",
    },
    {
      id: "est-physics-1-26",
      part: "b",
      passageId: "est-physics-1-beam",
      domain: "Mechanics",
      skill: "Torque balance",
      level: "application",
      difficulty: "medium",
      prompt: "The beam has negligible weight. What load W keeps it in rotational equilibrium?",
      choices: ["24 N", "48 N", "60 N", "90 N", "40 N"],
      answer: 4,
      explanation:
        "Equal opposing moments require 60 × 0.8 = W × 1.2, giving 40 N. The left moment is 48 N·m. Using the full span gives 24 N, equal forces ignore the arms, and reversing the arm ratio gives 90 N.",
      check: "60 * 0.8 / 1.2",
    },
    {
      id: "est-physics-1-27",
      part: "b",
      passageId: "est-physics-1-decay",
      domain: "Modern Physics",
      skill: "Background radiation and half-life",
      level: "application",
      difficulty: "medium",
      prompt:
        "What total count rate should the detector register on average at 18 min, in counts per minute?",
      choices: ["60", "40", "50", "42.5", "80"],
      answer: 0,
      explanation:
        "Subtracting 20 leaves 320, 160 and 80, so the sample contributes 40 after another 6 min. Restoring the background gives 60. Halving the last raw rate gives 50, halving the initial total three times gives 42.5, and 80 is the previous net rate.",
      check: "(340 - 20) / 2 ** (18 / 6) + 20",
    },
    {
      id: "est-physics-1-28",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Electric field superposition",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "A positive point charge +Q is at the left end of a rod and a charge −3Q is at the right end. At the midpoint, the left charge alone produces a field of magnitude E. What is the net field there?",
      choices: [
        "2E to the left",
        "2E to the right",
        "4E to the right",
        "4E to the left",
        "Zero field",
      ],
      answer: 2,
      explanation:
        "At the midpoint the field points away from the positive charge and toward the negative one. Both contributions point right, so E and 3E add. Subtraction assumes opposing fields, a leftward sum reverses both directions, and cancellation also assumes equal magnitudes.",
      check: "1 + Math.abs(-3)",
    },
    {
      id: "est-physics-1-29",
      part: "b",
      domain: "Mechanics",
      skill: "Projectile velocity",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A ball leaves a ledge horizontally at 6 m/s. It passes a window 3.2 m below the ledge. With g = 10 m/s² and negligible air resistance, what is its speed as it passes the window?",
      choices: ["6 m/s", "8 m/s", "14 m/s", "4.8 m/s", "10 m/s"],
      answer: 4,
      explanation:
        "The fall gives a vertical speed of √(2 × 10 × 3.2) = 8 m/s. Combining perpendicular components gives √(6² + 8²) = 10 m/s. Either component alone is incomplete, adding gives 14, and 4.8 m is the horizontal distance in 0.8 s.",
      check: "Math.sqrt(6 ** 2 + 2 * 10 * 3.2)",
    },
    {
      id: "est-physics-1-30",
      part: "b",
      passageId: "est-physics-1-melt",
      domain: "Thermodynamics",
      skill: "Latent heat of fusion",
      level: "application",
      difficulty: "medium",
      prompt:
        "The sample has a mass of 0.20 kg and absorbs 50 J each second. What is its specific latent heat of fusion?",
      choices: ["12,000 J/kg", "30,000 J/kg", "60,000 J/kg", "90,000 J/kg", "120,000 J/kg"],
      answer: 2,
      explanation:
        "Melting takes 6 − 2 = 4 min, or 240 s. Divide 50 × 240 = 12,000 J by 0.20 kg to get 60,000 J/kg. Using 2, 6 or 8 minutes counts the wrong section. The energy alone omits the mass division.",
      check: "50 * (6 - 2) * 60 / 0.2",
    },
    {
      id: "est-physics-1-31",
      part: "b",
      passageId: "est-physics-1-string",
      domain: "Waves and Optical Phenomena",
      skill: "Standing wave modes",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A movable bridge shortens the vibrating length from 0.90 m to 0.60 m without changing wave speed. What is the lowest resonance frequency of the shorter section?",
      choices: ["60 Hz", "40 Hz", "80 Hz", "120 Hz", "180 Hz"],
      answer: 0,
      explanation:
        "The original fundamental is 120/3 = 40 Hz, so the speed is 2 × 0.90 × 40 = 72 m/s. The new fundamental is 72/(2 × 0.60) = 60 Hz. Keeping 40 ignores the bridge, 80 doubles the old fundamental, 120 uses a full wavelength, and 180 retains three loops.",
      check: "(160 - 120) * 0.90 / 0.60",
    },
    {
      id: "est-physics-1-32",
      part: "b",
      domain: "Mechanics",
      skill: "Mechanical power",
      level: "application",
      difficulty: "medium",
      prompt:
        "A hoist lifts a 25 kg bundle vertically at a constant speed of 0.80 m/s. Take g = 10 m/s². At what rate does the hoist do work on the bundle?",
      choices: ["20 W", "0 W", "250 W", "200 W", "312.5 W"],
      answer: 3,
      explanation:
        "The hoist balances 250 N of weight. Power is force times speed, or 200 W. The force alone gives 250, division by speed gives 312.5, and omitting gravity gives 20. Zero describes the net power from the hoist and gravity together.",
      check: "25 * 10 * 0.80",
    },
    {
      id: "est-physics-1-33",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Magnetic force direction",
      level: "application",
      difficulty: "easy",
      prompt:
        "A proton travels east through a magnetic field directed vertically upward. In which direction does the magnetic force act?",
      choices: ["North", "South", "East", "Upward", "Downward"],
      answer: 1,
      explanation:
        "For a positive charge the right-hand rule gives east crossed with up, which points south. North reverses the charge sign. East follows the velocity, and both vertical directions lie along the field axis.",
    },
    {
      id: "est-physics-1-34",
      part: "b",
      passageId: "est-physics-1-bat",
      domain: "Mechanics",
      skill: "Impulse",
      level: "application",
      difficulty: "medium",
      prompt: "What horizontal impulse does the bat deliver during contact?",
      choices: ["1.8 N·s", "0.6 N·s", "1.2 N·s", "3.6 N·s", "1,800 N·s"],
      answer: 0,
      explanation:
        "The triangular area is ½ × 0.006 × 600 = 1.8 N·s. The rising and falling portions alone give 0.6 and 1.2. A rectangle gives 3.6, and leaving time in milliseconds gives 1,800.",
      check: "0.5 * 6 / 1000 * 600",
    },
    {
      id: "est-physics-1-35",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Capacitor charge sharing",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 3 μF capacitor charged to 12 V is disconnected from its battery. Its terminals are then joined to the corresponding terminals of an uncharged 6 μF capacitor. After the voltages settle, what is the magnitude of charge on one plate of the 6 μF capacitor?",
      choices: ["12 μC", "18 μC", "36 μC", "72 μC", "24 μC"],
      answer: 4,
      explanation:
        "The initial 36 μC spreads over 9 μF in parallel, giving 4 V across each capacitor. The larger one holds 6 × 4 = 24 μC. The smaller holds 12, equal sharing gives 18, 36 is the total, and 72 assumes the battery stays connected.",
      check: "6 * (3 * 12) / (3 + 6)",
    },
    {
      id: "est-physics-1-36",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Thin lens images",
      level: "application",
      difficulty: "medium",
      prompt:
        "A stamp sits 15 cm in front of a thin converging lens of focal length 10 cm. Where can a screen capture a sharp image?",
      choices: [
        "6 cm on the far side",
        "30 cm on the far side",
        "30 cm on the stamp side",
        "15 cm on the far side",
        "5 cm on the stamp side",
      ],
      answer: 1,
      explanation:
        "The image distance satisfies 1/v = 1/10 − 1/15 = 1/30. A positive distance places the real image across the lens. Adding reciprocals gives 6 cm, equal distances require an object at twice the focal length, and 5 cm is the object’s distance from the near focus.",
      check: "1 / (1 / 10 - 1 / 15)",
    },
    {
      id: "est-physics-1-37",
      part: "b",
      domain: "Mechanics",
      skill: "Inelastic collisions",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "On a level air track a 2 kg cart moving right at 4 m/s locks onto a 2 kg cart moving left at 2 m/s. With negligible external impulse, how much kinetic energy is lost in the collision?",
      choices: ["2 J", "4 J", "18 J", "12 J", "20 J"],
      answer: 2,
      explanation:
        "Net momentum is 8 − 4 = 4 kg·m/s, so the joined carts move at 1 m/s. Their energy falls from 16 + 4 = 20 J to 2 J, a loss of 18 J. The second cart starts with 4 J. Subtracting the initial energies gives 12 J even though both energies are positive.",
      check: "0.5 * 2 * (4 ** 2 + 2 ** 2) - (2 * 4 - 2 * 2) ** 2 / (2 * (2 + 2))",
    },
    {
      id: "est-physics-1-38",
      part: "b",
      domain: "Thermodynamics",
      skill: "Thermal equilibrium",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A metal cylinder at 90°C is placed in 100 g of water at 20°C. They reach 30°C in an insulated cup of negligible heat capacity. Water’s specific heat capacity is 4.2 J/(g·°C). What is the heat capacity of the whole cylinder?",
      choices: ["46.7 J/°C", "60 J/°C", "420 J/°C", "70 J/°C", "140 J/°C"],
      answer: 3,
      explanation:
        "The water gains 100 × 4.2 × 10 = 4,200 J. The cylinder loses that much over 60°C, giving 70 J/°C. Dividing by the initial 70°C gap gives 60. Using 90°C or 30°C alone gives 46.7 or 140, and 420 is the water’s heat capacity.",
      check: "100 * 4.2 * (30 - 20) / (90 - 30)",
    },
    {
      id: "est-physics-1-39",
      part: "b",
      passageId: "est-physics-1-bulbs",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Parallel branch currents",
      level: "application",
      difficulty: "medium",
      prompt:
        "Lamps X and Y are connected in parallel across a 6 V supply. What current does the supply deliver once both lamps reach their rated power?",
      choices: ["1.5 A", "0.5 A", "1.0 A", "0.75 A", "2.5 A"],
      answer: 0,
      explanation:
        "Each branch has 6 V. The currents are 3/6 = 0.5 A and 6/6 = 1.0 A, totaling 1.5 A. Their average is 0.75 A. Adding the power of the unused lamp to the total before dividing by 6 gives 2.5 A.",
      check: "3 / 6 + 6 / 6",
    },
    {
      id: "est-physics-1-40",
      part: "b",
      domain: "Mechanics",
      skill: "Hydrostatic pressure",
      level: "application",
      difficulty: "medium",
      prompt:
        "A hatch of area 0.30 m² lies horizontally 2.0 m below the surface of an open water tank. Air at atmospheric pressure is beneath it. What net force does the pressure difference exert on the hatch? Use water density 1,000 kg/m³ and g = 10 m/s².",
      choices: ["600 N", "3,000 N", "6,000 N", "20,000 N", "66,700 N"],
      answer: 2,
      explanation:
        "Atmospheric pressures cancel. Water adds ρgh = 20,000 Pa, so the force is 20,000 × 0.30 = 6,000 N. Omitting g gives 600, using 1 m gives 3,000, stopping at pressure gives 20,000, and dividing by area gives about 66,700.",
      check: "1000 * 10 * 2 * 0.30",
    },
    {
      id: "est-physics-1-41",
      part: "b",
      passageId: "est-physics-1-sound",
      domain: "Waves and Optical Phenomena",
      skill: "Destructive interference",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Both speakers emit a 425 Hz tone. Sound travels at 340 m/s. At which seat do the two waves arrive half a cycle out of phase, assuming no reflections?",
      choices: ["Seat P", "Seat R", "Seat S", "Seat Q", "Seat T"],
      answer: 3,
      explanation:
        "The wavelength is 340/425 = 0.80 m. At Q the paths differ by 0.40 m, half a wavelength. At P they are equal, and at R, S and T the differences are one, two and three whole wavelengths, respectively.",
      check: "Math.abs((4.6 - 4.2) * 425 / 340 - 0.5) < 1e-9",
    },
    {
      id: "est-physics-1-42",
      part: "b",
      domain: "Mechanics",
      skill: "Elastic potential energy",
      level: "application",
      difficulty: "medium",
      prompt:
        "A spring obeys Hooke’s law. Stretching it slowly from its natural length by 0.10 m requires a final force of 30 N. How much energy is stored?",
      choices: ["0.15 J", "1.5 J", "3.0 J", "15 J", "30 J"],
      answer: 1,
      explanation:
        "The force grows from zero to 30 N, so its average is 15 N. Multiplying by 0.10 m gives 1.5 J. Using the final force throughout gives 3 J. The numbers 15 and 30 are forces before multiplying by distance. Using 30 as the spring constant in ½kx² gives 0.15 J.",
      check: "30 * 0.10 / 2",
    },
    {
      id: "est-physics-1-43",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Transformer turns ratio",
      level: "application",
      difficulty: "medium",
      prompt:
        "A transformer has 800 primary turns and is supplied with 240 V AC. How many secondary turns are needed for a 36 V output under ideal conditions?",
      choices: ["5,333", "60", "240", "680", "120"],
      answer: 4,
      explanation:
        "The secondary needs 800 × 36/240 = 120 turns. Inverting the ratio gives about 5,333. Halving or doubling the output voltage gives 60 or 240 turns, and 680 is the difference in turns.",
      check: "800 * 36 / 240",
    },
    {
      id: "est-physics-1-44",
      part: "b",
      domain: "Mechanics",
      skill: "Centripetal acceleration",
      level: "application",
      difficulty: "medium",
      prompt:
        "A marker 0.50 m from the center of a rotating platform makes one revolution every 2.0 s at uniform speed. What is the magnitude of its acceleration?",
      choices: ["9.87 m/s²", "1.57 m/s²", "0.50 m/s²", "4.93 m/s²", "19.74 m/s²"],
      answer: 3,
      explanation:
        "The angular speed is 2π/2 = π rad/s, giving ω²r = 0.50π² ≈ 4.93 m/s². Linear speed is 1.57 m/s. Using the diameter gives 9.87, omitting π gives 0.50, and treating the period as 1 s gives 19.74.",
      check: "(2 * Math.PI / 2) ** 2 * 0.50",
    },
    {
      id: "est-physics-1-45",
      part: "b",
      passageId: "est-physics-1-photons",
      domain: "Modern Physics",
      skill: "Photoelectric threshold",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A new beam delivers twice as many photons per second as the first trial, each with energy 2.0 eV. Under the single-photon model, what does the detector record?",
      choices: [
        "Electrons up to 1.5 eV",
        "No emitted electrons",
        "Electrons up to 0.5 eV",
        "Electrons up to 2.0 eV",
        "Electrons up to 4.0 eV",
      ],
      answer: 1,
      explanation:
        "Each row gives a work function of 2.5 eV. A 2.0 eV photon falls short even at higher intensity. Combining two photons would predict 1.5 eV, reversing the shortfall gives 0.5, and using 2 or 4 eV as kinetic energy ignores the work function.",
      check: "2 < 3 - 0.5 && 2 < 4 - 1.5 && 2 < 5 - 2.5",
    },
    {
      id: "est-physics-1-46",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Charge conservation",
      level: "application",
      difficulty: "medium",
      prompt:
        "Three identical metal spheres on insulating stands carry charges of +8 nC, −2 nC and 0 nC. They are connected together by fine wires in a symmetric arrangement far from other objects. After equilibrium, what charge is on each sphere? Neglect charge on the wires.",
      choices: ["+3 nC", "+6 nC", "+2 nC", "+10 nC", "−2 nC"],
      answer: 2,
      explanation:
        "The net charge is 8 − 2 = 6 nC. Symmetry gives each sphere one third of this, or +2 nC. Dividing between only two gives 3, adding magnitudes gives 10, and a negative result reverses the net sign.",
      check: "(8 - 2 + 0) / 3",
    },
    {
      id: "est-physics-1-47",
      part: "b",
      passageId: "est-physics-1-block",
      domain: "Mechanics",
      skill: "Archimedes’ principle",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The block is stationary in each trial. Neglect air buoyancy and take water density as 1,000 kg/m³. What is the density of liquid X?",
      choices: ["800 kg/m³", "833 kg/m³", "1,200 kg/m³", "2,000 kg/m³", "1,250 kg/m³"],
      answer: 4,
      explanation:
        "Buoyant force equals the drop in scale reading. The same volume displaces 6 N of water and 7.5 N of X, so the density is 1,000 × 7.5/6 = 1,250 kg/m³. Reversing gives 800. Comparing scale readings gives 833 or 1,200, and 15/7.5 uses the block’s weight.",
      check: "1000 * (15 - 7.5) / (15 - 9)",
    },
    {
      id: "est-physics-1-48",
      part: "b",
      domain: "Thermodynamics",
      skill: "Linear expansion",
      level: "application",
      difficulty: "medium",
      prompt:
        "A 5.0 m metal rail is free to expand at one end. Its coefficient of linear expansion is 12 × 10^−6 per °C. How far does the free end move when the rail warms from 10°C to 50°C?",
      choices: ["2.4 mm", "0.48 mm", "0.60 mm", "3.0 mm", "4.8 mm"],
      answer: 0,
      explanation:
        "The increase is 5 × 12 × 10^−6 × 40 m, or 2.4 mm. A single meter expands 0.48 mm. Using the initial or final temperature gives 0.60 or 3.0 mm, and doubling for two moving ends gives 4.8 mm.",
      check: "5 * 12e-6 * (50 - 10) * 1000",
    },
    {
      id: "est-physics-1-49",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Doppler shift",
      level: "application",
      difficulty: "easy",
      prompt:
        "A stationary listener hears a steady whistle on a cart as it approaches and then recedes along a straight path. Compared with the emitted frequency, what does the listener hear during these two stages?",
      choices: [
        "Lower, then higher",
        "Higher, then lower",
        "Higher in both stages",
        "Lower in both stages",
        "Unchanged in both stages",
      ],
      answer: 1,
      explanation:
        "The moving whistle crowds wavefronts ahead and spreads them behind. The encounter rate rises on approach and falls on departure. Reversing the sequence swaps the regions, a single shift ignores the reversal, and a steady source frequency describes the whistle itself.",
    },
    {
      id: "est-physics-1-50",
      part: "b",
      domain: "Mechanics",
      skill: "Stopping distance",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A test vehicle travels at 20 m/s when a signal appears 50 m ahead. It continues at that speed for 0.50 s before braking uniformly to rest at the signal. What is the magnitude of its acceleration during braking?",
      choices: ["4.0 m/s²", "8.0 m/s²", "10 m/s²", "2.5 m/s²", "5.0 m/s²"],
      answer: 4,
      explanation:
        "The delay uses 10 m, leaving 40 m to brake. From v² = u² + 2as the magnitude is 400/80 = 5 m/s². Using all 50 m gives 4. Omitting the factor of two gives 8 or 10, and using the average braking speed as the speed change over 4 s gives 2.5.",
      check: "20 ** 2 / (2 * (50 - 20 * 0.50))",
    },
    {
      id: "est-physics-1-51",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Resistivity",
      level: "application",
      difficulty: "medium",
      prompt:
        "A uniform 2.0 m strip has a cross-sectional area of 0.50 mm² and resistance 0.080 Ω. What is the resistivity of the material in Ω·m?",
      choices: ["2.0 × 10^−8", "8.0 × 10^−8", "2.0 × 10^−5", "4.0 × 10^−8", "2.0 × 10^−2"],
      answer: 0,
      explanation:
        "The area is 0.50 × 10^−6 m². Multiplying resistance by area and dividing by length gives 2.0 × 10^−8 Ω·m. Multiplying by length gives 8.0 × 10^−8 and omitting length gives 4.0 × 10^−8. Converting only one dimension or neither gives the two larger powers.",
      check: "0.080 * 0.50e-6 / 2",
    },
    {
      id: "est-physics-1-52",
      part: "b",
      passageId: "est-physics-1-ramp",
      domain: "Mechanics",
      skill: "Work by friction",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Friction is the only force that changes the cart’s total mechanical energy. Along which segment does friction remove more energy, and by how much more?",
      choices: [
        "P to Q by 8 J",
        "P to Q by 2 J",
        "Q to R by 2 J",
        "Q to R by 4 J",
        "P to Q by 6 J",
      ],
      answer: 2,
      explanation:
        "The totals are 34, 28 and 20 J. Friction removes 6 J, then 8 J, so the second loss exceeds the first by 2 J. Comparing kinetic gains gives 8 J in favor of the first, comparing potential drops gives 6 J in its favor, and 4 J is the last kinetic gain.",
      check: "((16 + 12) - (20 + 0)) - ((4 + 30) - (16 + 12))",
    },
    {
      id: "est-physics-1-53",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Electric potential energy",
      level: "application",
      difficulty: "medium",
      prompt:
        "A particle of charge −2 μC moves from a point at 30 V to one at 10 V. What is the change in its electric potential energy, final minus initial?",
      choices: ["−80 μJ", "−40 μJ", "−20 μJ", "+40 μJ", "+80 μJ"],
      answer: 3,
      explanation:
        "Use q(Vfinal − Vinitial) = (−2)(10 − 30) = +40 μJ. A positive charge would lose 40 μJ. The final energy alone is −20 μJ, and adding the two potentials produces a magnitude of 80 μJ with either sign.",
      check: "-2 * (10 - 30)",
    },
    {
      id: "est-physics-1-54",
      part: "b",
      domain: "Mechanics",
      skill: "Apparent weight",
      level: "application",
      difficulty: "medium",
      prompt:
        "A student of mass 50 kg stands on a scale in a lift moving downward but slowing at 2 m/s². What force does the scale read if g = 10 m/s²?",
      choices: ["100 N", "600 N", "400 N", "500 N", "1,000 N"],
      answer: 1,
      explanation:
        "The lift accelerates upward while slowing its descent. The scale supplies weight plus ma, or 500 + 100 = 600 N. Subtraction gives 400, weight alone gives 500, the net force is 100, and doubling the weight assumes acceleration equal to g.",
      check: "50 * (10 + 2)",
    },
    {
      id: "est-physics-1-55",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Diffraction grating orders",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Light of wavelength 600 nm falls normally on a grating with a spacing of 2,000 nm. How many principal bright maxima can appear in total on a wide screen, counting both sides and the central maximum?",
      choices: ["3", "4", "6", "9", "7"],
      answer: 4,
      explanation:
        "Since sin θ = mλ/d cannot exceed 1, the largest order is the integer part of 2,000/600, or 3. Three on each side plus the center give 7. One side gives 3 or 4 depending on the center, omitting the center gives 6, and rounding the order upward gives 9.",
      check: "2 * Math.floor(2000 / 600) + 1",
    },
    {
      id: "est-physics-1-56",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Mixed resistor networks",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 2 Ω resistor is in series with a parallel pair of 3 Ω and 6 Ω resistors. A 12 V ideal source powers the network. How much energy does the 6 Ω resistor dissipate in 5 s?",
      choices: ["90 J", "60 J", "30 J", "120 J", "6 J"],
      answer: 2,
      explanation:
        "The parallel pair has resistance 2 Ω, so it receives half the voltage. The 6 Ω branch dissipates 6²/6 = 6 W, or 30 J in 5 s. The 3 Ω branch uses 60 J and the pair uses 90 J. Applying 12 V directly gives 120 J, while 6 is the power alone.",
      check: "(12 * (1 / (1 / 3 + 1 / 6)) / (2 + 1 / (1 / 3 + 1 / 6))) ** 2 / 6 * 5",
    },
    {
      id: "est-physics-1-57",
      part: "b",
      domain: "Mechanics",
      skill: "Recoil and energy",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A compressed spring pushes apart two carts initially at rest on a frictionless track. The 1 kg cart leaves at 6 m/s. The other cart has mass 3 kg. If the spring ends relaxed and has negligible mass, how much energy did it store initially?",
      choices: ["6 J", "18 J", "36 J", "24 J", "72 J"],
      answer: 3,
      explanation:
        "Equal and opposite momenta give the heavier cart a speed of 6/3 = 2 m/s. Its 6 J and the lighter cart’s 18 J sum to 24 J. Doubling the lighter cart’s energy gives 36 J, and giving both carts the same speed gives 72 J.",
      check: "0.5 * 1 * 6 ** 2 + 0.5 * 3 * (1 * 6 / 3) ** 2",
    },
    {
      id: "est-physics-1-58",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Force on a current-carrying wire",
      level: "application",
      difficulty: "medium",
      prompt:
        "A straight 0.40 m wire carrying 5.0 A makes a 30° angle with a uniform 0.20 T magnetic field. What is the magnitude of the magnetic force on the wire?",
      choices: ["0.20 N", "0.40 N", "0.35 N", "0.50 N", "0.08 N"],
      answer: 0,
      explanation:
        "The perpendicular component gives BIL sin 30° = 0.20 × 5 × 0.40 × 0.50 = 0.20 N. Omitting the sine gives 0.40, using cosine gives about 0.35, dropping the length gives 0.50, and multiplying just field by length gives 0.08.",
      check: "0.20 * 5 * 0.40 * Math.sin(Math.PI / 6)",
    },
    {
      id: "est-physics-1-59",
      part: "b",
      domain: "Mechanics",
      skill: "Energy and friction on an incline",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 2 kg sled starts from rest and descends a rough 5 m ramp with a vertical drop of 3 m. It reaches the bottom at 6 m/s. What constant friction force acted along the ramp? Take g = 10 m/s² and neglect air resistance.",
      choices: ["8 N", "4.8 N", "7.2 N", "12 N", "24 N"],
      answer: 1,
      explanation:
        "The sled loses 60 J of potential energy and gains 36 J of kinetic energy. Friction removes 24 J over 5 m, giving 4.8 N. Using the vertical drop gives 8 N. Dividing the kinetic gain or the entire potential loss by 5 gives 7.2 or 12, and 24 is the energy loss.",
      check: "(2 * 10 * 3 - 0.5 * 2 * 6 ** 2) / 5",
    },
    {
      id: "est-physics-1-60",
      part: "b",
      domain: "Mechanics",
      skill: "Relative velocity in a current",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A river flows east at 3 m/s. A ferry moves at 5 m/s relative to the water and heads partly upstream so that it lands directly north of its starting point. The banks are 120 m apart. How long does the crossing take?",
      choices: ["30 s", "24 s", "40 s", "60 s", "15 s"],
      answer: 0,
      explanation:
        "The ferry uses a 3 m/s westward component to cancel the current. Its northward component is √(5² − 3²) = 4 m/s, giving 120/4 = 30 s. Using the full speed gives 24 s, using the current gives 40 s, and subtracting or adding the speeds as if parallel gives 60 or 15 s.",
      check: "120 / Math.sqrt(5 ** 2 - 3 ** 2)",
    },
  ],
};
