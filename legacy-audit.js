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
  }
];
