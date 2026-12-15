# Audit: consultants-for-impact-charityevals, round 7 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 1.091 years of healthy life per 1,000 dollars (range 0.147 to 5.75; round 6 receipt basis 1.157; audit-model.ts prints 1.091).
Verdict: pass (0 high, 0 medium)
Model-sha: 870f895ece3c7fbd1509b984d5bb578e65cb03839b22c9f429914a6c80eaccf4
Rules: 0.17.0
Scope: the text only (summary, story, gaps, routes, write-up); values, formulas and ranges are the mechanical sum of both sides' verified changes. The builder's text fixes (write-up mobiliser 0.15 to 5.4 and missing data 0.18 to 2.6; outside-causes transitions "about 1%" in the write-up and gap, gap share 0.01; harm route share 0.0002) are checked.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | Low | text | routes | The side-benefit route's share 0.08 against about 0.09 measured (builder left it; not moved by the merge). | Set 0.09. | none |

Checks:
- Headline: audit-model.ts gives 1.091 and range 0.1474 to 5.746.
- Tornado figures typed in the write-up: mobiliser 0.1508 to 5.377 ("0.15 to 5.4"); missing data 0.1832 to 2.621 ("0.18 to 2.6"); pay 0.2727 to 2.456 (x9.0, "about ninefold"); share caused x6.0 and years x4.3 ("four- to sixfold"); next dollar 0.5457 to 2.183 (x4.0, "fourfold"); global-health share 10% to 35% 0.7425 to 1.484 (x2.0, "about twofold"). All hold.
- Gaps and routes: outside-causes gap share 0.01 (0.2 x 0.8 x ordinary-charity value 0.00844 / 0.3028 = 0.7%, "about 1%"); harm route share 0.0002 (careers_capabilities_value is -23 of 125,302 = 0.018%); "about a fifth" outside the causes matches priority_role_share 0.8.
- Shares: global health 80% of value ("about four fifths") per the builder's measurement; AI 6%, biosecurity and nuclear 14%.
- Rules: no win-years slider and no staff-alumni route in the summary, story, gaps, routes or write-up; the talent-to-labs paragraph matches careers_capabilities_value.
- Preflight: passes (no blocking problem); the distributions-out-of-date line is low (run `npx tsx scripts/summaries.ts`).

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 1.091 → 1.091 (−0.026%), 9 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026): Text: The Humane League named at the figure its page leads with (rule lead-figure-refs). Mechanical: headline unchanged, against 911a6c10.
