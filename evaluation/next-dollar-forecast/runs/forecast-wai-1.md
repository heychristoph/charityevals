RESULT best=0.38 low=0.11 high=0.74
Seen: no charity-specific figure (removed in blind copy), but the write-up still shows the old blanket slider "50% by default, 18% to 100%" for WAI, and normalization.md says trial forecasts "fell inside the hand-set range".

**Outcome & horizon** (evidence A, outside view; made 2026-12-08). Peer-reviewed papers expected from grants awarded plus staff research projects started in 2027–2028 (papers arrive after the horizon, so the scored count is grants + projects started; model conversion 58/72 and 15/19, about 0.80 papers per unit). Resolves from WAI/ACE counts by mid-2029.

**Branches** (extra, unrestricted): $0; $3.1M a year (ACE's gap to $6.9M), $6.2M total; $12.4M total.

| | p10 | p50 | p90 |
|---|---|---|---|
| $0: units (grants + projects) | 30 | 52 | 75 |
| $0: papers | 24 | 42 | 60 |
| Gap, +$6.2M: papers | 5 | 17 | 33 |
| Gap, +$12.4M: papers | 7 | 26 | 55 |

**Reasoning.** $0: 2023–25 gave 91 units (30 a year) on $10.2M; Open Philanthropy (about half the budget) is leaving and The Navigation Fund's 2027 renewal is uncertain, but net assets of 230% of yearly spending hold core work inside the horizon. Gap: log returns for an organisation grown about 7.6-fold give (1 − 1/7.6)/ln 7.6 = 0.43; CEARCH's last-30% decile gives 0.36; Rethink's power law 0.11–0.85. Take about 0.55 for dollars spent (ACE's listed uses: a fundraiser, a contraception prize, fellows, hubs), times about 0.7 spent inside the horizon and not displacing other funders or going to reserves.

**Arithmetic.** Average: 73 papers ÷ $10,209,774 = 7.15 per $M (model `papers_per_dollar`; no counterfactual row on this path). Case: more units, so counts per dollar; marginal-unit factor 1.
- p50: 17 ÷ 6.2 = 2.74 per $M ÷ 7.15 = 0.38
- p10: 5 ÷ 6.2 = 0.81 ÷ 7.15 = 0.11
- p90: 33 ÷ 6.2 = 5.32 ÷ 7.15 = 0.74
- Doubled branch (check): 26 ÷ 12.4 = 2.10 ÷ 7.15 = 0.29, under twice the gap, curve falling.

**Sources.** Model and write-up in /tmp/nd-blind (ACE sheet, published 2025-11-04); docs/normalization.md 2.10; ACE review, fetched 2026-12-08 (capacity $6.915M, gap $3.1M, 2024 revenue $3.8M, net assets over 230% of spending); web search 2026-12-08 of EA Forum posts (2026 target budget $4.1M, 2025 budget $3.772M, Open Philanthropy phase-out, Navigation Fund about $1M for H2 2026, 2027 undecided; not opened directly, HTTP 429). Not found: 2026 grant counts.
