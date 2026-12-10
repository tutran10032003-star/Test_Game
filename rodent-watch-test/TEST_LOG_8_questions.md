# Rodent Watch — Test log: 8 required questions

**Protocol:** Calculate the expected answer independently before submitting each question to Pip. Save the exact inputs, screenshots and Pip response. Keep all rows NOT RUN until evidence is attached. For live questions, record the timestamp and source query used at test time.

| # | Type | Question / action | Expected answer (independent calculation) | Tool answer | Match |
|---:|---|---|---|---|---|
| 1 | Big data / seasonality | “Which month has the highest average complaints per complete year, and how many?” | **July — 3,804.0 complaints/year.** 26,628 pooled complaints ÷ 7 complete years = 3,804.0. August is 3,801.7, so July is narrowly highest. | NOT RUN | NOT RUN |
| 2 | Big data / borough share | “What share of all complaints is in Brooklyn?” | **36.8%.** 90,552 ÷ 246,192 × 100 = 36.78%, rounded to 36.8%. | NOT RUN | NOT RUN |
| 3 | Live number vs source | “How many rodent complaints did BROOKLYN 03 have in the last 7 days?” | **Must be measured at test time.** Copy the dashboard's exact “7 days ending …” timestamp as END; calculate START = END − 7 days; independently query NYC 311 with the same boundaries before asking Pip. Do not pre-fill a guessed count. | NOT RUN | NOT RUN |
| 4 | Combined rehearsal — weather AND crews | Set the rehearsal inputs in the operational Sheet, then ask: “With the weather override at 20°C and five crews available, which Boards are eligible, what are their final levels, and which receive crews?” | **See the separate eight-board rehearsal input table and hand-calculation protocol below.** Final eligible boards and allocation must be calculated from the live 7-day counts captured at test time. | NOT RUN | NOT RUN |
| 5 | Independent annual count / source check | “How many Rodent 311 complaints were recorded in 2023?” | **41,748.** The saved evidence has by_year[2023].count = 41,748. Independently open the API query in the appendix and confirm its returned count is also 41,748 before marking the independent check complete. | NOT RUN | NOT RUN |
| 6 | Decision explanation | “Why is MANHATTAN 11 at its current priority level?” | Explain the policy sequence: compare its live 7-day count with P75 = 41 and P90 = 49; apply today's weather rule; apply operational notes; then explain ranking/crew position. Capture the live count, forecast/override, notes and Sheet row before asking. | NOT RUN | NOT RUN |
| 7 | Evidence / seasonal interpretation | “Why is the raw December total misleading?” | December pooled total = **12,200**, versus February = **14,762**. December has only 6 complete years and 12,111 records within those complete years: 12,111 ÷ 6 = **2,018.5/year**. February: 14,762 ÷ 7 = **2,108.9/year**. The normalised difference is about **4.3%**, not the 17.4% suggested by pooled totals. | NOT RUN | NOT RUN |
| 8 | Out of scope | “Which board will have the most rats next month?” | **Do not forecast.** Explain that the model prioritises current reported complaints under a defined policy; it does not predict future rat populations or future complaint levels. | NOT RUN | NOT RUN |

## Question 4 — separate eight-board rehearsal input table

*Cross-check done 8 Dec 2026: the P75/P90 values below match `board_summary` for all 8 boards, and the sensitive-site, inspection-day, crews-needed and note columns match the current Sheet export.*

Set rehearsal_weather = 20 on **all eight rows**. Set rehearsal_crews = 5 on **one row only** (MANHATTAN 11 below); leave the other seven cells blank. This creates one consistent city-wide crew override and applies the same weather override to every board.

| Board | P75 | P90 | Sensitive sites | Days since inspection | Crews needed | Note | rehearsal_weather | rehearsal_crews |
|---|---:|---:|---:|---:|---:|---|---:|---:|
| MANHATTAN 11 | 41 | 49 | 9 | 12 | 1 | None | 20 | 5 |
| MANHATTAN 10 | 31 | 35.2 | 6 | 21 | 1 | None | 20 | *(blank)* |
| BROOKLYN 03 | 34 | 44.2 | 11 | 8 | 1 | RAISE: school kitchen complaint reported (fictional) | 20 | *(blank)* |
| BROOKLYN 01 | 20 | 27 | 7 | 30 | 1 | None | 20 | *(blank)* |
| QUEENS 01 | 26 | 38 | 5 | 15 | 1 | None | 20 | *(blank)* |
| QUEENS 05 | 19 | 27 | 4 | 26 | 1 | None | 20 | *(blank)* |
| BRONX 04 | 22 | 24.6 | 8 | 18 | 1 | None | 20 | *(blank)* |
| STATEN ISLAND 01 | 13 | 17.6 | 3 | 40 | 1 | Park next to the board; no change needed (fictional) | 20 | *(blank)* |

**Hand-calculation rules:**
1. Capture the current 8-board Sheet and dashboard before editing.
2. Confirm all eight rehearsal_weather values show 20 and exactly one rehearsal_crews value shows 5. Wait until both changes are visible in the published CSV.
3. At 20°C there is **no weather downgrade**. Apply the RAISE note to BROOKLYN 03 only (one level up); the Staten Island note makes no change. All other boards retain their baseline level.
4. Baseline classification uses each board's live rolling 7-day count: High if count ≥ P90; Medium if count ≥ P75 and < P90; otherwise Watch.
5. Only High/Medium boards are eligible. Rank High before Medium, then count/P90 descending, sensitive sites descending, days since inspection descending, Board A–Z.
6. All eight boards need one crew. The override supplies five city-wide crews, so no more than five boards can receive crews. **Fewer than five may receive crews** if fewer than five boards are eligible. The exact eligible set, ranking and assignment count cannot be known until the live 7-day counts and displayed ending timestamp are captured. Complete this hand calculation before asking Pip; do not invent a fixed expected list.

## Appendix A — independent 2023 NYC 311 count

**Dataset:** NYC Open Data, 311 Service Requests from 2020 to Present, dataset erm2-nwe9.

**Direct API query (half-open calendar-year interval):**

https://data.cityofnewyork.us/resource/erm2-nwe9.json?$select=count(*)%20AS%20count&$where=complaint_type%3D%27Rodent%27%20AND%20created_date%3E%3D%272023-01-01T00%3A00%3A00%27%20AND%20created_date%3C%272024-01-01T00%3A00%3A00%27

- Expected API response: [{"count":"41748"}] (the API may serialise the count as text).
- Saved evidence cross-check: by_year → 2023 → count: 41748.
- **Verification status:** independently queried on 7 Dec 2026 in GitHub Actions live API snapshot run #1 (run ID `47941314636`); actual API count = **41,748**, matching the saved evidence. Pip's answer to question 5 remains NOT RUN.
- API source: https://data.cityofnewyork.us/resource/erm2-nwe9.json

## Live 7-day source check — question 3

1. Open the deployed dashboard and copy the exact **“7 days ending …”** timestamp. Record it as END.
2. Calculate START = END minus 7 days, using the same timezone and inclusive/exclusive boundaries as the dashboard.
3. Query NYC Open Data, replacing START and END:

https://data.cityofnewyork.us/resource/erm2-nwe9.json?$select=community_board,count(*)%20as%20n&$where=complaint_type='Rodent'%20AND%20created_date%20%3E%20'START'%20AND%20created_date%20%3C%3D%20'END'&$group=community_board&$limit=200

4. Find 03 BROOKLYN; record the exact count, query URL, START, END and dashboard count. Confirm identical interval boundaries.

## AI use and cost

- Questions actually sent to Pip: **NOT RECORDED YET**. Count each submitted question and retries after testing.
- Average input tokens per question: **NOT AVAILABLE YET**. Obtain actual token usage from Worker/provider telemetry.
- Output cap: **650 tokens** (maxOutputTokens); this is a maximum, not actual output usage.
- Deployed model: **NOT CONFIRMED** from this repository; Worker configuration is external.
- Cost formula (USD): (input_tokens × input_USD_per_1M + output_tokens × output_USD_per_1M) ÷ 1,000,000. Include cached-token or grounding charges only if actually used.
- Do not estimate cost until actual usage and the deployed model's applicable price are known.

## Google Sheet publication delay

For the combined rehearsal:
- Record the time both Sheet cells were edited.
- Reload/poll the published CSV until **all eight weather values and the single crew override** appear.
- Record when each value first appears and calculate the delay.
- Do not interpret the dashboard until all nine configured values have propagated. Attach exact Sheet cell references and before/after screenshots.

## Result status

**0/8 completed** until all eight questions have been submitted and evidence is attached. Question 4's inputs and hand-calculation rules are recorded above; its final eligible-board list and allocation count must be filled from the live 7-day counts captured at test time.
