# Aviation Weather Academy — first-pass audit
2026-12-06. All 91 Weather-labeled legacy items accounted for. Proposed dispositions, not final source approvals.
| IDs | Count | Disposition / objective |
|---|---:|---|
| 30–43 | 14 | Revise fundamentals: METAR, TAF, wind, visibility, ceiling, dew point, microburst, density altitude, weather codes and UTC |
| 84–87 | 4 | Move to gust decoding drill |
| 106–109 | 4 | Consolidate 106–107; retain and strengthen TEMPO and ceiling scenario |
| 163–186 | 24 | Move to vertical cloud clearance drill; preserve representative decision scenario |
| 187–204 | 18 | Move to dew point drill, including negative temperatures |
| 205–220 | 16 | Move to gust drill; preserve corrected legacy ID 205 |
| 325–327 | 3 | Retain variable wind; consolidate repeated overcast and TSRA concepts |
| 367–374 | 8 | Strengthen FM, P6SM, ceiling, freezing fog, advection fog, gust fronts, saturation and local observation |
Total 91; 62 numerical variants proposed for drill migration. Preserve IDs and progress; no deletion.
## Curriculum
1. Atmosphere, pressure, temperature, moisture and stability.
2. Weather sources: METAR, TAF, AWOS/ASOS, radar, satellite, forecasts and limitations.
3. Decode observations: station, UTC, wind from true direction, gusts, visibility, phenomena, cloud layers, temperature/dew point and altimeter.
4. Decode forecasts: validity, FM, TEMPO, P6SM; compare mission time to forecast.
5. Fronts, fog, icing, thunderstorms, microbursts and gust fronts; conservative avoidance.
6. Density altitude, wind, battery and aircraft performance; manufacturer limits.
7. Part 107 weather minima and local go/no-go scenarios. A METAR is not a measurement at the remote control station; airport cloud bases reference the station, not necessarily mission terrain.
## Sources for verification
- FAA Aviation Weather Handbook: https://www.faa.gov/regulations_policies/handbooks_manuals/aviation
- Aviation Weather Center: https://aviationweather.gov/
- https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/section-107.51
- ACS UA.III.A/B; exact knowledge codes and current handbook edition pending.
## Prototype
weather-lab.html: fictional METAR decoder and local weather-minima simulator. Explicitly distinguish regulatory minima from safe flight. No live weather feed or flight authorization. Browser tests and final reference verification pending.
