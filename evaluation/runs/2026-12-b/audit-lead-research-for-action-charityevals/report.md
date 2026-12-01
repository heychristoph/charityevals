# Backtest report: audit-lead-research-for-action-charityevals (batch 2026-12-b)

Task: audit-cea round 1 of `lead-research-for-action-charityevals` in the blind sandbox. Findings:
`sandbox/audits/lead-research-for-action-charityevals/audit-r1.md`. The model was not edited.

## Verdict

**Fix needed.** 3 high, 2 medium, 5 low.

- Result as audited: 0.3519 years of healthy life per $1,000 (page range 0.000–8.165; 77% of draws at or below zero); cause median 0.5695 (×0.62).
- With the high and medium fixes (scratch runs): about 0.106 (range 0–2.31, 74% at zero).

Highs:
1. `gps_use_share` is 1.5 (150%), ten times its explainer's own 15% and its source (26% × 50% ≈ 13%, report p. 30); preflight INV-27 blocking. −35%.
2. `total_adj` drops the template's `missing_data_adj`: both thin branches sit at 1 although the summary, row explainer and write-up say the discount applies. −50% at the default slider.
3. No `gaps` list (preflight blocking, Convention 14).

Mediums:
4. `spend_after_seed` calls the seed grant "the one published money figure"; Coefficient Giving's Lead Exposure Action Fund gave $325,000 in March 2026 (verified in a grant tracker), so the cost has a published anchor the model misses. −8% with a $650,000 best guess.
5. The write-up and summary no longer match the model (missing-data discount, the soils share shown as 150%, drivers list).

Lows: the next-dollar fact's note misses the same grant; the story's children count adds the two branches; the products branch uses canonical ids as branch rows (Convention 4); the lint's missing_data_adj diagnostic; the simulation is stale.

## Sources I could not access

- Ambitious Impact track record (web.archive.org snapshot): the connection was reset twice through the proxy. The seed grant ($264,000) is also given by search results for the incubator's launch posts. I did not fetch those.
- LEEP's "2025 in review" (leadelimination.org/2025-in-review/) redirected to the 2024 review, so I could not verify search snippets saying LEEP lists plastic foodware as a 2026 priority. No finding rests on it.
- Shared facts were not re-fetched, because the skill says reading them is never a finding.

## Skill: unclear, missing or wrong

- `scripts/fetch.sh` saves by default under `$TMPDIR/charityevals-fetch/`, which is outside the sandbox and scratch directory that the blind rules allow. The skill should say to pass the `out` argument (a path in scratch). I passed it.
- "Rules: <first version in audits/versions.json>": the file keys versions under `releases`, newest first. "First" is ambiguous; it should say "the newest (first) entry of `releases`".
- The lint reads a dropped `missing_data_adj` as a low "summary" diagnostic (because `careers_missing_data_adj` exists). It is a canonical factor removed from `total_adj`, which is a 2× error. Preflight should flag a template `total_adj` factor that no branch applies as high. INV-21 ("an own build's headline equals its headline with every marker at 1") did not catch it either.
- The tornado does not show `gps_use_share` although it was 10× off. Only preflight's domain check caught it. A check that a `kind: estimate` value is consistent with the number in its explainer is beyond the tools, so the audit's explainer-versus-value reading is the only safeguard. The skill could say so explicitly.
- Section 3 says to fetch the source of "every input that sets cost". When the cost input is a judgment whose source has no amount, the skill could tell auditors to search funders' grant databases (it was the step that found the missing grant).

## Not modelled or improvised

Approximate shares, with the high and medium fixes applied unless stated.

- **Studies whose findings come later** (Kenya sampling 2025; the LEEP Opportunity Fund study in another country): left out of both cost and value via `lag_share`, about 35% of spending (20–55%).
- **Use of the findings beyond Malawi** (hair dye made in Zimbabwe and sold in Kenya and online; methods; other organisations' work): a catch-all `unmodelled_benefits_adj` of 15%, about 13% of the result.
- **Adults' heart-disease deaths**: modelled as a side effect with a stand-in. Lead deaths per birth worldwide are scaled by Malawi's over-65s per birth, and the world's cardiovascular age split values each death. That is about 13% of the result.
- **Exposure itself**: every product's blood lead (cookware 0.4, plastics 0.1, hair dye 0.02 µg/dL) is a judgment, because no leaching or blood data exist. Together these set the products branch's earnings value, about 70% of the result.
- **Chance of action**: the shared US lobbying base rate (Baumgartner et al.) × a judged Malawi factor (0.4 products, 0.3 soils) stands in for any Malawi-specific record. It multiplies the whole result.
- **Soils eaten in pregnancy**: a separate branch built on the report's biokinetic model, with no blood tested. About 6% of the result after fix 1 (39% as audited).
- **Illness short of death, kidney disease, mothers' own blood pressure from the soils**: left out. These would raise the result a little.
- **Makers' switching costs, the Bureau of Standards' enforcement costs, a soils programme's delivery cost**: left out. The model gives a reason for the makers' costs, and the adopters' costs are deferred under normalization.md 2.24. These would lower the result.
- **Cost**: a judgment around the seed grant, with no accounts. The whole denominator is improvised, and fix 4 anchors it on income received.
- **Breastfeeding and the postnatal exposure from the mother's raised blood lead after soils**: left out, negligible.
- **Prices**: spending from 2024 to 2026 is taken as about 2025 prices with no CPI step, which has under 5% effect.
