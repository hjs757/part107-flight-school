const curriculumV4 = [
  {
    "id": "REG-ALT-001",
    "topic": "Regulations",
    "stem": "A tower is 180 ft AGL. You remain within 300 ft horizontally of it. Under the ordinary structure exception, what is the maximum altitude AGL, assuming all other restrictions permit it?",
    "choices": [
      "580 ft",
      "400 ft",
      "480 ft"
    ],
    "rationales": [
      "180 + 400 = 580 ft; the structure exception applies within 400 ft horizontally.",
      "400 ft is the ordinary limit without the structure exception.",
      "480 ft incorrectly adds horizontal distance to structure height."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review"
  },
  {
    "id": "REG-REPORT-001",
    "topic": "Regulations",
    "stem": "A flight causes exactly $500 in repair costs to property other than the drone, with no serious injury or loss of consciousness. Is reporting required solely because of that damage?",
    "choices": [
      "No",
      "Yes, within 10 days",
      "Yes, immediately"
    ],
    "rationales": [
      "The property damage threshold is more than $500, not $500 or more.",
      "The 10-day deadline applies when a reportable event occurs.",
      "The stated damage alone does not trigger the rule."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.9",
    "acsTask": "UA.I.B",
    "status": "draft-review"
  },
  {
    "id": "AIR-AUTH-001",
    "topic": "Airspace",
    "stem": "A facility map shows 100 ft at your proposed location in Class D airspace. Does that map alone authorize flight?",
    "choices": [
      "No, obtain applicable ATC authorization",
      "Yes, below 100 ft",
      "Yes, with landowner permission"
    ],
    "rationales": [
      "Facility map values inform authorization processing; they are not authorization.",
      "Altitude alone does not satisfy controlled airspace authorization.",
      "Landowner permission does not replace ATC authorization."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review"
  },
  {
    "id": "WX-CLOUD-001",
    "topic": "Weather",
    "stem": "A locally observed cloud base is 800 ft AGL above level terrain. At 400 ft AGL, what is the vertical clearance?",
    "choices": [
      "400 ft; below the 500 ft minimum",
      "500 ft; meets the minimum",
      "800 ft; meets the minimum"
    ],
    "rationales": [
      "800 − 400 = 400 ft, below the required 500 ft below clouds.",
      "500 ft is the requirement, not the computed clearance.",
      "800 ft is the cloud base, not the separation."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.51",
    "acsTask": "UA.III.B",
    "status": "draft-review"
  },
  {
    "id": "PER-MASS-001",
    "topic": "Performance",
    "stem": "A drone including battery weighs 48 lb and its attached payload weighs 7 lb. Does it meet the ordinary small UAS weight definition?",
    "choices": [
      "No, total is exactly 55 lb",
      "Yes, 55 lb is included",
      "Yes, payload does not count"
    ],
    "rationales": [
      "48 + 7 = 55 lb; the definition requires less than 55 lb.",
      "Exactly 55 lb is not less than 55 lb.",
      "Attached equipment counts toward takeoff weight."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.3",
    "acsTask": "UA.IV.A",
    "status": "draft-review"
  },
  {
    "id": "OPS-YIELD-001",
    "topic": "Operations",
    "stem": "A helicopter approaches your mapping area. What is the appropriate priority?",
    "choices": [
      "Yield and remain well clear",
      "Finish the mapping line first",
      "Climb toward the helicopter"
    ],
    "rationales": [
      "Small UAS must yield right of way and remain well clear.",
      "Mission completion does not override yielding.",
      "Climbing toward conflicting traffic increases risk."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.37",
    "acsTask": "UA.V.B",
    "status": "draft-review"
  },
  {
    "id": "REG-CERT-001",
    "topic": "Regulations",
    "stem": "Does passing the initial knowledge test alone authorize a person to act as a certificated remote pilot?",
    "choices": [
      "No; certification requirements must also be satisfied",
      "Yes, immediately",
      "Yes, if the aircraft is registered"
    ],
    "rationales": [
      "Passing the test is one step toward certification.",
      "A passing result is not itself a remote pilot certificate.",
      "Aircraft registration is separate from pilot certification."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.12",
    "acsTask": "UA.I.C",
    "status": "draft-review"
  },
  {
    "id": "REG-SPEED-001",
    "topic": "Regulations",
    "stem": "What is the ordinary maximum groundspeed under Part 107?",
    "choices": [
      "87 knots",
      "87 mph",
      "100 knots"
    ],
    "rationales": [
      "The limit is 87 knots (100 mph).",
      "This confuses knots and miles per hour.",
      "100 knots exceeds the ordinary limit."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review"
  },
  {
    "id": "REG-VIS-001",
    "topic": "Regulations",
    "stem": "Where is the ordinary minimum flight visibility of 3 statute miles measured?",
    "choices": [
      "From the control station",
      "From the nearest airport",
      "From the drone camera"
    ],
    "rationales": [
      "The rule specifies flight visibility from the control station.",
      "Airport observations may inform planning but are not the specified measurement location.",
      "Camera imagery is not the specified measurement."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review"
  },
  {
    "id": "REG-REC-001",
    "topic": "Regulations",
    "stem": "What is the ordinary recurrent knowledge interval for exercising remote pilot privileges?",
    "choices": [
      "24 calendar months",
      "12 calendar months",
      "36 calendar months"
    ],
    "rationales": [
      "The applicable recurrent knowledge requirement uses 24 calendar months.",
      "Annual recurrence is not the ordinary rule.",
      "36 months exceeds the interval."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.65",
    "acsTask": "UA.I.C",
    "status": "draft-review"
  },
  {
    "id": "REG-NIGHT-001",
    "topic": "Regulations",
    "stem": "What visibility capability is ordinarily required of anti-collision lighting for night operations?",
    "choices": [
      "At least 3 statute miles",
      "At least 1 statute mile",
      "At least 3 nautical miles"
    ],
    "rationales": [
      "The rule specifies at least 3 statute miles, with a flash rate sufficient to avoid collision.",
      "One statute mile is insufficient.",
      "The specified unit is statute miles."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.29",
    "acsTask": "UA.I.B",
    "status": "draft-review"
  },
  {
    "id": "REG-HAZ-001",
    "topic": "Regulations",
    "stem": "May a small UAS carry hazardous material under ordinary Part 107 operations?",
    "choices": [
      "No",
      "Yes if under 55 lb",
      "Yes with landowner consent"
    ],
    "rationales": [
      "Section 107.36 prohibits carriage of hazardous material.",
      "Weight does not remove this prohibition.",
      "Landowner consent does not remove it."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.36",
    "acsTask": "UA.I.B",
    "status": "draft-review"
  },
  {
    "id": "AIR-CLASS-001",
    "topic": "Airspace",
    "stem": "Which listed airspace ordinarily requires prior ATC authorization for Part 107 operations?",
    "choices": [
      "Class C",
      "Class G",
      "All Class E regardless of designation"
    ],
    "rationales": [
      "Class C is explicitly listed in the authorization rule.",
      "Class G is not listed in this rule.",
      "The rule specifies certain surface Class E airspace designated for an airport, not all Class E."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review"
  },
  {
    "id": "OPS-PIC-001",
    "topic": "Operations",
    "stem": "Who has final authority and responsibility for a small UAS operation?",
    "choices": [
      "Remote pilot in command",
      "Paying client",
      "Visual observer"
    ],
    "rationales": [
      "The RPIC is directly responsible and final authority.",
      "Payment does not transfer operational authority.",
      "An observer assists but does not replace RPIC responsibility."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.19",
    "acsTask": "UA.V.D",
    "status": "draft-review"
  },
  {
    "id": "OPS-INSPECT-001",
    "topic": "Operations",
    "stem": "A preflight inspection reveals a defect that makes the aircraft unsafe. What should the pilot do?",
    "choices": [
      "Do not operate until safe condition is established",
      "Fly only briefly",
      "Ask the client to accept the risk"
    ],
    "rationales": [
      "An unsafe small UAS must not be operated.",
      "Short duration does not establish airworthiness.",
      "Client acceptance does not override the requirement."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.15",
    "acsTask": "UA.V.F",
    "status": "draft-review"
  },
  {
    "id": "OPS-EMERG-001",
    "topic": "Operations",
    "stem": "During an in-flight emergency requiring immediate action, how far may the RPIC deviate from Part 107 rules?",
    "choices": [
      "To the extent necessary to meet the emergency",
      "From every rule for the remainder of the day",
      "Never"
    ],
    "rationales": [
      "The emergency deviation is limited to what is necessary.",
      "It is not a blanket exemption.",
      "The rule expressly permits necessary deviation."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.21",
    "acsTask": "UA.V.C",
    "status": "draft-review"
  },
  {
    "id": "OPS-VO-001",
    "topic": "Operations",
    "stem": "When a visual observer is used, what communication requirement applies?",
    "choices": [
      "Effective communication among required crew",
      "Communication only after landing",
      "No communication if the observer sees the drone"
    ],
    "rationales": [
      "Effective communication must be maintained as specified in the rule.",
      "Delayed communication does not meet the requirement.",
      "Visual awareness alone does not remove the communication requirement."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.33",
    "acsTask": "UA.V.D",
    "status": "draft-review"
  },
  {
    "id": "WX-HORIZ-001",
    "topic": "Weather",
    "stem": "What is the ordinary minimum horizontal distance from clouds?",
    "choices": [
      "2000 ft",
      "500 ft",
      "2000 m"
    ],
    "rationales": [
      "The horizontal minimum is 2000 ft.",
      "500 ft is the below-cloud vertical minimum.",
      "The rule uses feet, not meters."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.51",
    "acsTask": "UA.III.B",
    "status": "draft-review"
  }
];
