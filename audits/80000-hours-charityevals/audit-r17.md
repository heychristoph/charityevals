# Audit: 80000-hours-charityevals, round 17 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 0.2186 years of healthy life per 1,000 dollars (range 0.0354 to 1.150; round 16 receipt basis 0.2644; audit-model.ts prints 0.2186).
Verdict: pass (0 high, 0 medium)
Model-sha: 6a89cf0451f2037b6f5839e1039ef46e1920ad13dd4e7b23c1e0894bfd4304cb
Rules: 0.17.0
Scope: the text only (summary, story, write-up); values, formulas and ranges are the mechanical sum of both sides' verified changes. The builder's text fixes (summary "over half ... outside AI" and the AI slider / years for a won AI policy wording; write-up Summary, What drives the result, cause split) are checked.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | Low | story | summary, write-up Summary | The "moves most with" list omits the mobiliser's share, the top tornado input (0.0147 to 1.944), and puts the AI-risk slider (0.126 to 1.125) and pay given up (0.072 to 0.438) in a different order from the tornado. Wording unchanged by the merge. | Add "how much credit the mobiliser's share gives" to the list. | none |

Checks:
- Headline: audit-model.ts gives 0.2186 and range 0.03538 to 1.150.
- Cause split: value_destinations 0.0659; AI 0.9 x 0.0329 (45%), global health 0.02 x 1.0284 (31%), biosecurity/nuclear 0.06 x 0.2452 (22%); "about a third global health, nearly half AI, under a quarter biosecurity and nuclear" and the summary's "over half ... outside AI" (55%) hold.
- Sensitivities typed in the write-up: missing data at full credit 0.735 vs 0.2186 (x3.4, "more than triples"); pay x6.1, years x4.3, share caused x3.5 ("threefold to sixfold"); next dollar 0.15 to 0.75 x5.0 ("fivefold"). All hold.
- Typed inputs: $15,000 pay, 182 changes a year (2,000 over eleven), next dollar 36% (15% to 75%), capabilities share 5%, 40% share caused, 90/6/2/0.5 split all match the rows.
- Rules: no win-years slider anywhere (write-up names the AI-risk slider and @reform_speedup.catastrophic_policy); no staff-alumni route counted or described; talent-to-labs wording matches careers_capabilities_value (-300 of 53,016).
- Preflight: one blocking line, "gaps: no gaps list" (high). Pre-existing: the model had no gaps list before the merge and the merge did not touch it. Not counted; the builder should add one (the write-up's "What isn't modelled" holds the content). The distributions-out-of-date line is low (run `npx tsx scripts/summaries.ts`).

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 0.2186 → 0.2185 (−0.011%), 9 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026): Text: The Humane League named at the figure its page leads with (rule lead-figure-refs). Mechanical: headline unchanged, against 911a6c10.
