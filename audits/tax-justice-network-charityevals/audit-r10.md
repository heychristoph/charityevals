# Audit: tax-justice-network-charityevals, round 10 (verification of round 9 finding 1 and 2)
Result: 0.005594 uov/$ = 2.797 years of healthy life per 1,000 dollars. Verdict: pass.
Verdict: pass
Model-sha: 295b31f7fc4be7558caf931fb4778533c52706cba4f41f9710b4c13b64eff6bd
Rules: 0.3.13

Previous round: finding 1 (medium) resolved: a_movement_credit 0.35 (0.2-0.6) and b_movement_credit 0.5 (0.3-0.8), governments that pushed on their own account (G20 2009, FATCA, EU directives; African Group) named as co-campaigners, only secretariats and applying/enforcing governments as adopters, as proposed. Finding 2 (low) resolved: the adjustments section explainer now reads "civil society's share among those who campaigned for it".

Checks: headline 2.797 matches summary ("about 2.8"). Shares: a = 8% x 35% x (1 - 30% x 50%) = 2.4%, summary "2%"; b = 12% x 50% = 6%, summary and write-up "6%". Write-up: 35%, 50%, 6% match the model; branch shares about 54% / 46% recomputed (54.3 / 45.7). The write-up credit bullet reads the live placeholder. Classes and counterfactual rows unchanged (win, read mobiliser_share once; counterfactual_adj 1). Preflight passes. No stale number found; no write-up edit needed this round.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | - | - | - | No open high or medium. | | | |

## Sources checked
Annual Report 2025 p. 4 quote verified in round 9; unchanged.

Re-stamped (17 Nov 2026), rule credit-switch-co-funders: Credit rule 2.24, step 6: the co-funder switch counts co-funders only; the donors whose money a mover moves are mobilised (under mobiliser_share), so their new money leaves donor_cost_share. Only results with the switch on move. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (17 Nov 2026), rule mobiliser-share-30: typed results in the model's text made placeholders or recomputed at the 30% mobiliser share, and wrong prose placeholders corrected; no row changes. Mechanical: headline 2.797 → 0.839 (−70%), 14 rows changed, against 1daaf2ba.

Re-stamped (23 Nov 2026), rule input-domains: Every input states its kind of number (domain); the simulation draws each by its kind, so no draw is a number it can't be (normalization 2.18, INV-27). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (25 Nov 2026): the plain-words story (docs/story.md) added; no value changed.

Re-stamped 27 Nov 2026: source link points to the model's page (the old /<model-id> address was a 404); values unchanged.

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline 0.7296 → 0.7296 (−1.1e-14%), against 6b6868f4.
