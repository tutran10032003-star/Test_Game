# Rodent Watch — Change log

## 8 December 2026 — Provenance, wording and documentation fixes

| Area | Change | Status |
|---|---|---|
| Evidence build | `build_evidence.py` now records the source file name, its SHA-256 and the generation time in `evidence.json`, rejects any `complaint_type` other than Rodent (including blanks), and writes the final summary line to `evidence_log.txt`. | Rebuilt 8 Dec 2026, 15/15 checks passed. |
| Dashboard evidence panel | The page shows the recorded provenance "as declared in the file" and the check count as "recorded"; it does not re-run the checks. The hard-coded "2,527 days" is now computed from `evidence.json`. | Source reviewed; deployed page check pending. |
| Dashboard wording | Crew count and Sheet row count are read from the Sheet instead of being fixed text ("3 crews", "8 rows"). Chart drawing is guarded separately for each chart. A 28-day count failure no longer blocks the 7-day calculation. | Source reviewed; browser check pending. |
| Request handling | Network requests retry up to 3 times on 429 and 5xx errors; crew and weather values from the Sheet are validated before use. | Source reviewed; browser check pending. |
| Documentation | README, INSIGHT_REGISTER and TEST_LOG corrected: the 15 checks are 8 fixed (5 notebook comparisons, 3 internal) and 7 structural, not "1–7 / 8–15". | Documentation refreshed. |
| Baseline cross-check | The P75/P90 values in the Q4 rehearsal table were compared with `board_summary` for all 8 boards and match. | Done 8 Dec 2026. |

## 7 December 2026 — Review and documentation refresh

| Area | Current implementation / documentation | Status |
|---|---|---|
| Live complaint windows | Rolling 7-day and 28-day counts share an end timestamp based on the latest published NYC 311 rodent record. The dashboard displays that timestamp to make publication lag visible. | Source reviewed; independent live comparison pending. |
| Weather input | The dashboard uses today's Open-Meteo daily maximum temperature and displays the forecast date. A failed weather request skips the adjustment and shows a warning. | Source reviewed; live forecast comparison pending. |
| Crew allocation | Eligible boards are ranked by the documented priority rules and allocated from the city-wide crew pool according to each board's crews_needed value. There is no fixed three-board allocation cap. | Source reviewed; multi-board runtime rehearsal pending. |
| Rehearsal controls | A row-level rehearsal_weather override replaces that board's live weather input. One consistent non-blank rehearsal_crews value overrides the city-wide crew pool; conflicting values stop automatic allocation. | Source reviewed; published-Sheet propagation and scenario run pending. |
| Operational notes | RAISE and LOWER are recognised as instructions at the beginning of a note. Conflicting instructions require manual review. | Source reviewed; scenario tests pending. |
| Error handling and dependencies | Visible error styling is present and Chart.js is pinned to version 4.4.7. | Source reviewed; browser check pending. |
| Decision policy | The policy documents the 8-board operational Sheet scope, the wider 59-board city context, data limitations, rule order and human approval requirement. | Documentation refreshed. |
| Pip explanation | Pip's weather explanation refers to today's forecast maximum, matching the implemented input and policy. | Source reviewed; deployed UI check pending. |
| Historical evidence | The evidence snapshot and validation log were rebuilt from the source CSV on 7 Dec 2026; all 15 evidence checks passed. | Source rebuild and automated checks complete. |

## Validation still required

The repository's automated syntax and data-integrity checks have passed. This does not mean the live dashboard has passed end-to-end testing.

Outstanding checks include:
- Compare the dashboard's live 7-day and 28-day counts with independent NYC 311 queries using the exact same timestamp boundaries.
- Compare the displayed weather date and maximum temperature with the Open-Meteo response.
- Verify that the published Google Sheet values propagate and that rehearsal overrides behave as documented.
- Test RAISE, LOWER, conflicting instructions and unrelated note text.
- Open the deployed page in a browser and test rendering, charts, mobile layout and Pip Worker replies.
- Complete and evidence all eight evaluation questions in TEST_LOG_8_questions.md.

**Important:** Rodent Watch is a coursework decision-support prototype. The current Sheet contains fictional scenario inputs and the workflow must not be used for real-world dispatch. A person makes the final operational decision.
