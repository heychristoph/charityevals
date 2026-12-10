# Audit: clean-air-task-force-charityevals, round 15 (re-verification of rule reform-speedup)
Result: 0.003210 years of healthy life per $1,000 (unchanged). Verdict: pass.
Model-sha: b4d9ff455c050a4536be60a41942245ffea5382559cab8a76cecb20edfb88435
Rules: 0.15.1
Scope: re-verification of the reform-speedup fixes (`git diff 8014f440..HEAD` on the model, write-up and scripts/beneficiary-countries.ts). Not an import. Write-up fixed as for Carbon180 (token row exists, climate_policy 4); summary uses {{row:tco2e_per_dollar}}. Preflight: only `gaps`, also on main.
Previous round: r14 (fail): its medium and low are resolved.

| Severity | Finding | Fix |
|---|---|---|
| low | An explainer (model JSON line 1362) still says 'the shared years counted'. | Write 'the years counted (@reform_speedup.climate_policy)'. |

Re-stamped (10 Dec 2026): US advanced-nuclear inputs (DOE pathway, capacity factor, grid intensity, generation, built share, grid counterfactual, nuclear risk) now read the shared facts in facts/climate.json with the same values, so the Good Energy Collective model reads the same figures; no value moved. Mechanical: headline unchanged, against f96fd279.

Re-stamped (10 Dec 2026): Good Energy Collective round 1 (shared US advanced-nuclear figures): the pathway is read straight between 2030, DOE's 2040 point (new fact climate.us_advanced_nuclear_pathway_gw_2040, 65 GW) and 2050, for the nuclear and fusion branches (−0.5%); nuc_policy_share, nuc_implementation_adj and nuc_attribution_share_shared now read climate.us_advanced_nuclear_policy_share_2022_2025, climate.us_advanced_nuclear_wins_standing and coalition_credit.us_advanced_nuclear_changes_clean_air_task_force at their old values; explainers of the shared rows print them; built-share reference class sourced (EIA 1983). Mechanical: headline 0.004751 → 0.004727 (−0.52%), 17 rows changed, against 3a6ae1c6.
