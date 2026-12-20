import type { ApBank, ApMcqTemplate, ApRandom } from "../ap-forms";
import type { TrackPassage } from "../track-questions";

// Original CSP practice, using College Board pseudocode (lists are indexed from 1).
const creative = "Creative Development";
const data = "Data";
const alg = "Algorithms and Programming";
const net = "Computer Systems and Networks";
const impact = "Impact of Computing";

type Row = [prompt: string, key: string, a: string, b: string, c: string, why: string];
const written: ApBank["mcq"] = [];
function add(skill: string, rows: Row[], passage?: TrackPassage) {
  for (const [prompt, key, a, b, c, explanation] of rows) {
    written.push({
      id: "csp-w-" + written.length,
      skill,
      prompt,
      choices: [key, a, b, c],
      answer: 0,
      explanation,
      ...(passage ? { passage } : {}),
    });
  }
}
function innovation(id: string, title: string, text: string, rows: Row[]) {
  add(impact, rows, {
    id: "csp-innovation-" + id,
    title,
    intro: "Computing innovation written for Preplira practice.",
    paragraphs: [text],
  });
}

innovation(
  "heat",
  "Neighbourhood heat map",
  "A city provides volunteers with sensors that transmit air temperatures and coordinates every ten minutes. A server computes a median temperature for each square kilometre and publishes colour-coded maps. The sensors also report a device ID so the system can flag repeated faulty readings. Volunteers are recruited through an online form. Local planners use the map to schedule cooling stations.",
  [
    [
      "Which use of the system is a potential unintended consequence?",
      "Inferring volunteers' routines from raw readings.",
      "Locating areas where cooling stations may be needed.",
      "Comparing median temperatures among several mapped areas.",
      "Flagging a sensor that repeatedly reports extreme values.",
      "Coordinates tied to device IDs can reveal movement patterns, whereas the other uses directly support the intended service.",
    ],
    [
      "Which change best reduces a source of bias in the published map?",
      "Recruit volunteers in underrepresented areas.",
      "Increase the number of measurements from existing volunteers only.",
      "Remove all observations from sensors with randomly assigned IDs.",
      "Publish measurements more frequently from the most active volunteers.",
      "Recruiting in sparse regions improves geographic representation; additional observations in already sampled regions do not fix coverage.",
    ],
    [
      "Which data are essential to calculate the mapped temperature values?",
      "Temperature readings and their mapped locations",
      "Device IDs and registration times",
      "Sensor models and battery levels",
      "Cooling-station schedules and device IDs",
      "The server needs the readings and spatial grouping to find each median. Device IDs help quality control but are not necessary for median calculation.",
    ],
    [
      "Which release policy best balances public analysis and volunteer privacy?",
      "Publish aggregated temperatures by adequately sampled area.",
      "Publish every observation with the original device identifier hidden but exact coordinates retained.",
      "Require a login before granting all users access to individual sensor positions.",
      "Share each sensor's complete coordinate history with an arbitrary replacement device ID.",
      "Aggregating sufficiently populated areas reduces individual tracking while allowing temperature comparisons. Exact locations can identify people even without names.",
    ],
    [
      "Which observation would most directly indicate that a sensor is unreliable?",
      "It consistently differs from nearby calibrated sensors under comparable conditions.",
      "Its region has a lower average temperature than another region with different vegetation.",
      "Its volunteer enrolled after the first version of the website launched.",
      "Its measurements arrive at a server that combines readings into medians.",
      "Comparisons with collocated calibrated sensors isolate possible measurement error; genuine differences across neighbourhoods need not indicate a faulty device.",
    ],
  ],
);
innovation(
  "access",
  "Museum route assistant",
  "A museum publishes a navigation app that uses indoor transmitters to estimate visitors' locations. Visitors can choose routes with fewer stairs or quieter display rooms. The app downloads floor plans and computes routes locally, but sends anonymous-looking event records containing time, selected accessibility preference, and transmitter sequence to the museum. Staff use the records to plan renovations. The app may fail in crowded rooms where the signals are weak.",
  [
    [
      "What feature most directly supports access to the museum?",
      "Selecting a route with fewer stairs",
      "Sending sequences of transmitters to the central database",
      "Collecting detailed timestamps for every navigation event",
      "Using event records to compare visitation on different dates",
      "Route selection addresses a visitor's physical navigation needs; collecting event records mainly supports the museum's planning.",
    ],
    [
      "Which testing strategy best reveals a limitation of the location estimate?",
      "Compare estimates with actual positions in crowded and uncrowded rooms.",
      "Compare estimated positions only in empty rooms.",
      "Compare route requests at different times of day.",
      "Check how quickly the floor-plan file downloads.",
      "Testing location estimates against known positions across conditions directly detects signal-related inaccuracies, unlike measuring unrelated files or preferences.",
    ],
    [
      "What privacy concern remains if event records contain no names?",
      "Time and movement patterns may permit reidentification.",
      "The records will automatically be encrypted using the visitor's password.",
      "The app can never determine which route has the fewest stairs.",
      "The stored records will be inaccessible to anybody including museum staff.",
      "Distinct paths and times may be linked to external observations, so anonymous-looking records do not guarantee anonymity.",
    ],
    [
      "Which change preserves basic navigation during a server outage?",
      "Cache floor plans and compute routes on the device.",
      "Move the route calculation to a separate service on the same unavailable server.",
      "Require a new account verification whenever a route is requested.",
      "Send every transmitter reading to the server before showing directions.",
      "With cached plans and local route computation, navigation can continue without contacting the server; the other designs depend on connectivity.",
    ],
    [
      "Which information should the museum avoid collecting if it only needs room-level crowd counts?",
      "A persistent visitor identifier linked to each movement.",
      "The total number of arrivals in each display room.",
      "The room designation used to group the arrival counts.",
      "The hour in which the aggregated room count was measured.",
      "Persistent identifiers enable individual tracking and are unnecessary for aggregate totals; room and time categories support the stated analysis.",
    ],
  ],
);
innovation(
  "waste",
  "Cafeteria demand forecast",
  "A cafeteria trains a model on historical meal sales, school calendar events and weather records to predict portions to prepare. Staff can adjust the recommendations before cooking. The previous menu offered few vegetarian meals. The system now recommends few vegetarian portions even on days when demand exceeds supply. The cafeteria stores aggregate daily sales rather than individual purchase histories.",
  [
    [
      "Which explanation best accounts for the persistent vegetarian underprediction?",
      "Past sales reflect prior supply constraints.",
      "Vegetarian demand is unrelated to past sales.",
      "The model ignores the school calendar.",
      "Staff overrides erase historical data.",
      "Sales can be limited by how much food was available, so they may underestimate actual demand even in an accurate record.",
    ],
    [
      "Which additional input is most likely to improve estimates of unmet demand?",
      "Requests for items that have already sold out",
      "The number of characters in each menu item's name",
      "The physical dimensions of the display showing recommendations",
      "The number of files used to store the model's program code",
      "Sold-out requests reveal demand omitted from sales totals; the other measurements provide no direct information about unsatisfied customers.",
    ],
    [
      "Why keep staff able to override the recommendation?",
      "They can respond to unforeseen changes in demand.",
      "Human decisions guarantee that all historical data are completely unbiased.",
      "Manual input prevents the computer from storing the model's predictions.",
      "Human adjustments eliminate the need to compare estimates with actual sales.",
      "Staff may know about a last-minute event absent from the input data, but overrides do not guarantee fairness or eliminate evaluation.",
    ],
    [
      "Which evaluation best assesses whether the model meets its intended purpose?",
      "Compare waste and shortages before and after deployment under similar conditions.",
      "Compare the number of model parameters in successive versions.",
      "Compare prediction times before and after deployment.",
      "Compare the sizes of the historical and current datasets.",
      "Waste and shortages directly measure purchasing and preparation outcomes. Program size and unchanging recommendations do not establish forecasting effectiveness.",
    ],
    [
      "Which practice further improves privacy while retaining the intended training data?",
      "Store only the needed daily totals and event categories.",
      "Add student account identifiers to every previously anonymous sale.",
      "Record individual payment details in a second table linked to daily totals.",
      "Retain every student's purchase sequence indefinitely without a stated purpose.",
      "Data minimization retains aggregate information useful to the model and avoids collecting individual records that are unnecessary for prediction.",
    ],
  ],
);

add(creative, [
  [
    "A developer releases a prototype to a group whose members use screen readers. Which outcome is most useful during iterative development?",
    "Feedback that reveals navigation failures",
    "A guarantee that subsequent versions cannot contain defects",
    "A complete replacement for testing the program with other users",
    "A requirement to retain all existing interface decisions indefinitely",
    "Prototype feedback exposes concrete accessibility problems to fix during later iterations; it cannot guarantee that other defects are absent.",
  ],
  [
    "A team documents a procedure's parameters and result. Which benefit follows most directly?",
    "Teammates can call it without reading its implementation.",
    "Every person using the program must know the low-level instructions for each operation.",
    "Any change to an unrelated interface automatically preserves all program behaviour.",
    "The procedure can no longer produce incorrect results for unusual inputs.",
    "A documented interface enables procedural abstraction; callers need not know the implementation, although defects and incompatible changes remain possible.",
  ],
  [
    "A game should accept scores from 0 through 100 inclusive and reject other integers. Which test set is most effective for detecting boundary errors?",
    "{−1, 0, 100, 101}",
    "{1, 2, 3, 4}",
    "{25, 50, 75, 90}",
    "{−20, −10, 110, 120}",
    "Testing at and immediately beyond both ends reveals inclusive versus exclusive comparison errors; interior or exterior tests alone may miss them.",
  ],
  [
    "Two programmers independently edit one procedure. Which action most reduces integration errors?",
    "Agree on its interface and test the combined changes.",
    "Avoid documenting assumptions until the final program is deployed.",
    "Use different definitions of each input and let users reconcile the results.",
    "Run only the original tests against separate, uncombined versions of the code.",
    "A shared interface and integration testing expose conflicting assumptions; individual testing alone may miss interactions between separately written changes.",
  ],
  [
    "A program accurately counts messages but users cannot tell how to select a date range. Which refinement best addresses this issue?",
    "Make the date controls easier to discover.",
    "Replace the correct counting loop with a longer algorithm.",
    "Increase the storage allocated to every message by the server.",
    "Discard older messages to make the database easier to process.",
    "Usability feedback concerns discoverability of the controls; changing the correct calculation or record storage would not address that issue.",
  ],
  [
    "Which example illustrates decomposition in creating a weather dashboard?",
    "Dividing the work into retrieval, conversion, and display procedures.",
    "Using a common encoding for weather observations.",
    "Changing the order of observations before display.",
    "Testing a single representative weather observation.",
    "Decomposition divides a large problem into manageable tasks; combining all operations in one block makes those tasks harder to isolate.",
  ],
]);
add(data, [
  [
    "A recording is compressed using a lossy technique. Which statement is true?",
    "The original sample values may be unrecoverable.",
    "The compressed file must always be larger than the original recording.",
    "Changing the playback application restores discarded sample information exactly.",
    "The technique can reduce file size only by assigning longer encodings to common values.",
    "Lossy compression discards some information to reduce size; decoding cannot in general reconstruct the discarded values exactly.",
  ],
  [
    "A table lists reported bus delays but omits trips that were cancelled. Which conclusion is least supported?",
    "Most scheduled trips arrived within five minutes.",
    "Some of the reported trips arrived later than other reported trips.",
    "The recorded delays can be ordered from smallest to largest.",
    "The median delay of the trips in the table can be calculated.",
    "Cancelled trips are absent, so recorded delays do not establish punctuality of all scheduled services; recorded-trip statistics remain calculable.",
  ],
  [
    "A photographer replaces an image with a version having half the width and half the height. Holding bits per pixel fixed and ignoring metadata, what happens to storage size?",
    "It becomes one quarter as large.",
    "It becomes one half as large.",
    "It becomes twice as large.",
    "It becomes four times as large.",
    "The number of pixels is width times height; halving both dimensions quarters their product, unlike halving only one dimension.",
  ],
  [
    "An archive stores repeated symbols as a count and the symbol. Which property makes reconstruction possible?",
    "Every original run can be reconstructed from its count and symbol.",
    "It rounds large counts to the nearest multiple of eight.",
    "It retains only the most frequent symbol in each sequence.",
    "It deletes all runs shorter than the typical run length.",
    "A run length and symbol preserve all information about that run, whereas rounding or dropping runs loses information.",
  ],
  [
    "Which abstraction allows a text file to represent letters using binary digits?",
    "A shared mapping from character symbols to bit patterns",
    "A table recording frequencies of letters in each file",
    "A method for omitting infrequent character symbols",
    "A protocol for choosing routes between devices",
    "Character encoding establishes a correspondence between symbols and bit patterns. Transmission and compression do not define that correspondence.",
  ],
  [
    "A study finds that participants who use a study app more frequently earn higher grades. Which conclusion is justified?",
    "Usage and grades are associated in these observations.",
    "The app caused the higher grades in every participant who used it.",
    "Every student using the app will outperform every student who avoids it.",
    "The data rule out prior academic achievement as an explanation for the relationship.",
    "The association could stem from confounding factors such as prior achievement; observational data alone cannot establish a causal effect.",
  ],
  [
    "A system stores dates as text in several different formats. Which task becomes harder without preprocessing?",
    "Sorting the dates chronologically.",
    "Counting the total number of rows stored in the table.",
    "Finding the number of columns present in the table design.",
    "Determining whether a record contains any nonempty field at all.",
    "Lexicographic sorting of inconsistent text formats can differ from chronological order; standardized dates make the comparison meaningful.",
  ],
  [
    "Which information helps a researcher assess whether a collection of water-quality observations is representative?",
    "How sites and sampling times were selected",
    "The font used to display measurements in the final report",
    "The name of the variable holding each measurement in memory",
    "The number of digits in the internal identifier of every file",
    "Sampling methods determine which conditions are represented, whereas presentation details and arbitrary identifiers say little about coverage.",
  ],
]);
add(alg, [
  [
    "A program must repeatedly find a name in a sorted list. Which change permits binary search without changing the required result?",
    "Keep the list sorted after each insertion.",
    "Shuffle all entries every time a name is inserted.",
    "Remove the middle entry before each search begins.",
    "Retain only the names found during the previous search.",
    "Binary search discards half the remaining range using sorted order; shuffling or deleting entries invalidates that reasoning or changes results.",
  ],
  [
    "A procedure called twice with the same input draws a random integer each time. Which statement is accurate?",
    "Its two results may differ.",
    "It must return the exact same result for both calls.",
    "Its return values cannot ever belong to the same range.",
    "It must always produce a larger result on its second call.",
    "The random draw introduces variability even for identical arguments; procedures are not universally deterministic or required to produce increasing values.",
  ],
  [
    "A list stores the prices of all items in a cart. Which operation allows the program to adapt to a varying number of items?",
    "Traverse the list with FOR EACH.",
    "Calculate a total using only the first three fixed positions.",
    "Copy the first price into a variable representing every item.",
    "Set the list length to a constant before entering the total routine.",
    "Traversing all list elements handles changes in length; fixed positions may omit items or reference positions that do not exist.",
  ],
  [
    "A scheduling problem has many constraints. Exhaustively checking possible schedules would take years. What is a plausible approach?",
    "Use a heuristic to obtain a satisfactory schedule quickly.",
    "Assume all schedules have the same quality.",
    "Test one schedule to guarantee a global optimum.",
    "Represent schedules as strings before exhaustive search.",
    "A heuristic can trade guaranteed optimality for feasible running time; merely re-encoding or checking one arbitrary solution offers no such guarantee.",
  ],
  [
    "Which statement about undecidable problems is correct?",
    "No algorithm can solve every instance correctly.",
    "An algorithm becomes correct for all instances whenever its running time is improved.",
    "Every individual instance requires the same number of operations to solve.",
    "They are simply problems that require more storage than currently available.",
    "Undecidability is a limitation on general algorithms, independent of available hardware or the running time of a particular solution.",
  ],
  [
    "A simulation estimates damage from storms by generating random storm paths. Which modification should make the estimate less sensitive to random variation?",
    "Run many independent trials and average the outcomes.",
    "Repeat one identical storm path and count it as many independent trials.",
    "Discard all trials yielding higher damage than the previous trial.",
    "Replace every random path with the one yielding the least simulated damage.",
    "Independent trials reduce sampling variability; repeatedly using one path or selectively discarding outcomes biases or weakens the estimate.",
  ],
  [
    "A program uses a procedure to compute fees for different membership types. Which design best reduces duplicated code?",
    "Pass the fee rate as a parameter.",
    "Create a full copy of the calculation for every possible individual member.",
    "Store all intermediate calculations in a different unrelated application.",
    "Replace procedure calls with identical copies of the complete calculation.",
    "Parameterization lets a single procedure calculate fees at different rates; duplicating its body increases the maintenance burden.",
  ],
  [
    "A loop scans a list of sensor readings and stops when it finds a value above 60. Which task cannot generally be performed by this loop alone?",
    "Counting every reading above 60.",
    "Determining whether at least one reading exceeds the threshold.",
    "Identifying the earliest position whose reading exceeds the threshold.",
    "Detecting that the list contains no readings greater than the threshold.",
    "Stopping at the initial matching element determines existence and position but may skip later matches needed for a complete count.",
  ],
]);
add(net, [
  [
    "A packet's intended route becomes unavailable while it is travelling. Which feature can allow delivery to continue?",
    "Routing through alternate interconnected paths",
    "Requiring all packets in a message to travel through one predetermined physical cable",
    "Assigning the destination a new local name whenever a link becomes unavailable",
    "Storing every website on the router receiving each packet",
    "Internet routing can select alternate paths when links fail; a fixed exclusive route would undermine this fault-tolerant property.",
  ],
  [
    "Which statement best describes the relationship between the Internet and the World Wide Web?",
    "The Web is a service using the Internet.",
    "The Internet consists solely of files retrieved through web browsers.",
    "The Web is the physical network of all routers and transmission cables.",
    "Using the Internet always requires requesting a page through a browser.",
    "Web resources are accessed using Internet infrastructure, which also supports other services such as messaging and file transfer.",
  ],
  [
    "Why might two packets sent from one source to one destination arrive out of order?",
    "They can travel along paths with different delays.",
    "The sender must wait for both packets to arrive before it transmits them.",
    "A destination address encodes the entire chronological order of the original message.",
    "The Internet requires the largest packet to be delivered before all smaller packets.",
    "Packet switching allows different routes and delays, so sequence information may be needed to reconstruct the original order.",
  ],
  [
    "Which device most directly forwards packets between distinct networks?",
    "A router",
    "An image scanner",
    "A document printer",
    "An optical character reader",
    "Routers forward packets based on network addressing information; the other devices primarily capture or output information rather than route traffic.",
  ],
  [
    "Which advantage does a common communication protocol provide?",
    "Devices with different implementations can exchange messages.",
    "Computers must share the same operating system.",
    "All transmitted messages are automatically encrypted.",
    "All networks deliver packets at the same rate.",
    "Protocols specify agreed communication rules enabling interoperability, without requiring identical hardware or ensuring universal privacy and speed.",
  ],
  [
    "A computation has a portion that cannot be divided into independent tasks. What limits the benefits of adding processors?",
    "The time needed for the serial portion",
    "The number of characters in the procedure's name",
    "The total count of comments in the program's source file",
    "The maximum number of independent tasks already completed in the parallel portion",
    "Serial work must still execute in sequence, setting a lower bound on completion time even with additional processors.",
  ],
]);
add(impact, [
  [
    "A public library offers free wireless Internet but requires patrons to use their own device. Which barrier may remain?",
    "Some patrons cannot afford compatible devices.",
    "The free network guarantees every patron identical access to computing resources.",
    "Any patron who owns a device will automatically know how to evaluate online information.",
    "The service necessarily makes every online resource available without geographic restrictions.",
    "Connectivity alone does not eliminate hardware affordability or digital literacy barriers, so disparities in effective access may remain.",
  ],
  [
    "A user downloads a photo with a license requiring attribution for redistribution. Which action follows the license?",
    "Redistribute it while crediting its creator as required.",
    "Remove its creator's information because it can be viewed for free.",
    "Claim authorship after changing the file format without altering the image.",
    "Replace the license with an unrestricted one without permission from its creator.",
    "Attribution licenses permit specified reuse with credit; public visibility and format changes do not eliminate the license conditions.",
  ],
  [
    "An emailed message asks a worker to enter their password on a page resembling the company's login screen. What risk does this present?",
    "Phishing for login credentials",
    "Lossless compression of confidential information",
    "Load balancing through multiple redundant servers",
    "Automatic verification of the organization's authentic domain",
    "The deceptive message and imitation login attempt to obtain credentials; a familiar-looking page is not proof of authenticity.",
  ],
  [
    "Which action most directly reduces the effect of a leaked password on an online account?",
    "Require an independent second authentication factor.",
    "Use that same password for every other account belonging to the user.",
    "Display the password in clear text whenever the login form is opened.",
    "Disable the account's notification system for new sign-in attempts.",
    "A second independent factor can block access using the password alone, whereas reusing passwords or exposing them increases risk.",
  ],
  [
    "Which situation is an example of crowdsourcing?",
    "Volunteers classify photos of wildlife for a research project.",
    "One researcher stores every photograph in a private directory.",
    "An automatic camera changes its exposure based on local light intensity.",
    "A server copies identical image files onto an external backup drive.",
    "Crowdsourcing distributes contributions among many participants. Automatic processing and ordinary storage do not rely on collective human input.",
  ],
  [
    "A recommendation system raises the visibility of content similar to what a person previously selected. Which consequence may result?",
    "Reduced exposure to different perspectives.",
    "Guaranteed exposure to a representative sample of all possible viewpoints.",
    "Elimination of every error in historical records of user selections.",
    "Prevention of all collection of information about the person's interests.",
    "Personalized filtering can reinforce existing interests and viewpoints; it does not ensure broad exposure or eliminate data collection.",
  ],
  [
    "A wearable transmits health information to a clinic over an encrypted connection. What does encryption in transit protect?",
    "Confidentiality against someone intercepting the transmission.",
    "Accuracy of every measurement captured by a faulty sensor.",
    "Availability of records when the clinic loses all backups.",
    "Fairness of every clinical decision made from the received information.",
    "Encryption protects readable contents from unauthorized interceptors; it does not validate sensors, maintain backups, or ensure equitable decisions.",
  ],
  [
    "A video platform's automated captions perform less accurately for certain accents. Which response addresses the disparity most directly?",
    "Evaluate and improve recognition using diverse speech samples.",
    "Reevaluate only the recordings with accurate captions.",
    "Train using recordings of the most common accents.",
    "Add more caption examples from the best-performing group.",
    "Diverse representative training and evaluation help identify and reduce recognition disparities, unlike suppressing failures or restricting speakers.",
  ],
]);

add(creative, [
  [
    "An app lets visitors reserve a study room. Which TWO activities are most useful in evaluating its usability?\nI. Observe first-time users completing a reservation.\nII. Test the reservation interface with keyboard-only navigation.\nIII. Count the source files without examining user behaviour.\nIV. Check whether the server disk is full.",
    "I and II",
    "I and III",
    "II and IV",
    "III and IV",
    "Observing actual workflows and testing keyboard accessibility reveal usability barriers; file counts and remaining disk space primarily concern implementation or infrastructure.",
  ],
  [
    "A program accepts temperatures between 5 and 40, inclusive, but uses (t ≥ 5) OR (t ≤ 40). Which TWO values expose an error?\nI. 4\nII. 5\nIII. 40\nIV. 41",
    "I and IV",
    "I and II",
    "II and III",
    "III and IV",
    "The OR accepts every number because at least one comparison holds. Both 4 and 41 should be rejected, but the endpoints should be accepted.",
  ],
]);
add(data, [
  [
    "A campus releases a dataset of commuting distances based on a voluntary online survey. Which TWO actions would improve the ability to assess the results?\nI. Describe how respondents were recruited.\nII. Report the fraction of enrolled students who responded.\nIII. Delete all responses that differ from the median.\nIV. Assume the responses represent every student.",
    "I and II",
    "I and III",
    "II and IV",
    "III and IV",
    "Recruitment details and response rates help evaluate potential selection and nonresponse bias. Removing unusual values or assuming representativeness can distort interpretation.",
  ],
  [
    "A system transmits an image after reducing the number of distinct colours. Which TWO statements may be true?\nI. Some original pixel values cannot be recovered exactly.\nII. Fewer bits may be required per pixel.\nIII. Every image must be reconstructed with all original pixel values.\nIV. The image must gain additional pixels.",
    "I and II",
    "I and IV",
    "II and III",
    "III and IV",
    "Merging colour values can lose original colour distinctions and enable shorter encodings; changing colour depth does not require increasing pixel count.",
  ],
]);
add(alg, [
  [
    "Consider the following code.\nitems ← [3, 8, 2, 9, 6]\nresult ← []\nFOR EACH x IN items {\n IF (x MOD 2 = 0) { INSERT(result, 1, x) }\n}\nWhich TWO statements are true at the end?\nI. LENGTH(result) = 3\nII. result[1] = 8\nIII. result[2] = 2\nIV. result[3] = 6",
    "I and III",
    "I and II",
    "II and IV",
    "III and IV",
    "Each even number is inserted at the start, yielding [6, 2, 8]. The odd numbers are skipped and the original even order is reversed.",
  ],
  [
    "A procedure returns as soon as a list element matches a target. Which TWO changes can cause it to inspect more elements for an existing target?\nI. Move the first matching value to a later position, placing nonmatches before it.\nII. Append extra nonmatching elements after the first match.\nIII. Change it to count all matching values in the entire list.\nIV. Replace the target with the first value in the list.",
    "I and III",
    "I and IV",
    "II and III",
    "II and IV",
    "Delaying the first match or requiring a full traversal can increase comparisons; adding entries beyond an early return or matching immediately cannot.",
  ],
  [
    "What does the following program display?\nPROCEDURE update(nums, n) {\n APPEND(nums, n)\n RETURN(LENGTH(nums))\n}\nvalues ← [7, 4]\nsize ← update(values, 3)\nDISPLAY(size)",
    "3",
    "2",
    "4",
    "7",
    "The procedure appends one element before returning the length, so the two-element input list becomes a three-element list.",
  ],
  [
    "Which statement describes why the following loop may fail to terminate?\nx ← 12\nREPEAT UNTIL (x = 0) {\n x ← x - 5\n}",
    "The updates skip zero and continue decreasing x.",
    "The loop stops immediately because the initial value is positive.",
    "The condition becomes true when x is negative.",
    "Each update increases the distance to zero before crossing it.",
    "The sequence 12, 7, 2, −3 never equals zero and continues decreasing. A condition of x ≤ 0 would eventually become true.",
  ],
]);
add(net, [
  [
    "A network connects A–B, B–C, C–A, C–D and D–E. Which TWO existing links, if individually removed, leave A unable to reach E?\nI. A–B\nII. B–C\nIII. C–D\nIV. D–E",
    "III and IV",
    "I and II",
    "I and III",
    "II and IV",
    "The links to D and then E are the only way between those routers; the triangle among A, B, and C provides alternative paths.",
  ],
  [
    "A distributed computation sends independent jobs to several computers and sends completed results back to a coordinator. Which TWO events could prevent the expected speedup?\nI. Large delays transferring job data\nII. Some jobs finish much later than others\nIII. Independent jobs execute simultaneously\nIV. Data needed by each job is already local",
    "I and II",
    "I and IV",
    "II and III",
    "III and IV",
    "Communication overhead and uneven completion times can limit speedup. Concurrent independent jobs and local data are factors that can improve it.",
  ],
]);
add(impact, [
  [
    "A volunteer platform publishes a dataset under a license permitting reuse with attribution. Which TWO actions follow the license?\nI. Share the dataset with the required attribution.\nII. Use the dataset in an analysis with the required attribution.\nIII. Relabel another author's dataset as entirely one's own.\nIV. Remove all required credits when sharing it.",
    "I and II",
    "I and III",
    "II and IV",
    "III and IV",
    "Sharing and analysis with required credit are consistent with the stated license; removing credits or claiming sole authorship violates attribution.",
  ],
  [
    "A school is comparing two online tutoring systems. Which TWO findings would justify closer investigation of fairness?\nI. One system has much higher error rates on responses from one language group.\nII. Training examples came almost entirely from one type of school.\nIII. The system can provide practice at any hour.\nIV. The system uses a procedure to calculate response time.",
    "I and II",
    "I and III",
    "II and IV",
    "III and IV",
    "Unequal errors and narrowly sourced training data suggest possible disparities; around-the-clock availability and use of a timing procedure alone do not.",
  ],
]);
type Made = ReturnType<ApMcqTemplate["make"]>;
const templates: ApMcqTemplate[] = [];
function tpl(id: string, skill: string, make: (r: ApRandom) => Made) {
  templates.push({ id: "csp-t-" + id, skill, make });
}
function item(
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
): Made {
  if (new Set([answer, ...wrong]).size !== 4) throw new Error("Duplicate answer");
  return { prompt, answer, wrong, explanation };
}
function num(
  prompt: string,
  answer: number,
  wrong: [number, number, number],
  explanation: string,
  verified: number,
): Made {
  if (answer !== verified) throw new Error("Independent check failed");
  return item(prompt, String(answer), wrong.map(String) as [string, string, string], explanation);
}
const binary = (n: number, bits = 8) => n.toString(2).padStart(bits, "0");
const list = (a: number[]) => "[" + a.join(", ") + "]";
const values = (r: ApRandom, n: number, min = 1, max = 30) =>
  Array.from({ length: n }, () => r.int(min, max));

tpl("boundary", creative, (r) => {
  const lo = r.int(5, 35),
    hi = lo + r.int(5, 30);
  return item(
    `A program accepts integer readings from ${lo} through ${hi}, inclusive. Its current condition is (reading > ${lo}) AND (reading ≤ ${hi}). Which test reveals a defect?`,
    String(lo),
    [String(lo - 1), String(hi), String(hi + 1)],
    "The lower endpoint should be accepted but fails the strict greater-than comparison. The other tests produce the intended results.",
  );
});
tpl("test-suite", creative, (r) => {
  const fee = r.int(2, 12),
    cut = r.int(10, 60);
  return item(
    `A ticket program charges $${fee} per ticket if fewer than ${cut} tickets are purchased, and $${fee - 1} per ticket otherwise. Which pair of expected totals tests both sides of the transition?`,
    `${cut - 1} tickets: $${(cut - 1) * fee}; ${cut} tickets: $${cut * (fee - 1)}`,
    [
      `${cut - 1} tickets: $${(cut - 1) * (fee - 1)}; ${cut} tickets: $${cut * fee}`,
      `${cut - 2} tickets: $${(cut - 2) * fee}; ${cut - 1} tickets: $${(cut - 1) * fee}`,
      `${cut} tickets: $${cut * (fee - 1)}; ${cut + 1} tickets: $${(cut + 1) * (fee - 1)}`,
    ],
    "The cases immediately below and at the threshold exercise both branches with the specified rates; testing only within one branch cannot verify the transition.",
  );
});
tpl("test-oracle", creative, (r) => {
  const a = r.int(2, 9),
    b = r.int(2, 9),
    c = r.int(10, 30);
  return num(
    `A procedure is specified to return the average of the largest two entries in a nonempty list of at least two numbers. A tester supplies ${list([a, b, c, c + 2])}. What should the expected result be?`,
    c + 1,
    [c, c + 2, c - 1],
    "The two largest entries are the consecutive even-distance pair at the end; averaging them gives their midpoint, rather than either endpoint.",
    (c + c + 2) / 2,
  );
});
tpl("specification", creative, (r) => {
  const minimum = r.int(3, 15),
    max = minimum + r.int(4, 20);
  return item(
    `A sign-up program is intended to accept groups of ${minimum} to ${max} members, inclusive, only if they have a reservation. Which condition implements that requirement?`,
    `(members ≥ ${minimum}) AND (members ≤ ${max}) AND reserved`,
    [
      `(members > ${minimum}) AND (members < ${max}) AND reserved`,
      `(members ≥ ${minimum}) OR (members ≤ ${max}) OR reserved`,
      `(members ≥ ${minimum}) AND ((members ≤ ${max}) OR reserved)`,
    ],
    "All three requirements must hold together, including both endpoints; the alternatives either reject valid boundary cases or admit unreserved or oversized groups.",
  );
});
tpl("binary-value", data, (r) => {
  const n = r.int(34, 210);
  return num(
    `A register represents an unsigned integer using the bit sequence ${binary(n)}. What decimal value is represented?`,
    n,
    [n + 1, n - 1, n + 2],
    "Add the powers of two at positions containing a one, with the rightmost bit worth one; adjacent decimal values require different patterns.",
    [...binary(n)].reduce((s, b) => 2 * s + Number(b), 0),
  );
});
tpl("bit-capacity", data, (r) => {
  const bits = r.int(5, 14),
    used = r.int(3, 30);
  const cap = 2 ** bits;
  return num(
    `A catalog uses distinct ${bits}-bit patterns as identifiers. Exactly ${used} patterns are reserved for system use. How many different products can receive identifiers?`,
    cap - used,
    [cap, cap - 1, cap - used - 1],
    "There are two possibilities for each bit, including all zeros; subtract the reserved patterns, without subtracting another pattern for zero.",
    Array<number>(bits)
      .fill(2)
      .reduce((s, x) => s * x, 1) - used,
  );
});
tpl("overflow", data, (r) => {
  const bits = r.int(4, 12),
    k = r.int(1, 9),
    start = 2 ** bits - k;
  return item(
    `A device stores unsigned counts using exactly ${bits} bits. Its count is ${start}. What is the smallest nonnegative integer that can be added to produce a value that cannot be represented?`,
    String(k),
    [String(k - 1), String(k + 1), String(k + 2)],
    "The maximum representable count is one less than two to the bit width. Adding the stated amount reaches the first unrepresentable integer.",
  );
});
tpl("pixel", data, (r) => {
  const w = r.int(12, 45),
    h = r.int(16, 40),
    b = r.pick([4, 8, 16, 24]);
  return num(
    `A ${w} by ${h} image stores each pixel using ${b} bits. Ignoring metadata, how many bits are required for the image?`,
    w * h * b,
    [w * h, w * h * b - b, w * h * b * 2],
    "The pixel count is the product of width and height, and each pixel needs the stated bits; length alone omits the pixel depth.",
    Array(h)
      .fill(w * b)
      .reduce((s, x) => s + x, 0),
  );
});
tpl("sample-rate", data, (r) => {
  const rate = r.int(12, 40) * 1000,
    secs = r.int(5, 90),
    depth = r.pick([8, 16, 24]);
  return num(
    `A single-channel audio recording lasts ${secs} seconds, samples ${rate} times per second, and encodes each sample using ${depth} bits. How many bits are needed before compression, excluding headers?`,
    rate * secs * depth,
    [rate * secs, rate * secs * depth - rate * depth, rate * secs * depth * 2],
    "Multiply the samples per second by duration and bits per sample; using only two quantities omits one required factor.",
    secs * (depth * rate),
  );
});
tpl("run-length", data, (r) => {
  const counts = values(r, 4, 5, 20);
  const original = counts.reduce((s, x) => s + x, 0);
  return num(
    `A string has these consecutive runs of characters: ${counts[0]} G, ${counts[1]} T, ${counts[2]} C, ${counts[3]} G. An encoding uses 8 bits per run (a count and a character), while the original uses 4 bits per character. How many bits are saved?`,
    4 * original - 32,
    [4 * original, 32, 8 * original - 32],
    "Subtract the four eight-bit run encodings from four times the original character count; the compressed size alone is not the saving.",
    counts.reduce((s, x) => s + 4 * x - 8, 0),
  );
});
tpl("metadata", data, (r) => {
  const day = r.int(1, 28),
    hour = r.int(8, 18),
    loc = r.int(10, 80);
  return item(
    `A camera stores a photograph along with capture date April ${day}, hour ${hour}, location code ${loc}, and the file's pixel values. Which information should an app use to retrieve all images taken at that location during hour ${hour}?`,
    "Location and time metadata",
    ["The pixel values alone", "Only the file's byte count", "The compression ratio of each image"],
    "Time and location metadata directly express the retrieval criteria; pixel values and file sizes cannot reliably establish where and when photographs were taken.",
  );
});
tpl("table-filter", data, (r) => {
  const a = r.int(20, 50),
    b = r.int(10, 19),
    c = r.int(51, 80),
    d = r.int(81, 100),
    t = r.int(51, 80);
  const rows = [
    ["A", a, "open"],
    ["B", b, "closed"],
    ["C", c, "open"],
    ["D", d, "closed"],
  ] as const;
  const key =
    rows
      .filter((x) => x[1] >= t && x[2] === "open")
      .map((x) => x[0])
      .join(", ") || "None";
  return item(
    `A dataset records wait time and status: A (${a}, open), B (${b}, closed), C (${c}, open), D (${d}, closed). Which records satisfy wait ≥ ${t} AND status = open?`,
    key,
    key === "None" ? ["C", "D", "A, C"] : ["None", "C, D", "A, C"],
    "Both conditions must be true for a record to qualify. Closed records fail regardless of wait time, while short waits fail the numeric condition.",
  );
});
tpl("relative-compression", data, (r) => {
  const old = r.int(8, 40) * 10,
    p = r.pick([2, 3, 4, 5, 6, 7]);
  return num(
    `A ${old} MB file is compressed to ${(p * old) / 10} MB. By what percentage has its size decreased?`,
    100 - p * 10,
    [p * 10 === 50 ? 10 : p * 10, 100, 10 - p],
    "Percentage decrease compares the space saved with the original size, not the compressed size expressed as a percentage of the original.",
    ((old - (p * old) / 10) * 100) / old,
  );
});
tpl("data-join", data, (r) => {
  const x = r.int(100, 300),
    y = x + r.int(1, 30),
    z = y + r.int(1, 30),
    code = r.int(4, 20);
  return item(
    `Table 1 contains permit IDs and zone codes: (${x}, ${code}), (${y}, ${code + 1}), (${z}, ${code}). Table 2 contains zone codes and fees: (${code}, $15), (${code + 1}, $24). Which permit IDs have a $15 fee?`,
    `${x} and ${z}`,
    [`${x} and ${y}`, `${y} and ${z}`, String(code)],
    "Matching zone codes across tables identifies both permits associated with the lower fee; the zone code itself is not a permit identifier.",
  );
});
tpl("sampling", data, (r) => {
  const a = r.int(5, 45),
    b = r.int(60, 90),
    hours = r.int(2, 12);
  return item(
    `A researcher measures traffic for ${hours} hours after midnight and finds ${a} to ${b} vehicles per hour. Which change most improves an estimate of typical daily traffic?`,
    "Sample across different hours and days.",
    [
      "Collect twice as many measurements only during the same overnight period.",
      "Remove the highest overnight observations before estimating the daily rate.",
      "Convert the overnight counts into binary before calculating their average.",
    ],
    "Sampling periods throughout the day and week improves coverage of traffic patterns. More overnight data or changed encodings cannot fix the time-of-day bias.",
  );
});

tpl("assignment", alg, (r) => {
  const a = r.int(2, 20),
    b = a + r.int(2, 15),
    c = r.int(2, 8);
  return num(
    `What is displayed?\na ← ${a}\nb ← ${b}\na ← b\nb ← a + ${c}\nDISPLAY(a + b)`,
    2 * b + c,
    [a + b + c, 2 * b + 2 * c, 2 * b + c + 1],
    "The assignment to a overwrites its old value with b; the next line increases b using that new value.",
    b + (b + c),
  );
});
tpl("mod", alg, (r) => {
  const d = r.int(4, 12),
    q = r.int(3, 15),
    m = r.int(1, d - 1),
    n = d * q + m;
  return item(
    `A device stores ${n} samples in groups of ${d}. A program displays n MOD ${d}, where n is the number of samples. What does the result represent?`,
    `${m} samples outside the complete groups`,
    [
      `${q} complete groups`,
      `${d - m} samples already in the final complete group`,
      `${n} samples stored in complete groups`,
    ],
    "MOD returns the remainder after integer division, which counts the leftover samples; the quotient counts the complete groups instead.",
  );
});
tpl("repeat", alg, (r) => {
  const s = r.int(2, 20),
    d = r.int(2, 8),
    n = r.int(4, 12);
  return num(
    `What is displayed?\nx ← ${s}\nREPEAT ${n} TIMES {\n  x ← x + ${d}\n}\nDISPLAY(x)`,
    s + d * n,
    [s + d * (n - 1), s + d * (n + 1), s === d ? d * (n - 1) : d * n],
    "The initial value is retained and increased once per iteration. Counting one too few or too many updates changes the result.",
    Array(n)
      .fill(d)
      .reduce((a, b) => a + b, s),
  );
});
tpl("until", alg, (r) => {
  const s = r.int(1, 10),
    d = r.int(2, 9),
    n = r.int(3, 12),
    t = s + d * n - 1;
  return num(
    `How many times is the body executed?\nx ← ${s}\nREPEAT UNTIL (x ≥ ${t}) {\n  x ← x + ${d}\n}`,
    n,
    [n - 1, n + 1, t - s],
    "The loop stops after enough increments to reach or exceed the threshold; the distance itself is not the number of increments.",
    Math.ceil((t - s) / d),
  );
});
tpl("nested", alg, (r) => {
  const a = r.int(3, 10),
    b = r.int(3, 10),
    d = r.int(2, 5);
  return num(
    `What value is displayed?\ntotal ← 0\nREPEAT ${a} TIMES {\n  REPEAT ${b} TIMES {\n    total ← total + ${d}\n  }\n}\nDISPLAY(total)`,
    a * b * d,
    [a * b * d - d, a * b * d + a * d, a * b * d + d],
    "The inner body executes the product of both repetition counts, each time adding the increment; adding the repetition counts misrepresents nesting.",
    Array(a)
      .fill(b * d)
      .reduce((s, x) => s + x, 0),
  );
});
tpl("selection", alg, (r) => {
  const t = r.int(10, 50),
    x = t + r.int(1, 9),
    y = r.int(1, 7),
    z = y + r.int(1, 5);
  return num(
    `What does the following code display?\nx ← ${x}\nIF (x > ${t}) { x ← x - ${y} }\nIF (x > 0) { x ← x + ${z} }\nDISPLAY(x)`,
    x - y + z,
    [x - y, x + z, x],
    "Both conditions are true in sequence; the second statement is an independent IF, rather than the ELSE branch of the first.",
    (x > t ? x - y : x) + z,
  );
});
tpl("boolean", alg, (r) => {
  const lo = r.int(5, 40),
    hi = lo + r.int(4, 20);
  return item(
    `Which expression is equivalent to NOT ((x < ${lo}) OR (x > ${hi}))?`,
    `(x ≥ ${lo}) AND (x ≤ ${hi})`,
    [`(x ≥ ${lo}) OR (x ≤ ${hi})`, `(x > ${lo}) AND (x < ${hi})`, `(x ≤ ${lo}) AND (x ≥ ${hi})`],
    "Negating an OR requires both negated comparisons to hold. Strict inequalities incorrectly exclude the endpoints.",
  );
});
tpl("list-iteration", alg, (r) => {
  const t = r.int(9, 22),
    c = r.int(2, 4);
  const a = r.shuffle([
    t,
    ...values(r, c - 1, 1, 8).map((x) => t + x),
    ...values(r, 6 - c, 1, 8).map((x) => t - x),
  ]);
  return num(
    `What is displayed?\nreadings ← ${list(a)}\ncount ← 0\nFOR EACH n IN readings {\n IF (n ≥ ${t}) { count ← count + 1 }\n}\nDISPLAY(count)`,
    c,
    [c - 1, c + 1, 6],
    "Count each element meeting or exceeding the threshold exactly once; the program does not accumulate sample values or count nonqualifying entries.",
    a.reduce((s, x) => s + Number(x >= t), 0),
  );
});
tpl("list-remove", alg, (r) => {
  const a = r.shuffle([11, 22, 33, 44, 55, 66]).map((x) => x + r.int(0, 5)),
    i = r.int(2, 4);
  const copy = [...a];
  copy.splice(i - 1, 1);
  return num(
    `What value is displayed?\nitems ← ${list(a)}\nREMOVE(items, ${i})\nDISPLAY(items[${i}])`,
    copy[i - 1]!,
    [a[i - 1]!, a[i + 1]!, a[i - 2]!],
    "Removing an element shifts the later elements left. With one-based indexing, the next original element now occupies the deleted position.",
    a[i]!,
  );
});
tpl("list-insert", alg, (r) => {
  const a = r.shuffle([2, 4, 6, 8, 10, 12]),
    i = r.int(2, 5),
    v = r.int(21, 99);
  const copy = [...a];
  copy.splice(i - 1, 0, v);
  return num(
    `What is displayed?\nitems ← ${list(a)}\nINSERT(items, ${i}, ${v})\nDISPLAY(items[${i + 1}])`,
    copy[i]!,
    [v, a[i]!, a[i - 2]!],
    "Insertion shifts the old element at the insertion position one place right; it does not overwrite or remove that element.",
    a[i - 1]!,
  );
});
tpl("list-reverse", alg, (r) => {
  const a = r.shuffle([3, 7, 11, 15, 19, 23]).map((x) => x + r.int(0, 2)),
    i = r.int(1, 6);
  return num(
    `A procedure creates a new list by traversing ${list(a)} from its last position to its first, appending each value to the new list. What is the value at position ${i} in the new list?`,
    [...a].reverse()[i - 1]!,
    [a[(6 - i + 1) % 6]!, a[(6 - i + 2) % 6]!, a[(6 - i + 3) % 6]!],
    "Reversing the list maps position i to original position length minus i plus one; adjacent original positions are shifted incorrectly.",
    a[6 - i]!,
  );
});
tpl("procedure", alg, (r) => {
  const a = r.int(2, 8),
    b = r.int(9, 20),
    c = r.int(2, 5);
  return num(
    `What is displayed?\nPROCEDURE f(p, q) {\n RETURN(p + ${c} * q)\n}\nDISPLAY(f(${a}, ${b}) - f(${b}, ${a}))`,
    a + c * b - (b + c * a),
    [0, (a - b) * c, (a - b) * (c - 1)],
    "The arguments switch parameter positions between the two calls. Subtract the two return values, which generally differ because the procedure weights q more heavily.",
    (c - 1) * (b - a),
  );
});
tpl("random", alg, (r) => {
  const n = r.int(12, 30),
    k = r.int(2, n - 2);
  return item(
    `RANDOM(1, ${n}) returns each integer in the inclusive range with equal probability. What is the probability that RANDOM(1, ${n}) ≤ ${k}?`,
    `${k}/${n}`,
    [`${k - 1}/${n}`, `${k}/${n - 1}`, `${k + 1}/${n}`],
    "Exactly the integers one through the threshold satisfy the condition, including the threshold itself; the inclusive range contains the stated total number of outcomes.",
  );
});
tpl("random-pairs", alg, (r) => {
  const a = r.int(4, 10),
    b = r.int(3, 9);
  return item(
    `A simulation independently generates RANDOM(1, ${a}) and RANDOM(1, ${b}). A success occurs only if both results are 1. What is the probability of success?`,
    `1/${a * b}`,
    [`1/${a + b}`, `1/${a * b - 1}`, `2/${a * b}`],
    "Independence means multiplying the individual probabilities. Adding the numbers of outcomes or counting two successful pairs gives an incorrect sample space.",
  );
});
tpl("binary-search", alg, (r) => {
  const start = r.int(1, 100),
    step = r.int(2, 10),
    n = r.pick([15, 31, 63, 127, 255]),
    middle = start + Math.floor(n / 2) * step;
  return item(
    `Binary search looks for ${middle + step} in a sorted list of ${n} numbers. The middle element is ${middle}. Which portion is examined next?`,
    "Only the elements after the middle position",
    [
      "Only the elements before the middle position",
      "The entire list including the middle element",
      "Only the middle position again",
    ],
    "The target is larger than the middle value. Sorted order rules out the middle and all elements preceding it.",
  );
});
tpl("linear-search", alg, (r) => {
  const n = r.int(8, 70),
    p = r.int(2, n - 2);
  return num(
    `A list has ${n} elements. The first occurrence of the target is at position ${p}. A sequential search compares the target with each element beginning at position 1 and stops upon finding it. How many comparisons occur?`,
    p,
    [p - 1, n, p + 1],
    "The algorithm compares each element through and including the initial matching position; it does not examine the entire list after success.",
    Array.from({ length: n }, (_, i) => i + 1).findIndex((x) => x === p) + 1,
  );
});
tpl("growth", alg, (r) => {
  const n = r.int(20, 100);
  return num(
    `An algorithm examines every ordered pair of elements from a list of ${n} elements, including pairs containing the same element twice. How many pairs does it examine?`,
    n * n,
    [n * (n - 1), 2 * n, (n * (n - 1)) / 2],
    "Each first element pairs with every possible second element, including itself; combinations without repetition undercount the required ordered pairs.",
    Array(n)
      .fill(n)
      .reduce((s, x) => s + x, 0),
  );
});
tpl("simulation", alg, (r) => {
  const wins = r.int(3, 40),
    total = 2 * wins + r.int(1, 60);
  return item(
    `A simulation of a board game records ${wins} wins in ${total} independent trials. Which value estimates the probability of winning?`,
    `${wins}/${total}`,
    [`${total - wins}/${total}`, `${wins}/${total - wins}`, `1/${total}`],
    "The empirical probability is successful trials divided by all trials; dividing by failures instead calculates odds, which are different.",
  );
});
tpl("accumulation", alg, (r) => {
  const a = values(r, 5, 2, 15),
    total = a.reduce((s, x) => s + x, 0);
  return num(
    `What does DISPLAY(total) produce?\nnums ← ${list(a)}\ntotal ← 0\nFOR EACH x IN nums {\n total ← total + x\n total ← total + 1\n}\nDISPLAY(total)`,
    total + 5,
    [total, total + 1, total + 10],
    "Each pass adds the current element and one additional unit; the total exceeds the sum of all five entries by five.",
    a.map((x) => x + 1).reduce((s, x) => s + x, 0),
  );
});
tpl("min-index", alg, (r) => {
  const a = r.shuffle([2, 5, 8, 11, 14, 17]).map((x) => x + r.int(0, 2));
  const pos = a.indexOf(Math.min(...a)) + 1;
  return num(
    `The code below processes ${list(a)} as nums. What is returned?\nindex ← 1\ni ← 1\nREPEAT LENGTH(nums) TIMES {\n IF (nums[i] < nums[index]) { index ← i }\n i ← i + 1\n}\nRETURN(index)`,
    pos,
    [(pos % 6) + 1, ((pos + 1) % 6) + 1, ((pos + 2) % 6) + 1],
    "The variable retains the position of the smallest value seen. It represents a one-based index, not the value itself.",
    a.reduce((best, x, i) => (x < a[best]! ? i : best), 0) + 1,
  );
});
tpl("bandwidth", net, (r) => {
  const rate = r.int(2, 25),
    secs = r.int(5, 80);
  return num(
    `A link transmits ${rate} megabits per second. Ignoring overhead, how many megabits can be transferred in ${secs} seconds?`,
    rate * secs,
    [rate + secs, rate * secs * 8, rate * secs * 2],
    "Bandwidth measures bits per unit time. Multiplying by the elapsed time gives the amount transferred, without a bytes-to-bits conversion.",
    Array(secs)
      .fill(rate)
      .reduce((s, x) => s + x, 0),
  );
});
tpl("shared-bandwidth", net, (r) => {
  const users = r.int(3, 12),
    rate = r.int(4, 40);
  return num(
    `A ${users * rate} megabit-per-second link is divided equally among ${users} simultaneous transfers. Assuming no overhead, how many megabits per second does each transfer receive?`,
    rate,
    [users * rate, rate + users, rate * users * users],
    "Equal shares divide total capacity by the number of concurrent transfers, rather than granting every transfer the full capacity.",
    (users * rate) / users,
  );
});
tpl("serial-parallel", net, (r) => {
  const serial = r.int(2, 12),
    n = r.int(3, 9),
    task = r.int(3, 20);
  return num(
    `A program first performs a serial task taking ${serial} seconds, then executes ${n} independent tasks of ${task} seconds each. With ${n} available processors and negligible coordination cost, what is the minimum total time in seconds?`,
    serial + task,
    [task, serial + n * task, serial + n + task],
    "The serial phase must finish before the concurrent tasks start. All independent tasks can then finish in one task duration.",
    serial + Math.max(...Array(n).fill(task)),
  );
});
tpl("parallel-batches", net, (r) => {
  const p = r.int(2, 6),
    batch = r.int(3, 8),
    sec = r.int(2, 12),
    tasks = p * batch;
  return num(
    `A machine assigns ${tasks} independent jobs, each requiring ${sec} seconds, to ${p} processors. Each processor handles one job at a time, with negligible coordination overhead. What is the shortest completion time in seconds?`,
    batch * sec,
    [tasks * sec, sec, batch * sec + sec],
    "Equal distribution gives the same number of jobs to each processor. Their execution overlaps across processors, so multiply only jobs per processor by duration.",
    (tasks / p) * sec,
  );
});
tpl("routes", net, (r) => {
  const a = r.int(2, 10),
    b = r.int(2, 10),
    c = a + b + r.int(1, 5),
    d = r.int(2, 10);
  return item(
    `Network links (bidirectional, delay in milliseconds) are A–B: ${a}, B–D: ${b}, A–C: ${c}, C–D: ${d}, B–C: 1. If B–D fails, which path from A to D has the least total delay?`,
    "A → B → C → D",
    ["A → C → D", "A → B → D", "A → C → B → D"],
    "The failed link eliminates paths through B to D directly. A to B to C has lower delay than the direct A to C link.",
  );
});
tpl("redundancy", net, (r) => {
  const names = r.shuffle(["P", "Q", "R", "S", "T", "U", "V", "W"]),
    [a, b, c, d, e] = names;
  const n = r.int(3, 20);
  return item(
    `A network has links ${a}–${b}, ${b}–${c}, ${c}–${a}, ${c}–${d}, and ${d}–${e}. The ${n} computers beyond ${e} depend on this network. Which additional link would allow traffic from ${a} to reach ${e} after EITHER of the last two existing links fails?`,
    `${a}–${e}`,
    [`${a}–${d}`, `${b}–${d}`, `${b}–${c} (a second connection)`],
    "A direct connection bypasses both vulnerable links. Connecting only to the intermediate router leaves the final link as a single point of failure.",
  );
});
tpl("packet-order", net, (r) => {
  const seq = r.int(10, 80),
    a = r.shuffle([seq, seq + 1, seq + 2, seq + 3]);
  return item(
    `A receiver obtains four packets with sequence numbers ${a.join(", ")} in arrival order. A protocol reassembles packets in ascending sequence order. Which packet must be placed at the beginning?`,
    String(seq),
    [String(seq + 1), String(seq + 2), String(seq + 3)],
    "Sequence numbers allow the receiver to reconstruct the order independently of arrival order; the smallest sequence number precedes the others.",
  );
});
tpl("latency", net, (r) => {
  const a = r.int(2, 15),
    b = r.int(16, 35),
    load = r.int(2, 8);
  return item(
    `Two connections have the same bandwidth. A small request through connection X takes ${a} ms to reach a server, and through Y takes ${b} ms. A client sequentially issues ${load} requests, waiting for each reply before the next. Which statement is supported if replies have the same delay as requests?`,
    "Connection X incurs less total propagation delay.",
    [
      "Connection Y transmits more bits per second than X.",
      "Both connections incur identical total propagation delay.",
      "Connection X necessarily provides stronger encryption than Y.",
    ],
    "More sequential round trips accumulate the respective latency repeatedly. Equal bandwidth says nothing about equal propagation delay or encryption.",
  );
});
tpl("prototype", creative, (r) => {
  const a = r.int(5, 20),
    b = r.int(25, 80);
  return item(
    `A team tests a new checkout interface with ${a} volunteers. After feedback, average checkout time drops from ${b} seconds to ${b - r.int(3, 12)} seconds for the same users. Which action is most useful before making a claim about all customers?`,
    "Test with a broader, representative group.",
    [
      "Assume the prototype is defect-free since the mean decreased.",
      "Remove every usability concern that did not affect the mean time.",
      "Use the improved mean time as proof that all customers can access the interface.",
    ],
    "The small volunteer group and repeated testing may not represent future customers. Broader testing can identify accessibility and usability issues that averages conceal.",
  );
});
tpl("edge-cases", creative, (r) => {
  const cap = r.int(15, 150),
    booked = r.int(1, cap - 1),
    seats = cap - booked;
  return item(
    `A venue has capacity ${cap}, with ${booked} seats reserved. A program should accept a request if it does not exceed available seats, but it uses requested < available. Which number of requested seats demonstrates the issue?`,
    String(seats),
    [String(seats - 1), String(seats + 1), String(seats + 2)],
    "Exactly the available number should be accepted, but the strict comparison rejects it. Requests exceeding capacity should be rejected by both conditions.",
  );
});
tpl("digital-divide", impact, (r) => {
  const a = r.int(40, 80),
    b = r.int(5, 30);
  return item(
    `A city replaces paper service applications with an online portal. A survey finds that ${a}% of one district and ${b}% of another have reliable home Internet access. Which action most directly addresses the resulting participation disparity?`,
    "Provide staffed public access points and an alternative submission method.",
    [
      "Increase the image resolution of the portal's pages.",
      "Require a high-speed connection for every form submission.",
      "Collect more passwords from users in the district with lower access.",
    ],
    "Staffed access and alternative submissions address unequal connectivity and possible skill barriers; increasing technical requirements can widen the digital divide.",
  );
});
tpl("training-bias", impact, (r) => {
  const a = r.int(65, 95),
    b = r.int(30, 60),
    n = r.int(50, 400);
  return item(
    `A classifier trained on ${n} photos recognizes images from the common lighting condition in ${a}% of tests but from another lighting condition in ${b}% of tests. Which change best addresses the identified weakness?`,
    "Include representative training and validation photos from both lighting conditions.",
    [
      "Discard validation results from the condition with low accuracy.",
      "Train exclusively on photos from the condition with high accuracy.",
      "Replace the labels on all low-light photos with the most common predicted label.",
    ],
    "Representative data and separate evaluation can reveal and improve weak performance. Ignoring errors or feeding biased labels back into training obscures them.",
  );
});
tpl("privacy-retention", impact, (r) => {
  const days = r.int(2, 20),
    retention = days + r.int(60, 300);
  return item(
    `A facility uses visitor location records to create ${days}-day attendance summaries, but retains identifiable raw tracks for ${retention} days. What change most directly reduces privacy risk while preserving the summary function?`,
    "Aggregate the records and delete identifiable tracks when no longer needed.",
    [
      "Store raw tracks on an additional server and retain them for the same period.",
      "Replace users' names with persistent codes while preserving all detailed tracks indefinitely.",
      "Publish all location records so visitors can independently verify their own summaries.",
    ],
    "Aggregating and limiting retention reduce unnecessary exposure of individual records, unlike creating extra copies or keeping persistent tracking information.",
  );
});
tpl("reidentification", impact, (r) => {
  const n = r.int(80, 300),
    k = r.int(2, 12);
  return item(
    `A released dataset describes trips of ${n} individuals without names. For ${k} individuals, the combination of home block, exact departure time and destination is unique. Which conclusion follows?`,
    "External observations may identify some individuals.",
    [
      "Removing names guarantees that every record is anonymous.",
      "Unique combinations prevent any linkage to outside information.",
      "All individuals must have identical trip histories because their names were removed.",
    ],
    "Unique combinations can be linked to other identifying information. Removing names alone leaves quasi-identifiers that may reveal individuals.",
  );
});
tpl("authentication", impact, (r) => {
  const n = r.int(20, 800),
    days = r.int(2, 14);
  return item(
    `A service learns that ${n} user passwords were leaked ${days} days ago. Which pair of measures most directly limits unauthorized access using leaked credentials?\nI. Reset affected passwords.\nII. Require a second independent authentication factor.\nIII. Preserve leaked passwords in a public recovery list.\nIV. Remove login attempt monitoring.`,
    "I and II",
    ["I and III", "II and IV", "III and IV"],
    "Resetting leaked credentials and requiring independent verification both limit access. Publishing passwords or removing monitoring undermines account security.",
  );
});
tpl("license", impact, (r) => {
  const n = r.int(3, 40),
    changed = r.int(1, n - 1);
  return item(
    `A developer modifies ${changed} of ${n} icons obtained under a license permitting adaptation and redistribution provided attribution is retained. Which action is consistent with that permission?`,
    "Release the adapted icons with the required creator credits.",
    [
      "Release the adapted icons without any credits because some pixels changed.",
      "Treat the unmodified icons as unrestricted because they were available without payment.",
      "Claim sole authorship of all icons after converting them to a different format.",
    ],
    "The license expressly permits modification and redistribution while requiring attribution. A change in image content or format does not remove that condition.",
  );
});
tpl("crowd-quality", impact, (r) => {
  const n = r.int(20, 200),
    k = r.int(2, 8);
  return item(
    `A citizen-science platform receives ${n} plant identifications from volunteers. Each photo can be reviewed by up to ${k} different volunteers. Which method best helps detect incorrect identifications?`,
    "Compare independent labels and route disagreements to experienced reviewers.",
    [
      "Accept every label in the order it arrives with no comparison.",
      "Replace all uncommon labels with the most frequent label without reviewing photos.",
      "Use the file size of a photograph as proof that its identification is accurate.",
    ],
    "Independent agreement and targeted review can expose inconsistent identifications; popularity and unrelated file characteristics do not verify a species label.",
  );
});
tpl("encryption", impact, (r) => {
  const n = r.int(20, 400),
    days = r.int(1, 30);
  return item(
    `A clinic sends ${n} encrypted appointment reminders per day and retains them for ${days} days on the receiving system. Which statement about encryption in transit is correct?`,
    "Interception need not expose plaintext, but endpoint access still matters.",
    [
      "Encryption guarantees that any reminder describes the correct appointment.",
      "Encryption eliminates the need to restrict access to stored messages.",
      "Encryption ensures that a network outage cannot delay messages.",
    ],
    "Encryption protects message contents during transmission with appropriate keys and protocols. It does not ensure accuracy, availability, or secure storage at endpoints.",
  );
});
tpl("public-key", impact, (r) => {
  const n = r.int(5, 100),
    names = r.shuffle(["Jo", "Min", "Eli", "Tess", "Ari", "Sana", "Nia", "Bo"]);
  const [sender, receiver] = names;
  return item(
    `${sender} needs to send ${receiver} a confidential file containing ${n} records. They use a public-key encryption scheme for confidentiality. Which pair of keys should be used?`,
    `Encrypt using ${receiver}'s public key; decrypt using ${receiver}'s private key.`,
    [
      `Encrypt using ${sender}'s public key; decrypt using ${receiver}'s private key.`,
      `Encrypt using ${receiver}'s private key; decrypt using ${receiver}'s public key.`,
      `Encrypt using either public key; decrypt using that same public key.`,
    ],
    "Only the recipient should possess the private key corresponding to the public encryption key; using the sender's key would prevent recipient decryption.",
  );
});
tpl("misinformation", impact, (r) => {
  const total = r.int(200, 500),
    k = r.int(50, 120);
  return item(
    `A social platform shows a viral health claim shared ${total} times. Of ${k} sampled shares, many cite the same original post. Which inference is appropriate?`,
    "Repeated shares do not provide independent evidence of accuracy.",
    [
      "The claim is true because the number of shares exceeds the sample size.",
      "The claim must be false because only one original post was cited.",
      "A popular source is necessarily more reliable than peer-reviewed evidence.",
    ],
    "Many shares can trace back to a single claim, providing amplification rather than independently corroborating evidence. Popularity alone does not establish truth.",
  );
});
tpl("cookies", impact, (r) => {
  const sites = r.int(3, 15),
    days = r.int(5, 80);
  return item(
    `A third-party advertising service embeds the same tracking identifier on ${sites} unrelated websites and retains visit timestamps for ${days} days. What can this enable?`,
    "Constructing a browsing profile across participating sites.",
    [
      "Guaranteeing that users' real-world identities remain undiscoverable.",
      "Preventing the service from associating visits at different sites.",
      "Verifying that articles on participating websites are factually accurate.",
    ],
    "The shared identifier links visits across websites over time, enabling profiling. It does not establish factual accuracy or guaranteed anonymity.",
  );
});
tpl("decision-audit", impact, (r) => {
  const a = r.int(15, 50),
    b = a + r.int(20, 45);
  return item(
    `An automated application system accepts ${a}% of applicants from group X and ${b}% from group Y during the same period. What is the most appropriate next step to evaluate possible bias?`,
    "Investigate input features, group representation, and outcomes for comparable cases.",
    [
      "Assume the difference proves the program intentionally discriminates.",
      "Remove all information about outcomes before examining the system.",
      "Increase the processing speed of every application without analyzing decisions.",
    ],
    "A disparity warrants examining data and decision criteria under comparable circumstances, but the rates alone do not establish its underlying cause.",
  );
});
tpl("accessibility", impact, (r) => {
  const n = r.int(12, 90),
    m = r.int(2, 10);
  return item(
    `A public agency publishes ${n} instructional videos. Only ${m} have captions. Which improvement most directly makes the information available to users who cannot hear the audio?`,
    "Provide accurate synchronized captions and transcripts.",
    [
      "Increase the sound volume of videos played by default.",
      "Use a higher frame rate without adding any text alternatives.",
      "Require users to listen to the original audio before viewing captions.",
    ],
    "Captions and transcripts provide equivalent textual information for audio content; changing volume or frame rate does not address lack of hearing access.",
  );
});

export const COMPUTER_SCIENCE_PRINCIPLES_MCQ: Partial<ApBank> = {
  mcq: written,
  mcqTemplates: templates,
};
