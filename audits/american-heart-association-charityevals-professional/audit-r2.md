# Audit: american-heart-association-charityevals-professional, round 2 (scoped verification)
Result: 1.044e-5 uov/$ = 0.004538 years of healthy life per 1,000 dollars (range 0.001336–0.01516, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.0050). Verdict: fix needed (one new medium).
Model-sha: 72df9e63ef09683bf9559a93ad1139bdd7345ea62196085ecaecc769334f3d7e
Rules: 0.5.1
Scope: round 1's two highs and one medium and the changes made for them (`git diff 6325a445 7913d1eb`), plus any new high or medium those changes brought. No full re-audit. Programme, year and weight 0 unchanged. `fee_coverage` is now 549,198 / 516,600 = 1.06, matching the charity record's line source.
Preflight: pass (two lows: generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round: high 1 (selection cut twice in `gwtg_mortality_rrr` and `gwtg_evidence_adj`): resolved. High 2 (`gwtg_patients` filed as an estimate with an unsupported best): resolved. Medium 3 (the main programme in a side-effect row): resolved structurally, but the new row's value isn't supported by its own anchors (new finding 1). Lows 4–6 fixed. Low 5's fix restricts both sides to US trainees, which leaves the share unchanged, as round 1 allowed. Low 7 is the regenerated summaries.

Result before 0.003945, after 0.004538 (+15%). Round 1 predicted +14% (0.004508) for highs 1 and 2. The move from a tagged 30% to an untagged 20% plus a tagged 5% makes up the rest.

## Checked
- **High 1.** `gwtg_mortality_rrr` is 3% (1%–6%), labelled "as measured". Its explainer says selection is only `gwtg_evidence_adj`'s question, and `gwtg_evidence_adj` (0.5, 0.3–0.8) says it is "the one place for selection". The anchors are now the heart-failure OR 0.97 (today's reference class) and the stroke HR 0.92 (Song et al. table 4, the top). Both were verified in round 1.
- **High 2.** `gwtg_patients` is a judgment: 800,000 (600,000–1.2 million). Its anchor is 13 million records over about 22 years plus the growth in hospitals. The quote was re-fetched and matches (below).
- **Medium 3.** The new row `other_programme_share` (20%, 5%–60%) is untagged and enters `outcome_total` outside the side-effect factor as `uov_other_programme`. `other_unmodelled_share` is cut to 5% (0–20%) and keeps the tag for the meetings', journals' and Mission: Lifeline spillovers. That split is what round 1 asked for. Its value is finding 1.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | `other_programme_share` | The explainer's anchors don't reach its best guess of 20% of the modelled value. The modelled value is 99% the hospital branch: the lay CPR branch is 0.9% of the result. Trainees abroad, at "about half the lay branch again", come to about 0.4% of the modelled value. Providers are 1.5× the lay trainees at "a small share of a lay trainee's value", so about 0.1–0.3%. The guidelines are said to be mostly counted already ("the hospital branch already counts the main route by which they change US care"). So the named anchors give about 1%, and the other 19 points rest on the guidelines with no reference class (Convention 10). | Scratch copy with `gwtg_patients` = 1: 4.03e-5 against 0.004538, so the lay branch is 0.9%. Tornado: `other_programme_share` 0.05–0.6 → 0.003993–0.005990. | Build the share from its parts. `other_programme_share` = `lay_value_share × ((1 − lay_share_trained) / lay_share_trained × provider_value_ratio + (1 − us_share_trained) / us_share_trained × abroad_value_ratio) + guidelines_share`. Here `lay_value_share` is the CPR branch's share of `uov_deaths + uov_from_daly`. `provider_value_ratio` is a judgment of about 0.1 (0.02–0.3), anchored on certification being required and a counterfactual course taught to the same guidelines. `abroad_value_ratio` is a judgment of about 0.5 (0.2–1), anchored on the countries' arrest rates against the US. `guidelines_share` is its own ranged judgment of the hospital branch's value, naming an anchor for the guidelines' reach beyond the GWTG hospitals: about 3,500 US hospitals are outside the 2,600, and adoption abroad is lower. Otherwise set `other_programme_share` to what the stated anchors give: best 0.05, 0.01–0.3, with the guidelines carrying the top end. | −12% at a best of 0.05 (0.004538 → 0.003993, scratch copy). The model has weight 0, so the charity's figure doesn't move. |
| 2 | low | presentation | summary | "the fifth of trainees who wouldn't take another provider's course" and "over 20 million people a year" are typed figures. | `npx tsx scripts/prose-numbers.ts` | Use the rows' placeholders. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| gwtg_patients (anchor) | https://www.heart.org/en/professional/quality-improvement/get-with-the-guidelines | verified (fetched 2026-11-28) | "upwards of 13 Million U.S. patient records"; "More than 2,600 U.S. hospitals". The best guess is a judgment, filed as one. |
| gwtg_mortality_rrr (anchor) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4975426/ table 4 | verified (round 1) | Sustained one-year HR 0.92 (0.88–0.97). |
| gwtg_mortality_rrr (anchor) | Verma et al. 2026, Circ Heart Fail (Europe PMC abstract) | verified (round 1) | One-year OR 0.97 (0.949–0.995). |

## Drivers
1. `$mobiliser_share` (shared slider).
2. `$missing_data_discount` (shared slider).
3. `gwtg_mortality_rrr` (judgment, 1–6%, now anchored without double selection).
4. `gwtg_evidence_adj` (judgment, 0.3–0.8).
5. `gwtg_attribution_share_shared` (judgment, 0.3–0.7).

`other_programme_share` is 9th (finding 1). A contemporary difference-in-differences for GWTG-Stroke would still improve the model most.
