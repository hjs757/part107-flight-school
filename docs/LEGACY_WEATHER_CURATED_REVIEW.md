# Legacy weather editorial review — December 7, 2026

91 weather questions reviewed; 23 candidate items covering 23 editorial concept groups, 62 drills and six duplicate-practice items. Independently recalculated/decoded 24 cloud separation, 18 temperature–dew point spread, and 20 gust groups; every keyed answer matches. 59 items' wording and/or explanations revised, no answer arrays or numeric IDs changed. Synthetic gust groups are decoding exercises, not verified station observations or evidence of gust-reporting criteria. Negative dewpoint M prefix interpreted correctly. Candidate pool not active. Combined 320/390 legacy questions audited: 114 candidates, 171 drills, 34 duplicate practice, one professional-only.

## Sources and limitations
Reviewed NWS Aviation Weather Center data guidance https://aviationweather.gov/help/data/ (METAR wind, visibility, clouds, and TAF changes), eCFR §107.51 https://www.ecfr.gov/current/title-14/section-107.51 (Title 14 shown current through Dec 3 2026), FAA AIM 7-1 https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap7_section_1.html (microburst/outflow hazards), and NWS advection fog and fog tutorial pages. Located FAA-H-8083-28B Aviation Weather Handbook official landing page (updated April 13 2026); full chapter-level density-altitude review not completed this pass. Source assignments are editorial references, not proof every URL independently opened. Distinguish station visibility from local control-station flight visibility, station cloud height from local terrain, and cloud ceiling from clearance around all clouds. No independent signoff yet. No scored-pool change, migration, or production release.

## QA
Operations checkpoint run 47832758841: 83 passed, one intentional skip, zero failed; prior airspace test regression resolved. New 87 planned cases; results not yet verified. Added browser regression on 62 decoding/calculation keys and weather audit integrity.

| ID | Concept | Disposition | Source | Revised |
|---|---|---|---|---|
| 30 | metar-wind-direction | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 31 | metar-visibility | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 32 | broken-layer | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 33 | overcast-layer | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 34 | ceiling-definition | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 35 | temperature-dewpoint | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | No |
| 36 | dewpoint-saturation | exam-candidate | [Reference](https://www.weather.gov/lmk/fog_tutorial) | Yes |
| 37 | taf-purpose | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 38 | wind-group | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 39 | microburst | exam-candidate | [Reference](https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap7_section_1.html) | Yes |
| 40 | density-altitude | exam-candidate | [Reference](https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-28b-aviation-weather-handbook) | Yes |
| 41 | thunderstorm-code | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | No |
| 42 | mist-code | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 43 | utc | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | No |
| 84 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 85 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 86 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 87 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 106 | overcast-layer | duplicate-practice | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 107 | wind-group | duplicate-practice | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 108 | tempo | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 109 | ceiling-decoding | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 163 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 164 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 165 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 166 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 167 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 168 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 169 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 170 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 171 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 172 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 173 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 174 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 175 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 176 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 177 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 178 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 179 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 180 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 181 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 182 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 183 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 184 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 185 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 186 | cloud-separation | drill-only | [Reference](https://www.ecfr.gov/current/title-14/section-107.51) | No |
| 187 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 188 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 189 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 190 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 191 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 192 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 193 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 194 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 195 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 196 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 197 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 198 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 199 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 200 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 201 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 202 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 203 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 204 | dewpoint-spread | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 205 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 206 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 207 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 208 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 209 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 210 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 211 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 212 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 213 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 214 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 215 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 216 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 217 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 218 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 219 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 220 | gust-decode | drill-only | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 325 | variable-wind | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 326 | overcast-layer | duplicate-practice | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 327 | thunderstorm-code | duplicate-practice | [Reference](https://aviationweather.gov/help/data/) | No |
| 367 | fm | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 368 | taf-visibility | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | No |
| 369 | ceiling-decoding | duplicate-practice | [Reference](https://aviationweather.gov/help/data/) | No |
| 370 | freezing-fog | exam-candidate | [Reference](https://aviationweather.gov/help/data/) | Yes |
| 371 | advection-fog | exam-candidate | [Reference](https://www.weather.gov/safety/fog-advection) | No |
| 372 | gust-front | exam-candidate | [Reference](https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap7_section_1.html) | Yes |
| 373 | dewpoint-saturation | duplicate-practice | [Reference](https://www.weather.gov/lmk/fog_tutorial) | No |
| 374 | local-weather | exam-candidate | [Reference](https://www.ecfr.gov/current/title-14/section-107.49) | Yes |
