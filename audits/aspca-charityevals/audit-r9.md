# Audit: aspca-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.02716 ced/$ = 1.607e-4 years of healthy life per $1,000 (range 4.552e-5 – 6.144e-4, 0% of draws at or below zero, as audit-model prints them); main was 0.05491 ced/$ = 1.457e-4 (+10%). Composition at the defaults: owners' life satisfaction (WELLBYs) 83% (was 92%), dogs 7%, cats 10%.
Verdict: pass
Model-sha: c844318337c2912ff5c14f4f4d468f49bac83f865b86834f99ab480bb490ad28
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and write-up is empty; the inventory's changed rows (`ced_from_wellby`, `ced_per_donor_dollar`) move only through `$chicken_vs_person` (0.0023237 -> 0.0051832). The model reads no `sad_factors` or `@aim_sads` fact: its animal days are its own judgments in days of disabling pain on Ambitious Impact's scale and Rethink's welfare ranges.
Preflight: two blocking lines, both pre-existing and on fields the rules did not touch (the same two round 8 listed and passed on): `shared-fact crl_suffering_share_avoided` (0.245 typed; `sad_factors.pain_weight_hurtful_2026` is unchanged by the rules) and the missing `gaps` list. No new blocking line. audit-model: no high; one medium, far-below the cause median (x0.081, newly flagged because the median of the ranked animal-welfare models rose with the rules; the model's own result rose 10%): reach, one dog or cat at a time, and the owners' gain is the result; the cause is the programme, not a row.

## Checks
- **The move is the rules' and goes the way they say.** The owners' WELLBYs are bridged by dividing by the slider and multiplying back, so in healthy years they do not move; the animals' days (dogs, cats, in chicken-equivalent pain days) rise x2.23 with the slider. Animals were 8.4% of the result before and 17% now: 0.916 + 0.084 x 2.23 = 1.103, the headline +10.3% as shown.
- **Text against numbers.** The summary and write-up say the owners' gain is "nearly all" of the result; it is now about five sixths (83%).
- **Judgments anchored on an old shared figure**: none; no row reads a restated fact.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | summary; writeups/aspca-charityevals.md line 19 | "nearly all of the result is the life satisfaction of owners" (83% now, 92% on main). | "most of the result (about five sixths) is the life satisfaction of owners ...". | Text only |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
missing_data_discount, `@companion_animals.owner_years_burdened`, daly_per_wellby, `@companion_animals.owner_burden_gap_sd`, own_share_eased, vet_counterfactual_adj: unchanged by the rules.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0001607 → 0.0001609 (+0.094%), 18 rows changed, against the tree before the rule.
