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
  }
];
