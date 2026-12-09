# Audit: compassion-in-world-farming-charityevals-other, round 7 (verification of rules coalition-credit and pledge-cost)

Result: 0.00009511 years of healthy life per $1,000 (0.016074 ced/$; check.ts prints 0.000095), headline 0.0001045 -> 0.00009511 (-9.0%), matching the inventory. Coalition-credit moved nothing here. Verdict: **fail** (2 high, 0 medium, 3 low).
Verdict: fail
Model-sha: 120b03172e2126f84a5d467cacb7a3a279aec6507da964723943fef70980cb74
Rules: 0.14.0
Scope: `git diff 9fde95c3..HEAD -- models/animal-welfare/compassion-in-world-farming-charityevals-other.json writeups/compassion-in-world-farming-charityevals-other.md` (write-up unchanged): bb_hen_compliance_uov, bb_broiler_compliance_uov and compliance_uov.
Previous round: round 6 passed (no open high or medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | credit | bb_hen_compliance_uov, bb_broiler_compliance_uov | Preflight (`credit`, new vs main): "a cost of a win branch that doesn't read the branch's used share (attribution_share)". The costs read bb_total_adj (so the credit is in them), but the lint derives the share row from the cost row's id prefix (`bb_hen_`, `bb_broiler_`), finds no `bb_hen_attribution_share`, and falls back to the model's global attribution_share. | `npx tsx scripts/preflight.ts compassion-in-world-farming-charityevals-other` | Merge into one row `bb_compliance_uov` (= the hens part + the broilers part; the prefix `bb_` finds bb_attribution_share), point compliance_uov at it, rerun preflight. Or add `bb_hen_attribution_share` and `bb_broiler_attribution_share` rows equal to bb_attribution_share with the class. | none (naming) |
| 2 | high | credit | same | Same lint line for the second row (counted as its own blocking line). Resolved by the same fix. | preflight | as 1 | none |
| 3 | low | text | write-up, summary | The summary says "each with a share of the credit and, for laws, their chance and cost", and the branch description of the finance benchmark does not mention its compliance cost (bb_compliance_uov -12 of compliance_uov, hens -4.4, broilers -3.3 uov; -0.0016 ced). "What drives the result": "carry about half" is now about 57% net (61% gross). | Rows. | Summary: "for laws and the finance branch's pledges, their cost"; finance bullet: add "and the cost of keeping the hens cage-free and the broilers at lower density"; "about half" -> "more than half". | none |
| 4 | low | text | bb_hen_compliance_uov explainer | Ends "Over the same side effects as the hens' gain" and describes LMIC payers, but this branch has no side effect rows and rich-country payers only. | Rows. | Replace with "The branch has no side effects of its own; the five companies' payers are valued at the UK stand-in." | none |
| 5 | low | text | write-up "What isn't modelled" | 'about 3% of the result' for the farmland is 2.5% now (ced_from_existence 0.000397 of 0.016074); carried from round 6 finding 1. | Rows. | 'about 2.5%'. | none |

## Checks
- **Pledge cost as the rule says.** Hens: battery hen-years = bb_raw_hens / battery SADs (= hens x share x years), enriched = bb_raw_hens_enr / enriched SADs; battery x ratio 1.4, EUR 7.96; over bb_total_adj / bb_evidence_adj (cost not carrying the evidence step; carries counterfactual 0.2, credit, missing data). Broilers: bb_chickens x years x total_adj / evidence x space-only share 0.4 x EUR 0.50. Payers at the UK stand-in (the five companies are rich-country companies). Values: hens -4.44, broilers -3.32 uov.
- **No leakage or substitution** added (the brief lists none for CIWF other): correct. The existing fish/octopus laws' costs are untouched.
- **No double counting** with fu_/fe_/oc_ compliance rows.
- **Headline** 0.00009511 = inventory.
- **Preflight.** Two blocking lines (finding 1), new vs main; low: distributions.json out of date.

## Sources checked
Not re-fetched (scoped).
