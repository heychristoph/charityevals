# Audit: breeding-for-welfare-charityevals, round 8
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Result: 5.332 ced/$ = 0.01414 years of healthy life per 1,000 dollars (range 0.000–0.3954, 90% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001187 (×11.91). Verdict: fix needed.
Model-sha: 9fedf80b78fbb59d3ebf253a90739a6a9f4ccdc5d4b2ef3bdca4a61c6fe594fc
Rules: 0.9.1
Scope: round 6, a scoped verification of round 5's findings and the changes made for them (a `routes` list of 9, a `gaps` list of 4, the `share_not_yet_compliant` explainer, the trace of finding 5 in the write-up). The programme and every value, range and formula are as in round 5 (the result is unchanged, 0.01414).
Preflight: pass (no blocking line); lows: generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`) and the prose hit on implementation_adj (a history sentence, a false positive, as in round 5).
Previous round: finding 1 (no `gaps`): resolved. Finding 2 (no `routes`): resolved, see below. Finding 3 (explainer's 30%): resolved (now "{{row:implementation_adj}}", 0.6 to 1.2 billion, 2% to 5%). Finding 5 (x11.9 median): trace correct, but the way it is written up is a new high (finding 6).

Checked, no finding:
- Routes: my own list from the source and the lenses (the breeder's own mainstream lines; parent-flock hunger; slower growth and more birds; the rival breeder, national breeders and regulators following; precedent in other species; costs to the breeder and producers; funders' alternatives; the BCC/ECC version; aggression-selection versions) is all in the nine routes. The two catch-alls (4% and 5%) sit in signed side-effect rows that exist in the formula; the main route (85%) is modelled; the two left-outs have `gaps` entries; each ruled-out one has a reason that holds (mobiliser_share covers the breeder's costs; funder counterfactuals are never subtracted; the pledge route is the campaign models' own). No route of a fifth or more is left out or in a catch-all.
- Trace of finding 5: commit c8d240bc (3 Dec 2026) moved the shared chicken_vs_person default from 1/10,000 to about 1/430 (x23.2 on every chicken model, rules 0.8.0). 23.2 / about 8 for the median gives about 2.9; times 0.667 (the fulfilment rule, 0.9.1) gives about 1.9; 6.0 × 1.9 is about 11.5, against the 11.9 read. The trace holds. The model's own chicken_vs_person row reads the shared default.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 6 | high | presentation | write-up, "How this model was checked" (line 50) | The write-up compares the result with the median of other models: "found the result at about 12 times the median of the animal welfare models, against 6 at the third round" and "the median of all the animal welfare models ... by about 8". Site text never compares with other charities, a median or peers. Introduced by the change for finding 5. | writeups/breeding-for-welfare-charityevals.md line 50 | Cut both median comparisons and the "12 times / 6" figures. Say only: "A later round (a change of the shared broiler fulfilment rate) found the result had risen with the model unchanged: the shared weight of a chicken's suffering against a person's moved from 1/10,000 to about 1/430 in December 2026, which multiplies every chicken model's years of healthy life by about 23, and the model's own chicken pain days a dollar fell by a third with the lower fulfilment rate." The median trace stays in this audit. | none |
| 7 | low | presentation | write-up, "How the impact would happen" | impact-routes.md section 5: the section opens with the table of routes (route, decision, rough share, why), then the chosen version, then the ceiling check. It has the prose only, no table, no ceiling check. | lines 13-15 | Add the table from `routes` and one ceiling sentence (a vanishing share of the world's broilers a year, no comparison with other organisations). | none |
| 8 | low | structure | `routes` shares | The shares sum to 1.09 (0.85+0.04+0.05+0.10+0.05), not 1 as step 2 defines them. | model routes | Rescale to sum to 1 (e.g. 0.78, 0.04, 0.05, 0.09, 0.04) and the same in `gaps`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| none | | | No number, source or value changed since round 5; the changes are lists and text. |

## Drivers
Unchanged from round 5: `mobiliser_share`, `win_years_counted`, `sads_per_broiler_welfare_selection_per_generation`, `daly_per_sad`, `missing_data_discount` (all judgments). To pass: fix finding 6 (a text edit, no model change); findings 7 and 8 and the summaries run are the builder's.
