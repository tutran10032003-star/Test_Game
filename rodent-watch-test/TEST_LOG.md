# Rodent Watch validation log

## Checks completed in this update
- Parsed `data/evidence.json`: valid JSON.
- Confirmed saved evidence contains 246,192 historical rows.
- Confirmed 59 Community Boards in the evidence snapshot.
- Confirmed the 105-week baseline file contains 59 board rows.
- Confirmed the 7-year comparison baseline contains 59 board rows.
- Confirmed both baseline files map to the same 59 Community Boards as the evidence snapshot.
- Confirmed the 105-week baseline uses 105 weeks and P75 does not exceed P90.
- Confirmed board × month totals reconcile to 244,744 valid Community Board rows.
- Parsed `rodent-watch-enhancements.js` with the V8 JavaScript parser: syntax passed.
- Added a GitHub Actions workflow to repeat JavaScript syntax and data-integrity checks on pushes and pull requests.
- GitHub Actions run #3 (run ID `47868779599`) completed successfully: both the Node syntax check and Python data-integrity validation passed.

## Not yet verified in a real browser
- Google Sheets published CSV access and CORS.
- Live NYC 311 API response and freshness.
- Open-Meteo forecast response.
- End-to-end rendering, mobile layout, chart interactions and Worker-backed Pip replies.

These browser/network checks must be completed after opening the deployed page. Do not treat the dashboard as ready for real-world dispatch. Operational Sheet fields are fictional coursework assumptions.


## Update — 8 Dec 2026

### Evidence rebuild (current)
- [x] Re-ran `build_evidence.py` on `rodent_311_full.csv` (246,192 rows). Output: 15 of 15 checks passed.
- [x] `evidence.json` now carries `generated_by`, `generated_at_utc` (2026-12-08 10:00:47), `source_file` and `source_sha256` (`8767c27defe89b91589107c29f5e8839b75be724cdc5cff712c037ee55385429`); the first lines of `evidence_log.txt` show the same hash and `complaint_type values in file: ['Rodent']`.
- [x] The 15 checks are 8 fixed checks (5 compare with the saved Step 1 notebook output, 3 are internal; they run only at exactly 246,192 rows) plus 7 structural checks. They show internal consistency, not independent verification of NYC's source data.
- [x] Compared the P75/P90 values used in the Q4 rehearsal table with `board_summary` for all 8 boards: all match. The Sheet columns (sensitive sites, days since inspection, notes) in that table also match the current Sheet export.
- [ ] Re-run GitHub Actions after uploading the merged `rodent-watch-enhancements.js` and the new evidence files, and record the run ID.
- [ ] Open the deployed page and confirm the evidence tab shows the provenance line with the SHA-256.

## Review feedback follow-up — 7 Dec 2026

### Code and documentation review
- [x] Live 7-day and 28-day request windows now use the latest published NYC 311 rodent record as their common end timestamp; the dashboard displays that timestamp and does not label the count as today's total.
- [x] Rehearsal crew override is no longer blocked by a hard-coded three-board selection cap; allocation is limited by the overridden crew pool and each board's crew requirement.
- [x] Weather adjustment reads Open-Meteo `daily.temperature_2m_max[0]` and records `daily.time[0]` (today in the API's configured New York timezone).
- [x] Operational notes use anchored `RAISE` / `LOWER` matching; conflicting instructions trigger manual review.
- [x] Visible error styling and a pinned Chart.js version are present in `index.html`.
- [x] Decision policy documents the latest-published-record window, the 8-of-59 board scope, limitations, and human decision ownership.
- [x] Pip's displayed decision-rule wording now says today's forecast maximum, matching the implemented same-day weather input.

### Automated / source-level checks
- [x] Previously recorded GitHub Actions run #3 (run ID `47868779599`) passed the Node syntax check and Python data-integrity validation, as recorded above.
- [x] Reviewed the current source for the live timestamp query, 7/28-day window parameters, same-day weather index, anchored note matching, and crew allocation loop.
- [x] Re-ran the JavaScript syntax check after the wording correction. GitHub Actions run #28 (run ID `47925854511`) passed both the Node syntax check and Python evidence/baseline validation.
- [ ] Confirm the current deployed page renders the updated Pip decision-rule text.

### Runtime checks still required — not marked PASS
- [ ] Query the live NYC 311 endpoint and record its actual latest rodent timestamp.
- [ ] Compare one Community Board's app 7-day count with an independently queried NYC 311 count over the same timestamp boundaries.
- [ ] Compare the 28-day count over the same end timestamp.
- [ ] Run a rehearsal scenario with more than 3 crews and verify that more than 3 eligible boards can be selected when crew requirements permit.
- [ ] Verify the Open-Meteo response date and temperature against the dashboard's displayed date/value.
- [ ] Test RAISE, LOWER, both together, and unrelated text containing those words.
- [ ] Open the deployed site in a browser and check end-to-end rendering, charts, mobile layout, and Pip Worker replies.

### Evidence rebuild status
- [x] Source-CSV rebuild includes all 59 Community Boards, including BRONX 08 (2,788 records).
- [x] Reconciled totals: board_total = board_month = board_year = board_descriptor = 244,744 valid-board rows; borough totals = 246,192 records, including 13 Unspecified records.
- [x] Updated `build_evidence.py` to trim/normalise blank borough values to `Unspecified`, include exact weekday counts on a fresh rebuild, and check board totals, board-year totals, descriptor totals, borough totals and weekday count fields.
- [x] Updated `scripts/validate_data.py` to check the saved board and borough aggregate reconciliations.
- [x] Rebuilt `data/evidence.json` and `data/evidence_log.txt` from `rodent_311_full.csv` on 7 Dec 2026 (downloaded 3 Dec 2026); the rebuild reported 15/15 checks passed. Superseded by the 8 Dec 2026 rebuild above, which added provenance fields.
- [x] Verified the rebuilt JSON/log structure and reconciliations; GitHub Actions run #63 (run ID `47936088352`) passed after the evidence log update.

**Status:** Source-CSV evidence rebuild and automated checks are complete. Runtime/API and browser checks remain outstanding. Do not use this log as evidence of live operational readiness.


### CI follow-up
- GitHub Actions run #26 (run ID `47925784187`) caught a syntax error introduced while changing the Pip weather-rule wording: an apostrophe terminated a single-quoted JavaScript string. The wording has been corrected to "Same-day forecast maximum..." in the latest commit. The correction passed in GitHub Actions run #28 (run ID `47925854511`); both validation steps completed successfully.

## Eight-question evaluation

The single authoritative eight-question test plan, expected answers, combined weather/crew rehearsal inputs, and evidence-capture protocol are maintained in [TEST_LOG_8_questions.md](TEST_LOG_8_questions.md). Record the independent expected answer before each run, then add Pip's actual answer and evidence there. Do not duplicate the question table in this log.

### AI usage and cost record
- Number of evaluation questions actually submitted to Pip: **not yet measured**. The current client does not maintain a persistent submission counter.
- Estimated cost per question: **not yet calculable from repository evidence**. Record the deployed Worker model/provider and actual input/output token usage before estimating.
- If usage data is unavailable, state that cost cannot be measured from available telemetry.

**Evaluation status:** 0/8 evidenced until the eight questions have been run and supporting answers/screenshots have been saved.


## INS-01 sensitivity run — 7 Dec 2026

- [x] Rebuilt MANHATTAN 11 weekly counts from the NYC 311 API for 1 Dec 2024–29 Nov 2026.
- [x] Confirmed 105 Sunday-ending weekly observations and inclusive linear percentile interpolation.
- [x] Reconstructed full-window P75/P90 = 41/49, matching `data/board_summary_105w.csv`.
- [x] Excluded the 52 weekly observations ending in 2025; retained 53 observations.
- [x] Sensitivity result: mean 12.0, P75 14.0, P90 17.8.
- [x] GitHub Actions workflow run #3 (run ID `47941095893`) completed successfully.
- [!] Source-snapshot caveat: reconstructed full-window mean = 22.9048 versus committed baseline mean = 23.2. The P75/P90 match exactly; the mean discrepancy is recorded in `INSIGHT_REGISTER.md` and should be retained in any interpretation.
- [ ] Authorised policy review of whether the operational 41/49 thresholds should change. Until approved, the operational baseline remains unchanged.

