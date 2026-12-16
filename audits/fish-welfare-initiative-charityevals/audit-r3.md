# Audit: fish-welfare-initiative-charityevals, round 3 (re-verification of coverage gap)
Result: 0.002363 years of healthy life per 1,000 dollars (was 0.001820). Range as the page shows it: 1.990e-4 to 0.02134. Verdict: pass.
Model-sha: f5c73bbdaf76ee08e294b2ed2b308d660de0dc7abba7177dae4551c669cd5e46
Rules: 0.19.10
Scope: coverage re-audit Dec 2026 (share of spending whose work the model credits; cost cut to the modelled work). Nellore's 41 of 179 farms: its 2025 episodes count zero (retracted after a staffer's data fabrication) but its cost was in. The old gap (0.03 of the result) is now a left-out gap of spending, 0.05 (23% of the farm programme's cost, our estimate 15% to 25%, which is 0.053 of programme spending), and program_spend is cut by a new judgment row nellore_cost_share (0.15, 0.23, 0.25), once. The counted episodes and the milder ones (scaled from the counted) are Eluru's only, so the effects are not cut with the cost. charities/fish-welfare-initiative.json splits the farm line (113,684 and 33,958, sum 147,642; all three lines sum to 635,637 = spending.programme). The result rises by 1/0.77 (0.001820 to 0.002363).
Previous round: round 2: pass.

| Severity | Finding | Fix |
|---|---|---|
| none | Checked: gap of spending matches the cost cut at the defaults (0.23 of the farm line = 0.053 of spending, rounded to 0.05); cost cut once; effects not cut; the write-up's Nellore bullet and the gap note no longer say the cost counts against zero episodes. check.ts passes. | none needed |
| low | The 23% cost share is our estimate (farm count share; no area or cost split is published); its range tops out at 25%. | Replace with the charity's own cost by area if published. |
