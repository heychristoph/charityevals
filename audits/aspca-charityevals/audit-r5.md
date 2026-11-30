# Audit round 5 (scoped verification): aspca-charityevals

Scope: credit rule 2.24, step 5. Only `pol_attribution_share_shared` changed: 0.25 (0.10-0.50) to 0.30 (0.12-0.55), relabelled "share among the groups that campaigned for the laws", with a new explainer. The other branches are class delivery and unchanged.

Checked:
- Denominator: the legislators' staff are out; the named co-advocates stay (Humane World for Animals, Bark, local shelters). No adopter or carrier-out is left in. `pol_counterfactual_adj` is 1 (the years counted carry "would have happened anyway", `$win_years_counted`), so the legislature is cut once, in `mobiliser_share`, not twice.
- Anchor: "one lead of about four groups in New York, one of several co-sponsors in California". Public record for S1130/A4283 lists ASPCA, HSUS (now Humane World), NY State Animal Protection Federation, Voters for Animal Rights, CAPS, ALDF and the NYC Bar's animal law committee as supporters, so six or more groups; the California sponsors are not named in the model. 30% as a lead of four to six is consistent; the range 12-55% covers one of eight to a lead of two.
- Class: `pol_attribution_share` is `"credit": "win"`, formula `pol_attribution_share_shared * mobiliser_share` (laws others enforce). Right. Compliance-cost row already reads the used share.
- Text: no peer comparison, no "effective altruism", short and plain.
- check.ts: all models valid. Headline 1.368e-4 years of healthy life per $1,000 (unchanged to the digits shown; the policy branch is small).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | pol_attribution_share_shared | "About four groups in New York" understates the public sponsor list (six or more); the California sponsors are not named. | Governor's/ALDF/CAPS pages for S1130/A4283. | Say "one lead of six or more groups in New York" or name them in a `source`; the value stands. | none |

Verdict: pass (0 high, 0 medium, 1 low)
Model-sha: 490d762cf8cee781180a3e7c8e2e78526a6d3ac06f0e0be3bc7581b8a8d25c0c
Rules: 0.3.13

Re-stamped (17 Nov 2026): the round's low findings fixed in wording (and, for the rainforest model, rows no longer read removed and the branch weights kept free of the mobiliser's share); no value changed at a 100% mobiliser share.

Re-stamped (23 Nov 2026), rule input-domains: Every input states its kind of number (domain); the simulation draws each by its kind, so no draw is a number it can't be (normalization 2.18, INV-27). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (25 Nov 2026): the plain-words story (docs/story.md) added; no value changed.

Re-stamped 27 Nov 2026: source link points to the model's page (the old /<model-id> address was a 404); values unchanged.

Re-stamped (28 Nov 2026): Three of its judgments (unowned adult's pain days, owners' wellbeing gap and years burdened) moved unchanged into facts/companion_animals.json, shared with the Humane World for Animals model. Mechanical: headline unchanged, against 1be90087.
Re-stamped (28 Nov 2026): Three neutering judgments (females' share, litters a year, an unowned adult's pain days) moved unchanged into facts/companion_animals.json, shared with PETA's companion-animal model. Mechanical: headline unchanged, against 1be90087.
Re-stamped (29 Nov 2026): Identical judgments moved unchanged into shared facts (facts/companion_animals.json: neutering biology, owners' wellbeing gap and duration, placement and treatment pain days; facts/diet_effects.json: meat per meal, health per kg, dairy emissions, methane and air-pollution weights), read by charityevals' PETA models too. Not exact for one row: food assistance (food_suffering_per_pet_day) now reads the shared placement figure, whose range is 0.003-0.03 (was 0.002-0.04); its best value and the page's range are unchanged (2.359e-5 - 6.041e-4). Mechanical: headline unchanged, against deb0ca65.
