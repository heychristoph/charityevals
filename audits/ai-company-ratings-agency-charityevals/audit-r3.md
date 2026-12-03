# Audit: ai-company-ratings-agency-charityevals, round 3

Result: 1.245e-4 daly/$ = 0.124 years of healthy life per 1,000 dollars (range 0.000–1.56, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.385 (×0.09). Verdict: pass.
Model-sha: a15de295d523ecac9e097db5ff3aa8e59ea4b205eae96008f85e5ab519db17f2
Rules: 0.6.1
Scope: a scoped verification (round 3): round 2's one medium and the builder's changes for it (commit 0b9d2ecf: the `reviewers_spend_per_year` row and its source title, one write-up paragraph, the inventory row's round note, regenerated files), plus any new high or medium those changes brought in. The programme, budget and every other row are unchanged from round 2.
Preflight: pass (one low, as in rounds 1 and 2: generated/distributions.json out of date. The same low appears for frontier-lab-accountability-charityevals, whose model this commit did not touch, so it looks like a preflight-wide comparison issue rather than this model's.)
Previous round: 1 (medium, METR's eight-month spending taken as a year in `reviewers_spend_per_year`) resolved; 2 (low, basis of the other reviewers' figures) fixed; 3 (low, distributions out of date) still shown by preflight, see above.

**Round 2's medium, checked against the change.**
1. The `reviewers_spend_per_year` explainer now says METR's $6.9M of programme spending is "its first return, which covers eight months (May to December 2024), so about $10.4M a year" (6.92 × 12/8 = 10.39), with its public reviews a tenth, $1.0M. The source title adds "for May to December 2024 (eight months)". The row is $1.85M ($0.9M–$3.5M), as round 2 proposed. The parts now add up: 1.0 + 0.15 + 0.3 + 0.4 = 1.85. To get there the builder raised the institutes' part from $300,000 to $400,000, which round 2's fix did not ask for ("other three unchanged" gives 1.75). The change is small, inside the row's range, and stated with a basis ("a few staff on public write-ups"), so it is not a finding. `ai_attribution_share_shared` = 800 / 2,650 = 0.302 (0.47 at the low end of spending, 0.19 at the high end). The contradiction round 2 named is gone. `team_size_at_scale`'s "spent about $12M a year in its first year" matches METR's total of $8.23M over eight months annualised ($12.35M). The write-up's "about a fifth if both are founded" stays right: 800 / (800 + 1,850 + about 1,400) = 0.20. The write-up's round paragraph describes the change correctly ("lowers the credit share a little"; −13%). Resolved.

Round 2's low 2: each of the other three parts now states its basis (Epoch and others: a few reviews a year at a researcher-month or two each; Apollo and SecureBio: a staff-year or so of public write-ups; the institutes: a few staff on public write-ups). Fixed.

**Arithmetic of the change.** 0.1435 × (0.302 / 0.348) = 0.1245, which matches audit-model's 1.245e-4. The page range is 0.000–1.557, as the builder reports.

**Sanity check.** At 0.124 the result is ×0.09 of the cause median, just below the factor-of-ten band, and ×0.17 of frontier-lab-accountability. As round 2 said, the gap is explained row by row by the counterfactual (currency and user service only), the credit share by money against named reviewers, and the misuse share, each tied to a named comparison. So it is not a finding. The result sits between metr-charityevals (0.024) and the incident-response ideas (about 0.2).

No new high or medium was introduced by the change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | Preflight still reports the simulation out of date even though the commit regenerated the file, and it reports the same for frontier-lab-accountability-charityevals. This points to the preflight's comparison (scripts/preflight.ts line 186, `sameJson` of a fresh simulation against the stored one) rather than this model. | Preflight on both models. | Run `npx tsx scripts/summaries.ts --check` on main. If it passes while preflight still warns, fix the preflight comparison (e.g. the same rounding or seed as summaries.ts); otherwise regenerate. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `reviewers_spend_per_year` | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11C.zip | verified by agreement (not re-downloaded) | 6,924,735 for May–December 2024, as in round 2. The annualisation (×12/8 = $10.4M) is now in the explainer and the source title. |

## Drivers
1. `ai_catastrophe_chance` (shared slider; judgment): 0.0095–1.25.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared; estimate): 0.017–1.20.
3. `mobiliser_share` (shared setting): 0.021–0.42.
4. `win_years_counted` (shared): 0.027–0.38.
5. `rating_uptake_adj` (judgment; ESG and CSR rating studies, mixed, with the EU legal floor argued for the misuse part): 0.031–0.31.

The model's own drivers after these are `ai_cf_misuse` (0.052–0.25), `misuse_rating_share` (0.069–0.19) and `reviewers_spend_per_year` (0.19–0.077). As in rounds 1 and 2, what would most improve the model is evidence on whether frontier companies changed their misuse safeguards after FLI's or SaferAI's grades. That evidence would replace the ESG analogy for the part that carries almost all of the value.

Re-stamped (3 Dec 2026): Routes list added (impact-routes.md section 5) with matching gaps entries, and the routes table, chosen version and ceiling check opening the write-up's How the impact would happen; no value or formula changed (any rows counted as changed are the site-wide value-unit rows, value_per_death and kin, rescaled since the audited commit). Mechanical: headline unchanged, 5 rows changed, against 0b9d2ecf.
