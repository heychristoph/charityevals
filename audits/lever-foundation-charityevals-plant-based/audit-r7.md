# Audit: lever-foundation-charityevals-plant-based, round 7 (re-verification of rule reform-speedup)

Result: 0.0085 years of healthy life per $1,000 (check.ts, unchanged; own model).
Verdict: pass
Model-sha: 5bc5c0722808654fbeb8c4dfdc70d238a2a002ec7fd0f725034a05579bc8a0b0
Rules: 0.15.1
Scope: Re-verification of r6: `git diff 8014f440..HEAD` on the write-up (line 27 only). '2 to 8, @reform_speedup.institutional_food' matches the fact (4, 2 to 8); the sliders listed are the two that remain. Preflight passes.
Previous round: r6 (fail: medium stale text); resolved.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | r6 medium 1 resolved; no new finding. | |

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.04312 → 0.04302 (−0.23%), 14 rows changed, against the tree before the rule.
