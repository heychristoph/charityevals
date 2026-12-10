# Audit: footpad-burn-turkeys-charityevals, round 10 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 1.003 ced/$ = 0.005934 years of healthy life per 1,000 dollars (range 0.000 to 0.1639, 78% of draws at or below zero, as audit-model prints them; round 9: 0.002699, after sads-v2 0.006131); cause median 0.001494 (x3.97). Composition: turkeys' footpad gain 109% of the result (footpad 91%, drier-litter catch-all 18%), broilers' slowed pledges -9%.
Verdict: pass
Model-sha: a41d7808100b503d6c4b2bc887615fb876f2691487a8b7f91b158cd4404d9385
Rules: 0.11.1
Scope: rules sads-v2 (0.002699 to 0.006131, +1.3e+2%) and broiler-breeders (0.006131 to 0.005934, -3.2%). `git diff 6ca6ece6..HEAD` on the model and write-up is empty.
Preflight: passes (no blocking line); low: simulation out of date.
Previous round: round 9 passed.

Checks:
- sads-v2 as the rules say: the turkey gain is on 2026 SADs (`sads_per_turkey_footpad_standard`, unchanged) and goes through the 2026 species step, so it rises x2.2 with the slider; the broilers' loss reads `sads_per_broiler_bcc` (2025 basis), which the rule restated (0.64 to 0.4867 on v2, x0.76 in stored units) and the slider offsets only partly. Net +1.3x, as the inventory shows.
- broiler-breeders as the rules say: `sads_per_broiler_bcc` 0.4867 to 0.7607 (breeders' hunger added), so `bcc_loss_sads` rises 56% and the result falls 3.2%. The sign is right (a loss of slower pledges is a larger loss).
- No typed anchor: `bcc_loss_sads`, `bcc_outcome` and the `ced_chicken_2025` pair read the shared fact; no row types 0.64 or the old figure. The route shares (turkeys 0.73, litter 0.15, broilers 0.09, demand 0.03) still hold: at the defaults the broilers' loss is -9.2% of the net result and 8.4% of the turkey gain, the write-up's "about a tenth".
- Text: summary, explainers and write-up type no changed number or composition.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No finding. | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged from round 9: how much a severe footpad lesion hurts, whether any company pledges (commitment chance), bcc_years_slowed, bcc_overlap_share, the shared broiler pledge-kept rate. The round passes.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
