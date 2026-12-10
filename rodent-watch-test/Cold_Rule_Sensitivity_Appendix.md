# Rodent Watch — Cold-Rule Sensitivity Analysis

## Purpose

This retrospective sensitivity analysis compares three weather-rule scenarios using the same eight Community Boards and the same historical complaint and weather series. It examines how the cold rule changes eligible and selected Board signals. It does **not** test whether the resulting allocations are more accurate or operationally effective.

## Scenarios

- **A — No cold rule (control):** no weather downgrade.
- **B — Fixed 10 °C:** when the day's maximum temperature is below 10 °C, reduce the Board's priority by one level, bounded at Watch.
- **C — Monthly anomaly:** when the day's maximum is below the pooled monthly mean minus one standard deviation, reduce the priority by one level, bounded at Watch.

The simulation covers 731 calendar days, 1 December 2024 through 1 December 2026 inclusive. It uses eight Boards, historical P75/P90 thresholds, a rolling seven-calendar-day complaint total, and the same priority tie-break sequence. It selects at most three Boards per day, treating each selected Board as requiring one crew.

## Overall results

| Measure | A — No cold rule | B — Fixed 10 °C | C — Monthly anomaly |
|---|---:|---:|---:|
| Days simulated | 731 | 731 | 731 |
| Mean eligible Boards/day | 2.159 | 1.990 | 1.993 |
| Mean selected Boards/day | 1.616 | 1.458 | 1.508 |
| Days with zero selected Boards | 194 | 267 | 221 |
| Days selected Board set differs from A | 0 | 87 | 52 |

Across the full 731-day period, 29.1% of days had a maximum temperature below 10 °C.

## Winter comparison

| Month | A eligible Boards/day | B eligible Boards/day | Reduction under B | Days B differs from A |
|---|---:|---:|---:|---:|
| December | 0.349 | 0.095 | 72.8% | 13 |
| January | 0.452 | 0.097 | 78.5% | 19 |
| February | 1.054 | 0.375 | 64.4% | 29 |

The monthly table pools the same calendar month across simulation years. December contains 63 observations because it includes all of December 2024 and December 2025, plus 1 December 2026.

## Other monthly sensitivity results

| Month | A eligible/day | B eligible/day | C eligible/day | Days B differs from A | Days C differs from A |
|---|---:|---:|---:|---:|---:|
| Jan | 0.452 | 0.097 | 0.355 | 19 | 6 |
| Feb | 1.054 | 0.375 | 0.929 | 29 | 5 |
| Mar | 2.097 | 1.645 | 1.952 | 15 | 7 |
| Apr | 2.450 | 2.200 | 2.117 | 7 | 9 |
| May | 3.806 | 3.806 | 3.613 | 0 | 4 |
| Jun | 4.250 | 4.250 | 3.767 | 0 | 5 |
| Jul | 3.855 | 3.855 | 3.742 | 0 | 2 |
| Aug | 4.290 | 4.290 | 4.032 | 0 | 5 |
| Sep | 1.950 | 1.950 | 1.783 | 0 | 5 |
| Oct | 0.984 | 0.984 | 0.968 | 0 | 1 |
| Nov | 0.300 | 0.233 | 0.283 | 4 | 1 |
| Dec | 0.349 | 0.095 | 0.302 | 32 | 8 |

## Interpretation and decision

Scenario B has the largest effect on winter eligibility signals, reducing the mean number of eligible Boards per day by approximately 64–79% in December–February. Scenario C changes fewer daily selections overall than B and has a smaller effect on winter eligibility. Scenario A provides the control condition.

**Provisional decision:** retain the fixed 10 °C rule for now. Do not switch to the monthly-anomaly rule based on this simulation alone. Revisit after a leakage-free, year-by-year threshold test and a simulation that uses the current operational Sheet and the live `crews_needed` allocation logic.

## Limitations

1. **Not forecast validation:** the exercise replays historical weather and complaints; it does not test forecast accuracy or causal effects.
2. **Look-ahead in Scenario C:** monthly means and standard deviations are pooled over 2020–2026, so some future weather observations relative to an earlier simulated date influence the threshold.
3. **Fixed operational sample:** the eight Boards, sensitive-site counts, and inspection ages are hardcoded from an older sample rather than loaded from the current Google Sheet.
4. **Simplified crew allocation:** the simulation selects up to three Boards as if each needs one crew. The live engine allocates according to `crews_needed` and skips a Board if it does not fit the remaining crew capacity.
5. **Omitted operational factors:** RAISE/LOWER notes and 311 reporting latency are not modelled.
6. **No effectiveness measure:** differences in eligibility or selected Board sets do not establish which scenario produces better pest-control outcomes.

## Reproducibility note

The figures above are the results supplied with the sensitivity-analysis run. The updated dashboard and policy document report them as historical simulation outputs; they are not represented as a new independent execution or validation of the Python script.