# Audit: consultants-for-impact-charityevals, round 5 (scoped verification of rule talent-to-labs)
Result: 1.157 years of healthy life per 1,000 dollars (as audit-model prints it). Verdict: pass.
Model-sha: Model-sha: f07100a5863a0b210fbd11b0579005ff078d19049be57089f4eaa664eec999cb
Rules: 0.15.3
Scope: Scoped verification of rule talent-to-labs (rules 0.15.3, commit 0ef6b27d, docs/normalization.md 2.19), which moved the headline 1.104 → 1.157. Checked: the move is the rule's and nothing else changed; the new rows and shared facts; the write-up paragraph; leftover backfire text.
Previous round (r4): pass.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | low | careers_capabilities_share | 2% (0.5% to 8%) has no reference class; it rests on "a few roles" and the Anthropic mention. | Add the share of its published placements at AI laboratories, if it lists any. |

Checks:
1. The move is the rule's: backfire share removed, careers_capabilities_share and careers_capabilities_value added, careers_value and its explainer edited, and the routes note updated to name the new rows. Nothing else changed.
2. careers_capabilities_value: 45.6 changes × 2% × 0.3 × 0.3 × 4.63 × $1M, scaled as in 80,000 Hours' row, gives -30.3 against careers_value 132,796 (0.02%). Same units, signs, discounting, mobiliser share and #cause:ai as career_change_value.
3. Shared facts as for 80,000 Hours: plausible.
4. Write-up paragraph reads true. No text left naming careers_backfire_share or the netting claim.

Re-stamped (10 Dec 2026): explainer only: careers_capabilities_share's reference class (round 5's low). Mechanical: headline unchanged, against 0ef6b27d.
