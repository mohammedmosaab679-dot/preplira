import type { EstPaper } from "../types";

export const PAPER: EstPaper = {
  subject: "physics",
  form: 2,
  passages: [
    {
      id: "p2-motion",
      title: "Quantities in mechanics",
      intro:
        "Match each description to a quantity. Each choice may be used once, more than once, or not at all.",
    },
    {
      id: "p2-tools",
      title: "Electrical equipment",
      intro:
        "Select the device that performs each task. Each choice may be used once, more than once, or not at all.",
    },
    {
      id: "p2-wave",
      title: "Describing a traveling wave",
      intro:
        "Choose the wave property described. Each choice may be used once, more than once, or not at all.",
    },
    {
      id: "p2-heat",
      title: "Heat transfer in a kitchen",
      intro:
        "Identify the main process in each observation. Each choice may be used once, more than once, or not at all.",
    },
    {
      id: "p2-lane",
      title: "Practice lane",
      figure: {
        kind: "lines",
        caption: "Position of a skater along a straight lane",
        x: { label: "Time (s)", min: 0, max: 8, step: 1 },
        y: { label: "Position (m)", min: 0, max: 12, step: 2 },
        series: [
          {
            label: "Skater",
            at: [3, 11],
            points: [
              [0, 2],
              [2, 8],
              [5, 8],
              [8, 2],
            ],
          },
        ],
      },
    },
    {
      id: "p2-pads",
      title: "Electrostatic sorting",
      table: {
        caption: "Potential at four pads relative to ground",
        headers: ["Pad", "Potential (V)"],
        rows: [
          ["K", "−12"],
          ["L", "−4"],
          ["M", "+3"],
          ["N", "+8"],
        ],
      },
    },
    {
      id: "p2-slits",
      title: "Ripples in a tray",
      table: {
        caption: "Times when successive crests pass a fixed pin",
        headers: ["Crest", "Time (s)"],
        rows: [
          ["First", "0.10"],
          ["Second", "0.35"],
          ["Third", "0.60"],
          ["Fourth", "0.85"],
        ],
      },
    },
    {
      id: "p2-pull",
      title: "Pulling a ribbon through a guide",
      figure: {
        kind: "lines",
        caption: "Pull along the direction of motion",
        x: { label: "Length pulled (m)", min: 0, max: 6, step: 1 },
        y: { label: "Force (N)", min: 0, max: 10, step: 2 },
        series: [
          {
            label: "Pull",
            at: [4, 9],
            points: [
              [0, 2],
              [2, 8],
              [6, 8],
            ],
          },
        ],
      },
    },
    {
      id: "p2-cell",
      title: "Testing a cell under load",
      table: {
        caption: "Readings with different external loads",
        headers: ["Current (A)", "Terminal voltage (V)"],
        rows: [
          ["0.20", "5.6"],
          ["0.50", "5.0"],
          ["0.80", "4.4"],
        ],
      },
    },
    {
      id: "p2-isotope",
      title: "Tracing an isotope",
      table: {
        caption: "Nuclear composition of the tracer and possible products",
        headers: ["Nucleus", "Protons", "Neutrons"],
        rows: [
          ["Tracer", "84", "128"],
          ["P", "82", "128"],
          ["Q", "82", "126"],
          ["R", "80", "128"],
          ["S", "84", "124"],
          ["T", "86", "130"],
        ],
      },
    },
    {
      id: "p2-speed",
      title: "A powered model car",
      figure: {
        kind: "lines",
        caption: "Speed during a straight run",
        x: { label: "Time (s)", min: 0, max: 6, step: 1 },
        y: { label: "Speed (m/s)", min: 0, max: 8, step: 2 },
        series: [
          {
            label: "Car",
            at: [4, 7],
            points: [
              [0, 0],
              [2, 4],
              [5, 4],
              [6, 0],
            ],
          },
        ],
      },
    },
    {
      id: "p2-prism",
      title: "Light inside a transparent block",
      table: {
        caption: "Angles measured from the normal at the face adjoining air",
        headers: ["Ray", "Incidence inside block", "Angle in air"],
        rows: [
          ["J", "20°", "31°"],
          ["K", "35°", "59°"],
          ["L", "40°", "75°"],
          ["M", "45°", "No transmitted ray"],
          ["N", "55°", "No transmitted ray"],
        ],
      },
    },
    {
      id: "p2-track",
      title: "Two timing gates",
      table: {
        caption: "Times at which the edges of a rigid strip cross each gate",
        headers: ["Gate", "Front edge (s)", "Back edge (s)"],
        rows: [
          ["Upper", "0.20", "0.30"],
          ["Lower", "0.70", "0.75"],
        ],
      },
    },
    {
      id: "p2-loop",
      title: "A coil in a changing field",
      figure: {
        kind: "lines",
        caption: "Magnetic flux through one turn",
        x: { label: "Time (s)", min: 0, max: 6, step: 1 },
        y: { label: "Flux (mWb)", min: 0, max: 8, step: 2 },
        series: [
          {
            label: "Flux",
            at: [3, 7],
            points: [
              [0, 0],
              [2, 6],
              [4, 6],
              [5, 2],
              [6, 2],
            ],
          },
        ],
      },
    },
    {
      id: "p2-ice",
      title: "Cooling a drink",
      table: {
        caption: "Materials in an insulated flask of negligible heat capacity",
        headers: ["Material", "Mass (g)", "Initial temperature (°C)"],
        rows: [
          ["Water", "200", "20"],
          ["Ice", "80", "0"],
        ],
      },
    },
    {
      id: "p2-slope",
      title: "A crate on an adjustable slope",
      table: {
        caption: "Components of the crate’s weight at three settings",
        headers: ["Setting", "Down slope (N)", "Into slope (N)"],
        rows: [
          ["Low", "14", "48"],
          ["Middle", "30", "40"],
          ["High", "40", "30"],
        ],
      },
    },
  ],
  questions: [
    {
      id: "est-physics-2-1",
      part: "a",
      passageId: "p2-motion",
      domain: "Mechanics",
      skill: "Linear momentum",
      level: "knowledge",
      difficulty: "easy",
      prompt: "Which vector is the product of a delivery van’s mass and its velocity?",
      choices: ["Work", "Torque", "Momentum", "Pressure", "Power"],
      answer: 2,
      explanation:
        "Mass times velocity gives momentum. Work and power describe energy transfer, torque measures turning effect, and pressure measures normal force per area.",
    },
    {
      id: "est-physics-2-2",
      part: "a",
      passageId: "p2-motion",
      domain: "Mechanics",
      skill: "Pressure",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which quantity does a snowshoe reduce by spreading a walker’s weight over a larger contact area?",
      choices: ["Work", "Torque", "Momentum", "Pressure", "Power"],
      answer: 3,
      explanation:
        "The same normal load over more area gives less pressure. Area alone determines neither a turning effect nor momentum, work or the rate of doing work.",
    },
    {
      id: "est-physics-2-3",
      part: "a",
      passageId: "p2-motion",
      domain: "Mechanics",
      skill: "Moment of a force",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which quantity about a hinge equals the applied force times the perpendicular distance from the hinge to the force’s line of action?",
      choices: ["Work", "Torque", "Momentum", "Pressure", "Power"],
      answer: 1,
      explanation:
        "Torque uses the perpendicular lever arm. Work uses distance moved along the force, power adds a time factor, and neither momentum nor pressure uses a lever arm.",
    },
    {
      id: "est-physics-2-4",
      part: "a",
      passageId: "p2-motion",
      domain: "Mechanics",
      skill: "Work and energy",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which quantity equals the change in a cart’s kinetic energy when calculated for the net force acting on the cart?",
      choices: ["Work", "Torque", "Momentum", "Pressure", "Power"],
      answer: 0,
      explanation:
        "The work–energy theorem equates net work with the change in kinetic energy. Power measures how fast work is done. Momentum depends on velocity, torque measures turning effect and pressure describes a distributed load.",
    },
    {
      id: "est-physics-2-5",
      part: "a",
      passageId: "p2-tools",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Charge detection",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which device indicates the presence of charge by the separation of two thin metal leaves?",
      choices: ["Rheostat", "Galvanometer", "Fuse", "Voltmeter", "Electroscope"],
      answer: 4,
      explanation:
        "Like charges on the leaves of an electroscope repel. A galvanometer detects current, a voltmeter measures potential difference, a rheostat adjusts resistance and a fuse interrupts excessive current.",
    },
    {
      id: "est-physics-2-6",
      part: "a",
      passageId: "p2-tools",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Variable resistance",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which device lets a student limit current by sliding a contact along a coil of resistance wire?",
      choices: ["Rheostat", "Galvanometer", "Fuse", "Voltmeter", "Electroscope"],
      answer: 0,
      explanation:
        "A rheostat varies the length of wire in use. A fuse opens the circuit on overload. The three instruments detect current, voltage or charge.",
    },
    {
      id: "est-physics-2-7",
      part: "a",
      passageId: "p2-tools",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Overcurrent protection",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which component contains a link designed to melt if a circuit draws excessive current for too long?",
      choices: ["Rheostat", "Galvanometer", "Fuse", "Voltmeter", "Electroscope"],
      answer: 2,
      explanation:
        "Heating melts the fuse link and opens the circuit. A rheostat is adjustable, while the meters and electroscope are sensing devices.",
    },
    {
      id: "est-physics-2-8",
      part: "a",
      passageId: "p2-tools",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Null detection",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "In a traditional balanced bridge, which sensitive current detector has a pointer that can deflect to either side of zero?",
      choices: ["Rheostat", "Galvanometer", "Fuse", "Voltmeter", "Electroscope"],
      answer: 1,
      explanation:
        "A center-zero galvanometer shows the direction of a small imbalance current. A voltmeter reads voltage, an electroscope responds to charge, and neither a fuse nor a rheostat displays current.",
    },
    {
      id: "est-physics-2-9",
      part: "a",
      passageId: "p2-wave",
      domain: "Waves and Optical Phenomena",
      skill: "Wave phase",
      level: "knowledge",
      difficulty: "medium",
      prompt:
        "Which property specifies where a vibrating point is in its cycle relative to a reference oscillation?",
      choices: ["Amplitude", "Period", "Wavelength", "Phase", "Frequency"],
      answer: 3,
      explanation:
        "Phase locates the point within a cycle. Amplitude gives maximum displacement, wavelength gives spatial repetition, and period and frequency describe timing of whole cycles.",
    },
    {
      id: "est-physics-2-10",
      part: "a",
      passageId: "p2-wave",
      domain: "Waves and Optical Phenomena",
      skill: "Wavelength in sound",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "What is the distance from the center of one compression to the center of the next in a periodic sound wave?",
      choices: ["Amplitude", "Period", "Wavelength", "Phase", "Frequency"],
      answer: 2,
      explanation:
        "Successive compressions are one wavelength apart. Amplitude measures the size of the disturbance, phase describes cycle position, and period and frequency involve time.",
    },
    {
      id: "est-physics-2-11",
      part: "a",
      passageId: "p2-wave",
      domain: "Waves and Optical Phenomena",
      skill: "Oscillation period",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "A float starts at its highest point on a regular swell. What is the time until it next reaches its highest point called?",
      choices: ["Amplitude", "Period", "Wavelength", "Phase", "Frequency"],
      answer: 1,
      explanation:
        "One complete cycle takes one period. Frequency counts cycles per second, phase marks progress within a cycle, and amplitude and wavelength are distances here.",
    },
    {
      id: "est-physics-2-12",
      part: "a",
      passageId: "p2-wave",
      domain: "Waves and Optical Phenomena",
      skill: "Amplitude of oscillation",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which property equals half the peak-to-peak displacement of a point on a sinusoidally vibrating cord?",
      choices: ["Amplitude", "Period", "Wavelength", "Phase", "Frequency"],
      answer: 0,
      explanation:
        "The two extremes lie one amplitude on either side of equilibrium. Wavelength runs along the cord. Phase, period and frequency describe the cycle rather than its height.",
    },
    {
      id: "est-physics-2-13",
      part: "a",
      passageId: "p2-heat",
      domain: "Thermodynamics",
      skill: "Thermal radiation",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which mechanism carries energy from the hot inner wall of a vacuum flask to the outer wall directly across the evacuated gap?",
      choices: ["Convection", "Evaporation", "Conduction", "Condensation", "Radiation"],
      answer: 4,
      explanation:
        "Thermal radiation travels through a vacuum. Conduction and convection need matter in the gap, and both phase changes require material to change state.",
    },
    {
      id: "est-physics-2-14",
      part: "a",
      passageId: "p2-heat",
      domain: "Thermodynamics",
      skill: "Natural convection",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process carries heat upward as warmer, less dense water rises from the base of a pot before boiling?",
      choices: ["Convection", "Evaporation", "Conduction", "Condensation", "Radiation"],
      answer: 0,
      explanation:
        "Bulk circulation transports energy by convection. Conduction acts locally and radiation travels by waves. Rising liquid can stay liquid throughout, with neither phase change.",
    },
    {
      id: "est-physics-2-15",
      part: "a",
      passageId: "p2-heat",
      domain: "Thermodynamics",
      skill: "Condensation",
      level: "knowledge",
      difficulty: "easy",
      prompt:
        "Which process releases latent heat as water vapor forms droplets on the underside of a cool lid?",
      choices: ["Convection", "Evaporation", "Conduction", "Condensation", "Radiation"],
      answer: 3,
      explanation:
        "Vapor becomes liquid by condensation. Evaporation reverses the change and absorbs energy. The three heat transfer mechanisms alone do not describe a change of state.",
    },
    {
      id: "est-physics-2-16",
      part: "b",
      passageId: "p2-lane",
      domain: "Mechanics",
      skill: "Velocity from position",
      level: "application",
      difficulty: "easy",
      prompt: "What is the skater’s velocity at 6 s?",
      choices: ["−6 m/s", "−3 m/s", "−2 m/s", "0 m/s", "+2 m/s"],
      answer: 2,
      explanation:
        "On the last straight segment the position falls by 6 m in 3 s. The slope is −2 m/s. Using the height of the graph gives position, and using speed alone loses the sign.",
      check: "(2-8)/(8-5)",
    },
    {
      id: "est-physics-2-17",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Electric field and force",
      level: "application",
      difficulty: "easy",
      prompt:
        "A tiny bead with charge −4.0 μC is held in a uniform electric field of 500 N/C pointing right. What electric force acts on the bead?",
      choices: ["0.125 mN left", "0.125 mN right", "0.50 mN left", "2.0 mN right", "2.0 mN left"],
      answer: 4,
      explanation:
        "The magnitude is 4.0 × 10^−6 × 500 N, or 2.0 mN. A negative charge feels a force opposite the field. Dividing field strength by charge gives the wrong units.",
      check: "4e-6*500*1000",
    },
    {
      id: "est-physics-2-18",
      part: "b",
      domain: "Modern Physics",
      skill: "Photon energy",
      level: "application",
      difficulty: "easy",
      prompt:
        "A pulsed source emits radiation at 5.0 × 10^14 Hz. Using h = 6.6 × 10^−34 J·s, how much energy does a single photon carry?",
      choices: [
        "1.32 × 10^−48 J",
        "3.3 × 10^−19 J",
        "3.3 × 10^−20 J",
        "6.6 × 10^−19 J",
        "3.3 × 10^−18 J",
      ],
      answer: 1,
      explanation:
        "Multiply Planck’s constant by frequency. The product is 33 × 10^−20 J, which becomes 3.3 × 10^−19 J when normalized. Dividing by frequency gives the wrong dimensions.",
      check: "6.6e-34*5e14",
    },
    {
      id: "est-physics-2-19",
      part: "b",
      passageId: "p2-pads",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Work by an electric field",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "A positive ion travels between pads. For which trip does the electric field do the greatest positive work on the ion?",
      choices: ["N to K", "K to N", "M to L", "N to L", "L to K"],
      answer: 0,
      explanation:
        "The field does positive work when a positive ion loses potential energy. The drop from +8 V to −12 V is 20 V. The reverse trip gives negative work, and the other drops are smaller.",
    },
    {
      id: "est-physics-2-20",
      part: "b",
      domain: "Mechanics",
      skill: "Newton’s third law",
      level: "application",
      difficulty: "easy",
      prompt:
        "A rubber wheel pushes backward on a gym floor as a robot starts moving. Which force forms the third-law pair with that push?",
      choices: [
        "Earth pulling down on the robot",
        "The floor pushing up on the wheel",
        "The axle pushing forward on the wheel",
        "The floor pushing forward on the wheel",
        "The wheel pushing down on the floor",
      ],
      answer: 3,
      explanation:
        "The two forces act on the same interacting bodies with their roles reversed. The normal forces form a separate vertical pair. Gravity and the axle force involve other bodies.",
    },
    {
      id: "est-physics-2-21",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Plane mirror images",
      level: "application",
      difficulty: "easy",
      prompt:
        "A dancer stands 2.4 m from a vertical plane mirror and steps 0.6 m toward it. How far is the dancer from her image after the step?",
      choices: ["1.8 m", "3.6 m", "4.2 m", "4.8 m", "6.0 m"],
      answer: 1,
      explanation:
        "She ends 1.8 m from the mirror, and the image lies another 1.8 m behind it. Subtracting the step only once from the old separation misses the image’s motion.",
      check: "2*(2.4-0.6)",
    },
    {
      id: "est-physics-2-22",
      part: "b",
      passageId: "p2-slits",
      domain: "Waves and Optical Phenomena",
      skill: "Wave speed from crest timing",
      level: "application",
      difficulty: "medium",
      prompt:
        "A photograph shows that the first and fourth of these crests are 18 cm apart along the direction of travel. How fast are the ripples moving?",
      choices: ["6 cm/s", "18 cm/s", "21.2 cm/s", "24 cm/s", "72 cm/s"],
      answer: 3,
      explanation:
        "Three spacings cover 18 cm and three periods take 0.85 − 0.10 = 0.75 s. The speed is 18/0.75 = 24 cm/s. Using one period for the full distance triples the result.",
      check: "18/(0.85-0.10)",
    },
    {
      id: "est-physics-2-23",
      part: "b",
      domain: "Mechanics",
      skill: "Contact forces between blocks",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "Three boxes of masses 2 kg, 3 kg and 5 kg touch in that order on a smooth level floor. A horizontal 40 N push on the 2 kg box moves the row toward the 5 kg box. How hard does the 2 kg box push on the 3 kg box?",
      choices: ["8 N", "12 N", "20 N", "40 N", "32 N"],
      answer: 4,
      explanation:
        "The whole 10 kg row accelerates at 4 m/s². The contact must accelerate both boxes ahead, so it supplies (3 + 5) × 4 = 32 N. Using just the middle mass ignores its push on the last box.",
      check: "(3+5)*40/(2+3+5)",
    },
    {
      id: "est-physics-2-24",
      part: "b",
      domain: "Thermodynamics",
      skill: "Thermal equilibrium",
      level: "application",
      difficulty: "easy",
      prompt:
        "A small steel spoon and a large wooden board have been in the same room for hours. Both are at 21°C. Why does the spoon feel cooler to a warm hand?",
      choices: [
        "The steel starts at a lower temperature.",
        "The wood supplies heat to the warmer hand.",
        "The steel draws heat from the hand faster.",
        "The wood has more total thermal energy.",
        "The steel keeps the hand from losing heat.",
      ],
      answer: 2,
      explanation:
        "Steel conducts heat away from the contact rapidly. The starting temperatures are equal, heat flows out of the warmer hand in both cases, and total stored energy alone cannot predict the initial sensation.",
    },
    {
      id: "est-physics-2-25",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Series capacitors",
      level: "application",
      difficulty: "medium",
      prompt:
        "Initially uncharged capacitors of 4 μF and 12 μF are connected in series across 16 V. After charging, what is the voltage across the 4 μF capacitor?",
      choices: ["12 V", "4 V", "8 V", "16 V", "48 V"],
      answer: 0,
      explanation:
        "The equivalent capacitance is 3 μF, so each stores 48 μC in magnitude. Dividing by 4 μF gives 12 V. Equal series charge puts the larger voltage on the smaller capacitance. The 48 is a charge in microcoulombs.",
      check: "16/(1/4+1/12)/4",
    },
    {
      id: "est-physics-2-26",
      part: "b",
      passageId: "p2-pull",
      domain: "Mechanics",
      skill: "Work against resistance",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The ribbon starts and ends at the same speed. A spring stores 12 J of the work done by the pull. If the only other energy transfer is to thermal energy in the guide, how much thermal energy is produced?",
      choices: ["20 J", "26 J", "36 J", "42 J", "30 J"],
      answer: 4,
      explanation:
        "The first 2 m contribute (2 + 8) × 2/2 = 10 J and the remaining 4 m contribute 32 J. Subtract the spring’s 12 J from 42 J. Treating the initial pull as zero loses 4 J, while using the peak force throughout gives 36 J after subtraction.",
      check: "(2+8)*2/2+8*(6-2)-12",
    },
    {
      id: "est-physics-2-27",
      part: "b",
      domain: "Modern Physics",
      skill: "Atomic emission energies",
      level: "application",
      difficulty: "medium",
      prompt:
        "An atom with levels at −9.0, −5.0 and −2.0 eV starts at −2.0 eV and reaches −9.0 eV by emitting exactly two photons through the intermediate level. What energies are emitted in order?",
      choices: [
        "3 eV then 4 eV",
        "4 eV then 3 eV",
        "2 eV then 5 eV",
        "7 eV then 4 eV",
        "5 eV then 9 eV",
      ],
      answer: 0,
      explanation:
        "The first drop spans 3 eV and the second spans 4 eV. Reversing them gives the wrong sequence. The 7 eV gap covers the whole transition, while individual level magnitudes depend on the energy reference.",
      check: "(-2-(-5))===3 && (-5-(-9))===4",
    },
    {
      id: "est-physics-2-28",
      part: "b",
      domain: "Mechanics",
      skill: "Relative speed along a line",
      level: "application",
      difficulty: "medium",
      prompt:
        "On parallel tracks a 90 m train overtakes a 60 m train traveling in the same direction. Their speeds are 24 m/s and 14 m/s, respectively. How long elapses from the instant their fronts align until the faster train’s rear passes the slower train’s front?",
      choices: ["1.5 s", "3.0 s", "6.0 s", "9.0 s", "15 s"],
      answer: 3,
      explanation:
        "The faster train must gain its own 90 m length at 24 − 14 = 10 m/s. This takes 9 s. Adding both lengths would apply if the faster train’s front started beside the slower train’s rear.",
      check: "90/(24-14)",
    },
    {
      id: "est-physics-2-29",
      part: "b",
      passageId: "p2-cell",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Internal resistance and emf",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The cell has constant emf and internal resistance. An ideal voltmeter stays across its terminals while the load is disconnected. What will it read?",
      choices: ["5.6 V", "6.0 V", "6.4 V", "5.0 V", "4.0 V"],
      answer: 1,
      explanation:
        "Each 0.30 A increase costs 0.60 V, so the internal resistance is 2 Ω. At 0.20 A the cell loses 0.40 V internally. Add that loss to 5.6 V to get the open-circuit reading. The largest recorded voltage still includes a loss.",
      check: "5.6+0.2*(5.6-5)/(0.5-0.2)",
    },
    {
      id: "est-physics-2-30",
      part: "b",
      domain: "Mechanics",
      skill: "Vertical launch from a moving carrier",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "A balloon rises steadily at 5 m/s. A small bag slips free at a height of 15 m. Ignoring drag and taking g = 10 m/s², how long after release does the bag reach the ground?",
      choices: ["1.0 s", "1.30 s", "2.30 s", "1.73 s", "3.0 s"],
      answer: 2,
      explanation:
        "The bag initially rises with the balloon. Its height is 15 + 5t − 5t², whose positive zero is (1 + √13)/2 ≈ 2.30 s. Starting from rest gives 1.73 s, and starting downward gives 1.30 s.",
      check: "(5+Math.sqrt(5**2+2*10*15))/10",
    },
    {
      id: "est-physics-2-31",
      part: "b",
      domain: "Mechanics",
      skill: "Gravitational field strength",
      level: "application",
      difficulty: "medium",
      prompt:
        "A spherical body has mass 6.0 × 10^20 kg and radius 2.0 × 10^5 m. What acceleration does its gravity give a pebble just above its surface? Use G = 6.67 × 10^−11 N·m²/kg².",
      choices: ["0.25 m/s²", "0.50 m/s²", "0.10 m/s²", "1.0 m/s²", "2.0 m/s²"],
      answer: 3,
      explanation:
        "The surface field is GM/R². The numerator is about 4.0 × 10^10 and the squared radius is 4.0 × 10^10 m². Using the diameter in the denominator reduces the result to a quarter.",
      check: "6.67e-11*6e20/(2e5)**2",
    },
    {
      id: "est-physics-2-32",
      part: "b",
      passageId: "p2-isotope",
      domain: "Modern Physics",
      skill: "Nuclear bookkeeping",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "The tracer emits one alpha particle. Which nucleus in the table can be the immediate daughter?",
      choices: ["P", "Q", "R", "S", "T"],
      answer: 1,
      explanation:
        "An alpha particle takes two protons and two neutrons, leaving 82 and 126. Removing only protons or taking all four particles from one column gives the wrong composition. Adding both pairs describes capture.",
    },
    {
      id: "est-physics-2-33",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Magnetic field of a straight current",
      level: "application",
      difficulty: "medium",
      prompt:
        "A long vertical wire carries current upward through a horizontal board. Viewed from above, what direction does a compass point just east of the wire if the wire’s field dominates? Use the north-seeking end of the needle.",
      choices: ["North", "South", "East", "West", "Vertically upward"],
      answer: 0,
      explanation:
        "Point the right thumb up. The fingers curl counterclockwise from above, giving a northward tangent on the east side. Reversing the current gives south. Radial and axial directions miss the circular field lines.",
    },
    {
      id: "est-physics-2-34",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Beat frequency",
      level: "application",
      difficulty: "medium",
      prompt:
        "A tuner sounds a 256 Hz reference beside a slightly sharper note. The loudness passes through 12 complete beat cycles in 3.0 s. What is the frequency of the sharper note?",
      choices: ["244 Hz", "252 Hz", "256 Hz", "268 Hz", "260 Hz"],
      answer: 4,
      explanation:
        "The beat rate is 12/3 = 4 Hz, the difference between the tones. A sharper note is higher, so add 4 Hz. Adding 12 treats the full count as a rate, and subtracting gives a flatter note.",
      check: "256+12/3",
    },
    {
      id: "est-physics-2-35",
      part: "b",
      domain: "Mechanics",
      skill: "Pendulum energy and tension",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 0.50 kg pendulum bob on a 1.0 m light string is released from rest 0.40 m above its lowest point. What is the string tension as it passes through the lowest point? Take g = 10 m/s² and neglect resistance.",
      choices: ["4 N", "9 N", "5 N", "7 N", "13 N"],
      answer: 1,
      explanation:
        "Energy conservation gives v² = 2gh = 8 m²/s². At the bottom the inward net force is 0.50 × 8/1.0 = 4 N. Tension must also balance the 5 N weight, so it is 9 N. Reporting 4 N confuses net force with tension.",
      check: "0.5*(10+2*10*0.4/1)",
    },
    {
      id: "est-physics-2-36",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Charge delivered by a battery",
      level: "application",
      difficulty: "medium",
      prompt:
        "A rechargeable pack marked 1,500 mA·h supplies a steady 0.25 A. If the full marked charge is available, how long can the pack run a sensor?",
      choices: ["0.006 h", "0.375 h", "6 h", "375 h", "6,000 h"],
      answer: 2,
      explanation:
        "The rating is 1.5 A·h. Divide by 0.25 A to obtain 6 h. Multiplication gives 0.375, and mixing amperes with milliamperes introduces a factor of a thousand.",
      check: "1500/1000/0.25",
    },
    {
      id: "est-physics-2-37",
      part: "b",
      passageId: "p2-speed",
      domain: "Mechanics",
      skill: "Average power from kinetic energy",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The car has mass 3 kg. During which interval is the magnitude of the average net power greatest, and what is that magnitude?",
      choices: [
        "6 W during 0–2 s",
        "12 W during 0–2 s",
        "24 W during 5–6 s",
        "12 W during 2–5 s",
        "48 W during 5–6 s",
      ],
      answer: 2,
      explanation:
        "The car gains and then loses 3 × 4²/2 = 24 J. The gain takes 2 s and the loss takes 1 s, giving magnitudes of 12 W and 24 W. Steady speed gives zero net power. Omitting the half doubles the result.",
      check: "3*4**2/2/(6-5)",
    },
    {
      id: "est-physics-2-38",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Standing waves in pipes",
      level: "application",
      difficulty: "medium",
      prompt:
        "A pipe closed at one end and open at the other has a fundamental frequency of 110 Hz. Neglect end corrections. What is the next higher resonant frequency?",
      choices: ["330 Hz", "165 Hz", "220 Hz", "440 Hz", "550 Hz"],
      answer: 0,
      explanation:
        "The closed end is a displacement node and the open end an antinode. The pipe fits one quarter wavelength and then three quarters, so the next frequency is 3 × 110 Hz. Even harmonics violate the end conditions.",
      check: "3*110",
    },
    {
      id: "est-physics-2-39",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Energy stored in an electric field",
      level: "application",
      difficulty: "medium",
      prompt:
        "A portable flash unit stores 0.45 J in a capacitor when charged to 300 V. What is the capacitance?",
      choices: ["1.5 μF", "3.0 μF", "5.0 μF", "10 μF", "20 μF"],
      answer: 3,
      explanation:
        "From stored energy equal to half the capacitance times voltage squared, the capacitance is 2 × 0.45/300² F = 10 μF. Leaving out the half gives 5 μF. Dividing energy by voltage only once has units of charge.",
      check: "2*0.45/300**2*1e6",
    },
    {
      id: "est-physics-2-40",
      part: "b",
      passageId: "p2-prism",
      domain: "Waves and Optical Phenomena",
      skill: "Critical angle from observations",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "The interface is smooth and lossless. Which interval must contain the critical angle for light traveling from the block into air?",
      choices: ["20° to 31°", "31° to 35°", "35° to 40°", "45° to 55°", "40° to 45°"],
      answer: 4,
      explanation:
        "At 40° the emerging ray still makes less than 90° with the normal. By 45° transmission has ceased. Use the internal angles that bracket the change. The angles measured in air describe outgoing rays.",
      check:
        "Math.asin(Math.sin(40*Math.PI/180)/Math.sin(75*Math.PI/180))*180/Math.PI > 40 && Math.sin(45*Math.PI/180)*Math.sin(75*Math.PI/180)>Math.sin(40*Math.PI/180)",
    },
    {
      id: "est-physics-2-41",
      part: "b",
      domain: "Modern Physics",
      skill: "Matter waves",
      level: "application",
      difficulty: "medium",
      prompt:
        "An electron beam has momentum 3.3 × 10^−24 kg·m/s per electron. What de Broglie wavelength should be used to predict its diffraction? Use h = 6.6 × 10^−34 J·s.",
      choices: ["0.20 nm", "0.020 nm", "0.50 nm", "2.0 nm", "5.0 nm"],
      answer: 0,
      explanation:
        "Divide h by momentum to get 2.0 × 10^−10 m. Each nanometer is 10^−9 m, so the wavelength is 0.20 nm. Reading the coefficient as a number of nanometers shifts the decimal place.",
      check: "6.6e-34/3.3e-24*1e9",
    },
    {
      id: "est-physics-2-42",
      part: "b",
      domain: "Mechanics",
      skill: "Equilibrium with angled supports",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A sign weighing 120 N hangs at a knot. One cord runs horizontally left from the knot and another runs up to the right at 53° above horizontal. What is the tension in the horizontal cord? Use sin 53° = 0.80 and cos 53° = 0.60.",
      choices: ["72 N", "96 N", "90 N", "150 N", "160 N"],
      answer: 2,
      explanation:
        "The sloping cord’s vertical component supports 120 N, so its tension is 120/0.80 = 150 N. Its horizontal component is 150 × 0.60 = 90 N. Resolving the weight as if it were the sloping tension gives 72 or 96 N.",
      check: "120/0.8*0.6",
    },
    {
      id: "est-physics-2-43",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Electrostatic induction with grounding",
      level: "reasoning",
      difficulty: "medium",
      prompt:
        "A negatively charged rod is held near a neutral metal can on an insulating stand. The can is briefly grounded. The ground connection is removed first, then the rod is taken away without contact. What happened to the can?",
      choices: [
        "It gained electrons and ended negative.",
        "It lost protons and ended negative.",
        "It kept its electrons and ended neutral.",
        "It gained protons and ended positive.",
        "It lost electrons and ended positive.",
      ],
      answer: 4,
      explanation:
        "The rod repels mobile electrons into the ground. Disconnecting the ground traps an electron deficit. The metal’s protons stay bound, and removing the rod only redistributes the remaining charge.",
    },
    {
      id: "est-physics-2-44",
      part: "b",
      passageId: "p2-track",
      domain: "Mechanics",
      skill: "Acceleration from gate intervals",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The strip is 0.21 m long and moves lengthwise with constant acceleration. Its average speed through each gate equals its speed at the midpoint in time of that crossing. What is its acceleration to the nearest 0.1 m/s²?",
      choices: ["2.1 m/s²", "3.8 m/s²", "4.2 m/s²", "4.4 m/s²", "4.7 m/s²"],
      answer: 3,
      explanation:
        "The speeds are 0.21/0.10 = 2.1 m/s and 0.21/0.05 = 4.2 m/s at 0.25 s and 0.725 s. Divide their difference by 0.475 s to get 4.4 m/s². Using only front or only back times shifts the interval.",
      check: "(0.21/(0.75-0.7)-0.21/(0.3-0.2))/((0.7+0.75)/2-(0.2+0.3)/2)",
    },
    {
      id: "est-physics-2-45",
      part: "b",
      domain: "Mechanics",
      skill: "Hydraulic lift displacement",
      level: "application",
      difficulty: "medium",
      prompt:
        "A hydraulic platform rises 3 cm when a small piston is pushed down 24 cm. The small piston has area 15 cm². With incompressible fluid and no leaks, what is the platform piston’s area?",
      choices: ["1.875 cm²", "120 cm²", "45 cm²", "90 cm²", "360 cm²"],
      answer: 1,
      explanation:
        "The small piston displaces 15 × 24 = 360 cm³. The large piston sweeps out that volume in 3 cm, so its area is 120 cm². Reversing the distance ratio makes the shorter stroke correspond to a smaller area.",
      check: "15*24/3",
    },
    {
      id: "est-physics-2-46",
      part: "b",
      domain: "Mechanics",
      skill: "Center of mass motion",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 40 kg student stands at one end of a stationary 60 kg raft. She walks 3.0 m relative to the raft toward the other end. With negligible horizontal force from the water, how far does the student move relative to the shore?",
      choices: ["1.2 m", "2.0 m", "3.0 m", "4.2 m", "1.8 m"],
      answer: 4,
      explanation:
        "The center of mass stays fixed. If the raft retreats x meters, the student advances 3 − x meters relative to shore. Thus 40(3 − x) = 60x. The raft moves 1.2 m and the student moves 1.8 m. The 3 m is measured on the raft.",
      check: "3*60/(40+60)",
    },
    {
      id: "est-physics-2-47",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Potential of point charges",
      level: "application",
      difficulty: "medium",
      prompt:
        "A point on a workbench is 0.30 m from a +6 nC charge and 0.10 m from a −1 nC charge. With zero potential at infinity and k = 9.0 × 10^9 N·m²/C², what is the potential at that point?",
      choices: ["−90 V", "0 V", "+90 V", "+180 V", "+270 V"],
      answer: 2,
      explanation:
        "The contributions are +180 V and −90 V. Potential adds as a signed scalar, giving +90 V. Adding magnitudes gives 270 V, and keeping only the larger contribution ignores the negative charge.",
      check: "9e9*(6e-9/0.3-1e-9/0.1)",
    },
    {
      id: "est-physics-2-48",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Ray construction for a diverging lens",
      level: "application",
      difficulty: "medium",
      prompt:
        "A ray from the tip of a candle travels parallel to the principal axis toward a thin diverging lens. How should a student draw the ray immediately after it leaves the lens?",
      choices: [
        "Through the focus on the far side",
        "Parallel to the axis at the same height",
        "Toward the center of the lens",
        "Away from the axis as if from the near focus",
        "Away from the axis as if from the lens center",
      ],
      answer: 3,
      explanation:
        "Extend the outgoing ray backward through the focus on the candle’s side. A far-side crossing describes a converging lens. An undeviated central ray passes through the optical center, while this incident ray is above the axis.",
    },
    {
      id: "est-physics-2-49",
      part: "b",
      passageId: "p2-loop",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Induced emf over successive intervals",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 200-turn coil has the same flux through every turn. What is the time average of the magnitude of the induced emf over the full 6 s, including the flat portions?",
      choices: ["0.067 V", "0.333 V", "0.500 V", "0.600 V", "0.800 V"],
      answer: 1,
      explanation:
        "The flux rises by 6 mWb and falls by 4 mWb. Both changes contribute to the magnitude, giving 200 × 0.010/6 ≈ 0.333 V. Taking only the net change gives 0.067 V. The steepest segment gives the peak of 0.800 V.",
      check: "200*(6+Math.abs(2-6))*1e-3/6",
    },
    {
      id: "est-physics-2-50",
      part: "b",
      domain: "Mechanics",
      skill: "Static equilibrium on a banked curve",
      level: "application",
      difficulty: "medium",
      prompt:
        "A track curves with radius 45 m and is banked at an angle θ with tan θ = 0.50. At what speed can a vehicle follow this level circular path with no sideways friction? Use g = 10 m/s².",
      choices: ["15 m/s", "10.6 m/s", "21.2 m/s", "30 m/s", "225 m/s"],
      answer: 0,
      explanation:
        "The horizontal and vertical components of the normal force give tan θ = v²/(rg). Thus v² = 45 × 10 × 0.50 = 225 m²/s². Take the square root to get 15 m/s. Inverting the tangent gives 30 m/s.",
      check: "Math.sqrt(45*10*0.5)",
    },
    {
      id: "est-physics-2-51",
      part: "b",
      domain: "Modern Physics",
      skill: "Nuclear mass defect",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "The separate nucleons of a nucleus have a combined mass of 6.048 u. The bare nucleus has mass 6.018 u and contains six nucleons. Using 1 u equivalent to 930 MeV of energy, what is the average binding energy per nucleon?",
      choices: ["0.005 MeV", "0.030 MeV", "27.9 MeV", "4.65 MeV", "155 MeV"],
      answer: 3,
      explanation:
        "The mass defect is 0.030 u, equivalent to 27.9 MeV for the nucleus. Dividing by six gives 4.65 MeV per nucleon. The mass defect per particle still needs conversion to energy, and 930 MeV corresponds to a full atomic mass unit.",
      check: "(6.048-6.018)*930/6",
    },
    {
      id: "est-physics-2-52",
      part: "b",
      domain: "Mechanics",
      skill: "Simple harmonic motion away from equilibrium",
      level: "application",
      difficulty: "medium",
      prompt:
        "A horizontal spring oscillator has amplitude 5.0 cm and angular frequency 10 rad/s. What is its speed when it is 3.0 cm from equilibrium?",
      choices: ["0.40 m/s", "0.20 m/s", "0.30 m/s", "0.50 m/s", "0.80 m/s"],
      answer: 0,
      explanation:
        "For simple harmonic motion the speed is angular frequency times √(amplitude² − displacement²). The square root is 4 cm, giving 0.40 m/s. Multiplying by the amplitude alone gives the maximum speed, and subtracting the lengths before squaring gives 0.20 m/s.",
      check: "10*Math.sqrt(0.05**2-0.03**2)",
    },
    {
      id: "est-physics-2-53",
      part: "b",
      passageId: "p2-ice",
      domain: "Thermodynamics",
      skill: "Partial melting at equilibrium",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Use 4.2 J/(g·°C) for liquid water and 336 J/g for melting ice. Once thermal equilibrium is reached, how much solid ice remains?",
      choices: ["0 g", "30 g", "50 g", "80 g", "130 g"],
      answer: 1,
      explanation:
        "Cooling the water to 0°C releases 200 × 4.2 × 20 = 16,800 J. This melts 16,800/336 = 50 g, leaving 80 − 50 = 30 g. The melted mass and the remaining mass add to the initial 80 g.",
      check: "80-200*4.2*20/336",
    },
    {
      id: "est-physics-2-54",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Magnetic flux through a tilted surface",
      level: "application",
      difficulty: "medium",
      prompt:
        "A flat rectangular loop measures 20 cm by 10 cm. A uniform field of 0.40 T makes a 30° angle with the plane of the loop. What is the magnitude of magnetic flux through the loop?",
      choices: ["0.004 mWb", "0.80 mWb", "6.93 mWb", "8.0 mWb", "4.0 mWb"],
      answer: 4,
      explanation:
        "The area is 0.020 m². The field makes 60° with the normal, so the flux is 0.40 × 0.020 × cos 60° Wb = 4.0 mWb. Using cos 30° treats the plane as the normal. The full 8.0 mWb requires a perpendicular field.",
      check: "0.4*0.20*0.10*Math.sin(Math.PI/6)*1000",
    },
    {
      id: "est-physics-2-55",
      part: "b",
      domain: "Waves and Optical Phenomena",
      skill: "Two reflections from inclined mirrors",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "Two plane mirrors meet at an acute angle of 60°. A ray travels in a plane perpendicular to their line of intersection and reflects once from each mirror in succession. What is the smaller angle between the original and final directions of travel?",
      choices: ["30°", "60°", "120°", "150°", "180°"],
      answer: 2,
      explanation:
        "Measure headings from the first mirror. A heading θ becomes −θ on the first reflection and 2 × 60° − (−θ) on the second. The net turn is 120°. The 60° between the mirror surfaces is only half the turn.",
      check: "2*60",
    },
    {
      id: "est-physics-2-56",
      part: "b",
      domain: "Mechanics",
      skill: "Floating load capacity",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "An empty open box of mass 3.0 kg floats upright in fresh water. Its vertical sides enclose a rectangular outer base 0.50 m by 0.40 m, and the rim is 0.10 m above the bottom. What added mass brings the rim just to water level? Use water density 1,000 kg/m³.",
      choices: ["3 kg", "17 kg", "20 kg", "23 kg", "200 kg"],
      answer: 1,
      explanation:
        "At the rim the box displaces 0.50 × 0.40 × 0.10 = 0.020 m³, supporting 20 kg in total. The box itself accounts for 3 kg, leaving 17 kg for the load. Omitting the depth treats the footprint as a volume.",
      check: "1000*0.50*0.40*0.10-3",
    },
    {
      id: "est-physics-2-57",
      part: "b",
      domain: "Electrostatics, Circuits, and Magnetism",
      skill: "Resistor power limits in parallel",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A 100 Ω resistor rated at 1 W and a 25 Ω resistor rated at 4 W are connected in parallel. What is the largest total current the pair can carry without either resistor exceeding its rating?",
      choices: ["0.10 A", "0.20 A", "0.30 A", "0.40 A", "0.50 A"],
      answer: 4,
      explanation:
        "Each limit gives the same voltage, √(1 × 100) = √(4 × 25) = 10 V. Branch currents are 0.10 A and 0.40 A. Their sum is 0.50 A. Taking the larger branch alone leaves out the current through the higher resistance.",
      check: "Math.min(Math.sqrt(1*100),Math.sqrt(4*25))*(1/100+1/25)",
    },
    {
      id: "est-physics-2-58",
      part: "b",
      passageId: "p2-slope",
      domain: "Mechanics",
      skill: "Friction and applied force on a slope",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "At the middle setting a student presses the moving crate into the slope with an extra 20 N perpendicular to it. The coefficient of kinetic friction is 0.25. What additional force parallel to the slope keeps the crate moving downhill at constant speed?",
      choices: ["10 N uphill", "15 N downhill", "15 N uphill", "20 N uphill", "45 N uphill"],
      answer: 2,
      explanation:
        "The normal force becomes 40 + 20 = 60 N. Friction supplies 15 N uphill against the 30 N downhill component, leaving another 15 N uphill to supply. Ignoring the press gives 20 N uphill. Adding friction to the downhill force reverses its role.",
      check: "30-0.25*(40+20)",
    },
    {
      id: "est-physics-2-59",
      part: "b",
      domain: "Mechanics",
      skill: "Conservation of angular momentum",
      level: "application",
      difficulty: "medium",
      prompt:
        "A rotating stool and its rider have a combined moment of inertia of 4.5 kg·m² and turn at 2.0 rad/s. The rider pulls in two weights, reducing the combined moment of inertia to 3.0 kg·m². With negligible external torque, what is the new angular speed?",
      choices: ["3.0 rad/s", "1.33 rad/s", "2.0 rad/s", "2.45 rad/s", "4.5 rad/s"],
      answer: 0,
      explanation:
        "Angular momentum stays at 4.5 × 2.0 = 9 kg·m²/s. Dividing by 3.0 kg·m² gives 3.0 rad/s. Conserving rotational kinetic energy gives 2.45 rad/s and overlooks the work the rider does pulling the weights inward.",
      check: "4.5*2/3",
    },
    {
      id: "est-physics-2-60",
      part: "b",
      domain: "Mechanics",
      skill: "Time-dependent projectile interception",
      level: "reasoning",
      difficulty: "hard",
      prompt:
        "A practice ball is launched from ground level at 12 m/s horizontally and 15 m/s vertically upward. At the same instant a target 18 m ahead moves away horizontally at 3 m/s with its center 10 m above the ground. Where is the ball when it first reaches the target’s horizontal position? Use g = 10 m/s² and ignore drag.",
      choices: [
        "At the center, rising",
        "1.25 m above the center, rising",
        "1.25 m above the center, falling",
        "At the center, falling",
        "5 m below the center, falling",
      ],
      answer: 3,
      explanation:
        "The ball closes the 18 m gap at 12 − 3 = 9 m/s, taking 2 s. Its height is 15 × 2 − 5 × 2² = 10 m and its vertical velocity is 15 − 10 × 2 = −5 m/s. It reaches the center on descent. Ignoring target motion puts it at its peak too early.",
      check: "(()=>{const t=18/(12-3);return 15*t-10*t**2/2===10 && 15-10*t<0})()",
    },
  ],
};
