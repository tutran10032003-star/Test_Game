# Rodent Watch — Decision Policy v1

## Decision owner and timing

The Head of Pest Control Operations makes the final decision at 08:00 New York local time on working days (Monday–Friday). The recommendation is decision support only and is valid for the review date. A person must approve any deployment.

## Scope and resources

- The city context contains 59 Community Boards.
- The operational coursework Sheet currently defines 8 boards for daily allocation. The other 51 boards are outside this workflow's allocation scope.
- The default coursework scenario assumes 3 crews shared across the city. The operational Sheet supplies the working city-wide crew capacity; a single consistent non-blank rehearsal_crews value may override it during testing.
- The page reads historical thresholds, live NYC 311 counts, an Open-Meteo forecast and the published Sheet assumptions.
- Sensitive-site, inspection-age, notes and crew fields in the coursework Sheet are fictional scenario inputs and must be labelled as such.

## Out of scope and limitations

- The workflow allocates crews only among the 8 boards listed in the operational Sheet; it does not assess the other 51 boards for daily allocation.
- It does not inspect individual buildings or validate conditions at a specific property.
- Rodent-bite cases and public-health investigations require separate public-health handling and are not ranked or allocated by this model.
- Changes in complaint volume do not establish the underlying cause. Reporting behaviour, public awareness, service access, seasonality, weather and other factors may affect complaint counts.
- The model does not replace field inspection, public-health assessment or the Head of Pest Control Operations' judgement.

## Inputs

1. Historical baseline: `data/board_summary_105w.csv`, with per-board mean, P75 and P90 from 105 Monday–Sunday calendar weeks ending 1 Dec 2024–29 Nov 2026. The first week starts Monday 25 Nov 2024; 389 complaints dated 25–30 Nov 2024 are included in the first Sunday-labelled bin ending 1 Dec 2024.
2. NYC Open Data 311 API, dataset `erm2-nwe9`: rolling 7-day rodent complaint count by Community Board. The rolling 28-day count is shown as context only. Both windows end at the latest published rodent complaint record, not the current clock time, to account for NYC 311 publication delay. The count window is an approximation of the latest available seven or twenty-eight days.
3. Open-Meteo Forecast API: today's daily maximum temperature for New York City.
4. Published Google Sheet: `board_id`, `crews_available`, `crews_needed`, `sensitive_sites`, `last_inspection_days`, `notes`, `rehearsal_weather` and `rehearsal_crews`.

## Rules — applied in this exact order

1. **Baseline classification.** Compare the latest rolling 7-day rodent complaint count with the board's 105-week baseline: High if count ≥ P90; Medium if count ≥ P75 and < P90; otherwise Watch. P90 is calculated across the full 105-week baseline, not separately by season. Consequently, fewer boards may reach High during winter; the below-10°C weather rule then lowers High or Medium by one additional level.
2. **Weather adjustment.** If today's forecast maximum is below 10°C, lower the priority by one level: High → Medium; Medium → Watch; Watch remains Watch. At 10°C or above, make no change. If forecast retrieval fails, skip this adjustment and clearly flag it. The fixed 10°C rule is retained provisionally after a historical sensitivity comparison; the simulation does not establish that it improves operational outcomes.
3. **Operational notes adjustment.** A RAISE note moves one level up; a LOWER note moves one level down. Levels remain bounded between Watch and High. If both RAISE and LOWER apply to the same board, flag it for manual review and do not allocate automatically.
4. **Final priority.** Record the adjusted level after steps 1–3. Never apply the same operational input twice.
5. **Ranking and crew allocation.** Eligible boards are High or Medium. Sort by:
   - Higher final priority first (High before Medium).
   - Higher rolling 7-day count ÷ P90 first.
   - More sensitive sites first.
   - More days since last inspection first.
   - Community Board name A–Z.

   Allocate according to each row's `crews_needed`, from the city-wide available crew pool. If a board needs more crews than remain, skip it and consider the next board. Stop when no crews remain or no further eligible board can be assigned. Never allocate a crew to a Watch board. Leave unused crews unassigned.

## Cold-rule sensitivity review (provisional)

A retrospective simulation compared three scenarios over 731 calendar days (1 Dec 2024–1 Dec 2026 inclusive) for the same eight operational Boards:

| Scenario | Mean eligible Boards/day | Mean selected Boards/day | Days with zero selected | Days selected Board set differs from A |
|---|---:|---:|---:|---:|
| A · No cold rule (control) | 2.159 | 1.616 | 194 | 0 |
| B · Fixed 10°C | 1.990 | 1.458 | 267 | 87 |
| C · Monthly anomaly | 1.993 | 1.508 | 221 | 52 |

Scenario B reduces mean eligible-Board signals versus A by 72.8% in December (0.349 to 0.095), 78.5% in January (0.452 to 0.097), and 64.4% in February (1.054 to 0.375). Scenario C has a smaller impact. These are changes in eligibility/selection under the simulation, not evidence that one allocation is more accurate or effective.

**Decision:** retain the fixed 10°C rule provisionally; do not replace it with Scenario C on this evidence alone. Scenario A is the control.

**Sensitivity-analysis limitations:**
- This is historical sensitivity analysis, not forecast validation or a causal test.
- Scenario C's monthly mean and standard deviation are pooled across 2020–2026, including weather observations later than some simulated decision dates; it therefore has look-ahead information and is not a validated real-time rule.
- The eight Boards and their sensitive-site/inspection attributes are hardcoded from an older sample, not dynamically read from the operational Sheet.
- The simulation selects up to three Boards as if each needed one crew. It does not reproduce the live engine's `crews_needed` fit-and-skip allocation logic.
- The simulation does not model RAISE/LOWER notes or 311 reporting latency.
- The result measures how the selected Board set changes, not operational effectiveness.

See `Cold_Rule_Sensitivity_Appendix.md` for the detailed monthly comparison.

## Rehearsal controls

- A non-blank `rehearsal_weather` value replaces the live forecast for that row.
- A single consistent non-blank `rehearsal_crews` value replaces the city-wide crew count. If non-blank values conflict across rows, stop automatic allocation and show a data error.
- When either override is used, show a prominent REHEARSAL label and identify the replaced input.
- For the eight-board combined rehearsal in `TEST_LOG_8_questions.md`, set `rehearsal_weather` to 20 on all eight rows and set `rehearsal_crews` to 5 on one row only. Leave the other seven crew-override cells blank.

## Data quality and fail-safe behaviour

- If the live 311 request or Sheet cannot be loaded, do not produce an allocation.
- If a board has no matching threshold or required operational field, flag it for manual review and exclude it from automatic allocation.
- If the weather API fails, continue without the weather adjustment and show the limitation.
- If rows disagree on the city-wide `crews_available` value, stop automatic allocation and show a data error.
- `crews_available` and `rehearsal_crews` must be non-negative whole numbers. Any non-blank invalid value, including text or decimals, stops automatic allocation. Conflicting non-blank `rehearsal_crews` values also stop allocation.
- `crews_needed` must be a positive whole number; invalid values send that board to manual review.
- Missing board counts from the grouped 311 response mean zero only when the API request succeeded.
- Historical complaint counts are not today's live counts. Calendar-week thresholds compared with rolling 7-day counts are an approximation. Live 7-day and 28-day windows are anchored to the latest published NYC 311 rodent record because the API may lag the current date; display the ending timestamp and do not describe the counts as covering today.
- AI may explain the policy and evidence but must never alter priority levels, crew counts or assignments.

## Sources and attribution

- NYC Open Data — 311 Service Requests: https://data.cityofnewyork.us/resource/erm2-nwe9.json
- Open-Meteo Forecast API: https://open-meteo.com/
- Weather attribution: Weather data by Open-Meteo.com (CC BY 4.0).

**AI can make mistakes; a person makes the final decision.**