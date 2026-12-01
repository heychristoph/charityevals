# Audit: american-heart-association-charityevals-professional, round 3 (scoped verification)
Result: 9.185e-6 uov/$ = 0.003993 years of healthy life per 1,000 dollars (range 0.001241–0.01387, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.0044). Verdict: pass.
Model-sha: f0edfefee11d2106db5bf8249c769783084f51831a8eb7530e6227b5d634a842
Rules: 0.5.1
Scope: round 2's medium and the changes made for it (`git diff 7913d1eb 1eb0f4ce`), plus any new high or medium those changes brought. No full re-audit. Programme, year and weight 0 unchanged (professional education and training, year to June 30, 2026).
Preflight: pass (two lows: generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`). Re-run on 1eb0f4ce with the same output.
Previous round: medium 1 (`other_programme_share` 20% not supported by its anchors): resolved. Low 2 (typed figures in the summary): fixed (`{{row:trained_world}}`, `{{row:cpr_counterfactual_adj}}`).

Result before 0.004538, after 0.003993 (−12%), as round 2 predicted for a best of 0.05 (0.003993).

## Checked
- **Medium 1.** `other_programme_share` is now 5% (1%–20%), a judgment, untagged, still entering `outcome_total` as `uov_other_programme` outside the side-effect factor. The value follows round 2's second fix. Its parts were re-derived on a scratch copy with `gwtg_patients` = 1: the lay CPR branch is 3.546e-5 / 0.003993 = 0.89% of the modelled value. Providers at 1.5× the lay trainees and 0.1–0.3 of a lay trainee's value give 0.13–0.40%. Trainees abroad at 0.35/0.65 = 0.54× the US trainees and about half their value give 0.24–0.48%. Together 0.4–0.9%, so the explainer's "about 1%" and its low of 1% ("the named anchors alone") hold. The guidelines now count only the routes outside the GWTG hospitals' inpatient care (outpatient prescribing, hospitals abroad), with credit shared with the trials and the co-authoring college: "a few percent", with 20% as the top. The range is now anchored at both ends. `domain` moved from `share` to `positive`, which fits a ratio to the modelled value. Tornado: 0.01–0.2 → 0.003848–0.004538, 12th.
- **Summary and story.** The summary's figures are placeholders, and the only typed figure left is "weight 0" (a false positive of prose-numbers). `npx tsx scripts/story.ts american-heart-association-charityevals-professional --check`: story holds.
- **Sister receipts.** `npx tsx scripts/audit-receipt.ts` matches each stamped receipt: american-heart-association-charityevals audit-r2 `57688d95…446e` (the model file is unchanged in this diff; only the write-up changed, with its share now rendered as `{{row:edu_attribution_share_shared}}`); american-heart-association-charityevals-community audit-r2 `c9f1fa37…e192` (the summary now uses `{{row:bp_risk_cut_per_mmhg}}` = 2% and `{{row:bp_death_cut_per_mmhg}}` = 1%, the figures it typed before); british-heart-foundation-charityevals audit-r4 `6b4affd4…9391` (the summary's "about 0.5%" is now `{{row:research_attribution_share_shared}}`). Headlines re-run: 0.002309, 0.0009966 and 0.002924, as each receipt states.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `other_programme_share` (explainer) | It says the hospital branch "already counts their main US route (inpatient care)". But `gwtg_mortality_rrr` is GWTG hospitals measured against hospitals that had the same guidelines, so it counts the quality programme, not the guidelines. What keeps the guidelines' inpatient route small is the counterfactual: without AHA/ACC, other bodies would write similar guidelines, and the trials take most of the credit. That reasoning isn't in the explainer. | Song et al. (round 1) compare GWTG-Stroke hospitals with non-participants under the same guidelines. | Reword: "The hospital branch counts the quality programme against hospitals with the same guidelines, so the guidelines' own effect is counted here, on all routes (inpatient, outpatient, abroad). It is small per writer: without them, other bodies would write similar guidelines, and the trials and the co-authoring college share the credit." Keep 5% (1–20%). | none at the current values; under +5% if the guidelines' part were doubled |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| other_programme_share | none (judgment) | — | Its anchors are the model's own rows (`lay_share_trained`, `us_share_trained`, the lay branch's value), re-derived above. |
| trained_world | (round 1) | verified (round 1) | Unchanged; now rendered in the summary. |

## Drivers
1. `$mobiliser_share` (shared slider).
2. `$missing_data_discount` (shared slider).
3. `gwtg_mortality_rrr` (judgment, 1–6%, anchored on the GWTG-Stroke HR 0.92 and the heart-failure OR 0.97).
4. `gwtg_evidence_adj` (judgment, 0.3–0.8).
5. `gwtg_attribution_share_shared` (judgment, 0.3–0.7).

`other_programme_share` is now 12th. A contemporary difference-in-differences for GWTG-Stroke would still improve the model most.
