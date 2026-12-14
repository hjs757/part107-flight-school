<div align="center">
  <img src="icon-192.png" alt="Part 107 Flight School app icon" width="100">

  <h1>Part 107 Flight School</h1>
  <p><strong>Learn aviation. Build confidence. Prepare for takeoff.</strong></p>
  <p>An independent, interactive ground school for aspiring FAA-certified remote pilots.</p>

  <img src="https://img.shields.io/badge/version-4.1-0891b2" alt="Version 4.1">
  <img src="https://img.shields.io/badge/platform-Web%20%7C%20PWA-334155" alt="Web and PWA">
  <img src="https://img.shields.io/badge/training-FAA%20Part%20107-334155" alt="FAA Part 107 training">

  <p><a href="https://hjs757.github.io/part107-flight-school/"><strong>Launch Flight School</strong></a> · <a href="#training-system">Explore features</a> · <a href="#official-resources">FAA resources</a></p>
</div>

---

## About the project

Part 107 Flight School is a browser-based learning platform designed to make preparation for the FAA Unmanned Aircraft General – Small (UAG) knowledge test more accessible, structured, and engaging.

Rather than relying solely on memorization, the application combines aviation theory, worked examples, interactive diagrams, practice questions, and performance tracking. A separate professional surveying academy introduces the connection between unmanned aircraft operations and geospatial data collection.

## What's new in v4.1

- **Practice Test Library:** Three untimed, 25-question forms you can take in any order. Each one saves its own answers and place in the same browser. Submit to see your score and review the explanations. Open it from **Exam → Open practice tests**.
- **Read the Scene:** Three illustrated weather scenarios with instant feedback and replay. Find it in Weather Academy or Illustrated Ground School.
- **Safer backup restore:** Review what will change before importing, download a safety copy, and avoid replacing progress saved by another tab since the preview opened.

See the [v4.1 release checklist](docs/V4_1_RELEASE.md) for verification and limitations.

## What shipped in v4.0

- Eight interactive academy pages, including regulations, chart interpretation, weather, aircraft performance, flight operations, calculations, and illustrated lessons.
- Initial editorial audit of all 390 original questions, with 183 improved stems or explanations; all legacy IDs and correct-answer keys preserved.
- 99 reconstructed source-linked draft questions with individual review records and scheduled recall practice.
- 65-item timed standard practice exams, with 60 scored and five unscored items, answer revisiting, flagging and local recovery.
- Experimental curated exam: 229 candidate entries grouped into 134 editorial concepts, with distinct concept groups per exam. Completed preview results do not change learning history.
- Complete version 3 progress backups, a daily review target, and a consistent responsive academy theme with direct navigation between all eight academies.
- Mission Control recommends the next study action based on existing local progress and review schedules.
- Exam Center includes a timer warning, flagged-question markers, scored study-topic summaries and answer review filters.
- Expanded emergency, physiology, maintenance and aviation hazard workshops; all 176 ACS knowledge-element labels have identified instructional material (176 explicit, zero partial or unlocated). Independent educational approval remains outstanding.

See [release notes](docs/V4_RELEASE_NOTES.md) and the [ACS knowledge-element inventory](docs/ACS_KNOWLEDGE_COVERAGE_MATRIX.md) for limitations.

## Training system

| Module | What it offers |
| --- | --- |
| Mission Control | Dashboard with study recommendations, daily review targets, question coverage and chapter completion |
| Ground School | 16 chapters with worked scenarios, illustrations, and official references |
| Visual Lab | Airspace diagrams, chart interpretation, METAR and TAF decoding, altitude calculations, and weather exercises |
| Practice | Randomized topic-based questions with immediate explanations |
| Flashcards | Active recall with answers and explanations |
| Exam Center | 65-item, 120-minute practice exam, navigation, flags, local recovery, scored subject summaries, answer filters and experimental curated preview |
| Practice Test Library | Three independently resumable untimed forms, with scores and explanations after submission |
| Adaptive Review | Practice focused on questions not yet answered correctly |
| Missed & Saved | Review incorrect answers and bookmarked questions |
| Analytics | Subject-level performance and recent simulated exam results |
| Study Plan | Seven-day structured training checklist |
| Survey Academy | Introductory professional drone mapping and surveying workflows |
| Intelligent Study | Source-linked spaced review, daily targets and recall history |
| Interactive Academies | Eight interactive workshops and illustrated lessons |
| Backup | Export and restore completed study progress, bookmarks, history, and review as JSON |

## Exam preparation

The question bank covers five core subject areas:

- **Regulations:** certification, operating limitations, and remote pilot responsibilities.
- **Airspace:** classification, sectional charts, authorization, and flight restrictions.
- **Weather:** aviation reports, forecasts, cloud clearance, and flight conditions.
- **Performance:** aircraft loading, flight principles, and environmental effects.
- **Operations:** airport procedures, emergencies, risk management, and safe flight practices.

The [PSI UAG bulletin](https://media.psiexams.com/faa/UAG_Information_Bulletin.pdf) effective September 29, 2025 lists 60 scored questions plus five unscored validation questions, 120 minutes, and a 70% passing score. Its ACS-area weights are regulations 48%, airspace 20%, weather 5%, loading/performance 2%, and operations 25%. Flight School uses rounded study-topic quotas of 29/12/3/1/15, randomized question and answer orders, deferred feedback, and detailed answer review. Our study-topic labels are not fully cross-mapped to those official ACS areas, so neither exam is an official-equivalent simulation. The experimental curated preview uses source-reviewed draft content, and does not save completed results. The untimed Practice Test Library uses separate learning forms, not the timed exam blueprint or score history. The application recommends aiming for 85–90% on fresh practice exams as a study target.

Practice scores and last-answer accuracy are learning indicators, not guarantees of FAA exam performance. Use the official PSI sample test alongside Flight School. The FAA November 2026 advisory confirms additional embedded UAG images began October 26, 2026; a date for removing printed testing supplements has not been set.

## Visual learning lab

The lab turns abstract aviation concepts into interactive exercises:

- Controlled airspace cross-sections and shelf interpretation.
- Interactive METAR and TAF training examples.
- MSL-to-AGL altitude calculations.
- Weather and cloud-clearance decision exercises.
- Guided sectional chart practice using official FAA resources, including Norfolk International Airport (KORF).

Illustrations and weather examples are instructional, not live operational data or navigation products.

## Professional surveying academy

Beyond exam preparation, the application introduces drone-based geospatial workflows, including mapping flight patterns, ground control points, independent checkpoints, and ground sampling distance (GSD).

An interactive GSD calculator estimates image resolution from flight height, sensor pixel pitch, and focal length. GSD is not a measure of positional accuracy.

This academy is separate from Part 107 exam scoring and does not replace surveying licensure, professional training, or project-specific accuracy requirements.

## Getting started

### Use the web app

Open the [Flight School website](https://hjs757.github.io/part107-flight-school/) in a modern browser. No account or package installation is required.

1. Begin with **Learn** and work through the ground school chapters.
2. Reinforce concepts in **Visual lab**.
3. Practice by subject and bookmark difficult questions.
4. Try an untimed practice test, then complete a timed exam and review the results.
5. Use **Adaptive**, **Missed**, and **Analytics** to guide further study.

### Install on a mobile device

The project includes a Progressive Web App (PWA) manifest and service worker. On supported browsers, use the install or Add to Home Screen option. On iPhone, open the site in Safari and use Share → Add to Home Screen.

After successful initial caching, core training content can work offline. Embedded training chart excerpts and weather graphics are cached; external FAA resources and full chart downloads still require internet access.

### Run locally

```bash
git clone https://github.com/hjs757/part107-flight-school.git
cd part107-flight-school
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Python is only used to serve the static files locally; no application backend or build step is required.

## Project architecture

Built with HTML, CSS, vanilla JavaScript, inline SVG, browser local storage, and service worker caching.

```text
part107-flight-school/
├── index.html       # Interface, styling, training and exam logic
├── bank.js          # Practice question bank and explanations
├── lessons.js       # Ground school lesson content
├── academy.js       # Expanded chapters and surveying material
├── curriculum-v4.js # Source-linked draft practice
├── study-review.js # Scheduled review policy
├── legacy-audit.js  # Editorial legacy classifications
├── curated-concepts.js # Cross-bank concept groups
├── curated-exam.js # Experimental selection engine
├── exam-recovery.js # Local timed session validation
├── practice-tests.html # Untimed forms and local resume
├── weather-field-drill.html # Interactive illustrated weather drill
├── *-lab.html      # Interactive academy pages
├── docs/           # Source reviews and release documentation
├── tests/          # Playwright browser regression suite
├── manifest.json    # PWA configuration
├── sw.js            # Offline asset caching
├── icon.svg         # Vector application icon
├── icon-180.png     # Apple touch icon
├── icon-192.png     # PWA icon
├── icon-512.png     # High-resolution PWA icon
└── README.md        # Project documentation
```

## Progress and privacy

Training progress, bookmarks, chapter completion, study-plan checkmarks, and exam history are stored locally in the browser. The application does not require an account or a server-side progress database.

Progress is device- and browser-specific. Clearing site data can erase it. Version 3 backups include legacy question progress, bookmarks, chapter completion, study-plan checkmarks, exam history, scheduled review and daily target. Earlier backup formats are supported. An active exam can be recovered in the same browser if storage is available; its timer continues while away. Unfinished timed exams and all untimed Practice Test Library attempts are not included in portable backups and cannot be transferred to another device. Storage writes across simultaneous tabs are not fully transactional.

## Official resources

| Resource | Purpose |
| --- | --- |
| [FAA Remote Pilot Certification](https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot) | Certification process and eligibility |
| [14 CFR Part 107](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107) | Current small UAS regulations |
| [FAA Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf) | Foundational aeronautical knowledge |
| [FAA Airman Certification Standards](https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf) | Knowledge test standards |
| [FAA Chart User's Guide](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/) | Chart symbols and interpretation |
| [FAA VFR Charts](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/vfr/) | Current aeronautical charts |
| [Aviation Weather Center](https://aviationweather.gov/) | Aviation weather information |
| [IACRA](https://iacra.faa.gov/) | FAA tracking number and certificate application |
| [PSI FAA Testing](https://faa.psiexams.com/) | Schedule the Unmanned Aircraft General – Small (UAG) exam |

## Development direction

The [v4.0 release runbook](docs/V4_RELEASE_RUNBOOK.md) records the public release and prior checks. For v4.1 verification and the remaining release gates, use the [current checklist](docs/V4_1_RELEASE.md). Independent educational review remains outstanding.

Feedback and correction reports are welcome through [GitHub Issues](https://github.com/hjs757/part107-flight-school/issues). When reporting a training-content issue, include the question or lesson and an authoritative reference where possible.

## Disclaimer

Part 107 Flight School is an independent educational project. It is not affiliated with, endorsed by, or approved by the FAA or PSI. Practice questions are not official exam questions. The application does not provide certification, flight authorization, live navigation, or operational weather guidance. Always consult current regulations, official charts, and authoritative sources before conducting flight operations.

---

<div align="center">
  <strong>Part 107 Flight School · v4.1</strong><br>
  Independent ground school · Remote pilot education · Geospatial applications<br>
  Developed by <a href="https://github.com/hjs757">hjs757</a>
</div>
