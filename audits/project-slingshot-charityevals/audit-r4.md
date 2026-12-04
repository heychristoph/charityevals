# Audit: project-slingshot-charityevals, round 4
Result: 0.2037 ced/$ = 0.0005405 years of healthy life per 1,000 dollars (range 0.000–0.004754, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001173 (×0.46). Verdict: fix needed.
Model-sha: 23e4d06f013765847ae0f0c5424b802213a1ecd6a0e35bb97b56b0ecdb8ef314
Rules: 0.8.1
Scope: unchanged from rounds 1 to 3. This is an idea-stage model (`theoretical`) of Slingshot's 2026–2030 plan: London drumbeats, then US cities from 2027. Round 4 is a scoped verification (skill "Rounds") of HEAD (c52bc615) against HEAD~1 (`git diff HEAD~1 -- models writeups facts`). It covers three things: round 3's four lows; the shared fact `sad_factors.sads_per_pig_co2_stunning_replaced_2026`, steelmanned at the owner's request (best 0.002 → 0.004, high 0.006 → 0.008); and the model and write-up texts that quote it. Only this model reads the fact (`grep`: the model, facts/sad_factors.json, and the SAD-version map in src/engine/templates.ts).
Preflight: pass. Its one low is the stale generated/distributions.json, the known regeneration note. audit-model reports 0 findings.
Previous round: round 3 had no open high or medium. Its four lows have all been made:
- route shares 0.24, 0.34 and 0.18 (health stays 0.11), with the write-up's table at 24%, 34% and 18%;
- the climate note's "about 2,500 tonnes";
- the `diet_new_reach_share` explainer;
- the write-up's checked section, which now records the code review and round 3.

## The builder's numbers

I recomputed them in a scratch script: the repo's library, `assumptionValues` with each preset's `values`, then `compute` and `headline`.

| | Builder | Audit |
|---|---|---|
| Default headline (years per $1,000) | 0.000540 | 0.0005405 |
| Pig ban net at defaults: `ced_pig_2026 + ced_from_uov`, in years per $1,000 | about −0.0000087 | −0.00000871. The gain is 0.0000775 ced/$ and the cost −0.003361 ced/$. |
| Animal-focused preset headline | 1.88 | 1.875 |
| Pig ban net under Animal-focused | about +0.0021 | +0.002105. The gain is 0.000539 ced/$ and the cost −0.0000196 ced/$. |

Checks against the texts:
- The cost is 43.4 times the gain at defaults, so "about forty times" and "about fortyfold" are right.
- At the fact's high end (0.008) it is 21.7 times, so "about twenty at the gain's high end" is right.
- Under Animal-focused the gain is 27 times the cost, so "net positive" and "the gain outweighs the cost" are right. The branch was already net positive there at the old 0.002, at a ratio of 0.073.
- "About 80p a pig": £8 million / 9.7 million = 82p. Right.
- Route table: the pigs are under 1% (0.04% of the gross) and the ban's cost is −2% (−1.6%). Both still hold.

The fact's arithmetic as written:
- Best: 35 × 11.2 / 86,400 = 0.00454. Argon: 45 × 0.245 / 86,400 = 0.00013. The difference is 0.0044, so "about 0.004" is right; the best guess sits 9% under its own arithmetic.
- High: (60 × 11.2 + 15) / 86,400 = 0.00795, so 0.008 is right.
- "About six minutes": 0.004 × 1,440 = 5.8 minutes. Right.
- The weights (excruciating about 11.2, hurtful 0.245) are normalization.md's 2026 pain intensities.

The arithmetic is right. Finding 1 is about the duration it starts from.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | facts/sad_factors.json `sads_per_pig_co2_stunning_replaced_2026` (best); the texts quoting it | The new best guess counts the whole time from the start of the gondola's descent to loss of consciousness, about 35 s, as excruciating CO2 exposure. The cited study measures from the start of the descent, not from first contact with the gas, and its own first sign that the pig notices the CO2 comes 7 s (95%) and 18 s (80%) after that start. Excruciating-level exposure is therefore about 26 to 29 s, not 35. The fact's note gives "33 seconds in 95% CO2 and 47 in 80%" as if they were the time in distress. This is a number its source doesn't support, in a fact added for this model (section 3 grades that medium off the top-5 drivers). It is also a steelman past its anchor (idea-models "A steelman that inflated"). | Verhoeven et al. 2016 (fetched): "The time at which the gondola started descending into the well pre-filled with 80C or 95C was marked as T = 0"; "Descent of the gondola took 23 s"; "Part of the descending time was, therefore, taken up with transit through the interface between air and CO 2". Table 1: sniffing is "considered a first sign of the pig becoming aware of the CO 2". Table 3: latency to sniffing is 18 ± 3 s (80%) and 7 ± 2 s (95%); first gasp 23 ± 4 and 9 ± 3 s; LOC 47 ± 6 and 33 ± 7 s. | Count from first awareness to LOC: about 27 s (33 − 7 = 26 at 95%, 47 − 18 = 29 at 80%). Then 27 × 11.2 / 86,400 = 0.0035, less argon's 0.0001, gives a **best of 0.0034**. Low and high stay as they are. The high end's 60 s is the Committee's upper end of 21 to 60 s and stays a fair top. Replace the note's "Best guess: the whole of about 35 seconds…" with: "The pigs first show they notice the gas (sniffing) 7 s after the descent starts in 95% CO2 and 18 s in 80% (Table 3), so about 27 s of exposure before unconsciousness. Best guess: all of it at the excruciating level, since CO2 at these concentrations burns wet membranes from the first breaths, with air hunger: 27 x 11.2 / 86,400 = 0.0035 days." Then update the texts. Fact explainer: "about 27 seconds at the excruciating level, about five minutes of disabling-pain equivalent". `pig_sads_per_pig` explainer: "about 27 seconds". Pig route note: "0.0034 SADs each (about five minutes…)". Ban-cost route note: "about fiftyfold" (51×). Write-up summary: "about five minutes". Pigs bullet: "about 27 seconds at the excruciating level, from the first sign the pig notices the gas to the loss of consciousness that EEG studies time at about 33 to 47 seconds from the start of the descent". Uncertainty bullet: "about 27 seconds … by about fifty times, and by about twenty at the gain's high end". Checked section: "raising the gain to 0.0034". The Animal-focused claims stay true (net +0.0018 years per $1,000). | Headline 0.0005405 → 0.0005404 (−0.006%). Pig net at defaults −0.00000874. Animal-focused headline 1.875, unchanged to 4 figures. |
| 2 | low | presentation | write-up, "How this model was checked", last paragraph | "The result moves by under 0.01%". The move from 0.002 to 0.004 is +0.019%: the pig gain rises by 0.0000388 ced/$ on 0.2037. "Doubling" is right. | Scratch runs at 0.002 and 0.004: 0.0005404 → 0.0005405. | Write "the result moves by about 0.02%". After finding 1's fix, write "raising the gain to 0.0034 … the result moves by about 0.01%". | none |
| 3 | low | source | fact note, high end | "as in the Conservative Animal Welfare Foundation's 2025 report" names a source with no URL. | Fact note. | Add the report's URL, or drop the parenthesis: the Committee's 21–60 s already anchors the high end. | none |

New with this change: one medium (finding 1). No high.

## Routes
This is a scoped round, so I didn't rebuild the route list. The change resizes one modelled route (the pigs' gain) and the net of the ban's cost against it. No route was added, dropped or merged. The pig gain and the compliance cost read the same chance, counterfactual, credit, implementation and success rows, so they are counted on one footing. The rough shares in the route table still hold: pigs under 1%, cost −2%.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| sad_factors.sads_per_pig_co2_stunning_replaced_2026 (new citation) | https://doi.org/10.3389/fvets.2016.00038 | verified (numbers); mismatch (use) | "Time to loss of consciousness was longer in 80C pigs (47 ± 6 s) than in 95C pigs (33 ± 7 s)": as quoted. Both are measured from the start of the descent, and the first awareness of the gas comes 7 s (95%) and 18 s (80%) after it (Table 3). See finding 1. |
| same, `source.url` | https://files.smartsurvey.io/3/0/K8FEN8OI/Consultation_on_phasing_out_carbon_dioxide_stunning_of_pigs.pdf | not re-fetched | Its URL, page and quote are unchanged since round 1. |

## Drivers
The top five are unchanged from rounds 1 to 3:
1. `$missing_data_discount` (shared);
2. `diet_changer_share` (judgment, anchored on Green, Smith and Mathur 2025);
3. `diet_meals_per_changer` (judgment, same anchor);
4. `@welfare_ranges.fish_vs_chicken` (shared);
5. `$daly_per_sad` (shared).

The pig figure is not among the top 12 at defaults. Under the Animal-focused preset the pig branch is about 0.1% of the result.

What would most improve the model is unchanged:
- Slingshot's London-versus-rest-of-UK sales analysis;
- a repeat awareness survey after the US launch.
