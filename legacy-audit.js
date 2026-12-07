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
  }
];
