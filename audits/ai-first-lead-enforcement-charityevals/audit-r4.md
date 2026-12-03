# Audit: ai-first-lead-enforcement-charityevals, round 4
Result: 0.01346 uov/$ = 0.2635 years of healthy life per 1,000 dollars (range 0.000–2.026, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3340 (×0.79). Verdict: pass.
Model-sha: 7cd39cd7a6e44d47c2320f1813aa84b564f264cc8910171ee0dc45be9ffcb9cd
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first version of the Coefficient Giving incubation RFP line on rapidly raising regulators' capacity to enforce lead limits already on the books (India, Bangladesh, Pakistan, Nigeria named), filled in as support for India's state pollution control boards enforcing the 90 ppm lead paint rule. The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha 9b2be4ae…, kept in /home/user/wt-pr76): one new row, `ue_other_states` (+22%, other states' boards or the national board taking up the tools), added to `unmodelled_benefits_adj` (which gained an explainer); a `routes` list (9); gaps and write-up updated. Every other row is as round 3 passed it.
Preflight: pass (no blocking line). Output:
```
# ai-first-lead-enforcement-charityevals
low generated generated/distributions.json: ai-first-lead-enforcement-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 (rule income-wellbeing-anchor) passed with no high or medium; rounds 1-2 resolved theirs. Result moves 0.2182 → 0.2635 (+21%): `unmodelled_benefits_adj` goes from +0.06 to +0.28 (1.28 / 1.06 = 1.21).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | gaps ("Other states' boards …") | The gap's `share` 0.2 "of result" overstates: +22% on a total of 1.28 is 17% of the result (the route's share of all routes' sizes is 0.143). At 0.2 it reads as the fifth at which a catch-all must become a branch, which it isn't at the best guess. | 0.22 / (1 + 0.08 + 0.22 − 0.02) = 0.172. | Set the gap's `share` to 0.17. Keep the note's "a branch if an anchor for the chance of spread is found"; at the high end (+45%, 30% of the result) it would need one. | none |
| 2 | low | missing-route | `routes` | My list has one route the model's lacks: the open register, sampling plans and case-file templates reused by LEEP or others in Bangladesh, Pakistan and Nigeria (the RFP's other named countries), a precedent abroad rather than another Indian state. Small within five years (LEEP already runs its own programmes there), a few percent. | Route list below. | Add it as `left-out` ("Tools reused abroad by groups already working there"), about +3%, with a gaps entry. | none |
| 3 | low | presentation | `ue_other_states` | No `source` on a row whose explainer cites Punjab's July 2026 consent condition, the one fact behind "boards do move". | Row has `kind: judgment`, no source. | Add the source for Punjab's order (the board's notification or the press report the write-up uses). | none |
| 4 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ue_other_states` | none given | judgment, no anchor (said so) | Arithmetic checked: 0.78 × 0.07 × 0.30 × 0.75 = 0.01229 against 0.22 × 0.50 × 0.50 = 0.055: +22.3%. The 30% removed (below the partner states' 50%, with no field support) and 75% not brought by LEEP read the model's own figures consistently. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. |

## Routes
My list, made from the RFP line and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Partner states' boards enforce the 90 ppm paint rule; small makers switch | the whole modelled value | branch | modelled |
| Other states' boards or the CPCB take up the tools | 78% of births × a small chance of spread × a weaker removal: ~+20% | catch-all +22% | catch-all (share stated loosely, #1) |
| Boards reuse the tools on other lead rules (battery recycling, smelters) | +8% | catch-all | catch-all |
| Version: spices and food (FSSAI limits, turmeric) | 0.5-3× per dollar, no India source apportionment; Pure Earth and LEEP already there | ruled out | ruled out; reason holds (lower counterfactual share, no anchor), and the write-up says it is the owner's choice |
| Version: Bangladesh, Pakistan, Nigeria | LEEP and ESDO already there | ruled out | ruled out; reason holds |
| Tools reused abroad by groups already working there | a few % | not listed | missing (#2, low) |
| Paint workers' exposure, behaviour, kidney disease | +5% | left out | left-out |
| Harm: leakage from other states and enamels | −15% inside `implementation_adj` | modelled | modelled |
| Harm: makers' switching costs, closures, buyers' prices | −2% | modelled | modelled |
| Harm: inspectors' rent-seeking | −2% | left out | left-out |
| Lead paint already on walls | not changed by the rule | left out | correctly neither credited nor a cost |

Counted once: the copiers' births are outside the partner states, and a state is either a source of leakage (inside `implementation_adj`) or a copier, never both, as the overlap notes say; the copiers' removal is net of what LEEP would bring (75%). Ceiling: partner states remove about 5.5% of India's new lead paint exposure in expectation and other states about another 1.6% (0.78 × 0.07 × 0.30), stated in the write-up.

No steelman inflation: no existing parameter moved; the new share rests on a chance of spread (7%) set well below the partner states' 50% and a removal (30%) below theirs. Harms got the same search: the new route's harm side (leakage from non-copiers) is kept in the existing leakage row, and rent-seeking is listed.

Write-up and summary against the model: the routes table's shares match `routes`; `{{row:ue_other_states}}` is live; the summary doesn't need the new route. No comparison with other charities.

Peers: ×0.79 of the cause median.

## Drivers
1. `mobiliser_share` (shared slider).
2. `win_years_counted` (shared slider).
3. `@lead.paint_share_of_child_bll_lmic` (shared fact, judgment).
4. `missing_data_discount` (shared slider).
5. `side_effect_weight` (shared slider; the adults' heart-disease deaths and the catch-alls are side effects).
Of the model's own rows, `partner_population_share` (0.084–0.54) leads. An Indian source-apportionment study of children's blood lead would most improve both this model and the choice between paint and spices.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
