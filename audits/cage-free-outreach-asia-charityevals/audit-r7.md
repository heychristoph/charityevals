# Audit: cage-free-outreach-asia-charityevals, round 7 (re-verification of rules coalition-credit and pledge-cost)

Result: 0.004258 years of healthy life per $1,000 (0.7196 ced/$; hens 0.676 + 0.183, emissions -0.0479, shoppers' cost -0.0919), unchanged by the fix (text, a routes list and a dropped source block). 19% of draws at or below zero (the charity closes). Verdict: **pass** (0 high, 0 medium, 1 low).
Verdict: pass
Model-sha: 4e03110ea2ea66373541f9f5ffdef82134be1f0b753062de3faa14ddbe32e07e
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/cage-free-outreach-asia-charityevals.json writeups/cage-free-outreach-asia-charityevals.md`: summary, story question, new routes list, counterfactual_adj source block, payer_consumption_hic explainer, write-up.
Previous round: round 6 (fail: 2 medium, 3 low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text | summary and write-up ("The sign") | "It falls below zero with hens weighed less (or more harm counted per tonne)": with any one shared value at the end of its range the result stays positive (tornado: chicken_vs_person low 0.002348); it is negative only at the joint low end (-3.7e-7). The share of draws at or below zero (19%) is the charity closing. | audit-model tornado and range. | Say "it falls below zero only with several shared values (hens' weight, the climate figures, the cost of a cage-free hen-year) at their unfavourable ends at once". | none |

## Previous round
- Finding 1 (medium, peer mention): RESOLVED (explainer now cites docs/normalization.md 2.21).
- Finding 2 (medium, stale text): RESOLVED in substance. (a) The counterfactual question is dropped from the story; the write-up's adjustments bullet reads "the counterfactual (1: no cage-free sales law in South Korea, so none cut; that other groups press the same companies is the credit's question)", and the "would win anyway" clauses are gone from the AIM comparison, drivers and uncertainties (grep: no "anyway" left). (b) "The price of eggs ... not counted" is deleted; side effects list the substitution; a compliance-cost bullet is added. (c) The net-harm sentences are replaced: positive but small (hens 0.859 against emissions 0.048 and shoppers' cost 0.092), "about one draw in five is zero" is right (19%), "most of the others are negative" replaced; only the sign-flip wording is still too strong (finding 1).
- Finding 3 (low, source block on counterfactual_adj): RESOLVED (dropped).
- Finding 5 (low, routes list): RESOLVED. The new routes list's shares (0.72 hens, 0.04 emissions, 0.07 shoppers' cost, 0.17 leakage/substitution/spillover, 0.02 law) match the rows' magnitudes (gain 0.859; gross side effects 0.206; of an absolute total of about 1.2); preflight now passes with no blocking line.

## Checks
- Preflight: passes; low: distributions.json out of date. No new high or medium introduced.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
