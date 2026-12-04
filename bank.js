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
