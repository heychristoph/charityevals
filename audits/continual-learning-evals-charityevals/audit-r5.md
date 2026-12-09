# Audit: continual-learning-evals-charityevals, round 5
Result: 2.949e-5 daly/$ = 0.02949 years of healthy life per 1,000 dollars (range 0.000–0.3291, 20% of draws at or below zero, as audit-model prints them). Verdict: fix needed.
Verdict: fix needed
Model-sha: 9ae1d2b182127f7509759b33a9012fc45e0f761d06ab6d346097f4865741e344
Rules: 0.10.1
Scope: scoped verification of the change made only to keep eval_uptake_adj 0.6 (0.15–2.5) and ai_misuse_counterfactual_adj 0.2 (0.1–0.4) in step with safeguard-drift-monitor-charityevals; scope unchanged.
Preflight: pass (no blocking line); lows: stale generated/distributions.json, prose-typed fb_staff_years_per_person.
Previous round: r4 passed with no open high or medium. The change is correct in kind: both values equal the sibling's (0.6 and 0.2, same ranges), the explainers carry the same evidence (Anvil, embedded-evaluator letter, AISI report, flagged secondary), the counterfactual explainer states the sibling takes the same 20%, and the result fell 0.0534 to 0.02949 (-45%), as the sibling's did. The "about 7 times" ratio holds (0.2091 / 0.02949 = 7.1). Staff-alumni rule intact (cap binds, 23%).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | staff-alumni route note | Typed result now stale: "the route adds about 30% to the result: 0.0411 to 0.0534 years of healthy life per $1,000" (model line 329); the result is 0.02949 (0.0227 without alumni). | model JSON | Delete the two figures ("the route adds about 30% to the result, the alumni 23% of it") or give 0.0227 to 0.0295. | none on the result |
| 2 | low | presentation | misuse-route note and share | The route says the misuse part is "about five sixths of the modelled value" with share 0.26; at 0.2 and 0.6 the misuse part dominates the result and the quick-estimate shares were not re-derived. | routes | Re-derive the shares of the company and misuse routes from the current rows. | none |
| 3 | low | source | eval_uptake_adj | Unfinished drafting text and no AISI URL (r4 low 2, still open). | explainer | As r4. | none |

## Sources checked
Anvil post fetched in r1 of the sibling (12 Nov 2026); secondary reports labelled as such. Nothing new.

## Drivers
ai_catastrophe_chance, the shared misuse cut, mobiliser_share, win_years_counted, then eval_uptake_adj and the counterfactual (judgments, now in step with the sibling).
