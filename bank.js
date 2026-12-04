const bank=[];function add(t,s){for(let l of s.trim().split('\n')){let [q,a,b,c,e]=l.split('|');bank.push([t,q,[a,b,c],e])}}
add('Regulations',`Minimum remote pilot certificate age?|16|14|18|Part 107 requires a remote pilot applicant to be at least 16 years old.
Maximum small UAS takeoff weight?|Less than 55 lb|55 lb exactly|100 lb|Small UAS must weigh less than 55 pounds including everything onboard or attached.
Maximum normal groundspeed?|87 knots|100 knots|55 knots|Section 107.51 limits groundspeed to 87 knots (100 mph).
Normal maximum altitude away from structures?|400 ft AGL|400 ft MSL|500 ft AGL|The ordinary ceiling is 400 feet above ground level, not mean sea level.
Minimum flight visibility?|3 statute miles|1 statute mile|5 nautical miles|Flight visibility from the control station must be at least 3 statute miles.
Minimum distance below clouds?|500 ft|100 ft|1000 ft|Part 107 requires 500 feet below clouds and 2000 feet horizontally.
Minimum horizontal cloud clearance?|2000 ft|500 ft|1 mile|Maintain at least 2000 feet horizontally from clouds.
Recurrent training interval?|24 calendar months|12 months|36 months|Remote pilots must maintain aeronautical knowledge recency within 24 calendar months.
Who has final authority over flight?|Remote pilot in command|Visual observer|Property owner|The remote PIC is directly responsible and has final authority over the operation.
May a person manipulate controls without a certificate?|Yes under direct supervision with immediate takeover capability|Never|Yes without supervision|A noncertificated person may operate under direct supervision of a remote PIC able to immediately take control.
When must a qualifying accident be reported?|Within 10 calendar days|Within 30 days|Within 24 hours|Section 107.9 requires reporting qualifying accidents to FAA within 10 calendar days.
Property damage reporting threshold excluding the drone?|More than $500|Any damage|More than $5000|Report qualifying damage to property other than the small UAS when repair or fair market value as applicable exceeds $500.
Can a drone carry hazardous material under Part 107?|No|Yes below 400 ft|Yes with a visual observer|Section 107.36 prohibits carriage of hazardous material.
Who must yield to manned aircraft?|The drone|The manned aircraft|Only the faster aircraft|Small UAS must yield right of way to other aircraft.
Minimum anti-collision light visibility for night operations?|3 statute miles|1 statute mile|5 nautical miles|Night operations require appropriate training and anti-collision lighting visible for at least 3 statute miles, subject to permitted safety adjustments.
Can one person serve as PIC for two drones simultaneously under ordinary rules?|No|Yes if both are visible|Yes below 100 ft|Section 107.35 prohibits simultaneous operation roles for more than one small UAS without applicable relief.`);
add('Airspace',`Which airspace generally requires no prior ATC authorization under Part 107?|Class G|Class B|Class D|Class G is uncontrolled; other restrictions may still apply.
Which airspace surrounds many major airports?|Class B|Class G|Class A at ground level|Class B surrounds the busiest airports and requires authorization for Part 107 operations.
Class C is usually associated with what?|Airports with radar approach control and a tower|All rural airfields|Ocean areas only|Class C generally surrounds airports with operational towers and radar approach control meeting traffic criteria.
Dashed blue circle on a sectional usually indicates?|Class D boundary|Class G boundary|Restricted area|Dashed blue depicts Class D airspace.
Dashed magenta boundary generally indicates?|Class E beginning at surface|Class B|Class A|Dashed magenta depicts surface Class E airspace.
Faded magenta vignette generally indicates?|Class E beginning at 700 ft AGL on shaded side|Class D surface|Class E at 18000 ft|A magenta vignette commonly marks transition to Class E at 700 feet AGL.
What does MSL mean?|Mean sea level|Maximum safe limit|Measured surface level|MSL is elevation referenced to mean sea level; AGL is height above local ground.
Ground elevation 120 ft MSL and drone altitude 350 ft AGL: altitude MSL?|470 ft|230 ft|350 ft|Add ground elevation to height above ground: 120 + 350 = 470 ft MSL.
What does LAANC provide?|Airspace authorization where supported|Automatic waiver of all rules|Aircraft registration|LAANC facilitates controlled airspace authorization; it does not waive other rules.
Does a UAS facility map grid number itself authorize flight?|No|Yes|Only at night|Grid values inform authorization decisions, but are not authorization themselves.
What is a TFR?|Temporary flight restriction|Terrain flight reference|Tower frequency report|TFRs temporarily restrict flight in defined airspace; check current restrictions before flight.
What is a NOTAM?|Notice containing time-sensitive aeronautical information|A weather forecast only|A pilot certificate|NOTAMs communicate relevant changes or hazards to aviation operations.
What does a restricted area indicate?|Potentially hazardous activities with restrictions|Always unrestricted drone access|A public landing zone|Restricted areas may contain hazardous activity; permission is required when applicable.
Can property owner permission replace ATC authorization?|No|Yes|Only below 100 ft|Land access permission and airspace authorization are separate requirements.`);
add('Weather',`METAR wind 18012KT means?|Wind from south at 12 knots|Wind toward south at 12 knots|Wind from north at 18 knots|Wind direction is the direction from which wind blows, in degrees true in METARs.
METAR 3SM means?|3 statute miles visibility|3 nautical miles visibility|3000 ft ceiling|SM denotes statute miles of visibility.
METAR BKN025 means?|Broken clouds at 2500 ft AGL|Overcast at 250 ft|Broken clouds at 25000 ft|Cloud heights in METARs are hundreds of feet AGL.
METAR OVC008 means?|Overcast at 800 ft AGL|Clear at 800 ft|Overcast at 8000 ft|OVC means overcast and 008 represents 800 ft AGL.
Which cloud coverage constitutes a ceiling?|Lowest broken or overcast layer or vertical visibility|Any scattered layer|Any few clouds|A ceiling is the lowest BKN or OVC layer or vertical visibility into obscuration.
METAR 20/18 means?|Temperature 20 C dew point 18 C|Wind 20 gust 18|Visibility 20 miles|Temperature and dew point are given in Celsius.
Small temperature-dew point spread suggests?|Greater potential for fog or low clouds|Guaranteed clear skies|Lower humidity|Near saturation increases potential for condensation, especially with cooling.
What is a TAF?|Terminal aerodrome forecast|Current observation only|Terrain altitude figure|TAFs forecast aviation weather near an airport.
What does 24015G25KT mean?|Wind from 240 degrees at 15 gusting 25 knots|Wind toward 240 at 25|Wind 15 mph|G indicates gusts; KT indicates knots.
What is a microburst?|Intense localized downdraft and outflow|Steady gentle breeze|High cloud layer|Microbursts can produce severe wind shear and rapid changes in aircraft performance.
What generally increases density altitude?|High temperature and low pressure|Cold dense air|Lower elevation alone|Hot, high, low-pressure conditions reduce air density and can degrade performance.
What does TSRA mean?|Thunderstorm with rain|Snow showers|Mist|TS means thunderstorm and RA means rain.
What does BR mean in METAR?|Mist|Heavy rain|Blowing snow|BR denotes mist, which may reduce visibility.
What does Z after a weather time indicate?|UTC|Local time|Eastern standard time|Z denotes Zulu or coordinated universal time.`);
add('Performance',`What happens to endurance when payload increases?|Generally decreases|Always increases|Never changes|Extra weight usually requires more power and reduces endurance.
Why check center of gravity?|To maintain controllability and stability|To improve GPS reception|To determine airspace class|Loading outside manufacturer limits may compromise control.
What is the force opposing weight?|Lift|Drag|Thrust|Lift opposes weight in conventional flight force terminology.
What opposes motion through air?|Drag|Weight|Lift|Drag is aerodynamic resistance to relative airflow.
How can cold affect lithium batteries?|Reduce available performance|Guarantee longer endurance|Eliminate voltage sag|Cold can reduce battery output and usable capacity.
What is a safe source for aircraft wind limits?|Manufacturer documentation and operational assessment|FAA universal 30 knot limit|Battery percentage alone|Part 107 does not set a universal wind speed limit; aircraft capability and safe operation matter.
What happens to return energy in a strong headwind?|It may increase substantially|It always decreases|It is unchanged|A headwind reduces groundspeed and may increase energy needed to return.
Why secure a payload?|Prevent shifting and interference with control|Increase radio range|Avoid registration|A secure payload helps maintain predictable balance and safe operation.`);
add('Operations',`What should happen before each flight?|Assess environment and inspect aircraft|Only check battery|Only check weather|Section 107.49 requires preflight assessment and checks including environment, control links and safe operation.
What is VLOS?|Visual line of sight|Vertical landing operating system|Verified local operating speed|VLOS allows direct visual awareness of aircraft location, attitude, direction and hazards as required.
Can binoculars replace required unaided VLOS?|No|Yes always|Only above 200 ft|Required visual ability is unaided except corrective lenses; binoculars may supplement but not replace it.
What is the primary purpose of a visual observer?|Assist with seeing aircraft and hazards|Authorize airspace|Replace PIC responsibility|A visual observer assists situational awareness and communication; PIC remains responsible.
What is crew resource management?|Effective use of people and available resources|Battery management only|Airspace classification|CRM improves communication, workload management and decision-making.
What is the antidote to impulsivity?|Not so fast; think first|Do it now|Take chances|Recognizing impulsivity helps pilots avoid rushed decisions.
What is the antidote to invulnerability?|It could happen to me|Nothing can go wrong|I can do it|Recognize that hazards can affect anyone.
What is the antidote to macho attitude?|Taking chances is foolish|Prove your skill|Ignore the rules|Avoid unnecessary risk to demonstrate ability.
What should a pilot do when a manned aircraft approaches?|Yield and avoid interference|Maintain course regardless|Climb toward it|Drones must yield and remain well clear of other aircraft.
What should a lost-link plan consider?|Obstacles, return altitude and safe landing|Only camera settings|Only image overlap|Configure lost-link behavior for the actual environment and aircraft capability.
What should you do if a propeller is cracked?|Replace it before flight|Fly slowly|Tape it and fly|Damaged propellers can fail; follow manufacturer maintenance guidance.
What does Remote ID broadcast?|Required identification and location information|All camera images|Pilot medical history|Remote ID broadcasts specified identification and location data, depending on compliance method.
Can a registered Part 107 drone ignore Remote ID because it is under 250 g?|No|Yes always|Only at night|Part 107 drones must be registered regardless of weight and generally must comply with Remote ID unless an applicable exception applies.
What is a FRIA?|FAA-recognized identification area|Federal restricted inspection airspace|Flight radio identification antenna|A FRIA allows eligible operations without Remote ID equipment under specified conditions.
What is the Category 1 weight limit for operations over people?|0.55 lb or less including attachments|2 lb|55 lb|Category 1 also requires no exposed rotating parts that would lacerate human skin on impact.
Does Category 1 automatically permit sustained flight over open-air assemblies?|No|Yes without conditions|Only with a camera|Sustained flight over open-air assemblies has additional Remote ID requirements.
What is a safe response to unexpected people entering a landing area?|Delay or divert landing safely|Land immediately regardless|Turn off motors in flight|Maintain separation and use a safe alternate landing plan.
What does a checklist reduce?|Omission errors|All weather hazards|Legal responsibility|Checklists help ensure essential steps are not forgotten.
What is the best response to fatigue impairing safe operation?|Do not fly|Drink coffee and always fly|Fly higher|Part 107 prohibits participation when a physical or mental condition would interfere with safe operation.
Can the PIC deviate from Part 107 in an in-flight emergency?|To the extent necessary to meet the emergency|Never|For convenience|Section 107.21 permits necessary deviation in an in-flight emergency; a report may be required on FAA request.`);

add('Regulations',`
A survey site has ground elevation 35 ft MSL. What is the ordinary maximum aircraft altitude in MSL, assuming no other restrictions?|435 ft|535 ft|400 ft|Add 400 ft AGL to ground elevation: 35+400=435 ft MSL. See 14 CFR 107.51.
A survey site has ground elevation 120 ft MSL. What is the ordinary maximum aircraft altitude in MSL, assuming no other restrictions?|520 ft|620 ft|400 ft|Add 400 ft AGL to ground elevation: 120+400=520 ft MSL. See 14 CFR 107.51.
A survey site has ground elevation 275 ft MSL. What is the ordinary maximum aircraft altitude in MSL, assuming no other restrictions?|675 ft|775 ft|400 ft|Add 400 ft AGL to ground elevation: 275+400=675 ft MSL. See 14 CFR 107.51.
A survey site has ground elevation 640 ft MSL. What is the ordinary maximum aircraft altitude in MSL, assuming no other restrictions?|1040 ft|1140 ft|400 ft|Add 400 ft AGL to ground elevation: 640+400=1040 ft MSL. See 14 CFR 107.51.
A survey site has ground elevation 1250 ft MSL. What is the ordinary maximum aircraft altitude in MSL, assuming no other restrictions?|1650 ft|1750 ft|400 ft|Add 400 ft AGL to ground elevation: 1250+400=1650 ft MSL. See 14 CFR 107.51.
A survey site has ground elevation 2300 ft MSL. What is the ordinary maximum aircraft altitude in MSL, assuming no other restrictions?|2700 ft|2800 ft|400 ft|Add 400 ft AGL to ground elevation: 2300+400=2700 ft MSL. See 14 CFR 107.51.
`);

add('Airspace',`
A chart shows a shelf floor of 1200 ft MSL. Terrain is 100 ft MSL. How high above terrain is the shelf floor?|1100 ft AGL|1300 ft AGL|1200 ft AGL|Subtract terrain elevation from shelf altitude: 1200-100=1100 ft AGL. Actual airspace boundaries must be checked.
A chart shows a shelf floor of 1500 ft MSL. Terrain is 250 ft MSL. How high above terrain is the shelf floor?|1250 ft AGL|1750 ft AGL|1500 ft AGL|Subtract terrain elevation from shelf altitude: 1500-250=1250 ft AGL. Actual airspace boundaries must be checked.
A chart shows a shelf floor of 2000 ft MSL. Terrain is 350 ft MSL. How high above terrain is the shelf floor?|1650 ft AGL|2350 ft AGL|2000 ft AGL|Subtract terrain elevation from shelf altitude: 2000-350=1650 ft AGL. Actual airspace boundaries must be checked.
A chart shows a shelf floor of 2500 ft MSL. Terrain is 600 ft MSL. How high above terrain is the shelf floor?|1900 ft AGL|3100 ft AGL|2500 ft AGL|Subtract terrain elevation from shelf altitude: 2500-600=1900 ft AGL. Actual airspace boundaries must be checked.
A chart shows a shelf floor of 3000 ft MSL. Terrain is 900 ft MSL. How high above terrain is the shelf floor?|2100 ft AGL|3900 ft AGL|3000 ft AGL|Subtract terrain elevation from shelf altitude: 3000-900=2100 ft AGL. Actual airspace boundaries must be checked.
A chart shows a shelf floor of 4000 ft MSL. Terrain is 1200 ft MSL. How high above terrain is the shelf floor?|2800 ft AGL|5200 ft AGL|4000 ft AGL|Subtract terrain elevation from shelf altitude: 4000-1200=2800 ft AGL. Actual airspace boundaries must be checked.
`);

add('Weather',`
A training METAR reports 09012G18KT. What does the gust value mean?|Gusts to 18 knots|Sustained wind 18 knots|Visibility 18 miles|The G group indicates gust speed; sustained wind is 12 knots from 090 degrees true.
A training METAR reports 18012G22KT. What does the gust value mean?|Gusts to 22 knots|Sustained wind 22 knots|Visibility 22 miles|The G group indicates gust speed; sustained wind is 12 knots from 180 degrees true.
A training METAR reports 27012G25KT. What does the gust value mean?|Gusts to 25 knots|Sustained wind 25 knots|Visibility 25 miles|The G group indicates gust speed; sustained wind is 12 knots from 270 degrees true.
A training METAR reports 36012G28KT. What does the gust value mean?|Gusts to 28 knots|Sustained wind 28 knots|Visibility 28 miles|The G group indicates gust speed; sustained wind is 12 knots from 360 degrees true.
`);

add('Performance',`
A drone weighs 8 lb before adding a 2 lb payload. What is its takeoff weight?|10 lb|6 lb|8 lb|Include everything onboard: 8+2=10 lb. Part 107 small UAS must weigh less than 55 lb.
A drone weighs 12 lb before adding a 3 lb payload. What is its takeoff weight?|15 lb|9 lb|12 lb|Include everything onboard: 12+3=15 lb. Part 107 small UAS must weigh less than 55 lb.
A drone weighs 20 lb before adding a 4 lb payload. What is its takeoff weight?|24 lb|16 lb|20 lb|Include everything onboard: 20+4=24 lb. Part 107 small UAS must weigh less than 55 lb.
A drone weighs 40 lb before adding a 10 lb payload. What is its takeoff weight?|50 lb|30 lb|40 lb|Include everything onboard: 40+10=50 lb. Part 107 small UAS must weigh less than 55 lb.
A drone weighs 48 lb before adding a 7 lb payload. What is its takeoff weight?|55 lb|41 lb|48 lb|Include everything onboard: 48+7=55 lb. Part 107 small UAS must weigh less than 55 lb.
`);

add('Operations',`
A crew member notices a helicopter approaching the survey site. What is the priority?|Yield and avoid creating a collision hazard|Finish the mapping line|Maintain altitude regardless|Under 107.37 the small UAS must yield to other aircraft.
A client pressures you to launch despite unsafe gusts. What should you do?|Delay or cancel the flight|Launch because the client accepts risk|Fly higher to avoid gusts|The remote PIC retains final authority and must assess operational risks.
A battery is visibly swollen before launch. What is appropriate?|Remove it from service and follow manufacturer guidance|Fly until it is empty|Puncture the casing|A damaged battery can fail or ignite; do not use it.
A mapping mission loses reliable navigation. What should guide your response?|The preplanned contingency procedure and safe aircraft control|Continue automatically regardless|Ignore the warning|Plan contingencies before launch and prioritize safety.
A visual observer spots a hazard. What should happen?|Communicate it promptly to the pilot|Wait until landing|Take control without coordination|Effective crew communication supports collision avoidance and decision making.
A pilot is fatigued after a long field shift. What is the best decision?|Assess fitness and postpone if impaired|Rely on automation alone|Ignore fatigue below 100 ft|Fatigue degrades judgment and reaction time; altitude does not remove the risk.
`);

bank.push(["Regulations", "When must a remote pilot report a qualifying accident?", ["Within 10 calendar days", "Within 30 days", "Only at certificate renewal"], "\u00a7107.9 requires reporting within 10 calendar days for serious injury, loss of consciousness, or qualifying property damage."]);
bank.push(["Regulations", "A person loses consciousness due to a drone accident. Is reporting required?", ["Yes", "Only if hospitalized", "Only if the drone is destroyed"], "Loss of consciousness independently triggers \u00a7107.9 reporting."]);
bank.push(["Regulations", "Who has final authority over a Part 107 flight?", ["Remote pilot in command", "Client", "Visual observer"], "Under \u00a7107.19 the RPIC has final authority and responsibility."]);
bank.push(["Airspace", "A shelf floor is 1,500 ft MSL and terrain is 100 ft MSL. What is its height above terrain?", ["1,400 ft", "1,600 ft", "1,500 ft"], "Subtract terrain elevation from MSL altitude."]);
bank.push(["Airspace", "What does a dashed magenta boundary normally depict?", ["Class E surface area", "Class D", "Class B"], "Use the chart legend: dashed magenta denotes Class E surface areas."]);
bank.push(["Airspace", "What does a dashed blue boundary normally depict?", ["Class D", "Class C", "Class G"], "Class D boundaries are normally dashed blue."]);
bank.push(["Airspace", "Does a facility map grid showing 100 ft grant permission to fly?", ["No", "Yes, below 100 ft", "Yes, during daylight"], "Facility maps inform authorization decisions; they are not authorizations."]);
bank.push(["Weather", "What does OVC008 indicate?", ["Overcast at 800 ft AGL", "Overcast at 8,000 ft MSL", "Visibility 8 miles"], "Cloud groups use hundreds of feet AGL."]);
bank.push(["Weather", "What does 24015G25KT mean?", ["Wind from 240\u00b0 true at 15 knots gusting to 25", "Wind toward 240\u00b0 at 25 knots", "Wind from 240\u00b0 magnetic at 15 mph"], "METAR wind direction is true and speed is in knots."]);
bank.push(["Weather", "What does TEMPO in a TAF indicate?", ["Temporary fluctuations", "Permanent change", "Observed temperature"], "TEMPO identifies temporary forecast conditions."]);
bank.push(["Weather", "Which cloud layer defines the ceiling: SCT010 BKN025 OVC050?", ["2,500 ft AGL", "1,000 ft AGL", "5,000 ft AGL"], "The lowest broken or overcast layer defines the ceiling."]);
bank.push(["Performance", "What happens to density altitude as temperature increases, other factors equal?", ["It increases", "It decreases", "It stays constant"], "Warmer air is less dense, increasing density altitude."]);
bank.push(["Performance", "Why plan extra energy for a return into a headwind?", ["Lower groundspeed may increase return time", "Headwind always increases groundspeed", "Battery capacity doubles"], "A headwind reduces groundspeed for a given airspeed."]);
bank.push(["Operations", "A client insists on launching despite unsafe winds. What should the RPIC do?", ["Delay or cancel", "Launch because the client accepts risk", "Transfer responsibility verbally"], "The RPIC remains responsible for safe operation."]);
bank.push(["Operations", "A crew member spots a helicopter approaching. What is the priority?", ["Yield and avoid conflict", "Maintain mapping line", "Assume the helicopter will avoid the drone"], "Part 107 requires yielding right of way to other aircraft."]);
bank.push(["Operations", "What should be done with a swollen lithium battery?", ["Remove from service and follow safe disposal guidance", "Charge at maximum rate", "Puncture it"], "Swelling indicates damage; follow manufacturer safety guidance."]);