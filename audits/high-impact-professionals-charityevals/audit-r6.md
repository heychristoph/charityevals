# Audit: high-impact-professionals-charityevals, round 6 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 2.851 years of healthy life per 1,000 dollars (range 0.594 to 13.19; round 5 receipt basis 2.898; audit-model.ts prints 2.851).
Verdict: pass (0 high, 0 medium)
Model-sha: cfccd7873f637d2276eba3e2ee97ee396dc55565d76e188fa8f14ddd7f6a7dae
Rules: 0.17.0
Scope: the text only (summary, story, gaps, routes, write-up); values, formulas and ranges are the mechanical sum of both sides' verified changes. The builder's one text fix (write-up mobiliser "about thirtyfold" to "about thirty-fivefold") is checked.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | Low | text | routes | Route shares 0.74 / 0.19 / 0.05 against measured careers 0.83 (with side benefits) and pledges 0.17 of the outcome (careers_value 37,925; moved_value 7,569 of 45,494). Moved by 1.6% only. | Set 0.77 / 0.17 / 0.06. | none |

Checks:
- Headline: audit-model.ts gives 2.851 and range 0.5935 to 13.19.
- Tornado figures typed in the write-up: mobiliser 0.3988 to 13.81 (x34.6, "about thirty-fivefold"); missing data 0.4941 to 6.653 (x13.5, "more than tenfold"); next dollar 0.2 to 0.95 1.188 to 5.643 (x4.75, "nearly fivefold"); pay 1.069 to 5.822 (x5.4, "about fivefold"); share caused x4.1 and years x3.2 ("three- to fourfold"); spending 120k to 200k gives 3.564 and 2.138 (+25% and -25%). All hold.
- Rules: no win-years slider and no staff-alumni route in the summary, story, gaps, routes or write-up (the only "alumni" mentions are of the charity's own programme alumni, valued as side benefits); the talent-to-labs wording matches the model (AI employers named are safety, research and policy organisations; their speedup harm is in the employers' own models).
- Preflight: passes (no blocking problem); the distributions-out-of-date line is low (run `npx tsx scripts/summaries.ts`).

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 2.852 → 2.85 (−0.076%), 10 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026): Text: The Humane League named at the figure its page leads with (rule lead-figure-refs). Mechanical: headline unchanged, against 911a6c10.
