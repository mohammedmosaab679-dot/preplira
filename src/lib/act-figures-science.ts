import type { ActScienceGenerator } from "./act-forms";
import { graph } from "./act2/math-figures";

// ACT 1 Science investigations with a graph and a table. Each takes the place of the older
// simulated study named after "##", so every other investigation keeps its position.
// "## id | title", a passage, "T caption; headings; rows", then seven questions:
// skill | prompt | key | three wrong choices | explanation
const SOURCE = `
## rust | Protecting steel
Steel loses mass as it rusts and the rust falls away. In Experiment 1, students placed bare, painted and zinc-coated steel plates in salt water and weighed them every 5 days (Figure 1). In Experiment 2, they placed bare plates in water with different amounts of salt and measured the mass lost after 10 days (Table 1). All plates were the same size, and the water was kept at 20°C.
T Table 1 · Bare plates after 10 days; Salt in water (%)~Mass lost (mg/cm²); 0~5.0; 1~9.0; 3~12.0; 5~12.4; 7~12.2
Read a graph | According to Figure 1, which list places the plates in order from least to greatest mass lost at day 15? | Zinc-coated, painted, bare | Painted, zinc-coated, bare | Bare, painted, zinc-coated | Zinc-coated, bare, painted | At day 15 the curves read about 3 for zinc-coated, 5 for painted and 18 mg/cm² for bare steel.
Combine data | Based on both experiments, what percent of salt was most likely in the water used in Experiment 1? | 3% | 0% | 1% | 7% | In Figure 1 the bare plate had lost 12.0 mg/cm² at day 10. Table 1 shows the same loss, 12.0, at 3% salt.
Explain a result | Which statement best explains the shape of the curve for the painted plate? | The paint kept water off the steel until it began to crack. | The paint rusted faster than the steel under it. | The salt was used up after day 10. | The painted plate had less steel than the others. | The painted plate lost almost nothing for 10 days and then lost mass nearly as fast as bare steel, which suggests that water had reached the metal.
Extend a trend | If the trend for the zinc-coated plate continued, about how much mass would it have lost by day 30? | 6 mg/cm² | 4 mg/cm² | 12 mg/cm² | 36 mg/cm² | The zinc-coated plate lost about 1 mg/cm² every 5 days, so it would reach about 6 mg/cm² at day 30.
Describe a trend | According to Table 1, how did mass lost change as salt increased from 0% to 7%? | It increased and then stayed about the same. | It increased by the same amount at each step. | It decreased and then increased. | It stayed about the same and then increased. | The loss rose from 5.0 to 12.0 mg/cm² by 3% salt and then stayed close to 12.
Calculate a rate | According to Figure 1, what was the average rate at which the bare plate lost mass over the 20 days? | 1.2 mg/cm² per day | 0.6 mg/cm² per day | 2.4 mg/cm² per day | 24 mg/cm² per day | The bare plate lost 24 mg/cm² in 20 days, and 24 ÷ 20 = 1.2.
Experimental design | Why did the students include water with 0% salt in Experiment 2? | To find how much mass steel loses when no salt is present | To make sure that the plates did not rust | To test whether zinc protects steel in fresh water | To keep the temperature of the water constant | The 0% sample is the control. Comparing the other samples with it shows how much of the loss is due to salt.
## germ | Seeds, temperature and light
Seeds of two wild plants, A and B, were tested. In Experiment 1, trays of 100 seeds were kept in the light at seven temperatures, and the percent that sprouted in 14 days was recorded (Figure 1). In Experiment 2, new trays were kept at 20°C in the light or in complete darkness (Table 1). All trays received the same amount of water.
T Table 1 · Seeds sprouted at 20°C; Plant~In light (%)~In darkness (%); A~90~88; B~50~12
Read a graph | According to Figure 1, at which temperature did the greatest percent of Plant B seeds sprout? | 30°C | 20°C | 25°C | 35°C | The curve for Plant B is highest, at 95%, at 30°C.
Interpret a graph | At which of the following temperatures would the two plants most likely have the same percent of sprouted seeds? | 26°C | 15°C | 20°C | 32°C | A is slightly above B at 25°C and far below it at 30°C, so the curves cross just above 25°C.
Combine data | Which conclusion about the effect of darkness is supported by Table 1? | It greatly reduced sprouting in Plant B but not in Plant A. | It greatly reduced sprouting in both plants. | It reduced sprouting in Plant A but not in Plant B. | It increased sprouting in Plant B. | Plant A changed only from 90% to 88%, while Plant B fell from 50% to 12%.
Apply data | A gardener buries 200 seeds of each plant deep in soil that is at 20°C. About how many seeds in total would be expected to sprout? | 200 | 280 | 100 | 400 | Deep soil is dark. The expected numbers are 88% of 200 = 176 for A and 12% of 200 = 24 for B, a total of 200.
Evaluate a claim | A student claims that Plant A is better suited than Plant B to cool regions. Do the data support this claim? | Yes, because more Plant A seeds sprouted at 5°C, 10°C and 15°C. | Yes, because more Plant A seeds sprouted at 30°C and 35°C. | No, because no Plant A seeds sprouted below 15°C. | No, because Plant B sprouted better at every temperature. | At 5, 10 and 15°C Plant A had 10%, 35% and 70%, compared with 0%, 5% and 20% for Plant B.
Experimental design | Which factor was the independent variable in Experiment 2? | Whether the trays were in light or darkness | The temperature of the trays | The percent of seeds that sprouted | The amount of water given to the trays | In Experiment 2 the students changed the light and kept the temperature and water the same.
Plan an investigation | Which new experiment would best show whether Plant B seeds need light at the temperature that suits them best? | Compare trays of B in light and darkness at 30°C | Compare trays of B in light at 20°C and 30°C | Compare trays of A and B in darkness at 20°C | Compare trays of B in darkness with different amounts of water | Light must be the only thing that differs, and the temperature should be 30°C, where B sprouted best.
## evap | Wind, humidity and evaporation
Students placed equal pans of water on balances in a wind tunnel at 25°C. In Experiment 1, the air had a constant relative humidity, and the wind speed was 0, 2 or 4 m/s (Figure 1). In Experiment 2, the wind speed was 2 m/s and the relative humidity was changed (Table 1).
T Table 1 · Wind speed 2 m/s; Relative humidity (%)~Water lost in 60 min (g); 20~36; 40~27; 60~18; 80~9
Read a graph | According to Figure 1, about how long did the pan in the 2 m/s wind take to lose 12 g of water? | 40 min | 20 min | 30 min | 60 min | The line for 2 m/s reaches 12 g at 40 minutes.
Combine data | What was the relative humidity of the air in Experiment 1? | 60% | 20% | 40% | 80% | At 2 m/s the pan in Experiment 1 lost 18 g in 60 minutes. Table 1 shows 18 g at 60% humidity.
Extend a trend | Based on Table 1, how much water would a pan be expected to lose in 60 minutes at a relative humidity of 100%? | 0 g | 4.5 g | 9 g | 18 g | Each increase of 20% lowers the loss by 9 g, so the loss falls from 9 g at 80% to 0 g at 100%.
Interpolate | If the wind speed in Experiment 1 had been 3 m/s, about how much water would have been lost in 60 minutes? | 22.5 g | 13.5 g | 18.0 g | 27.0 g | The losses at 2 and 4 m/s were 18 g and 27 g. Halfway between them is 22.5 g.
Predict a result | Which conditions would most likely cause the greatest loss of water in 60 minutes? | 4 m/s wind and 20% humidity | 0 m/s wind and 20% humidity | 4 m/s wind and 80% humidity | 2 m/s wind and 40% humidity | Loss increased with wind speed and decreased with humidity, so fast, dry air removes the most water.
Explain a result | Which explanation best accounts for the effect of wind in Experiment 1? | Moving air carries away water vapor that collects above the pan. | Moving air raises the humidity just above the pan. | Moving air makes the water in the pan heavier. | Moving air turns water vapor back into liquid. | Vapor above a pan in still air makes the air there humid and slows evaporation. Wind replaces it with drier air.
Experimental design | Which of the following was kept constant in both experiments? | The temperature of the air | The relative humidity of the air | The speed of the wind | The mass of water lost | Both experiments were done at 25°C. Humidity and wind speed were each changed in one of them, and the mass lost was measured.
## shade | Growing in the shade
Seedlings of one plant were grown under full light, 50% light or 10% light. Stem height was measured for 30 days (Figure 1). On day 30, the plants were harvested, and their total leaf area and dry mass were measured (Table 1). Dry mass is the mass left when all water is removed.
T Table 1 · Plants on day 30; Light (% of full)~Leaf area (cm²)~Dry mass (g); 100~120~8.0; 50~150~5.5; 10~90~1.5
Read a graph | According to Figure 1, how tall were the plants grown in 50% light on day 20? | 17 cm | 11 cm | 13 cm | 21 cm | The line for 50% light reads 17 cm at day 20.
Compare results | On day 30, how did the plants in 10% light compare with those in full light? | They were taller but had less dry mass. | They were taller and had more dry mass. | They were shorter and had less dry mass. | They were shorter but had more dry mass. | The heights were 25 cm and 17 cm, and the dry masses were 1.5 g and 8.0 g.
Explain a result | Which explanation best fits the stem heights in Figure 1? | Plants in low light use their resources to grow toward brighter light. | Plants in low light make more sugar than plants in full light. | Plants in full light stop growing after 10 days. | Plants in low light absorb more water because the soil is warmer. | Stems grew longest in low light even though those plants had the least mass, which fits a plant stretching to reach light.
Analyze a graph | During which period did plants in 10% light grow fastest? | Day 0 to day 10 | Day 10 to day 20 | Day 20 to day 30 | They grew at a constant rate. | They grew 9 cm in the first period, 7 cm in the second and 4 cm in the third.
Calculate | How many grams of dry mass did the plants in full light have for each centimeter of height on day 30? | About 0.47 | About 2.1 | About 0.06 | About 9.0 | Dry mass was 8.0 g and height was 17 cm, and 8.0 ÷ 17 is about 0.47.
Evaluate a claim | A student claims that dry mass always increases with leaf area. Which data show that this is not so? | Plants in 50% light had more leaf area but less dry mass than plants in full light. | Plants in 10% light had the least leaf area and the least dry mass. | Plants in full light had more leaf area and dry mass than plants in 10% light. | Plants in 10% light were the tallest on day 30. | Leaf area was 150 cm² in 50% light and 120 cm² in full light, but dry mass was 5.5 g and 8.0 g.
Experimental design | Why did the scientists measure dry mass rather than the mass of the living plants? | The amount of water in a plant can change from hour to hour. | Dry plants take in more light than living plants. | Water makes up very little of the mass of a plant. | Drying adds the mass of carbon dioxide to the plant. | Water content varies with watering and time of day. Dry mass shows how much material the plant has built.
## dust | How long dust stays in the air
In Study 1, scientists released dust in a closed room and measured the percent still in the air, first with calm air and then with a fan running (Figure 1). In Study 2, they dropped single particles in calm air and measured how fast each fell (Table 1). The particles were made of the same material.
T Table 1 · Falling particles; Diameter (µm)~Falling speed (cm/s); 10~0.3; 20~1.2; 40~4.8
Read a graph | According to Figure 1, about what percent of the dust was still in the air after 20 minutes with the fan running? | 72% | 36% | 60% | 85% | The curve for the fan reads 72% at 20 minutes.
Find a relationship | According to Table 1, when the diameter of a particle doubles, its falling speed becomes: | 4 times as great | 2 times as great | 8 times as great | half as great | 0.3 × 4 = 1.2 and 1.2 × 4 = 4.8, so each doubling of the diameter multiplies the speed by 4.
Extend a trend | Based on Table 1, what falling speed would be expected for a particle 80 µm in diameter? | 19.2 cm/s | 9.6 cm/s | 14.4 cm/s | 38.4 cm/s | Doubling the diameter from 40 to 80 µm multiplies the speed by 4, and 4.8 × 4 = 19.2.
Apply data | About how long would a 10 µm particle take to fall 3 meters in calm air? | 1,000 s | 90 s | 10 s | 100 s | 3 m is 300 cm. At 0.3 cm/s it takes 300 ÷ 0.3 = 1,000 s.
Analyze a graph | In calm air, about how long did it take for the amount of dust in the air to fall from 100% to 36%? | 20 min | 10 min | 30 min | 40 min | The curve for calm air reads 36% at 20 minutes.
Explain a result | Which statement best explains the difference between the two curves in Figure 1? | Moving air lifts particles and keeps them from settling. | Moving air makes the particles heavier. | The fan added new dust to the room. | Dust falls faster when the air is moving. | More dust stayed in the air with the fan on, because currents push particles upward and mix them through the room.
Predict a result | The dust from Study 1 was collected from the air after 40 minutes in calm air. Compared with the dust that was released, the collected dust would most likely have: | a smaller average diameter | a larger average diameter | the same average diameter | no particles smaller than 20 µm | Larger particles fall faster, so they settle first and mostly small ones remain in the air.
## flight | Launch angle and distance
A machine launched a small, heavy ball at two speeds and several angles above level ground. The horizontal distance before landing is shown in Figure 1. Then a foam ball of the same size was launched at 15 m/s (Table 1). Air resistance affects the light foam ball much more than the heavy ball.
T Table 1 · Foam ball launched at 15 m/s; Launch angle (degrees)~Distance (m); 15~9.6; 30~14.1; 45~13.8; 60~10.5; 75~5.4
Read a graph | According to Figure 1, which launch angle gave the greatest distance for the heavy ball? | 45° at both speeds | 30° at both speeds | 60° at both speeds | 45° at 10 m/s and 60° at 15 m/s | Both curves reach their highest point at 45°.
Find a pattern | Which pair of launch angles gave the heavy ball the same distance at 15 m/s? | 30° and 60° | 15° and 45° | 30° and 45° | 45° and 75° | The curve is symmetric about 45°, so 30° and 60° both gave about 20 m.
Compare results | At 45° and 15 m/s, about how much farther did the heavy ball travel than the foam ball? | 9 m | 14 m | 4 m | 23 m | The heavy ball traveled about 23 m and the foam ball 13.8 m, a difference of about 9 m.
Interpret a table | How did air resistance change the launch angle that gave the greatest distance? | It made the best angle smaller. | It made the best angle larger. | It did not change the best angle. | It made every angle give the same distance. | In Table 1 the greatest distance is at 30°, while the heavy ball went farthest at 45°.
Find a relationship | When the launch speed of the heavy ball increased from 10 to 15 m/s, its distance at each angle became about: | 2.25 times as great | 1.5 times as great | 3 times as great | 5 times as great | At 45° the distance rose from about 10.2 to 23 m. That ratio is about 2.25, which is 1.5².
Predict a result | If the heavy ball were launched at 20 m/s and 45°, its distance would most likely be about: | 41 m | 20 m | 31 m | 23 m | Distance grows with the square of the speed. Doubling the speed from 10 to 20 m/s makes 10.2 m about 4 times as great.
Experimental design | Why were the two balls made the same size? | So that any difference in distance was not caused by size | So that both balls would have the same mass | So that air resistance would not act on either ball | So that both balls would be launched at the same angle | Air resistance also depends on size. Keeping the size the same means that the difference comes from the mass of the balls.
## wheels | Carts on ramps
In Experiment 1, a cart was released from rest on ramps tilted at 5° and 10°, and its speed was recorded for 4 seconds (Figure 1). In Experiment 2, the cart left a ramp at 1.5 m/s and rolled onto one of three level surfaces, where it slowed to a stop (Table 1).
T Table 1 · Cart starting at 1.5 m/s; Surface~Distance rolled (m); Tile~6.0; Wood~4.5; Carpet~1.5
Read a graph | According to Figure 1, how fast was the cart moving after 3 seconds on the 10° ramp? | 3.6 m/s | 1.8 m/s | 1.2 m/s | 4.8 m/s | The line for 10° reads 3.6 m/s at 3 seconds.
Calculate a rate | What was the acceleration of the cart on the 5° ramp? | 0.6 m/s² | 1.2 m/s² | 2.4 m/s² | 0.15 m/s² | Its speed increased by 2.4 m/s in 4 seconds, and 2.4 ÷ 4 = 0.6.
Interpolate | What speed would the cart most likely have after 4 seconds on a ramp tilted at 7.5°? | 3.6 m/s | 2.4 m/s | 4.8 m/s | 7.2 m/s | The speeds at 5° and 10° were 2.4 and 4.8 m/s. Halfway between them is 3.6 m/s.
Apply a graph | About how far did the cart travel in the first 4 seconds on the 10° ramp? | 9.6 m | 4.8 m | 19.2 m | 1.2 m | Its average speed was half of 4.8, or 2.4 m/s. In 4 seconds it traveled 2.4 × 4 = 9.6 m.
Interpret a table | Which list places the surfaces in order from least to greatest friction? | Tile, wood, carpet | Carpet, wood, tile | Wood, tile, carpet | Tile, carpet, wood | More friction stops the cart sooner. It rolled 6.0 m on tile, 4.5 m on wood and 1.5 m on carpet.
Experimental design | Why was it important that the cart had the same speed when it reached each surface in Experiment 2? | So that differences in distance were caused by the surfaces | So that the cart would stop at the same place each time | So that the cart would not speed up on the ramp | So that friction would be the same on every surface | A faster cart would roll farther on any surface, so the starting speed must be the same for a fair test.
Combine data | A cart rolls down the 5° ramp from rest and then onto level wood when its speed is 1.5 m/s. About how long was it on the ramp? | 2.5 s | 1.25 s | 0.9 s | 4.0 s | On the 5° ramp the speed rises 0.6 m/s each second, so it reaches 1.5 m/s after 1.5 ÷ 0.6 = 2.5 s.
## ink | Separating ink
In paper chromatography, a drop of ink is placed near the bottom of a strip of paper, and the end is dipped in a solvent. The solvent climbs the paper and carries the dyes at different rates. In Experiment 1, students recorded how far the solvent climbed on two papers (Figure 1). In Experiment 2, they used Paper P and measured each dye when the solvent had climbed 10.0 cm (Table 1). The Rf value of a dye is its distance divided by the distance climbed by the solvent. Ink X left two spots, at 8.0 cm and 2.5 cm.
T Table 1 · Solvent climbed 10.0 cm; Dye~Distance (cm); Red~8.0; Blue~5.0; Yellow~2.5
Read a graph | According to Figure 1, about how long did the solvent take to climb 8 cm on Paper P? | 16 min | 8 min | 25 min | 4 min | The curve for Paper P reaches 8 cm at 16 minutes.
Interpret data | Which dyes did Ink X most likely contain? | Red and yellow | Red and blue | Blue and yellow | Red, blue and yellow | Its spots at 8.0 cm and 2.5 cm match the distances of the red and yellow dyes.
Apply data | How far would the blue dye be expected to travel if the solvent climbed only 6.0 cm? | 3.0 cm | 5.0 cm | 1.0 cm | 6.0 cm | The Rf value of blue is 5.0 ÷ 10.0 = 0.50, and 0.50 × 6.0 = 3.0 cm.
Describe a trend | Which statement describes how the solvent climbed Paper P? | It climbed more and more slowly. | It climbed at a constant rate. | It climbed more and more quickly. | It stopped after 9 minutes. | It climbed 4 cm in the first 4 minutes but needed 9 more minutes to go from 8 to 10 cm.
Combine data | The experiment in Table 1 most likely lasted about how long? | 25 min | 10 min | 16 min | 50 min | The solvent climbed 10.0 cm on Paper P. Figure 1 shows that this takes 25 minutes.
Explain a result | Red dye has a greater Rf value than yellow dye. What is the most likely reason? | Red dye is held less strongly by the paper. | Red dye was placed higher on the paper. | Red dye is darker than yellow dye. | Red dye was added after the yellow dye. | A dye that is held weakly by the paper spends more time moving with the solvent, so it travels farther.
Experimental design | Why should the starting line on the paper be drawn in pencil rather than in ink? | Ink could dissolve in the solvent and add its own spots. | Pencil makes the solvent climb faster. | Ink would stop the solvent at the line. | Pencil makes the dyes easier to see. | A pen line contains dyes that the solvent could carry up the paper, which would confuse the results.
## fuel | Heat from burning alcohols
In Experiment 1, students burned three alcohols under a can that held 100 g of water at 20°C and recorded the temperature of the water as fuel was used (Figure 1). A reference book lists the heat released when each alcohol burns completely (Table 1).
T Table 1 · Heat released; Alcohol~Carbon atoms in a molecule~Heat (kJ per g); Methanol~1~22.7; Ethanol~2~29.7; Propanol~3~33.6; Butanol~4~36.1
Read a graph | According to Figure 1, what was the temperature of the water after 2 g of ethanol had burned? | 34°C | 31°C | 36°C | 27°C | The line for ethanol reads 34°C at 2 g.
Find a relationship | According to Table 1, as the number of carbon atoms increases, the heat released per gram: | increases by smaller and smaller amounts | increases by the same amount each time | decreases by smaller and smaller amounts | increases by larger and larger amounts | The increases are 7.0, 3.9 and 2.5 kJ per gram.
Extend a trend | Pentanol has 5 carbon atoms in a molecule. About how much heat would it be expected to release? | 37.8 kJ per g | 36.1 kJ per g | 43.1 kJ per g | 33.0 kJ per g | The increases shrink from 7.0 to 3.9 to 2.5, so the next should be a little less than 2.5: about 36.1 + 1.7.
Predict a result | If butanol had been tested in Experiment 1, its line in Figure 1 would most likely have been: | slightly above the line for propanol | between the lines for ethanol and propanol | below the line for methanol | the same as the line for ethanol | Butanol releases slightly more heat per gram than propanol, so it should heat the water slightly more.
Apply data | How much heat is released when 2 g of methanol burns completely? | 45.4 kJ | 22.7 kJ | 11.4 kJ | 59.4 kJ | Table 1 lists 22.7 kJ per gram, and 2 × 22.7 = 45.4 kJ.
Explain a result | The water gained less heat than Table 1 predicts for every fuel. Which is the most likely reason? | Some of the heat warmed the can and the air. | The fuels released more heat than expected. | The water was cooler than 20°C at the start. | The can held 100 g of water in each trial. | In an open setup much of the heat escapes to the surroundings, so the water receives only part of it.
Experimental design | Why did the students use the same mass of water in each trial? | A smaller mass of water would warm more for the same heat. | Water releases heat when it is warmed. | A larger mass of water makes the fuel burn faster. | The mass of water changes the heat that the fuel releases. | The temperature change depends on the mass of water, so the mass must be the same for a fair comparison of fuels.
## bubble | Yeast and temperature
Yeast cells break down sugar and release carbon dioxide gas. In Experiment 1, flasks with equal amounts of yeast and sugar water were kept at 20, 35 or 50°C, and the volume of gas was recorded (Figure 1). In Experiment 2, all flasks were kept at 35°C and the sugar concentration was changed (Table 1).
T Table 1 · Flasks at 35°C; Sugar (g/L)~Rate of gas production (mL/min); 0~0.0; 10~0.9; 20~1.7; 40~1.8; 80~1.8
Read a graph | According to Figure 1, which flask had produced the most gas after 5 minutes? | The flask at 50°C | The flask at 35°C | The flask at 20°C | The flasks at 35°C and 50°C were equal. | At 5 minutes the volumes were 9 mL at 50°C, 8 mL at 35°C and 2 mL at 20°C.
Explain a result | Which statement best explains the curve for 50°C? | The heat gradually damaged the enzymes of the yeast. | The yeast needed time to warm up before making gas. | The yeast grew fastest at the end of the experiment. | The gas turned back into sugar after 10 minutes. | Gas production was fast at first and then stopped, which fits enzymes that work quickly but lose their shape at high temperature.
Combine data | What sugar concentration was most likely used in Experiment 1? | 20 g/L | 0 g/L | 10 g/L | 80 g/L | At 35°C the yeast made 34 mL in 20 minutes, or 1.7 mL/min. Table 1 lists that rate at 20 g/L.
Interpret a table | Why did the rate in Table 1 change very little above 20 g/L? | The enzymes were already working as fast as they could. | There was too little sugar for the yeast to use. | The flasks became too hot for the yeast. | The gas could no longer leave the flasks. | When nearly every enzyme is busy, adding more sugar cannot speed up the reaction.
Predict a result | At 35°C and 60 g/L of sugar, how much gas would be expected in 10 minutes? | 18 mL | 1.8 mL | 9 mL | 36 mL | The rate is 1.8 mL/min at both 40 and 80 g/L, so 10 minutes should give about 18 mL.
Extend a trend | If the flask at 20°C kept producing gas at the rate it had from 10 to 20 minutes, about how much gas would it have made by 30 minutes? | 17 mL | 11 mL | 14 mL | 22 mL | It made 6 mL between 10 and 20 minutes, from 5 to 11 mL. Another 10 minutes would add about 6 mL.
Experimental design | Which flask would best show that the gas came from the yeast? | One with sugar water but no yeast, at 35°C | One with twice as much yeast, at 35°C | One with yeast and sugar water, at 65°C | One with yeast and 40 g/L of sugar, at 20°C | If a flask that lacks only the yeast makes no gas, then the yeast must be the source of it.
## beetles | Beetles in flour
Flour beetles live in and eat flour. In Study 1, 10 beetles were placed in jars with 10, 20 or 40 g of flour, which was replaced every week, and the beetles were counted for 16 weeks (Figure 1). In Study 2, equal numbers of two species, T and C, were placed in the same jar at three temperatures until only one species was left (Table 1).
T Table 1 · 20 trials at each temperature; Temperature (°C)~Trials won by T~Trials won by C; 24~2~18; 29~13~7; 34~20~0
Read a graph | According to Figure 1, how many beetles were in the jar with 20 g of flour at week 8? | 110 | 45 | 70 | 130 | The curve for 20 g reads 110 at week 8.
Interpret a graph | Which jar had reached a nearly constant number of beetles by week 12? | The jar with 10 g of flour only | The jar with 40 g of flour only | All three jars | None of the jars | The 10 g jar had 75 beetles at weeks 12 and 16. The other two jars were still growing.
Interpolate | About how many beetles would a jar with 30 g of flour hold at week 16? | 225 | 150 | 175 | 295 | The final numbers were about 7.5 beetles for each gram of flour: 75, 150 and 295. For 30 g that gives about 225.
Explain a result | During the first 4 weeks the three jars had nearly the same number of beetles. What is the most likely reason? | Food and space were not yet limiting in any jar. | No beetles were born during the first 4 weeks. | The flour was not replaced until week 4. | The jars with more flour had more deaths. | Few beetles were present, so even 10 g of flour was enough. The amount of flour mattered only when the jars became crowded.
Read a table | At 29°C, in what percent of the trials did species T win? | 65% | 13% | 35% | 87% | Species T won 13 of 20 trials, and 13 ÷ 20 = 65%.
Combine data | Which conclusion is supported by Study 2? | The species that wins depends on the temperature. | Species T always wins when food is limited. | Species C grows only at temperatures below 24°C. | Both species can live together at 34°C. | Species C won most trials at 24°C, and species T won most at 29°C and all of them at 34°C.
Predict a result | If 20 trials were done at 26°C, how many would species T be expected to win? | Between 2 and 13 | Fewer than 2 | Between 13 and 20 | All 20 | 26°C lies between 24°C, where T won 2 trials, and 29°C, where it won 13.
## osmosis | Water in vegetable cells
Students cut equal cores of potato and carrot, weighed them, left them in sucrose solutions for 80 minutes and weighed them again. The percent change in mass is shown in Figure 1. In a second experiment, potato cores in pure water were weighed at several times (Table 1).
T Table 1 · Potato in pure water; Time (min)~Change in mass (%); 10~6; 20~11; 40~17; 60~19.5; 80~20
Read a graph | According to Figure 1, what was the change in mass of the carrot cores in the 0.4 M solution? | +7% | −4% | +16% | −3% | The line for carrot reads +7% at 0.4 M.
Interpret a graph | At about which concentration would a potato core neither gain nor lose mass? | 0.34 M | 0.20 M | 0.54 M | 0.60 M | The potato line crosses 0% between 0.2 M (+9%) and 0.4 M (−4%), closer to 0.4 M.
Compare results | What do the results suggest about the cells of the two vegetables? | Carrot cells contain a more concentrated solution than potato cells. | Potato cells contain a more concentrated solution than carrot cells. | The cells contain solutions of the same concentration. | Neither vegetable lets water pass through its membranes. | The carrot line crosses 0% at a higher concentration, about 0.54 M, so a stronger solution is needed to balance its cells.
Explain a result | Why did potato cores lose mass in the 0.8 M solution? | Water moved out of the cells toward the more concentrated solution. | Sucrose moved out of the cells into the solution. | Water moved into the cells from the solution. | The cells used up their stored starch. | Water moves by osmosis toward the higher solute concentration, which was outside the cells.
Analyze a table | According to Table 1, during which period did the potato cores gain mass fastest? | 0 to 10 min | 10 to 20 min | 20 to 40 min | 60 to 80 min | They gained 6% in the first 10 minutes and 5% in the next 10. Later gains were slower.
Evaluate a method | Based on Table 1, was 80 minutes long enough for the first experiment? | Yes, because the mass was changing very little by then. | Yes, because the cores began to lose mass after 80 minutes. | No, because the mass was still rising as fast as at the start. | No, because the cores had not yet gained any mass. | The change was only 0.5% between 60 and 80 minutes, so the cores had nearly finished gaining water.
Apply data | A potato core with a mass of 5.0 g is placed in pure water for 80 minutes. What will its mass be, according to Figure 1 and Table 1? | 6.0 g | 5.2 g | 7.0 g | 4.0 g | A gain of 20% of 5.0 g is 1.0 g, so the final mass is 6.0 g.
## battery | How long batteries last
Two brands of battery were connected to identical lamps at 20°C, and the voltage of each was recorded (Figure 1). A lamp goes out when the voltage falls below 0.9 V. In a second test, new Brand A batteries were used at four temperatures, and the time until the lamp went out was recorded (Table 1).
T Table 1 · Brand A; Temperature (°C)~Time until lamp went out (h); −10~3.1; 0~5.0; 20~8.3; 40~8.9
Read a graph | According to Figure 1, what was the voltage of the Brand B battery after 6 hours? | 0.8 V | 1.2 V | 1.0 V | 0.3 V | The curve for Brand B reads 0.8 V at 6 hours.
Interpret a graph | About how long did the lamp connected to the Brand B battery stay on? | Between 4 and 6 hours | Between 2 and 4 hours | Between 6 and 8 hours | Between 8 and 10 hours | The voltage of Brand B passes 0.9 V between 4 hours (1.15 V) and 6 hours (0.8 V).
Interpret a table | How did the time until the lamp went out change as temperature increased? | It increased, but less at higher temperatures. | It increased by the same amount for each degree. | It decreased, but less at higher temperatures. | It increased and then decreased. | The time rose from 3.1 to 5.0 to 8.3 hours, and then only to 8.9 hours.
Interpolate | At 10°C, a Brand A battery would most likely keep the lamp on for about: | 6.7 hours | 4.0 hours | 5.0 hours | 8.6 hours | 10°C lies halfway between 0°C (5.0 h) and 20°C (8.3 h), so the time should be between them.
Combine data | At what temperature in Table 1 does Brand A last about as long as Brand B does at 20°C? | 0°C | −10°C | 20°C | 40°C | Brand B reaches 0.9 V a little after 5 hours in Figure 1. Brand A lasts 5.0 hours at 0°C.
Apply data | An emergency lamp must stay on for at least 8 hours in a room at 20°C. Which battery should be used? | Brand A, because it stays above 0.9 V for about 8.3 hours | Brand B, because it starts at the same voltage as Brand A | Either brand, because both start at 1.5 V | Neither brand, because both fall below 0.9 V within 6 hours | At 20°C Brand A lasts 8.3 hours, while Brand B falls below 0.9 V before 6 hours.
Explain a result | Batteries produce current by a chemical reaction. Which statement best explains the result at −10°C? | The reaction is slower when the battery is cold. | The reaction uses up its chemicals faster in the cold. | Cold batteries start with more chemical energy. | The lamp needs less energy in the cold. | Particles react more slowly at low temperature, so a cold battery cannot keep its voltage up for as long.
## frost | Snow and frozen ground
Figure 1 shows the temperature of the soil at several depths on the same winter day at two sites, one with bare ground and one covered by snow. Table 1 shows the depth of frozen soil found under different depths of snow at other sites in the region. Soil is frozen where its temperature is below 0°C.
T Table 1 · Frozen soil; Snow depth (cm)~Depth of frozen soil (cm); 0~50; 10~36; 20~24; 40~8
Read a graph | According to Figure 1, what was the soil temperature 20 cm below the surface at the bare site? | −5°C | −10°C | 0°C | −1°C | The line for bare ground reads −5°C at a depth of 20 cm.
Interpret a graph | How deep was the frozen soil at the snow-covered site in Figure 1? | 20 cm | 40 cm | 50 cm | 0 cm | The line for the snow-covered site reaches 0°C at 20 cm. Below that the soil is above freezing.
Combine data | Based on Table 1, about how deep was the snow at the snow-covered site in Figure 1? | A little more than 20 cm | Less than 10 cm | About 15 cm | More than 40 cm | The soil there was frozen to 20 cm. Table 1 shows 24 cm of frozen soil under 20 cm of snow and 8 cm under 40 cm of snow.
Compare results | How did the difference in temperature between the two sites change with depth? | It became smaller. | It became larger. | It stayed the same. | It became larger and then smaller. | The sites differed by 8°C at the surface but by only 0.5°C at 80 cm.
Interpolate | About how deep would the soil be frozen under 30 cm of snow? | 16 cm | 5 cm | 24 cm | 36 cm | 30 cm of snow is halfway between 20 cm (24 cm frozen) and 40 cm (8 cm frozen).
Explain a result | Which property of snow best explains the data? | It holds trapped air, which slows the loss of heat from the soil. | It is colder than the air, so it cools the soil. | It gives off heat as it becomes deeper. | It reflects sunlight onto the bare ground. | Trapped air conducts heat poorly, so soil under snow keeps more of its heat.
Apply data | Water pipes in the region must be placed below the frozen soil, even in winters without snow. What is the shallowest suitable depth listed? | 60 cm | 25 cm | 40 cm | 100 cm | Bare soil froze to a depth of 50 cm, so 60 cm is the smallest listed depth that is always below the frozen soil.
## sound | Sound in open and closed spaces
Figure 1 shows the loudness of the same speaker at several distances, measured in an open field and in a large hall. Loudness is in decibels (dB). Table 1 shows the fraction of sound that three wall coverings absorb at three pitches.
T Table 1 · Fraction of sound absorbed; Covering~125 Hz~500 Hz~2,000 Hz; Brick~0.03~0.03~0.05; Carpet~0.05~0.15~0.55; Heavy curtain~0.07~0.45~0.70
Read a graph | According to Figure 1, how loud was the speaker at 8 m in the open field? | 72 dB | 78 dB | 81 dB | 66 dB | The curve for the open field reads 72 dB at 8 m.
Find a pattern | In the open field, each time the distance doubled, the loudness: | fell by 6 dB | fell by half | fell by 3 dB | fell by 12 dB | The values at 1, 2, 4, 8 and 16 m are 90, 84, 78, 72 and 66 dB.
Extend a trend | How loud would the speaker be expected to be at 32 m in the open field? | 60 dB | 33 dB | 63 dB | 66 dB | One more doubling of the distance, from 16 to 32 m, lowers the loudness by another 6 dB.
Explain a result | Which explanation best accounts for the difference between the two curves? | In the hall, sound that reflects from the walls adds to the direct sound. | In the hall, the walls absorb all of the sound that reaches them. | In the open field, the ground makes the speaker louder. | In the open field, sound travels faster than in the hall. | The hall stayed louder far from the speaker because reflected sound reaches the listener as well.
Read a table | At which pitch is the difference between carpet and a heavy curtain greatest? | 500 Hz | 125 Hz | 2,000 Hz | It is the same at all three pitches. | The differences are 0.02, 0.30 and 0.15.
Combine data | The brick walls of the hall are covered with heavy curtains. How would the hall curve for a 2,000 Hz sound most likely change? | It would move closer to the open field curve. | It would move farther above the open field curve. | It would not change at any distance. | It would rise as the distance increased. | Curtains absorb 0.70 of the sound at 2,000 Hz, compared with 0.05 for brick. Less sound is reflected, so the hall behaves more like an open field.
Evaluate a claim | An engineer claims that carpet is a good way to reduce low-pitched noise. Is this supported by Table 1? | No, because carpet absorbs only 0.05 of the sound at 125 Hz | No, because carpet absorbs less than brick at 125 Hz | Yes, because carpet absorbs 0.55 of the sound at 2,000 Hz | Yes, because carpet absorbs more than a heavy curtain at 125 Hz | The lowest pitch in the table is 125 Hz, where carpet absorbs very little of the sound.
## bark | Reading tree rings
Each year a tree adds one ring of wood. Figure 1 shows the average ring width in two groups of trees of the same species, one in a wet valley and one on a dry, rocky ridge. Table 1 shows the rainfall in the region during the same years.
T Table 1 · Rainfall; Year~Rainfall (mm); 2001~610; 2002~680; 2003~310; 2004~520; 2005~740; 2006~240; 2007~630; 2008~700
Read a graph | According to Figure 1, in which year were the rings of the ridge trees widest? | 2005 | 2002 | 2006 | 2008 | The line for the ridge is highest, at 1.9 mm, in 2005.
Combine data | Which relationship do Figure 1 and Table 1 show? | Rings were wider in years with more rainfall. | Rings were wider in years with less rainfall. | Rings became wider each year whatever the rainfall. | Ring width was not related to rainfall. | The narrowest rings formed in the driest years, 2003 and 2006, and the widest in the wettest year, 2005.
Compare results | In the dry years 2003 and 2006, how did the two groups compare? | Growth fell more, as a percent of the 2005 width, on the ridge. | Growth fell more, as a percent of the 2005 width, in the valley. | Growth fell by the same percent in both places. | Growth increased on the ridge and fell in the valley. | In 2006 the ridge rings were 0.3 mm, about 16% of 1.9 mm. The valley rings were 1.0 mm, about 42% of 2.4 mm.
Explain a result | Which explanation best accounts for the wider rings in the valley? | Valley soil holds more water for the trees to use. | Valley trees are older than ridge trees. | The ridge receives more sunlight, which slows growth. | Valley trees belong to a species that grows faster. | The valley is wet and the ridge is dry and rocky. The trees are the same species, so water in the soil is the likely cause.
Predict a result | If 420 mm of rain fell in a year, what ring width would be expected in the valley? | About 1.5 mm | About 0.8 mm | About 2.2 mm | About 2.6 mm | Valley rings were 1.2 mm in a year with 310 mm of rain and 1.8 mm in a year with 520 mm. 420 mm lies between them.
Evaluate a method | A scientist wants to find dry years long before records began. Which trees would show them most clearly? | Old trees on dry ridges | Old trees in wet valleys | Young trees on dry ridges | Young trees in wet valleys | Rings on the ridge changed most between wet and dry years, and only old trees contain rings from long ago.
Calculate | What was the total width of wood added to the radius of the valley trees from 2005 to 2008? | 7.8 mm | 5.5 mm | 2.0 mm | 15.0 mm | The valley rings were 2.4, 1.0, 2.1 and 2.3 mm wide, which add to 7.8 mm.
## cloud | Where clouds begin
As air rises it cools. When its temperature falls to the dew point, water vapor condenses and a cloud forms. Figure 1 shows the temperature and dew point of a mass of air as it rose on one day. Table 1 shows the temperature and dew point at the ground on four other days, with the height of the bottom of the clouds, called the cloud base.
T Table 1 · Cloud base on four days; Temperature at ground (°C)~Dew point at ground (°C)~Cloud base (km); 26~18~1.0; 32~8~3.0; 22~20~0.25; 28~16~1.5
Read a graph | According to Figure 1, what was the temperature of the air at a height of 1 km? | 20°C | 12°C | 10°C | 30°C | The temperature line reads 20°C at 1 km.
Interpret a graph | At what height did a cloud begin to form on the day shown in Figure 1? | 2 km | 1 km | 3 km | 4 km | The temperature first equals the dew point at 2 km, where both are 10°C.
Calculate a rate | How fast did the temperature of the rising air fall below the cloud base in Figure 1? | 10°C per km | 6°C per km | 2°C per km | 20°C per km | It fell from 30°C at the ground to 10°C at 2 km, which is 20°C in 2 km.
Find a pattern | According to Table 1, the cloud base is higher when: | the difference between temperature and dew point is greater | the difference between temperature and dew point is smaller | the dew point is higher, whatever the temperature | the temperature and dew point are both 20°C or more | The differences are 8, 24, 2 and 12°C, and the cloud bases are 1.0, 3.0, 0.25 and 1.5 km.
Predict a result | On a day when the ground temperature is 30°C and the dew point is 10°C, the cloud base would most likely be at: | 2.5 km | 1.0 km | 1.5 km | 4.0 km | The cloud base rises 1 km for each 8°C of difference. A difference of 20°C gives 20 ÷ 8 = 2.5 km.
Explain a result | Above the cloud base in Figure 1, the air cooled more slowly as it rose. Which is the most likely reason? | Water vapor releases heat when it condenses. | Water vapor absorbs heat when it condenses. | The air stops rising inside a cloud. | The air loses all of its water at the cloud base. | Condensation gives off heat, which partly makes up for the cooling caused by the rise.
Apply data | What would most likely be seen on a morning when the temperature and dew point at the ground are both 9°C? | Fog at the ground | Clouds with a base at 1 km | Clouds with a base at 3 km | A clear sky with very dry air | When the two are equal at the ground, water condenses there, and a cloud at the ground is called fog.
## stars | Stars that pulse
Some stars, called Cepheids, grow brighter and dimmer in a regular cycle. The time for one full cycle is the period. Figure 1 shows the brightness of two Cepheids, X and Y, as seen from Earth. Table 1 shows how the period is related to luminosity, which is the total light that a star gives off. The brightness that we see also depends on how far away the star is.
T Table 1 · Cepheid stars; Period (days)~Luminosity (Sun = 1); 3~900; 5~1,600; 10~3,300; 30~10,500
Read a graph | According to Figure 1, what is the period of Star X? | 5 days | 2 days | 10 days | 15 days | Star X is brightest at days 1, 6, 11 and 16, so each cycle takes 5 days.
Combine data | About what is the luminosity of Star Y? | 3,300 times that of the Sun | 900 times that of the Sun | 1,600 times that of the Sun | 10,500 times that of the Sun | Star Y is brightest at days 3 and 13, a period of 10 days. Table 1 lists 3,300 for that period.
Infer | Star Y gives off more light than Star X, but it looks dimmer from Earth. What is the most likely reason? | Star Y is farther from Earth. | Star Y is closer to Earth. | Star Y has a shorter period. | Star Y is brightest when Star X is dimmest. | A star with a greater luminosity can look dimmer only if it is farther away, or if something blocks its light.
Find a relationship | According to Table 1, as the period of a Cepheid increases, its luminosity: | increases | decreases | increases and then decreases | stays about the same | The luminosity rises from 900 to 10,500 as the period rises from 3 to 30 days.
Extend a graph | On which day after day 16 will Star X next be at its brightest? | Day 21 | Day 18 | Day 26 | Day 31 | Its period is 5 days, so the next peak comes at 16 + 5 = 21 days.
Interpolate | A Cepheid has a period of 7 days. Its luminosity is most likely: | between 1,600 and 3,300 | less than 900 | between 900 and 1,600 | more than 3,300 | A period of 7 days lies between 5 and 10 days in Table 1.
Evaluate a method | Two Cepheids have the same period, but one looks much dimmer. What could an astronomer find from this? | Which of the two is farther away | Which of the two has the greater luminosity | Which of the two gives off more light | Which of the two completes a cycle sooner | Stars with the same period have the same luminosity, so the dimmer one must be farther away.
## shore | Waves and beaches
Figure 1 shows how the height of ocean waves changes with the length of time that the wind blows, for two wind speeds. Table 1 shows the average size of the sand or gravel on several beaches and the slope of each beach.
T Table 1 · Four beaches; Beach~Grain size (mm)~Slope (degrees); 1~0.2~2; 2~0.5~5; 3~1.0~8; 4~4.0~14
Read a graph | According to Figure 1, about how high were the waves after a 15 m/s wind had blown for 12 hours? | 3.0 m | 1.6 m | 2.2 m | 4.0 m | The curve for 15 m/s reads 3.0 m at 12 hours.
Interpret a graph | Which statement describes the waves made by the 10 m/s wind? | They grew quickly at first and then stopped growing. | They grew at the same rate for 30 hours. | They grew slowly at first and then quickly. | They reached the same height as waves made by the 15 m/s wind. | The height rose to 1.6 m in 12 hours but was about 2.0 m at both 24 and 30 hours.
Find a pattern | According to Table 1, beaches made of larger grains: | are steeper | are flatter | have the same slope as other beaches | have waves of greater height | The slope rises from 2° to 14° as the grain size rises from 0.2 to 4.0 mm.
Predict a result | A beach has an average grain size of 2.0 mm. Its slope is most likely: | between 8° and 14° | less than 5° | between 5° and 8° | more than 14° | A grain size of 2.0 mm lies between those of Beach 3 (1.0 mm) and Beach 4 (4.0 mm).
Apply data | A ship can work safely only when waves are lower than 2 m. In a 15 m/s wind that has just begun, for about how long can it work? | Between 6 and 7 hours | Between 1 and 2 hours | Between 12 and 14 hours | More than 24 hours | The curve for 15 m/s reads 1.8 m at 6 hours and passes 2 m soon after that.
Compare results | After 30 hours, about how many times as high as the waves of the 10 m/s wind were those of the 15 m/s wind? | 2.2 | 1.5 | 1.0 | 5.0 | The heights were about 4.4 m and 2.0 m, and 4.4 ÷ 2.0 = 2.2.
Explain a result | Waves that run up a beach carry grains upward, and the water that runs back carries them down. Why might coarse beaches be steeper? | Water sinks between large grains, so less runs back and carries them down. | Water cannot sink between large grains, so more runs back down. | Large grains are lighter than small ones and move more easily. | Large grains are found only where there are no waves. | When the returning water is weak, grains that were pushed up stay in place, and the beach becomes steeper.
`;

const lines = (
  x: [string, number, number, number],
  y: [string, number, number, number],
  series: [string, [number, number], [number, number][]][],
  smooth = false,
) =>
  graph("", [x[1], x[2], x[3]], [y[1], y[2], y[3]], series, {
    xLabel: x[0],
    yLabel: y[0],
    smooth,
    caption: "Figure 1",
  }).figure;

/** Brightness of a star that rises to a peak and fades in each cycle. */
const pulse = (first: number, period: number, low: number, high: number) =>
  Array.from({ length: 81 }, (_, i): [number, number] => {
    const day = i / 4;
    const wave = (1 + Math.cos((2 * Math.PI * (day - first)) / period)) / 2;
    return [day, Number((low + (high - low) * wave).toFixed(3))];
  });

const FIGURES: Record<string, ReturnType<typeof lines>> = {
  rust: lines(
    ["Time (days)", 0, 20, 5],
    ["Mass lost (mg/cm²)", 0, 25, 5],
    [
      [
        "Bare",
        [11.2, 16.4],
        [
          [0, 0],
          [5, 6],
          [10, 12],
          [15, 18],
          [20, 24],
        ],
      ],
      [
        "Painted",
        [16.4, 10.4],
        [
          [0, 0],
          [5, 0],
          [10, 1],
          [15, 5],
          [20, 11],
        ],
      ],
      [
        "Zinc-coated",
        [15.4, 1.4],
        [
          [0, 0],
          [5, 1],
          [10, 2],
          [15, 3],
          [20, 4],
        ],
      ],
    ],
  ),
  germ: lines(
    ["Temperature (°C)", 0, 40, 5],
    ["Seeds sprouted (%)", 0, 100, 10],
    [
      [
        "Plant A",
        [9.5, 72],
        [
          [5, 10],
          [10, 35],
          [15, 70],
          [20, 90],
          [25, 85],
          [30, 40],
          [35, 5],
        ],
      ],
      [
        "Plant B",
        [32.6, 88],
        [
          [5, 0],
          [10, 5],
          [15, 20],
          [20, 50],
          [25, 80],
          [30, 95],
          [35, 70],
        ],
      ],
    ],
    true,
  ),
  evap: lines(
    ["Time (min)", 0, 60, 10],
    ["Water lost (g)", 0, 30, 3],
    [
      [
        "4 m/s",
        [35, 20.4],
        [
          [0, 0],
          [60, 27],
        ],
      ],
      [
        "2 m/s",
        [47, 12],
        [
          [0, 0],
          [60, 18],
        ],
      ],
      [
        "0 m/s",
        [47, 4.8],
        [
          [0, 0],
          [60, 9],
        ],
      ],
    ],
  ),
  shade: lines(
    ["Time (days)", 0, 30, 5],
    ["Stem height (cm)", 0, 28, 4],
    [
      [
        "10% light",
        [13.5, 21.5],
        [
          [0, 5],
          [10, 14],
          [20, 21],
          [30, 25],
        ],
      ],
      [
        "50% light",
        [23.5, 17.2],
        [
          [0, 5],
          [10, 11],
          [20, 17],
          [30, 23],
        ],
      ],
      [
        "100% light",
        [21, 10.6],
        [
          [0, 5],
          [10, 9],
          [20, 13],
          [30, 17],
        ],
      ],
    ],
  ),
  dust: lines(
    ["Time (min)", 0, 40, 10],
    ["Dust in the air (%)", 0, 100, 10],
    [
      [
        "Fan running",
        [22, 76],
        [
          [0, 100],
          [10, 85],
          [20, 72],
          [30, 61],
          [40, 52],
        ],
      ],
      [
        "Calm air",
        [22, 40],
        [
          [0, 100],
          [10, 60],
          [20, 36],
          [30, 22],
          [40, 13],
        ],
      ],
    ],
    true,
  ),
  flight: lines(
    ["Launch angle (degrees)", 0, 90, 15],
    ["Distance (m)", 0, 25, 5],
    [
      [
        "15 m/s",
        [62, 21],
        [
          [15, 11.5],
          [30, 19.9],
          [45, 23],
          [60, 19.9],
          [75, 11.5],
        ],
      ],
      [
        "10 m/s",
        [62, 10],
        [
          [15, 5.1],
          [30, 8.8],
          [45, 10.2],
          [60, 8.8],
          [75, 5.1],
        ],
      ],
    ],
    true,
  ),
  wheels: lines(
    ["Time (s)", 0, 4, 1],
    ["Speed (m/s)", 0, 5.4, 0.6],
    [
      [
        "10° ramp",
        [2.2, 3.6],
        [
          [0, 0],
          [4, 4.8],
        ],
      ],
      [
        "5° ramp",
        [2.9, 1.3],
        [
          [0, 0],
          [4, 2.4],
        ],
      ],
    ],
  ),
  ink: lines(
    ["Time (min)", 0, 30, 5],
    ["Distance climbed (cm)", 0, 12, 2],
    [
      [
        "Paper P",
        [16, 9.4],
        [
          [0, 0],
          [1, 2],
          [4, 4],
          [9, 6],
          [16, 8],
          [25, 10],
        ],
      ],
      [
        "Paper Q",
        [17, 4.2],
        [
          [0, 0],
          [1, 1.2],
          [4, 2.4],
          [9, 3.6],
          [16, 4.8],
          [25, 6],
        ],
      ],
    ],
    true,
  ),
  fuel: lines(
    ["Fuel burned (g)", 0, 4, 1],
    ["Water temperature (°C)", 16, 46, 2],
    [
      [
        "Propanol",
        [3.06, 43.6],
        [
          [0, 20],
          [3, 44],
        ],
      ],
      [
        "Ethanol",
        [3.06, 40.6],
        [
          [0, 20],
          [3, 41],
        ],
      ],
      [
        "Methanol",
        [3.06, 36.1],
        [
          [0, 20],
          [3, 36.5],
        ],
      ],
    ],
  ),
  bubble: lines(
    ["Time (min)", 0, 20, 5],
    ["Gas (mL)", 0, 36, 4],
    [
      [
        "35°C",
        [12.5, 25.5],
        [
          [0, 0],
          [5, 8],
          [10, 17],
          [15, 26],
          [20, 34],
        ],
      ],
      [
        "50°C",
        [15.5, 15.4],
        [
          [0, 0],
          [5, 9],
          [10, 13],
          [15, 14],
          [20, 14],
        ],
      ],
      [
        "20°C",
        [14, 5.4],
        [
          [0, 0],
          [5, 2],
          [10, 5],
          [15, 8],
          [20, 11],
        ],
      ],
    ],
    true,
  ),
  beetles: lines(
    ["Time (weeks)", 0, 16, 4],
    ["Number of beetles", 0, 300, 50],
    [
      [
        "40 g",
        [9, 215],
        [
          [0, 10],
          [4, 48],
          [8, 130],
          [12, 240],
          [16, 295],
        ],
      ],
      [
        "20 g",
        [13, 158],
        [
          [0, 10],
          [4, 45],
          [8, 110],
          [12, 142],
          [16, 150],
        ],
      ],
      [
        "10 g",
        [13, 84],
        [
          [0, 10],
          [4, 40],
          [8, 70],
          [12, 75],
          [16, 75],
        ],
      ],
    ],
    true,
  ),
  osmosis: lines(
    ["Sucrose concentration (M)", 0, 0.8, 0.1],
    ["Change in mass (%)", -20, 25, 5],
    [
      [
        "Carrot",
        [0.32, 13],
        [
          [0, 24],
          [0.2, 16],
          [0.4, 7],
          [0.6, -3],
          [0.8, -10],
        ],
      ],
      [
        "Potato",
        [0.29, -7.6],
        [
          [0, 20],
          [0.2, 9],
          [0.4, -4],
          [0.6, -14],
          [0.8, -19],
        ],
      ],
    ],
  ),
  battery: lines(
    ["Time (h)", 0, 10, 1],
    ["Voltage (V)", 0, 1.6, 0.2],
    [
      [
        "Brand A",
        [6.3, 1.26],
        [
          [0, 1.5],
          [2, 1.4],
          [4, 1.3],
          [6, 1.2],
          [8, 1.0],
          [10, 0.4],
        ],
      ],
      [
        "Brand B",
        [4.1, 0.7],
        [
          [0, 1.5],
          [2, 1.35],
          [4, 1.15],
          [6, 0.8],
          [8, 0.3],
          [10, 0],
        ],
      ],
    ],
  ),
  frost: lines(
    ["Depth below the surface (cm)", 0, 80, 10],
    ["Soil temperature (°C)", -10, 4, 2],
    [
      [
        "Snow-covered",
        [13, 1.9],
        [
          [0, -2],
          [20, 0],
          [40, 1.5],
          [60, 2.5],
          [80, 3.5],
        ],
      ],
      [
        "Bare",
        [26, -5],
        [
          [0, -10],
          [20, -5],
          [40, -1],
          [60, 1],
          [80, 3],
        ],
      ],
    ],
  ),
  sound: lines(
    ["Distance (m)", 0, 16, 2],
    ["Loudness (dB)", 60, 95, 5],
    [
      [
        "Hall",
        [11, 82.4],
        [
          [1, 90],
          [2, 86],
          [4, 83],
          [8, 81],
          [16, 80],
        ],
      ],
      [
        "Open field",
        [9.5, 72.4],
        [
          [1, 90],
          [2, 84],
          [4, 78],
          [8, 72],
          [16, 66],
        ],
      ],
    ],
    true,
  ),
  bark: lines(
    ["Year", 2001, 2008, 1],
    ["Ring width (mm)", 0, 2.6, 0.2],
    [
      [
        "Valley",
        [2003.1, 2.06],
        [
          [2001, 2],
          [2002, 2.2],
          [2003, 1.2],
          [2004, 1.8],
          [2005, 2.4],
          [2006, 1],
          [2007, 2.1],
          [2008, 2.3],
        ],
      ],
      [
        "Ridge",
        [2004.3, 0.9],
        [
          [2001, 1.4],
          [2002, 1.7],
          [2003, 0.5],
          [2004, 1.1],
          [2005, 1.9],
          [2006, 0.3],
          [2007, 1.5],
          [2008, 1.8],
        ],
      ],
    ],
  ),
  cloud: lines(
    ["Height (km)", 0, 4, 1],
    ["Temperature (°C)", -5, 30, 5],
    [
      [
        "Temperature",
        [0.85, 24],
        [
          [0, 30],
          [2, 10],
          [4, -2],
        ],
      ],
      [
        "Dew point",
        [0.25, 9.6],
        [
          [0, 14],
          [2, 10],
          [4, -2],
        ],
      ],
    ],
  ),
  stars: lines(
    ["Time (days)", 0, 20, 1],
    ["Brightness (units)", 0, 10, 1],
    [
      ["Star X", [1.6, 9.2], pulse(1, 5, 5, 9)],
      ["Star Y", [4.7, 4.1], pulse(3, 10, 1, 4)],
    ],
  ),
  shore: lines(
    ["Time wind has blown (h)", 0, 30, 6],
    ["Wave height (m)", 0, 5, 0.5],
    [
      [
        "15 m/s",
        [13, 3.7],
        [
          [0, 0],
          [6, 1.8],
          [12, 3],
          [18, 3.8],
          [24, 4.2],
          [30, 4.4],
        ],
      ],
      [
        "10 m/s",
        [13, 1.35],
        [
          [0, 0],
          [6, 1.1],
          [12, 1.6],
          [18, 1.9],
          [24, 2],
          [30, 2],
        ],
      ],
    ],
    true,
  ),
};

for (const figure of Object.values(FIGURES))
  if (figure.kind === "lines")
    for (const [i, series] of figure.series.entries()) {
      series.dash = i === 1;
      // Curves with a few measured points show them.
      if (series.points.length > 2 && series.points.length < 12) figure.dots = true;
    }

function parse(block: string): (kind: ActScienceGenerator["kind"]) => ActScienceGenerator {
  const [head = "", intro = "", table = "", ...rows] = block.trim().split("\n");
  const [id = "", title = ""] = head.split(" | ");
  const [caption = "", headers = "", ...cells] = table.replace(/^T /, "").split("; ");
  const questions = rows.map((row) => {
    const [skill = "", prompt = "", answer = "", a = "", b = "", c = "", explanation = ""] =
      row.split(" | ");
    return { skill, prompt, answer, wrong: [a, b, c] as [string, string, string], explanation };
  });
  return (kind) => ({
    id: `fig-${id}`,
    kind,
    make: () => ({
      passage: {
        id,
        title,
        paragraphs: [intro],
        figure: FIGURES[id]!,
        table: {
          caption,
          headers: headers.split("~"),
          rows: cells.map((row) => row.split("~")),
        },
      },
      questions: questions.map((question) => ({ ...question })),
    }),
  });
}

const STUDIES = new Map(
  SOURCE.split("\n## ")
    .slice(1)
    .map((block) => [block.slice(0, block.indexOf(" |")), parse(block)]),
);
export const ACT_SCIENCE_FIGURE_IDS = [...STUDIES.keys()];

/** Puts each investigation where the simulated study it replaces was. */
export const withFigureStudies = (generators: ActScienceGenerator[]): ActScienceGenerator[] =>
  generators.map((g) => STUDIES.get(g.id.replace(/^lab-/, ""))?.(g.kind) ?? g);
