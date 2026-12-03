# Audit: ai-first-health-platform-benchmarking-charityevals, round 6
Result: 0.07562 uov/$ = 1.481 years of healthy life per 1,000 dollars (range 0.000–12.46, 19% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: ce052ae9fef637d142a577f5b57e3cebe06ec4503039332a9c1e82ae4f9b5575
Rules: 0.7.1
Scope: a scoped verification of round 5's high (#1) and medium (#2), the changes made for them, and any new high or medium. Lows are the builder's.
Preflight: pass (no blocking line).
```
# ai-first-health-platform-benchmarking-charityevals
low generated generated/distributions.json: ai-first-health-platform-benchmarking-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
`npm run check` filtered to this model: no story line; its only line is the evaluator reproduction line (0 expected values reproduced, as for any model of ours).

Previous round (r5):
- #1 (high, `ds_p_success` drawn as a share): **resolved**. The row now has `"single_event": true`, no other change. The headline is unchanged (1.481) and the range moved 0.000–9.884 to 0.000–12.46 with 19% at or below zero, as r5 predicted.
- #2 (medium, story folded the donor branch into the reforms): **resolved**. Step 4 multiplies by `result * rf / (...)` with rf = `downstream_value * total_adj / (downstream_value * total_adj + ds_downstream_value * ds_total_adj)`. A total follows, "years of healthy life per $1,000 from reforms the platforms adopt", then the op `+ {result * (1 - rf)|y}` "from donors moving pledges toward better-ranked platforms", then the total `result|y`. `ds_share_shifted` is in `questions` ("How much of donors' contributions would move toward better-ranked platforms?"). The story's words match docs/story.md and `npm run check` raises nothing.
- #3 (low, explainer cites 2.8): **fixed**. `ds_value_per_unit_year` now cites normalization.md 2.20 and 2.24 and says a donor that cuts instead is the misuse harm.
- #4, #5, #6, #7 (lows): not re-checked; #7 is still the preflight low (run `npx tsx scripts/summaries.ts` at merge).

## New findings
None high or medium. Only `ds_p_success`'s flag and the story and one explainer changed; no value, formula or kind moved, so no parameter was inflated and nothing is counted twice.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated data | Stale simulation. | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Routes
Unchanged since round 5 (no route, branch or harm changed). The routes table of r5 stands.

## Drivers
Unchanged from r5: `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `p_success`, `improvement_per_reformed_dollar`; the new branch's `ds_share_shifted` and `ds_attribution_share_shared` are judgments.
