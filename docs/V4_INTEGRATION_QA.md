# V4 integration QA
2026-12-06. Static repository checks only; no browser execution.

- [x] Exists: index.html
- [x] Exists: sw.js
- [x] Exists: airspace-lab.html
- [x] Exists: weather-lab.html
- [x] Exists: performance-lab.html
- [x] Exists: operations-lab.html
- [x] Exists: bank.js
- [x] Exists: lessons.js
- [x] Exists: academy.js
- [x] Exists: manifest.json
- [x] Exists: icon.svg
- [x] Exists: icon-180.png
- [x] Exists: icon-192.png
- [x] Exists: icon-512.png
- [x] Hub links airspace-lab.html
- [x] Offline manifest includes airspace-lab.html
- [x] Return link airspace-lab.html
- [x] Unique HTML IDs airspace-lab.html
- [x] Literal element references airspace-lab.html
- [x] Hub links weather-lab.html
- [x] Offline manifest includes weather-lab.html
- [x] Return link weather-lab.html
- [x] Unique HTML IDs weather-lab.html
- [x] Literal element references weather-lab.html
- [x] Hub links performance-lab.html
- [x] Offline manifest includes performance-lab.html
- [x] Return link performance-lab.html
- [x] Unique HTML IDs performance-lab.html
- [x] Literal element references performance-lab.html
- [x] Hub links operations-lab.html
- [x] Offline manifest includes operations-lab.html
- [x] Return link operations-lab.html
- [x] Unique HTML IDs operations-lab.html
- [x] Literal element references operations-lab.html
- [x] Legacy progress key preserved
- [x] No forced index fallback

## Release blockers
Browser tests on mobile and desktop, service worker installation/update/offline navigation, regression of exam/practice and progress, keyboard/screen reader testing, full backup, source-linked bank rewrite and exact ACS mapping. Keep main unchanged. Existing numeric question IDs and storage keys retained; no migration performed. Labs use full-page navigation and do not persist lab state. Development build must be served over localhost or HTTPS to test service worker. Do not publish until validated.
