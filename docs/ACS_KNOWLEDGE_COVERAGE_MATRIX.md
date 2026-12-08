# FAA ACS knowledge-element coverage audit — December 7, 2026

Source: [FAA-S-ACS-10B](https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf), printed pp. 2–19. FAA ACS index still lists the April 6, 2021 effective version. Code inventory checked against the extracted tables and visually spot-checked printed pages 3, 7 and 14. Topic labels are editorial shorthand. This is an inventory of teaching presence, not content certification or mastery; parent and child labels overlap. The review inspected lessons.js, academy.js, and the workshop instruction sections; not-located means not found in that inspected scope, not proven absent everywhere. Exact candidate mappings are separately joined from exam-area-review.js and exam-eligibility-review.js; no inference that questions without a mapping are absent. The seven task-only mappings are excluded. No scored items approved.

## Summary

| Area | Labels | Explicit | Partial | Not located | Exact mapped | Provisional mapped |
|---|---:|---:|---:|---:|---:|---:|
| I | 77 | 77 | 0 | 0 | 36 | 28 |
| II | 26 | 26 | 0 | 0 | 8 | 6 |
| III | 17 | 17 | 0 | 0 | 8 | 7 |
| IV | 4 | 4 | 0 | 0 | 4 | 3 |
| V | 52 | 52 | 0 | 0 | 20 | 19 |
| Total | 176 | 176 | 0 | 0 | 76 | 63 |

## Prioritized remediation

1. Regulations: compliance, records, moving platforms, concurrent aircraft, ADS-B Out, certification offenses and refusals, category-specific components and means of compliance, full RID messages. Verify current regulatory text before authoring.
2. Weather: briefing sources, weather charts, ASOS/AWOS, fronts, icing, hail, lightning and tornado risk. Use dated official products and practice interpretation.
3. Operations: radio alphabet and numerical phraseology, UNICOM/ATIS, airport types, signs and lighting, security and wildlife, battery fire/transport/charging, GPS loss, frequency limits, physiology and night inspection.
4. Airspace: additional NAS airspace types, NOTAM workflow, hazard-specific lessons, night equipment and aircraft/structure lighting; performance: applied manufacturer-style data exercise.

## Full inventory

| Code | Topic | Teaching presence | Instruction locator | Exact mapped | Provisional |
|---|---|---|---|---:|---:|
| UA.I.A.K1 | Part 107 scope | explicit-treatment | academy.js — chapter 08; lessons.js — chapter 16; regulations-lab.html — Part 107 applicability | 0 | 0 |
| UA.I.A.K2 | Definitions | explicit-treatment | academy.js — chapter 08; performance-lab.html — Weight and balance; regulations-lab.html — Part 107 definitions | 2 | 2 |
| UA.I.A.K3 | Falsification | explicit-treatment | regulations-lab.html — Falsification and material omissions | 0 | 0 |
| UA.I.A.K4 | Incident reporting | explicit-treatment | regulations-lab.html — Accident reporting | 7 | 4 |
| UA.I.A.K5 | FAA compliance checks | explicit-treatment | regulations-lab.html — Inspection and compliance | 2 | 2 |
| UA.I.A.K6 | Multiple categories | explicit-treatment | regulations-lab.html — Multiple category aircraft | 0 | 0 |
| UA.I.A.K7 | Record retention | explicit-treatment | regulations-lab.html — Category compliance records | 0 | 0 |
| UA.I.A.K8 | Previously produced aircraft | explicit-treatment | regulations-lab.html — Previously manufactured aircraft | 0 | 0 |
| UA.I.B.K1 | Registration | explicit-treatment | regulations-lab.html — Registration | 3 | 2 |
| UA.I.B.K2 | Safe aircraft condition | explicit-treatment | academy.js — chapter 13; operations-lab.html — Preflight defect investigation | 3 | 1 |
| UA.I.B.K3 | Medical limitations | explicit-treatment | operations-lab.html — Personal fitness and hazardous attitudes; regulations-lab.html — Medical fitness and hazardous operations | 1 | 0 |
| UA.I.B.K4 | RPIC authority | explicit-treatment | academy.js — chapter 01 | 2 | 0 |
| UA.I.B.K4a | Supervised controls | explicit-treatment | academy.js — chapter 01 | 2 | 2 |
| UA.I.B.K5 | Emergency deviation | explicit-treatment | regulations-lab.html — Emergency authority | 4 | 2 |
| UA.I.B.K6 | Hazardous operation | explicit-treatment | operations-lab.html — Field mission risk decisions; regulations-lab.html — Medical fitness and hazardous operations | 0 | 0 |
| UA.I.B.K6a | Recklessness | explicit-treatment | operations-lab.html — Field mission risk decisions; regulations-lab.html — Medical fitness and hazardous operations | 0 | 0 |
| UA.I.B.K6b | Object dropping | explicit-treatment | regulations-lab.html — Dropping objects | 1 | 0 |
| UA.I.B.K7 | Moving launch platform | explicit-treatment | regulations-lab.html — Moving launch platforms | 1 | 1 |
| UA.I.B.K8 | Alcohol and drugs | explicit-treatment | regulations-lab.html — Alcohol and crew fitness | 0 | 0 |
| UA.I.B.K9 | Daylight | explicit-treatment | academy.js — chapter 14; regulations-lab.html — Daylight and automation | 0 | 0 |
| UA.I.B.K10 | Visual line of sight | explicit-treatment | academy.js — chapter 14; regulations-lab.html — Waiver versus authorization; regulations-lab.html — Visual line of sight | 4 | 1 |
| UA.I.B.K11 | Visual observer | explicit-treatment | academy.js — chapter 12 | 4 | 2 |
| UA.I.B.K12 | Simultaneous aircraft | explicit-treatment | regulations-lab.html — Concurrent aircraft | 2 | 1 |
| UA.I.B.K13 | Hazardous materials | explicit-treatment | regulations-lab.html — Waiver versus authorization | 2 | 0 |
| UA.I.B.K14 | Right of way | explicit-treatment | academy.js — chapter 05; operations-lab.html — Unexpected crewed aircraft | 3 | 1 |
| UA.I.B.K14a | See and avoid | explicit-treatment | operations-lab.html — Unexpected crewed aircraft | 0 | 0 |
| UA.I.B.K15 | People below aircraft | explicit-treatment | regulations-lab.html — Operations over people | 0 | 0 |
| UA.I.B.K16 | Airspace authorization | explicit-treatment | airspace-lab.html — Remember these distinctions | 1 | 0 |
| UA.I.B.K17 | Airport vicinity | explicit-treatment | academy.js — chapter 05 | 1 | 0 |
| UA.I.B.K18 | Prohibited and restricted areas | explicit-treatment | chart-training.html — Special-use airspace field guide | 2 | 2 |
| UA.I.B.K19 | Flight restrictions | explicit-treatment | chart-training.html — Temporary restriction decision exercise | 2 | 1 |
| UA.I.B.K20 | Preflight duties | explicit-treatment | academy.js — chapter 13; operations-lab.html — Commercial survey mission planning | 4 | 0 |
| UA.I.B.K21 | Flight limits | explicit-treatment | regulations-lab.html — Operating limitations | 0 | 0 |
| UA.I.B.K21a | Speed | explicit-treatment | regulations-lab.html — Operating limitations | 2 | 2 |
| UA.I.B.K21b | Height | explicit-treatment | regulations-lab.html — Interactive operating limits | 3 | 3 |
| UA.I.B.K21c | Visibility | explicit-treatment | weather-lab.html — Explore cloud clearance | 2 | 2 |
| UA.I.B.K21d | Cloud spacing | explicit-treatment | weather-lab.html — Explore cloud clearance | 4 | 4 |
| UA.I.B.K22 | Certificate requirements | explicit-treatment | academy.js — chapter 01; regulations-lab.html — Certification and recency | 3 | 2 |
| UA.I.B.K23 | Automation | explicit-treatment | academy.js — chapter 10; regulations-lab.html — Daylight and automation | 0 | 0 |
| UA.I.B.K24 | Civil twilight | explicit-treatment | regulations-lab.html — Civil twilight | 0 | 0 |
| UA.I.B.K25 | Night | explicit-treatment | academy.js — chapter 14; regulations-lab.html — Night operations | 4 | 3 |
| UA.I.B.K26 | Property transport | explicit-treatment | regulations-lab.html — Waiver policy knowledge check; regulations-lab.html — Property transportation | 0 | 0 |
| UA.I.B.K27 | Transponder | explicit-treatment | regulations-lab.html — Transponder equipment | 0 | 0 |
| UA.I.B.K28 | ADS-B Out | explicit-treatment | regulations-lab.html — ADS-B Out versus Remote ID | 1 | 0 |
| UA.I.C.K1 | Alcohol or drug offenses | explicit-treatment | regulations-lab.html — Alcohol and drug offenses | 0 | 0 |
| UA.I.C.K2 | Test refusal and results | explicit-treatment | regulations-lab.html — Refusing required alcohol tests | 0 | 0 |
| UA.I.C.K3 | Certificate eligibility | explicit-treatment | academy.js — chapter 01; regulations-lab.html — Certification and recency; regulations-lab.html — Certification and recency | 1 | 1 |
| UA.I.C.K4 | Recency | explicit-treatment | regulations-lab.html — Certification and recency | 3 | 2 |
| UA.I.D.K1 | Waiver policy | explicit-treatment | regulations-lab.html — Waiver policy knowledge check | 0 | 0 |
| UA.I.E.K1 | Duties over people | explicit-treatment | academy.js — chapter 15; operations-lab.html — Unexpected people or vehicles; regulations-lab.html — Site selection and overflight duties | 0 | 0 |
| UA.I.E.K2 | People and night | explicit-treatment | academy.js — chapter 14; academy.js — chapter 15; regulations-lab.html — Site selection and overflight duties | 0 | 0 |
| UA.I.E.K3 | Operating categories | explicit-treatment | regulations-lab.html — Operations over people | 0 | 0 |
| UA.I.E.K3a | Category 1 | explicit-treatment | regulations-lab.html — Operations over people | 4 | 3 |
| UA.I.E.K3b | Category 2 | explicit-treatment | regulations-lab.html — Category 2 eligibility; regulations-lab.html — Category declaration | 0 | 0 |
| UA.I.E.K3c | Category 3 | explicit-treatment | academy.js — chapter 15; regulations-lab.html — Operations over people; regulations-lab.html — Operations over people | 2 | 1 |
| UA.I.E.K3d | Category 4 | explicit-treatment | academy.js — chapter 15; regulations-lab.html — Operations over people | 1 | 1 |
| UA.I.E.K4 | Site selection | explicit-treatment | operations-lab.html — Unexpected people or vehicles; regulations-lab.html — Site selection and overflight duties | 0 | 0 |
| UA.I.E.K5 | Separation from people | explicit-treatment | regulations-lab.html — Safe stand-off distance | 0 | 0 |
| UA.I.E.K6 | Moving vehicles | explicit-treatment | regulations-lab.html — Moving vehicles | 1 | 1 |
| UA.I.E.K7 | Aircraft changes | explicit-treatment | regulations-lab.html — Multiple category aircraft; regulations-lab.html — Aircraft changes and operating instructions | 0 | 0 |
| UA.I.E.K8 | Restricted-access site | explicit-treatment | academy.js — chapter 15; regulations-lab.html — Moving vehicles; regulations-lab.html — Site selection and overflight duties | 0 | 0 |
| UA.I.E.K9 | Category operating instructions | explicit-treatment | regulations-lab.html — Multiple category aircraft; regulations-lab.html — Aircraft changes and operating instructions | 0 | 0 |
| UA.I.E.K10 | Components and declarations | explicit-treatment | regulations-lab.html — Category declaration; regulations-lab.html — Aircraft changes and operating instructions | 0 | 0 |
| UA.I.E.K11 | Optional components | explicit-treatment | regulations-lab.html — Optional components | 0 | 0 |
| UA.I.E.K12 | Applicant-built or modified aircraft | explicit-treatment | regulations-lab.html — Applicant-built or modified aircraft | 0 | 0 |
| UA.I.E.K13 | Compliance declaration | explicit-treatment | regulations-lab.html — Category declaration | 0 | 0 |
| UA.I.E.K14 | Eligible aircraft maintenance | explicit-treatment | academy.js — chapter 13; academy.js — chapter 15; regulations-lab.html — Maintenance for operations over people | 0 | 0 |
| UA.I.E.K15 | Means of compliance | explicit-treatment | regulations-lab.html — Means versus declaration of compliance | 0 | 0 |
| UA.I.E.K16 | Impact energy | explicit-treatment | regulations-lab.html — Category 2 eligibility; regulations-lab.html — Impact injury benchmarks | 0 | 0 |
| UA.I.E.K17 | Exposed rotating parts | explicit-treatment | regulations-lab.html — Operations over people; regulations-lab.html — Category 2 eligibility | 0 | 0 |
| UA.I.F.K1 | Standard RID | explicit-treatment | regulations-lab.html — Loss of Standard Remote ID; academy.js — chapter 16 | 0 | 0 |
| UA.I.F.K2 | Alternative RID | explicit-treatment | regulations-lab.html — Remote ID; academy.js — chapter 16 | 2 | 1 |
| UA.I.F.K3 | Research operations | explicit-treatment | regulations-lab.html — Research authorization | 0 | 0 |
| UA.I.F.K4 | ADS-B Out | explicit-treatment | regulations-lab.html — ADS-B Out versus Remote ID | 0 | 0 |
| UA.I.F.K5 | Identification confirmation | explicit-treatment | regulations-lab.html — Foreign registered aircraft | 0 | 0 |
| UA.I.F.K6 | Broadcast message content | explicit-treatment | academy.js — chapter 16; regulations-lab.html — Remote ID | 3 | 2 |
| UA.I.F.K7 | Product labeling | explicit-treatment | regulations-lab.html — Remote ID equipment labeling | 0 | 0 |
| UA.II.A.K1 | Airspace overview | explicit-treatment | airspace-lab.html — Airspace field guide | 0 | 0 |
| UA.II.A.K1a | Class B | explicit-treatment | airspace-lab.html — Airspace field guide | 4 | 1 |
| UA.II.A.K1b | Class C | explicit-treatment | chart-training.html — Norfolk sectional challenge | 3 | 2 |
| UA.II.A.K1c | Class D | explicit-treatment | chart-training.html — Norfolk sectional challenge | 2 | 0 |
| UA.II.A.K1d | Class E | explicit-treatment | chart-training.html — Millville Municipal (MIV); academy.js — chapter 04 | 3 | 0 |
| UA.II.A.K1e | Class G | explicit-treatment | airspace-lab.html — Airspace field guide | 0 | 0 |
| UA.II.A.K2 | Special-use areas | explicit-treatment | chart-training.html — Special-use airspace field guide | 4 | 4 |
| UA.II.A.K3 | Other airspace types | explicit-treatment | chart-training.html — Temporary restriction decision exercise; chart-training.html — Special-use airspace field guide; airspace-lab.html — Other airspace areas | 3 | 2 |
| UA.II.A.K4 | ATC and national airspace | explicit-treatment | airspace-lab.html — Remember these distinctions; airspace-lab.html — ATC and the National Airspace System | 0 | 0 |
| UA.II.B.K1 | Weather minima | explicit-treatment | weather-lab.html — Explore cloud clearance | 0 | 0 |
| UA.II.B.K2 | ATC approval and limits | explicit-treatment | chart-training.html — Authorization decision workshop | 16 | 16 |
| UA.II.B.K3 | Airport vicinity | explicit-treatment | academy.js — chapter 05; operations-lab.html — Listen, interpret, maintain awareness | 0 | 0 |
| UA.II.B.K4 | Flight hazards | explicit-treatment | academy.js — chapter 13; operations-lab.html — Field mission risk decisions; airspace-lab.html — Flight hazards and accident prevention | 0 | 0 |
| UA.II.B.K4a | Accident causes | explicit-treatment | operations-lab.html — Decision framework; airspace-lab.html — Flight hazards and accident prevention | 0 | 0 |
| UA.II.B.K4b | Unmanned balloon hazards | explicit-treatment | airspace-lab.html — Unmanned balloon hazards | 0 | 0 |
| UA.II.B.K4c | Airborne aircraft emergency inspection | explicit-treatment | airspace-lab.html — Airborne aircraft emergency inspection | 0 | 0 |
| UA.II.B.K4d | Precipitation static | explicit-treatment | airspace-lab.html — Precipitation static | 0 | 0 |
| UA.II.B.K4e | Laser hazard reporting | explicit-treatment | airspace-lab.html — Laser hazard reporting | 0 | 0 |
| UA.II.B.K4f | Thermal plumes | explicit-treatment | airspace-lab.html — Thermal plumes | 0 | 0 |
| UA.II.B.K4g | Wires | explicit-treatment | academy.js — chapter 14; airspace-lab.html — Wires and structure lighting | 0 | 0 |
| UA.II.B.K5 | NOTAM retrieval | explicit-treatment | lessons.js — chapter 03; chart-training.html — Temporary restriction decision exercise; airspace-lab.html — NOTAM retrieval and interpretation | 2 | 1 |
| UA.II.B.K6 | Night operator equipment | explicit-treatment | academy.js — chapter 14; airspace-lab.html — Night operator equipment | 0 | 0 |
| UA.II.B.K7 | Structure lighting | explicit-treatment | academy.js — chapter 14; airspace-lab.html — Wires and structure lighting | 0 | 0 |
| UA.II.B.K8 | Unlit ground hazards | explicit-treatment | academy.js — chapter 14 | 0 | 0 |
| UA.II.B.K9 | Crewed aircraft lights | explicit-treatment | airspace-lab.html — Crewed aircraft lighting | 0 | 0 |
| UA.II.B.K10 | Drone lighting | explicit-treatment | regulations-lab.html — Night operations; regulations-lab.html — Civil twilight | 0 | 0 |
| UA.III.A.K1 | Online briefing resources | explicit-treatment | weather-lab.html — Forecasts and hazards; weather-lab.html — A complete weather briefing | 1 | 0 |
| UA.III.A.K2 | METAR | explicit-treatment | weather-lab.html — Decode a METAR | 14 | 6 |
| UA.III.A.K3 | TAF | explicit-treatment | weather-lab.html — Forecast interpretation workshop | 5 | 2 |
| UA.III.A.K4 | Weather maps | explicit-treatment | weather-lab.html — Weather chart interpretation | 0 | 0 |
| UA.III.A.K5 | ASOS and AWOS | explicit-treatment | chart-training.html — Millville: weather and airspace; weather-lab.html — ASOS and AWOS | 0 | 0 |
| UA.III.B.K1 | Weather effects | explicit-treatment | weather-lab.html — Weather hazards and mission decisions | 0 | 0 |
| UA.III.B.K1a | Density altitude | explicit-treatment | weather-lab.html — Density altitude; performance-lab.html — Density altitude | 6 | 1 |
| UA.III.B.K1b | Wind and currents | explicit-treatment | performance-lab.html — Wind and return time | 3 | 3 |
| UA.III.B.K1c | Stability and atmospheric conditions | explicit-treatment | academy.js — chapter 06; weather-lab.html — Temperature and dew point; weather-lab.html — Stability, pressure and temperature | 1 | 1 |
| UA.III.B.K1d | Fronts and air masses | explicit-treatment | academy.js — chapter 06; weather-lab.html — Air masses and frontal boundaries | 0 | 0 |
| UA.III.B.K1e | Convective storms and microbursts | explicit-treatment | weather-lab.html — Weather hazards and mission decisions | 2 | 2 |
| UA.III.B.K1f | Tornadoes | explicit-treatment | weather-lab.html — Tornado watches and warnings | 0 | 0 |
| UA.III.B.K1g | Icing | explicit-treatment | weather-lab.html — Forecasts and hazards; weather-lab.html — Icing and freezing precipitation | 0 | 0 |
| UA.III.B.K1h | Hail | explicit-treatment | weather-lab.html — Hail and thunderstorm damage | 0 | 0 |
| UA.III.B.K1i | Fog | explicit-treatment | lessons.js — chapter 06; weather-lab.html — Coastal fog | 2 | 2 |
| UA.III.B.K1j | Ceiling and visibility | explicit-treatment | weather-lab.html — Explore cloud clearance; illustrated-lessons.html — Reported cloud ceilings | 0 | 0 |
| UA.III.B.K1k | Lightning | explicit-treatment | lessons.js — chapter 06; weather-lab.html — Lightning and crew safety | 0 | 0 |
| UA.IV.A.K1 | Loading and performance | explicit-treatment | performance-lab.html — Weight and balance | 3 | 1 |
| UA.IV.A.K1a | Loading changes | explicit-treatment | performance-lab.html — Survey payloads | 1 | 0 |
| UA.IV.A.K1b | CG and stability | explicit-treatment | performance-lab.html — Weight and balance | 3 | 2 |
| UA.IV.A.K2 | Performance data calculations | explicit-treatment | performance-lab.html — Worked mapping mission; performance-lab.html — Using aircraft performance data | 1 | 1 |
| UA.V.A.K1 | Tower operating status | explicit-treatment | operations-lab.html — Listen, interpret, maintain awareness; chart-training.html — Grand Canyon National Park (GCN) | 1 | 1 |
| UA.V.A.K2 | CTAF monitoring | explicit-treatment | operations-lab.html — Listen, interpret, maintain awareness | 4 | 3 |
| UA.V.A.K3 | Traffic self-announcements | explicit-treatment | operations-lab.html — Traffic call (simulated) | 0 | 0 |
| UA.V.A.K4 | UNICOM | explicit-treatment | operations-lab.html — UNICOM and advisory frequencies | 0 | 0 |
| UA.V.A.K5 | ATIS | explicit-treatment | chart-training.html — Grand Canyon: distinguish airport frequencies; operations-lab.html — ATIS information codes | 0 | 0 |
| UA.V.A.K6 | Aircraft identifiers | explicit-treatment | operations-lab.html — Aircraft call signs and registrations | 0 | 0 |
| UA.V.A.K7 | Phonetic alphabet | explicit-treatment | operations-lab.html — ICAO phonetic alphabet | 0 | 0 |
| UA.V.A.K8 | Radio numerical phraseology | explicit-treatment | operations-lab.html — Altitude, direction, speed and time | 0 | 0 |
| UA.V.B.K1 | Airport types | explicit-treatment | academy.js — chapter 05; airspace-lab.html — Airspace field guide; operations-lab.html — Airport and landing facility types | 0 | 0 |
| UA.V.B.K2 | Interpreting tower communications | explicit-treatment | operations-lab.html — Listen, interpret, maintain awareness; operations-lab.html — Interpret tower communications | 0 | 0 |
| UA.V.B.K3 | Runway signs and markings | explicit-treatment | academy.js — chapter 05; operations-lab.html — Runway markings and signs | 0 | 0 |
| UA.V.B.K4 | Traffic patterns | explicit-treatment | academy.js — chapter 05; operations-lab.html — Traffic call (simulated) | 2 | 2 |
| UA.V.B.K5 | Airport security areas | explicit-treatment | operations-lab.html — Airport security identification areas | 0 | 0 |
| UA.V.B.K6 | Airport data sources | explicit-treatment | chart-training.html — Official chart workflow; chart-training.html — Airport information block | 0 | 0 |
| UA.V.B.K6a | Aeronautical charts | explicit-treatment | chart-training.html — Norfolk sectional challenge | 9 | 1 |
| UA.V.B.K6b | Chart Supplements | explicit-treatment | chart-training.html — Airport information block; operations-lab.html — Read a Chart Supplement | 1 | 1 |
| UA.V.B.K7 | Wildlife and collision reporting | explicit-treatment | operations-lab.html — Wildlife hazards and strike reports | 0 | 0 |
| UA.V.B.K8 | Airport and seaplane lighting | explicit-treatment | operations-lab.html — Airport and seaplane lighting | 0 | 0 |
| UA.V.C.K1 | Emergency planning | explicit-treatment | operations-lab.html — Emergency response principles; academy.js — chapter 10 | 4 | 4 |
| UA.V.C.K2 | Lithium battery hazards | explicit-treatment | performance-lab.html — Battery and payload planning; academy.js — chapter 13; operations-lab.html — Lithium battery hazards | 0 | 0 |
| UA.V.C.K2a | Battery transport | explicit-treatment | operations-lab.html — Battery transportation | 0 | 0 |
| UA.V.C.K2b | Battery charging | explicit-treatment | performance-lab.html — Cold batteries; operations-lab.html — Battery charging | 0 | 0 |
| UA.V.C.K2c | Battery use | explicit-treatment | performance-lab.html — Battery and payload planning | 1 | 0 |
| UA.V.C.K2d | Battery fire | explicit-treatment | operations-lab.html — Battery fire | 0 | 0 |
| UA.V.C.K3 | Lost link and flyaway | explicit-treatment | operations-lab.html — Lost control link | 2 | 2 |
| UA.V.C.K4 | GPS loss | explicit-treatment | academy.js — chapter 10; operations-lab.html — GPS loss | 0 | 0 |
| UA.V.C.K5 | Frequency limitations | explicit-treatment | operations-lab.html — Radio frequency limitations | 0 | 0 |
| UA.V.C.K6 | Emergency procedures over people | explicit-treatment | operations-lab.html — Unexpected people or vehicles; operations-lab.html — Emergencies over people | 0 | 0 |
| UA.V.C.K7 | Night emergency procedures | explicit-treatment | academy.js — chapter 14; academy.js — chapter 10; operations-lab.html — Night emergencies | 0 | 0 |
| UA.V.D.K1 | Decision-making | explicit-treatment | operations-lab.html — Decision framework | 1 | 1 |
| UA.V.D.K1a | Crew communication | explicit-treatment | academy.js — chapter 12 | 2 | 2 |
| UA.V.D.K1b | Task management | explicit-treatment | operations-lab.html — Survey quality versus flight safety | 1 | 1 |
| UA.V.D.K2 | Crew resource management | explicit-treatment | operations-lab.html — Decision framework; academy.js — chapter 12 | 2 | 2 |
| UA.V.D.K3 | Situational awareness | explicit-treatment | operations-lab.html — Listen, interpret, maintain awareness | 1 | 1 |
| UA.V.D.K4 | Hazardous attitudes | explicit-treatment | operations-lab.html — Recognize hazardous attitudes | 9 | 9 |
| UA.V.D.K5 | Risk assessment | explicit-treatment | illustrated-lessons.html — Aeronautical decision-making; operations-lab.html — Field mission risk decisions | 7 | 6 |
| UA.V.E.K1 | Heat illness and hydration | explicit-treatment | operations-lab.html — Heat illness and hydration | 0 | 0 |
| UA.V.E.K2 | Drugs and alcohol | explicit-treatment | regulations-lab.html — Alcohol and crew fitness | 0 | 0 |
| UA.V.E.K3 | Medication | explicit-treatment | operations-lab.html — Personal fitness and hazardous attitudes; operations-lab.html — Medication and fitness | 0 | 0 |
| UA.V.E.K4 | Hyperventilation | explicit-treatment | operations-lab.html — Hyperventilation | 0 | 0 |
| UA.V.E.K5 | Stress and fatigue | explicit-treatment | academy.js — chapter 11; lessons.js — chapter 11 | 2 | 2 |
| UA.V.E.K6 | Vision factors | explicit-treatment | academy.js — chapter 14; operations-lab.html — Effective visual scanning | 0 | 0 |
| UA.V.E.K7 | Flight fitness | explicit-treatment | operations-lab.html — Personal fitness and hazardous attitudes | 1 | 1 |
| UA.V.E.K8 | Night physiology | explicit-treatment | academy.js — chapter 14; operations-lab.html — Night vision and dark adaptation | 0 | 0 |
| UA.V.E.K9 | Night illusions | explicit-treatment | lessons.js — chapter 14; operations-lab.html — Night visual illusions | 0 | 0 |
| UA.V.F.K1 | Maintenance | explicit-treatment | academy.js — chapter 13; operations-lab.html — Preflight defect investigation | 1 | 1 |
| UA.V.F.K2 | Preflight inspection | explicit-treatment | academy.js — chapter 13; operations-lab.html — Preflight defect investigation | 2 | 2 |
| UA.V.F.K3 | Failure mitigation | explicit-treatment | operations-lab.html — Preflight defect investigation; academy.js — chapter 13 | 1 | 1 |
| UA.V.F.K4 | Maintenance records | explicit-treatment | operations-lab.html — Preflight defect investigation; operations-lab.html — Maintenance records | 0 | 0 |
| UA.V.F.K5 | Maintenance personnel | explicit-treatment | operations-lab.html — Maintenance personnel and return to service | 0 | 0 |
| UA.V.F.K6 | Night inspection | explicit-treatment | academy.js — chapter 14; academy.js — chapter 13; operations-lab.html — Night inspection and lighting | 0 | 0 |
| UA.V.F.K7 | Category 2 and 3 declaration | explicit-treatment | regulations-lab.html — Category declaration | 0 | 0 |

Machine-readable inventory: acs-coverage-matrix.json. Supplemental waiver self-checks explicitly recorded; other unmapped exercises are not enumerated as candidate mappings. No runtime, bank, selector or progress changes. Follow-up requires a fresh source-verified lesson review, assessment breadth review, and qualified independent approval.

## Advanced regulations update — December 7, 2026
Fifteen supplemental source-linked lessons and checks cover all sixteen previously unlocated Area I codes. These are editorial teaching-presence upgrades, not mastery, exam-bank mapping or independent approval. See ADVANCED_REGULATIONS_REVIEW.md. Twenty-two partially treated Area I labels remain. Current regulation text rather than the historical §107.5 citation is used for falsification.

## Advanced weather update — December 7, 2026
Nine source-linked lessons and self-checks address all six partial and three unlocated Area III labels in the teaching-presence inventory. Weather now has 17 explicit-treatment labels, no partial or unlocated labels. The historical chart investigation links to the official WPC archive; actual chart-specific keyed assessment and offline historical figure are deferred until the figure is acquired and visually reviewed. Independent approval and exact question mappings unchanged.

## Advanced airport operations and radio update
Twelve new source-linked lessons address the five incomplete V.A and seven incomplete V.B labels. Both tasks have explicit instructional treatment for all 18 code labels. Original sign schematics and full phonetic alphabet reference added. No independent approval or new exam mapping.

## Stabilization checkpoint
All 176 labels now have identified instructional material: 122 explicit and 54 partial or awaiting review, zero unlocated. Twenty-three new draft workshop checks in operations and airspace provide additional evidence; their independent approval remains pending. No new exam mappings or scoring eligibility. The JSON matrix is the canonical inventory. This reconciliation does not certify source accuracy, comprehensiveness or mastery.

## Stabilization reconciliation
Six regulatory labels now have expanded direct instruction and are classified explicit-treatment. This classification describes instructional presence only. The remaining 48 partial labels include workshop material awaiting deeper review. Independent approval and scored-question eligibility are unchanged. Review does not establish that every exception or every question is correct.

## Workshop reconciliation — second pass
Compared printed ACS pages 10, 16, 18 and 19 with existing workshop instruction. Ten labels promoted for direct teaching presence (balloons, precipitation static, plumes, battery transport, six physiology topics). Sources: https://www.faa.gov/air_traffic/publications/aim_html/chap7_section_6.html ; https://www.faa.gov/air_traffic/publications/aim_html/chap8_section_1.html ; https://www.faa.gov/hazmat/packsafe/lithium-batteries ; https://www.osha.gov/heat-exposure/heat-illness . Other workshop labels retained as partial pending deeper review, particularly RF spectrum limitations and emergency procedures. No scored approvals changed.

## Maintenance and battery review
Promoted UA.V.F.K4, UA.V.C.K2b and UA.V.C.K2d after comparing ACS printed pages 19 and 16 with existing workshop lessons. Reviewed AC 107-2A §7.3.5 (printed page 7-4), https://www.faa.gov/documentLibrary/media/Advisory_Circular/Editorial_Update_AC_107-2A.pdf#page=44 and https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/batteries/ . Other maintenance and emergency elements remain partial. No scored-question approvals changed.

## Regulatory consolidation workshop reconciliation
Ten Area I labels now have direct workshop instruction and applied scenarios. Six remain partial: scope, definitions, daylight, duties over people, components and declarations, and eligible-aircraft maintenance. Retained for deeper statutory scope and exception review; no scored-question eligibility or independent approval changes. Source: https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107 .

## Airspace consolidation reconciliation
Eight labels have direct instructional presence in the existing hazard checks and six new consolidation scenarios. Three Area II labels remain partial: other airspace types, the overarching flight-hazards element and laser hazard reporting. Do not infer comprehensive coverage from a lesson heading or source URL. Source scope, link validity and independent approval remain separate review gates. No question eligibility changes.

## Operations and performance reconciliation
Five operations labels and UA.IV.A.K2 now have direct teaching presence. Checked emergency deviation and Category 4 maintenance text against 2026 CFR §§107.21 and 107.140, and GPS interference context against FAA AIM 1-2. The fictional endurance example independently recalculates 22 − (18 + 5) = −1 minute and (32 − 22)/32 = 31.25%. Retain lithium battery hazards and RF limitations as partial pending broader scope and source review. No independent approval or scored eligibility changed.

## Review 28 residual reconciliation
Compared FAA-S-ACS-10B printed pages 2, 3, 7, 9, 10 and 16 directly (PDF pages 8, 9, 13, 15, 16, 22), https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf . Nine additional elements have explicit instructional presence. Retain UA.I.A.K2 definitions and UA.I.E.K14 eligible aircraft maintenance as partial until the complete definition set and category-specific maintenance distinctions are addressed. References consulted: current Part 107, FAA AIM other airspace areas and safety of flight, FAA Laser Incidents, USFA battery safety, 47 CFR 15.5. No independent approval or scored eligibility change.

## Review 29 final instructional reconciliation
All 176 inventoried labels now have explicit editorial teaching presence. The final two locators are Part 107 definitions and Maintenance for operations over people in regulations-lab.html. This is not a certification of completeness, accuracy, mastery, or independent approval. All independent approvals remain pending. No scored eligibility changes. Review 29 CI and source audit remain outstanding.
