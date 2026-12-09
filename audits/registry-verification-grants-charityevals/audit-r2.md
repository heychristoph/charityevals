# Audit: registry-verification-grants-charityevals, round 2 (scoped verification)
Result: 5.674e-6 daly/$ = 0.005674 years of healthy life per 1,000 dollars (range 0.000–0.07041, 22% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read this round. Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: ce01e891c2ff5479439a221eff3a8da17b4c6db2e84817aca1d0b0391dc54cea
Rules: 0.10.1
Scope: unchanged (grant-funded verification layer on an existing registry; `cost_total` now about $3.35M including the host's in-kind work).
Preflight: pass (low: stale generated/distributions.json).
Previous round: high 1 (in-kind and leverage): resolved. `record_leverage` and `new_org_cost_for_same_record` are deleted; `ai_work_dollars` = cost_total x ai_cost_share x scale_share_if_running x host_agrees, so the model is valued at its own spend like its sibling (one consistent way); `host_inkind_per_year` $380,000 (100k-450k) = 0.75 x $161k + 0.75 x $127k + $170k = $386k, stated with tokens and entered in both budget rows. Medium 2 (host_agrees): resolved (0.4, 0.15-0.7, reference class named). Medium 3 (competitors): resolved (named in both counterfactual explainers; 0.15 and 0.25; additions narrowed to verification and operator linkage). Medium 4 (auto_share): resolved (0.6, 0.3-0.85). Medium 5 (stale gap and route): resolved (gap list and routes no longer disclaim the model's own idea; new-organisation alternative kept as ruled out and points to the sibling). Low 6: resolved (tokens, waiver removed).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up last paragraph ("How this was built") | Still says the model "types its own cost, host and leverage rows"; leverage no longer exists. | write-up line 91 | Delete "and leverage". | none |
| 2 | low | normalization | fb_staff_people | `program_expenses` includes the host's in-kind staff work, so the people count (2.46) includes host staff who are not hired by the project. The alumni cap binds (alumni 4.39 = 0.3 x 14.62), so the result does not move. | row values | Count only the grant-paid payroll in `fb_staff_people` if the cap is ever lifted. | none while the cap binds |

## Checks of the fixes
- MECE with the sibling: alternatives, not additive; both value at own spend with the same shared judgments; the gap (0.0057 against 0.0143) comes from host_agrees 0.4 and the in-kind cost, no longer from a leverage row.
- Staff-alumni rule intact (alumni_adj with mobiliser_share, cap 30%, route 23%).
- Sanity: a cheaper-to-run grant no longer ranks above its sibling for a typed copy of the sibling's budget.

## Drivers
`ai_catastrophe_chance`, the shared misuse cut, `mobiliser_share`, `win_years_counted`, `catastrophe_relevant_share`, `host_agrees` and `host_inkind_per_year` (judgments; a host letter and the host's accounts would improve them).
