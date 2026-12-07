/* Editorial candidate metadata; not yet the active exam pool. Legacy IDs are immutable. */
const legacyAudit = [
  {
    "id": 0,
    "topic": "Regulations",
    "concept": "reg-0",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.61",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 1,
    "topic": "Regulations",
    "concept": "weight-limit",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 2,
    "topic": "Regulations",
    "concept": "reg-2",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 3,
    "topic": "Regulations",
    "concept": "ordinary-altitude",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 4,
    "topic": "Regulations",
    "concept": "reg-4",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 5,
    "topic": "Regulations",
    "concept": "reg-5",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 6,
    "topic": "Regulations",
    "concept": "reg-6",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 7,
    "topic": "Regulations",
    "concept": "recency",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.65",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 8,
    "topic": "Regulations",
    "concept": "rpic-authority",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.19",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 9,
    "topic": "Regulations",
    "concept": "reg-9",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.12",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 10,
    "topic": "Regulations",
    "concept": "report-deadline",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 11,
    "topic": "Regulations",
    "concept": "report-property",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 12,
    "topic": "Regulations",
    "concept": "hazmat",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.36",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 13,
    "topic": "Regulations",
    "concept": "reg-13",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.37",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 14,
    "topic": "Regulations",
    "concept": "reg-14",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.29",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 15,
    "topic": "Regulations",
    "concept": "reg-15",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.35",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 72,
    "topic": "Regulations",
    "concept": "altitude-msl",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 73,
    "topic": "Regulations",
    "concept": "altitude-msl",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 74,
    "topic": "Regulations",
    "concept": "altitude-msl",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 75,
    "topic": "Regulations",
    "concept": "altitude-msl",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 76,
    "topic": "Regulations",
    "concept": "altitude-msl",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 77,
    "topic": "Regulations",
    "concept": "altitude-msl",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 99,
    "topic": "Regulations",
    "concept": "report-deadline",
    "disposition": "duplicate-practice",
    "representative": 10,
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 100,
    "topic": "Regulations",
    "concept": "reg-100",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 101,
    "topic": "Regulations",
    "concept": "rpic-authority",
    "disposition": "duplicate-practice",
    "representative": 8,
    "source": "https://www.ecfr.gov/current/title-14/section-107.19",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 245,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 246,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 247,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 248,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 249,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 250,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 251,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 252,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 253,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 254,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 255,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 256,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 257,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 258,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 259,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 260,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 261,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 262,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 263,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 264,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 265,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 266,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 267,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 268,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 330,
    "topic": "Regulations",
    "concept": "controlled-access",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 331,
    "topic": "Regulations",
    "concept": "reg-331",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-48.25",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 332,
    "topic": "Regulations",
    "concept": "reg-332",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.21",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 351,
    "topic": "Regulations",
    "concept": "reg-351",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.12",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 352,
    "topic": "Regulations",
    "concept": "controlled-access",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 353,
    "topic": "Regulations",
    "concept": "weight-limit",
    "disposition": "duplicate-practice",
    "representative": 1,
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 354,
    "topic": "Regulations",
    "concept": "recency",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.65",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 355,
    "topic": "Regulations",
    "concept": "report-property",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.9",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 356,
    "topic": "Regulations",
    "concept": "structure-exception",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 357,
    "topic": "Regulations",
    "concept": "hazmat",
    "disposition": "duplicate-practice",
    "representative": 12,
    "source": "https://www.ecfr.gov/current/title-14/section-107.36",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 358,
    "topic": "Regulations",
    "concept": "reg-358",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.7",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 16,
    "topic": "Airspace",
    "concept": "authorization-class-g",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 17,
    "topic": "Airspace",
    "concept": "class-b",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 18,
    "topic": "Airspace",
    "concept": "class-c",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 19,
    "topic": "Airspace",
    "concept": "class-d-symbol",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 20,
    "topic": "Airspace",
    "concept": "surface-e-symbol",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 21,
    "topic": "Airspace",
    "concept": "700-agl-e",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 22,
    "topic": "Airspace",
    "concept": "msl-definition",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 23,
    "topic": "Airspace",
    "concept": "agl-msl-add",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 24,
    "topic": "Airspace",
    "concept": "laanc",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/uas/getting_started/laanc",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 25,
    "topic": "Airspace",
    "concept": "facility-map",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/uas/commercial_operators/uas_facility_maps/faq",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 26,
    "topic": "Airspace",
    "concept": "tfr-definition",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/uas/getting_started/temporary_flight_restrictions",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 27,
    "topic": "Airspace",
    "concept": "notam",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/about/initiatives/notam/what_is_a_notam",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 28,
    "topic": "Airspace",
    "concept": "restricted-area",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.45",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 29,
    "topic": "Airspace",
    "concept": "land-access-vs-authorization",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.41",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 78,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 79,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 80,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 81,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 82,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 83,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 102,
    "topic": "Airspace",
    "concept": "shelf-floor-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 103,
    "topic": "Airspace",
    "concept": "surface-e-symbol",
    "disposition": "duplicate-practice",
    "representative": 20,
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 104,
    "topic": "Airspace",
    "concept": "class-d-symbol",
    "disposition": "duplicate-practice",
    "representative": 19,
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 105,
    "topic": "Airspace",
    "concept": "facility-map",
    "disposition": "duplicate-practice",
    "representative": 25,
    "source": "https://www.faa.gov/uas/commercial_operators/uas_facility_maps/faq",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 115,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 116,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 117,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 118,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 119,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 120,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 121,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 122,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 123,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 124,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 125,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 126,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 127,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 128,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 129,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 130,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 131,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 132,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 133,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 134,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 135,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 136,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 137,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 138,
    "topic": "Airspace",
    "concept": "msl-agl-subtract",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 139,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 140,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 141,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 142,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 143,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 144,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 145,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 146,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 147,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 148,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 149,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 150,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 151,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 152,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 153,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 154,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 155,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 156,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 157,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 158,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 159,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 160,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 161,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 162,
    "topic": "Airspace",
    "concept": "shelf-label-convert",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "arithmetic-key-verified; chart context text-only",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 322,
    "topic": "Airspace",
    "concept": "class-d-symbol",
    "disposition": "duplicate-practice",
    "representative": 19,
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 323,
    "topic": "Airspace",
    "concept": "surface-e-symbol",
    "disposition": "duplicate-practice",
    "representative": 20,
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 324,
    "topic": "Airspace",
    "concept": "class-b-symbol",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 359,
    "topic": "Airspace",
    "concept": "shelf-notation",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 360,
    "topic": "Airspace",
    "concept": "obstacle-height",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 361,
    "topic": "Airspace",
    "concept": "mef",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 362,
    "topic": "Airspace",
    "concept": "towered-airport-symbol",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/flight_info/aeronav/Digital_Products/aero_guide/",
    "reviewScope": "chart-guide-indexed-text; visual review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 363,
    "topic": "Airspace",
    "concept": "stadium-tfr",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/uas/getting_started/where_can_i_fly/airspace_restrictions/sports_stadiums",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 364,
    "topic": "Airspace",
    "concept": "moa",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/publications/aim_html/chap3_section_4.html",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 365,
    "topic": "Airspace",
    "concept": "restricted-area",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.45",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 366,
    "topic": "Airspace",
    "concept": "facility-map",
    "disposition": "duplicate-practice",
    "representative": 25,
    "source": "https://www.faa.gov/uas/commercial_operators/uas_facility_maps/faq",
    "reviewScope": "official-guidance-or-regulatory-reference",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 52,
    "topic": "Operations",
    "concept": "preflight",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 53,
    "topic": "Operations",
    "concept": "vlos-definition",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.31",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 54,
    "topic": "Operations",
    "concept": "unaided-vision",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.31",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 55,
    "topic": "Operations",
    "concept": "vo-role",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.33",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 56,
    "topic": "Operations",
    "concept": "crm",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=61",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 57,
    "topic": "Operations",
    "concept": "impulsivity",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 58,
    "topic": "Operations",
    "concept": "invulnerability",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 59,
    "topic": "Operations",
    "concept": "macho",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 60,
    "topic": "Operations",
    "concept": "yield",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.37",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 61,
    "topic": "Operations",
    "concept": "lost-link",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 62,
    "topic": "Operations",
    "concept": "propeller-condition",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.15",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 63,
    "topic": "Operations",
    "concept": "rid-elements",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-89",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 64,
    "topic": "Operations",
    "concept": "rid-weight",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-89.105",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 65,
    "topic": "Operations",
    "concept": "fria",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-89.115",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 66,
    "topic": "Operations",
    "concept": "category1-eligibility",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.110",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 67,
    "topic": "Operations",
    "concept": "category1-assembly",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.110",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 68,
    "topic": "Operations",
    "concept": "landing-contingency",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.19",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 69,
    "topic": "Operations",
    "concept": "checklists",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=61",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 70,
    "topic": "Operations",
    "concept": "fitness",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.17",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 71,
    "topic": "Operations",
    "concept": "emergency-deviation",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.21",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 93,
    "topic": "Operations",
    "concept": "yield",
    "disposition": "duplicate-practice",
    "representative": 60,
    "source": "https://www.ecfr.gov/current/title-14/section-107.37",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 94,
    "topic": "Operations",
    "concept": "client-pressure-decision",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.19",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 95,
    "topic": "Operations",
    "concept": "battery-damage",
    "disposition": "exam-candidate",
    "source": "https://www.epa.gov/recycle/frequent-questions-lithium-ion-batteries",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 96,
    "topic": "Operations",
    "concept": "navigation-contingency",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 97,
    "topic": "Operations",
    "concept": "hazard-callout",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.33",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 98,
    "topic": "Operations",
    "concept": "fitness",
    "disposition": "duplicate-practice",
    "representative": 70,
    "source": "https://www.ecfr.gov/current/title-14/section-107.17",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 112,
    "topic": "Operations",
    "concept": "client-pressure-decision",
    "disposition": "duplicate-practice",
    "representative": 94,
    "source": "https://www.ecfr.gov/current/title-14/section-107.19",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 113,
    "topic": "Operations",
    "concept": "yield",
    "disposition": "duplicate-practice",
    "representative": 60,
    "source": "https://www.ecfr.gov/current/title-14/section-107.37",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 114,
    "topic": "Operations",
    "concept": "battery-damage",
    "disposition": "duplicate-practice",
    "representative": 95,
    "source": "https://www.epa.gov/recycle/used-lithium-ion-batteries",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 293,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 294,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 295,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 296,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 297,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 298,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 299,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 300,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 301,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 302,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 303,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 304,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 305,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 306,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 307,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 308,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 309,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 310,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 311,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 312,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 313,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 314,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 315,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 316,
    "topic": "Operations",
    "concept": "weather-minima-combined",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "arithmetic-and-regulatory-minima-checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 317,
    "topic": "Operations",
    "concept": "yield",
    "disposition": "duplicate-practice",
    "representative": 60,
    "source": "https://www.ecfr.gov/current/title-14/section-107.37",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 318,
    "topic": "Operations",
    "concept": "battery-damage",
    "disposition": "duplicate-practice",
    "representative": 95,
    "source": "https://www.epa.gov/recycle/frequent-questions-lithium-ion-batteries",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 319,
    "topic": "Operations",
    "concept": "vlos-obstruction",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.31",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 320,
    "topic": "Operations",
    "concept": "pave-external-pressure",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=63",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 321,
    "topic": "Operations",
    "concept": "independent-checkpoints",
    "disposition": "professional-only",
    "source": "https://pubs.usgs.gov/publication/ofr20231033/full",
    "reviewScope": "survey application; USGS reference; outside core exam",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 333,
    "topic": "Operations",
    "concept": "lost-link",
    "disposition": "duplicate-practice",
    "representative": 61,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 334,
    "topic": "Operations",
    "concept": "crew-briefing",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 335,
    "topic": "Operations",
    "concept": "impulsivity",
    "disposition": "duplicate-practice",
    "representative": 57,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 336,
    "topic": "Operations",
    "concept": "invulnerability",
    "disposition": "duplicate-practice",
    "representative": 58,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 337,
    "topic": "Operations",
    "concept": "resignation",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 338,
    "topic": "Operations",
    "concept": "macho",
    "disposition": "duplicate-practice",
    "representative": 59,
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 339,
    "topic": "Operations",
    "concept": "anti-authority",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 340,
    "topic": "Operations",
    "concept": "ops-340",
    "disposition": "duplicate-practice",
    "representative": 27,
    "source": "https://www.faa.gov/about/initiatives/notam/what_is_a_notam",
    "reviewScope": "reference carried forward from airspace audit",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 341,
    "topic": "Operations",
    "concept": "ops-341",
    "disposition": "duplicate-practice",
    "representative": 26,
    "source": "https://tfr.faa.gov/",
    "reviewScope": "reference carried forward from airspace audit",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 342,
    "topic": "Operations",
    "concept": "ctaf",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/Air_traffic/publications/atpubs/aIP_html/part2_enr_section_8.8.html",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 343,
    "topic": "Operations",
    "concept": "vo-role",
    "disposition": "duplicate-practice",
    "representative": 55,
    "source": "https://www.ecfr.gov/current/title-14/section-107.33",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 344,
    "topic": "Operations",
    "concept": "post-strike-inspection",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.15",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 345,
    "topic": "Operations",
    "concept": "alternate-landing",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 346,
    "topic": "Operations",
    "concept": "navigation-contingency",
    "disposition": "duplicate-practice",
    "representative": 96,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 347,
    "topic": "Operations",
    "concept": "rotor-wash",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 348,
    "topic": "Operations",
    "concept": "battery-reserve",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 349,
    "topic": "Operations",
    "concept": "fitness",
    "disposition": "duplicate-practice",
    "representative": 70,
    "source": "https://www.ecfr.gov/current/title-14/section-107.17",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 350,
    "topic": "Operations",
    "concept": "situational-awareness",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=61",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 380,
    "topic": "Operations",
    "concept": "vo-communication-loss",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.33",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 381,
    "topic": "Operations",
    "concept": "firmware-check",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.15",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 382,
    "topic": "Operations",
    "concept": "pave",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=63",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 383,
    "topic": "Operations",
    "concept": "anti-authority",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=62",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 384,
    "topic": "Operations",
    "concept": "lost-link",
    "disposition": "duplicate-practice",
    "representative": 61,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 385,
    "topic": "Operations",
    "concept": "rid-module",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-89.315",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 386,
    "topic": "Operations",
    "concept": "category1-eligibility",
    "disposition": "duplicate-practice",
    "representative": 66,
    "source": "https://www.ecfr.gov/current/title-14/section-107.110",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 387,
    "topic": "Operations",
    "concept": "category3-assembly",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.125",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 388,
    "topic": "Operations",
    "concept": "night-light-reduction",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.29",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 389,
    "topic": "Operations",
    "concept": "unsafe-flight",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.15",
    "reviewScope": "editorial review; applicable primary rule or guidance; manufacturer-specific details not independently checked",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 30,
    "topic": "Weather",
    "concept": "metar-wind-direction",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 31,
    "topic": "Weather",
    "concept": "metar-visibility",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 32,
    "topic": "Weather",
    "concept": "broken-layer",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 33,
    "topic": "Weather",
    "concept": "overcast-layer",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 34,
    "topic": "Weather",
    "concept": "ceiling-definition",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 35,
    "topic": "Weather",
    "concept": "temperature-dewpoint",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 36,
    "topic": "Weather",
    "concept": "dewpoint-saturation",
    "disposition": "exam-candidate",
    "source": "https://www.weather.gov/lmk/fog_tutorial",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 37,
    "topic": "Weather",
    "concept": "taf-purpose",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 38,
    "topic": "Weather",
    "concept": "wind-group",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 39,
    "topic": "Weather",
    "concept": "microburst",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap7_section_1.html",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 40,
    "topic": "Weather",
    "concept": "density-altitude",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-28b-aviation-weather-handbook",
    "reviewScope": "editorial physics check; handbook landing page located, chapter review pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 41,
    "topic": "Weather",
    "concept": "thunderstorm-code",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 42,
    "topic": "Weather",
    "concept": "mist-code",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 43,
    "topic": "Weather",
    "concept": "utc",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 84,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 85,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 86,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 87,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 106,
    "topic": "Weather",
    "concept": "overcast-layer",
    "disposition": "duplicate-practice",
    "representative": 33,
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 107,
    "topic": "Weather",
    "concept": "wind-group",
    "disposition": "duplicate-practice",
    "representative": 38,
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 108,
    "topic": "Weather",
    "concept": "tempo",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 109,
    "topic": "Weather",
    "concept": "ceiling-decoding",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 163,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 164,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 165,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 166,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 167,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 168,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 169,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 170,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 171,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 172,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 173,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 174,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 175,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 176,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 177,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 178,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 179,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 180,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 181,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 182,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 183,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 184,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 185,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 186,
    "topic": "Weather",
    "concept": "cloud-separation",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.51",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 187,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 188,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 189,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 190,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 191,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 192,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 193,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 194,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 195,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 196,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 197,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 198,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 199,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 200,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 201,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 202,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 203,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 204,
    "topic": "Weather",
    "concept": "dewpoint-spread",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 205,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 206,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 207,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 208,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 209,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 210,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 211,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 212,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 213,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 214,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 215,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 216,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 217,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 218,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 219,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 220,
    "topic": "Weather",
    "concept": "gust-decode",
    "disposition": "drill-only",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "key independently recalculated or decoded; fictional examples",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 325,
    "topic": "Weather",
    "concept": "variable-wind",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 326,
    "topic": "Weather",
    "concept": "overcast-layer",
    "disposition": "duplicate-practice",
    "representative": 33,
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 327,
    "topic": "Weather",
    "concept": "thunderstorm-code",
    "disposition": "duplicate-practice",
    "representative": 41,
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 367,
    "topic": "Weather",
    "concept": "fm",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 368,
    "topic": "Weather",
    "concept": "taf-visibility",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 369,
    "topic": "Weather",
    "concept": "ceiling-decoding",
    "disposition": "duplicate-practice",
    "representative": 109,
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 370,
    "topic": "Weather",
    "concept": "freezing-fog",
    "disposition": "exam-candidate",
    "source": "https://aviationweather.gov/help/data/",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 371,
    "topic": "Weather",
    "concept": "advection-fog",
    "disposition": "exam-candidate",
    "source": "https://www.weather.gov/safety/fog-advection",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 372,
    "topic": "Weather",
    "concept": "gust-front",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap7_section_1.html",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 373,
    "topic": "Weather",
    "concept": "dewpoint-saturation",
    "disposition": "duplicate-practice",
    "representative": 36,
    "source": "https://www.weather.gov/lmk/fog_tutorial",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": false
  },
  {
    "id": 374,
    "topic": "Weather",
    "concept": "local-weather",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review; NOAA AWC/NWS, FAA AIM or applicable regulatory guidance; no independent signoff",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 44,
    "topic": "Performance",
    "concept": "payload-endurance",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=37",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 45,
    "topic": "Performance",
    "concept": "cg",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=37",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 46,
    "topic": "Performance",
    "concept": "lift-weight",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=37",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 47,
    "topic": "Performance",
    "concept": "drag",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 48,
    "topic": "Performance",
    "concept": "cold-battery",
    "disposition": "exam-candidate",
    "source": "https://www.dji.com/media-center/announcements/safety-tips-for-flying-in-cold-weather",
    "reviewScope": "manufacturer general cold-weather guidance; model-specific limits not reviewed",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 49,
    "topic": "Performance",
    "concept": "wind-limits",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aip_html/part2_enr_section_8.8.html",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 50,
    "topic": "Performance",
    "concept": "headwind-energy",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 51,
    "topic": "Performance",
    "concept": "payload-security",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 88,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 89,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 90,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 91,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 92,
    "topic": "Performance",
    "concept": "mass-boundary",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 110,
    "topic": "Performance",
    "concept": "density-temperature",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_6.html",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 111,
    "topic": "Performance",
    "concept": "headwind-energy",
    "disposition": "duplicate-practice",
    "representative": 50,
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 221,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 222,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 223,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 224,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 225,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 226,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 227,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 228,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 229,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 230,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 231,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 232,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 233,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 234,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 235,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 236,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 237,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 238,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 239,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 240,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 241,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 242,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 243,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 244,
    "topic": "Performance",
    "concept": "mass-addition",
    "disposition": "drill-only",
    "source": "https://www.ecfr.gov/current/title-14/section-107.3",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 269,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 270,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 271,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 272,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 273,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 274,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 275,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 276,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 277,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 278,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 279,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 280,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 281,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 282,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 283,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 284,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 285,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 286,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 287,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 288,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 289,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 290,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 291,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 292,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "drill-only",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 328,
    "topic": "Performance",
    "concept": "density-relationship",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_6.html",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 329,
    "topic": "Performance",
    "concept": "payload-security",
    "disposition": "duplicate-practice",
    "representative": 51,
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 375,
    "topic": "Performance",
    "concept": "off-center-load",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=37",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 376,
    "topic": "Performance",
    "concept": "density-performance",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_6.html",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 377,
    "topic": "Performance",
    "concept": "headwind-arithmetic",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html",
    "reviewScope": "numerical answer independently recalculated; simplified scenario",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 378,
    "topic": "Performance",
    "concept": "reserve",
    "disposition": "exam-candidate",
    "source": "https://www.ecfr.gov/current/title-14/section-107.49",
    "reviewScope": "editorial review of applicable rule or handbook principle; independent signoff pending",
    "editorialReview": "2026-12-07",
    "revised": true
  },
  {
    "id": 379,
    "topic": "Performance",
    "concept": "rotor-thrust-vector",
    "disposition": "exam-candidate",
    "source": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook",
    "reviewScope": "rotor thrust principle; FAA helicopter handbook indexed text, not a multirotor-specific manual",
    "editorialReview": "2026-12-07",
    "revised": true
  }
];
