# Audit: farmkind-charityevals, round 3 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 7.626e-5 uov/$ = 0.001494 years of healthy life per $1,000 (range 0.0003425 - 0.004917, 0% of draws at or below zero). Valued money moved to five recipients (Humane League and Good Food Institute at our models, three at ACE). Before sads-v2: 0.005727; sads-v2 alone 0.006202 (+8.3%); the owner's change of The Humane League's source brings it to 0.001490 and broiler-breeders to 0.001494 (+0.24%).
Verdict: fail
Model-sha: 2557dc1b3e190685b9884d73172adb4bfde4e713ae7bc73538537e4bbfd95de0
Rules: 0.11.1
Scope: what rules sads-v2 and broiler-breeders changed for this model (the shared SADs facts the recipients' models read) and the owner decision of 9 Dec 2026 that moved The Humane League's figure in `value_destinations` from `#ace:the-humane-league` to `#charityevals:the-humane-league` (git diff 6ca6ece6..HEAD: that formula and explainer, nothing else).
Preflight: passes (one low, simulation out of date).

Checks:
- The model has no animal row of its own; its result is the recipients' live figures. The Humane League at `#charityevals:the-humane-league` (the charity's three charityevals models, including the-humane-league-charityevals-other-programmes 0.003942 and the corporate-campaigns and owa-grants models) replaces ACE's import: `value_destinations` 0.0002672. That is a change of source (-76%: 0.006202 -> 0.001490): the owner decision's, applied as written in the formula and the explainer. The Good Food Institute was already ours. Weights `farmkind_moved_2025_*` unchanged.
- Broiler-breeders: +0.24%, in the table (0.00149 -> 0.001494): the move comes through the recipients' broiler rows.
- The headline's own range now 0.0003425 - 0.004917; the mechanical audit has no high finding and all invariants hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up "Each dollar moved is valued at the recipients' figures on this site" paragraph (writeups/farmkind-charityevals.md line 32) | Types the old composition: "Four of the figures are Animal Charity Evaluators' evaluations, and The Good Food Institute's is our own." Now two are ours (The Humane League's, The Good Food Institute's) and three are ACE's (Sinergia Animal, Dansk Vegetarisk Forening, Shrimp Welfare Project), as the row's explainer says. | "Two of the figures are our own models (The Humane League's and The Good Food Institute's) and three are Animal Charity Evaluators' evaluations (Sinergia Animal, Dansk Vegetarisk Forening and Shrimp Welfare Project)." | Text only |
| 2 | low | presentation | `value_destinations` explainer | Says THL's "85-89% of every pledge" credit is why ACE's import is not read; the sentence is the owner's and fine, but it should also say what the new figure is (the charity's three models, 0.0039 + the others). | Optional: add "(its three models: corporate campaigns, the Open Wing Alliance grants, other programmes)". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |
| value_destinations formula | #charityevals:the-humane-league resolves to charities/the-humane-league.json (three charityevals models) | checked | the formula evaluates, 0.0002672 per dollar |

## Drivers
Top drivers: `mobiliser_share`, `@next_dollar.farmkind`, `missing_data_discount`, `daly_per_sad`, `win_years_counted`, `chicken_vs_person`. The result now moves with the weight of The Humane League's three models, which are themselves on the 2026 basis.
