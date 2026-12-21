import { AP_BANKS } from "./ap-banks";
import { apUnits, type ApUnit } from "./ap-units";
import type { TrackQuestion } from "./track-questions";

// Extra questions for "Practice by unit" only, for units with few questions of their own. The
// timed AP exams do not use them, so those stay as they were.
// "@subject unit", then rows: skill | prompt | key | three wrong choices | explanation
const SOURCE = `
@calculus-ab 1
Limits with radicals | What is lim (x → 0) of (√(x + 9) − 3) / x? | 1/6 | 1/3 | 0 | The limit does not exist. | Multiply by the conjugate: the expression becomes 1/(√(x + 9) + 3), which approaches 1/6.
Intermediate Value Theorem | The function f is continuous on [1, 5] with f(1) = −2 and f(5) = 6. Which statement must be true? | There is a number c in (1, 5) with f(c) = 3. | There is a number c in (1, 5) with f′(c) = 2. | The value of f(3) is 2. | The function f is increasing on (1, 5). | 3 lies between −2 and 6, so the Intermediate Value Theorem guarantees such a c. The statement about f′ would also need f to be differentiable.
One-sided limits | What is lim (x → 2⁻) of |x − 2| / (x − 2)? | −1 | 1 | 0 | ∞ | For x < 2, |x − 2| = −(x − 2), so the quotient is always −1.
Squeeze theorem | For all x near 0, 4 − x² ≤ g(x) ≤ 4 + x². What is lim (x → 0) of g(x)? | 4 | 0 | 2 | It cannot be determined. | Both outer functions approach 4 as x approaches 0, so g must approach 4 as well.
@calculus-ab 2
Product rule | If f(x) = eˣ cos x, what is f′(0)? | 1 | 0 | −1 | 2 | f′(x) = eˣ cos x − eˣ sin x, so f′(0) = 1 − 0 = 1.
Derivatives of trigonometric functions | If f(x) = tan x, what is f′(π/4)? | 2 | 1 | √2 | 1/2 | f′(x) = sec² x, and sec(π/4) = √2, so f′(π/4) = 2.
@calculus-ab 3
Chain rule | If y = sin²(3x), then dy/dx = | 6 sin(3x) cos(3x) | 2 sin(3x) cos(3x) | 3 cos²(3x) | 6 cos(3x) | Apply the chain rule twice: 2 sin(3x) × cos(3x) × 3.
Implicit differentiation | What is the slope of the curve x² + xy + y² = 7 at the point (1, 2)? | −4/5 | −5/4 | −1/2 | 4/5 | Differentiating gives 2x + y + (x + 2y)y′ = 0. At (1, 2), 4 + 5y′ = 0, so y′ = −4/5.
Derivatives of inverse functions | Let f(x) = x⁵ + 2x, and let g be the inverse of f. What is g′(3)? | 1/7 | 7 | 1/407 | 1/3 | Since f(1) = 3, g(3) = 1. Then g′(3) = 1/f′(1) = 1/(5 + 2) = 1/7.
Inverse trigonometric functions | If y = arcsin(2x), then dy/dx = | 2/√(1 − 4x²) | 1/√(1 − 4x²) | 2/√(1 − x²) | 2/(1 + 4x²) | The derivative of arcsin u is u′/√(1 − u²). Here u = 2x and u′ = 2.
Higher-order derivatives | If f(x) = e^(x²), what is f″(0)? | 2 | 0 | 1 | 4 | f′(x) = 2x e^(x²) and f″(x) = (2 + 4x²) e^(x²), so f″(0) = 2.
@calculus-ab 4
L’Hospital’s Rule | What is lim (x → 0) of (e^(2x) − 1) / sin x? | 2 | 1 | 0 | 1/2 | The form is 0/0. Differentiating the top and bottom gives 2e^(2x)/cos x, which approaches 2.
Speeding up and slowing down | A particle moves along a line with velocity v(t) = t² − 6t + 8. At which time is its speed decreasing? | t = 1 | t = 2.5 | t = 5 | t = 6 | Speed decreases when v and a = 2t − 6 have opposite signs. At t = 1, v = 3 and a = −4. At the other times the signs agree.
Meaning of the derivative | H(t) is the temperature of a cup of tea, in °C, t minutes after it is poured. Which is the best interpretation of H′(10) = −2? | At 10 minutes, the tea is cooling at a rate of 2°C per minute. | During the first 10 minutes, the tea cools by a total of 2°C. | At 10 minutes, the temperature of the tea is −2°C. | During the first 10 minutes, the tea cools 2°C each minute. | A derivative at one time is an instantaneous rate at that time. The negative sign shows that the temperature is falling.
Related rates | Water is poured into a cone with its tip down. The radius of the water’s surface is always half its depth h. When h = 6 cm, the volume increases at 18π cm³/s. How fast is the depth increasing? | 2 cm/s | 1 cm/s | 3 cm/s | 1/2 cm/s | V = (1/3)π(h/2)²h = πh³/12, so dV/dt = (πh²/4)(dh/dt). At h = 6, 18π = 9π(dh/dt), so dh/dt = 2.
L’Hospital’s Rule | What is lim (x → ∞) of (ln x) / √x? | 0 | 1 | 2 | ∞ | The form is ∞/∞. Differentiating gives (1/x)/(1/(2√x)) = 2/√x, which approaches 0.
@calculus-ab 6
Substitution | What is the value of ∫ from 1 to e of (ln x)/x dx? | 1/2 | 1 | e/2 | e − 1 | With u = ln x, the integral becomes ∫ from 0 to 1 of u du = 1/2.
Substitution | What is the value of ∫ from 0 to 2 of x/(x² + 4) dx? | (ln 2)/2 | ln 2 | 2 ln 2 | 1/4 | With u = x² + 4, the integral is ½ ∫ from 4 to 8 of du/u = ½ ln(8/4) = (ln 2)/2.
@calculus-ab 7
Separation of variables | If dy/dx = xy and y(0) = 3, then y = | 3e^(x²/2) | e^(x²/2) + 2 | 3e^(x²) | x²/2 + 3 | Separating gives dy/y = x dx, so ln|y| = x²/2 + C. The initial condition gives y = 3e^(x²/2).
Separation of variables | If dy/dx = 2x/y and y(0) = 2, then y = | √(2x² + 4) | √(x² + 4) | −√(2x² + 4) | x√2 + 2 | y dy = 2x dx gives y²/2 = x² + C. Since y(0) = 2, C = 2 and y² = 2x² + 4. The positive root matches y(0) = 2.
Verifying solutions | Which function is a solution of y″ + 4y = 0? | y = sin(2x) | y = e^(2x) | y = sin(4x) | y = e^(−2x) | For y = sin(2x), y″ = −4 sin(2x), so y″ + 4y = 0. The exponential functions give 8y, and sin(4x) gives −12 sin(4x).
Exponential models | A population grows at a rate proportional to its size. It is 200 at time t = 0 and 600 at t = 4 hours. What is it at t = 8 hours? | 1,800 | 1,000 | 1,200 | 2,400 | The population triples every 4 hours, so it goes from 600 to 1,800.
@calculus-ab 8
Average value | What is the average value of f(x) = 3x² on the interval [0, 2]? | 4 | 8 | 6 | 12 | The average value is (1/2) ∫ from 0 to 2 of 3x² dx = (1/2)(8) = 4.
Area between curves | What is the area of the region enclosed by y = x and y = x²? | 1/6 | 1/3 | 1/2 | 5/6 | The curves meet at x = 0 and x = 1. The area is ∫ from 0 to 1 of (x − x²) dx = 1/2 − 1/3 = 1/6.
Disk method | The region under y = √x from x = 0 to x = 4 is revolved about the x-axis. What is the volume of the solid? | 8π | 16π | 4π | 16π/3 | The volume is π ∫ from 0 to 4 of (√x)² dx = π(8) = 8π.
Washer method | The region enclosed by y = x and y = x² is revolved about the x-axis. What is the volume of the solid? | 2π/15 | π/30 | π/6 | 8π/15 | The volume is π ∫ from 0 to 1 of (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15.
Known cross sections | The base of a solid is the region under y = √x from x = 0 to x = 4. Cross sections perpendicular to the x-axis are squares. What is the volume? | 8 | 16/3 | 4 | 8π | Each square has area (√x)² = x, and ∫ from 0 to 4 of x dx = 8.
Total distance | A particle moves along a line with velocity v(t) = 2t − 4 for 0 ≤ t ≤ 5. What total distance does it travel? | 13 | 5 | 9 | 25 | It moves 4 units backward from t = 0 to 2 and 9 units forward from t = 2 to 5. The total distance is 13, and the displacement is 5.
@environmental-science 4
Soil properties | A farmer finds that water drains very slowly through a field and often stands on the surface after rain. The soil most likely has a high percentage of | clay | sand | gravel | silt and sand | Clay particles are very small and leave tiny pores, so water passes through slowly.
Soil horizons | Which layer of a mature soil normally contains the most organic matter mixed with minerals and supports most plant roots? | A horizon | B horizon | C horizon | Bedrock | The A horizon, or topsoil, contains humus mixed with mineral particles. The B horizon collects minerals carried down from above.
Plate boundaries | A line of volcanoes runs along the edge of a continent beside a deep ocean trench. These features most likely formed where | an oceanic plate sinks beneath a continental plate | two continental plates collide and push up | two plates slide past each other sideways | two oceanic plates move apart | At a subduction zone, the sinking oceanic plate forms a trench, and melted rock rises to feed volcanoes on the continent.
El Niño | During an El Niño event, fish catches off the coast of Peru usually fall because | weaker trade winds reduce the upwelling of nutrient-rich water | stronger trade winds carry warm water toward Asia | heavier upwelling cools the surface below the limit for fish | colder surface water holds less dissolved oxygen | When trade winds weaken, warm water stays near South America and blocks the upwelling that normally feeds plankton and fish.
Atmosphere | A weather balloon records that air temperature begins to rise with height at about 15 km. What best explains the rise? | Ozone in the stratosphere absorbs ultraviolet radiation. | Water vapor in the troposphere releases heat as it condenses. | Air in the mesosphere is closer to the Sun. | Greenhouse gases are most concentrated in the stratosphere. | The stratosphere begins near that height. Its ozone absorbs ultraviolet light, which warms the air there.
Global winds | Winds blowing toward the equator in the Northern Hemisphere are turned toward the west mainly because of | Earth’s rotation | Earth’s tilt | differences in ocean salinity | the shape of the continents | The Coriolis effect, caused by Earth’s rotation, turns moving air to the right in the Northern Hemisphere, which creates the northeast trade winds.
Watersheds | Most of the trees in a steep watershed are cut down. What change in the stream at the bottom is most likely after a heavy rain? | Higher peak flow and more sediment | Lower peak flow and more sediment | Higher peak flow and less sediment | Lower peak flow and less sediment | Without roots and leaves, less water soaks in and soil washes away more easily, so more water and sediment reach the stream quickly.
@biology 1
Elements of life | Scientists grow bacteria in a medium whose phosphate contains radioactive phosphorus. In which molecules will the radioactivity be found? | DNA and phospholipids | Proteins and starch | Triglycerides and glucose | Amino acids and cellulose | DNA has a sugar-phosphate backbone and phospholipids have a phosphate head. The other molecules listed contain no phosphorus as part of their basic structure.
Carbohydrates | Humans can digest starch but not cellulose, although both are made of glucose. What best explains this? | The glucose units are joined by different bonds, and human enzymes fit only those in starch. | Cellulose contains nitrogen, which stops human enzymes from working. | Starch is made of more glucose units, so enzymes can reach it more easily. | Cellulose is a lipid, which does not dissolve in the digestive system. | Starch has alpha linkages and cellulose has beta linkages. Enzymes are specific to the shape of the bond.
Dehydration and hydrolysis | A polypeptide made of 50 amino acids is completely broken down into single amino acids. How many water molecules are used? | 49 | 50 | 51 | 100 | A chain of 50 amino acids has 49 peptide bonds. Hydrolysis uses one water molecule for each bond.
Nucleic acids | Two DNA molecules have the same length. Molecule X separates into single strands at a higher temperature than molecule Y. Which statement is most likely true? | X has a greater percentage of G–C pairs. | X has a greater percentage of A–T pairs. | X contains uracil in place of thymine. | X has two strands that run in the same direction. | G and C are joined by three hydrogen bonds and A and T by two, so DNA with more G–C pairs needs more heat to separate.
@us-history 1
Native societies before contact | The spread of maize cultivation northward from present-day Mexico into the American Southwest most directly supported | settled communities with irrigation and social diversification | mobile bands that depended on hunting bison | large fishing villages along the Pacific coast | the first trade networks with European merchants | Maize gave the peoples of the Southwest a reliable food supply. This supported permanent villages, irrigation and more complex societies.
Native societies before contact | Before 1492, many peoples of the Great Basin and the western Great Plains lived in small, mobile groups mainly because | the dry climate and grasslands made large-scale farming difficult | Spanish raids had forced them to leave their villages | horses allowed them to follow herds over long distances | rulers of large empires required them to move each season | Mobile lifestyles were an adaptation to a lack of rain and natural resources. Horses came only after Spanish contact.
Columbian Exchange | The arrival of horses in North America in the sixteenth century most directly led to which long-term change? | Some Plains peoples became more mobile and hunted bison more effectively. | Most Plains peoples gave up hunting and began to grow sugar. | Spanish settlers stopped using Native American labor in mines. | Native American populations recovered quickly from epidemic disease. | Spanish horses spread through trade and raids. Over time they changed hunting, warfare and trade among peoples of the Plains.
Spanish colonial society | The casta system that developed in Spanish America is best described as | a social order that ranked people by their mix of European, African and Native ancestry | a law that ended slavery in all of the Spanish colonies | a religious order that opposed the conversion of Native Americans | a trade agreement that divided the Americas between Spain and Portugal | Unions among Europeans, Africans and Native Americans created a mixed population, and Spanish officials ranked people by ancestry.
Debates over Native peoples | In the 1550s, Bartolomé de Las Casas and Juan Ginés de Sepúlveda debated before Spanish officials. The debate mainly concerned | whether conquest and forced labor of Native peoples could be justified | whether Spain should allow Protestants to settle in the Americas | whether enslaved Africans should be given land after their service | whether Spain should share its silver with other European powers | Las Casas defended the rights of Native peoples and criticized their treatment. Sepúlveda argued that conquest was justified.
@statistics 4
Width of a confidence interval | A 95% confidence interval for a mean is based on a large random sample. If the sample size is multiplied by 4 and the standard deviation stays about the same, the width of the interval will be about | half as wide | one-fourth as wide | twice as wide | the same | The margin of error is proportional to 1/√n. Multiplying n by 4 divides it by √4 = 2.
Confidence level | A researcher reports a 95% confidence interval for a population mean. What does “95% confidence” mean? | In repeated sampling, about 95% of intervals made this way would contain the population mean. | There is a 95% probability that the sample mean is in the interval. | About 95% of the values in the population lie in the interval. | About 95% of all sample means would lie in this interval. | The confidence level describes how often the method succeeds over many samples. It does not describe individual values or this one interval.
Errors in significance tests | A test of H₀: μ = 12 against Hₐ: μ > 12 does not reject H₀, although the true mean is 12.5. What has occurred? | A Type II error | A Type I error | A correct decision | An error caused by bias | H₀ is false because the mean is greater than 12. Not rejecting a false null hypothesis is a Type II error.
`;

const EXTRA = new Map<string, TrackQuestion[]>();
let place = "";
for (const line of SOURCE.split("\n")) {
  if (line.startsWith("@")) {
    place = line.slice(1).trim();
    EXTRA.set(place, []);
  } else if (line.trim()) {
    const list = EXTRA.get(place)!;
    const [skill = "", prompt = "", a = "", b = "", c = "", d = "", explanation = ""] =
      line.split(" | ");
    list.push({
      id: `apx-${place.replace(" ", "-")}-${list.length + 1}`,
      skill,
      prompt,
      choices: [a, b, c, d],
      answer: 0,
      explanation,
    });
  }
}

/** Units for practice: the exam questions plus the extras above. */
export async function apPracticeUnits(slug: keyof typeof AP_BANKS): Promise<ApUnit[]> {
  const units = apUnits(await AP_BANKS[slug]());
  // Units 1 to 8 of Calculus BC cover the same topics as Calculus AB, so BC students get both.
  const shared = slug === "calculus-bc" ? await apPracticeUnits("calculus-ab") : [];
  return units.map((unit) => {
    const ab = shared.find((u) => u.number === unit.number && u.name === unit.name);
    return {
      ...unit,
      written: [
        ...unit.written,
        ...(EXTRA.get(`${slug} ${unit.number}`) ?? []),
        ...(ab?.written ?? []),
      ],
      templates: [...unit.templates, ...(ab?.templates ?? [])],
    };
  });
}
