# Audit: animal-equality-charityevals-other-programmes, round 6
Model-sha: 49fa0ad642019bc66fa31e563829ee8b2159c1e2c8ef94dc74311203ea143c37
Rules: 0.16.1
Verdict: pass (no open high or medium)
Result: 0.2435 ced/$ = 0.001441 years of healthy life per $1,000 (range 4.938e-5 - 0.01539, 0% of draws at or below zero).
Scope: scoped verification of 5dfa2aa9 (volunteers' co-funding share follows `$resource_shares`) and main merged in since round 5 (engine change #135).

| # | Severity | Category | Row | Finding | Evidence | Fix | Status |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, round history ("High. Volunteers run most screenings") | Says the volunteers' hours "now count beside the money, which lowers the credit by about 3%". That is true only with "Give each funder credit for its share" on; at the default the money takes the whole credit. It is a record of round 1 but now reads as the default. | writeups/...other-programmes.md line 47 against the new `cash_credit_share` formula | Add "with the credit-sharing switch on; at the default the money takes the whole credit" | open (low, builder's) |
| 2 | low | sensitivity | media_press_views | Estimate with no range (carried over) | preflight lint | Give it a range | open (low) |
| 3 | low | presentation | generated/distributions.json | Out of date for this model (carried over) | preflight | Run `npx tsx scripts/summaries.ts` before merging | open (low) |

Checked and fine:
- Rule: docs/normalization.md 2.24's credit table lists a co-funder (independently funded) as split "by money, pro rata" under `$resource_shares`; the default view keeps the money's whole credit (section after the table). `cash_credit_share = cost_total / (cost_total + if($resource_shares, volunteer_value, 0))` does exactly that. It matches the gating used by the-trevor-project-charityevals and cearch-charityevals (`cost_total / (cost_total + if($resource_shares, salary_sacrifice, 0))`) and this model's own `donor_cost_share`. Volunteers stay in `attribution_share_shared`, not under `mobiliser_share`; no double cut.
- Result: the model before the change (5dfa2aa9^, same engine) gives 0.001393; now 0.001441, a rise of 3.4%, as expected (volunteers' share no longer taken off at the default). With the switch on the formula reduces to the round-5 one, so that result is unchanged by construction.
- Text: the explainer and the write-up paragraph both say "on: money's share of money plus volunteers' time; off, the default: the money takes the whole credit" and agree with each other and with the formula; the "{{row:cash_credit_share}}" placeholder now shows 100% at the default, matching "the money takes the whole credit". The media-branch "about 2%" remark is unchanged and applies with the switch on.
- Engine change #135 (every single event drawn at its chance in that draw): no change in this model's structure; the tornado order is unchanged from round 5 for the top drivers. Preflight passes (no blocking line); the medium `shared-fact us_meal_mix` is as in rounds 1-4 (judged acceptable, a low for the owner).
- No new high or medium.

Re-stamped (10 Dec 2026), rule cattle-transport: Rule cattle-transport (and its fixes) applied onto main after this model merged: the cattle species term. Mechanical: headline 0.001441 → 0.001437 (−0.26%), 21 rows changed, against 5f749f17.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
