const curriculumV4 = [
  {
    "id": "REG-ALT-001",
    "topic": "Regulations",
    "stem": "A tower is 180 ft AGL on level terrain. You remain within 300 ft horizontally of it. Under the ordinary structure exception, what is the maximum altitude AGL, assuming all other restrictions permit it?",
    "choices": [
      "580 ft",
      "400 ft",
      "480 ft"
    ],
    "rationales": [
      "On level terrain, 180 + 400 = 580 ft AGL. Section 107.51(b) requires flight within a 400-ft radius and no higher than 400 ft above the structure's immediate uppermost limit. Other restrictions still apply.",
      "400 ft AGL is the ordinary maximum without the structure exception.",
      "480 ft does not follow the stated height plus the permitted 400-ft vertical allowance."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K21b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-REPORT-001",
    "topic": "Regulations",
    "stem": "Repairable property other than the drone sustains exactly $500 in total repair costs, including labor and materials. No serious injury or loss of consciousness occurs. Is §107.9 reporting required solely because of that damage?",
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "acsTask": "UA.I.A",
    "status": "draft-review",
    "acsKnowledge": "UA.I.A.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "AIR-AUTH-001",
    "topic": "Airspace",
    "stem": "A facility map shows 100 ft AGL for your planned site within Class D. You intend to fly at 80 ft AGL. Does the grid alone authorize flight?",
    "choices": [
      "No, obtain applicable ATC authorization",
      "Yes, because the requested height is below the grid value",
      "Yes, if the RPIC has a current certificate and land access"
    ],
    "rationales": [
      "Facility map values inform authorization processing; they are not authorization.",
      "A below-grid flight still needs applicable ATC authorization.",
      "Certification and land access are separate requirements."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K21d",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "PER-MASS-001",
    "topic": "Performance",
    "stem": "A small unmanned aircraft weighs 48 lb with its battery and all other onboard equipment before a 7 lb payload is attached. Does the 55 lb takeoff weight satisfy the ordinary small unmanned aircraft weight definition?",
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "acsTask": "UA.I.A",
    "status": "draft-review",
    "acsKnowledge": "UA.I.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-YIELD-001",
    "topic": "Operations",
    "stem": "A helicopter approaches your survey flight path while you are below 200 ft AGL. What is your priority?",
    "choices": [
      "Yield and remain well clear",
      "Maintain your survey track because you are below the ordinary altitude ceiling",
      "Cross ahead of the helicopter even if separation is not assured"
    ],
    "rationales": [
      "Small UAS must yield right of way and remain well clear.",
      "The altitude ceiling does not give the drone priority.",
      "Passing ahead requires being well clear; do not create a collision hazard."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.37",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K14",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-CERT-001",
    "topic": "Regulations",
    "stem": "Under ordinary U.S. Part 107 certification rules, does passing the initial knowledge test alone authorize a person to act as RPIC?",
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.12",
    "acsTask": "UA.I.C",
    "status": "draft-review",
    "acsKnowledge": "UA.I.C.K3",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K21a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K21c",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
      "Under §107.65, an applicable initial or recurrent qualification must have been completed within the preceding 24 calendar months. This is a recency rule, not an expiration date for the certificate.",
      "The ordinary recency rule is not annual.",
      "36 calendar months exceeds the ordinary recency window."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.65",
    "acsTask": "UA.I.C",
    "status": "draft-review",
    "acsKnowledge": "UA.I.C.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.ecfr.gov/current/title-14/section-107.65",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  {
    "id": "REG-NIGHT-001",
    "topic": "Regulations",
    "stem": "What minimum visibility distance does §107.29 specify for ordinary night anti-collision lighting?",
    "choices": [
      "3 statute miles",
      "1 statute mile",
      "3 nautical miles"
    ],
    "rationales": [
      "The specified minimum is 3 statute miles and the flash rate must be adequate to avoid collision; the RPIC may reduce intensity for safety but not extinguish it under the ordinary rule.",
      "One statute mile is below the specified minimum.",
      "Three nautical miles is a greater distance, not the minimum specified by the rule."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.29",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K25",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-HAZ-001",
    "topic": "Regulations",
    "stem": "A client asks you to transport a substance that is hazardous material as defined in 49 CFR 171.8. May you do so under ordinary Part 107?",
    "choices": [
      "No",
      "Yes, if the total takeoff weight is below 55 lb",
      "Yes, if the shipment remains hazardous material but meets ground-transport packaging rules"
    ],
    "rationales": [
      "Section 107.36 prohibits carriage of hazardous material.",
      "The weight definition does not create a hazmat exception.",
      "Ground-transport packaging compliance does not remove §107.36's carriage prohibition."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.36",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K13",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-PIC-001",
    "topic": "Operations",
    "stem": "A certificated crew member manipulates the controls while another person is designated RPIC. Who retains final operational authority?",
    "choices": [
      "Remote pilot in command",
      "The control operator whenever manipulating the controls",
      "The person designated as visual observer when spotting hazards"
    ],
    "rationales": [
      "The RPIC is directly responsible and final authority.",
      "Manipulating controls does not transfer the designated RPIC's final authority.",
      "Observer duties do not replace RPIC authority."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.19",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-INSPECT-001",
    "topic": "Operations",
    "stem": "Preflight inspection identifies a defect that makes the aircraft unsafe, although the aircraft powers on normally. What should the RPIC do?",
    "choices": [
      "Do not operate until safe condition is established",
      "Conduct a short survey because the startup check succeeded",
      "Continue if the defect is not associated with an electronic warning"
    ],
    "rationales": [
      "An unsafe small UAS must not be operated.",
      "Startup success does not establish safe condition.",
      "An unsafe condition must be corrected even in the absence of a fault indication."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.15",
    "acsTask": "UA.V.F",
    "status": "draft-review",
    "acsKnowledge": "UA.V.F.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.21",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K5",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
      "Under §107.33(a), the RPIC, person manipulating the controls and VO must maintain effective communication at all times when a VO is used.",
      "Communication only after landing does not meet the requirement.",
      "The observer's visual capability does not remove the communication requirement."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.33",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K11",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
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
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K21d",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "AIR-SHELF-001",
    "topic": "Airspace",
    "stem": "Refer to the Norfolk sectional excerpt. What is the lower limit of the Class C shelf labeled over the Chesapeake Bay, north of Norfolk International?",
    "choices": [
      "1,200 ft MSL",
      "1,200 ft AGL",
      "4,000 ft MSL"
    ],
    "rationales": [
      "The chart shows 40 over 12. The lower number is the shelf floor in hundreds of feet MSL.",
      "The chart numbers here use MSL, not height above the local ground or water.",
      "4,000 ft MSL is the upper limit, not the floor."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K1a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
      "scope": "Updated wording, answer and rationale; independent review pending"
    },
    "exhibit": "norfolk-north"
  },
  {
    "id": "AIR-ALT-001",
    "topic": "Airspace",
    "stem": "At the aircraft's location, terrain elevation is 1,200 ft MSL and the aircraft is 300 ft above that terrain. What is its altitude in feet MSL?",
    "choices": [
      "1500 ft",
      "900 ft",
      "300 ft"
    ],
    "rationales": [
      "For the same location and vertical reference, 1,200 + 300 = 1,500 ft MSL.",
      "Subtracting reverses the conversion.",
      "300 ft is the height AGL."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=11",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsMappingStatus": "task-only",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, p. 11, obstacle labels; screenshot unavailable",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-MEF-001",
    "topic": "Airspace",
    "stem": "What does a sectional maximum elevation figure represent?",
    "choices": [
      "A chart quadrangle elevation figure accounting for terrain and obstacles",
      "An ATC authorization ceiling",
      "A guaranteed safe drone altitude"
    ],
    "rationales": [
      "MEFs account for the highest known terrain or obstacles in a chart quadrangle, add applicable allowances, and round upward to hundreds of feet MSL. They are not guaranteed clearance altitudes.",
      "Authorization is separate.",
      "MEFs are not a guarantee of clearance or legality."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=12",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, p. 12, MEF text and notation; screenshot unavailable",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-TFR-001",
    "topic": "Airspace",
    "stem": "A chart shows no controlled airspace at a site. Why check current TFRs anyway?",
    "choices": [
      "Temporary restrictions can apply independently of charted airspace",
      "Class G is exempt from all restrictions",
      "Sectional charts show every active temporary restriction"
    ],
    "rationales": [
      "Current restrictions can change after chart publication.",
      "Uncontrolled airspace does not remove all restrictions.",
      "A printed chart cannot show every current temporary restriction."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.47",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K3",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "WX-WIND-001",
    "topic": "Weather",
    "stem": "Decode 24015G25KT in a METAR.",
    "choices": [
      "Wind from 240° true at 15 kt gusting 25 kt",
      "Wind toward 240° at 25 kt",
      "Wind from 240° magnetic at 15 mph"
    ],
    "rationales": [
      "METAR direction is true and speed is in knots.",
      "Direction is from, not toward; 25 is gust speed.",
      "The reference and units are wrong."
    ],
    "correct": 0,
    "source": "https://aviationweather.gov/help/data/",
    "acsTask": "UA.III.A",
    "status": "draft-review",
    "acsKnowledge": "UA.III.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "NWS Aviation Weather Center product information",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "WX-CEIL-001",
    "topic": "Weather",
    "stem": "A METAR includes SCT005 BKN012 OVC030. What ceiling is reported above the reporting airport?",
    "choices": [
      "1,200 ft",
      "500 ft",
      "3,000 ft"
    ],
    "rationales": [
      "BKN012 is the lowest broken or overcast layer, giving a ceiling 1,200 feet above the reporting airport.",
      "SCT005 reports scattered clouds; a scattered layer does not set the ceiling.",
      "OVC030 is an overcast layer, but BKN012 is already the lower qualifying layer."
    ],
    "correct": 0,
    "source": "https://aviationweather.gov/help/data/",
    "acsTask": "UA.III.A",
    "status": "draft-review",
    "acsKnowledge": "UA.III.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aviationweather.gov/help/data/",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  {
    "id": "WX-TAF-001",
    "topic": "Weather",
    "stem": "What does TEMPO indicate in a TAF?",
    "choices": [
      "Temporary fluctuations during a specified period",
      "Permanent change for the entire forecast",
      "A current observation"
    ],
    "rationales": [
      "TEMPO signals short-lived forecast fluctuations, generally one hour or less per occurrence and less than half the specified period in aggregate.",
      "It does not replace prevailing conditions throughout the forecast.",
      "A TAF is a forecast, not an observation."
    ],
    "correct": 0,
    "source": "https://aviationweather.gov/help/data/",
    "acsTask": "UA.III.A",
    "status": "draft-review",
    "acsKnowledge": "UA.III.A.K3",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "NWS Aviation Weather Center product information",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "WX-DA-001",
    "topic": "Weather",
    "stem": "At the same pressure altitude, warmer air generally causes what change?",
    "choices": [
      "Higher density altitude",
      "Lower density altitude",
      "No change in density altitude"
    ],
    "rationales": [
      "Warmer air is less dense, increasing density altitude.",
      "This reverses the temperature effect.",
      "Density altitude accounts for nonstandard temperature."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=29",
    "acsTask": "UA.III.B",
    "status": "draft-review",
    "acsKnowledge": "UA.III.B.K1a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 Aug 2016, printed p. 21 (PDF p. 29), visual and text review",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "PER-CG-001",
    "topic": "Performance",
    "stem": "Why must an off-center payload be evaluated before flight?",
    "choices": [
      "It can shift center of gravity and reduce control margins",
      "It always improves stability",
      "Only total weight matters"
    ],
    "rationales": [
      "Payload location affects balance and control demands.",
      "An offset is not inherently beneficial.",
      "Weight and distribution both matter."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=37",
    "acsTask": "UA.IV.A",
    "status": "draft-review",
    "acsKnowledge": "UA.IV.A.K1b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 Aug 2016, printed p. 29 (PDF p. 37), visual and text review",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "PER-WIND-001",
    "topic": "Performance",
    "stem": "A drone maintains a true airspeed of 20 kt directly into a steady 25 kt headwind. Taking the intended upwind direction as positive, what is its signed ground-velocity component along that direction?",
    "choices": [
      "−5 kt",
      "5 kt forward",
      "45 kt forward"
    ],
    "rationales": [
      "20 − 25 = −5 kt: it moves downwind at a groundspeed of 5 kt, not forward toward its intended destination.",
      "5 kt is the magnitude, but the motion is downwind (negative), not forward.",
      "Adding the wind would describe a direct tailwind rather than this headwind."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aip_html/part2_enr_section_1.5.html",
    "acsTask": "UA.III.B",
    "status": "draft-review",
    "acsKnowledge": "UA.III.B.K1b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIP ENR 1.5 wind effect; simplified one-dimensional velocity arithmetic independently checked",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "PER-RESERVE-001",
    "topic": "Performance",
    "stem": "Your estimated mission energy use is below battery capacity, but the return wind and recovery time may change. Why plan a reserve?",
    "choices": [
      "To account for uncertainty and contingency needs",
      "To satisfy a fixed percentage that Part 107 prescribes for every aircraft",
      "To replace the need for a return-leg energy estimate"
    ],
    "rationales": [
      "A reserve is a planning margin for changing conditions and contingencies. Section 107.49 requires sufficient available power for the intended operation; it does not prescribe a universal battery reserve percentage.",
      "Part 107 does not mandate a universal reserve percentage.",
      "A reserve supplements rather than replaces the route and return energy assessment."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "acsTask": "UA.IV.A",
    "status": "draft-review",
    "acsMappingStatus": "task-only",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "§107.49(d) sufficient available power and (b) contingency planning; reserve is a planning practice, not fixed regulatory percentage",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "PER-DA-001",
    "topic": "Performance",
    "stem": "How can high density altitude affect rotorcraft performance?",
    "choices": [
      "Reduced air density can reduce available thrust margin",
      "It guarantees longer endurance",
      "It eliminates payload limitations"
    ],
    "rationales": [
      "Lower density can require more effort to produce lift; aircraft-specific performance matters.",
      "Endurance is not guaranteed.",
      "Manufacturer limits still apply."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook/hfh_ch07.pdf#page=2",
    "acsTask": "UA.III.B",
    "status": "draft-review",
    "acsKnowledge": "UA.III.B.K1a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA helicopter handbook ch. 7 indexed passage; FAA-G-8082-22 printed pp. 21–22 visually checked for density and performance; aircraft-specific caveat",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-FATIGUE-001",
    "topic": "Operations",
    "stem": "A remote pilot recognizes fatigue that impairs safe control, although the crew has a rested visual observer. What should happen?",
    "choices": [
      "Delay or arrange a qualified fit replacement",
      "Continue because the observer can supply traffic information",
      "Continue if automation reduces the pilot's workload"
    ],
    "rationales": [
      "Section 107.17 precludes participation when a known or reasonably apparent condition would interfere with safe operation.",
      "A rested observer cannot restore an impaired pilot's fitness.",
      "Automation does not remove the §107.17 fitness requirement."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.17",
    "acsTask": "UA.V.E",
    "status": "draft-review",
    "acsKnowledge": "UA.V.E.K5",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-PAVE-001",
    "topic": "Operations",
    "stem": "A client insists on meeting a survey deadline despite a known safety concern. In PAVE, how is the client's deadline classified?",
    "choices": [
      "External pressures",
      "Aircraft",
      "Environment"
    ],
    "rationales": [
      "A deadline is external pressure.",
      "Aircraft concerns equipment and performance.",
      "Weather and site hazards belong to environment; the client's demand is an external pressure."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=63",
    "acsTask": "UA.V.D",
    "status": "draft-review",
    "acsKnowledge": "UA.V.D.K5",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 printed pp. 55–56 (PDF pp. 63–64), visually inspected",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-LOST-001",
    "topic": "Operations",
    "stem": "Before a flight near a bridge, why review the aircraft's specific lost-control-link behavior and settings?",
    "choices": [
      "To assess whether the configured contingency is suitable for the site",
      "To assume automatic return follows the outbound flight path exactly",
      "To use the configured return altitude as airspace authorization"
    ],
    "rationales": [
      "Check the aircraft manufacturer’s lost-link behavior. FAA preflight guidance calls for verifying the control links and considering foreseeable contingencies; the correct response depends on the aircraft, its setup and the site.",
      "A return path cannot be assumed from the outbound track.",
      "A programmed altitude never substitutes for airspace authorization."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_107-2A.pdf#page=20",
    "acsTask": "UA.V.C",
    "status": "draft-review",
    "acsKnowledge": "UA.V.C.K3",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_107-2A.pdf#page=20",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  {
    "id": "REG-RID-001",
    "topic": "Regulations",
    "stem": "A registered drone uses built-in Standard Remote ID. Which locations does it broadcast?",
    "choices": [
      "Aircraft and control station",
      "Aircraft and takeoff location only",
      "Only the aircraft"
    ],
    "rationales": [
      "Standard Remote ID includes control station location.",
      "Takeoff location is associated with broadcast modules.",
      "Aircraft location alone is incomplete."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-89.305",
    "acsTask": "UA.I.F",
    "status": "draft-review",
    "acsKnowledge": "UA.I.F.K6",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-RID-002",
    "topic": "Regulations",
    "stem": "Under the ordinary FRIA provision, where must an unequipped drone and the person manipulating its controls remain?",
    "choices": [
      "Both within the FRIA, with the aircraft visible to that person throughout",
      "The drone within the FRIA but the person outside",
      "The drone outside the FRIA if below 100 feet"
    ],
    "rationales": [
      "Section 89.115(b) requires both to remain inside and the control operator to see the aircraft throughout.",
      "The control operator must also be inside.",
      "Low altitude does not remove the geographic condition."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-89.115",
    "acsTask": "UA.I.F",
    "status": "draft-review",
    "acsKnowledge": "UA.I.F.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-REG-001",
    "topic": "Regulations",
    "stem": "A 240 gram drone is used for a paid mapping job under Part 107. Is registration required?",
    "choices": [
      "Yes",
      "No, because it is under 250 grams",
      "Only if flown in controlled airspace"
    ],
    "rationales": [
      "Part 107 aircraft must be registered under the applicable registration rules, even below 250 g. Section 48.15(b)'s 0.55 lb exception is restricted to exclusively qualifying recreational operations.",
      "The weight exception does not apply to a Part 107 mapping flight.",
      "The registration requirement does not depend on airspace class."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-48.15",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K1",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-REG-002",
    "topic": "Regulations",
    "stem": "What is the ordinary renewal interval for an aircraft registration issued under Part 48 for Part 107 operations?",
    "choices": [
      "Three years",
      "24 calendar months",
      "One year"
    ],
    "rationales": [
      "A Part 48 certificate for non-exclusively-recreational operations ordinarily expires three years after issuance unless renewed; it may terminate earlier.",
      "24 calendar months relates to pilot recency.",
      "One year is not the ordinary registration term."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-48.100",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K1",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-OOP-001",
    "topic": "Regulations",
    "stem": "A drone weighs 0.54 lb including everything on board or attached, but has exposed rotating parts that would lacerate skin on impact with a person. Does it satisfy Category 1 aircraft eligibility?",
    "choices": [
      "No",
      "Yes, weight alone qualifies it",
      "Yes, if the pilot has a certificate"
    ],
    "rationales": [
      "Section 107.110(a) requires both a weight of 0.55 lb or less throughout the operation and no exposed rotating parts that would lacerate human skin on impact.",
      "Weight alone is insufficient.",
      "The pilot's certificate does not change aircraft eligibility."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.110",
    "acsTask": "UA.I.E",
    "status": "draft-review",
    "acsKnowledge": "UA.I.E.K3a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-OOP-002",
    "topic": "Regulations",
    "stem": "May a Category 3 aircraft operate over an open-air assembly under ordinary Category 3 rules?",
    "choices": [
      "No",
      "Yes, if Remote ID is active",
      "Yes, if everyone is notified"
    ],
    "rationales": [
      "Category 3 prohibits operations over open-air assemblies.",
      "Remote ID does not remove that prohibition.",
      "Notice alone does not remove the prohibition."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.125",
    "acsTask": "UA.I.E",
    "status": "draft-review",
    "acsKnowledge": "UA.I.E.K3c",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-OOP-003",
    "topic": "Regulations",
    "stem": "A Category 1 aircraft will maintain sustained flight over an open-air assembly. What additional condition applies?",
    "choices": [
      "Meet applicable Remote ID requirements for sustained flight over an open-air assembly",
      "A recreational registration only",
      "No additional condition"
    ],
    "rationales": [
      "Section 107.110(b) requires compliance with §89.110 or §89.115(a); an unequipped FRIA operation alone does not satisfy this sustained-flight provision.",
      "Recreational registration is not sufficient.",
      "Category 1 eligibility alone is insufficient."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.110",
    "acsTask": "UA.I.E",
    "status": "draft-review",
    "acsKnowledge": "UA.I.E.K3a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-OOP-004",
    "topic": "Regulations",
    "stem": "Which category is based on an aircraft airworthiness certificate under Part 21?",
    "choices": [
      "Category 4",
      "Category 1",
      "Category 3"
    ],
    "rationales": [
      "Category 4 uses Part 21 airworthiness certification and applicable operating limitations.",
      "Category 1 uses weight and rotating-part criteria.",
      "Category 3 uses performance-based eligibility."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.140",
    "acsTask": "UA.I.E",
    "status": "draft-review",
    "acsKnowledge": "UA.I.E.K3d",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-VEH-001",
    "topic": "Regulations",
    "stem": "A Category 2 drone plans sustained flight directly over occupants of moving vehicles on an unrestricted public road. Does the ordinary moving-vehicle rule permit this?",
    "choices": [
      "No",
      "Yes, because Category 2 permits all vehicle operations",
      "Yes, if the drone is registered"
    ],
    "rationales": [
      "Under §107.145(b), a Category 1–3 operation must either remain within or over a closed/restricted-access site with occupants on notice, or avoid sustained flight over moving vehicles. Sustained flight on the unrestricted road does not satisfy either option.",
      "Category 2 eligibility alone does not meet the moving-vehicle operating rule.",
      "Registration does not remove this operating restriction."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.145",
    "acsTask": "UA.I.E",
    "status": "draft-review",
    "acsKnowledge": "UA.I.E.K6",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-NIGHT-002",
    "topic": "Regulations",
    "stem": "A night-qualified remote pilot plans a compliant night operation inside Class D, using compliant anti-collision lighting. Which additional airspace approval is required?",
    "choices": [
      "Prior ATC authorization",
      "A night-operation waiver instead of ATC authorization",
      "A property-access agreement in place of ATC authorization"
    ],
    "rationales": [
      "Night eligibility does not replace airspace authorization.",
      "Ordinary compliant night flight does not require a night waiver solely because it occurs at night; §107.41 still applies.",
      "Property access is not airspace authorization."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-SUP-001",
    "topic": "Regulations",
    "stem": "An uncertificated trainee wants to operate the controls during a paid survey. Which condition permits this under ordinary Part 107?",
    "choices": [
      "Direct supervision by an RPIC able to immediately take control",
      "A client watches the trainee",
      "The trainee passed the test but has no certificate or supervision"
    ],
    "rationales": [
      "Direct supervision and immediate takeover ability satisfy the rule.",
      "Client observation is not qualifying supervision.",
      "Passing the exam alone does not confer privileges."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.12",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K4a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-MOVE-001",
    "topic": "Regulations",
    "stem": "A pilot operates from a moving boat over a sparsely populated area, collecting survey imagery without transporting another person's property for compensation or hire. Is the moving-vehicle condition met?",
    "choices": [
      "Yes, assuming other applicable rules are met",
      "No, all operation from moving boats is prohibited",
      "Only if the boat is anchored"
    ],
    "rationales": [
      "The ordinary land or water vehicle exception applies to these facts.",
      "Moving boats are not categorically prohibited.",
      "Anchoring is not required by this exception."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.25",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K7",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-MULTI-001",
    "topic": "Regulations",
    "stem": "A single RPIC plans to supervise two simultaneous automated survey flights, each with its own control operator. No applicable waiver exists. May that RPIC act in both operations?",
    "choices": [
      "No",
      "Yes, because separate operators manipulate each set of controls",
      "Yes, because the aircraft fly separate automated routes"
    ],
    "rationales": [
      "One person cannot serve in the specified roles for multiple aircraft simultaneously.",
      "Separate control operators do not remove the restriction on acting as RPIC for multiple aircraft simultaneously.",
      "Separate routes and automation do not create an exception."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.35",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K12",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-NIGHT-003",
    "topic": "Regulations",
    "stem": "Night anti-collision lights create glare that interferes with safe operation. What may the RPIC do under the ordinary rule?",
    "choices": [
      "Reduce intensity if safety warrants, but not turn them off",
      "Turn lights off whenever desired",
      "Never change intensity"
    ],
    "rationales": [
      "The rule allows a safety-based reduction, not extinguishment.",
      "Turning them off is not authorized by this provision.",
      "A safety-based intensity reduction is allowed."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.29",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K25",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-REPORT-002",
    "topic": "Regulations",
    "stem": "A drone suffers $1,800 in damage. Repairable property other than the drone incurs $200 in total repair costs; there is no serious injury or loss of consciousness. Is §107.9 reporting required on these facts alone?",
    "choices": [
      "No",
      "Yes, because combined aircraft and other-property repair costs exceed $500",
      "Yes, because damage to the drone alone exceeds $500"
    ],
    "rationales": [
      "The property threshold excludes damage to the small unmanned aircraft itself.",
      "Aircraft damage is excluded from the property-damage calculation.",
      "The $500 threshold concerns other property, not the small unmanned aircraft itself."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "acsTask": "UA.I.A",
    "status": "draft-review",
    "acsKnowledge": "UA.I.A.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-REPORT-003",
    "topic": "Regulations",
    "stem": "A bystander briefly loses consciousness as a result of a small unmanned aircraft operation. There is no property damage. What is required under §107.9?",
    "choices": [
      "Report to FAA within 10 calendar days",
      "Report only if medical bills exceed $500",
      "No report if consciousness returns"
    ],
    "rationales": [
      "Loss of consciousness independently triggers reporting.",
      "The property threshold is separate.",
      "Recovery does not cancel this trigger."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "acsTask": "UA.I.A",
    "status": "draft-review",
    "acsKnowledge": "UA.I.A.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-EMERG-001",
    "topic": "Regulations",
    "stem": "After an immediate in-flight emergency requires deviation from a Part 107 rule, when is a written deviation report required under §107.21?",
    "choices": [
      "When requested by the Administrator",
      "Always within 24 hours",
      "Never"
    ],
    "rationales": [
      "The written deviation report is required on request.",
      "The section does not impose this automatic deadline.",
      "The Administrator can require the report."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.21",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K5",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-RETEST-001",
    "topic": "Regulations",
    "stem": "An applicant fails the initial knowledge test. How long must they wait before reapplying for the test?",
    "choices": [
      "14 calendar days",
      "24 calendar months",
      "7 business days"
    ],
    "rationales": [
      "Section 107.71 specifies the waiting period.",
      "This confuses recency with retesting.",
      "Seven business days is not the rule."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.71",
    "acsTask": "UA.I.C",
    "status": "draft-review",
    "acsMappingStatus": "task-only",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-TEMP-001",
    "topic": "Regulations",
    "stem": "What is the maximum duration of a temporary remote pilot certificate under §107.64?",
    "choices": [
      "120 calendar days",
      "30 days",
      "24 calendar months"
    ],
    "rationales": [
      "A temporary certificate may be issued for up to 120 calendar days and can expire earlier.",
      "Thirty days is not the maximum.",
      "Recency is a separate concept."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.64",
    "acsTask": "UA.I.C",
    "status": "draft-review",
    "acsMappingStatus": "task-only",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-DROP-001",
    "topic": "Regulations",
    "stem": "A survey team wants to release a lightweight marker from a drone. Does §107.23(b) impose a categorical prohibition on dropping objects?",
    "choices": [
      "No; dropping an object in a manner creating undue hazard is prohibited",
      "Yes, even if the release creates no undue hazard",
      "No, provided the object weighs less than 0.55 lb, regardless of risk"
    ],
    "rationales": [
      "The rule addresses undue hazard; other rules may apply.",
      "The provision addresses undue hazard, not all drops.",
      "The Category 1 weight criterion does not establish permission to create an undue hazard."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.23",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K6b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-ADS-001",
    "topic": "Regulations",
    "stem": "A drone is equipped with ADS-B Out and Standard Remote ID. Without specific Administrator authorization, may the pilot operate ADS-B Out in transmit mode under Part 107?",
    "choices": [
      "No, unless authorized by the Administrator",
      "Yes, if operating in controlled airspace with ordinary ATC authorization",
      "Yes, if ADS-B Out is used in addition to Standard Remote ID"
    ],
    "rationales": [
      "Transmit mode requires specific authorization.",
      "Ordinary airspace authorization does not itself authorize ADS-B Out transmission under §107.53.",
      "Part 89 compliance is separate from the Part 107 transmit prohibition."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.53",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K28",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "REG-CERT-002",
    "topic": "Regulations",
    "stem": "A local law enforcement officer requests inspection of a remote pilot's certificate and identification while the pilot exercises certificate privileges. What must the pilot do?",
    "choices": [
      "Present the certificate and identification",
      "Refuse because only FAA staff can inspect",
      "Provide only the aircraft registration"
    ],
    "rationales": [
      "Local law enforcement is included among authorized requesters.",
      "Inspection authority is not limited to FAA staff.",
      "Aircraft registration is not a substitute."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.7",
    "acsTask": "UA.I.A",
    "status": "draft-review",
    "acsKnowledge": "UA.I.A.K5",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "AIR-SYM-001",
    "topic": "Airspace",
    "stem": "Which line convention normally depicts a Class C boundary on a sectional chart?",
    "choices": [
      "Solid magenta",
      "Dashed blue",
      "Solid blue"
    ],
    "rationales": [
      "Solid magenta identifies Class C boundaries.",
      "Dashed blue normally denotes Class D.",
      "Solid blue normally denotes Class B."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=16",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K1b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, pp. 15–17 and 26–27, indexed text; screenshots inaccessible",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-SYM-002",
    "topic": "Airspace",
    "stem": "A dashed blue boundary encloses a towered airport. What class does this convention normally indicate?",
    "choices": [
      "Class D",
      "Class B",
      "Class G"
    ],
    "rationales": [
      "Dashed blue denotes Class D; check vertical limits and effective hours.",
      "Class B boundaries are solid blue.",
      "Class G is not depicted by dashed blue."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=16",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K1c",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, pp. 15–17 and 26–27, indexed text; screenshots inaccessible",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-SYM-003",
    "topic": "Airspace",
    "stem": "A sectional uses a magenta transition vignette at an airspace boundary. What floor does that convention depict on its applicable side?",
    "choices": [
      "Class E beginning at 700 ft AGL on the applicable side of the vignette",
      "Class E beginning at the surface",
      "Class E beginning at 1,200 ft AGL"
    ],
    "rationales": [
      "The magenta vignette marks the 700 ft AGL floor; use its orientation, adjacent boundaries and effective-time annotations to locate the applicable area.",
      "The dashed magenta convention depicts a Class E surface boundary, not a transition vignette.",
      "A magenta transition vignette identifies a 700-ft floor rather than a 1,200-ft floor."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=17",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K1d",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, pp. 15–17 and 26–27, indexed text; screenshots inaccessible",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-SHELF-002",
    "topic": "Airspace",
    "stem": "Refer to the Norfolk sectional excerpt. In the Class C shelf sector labeled 40/20 near Willoughby Spit, assume terrain is 30 ft MSL and you fly 350 ft AGL. Consider only that shelf. Where are you relative to its floor?",
    "choices": [
      "Below the shelf; the aircraft is at 380 ft MSL",
      "At the shelf floor; the aircraft is at 2,000 ft MSL",
      "In the shelf; its floor is 200 ft MSL"
    ],
    "rationales": [
      "30 + 350 = 380 ft MSL. The lower chart number 20 means 2,000 ft MSL, so the stated flight is below this shelf. Other airspace and restrictions are not evaluated.",
      "2,000 ft MSL is the charted floor, not the aircraft altitude in this scenario.",
      "Charted shelf numbers are in hundreds of feet MSL. The 20 marks 2,000 feet."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K1b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
      "scope": "Updated wording, answer and rationale; independent review pending"
    },
    "exhibit": "norfolk-spit"
  },
  {
    "id": "AIR-E-001",
    "topic": "Airspace",
    "stem": "A flight will enter the lateral boundaries of an active Class E surface area designated for an airport. What does §107.41 require?",
    "choices": [
      "Prior ATC authorization",
      "No authorization if the aircraft stays below 400 ft AGL",
      "An airport traffic advisory call in place of authorization"
    ],
    "rationales": [
      "Airport-designated surface Class E is included in §107.41.",
      "The altitude limit does not exempt entry into an airport-designated surface area.",
      "A radio advisory call is not an issued ATC authorization."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "AIR-E-002",
    "topic": "Airspace",
    "stem": "Assume your aircraft remains in Class G beneath a Class E transition area beginning at 700 ft AGL, with no other controlled-airspace boundary. Is §107.41 authorization required solely because Class E is overhead?",
    "choices": [
      "No",
      "Yes, all Class E requires authorization",
      "Yes, within five miles of any airport"
    ],
    "rationales": [
      "The aircraft stays outside the listed airspace; other rules still apply.",
      "The rule specifies certain classes and airport-designated surface E.",
      "Distance alone does not establish the requirement."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "AIR-GRID-001",
    "topic": "Airspace",
    "stem": "At a LAANC-enabled off-airport Class C site, the grid shows 100 ft AGL. Your requested maximum is 200 ft AGL. What is the appropriate action?",
    "choices": [
      "Request further coordination or adjust the mission and obtain authorization",
      "Submit a routine 100-ft request and fly to 200 ft once it is approved",
      "Submit a routine 200-ft request and treat submission as approval"
    ],
    "rationales": [
      "Above-grid requests may receive further coordination, not automatic approval.",
      "An authorization for 100 ft does not permit 200 ft.",
      "An above-grid request requires further coordination and approval before operation."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/uas/getting_started/laanc",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA LAANC guidance and facility map FAQ",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-GRID-002",
    "topic": "Airspace",
    "stem": "A LAANC-enabled off-airport site has a zero-foot facility grid. What does this mean for an otherwise eligible Part 107 operation?",
    "choices": [
      "No positive altitude is available for routine automatic approval based on that grid; request applicable coordination",
      "The grid itself prohibits all future requests for that location",
      "A routine near-real-time positive-altitude approval is available if the request is below 400 ft"
    ],
    "rationales": [
      "A zero grid does not itself grant approval; eligible requests may be considered through further coordination.",
      "FAA permits eligible above-grid further-coordination requests including zero-foot grids.",
      "A general ceiling does not provide routine automatic positive-altitude approval on a zero grid."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/uas/getting_started/laanc",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA LAANC guidance and facility map FAQ",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-AUTH-002",
    "topic": "Airspace",
    "stem": "Your authorization permits 100 ft AGL but the facility map later shows 200 ft. What is your applicable authorization limit?",
    "choices": [
      "100 ft until the authorization is changed",
      "200 ft automatically",
      "400 ft"
    ],
    "rationales": [
      "Comply with the issued terms; a map change is not an amended approval.",
      "A grid is not approval.",
      "The general ceiling does not supersede the terms."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/uas/commercial_operators/uas_facility_maps/faq",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA LAANC guidance and facility map FAQ",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-AUTH-003",
    "topic": "Airspace",
    "stem": "A contractor plans a small UAS operation on airport property within controlled airspace. Which FAA application route is specified for this operation?",
    "choices": [
      "FAADroneZone, with applicable airport coordination",
      "LAANC further coordination because the airport is LAANC-enabled",
      "Routine LAANC approval if the proposed altitude is below the grid"
    ],
    "rationales": [
      "FAA guidance directs on-airport requests through DroneZone.",
      "FAA directs on-airport controlled-airspace requests through DroneZone regardless of LAANC availability.",
      "A below-grid flight on the airport still follows the on-airport DroneZone process."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/airports/new_entrants/on_airport_operations",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA on-airport operations FAQ",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-AUTH-004",
    "topic": "Airspace",
    "stem": "Your intended controlled-airspace flight is at a facility not enabled for LAANC. What is the ordinary FAA airspace-authorization application route?",
    "choices": [
      "FAADroneZone manual authorization",
      "Submit the request through the adjacent airport's LAANC coverage",
      "Obtain airport management consent instead of FAA authorization"
    ],
    "rationales": [
      "The FAA offers a manual application process.",
      "An adjacent facility's coverage cannot substitute for the appropriate authorization.",
      "Airport management consent alone does not satisfy §107.41."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/uas/getting_started/laanc",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA LAANC guidance and facility map FAQ",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-AUTH-005",
    "topic": "Airspace",
    "stem": "Your above-grid further-coordination request is pending at the scheduled launch time. You have no other applicable airspace authorization. What should you do?",
    "choices": [
      "Do not begin the operation requiring authorization",
      "Fly at the requested height because the application was submitted at least 72 hours ahead",
      "Fly below the grid altitude without obtaining a separate applicable authorization"
    ],
    "rationales": [
      "Approval is required before entering applicable airspace.",
      "The advance submission requirement is not a guarantee of approval.",
      "The facility grid alone does not authorize a below-grid flight."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/uas/getting_started/laanc",
    "acsTask": "UA.II.B",
    "status": "draft-review",
    "acsKnowledge": "UA.II.B.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA LAANC guidance and facility map FAQ",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-MEF-002",
    "topic": "Airspace",
    "stem": "A sectional quadrant shows a large 2 followed by a smaller 8. What elevation does this MEF represent?",
    "choices": [
      "2,800 ft MSL",
      "280 ft AGL",
      "28,000 ft MSL"
    ],
    "rationales": [
      "MEF notation omits the final two digits.",
      "It uses MSL, not AGL.",
      "The digits represent hundreds of feet."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=12",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, p. 12, MEF text and notation; screenshot unavailable",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-MEF-003",
    "topic": "Airspace",
    "stem": "What does a maximum elevation figure represent?",
    "choices": [
      "A rounded estimate accounting for the highest terrain and obstacles in a quadrant",
      "The permitted drone altitude in that quadrant",
      "The airport elevation at the center of the quadrant"
    ],
    "rationales": [
      "The figure incorporates known elevation data and applicable allowances, rounded upward to the next hundred feet. It is not an independently field-verified clearance altitude.",
      "It does not grant flight permission.",
      "It is not tied to a single airport."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=12",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, p. 12, MEF text and notation; screenshot unavailable",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-OBS-001",
    "topic": "Airspace",
    "stem": "Refer to the Norfolk sectional excerpt. Just west of the Buckroe Beach shoreline, locate the obstacle marked 524 (516). How high is the top above the ground at that obstacle?",
    "choices": [
      "516 ft",
      "524 ft",
      "8 ft"
    ],
    "rationales": [
      "516 feet is the parenthetical height above ground at the obstacle.",
      "524 feet is the top elevation above mean sea level.",
      "Subtracting gives an implied base elevation of 8 feet MSL, not the obstacle height."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=11",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=11",
      "scope": "Updated wording, answer and rationale; independent review pending"
    },
    "exhibit": "norfolk-buckroe"
  },
  {
    "id": "AIR-OBS-002",
    "topic": "Airspace",
    "stem": "An obstacle is labeled 780 (320), meaning top elevation 780 ft MSL and height 320 ft AGL. What is the implied ground elevation at its base?",
    "choices": [
      "460 ft MSL",
      "1,100 ft MSL",
      "320 ft MSL"
    ],
    "rationales": [
      "780 minus 320 equals 460.",
      "Adding the height double-counts it.",
      "320 is the height above ground."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=11",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, p. 11, obstacle labels; screenshot unavailable",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "AIR-SUA-001",
    "topic": "Airspace",
    "stem": "Which two types of special use airspace are regulatory under Part 73?",
    "choices": [
      "Prohibited and restricted areas",
      "MOAs and alert areas",
      "Warning areas and controlled firing areas"
    ],
    "rationales": [
      "The FAA classifies prohibited and restricted areas as regulatory SUA.",
      "MOAs and alert areas are nonregulatory SUA.",
      "Warning and controlled firing areas are nonregulatory SUA."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap3_section_4.html",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 3-4",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-SUA-002",
    "topic": "Airspace",
    "stem": "Your proposed survey lies within an active restricted area at the planned altitude. What is the prudent next step?",
    "choices": [
      "Do not enter without applicable permission from the responsible agency",
      "Assume 400 ft AGL makes the restriction irrelevant",
      "Use a facility grid as permission to enter"
    ],
    "rationales": [
      "Under §107.45, obtain permission from the using or controlling agency, as appropriate, before operating within applicable prohibited or restricted airspace.",
      "The ordinary altitude ceiling does not override the airspace restriction.",
      "A facility map is not agency permission to enter restricted airspace."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.45",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending",
      "lastFocusedCheck": "2026-12-07",
      "focusedCheckScope": "Direct section retrieved; stem, key, distractor explanations refined or confirmed; independent approval pending."
    }
  },
  {
    "id": "AIR-SUA-003",
    "topic": "Airspace",
    "stem": "An MOA is charted near your survey volume. What should guide the decision about operating there?",
    "choices": [
      "Check its altitude limits, activity status and associated hazards before deciding",
      "Assume the activity is inactive because the flight is below 400 ft AGL",
      "Use the published schedule as conclusive proof that no military activity is occurring"
    ],
    "rationales": [
      "MOAs can involve hazardous military activity and changing status.",
      "Low altitude does not eliminate military activity or other hazards.",
      "Schedules may change; obtain current status and evaluate actual dimensions."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap3_section_4.html",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 3-4",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-SUA-004",
    "topic": "Airspace",
    "stem": "A temporary MOA may overlap your proposed route but is not depicted on your printed sectional. Which information should you consult?",
    "choices": [
      "Current NOTAMs and FAA SUA information",
      "Only the sectional's charted permanent SUA schedule",
      "Only the airport facility-map altitude grid"
    ],
    "rationales": [
      "Temporary areas may not appear on printed charts.",
      "A temporary MOA may not be charted; check domestic notices, current SUA status and relevant NOTAMs.",
      "Facility grids do not establish temporary SUA status."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap3_section_4.html",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 3-4",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-TFR-002",
    "topic": "Airspace",
    "stem": "A TFR notice may affect your planned survey. Which information must be evaluated before deciding whether the flight is allowed?",
    "choices": [
      "Its geographic limits, altitude, effective period and applicable restrictions",
      "Only the lateral radius and center point",
      "Only the effective time and event name"
    ],
    "rationales": [
      "All listed dimensions and conditions matter.",
      "The altitude limits, effective time and restrictions also matter.",
      "The geographic volume and specific restrictions must also be evaluated."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/uas/getting_started/where_can_i_fly/airspace_restrictions/tfr",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K3",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA operating restrictions and 107.47",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-TFR-003",
    "topic": "Airspace",
    "stem": "An existing controlled-airspace authorization overlaps a newly effective TFR. What should the pilot do?",
    "choices": [
      "Check the TFR and refrain from any operation it prohibits unless separately permitted",
      "Fly because the earlier authorization overrides it",
      "Fly below the facility grid without checking"
    ],
    "rationales": [
      "Section 107.47 requires RPIC compliance with the applicable restrictions under §§91.137–91.145 and 99.7. An existing airspace authorization does not by itself satisfy those restrictions.",
      "An earlier controlled-airspace authorization is not automatically permission to operate contrary to a new TFR.",
      "A facility map altitude does not establish compliance with a flight restriction."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.47",
    "acsTask": "UA.II.A",
    "status": "draft-review",
    "acsKnowledge": "UA.II.A.K3",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA operating restrictions and 107.47",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending",
      "lastFocusedCheck": "2026-12-07",
      "focusedCheckScope": "Direct section retrieved; stem, key, distractor explanations refined or confirmed; independent approval pending."
    }
  },
  {
    "id": "AIR-CS-001",
    "topic": "Airspace",
    "stem": "You need published airport communication frequencies, operating hours and operational remarks in addition to a sectional chart. Which FAA publication should you consult?",
    "choices": [
      "Chart Supplement",
      "UAS Facility Maps",
      "Aviation Weather Handbook"
    ],
    "rationales": [
      "Chart Supplements provide airport, communications and operational information.",
      "Facility maps support UAS authorization processing, not complete airport data.",
      "A weather handbook teaches weather concepts rather than current airport-specific information."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dafd/",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6b",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA Chart Supplement index",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "AIR-CT-001",
    "topic": "Airspace",
    "stem": "What does CT followed by a frequency in a VFR airport information block normally identify?",
    "choices": [
      "Control tower primary VHF frequency",
      "Cloud top altitude",
      "Aircraft registration number"
    ],
    "rationales": [
      "CT denotes control tower information.",
      "Cloud top altitude is unrelated.",
      "Registration is unrelated."
    ],
    "correct": 0,
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260122.pdf#page=21",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K6a",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "chart-text-checked",
      "reference": "FAA Chart Users' Guide Jan 22 2026, p. 21, CT primary VHF frequency; indexed text",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-CTAF-001",
    "topic": "Operations",
    "stem": "At a non-towered airport, what is the purpose of the designated CTAF?",
    "choices": [
      "Traffic advisory communications",
      "Continuous broadcast of the recorded terminal information service",
      "Issuing ATC clearances to aircraft in the traffic pattern"
    ],
    "rationales": [
      "It is a shared advisory frequency for airport traffic.",
      "ATIS supplies recorded or automated terminal information; it is not CTAF.",
      "CTAF advisory calls are not ATC clearances."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_1.html",
    "acsTask": "UA.V.A",
    "acsKnowledge": "UA.V.A.K2",
    "status": "draft-review",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 4-1-9 and UAS AIP ENR 8.8",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "OPS-RADIO-001",
    "topic": "Operations",
    "stem": "You monitor the designated CTAF near a non-towered airport and hear no traffic calls. What conclusion is justified?",
    "choices": [
      "Silence does not establish that the airspace is clear",
      "The traffic pattern is empty until a radio call is heard",
      "Aircraft without active radio transmissions are required to avoid the airport"
    ],
    "rationales": [
      "Some traffic may not be transmitting; continue visual scanning.",
      "Aircraft may be present without transmitting; keep scanning.",
      "Radio silence does not prohibit aircraft from operating there."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/Air_traffic/publications/atpubs/aIP_html/part2_enr_section_8.8.html",
    "acsTask": "UA.V.A",
    "acsKnowledge": "UA.V.A.K2",
    "status": "draft-review",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 4-1-9 and UAS AIP ENR 8.8",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "OPS-RADIO-002",
    "topic": "Operations",
    "stem": "A Part 107 pilot possesses a handheld aviation radio but has no applicable authority to transmit. What is the appropriate use near an airport?",
    "choices": [
      "Monitor for awareness without unauthorized transmission",
      "Transmit routine position calls solely because Part 107 certification has been issued",
      "Contact the control tower by radio to obtain an ordinary airspace authorization"
    ],
    "rationales": [
      "The FAA encourages listening; transmission can violate FCC rules.",
      "A remote pilot certificate does not itself confer authority to transmit.",
      "FAA AIP ENR 8.8 directs small UAS operators to the appropriate authorization process rather than ad hoc radio requests."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/Air_traffic/publications/atpubs/aIP_html/part2_enr_section_8.8.html",
    "acsTask": "UA.V.A",
    "acsKnowledge": "UA.V.A.K2",
    "status": "draft-review",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 4-1-9 and UAS AIP ENR 8.8",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "OPS-TOWER-001",
    "topic": "Operations",
    "stem": "The published hours of a part-time control tower end during your planned survey. What should you consult before deciding whether the flight remains appropriate?",
    "choices": [
      "Current published tower hours, airspace status and applicable advisory frequency",
      "The daytime tower frequency alone, assuming airspace status is unchanged",
      "Only the sectional's airport color, assuming it determines current effective hours"
    ],
    "rationales": [
      "Use the current Chart Supplement and NOTAMs to check the tower schedule and applicable advisory frequency, and verify the effective airspace designation for the actual time. Don’t assume every part-time tower leaves the same class of airspace.",
      "The daytime tower frequency alone does not establish the off-hours airspace or applicable frequency.",
      "The sectional airport color by itself does not establish effective hours."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_1.html",
    "acsTask": "UA.V.A",
    "acsKnowledge": "UA.V.A.K1",
    "status": "draft-review",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_1.html",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  {
    "id": "OPS-PATTERN-001",
    "topic": "Operations",
    "stem": "While monitoring traffic, you hear an aircraft report downwind for the active runway. What is its expected direction relative to landing?",
    "choices": [
      "Parallel to the runway in the direction opposite landing",
      "Parallel to the runway in the same direction as landing",
      "Perpendicular to the runway approaching its extended centerline"
    ],
    "rationales": [
      "Downwind is opposite the landing direction and parallel to the runway.",
      "The upwind/departure direction is not the downwind direction.",
      "A perpendicular leg approaching the extended centerline describes base."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_3.html",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 4-3-3",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "OPS-PATTERN-002",
    "topic": "Operations",
    "stem": "An aircraft reports final for the active runway. Where is it generally headed?",
    "choices": [
      "Toward the runway for landing",
      "Parallel to the runway in the opposite direction of landing",
      "Perpendicular to the runway toward the extended centerline"
    ],
    "rationales": [
      "Final is the approach leg aligned with the landing runway.",
      "The first describes downwind.",
      "The second describes base, not final."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_3.html",
    "acsTask": "UA.V.B",
    "status": "draft-review",
    "acsKnowledge": "UA.V.B.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "guidance-checked",
      "reference": "FAA AIM 4-3-3",
      "scope": "keyed answer and distractors reviewed against retrieved guidance; independent approval pending"
    }
  },
  {
    "id": "OPS-AIRPORT-001",
    "topic": "Operations",
    "stem": "A Class G survey route crosses a heliport's traffic pattern and would interfere with arriving aircraft. What must the RPIC do?",
    "choices": [
      "Revise or postpone the mission to avoid interference",
      "Proceed once the crew monitors the advisory frequency, despite the interference",
      "Proceed below 400 ft AGL even though interference is expected"
    ],
    "rationales": [
      "Airport and heliport interference is prohibited regardless of class.",
      "Monitoring advisory calls does not permit interference.",
      "The altitude limit does not supersede the prohibition on interfering with airport or heliport operations."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.43",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K17",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-VO-002",
    "topic": "Operations",
    "stem": "The operation depends on a designated observer's visual monitoring. The communication link fails. What is the appropriate response?",
    "choices": [
      "Use a safe contingency and restore compliant coordination before continuing that operation",
      "Continue the VO-dependent route if the aircraft remains visible to the observer",
      "Continue the VO-dependent route and establish communication after the current flight line"
    ],
    "rationales": [
      "Effective crew communication is required when a VO is used.",
      "Visibility does not replace effective communication among required crew.",
      "Section 107.33 requires effective communication throughout a VO-assisted operation."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.33",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K11",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-VLOS-001",
    "topic": "Operations",
    "stem": "A building prevents the pilot from being able to see the drone with unaided vision other than corrective lenses. A VO can still see it. Does a camera feed alone restore the pilot's required visual capability?",
    "choices": [
      "No",
      "Yes, provided the observer continues exercising direct visual observation",
      "Yes, provided the pilot can determine altitude and position from live telemetry"
    ],
    "rationales": [
      "The crew members specified in §107.31 must be able to see the aircraft unaided except for corrective lenses; the camera alone does not establish this capability.",
      "A VO may exercise the capability, but the other specified crew must still be able to see the aircraft under §107.31(a).",
      "Telemetry does not restore the required unaided visual capability."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.31",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsKnowledge": "UA.I.B.K10",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-PREFLIGHT-001",
    "topic": "Operations",
    "stem": "Before launch, a control-link test shows intermittent command loss although the aircraft has a programmed lost-link mode. What should the RPIC do?",
    "choices": [
      "Resolve and verify the link before flight",
      "Launch at a lower altitude because the lost-link mode is configured",
      "Perform the full planned flight while monitoring for further link failures"
    ],
    "rationales": [
      "Section 107.49(c) requires proper operation of all control links before flight.",
      "A failsafe does not satisfy §107.49(c)'s working-link requirement.",
      "The intended operation must not begin until the link issue is resolved and verified."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "acsTask": "UA.V.F",
    "status": "draft-review",
    "acsKnowledge": "UA.V.F.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-POWER-001",
    "topic": "Operations",
    "stem": "Preflight energy estimates show the battery cannot support the intended survey duration. Which response satisfies the applicable power requirement?",
    "choices": [
      "Use a suitable battery or revise the mission within available power",
      "Launch the full plan and rely on automatic low-battery return",
      "Launch the full plan because the pack meets its rated capacity despite the predicted shortfall"
    ],
    "rationales": [
      "Under §107.49(d), ensure available power is sufficient for the intended operating time; use an appropriate battery or plan a shorter safe operation.",
      "Automatic recovery is not a substitute for ensuring sufficient power before flight.",
      "Rated capacity does not establish sufficient available power for actual operating conditions."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "acsTask": "UA.V.F",
    "status": "draft-review",
    "acsKnowledge": "UA.V.F.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-PAYLOAD-001",
    "topic": "Operations",
    "stem": "A survey payload shifts in its mount, although total takeoff weight and initial CG are within limits. What must happen before takeoff?",
    "choices": [
      "Secure it and confirm acceptable flight characteristics",
      "Proceed because the measured weight and initial CG are within limits",
      "Proceed at reduced speed without securing the mount"
    ],
    "rationales": [
      "Section 107.49(e) requires carried and attached objects to be secure and not adversely affect flight characteristics or controllability.",
      "Acceptable static weight and initial balance do not meet the secure-attachment requirement.",
      "Reduced speed does not secure the load or establish controllability."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "acsTask": "UA.V.F",
    "status": "draft-review",
    "acsKnowledge": "UA.V.F.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-MAINT-001",
    "topic": "Operations",
    "stem": "During a survey an abnormal vibration gives the RPIC reason to know the aircraft is no longer safe to operate. What is the appropriate response?",
    "choices": [
      "Safely terminate the flight and investigate",
      "Continue at reduced speed if the aircraft has no fault annunciation",
      "Finish the current survey line before recovering even though safe condition is no longer established"
    ],
    "rationales": [
      "Do not continue normal flight when unsafe condition is known or suspected.",
      "A lack of an electronic warning does not override the known unsafe condition.",
      "Section 107.15(b) requires discontinuing unsafe flight, not completing a data-collection segment."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.15",
    "acsTask": "UA.I.B",
    "status": "draft-review",
    "acsMappingStatus": "editor-mapped",
    "acsKnowledge": "UA.I.B.K2",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending"
    }
  },
  {
    "id": "OPS-FIT-001",
    "topic": "Operations",
    "stem": "A designated VO knows a medication causes impairment that would interfere with safe participation. What should the crew do?",
    "choices": [
      "Replace the observer or postpone until safe participation is possible",
      "Keep the observer in that role because the RPIC is not impaired",
      "Keep the observer in that role if the RPIC assumes responsibility for the observer's impairment"
    ],
    "rationales": [
      "Under §107.17, a person with a known or reasonably apparent interfering physical or mental condition must not manipulate controls, act as RPIC or VO, or directly participate. Replace the observer if appropriate, or postpone.",
      "Section 107.17 applies to the VO as well as the RPIC.",
      "RPIC responsibility does not remove the prohibition on unsafe participation."
    ],
    "correct": 0,
    "source": "https://www.ecfr.gov/current/title-14/section-107.17",
    "acsTask": "UA.V.E",
    "status": "draft-review",
    "acsKnowledge": "UA.V.E.K7",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "asOf": "2026-12-03",
      "state": "regulatory-text-checked",
      "scope": "stem, keyed answer and rationale compared with applicable eCFR text; independent approval pending",
      "lastFocusedCheck": "2026-12-07",
      "focusedCheckScope": "Direct section retrieved; stem, key, distractor explanations refined or confirmed; independent approval pending."
    }
  },
  {
    "id": "OPS-IMSAFE-001",
    "topic": "Operations",
    "stem": "Which preflight self-assessment focuses specifically on illness, medication, stress, alcohol, fatigue and emotion?",
    "choices": [
      "IMSAFE",
      "PAVE",
      "DECIDE"
    ],
    "rationales": [
      "IMSAFE is a personal fitness check.",
      "PAVE assesses wider flight risk including aircraft, environment and external pressures.",
      "DECIDE is a decision-making model, not this fitness mnemonic."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=63",
    "acsTask": "UA.V.E",
    "status": "draft-review",
    "acsKnowledge": "UA.V.E.K7",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 printed pp. 55–56 (PDF pp. 63–64), visually inspected",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-ATT-001",
    "topic": "Operations",
    "stem": "A pilot thinks 'I need to act immediately' without assessing options. Which hazardous attitude is evident?",
    "choices": [
      "Impulsivity",
      "Resignation",
      "Anti-authority"
    ],
    "rationales": [
      "The pilot is rushing a decision.",
      "Resignation involves giving up control or responsibility.",
      "Anti-authority involves rejecting rules or guidance."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "acsTask": "UA.V.D",
    "status": "draft-review",
    "acsKnowledge": "UA.V.D.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 printed p. 54 (PDF p. 62), Figure 10-2 visually inspected",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-ATT-002",
    "topic": "Operations",
    "stem": "A pilot assumes a mishap cannot happen to them despite known hazards. Which attitude is evident?",
    "choices": [
      "Invulnerability",
      "Resignation",
      "Impulsivity"
    ],
    "rationales": [
      "The pilot discounts personal susceptibility to harm.",
      "Resignation is a belief that action will not help.",
      "Impulsivity is acting too quickly."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "acsTask": "UA.V.D",
    "status": "draft-review",
    "acsKnowledge": "UA.V.D.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 printed p. 54 (PDF p. 62), Figure 10-2 visually inspected",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-ATT-003",
    "topic": "Operations",
    "stem": "A pilot attempts a risky maneuver to prove skill to coworkers. Which attitude is evident?",
    "choices": [
      "Macho",
      "Anti-authority",
      "Resignation"
    ],
    "rationales": [
      "Showing off through unnecessary risk is macho behavior.",
      "Anti-authority is resistance to rules.",
      "Resignation is giving up."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "acsTask": "UA.V.D",
    "status": "draft-review",
    "acsKnowledge": "UA.V.D.K4",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 printed p. 54 (PDF p. 62), Figure 10-2 visually inspected",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-CRM-001",
    "topic": "Operations",
    "stem": "A crew member reports an emerging hazard while the RPIC is focused on data collection. What response demonstrates effective CRM?",
    "choices": [
      "Encourage the callout, acknowledge it and reassess",
      "Acknowledge the callout but defer reassessment until the planned flight line ends regardless of hazard",
      "Assign all responsibility for evaluating the hazard to the observer"
    ],
    "rationales": [
      "Shared information supports safer decisions.",
      "Timely shared assessment helps prevent task fixation.",
      "The RPIC retains authority and must make the operational decision."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=61",
    "acsTask": "UA.V.D",
    "status": "draft-review",
    "acsKnowledge": "UA.V.D.K2",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-07",
      "state": "handbook-checked",
      "reference": "FAA-G-8082-22 printed p. 53 (PDF p. 61), CRM section visually inspected",
      "scope": "Editorial check of stem, keyed answer and distractors; independent approval pending"
    }
  },
  {
    "id": "OPS-ABORT-001",
    "topic": "Operations",
    "stem": "The original recovery area becomes unsafe, but the crew has sufficient power and a viable alternate. What is the appropriate decision?",
    "choices": [
      "Use an appropriate safe contingency rather than forcing the original landing",
      "Continue toward the original recovery site because it was selected during preflight",
      "Hold near the original site until the low-battery failsafe initiates"
    ],
    "rationales": [
      "If the alternate is safe and viable, use the contingency rather than forcing a recovery into the new hazard. The FAA discusses having a safe emergency landing area as a mitigation.",
      "A planned site does not remain acceptable after it becomes unsafe.",
      "Waiting for the failsafe can consume the power margin you already have for the viable alternate."
    ],
    "correct": 0,
    "source": "https://www.faa.gov/sites/faa.gov/files/2021-08/OOP_Final%20Rule.pdf#page=35",
    "acsTask": "UA.V.C",
    "status": "draft-review",
    "acsKnowledge": "UA.V.C.K1",
    "acsMappingStatus": "editor-mapped",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.faa.gov/sites/faa.gov/files/2021-08/OOP_Final%20Rule.pdf#page=35",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  }
];
