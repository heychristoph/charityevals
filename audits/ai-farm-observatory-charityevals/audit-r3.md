# Audit: ai-farm-observatory-charityevals, round 3
Result: 4.145 ced/$ = 0.000473 years of healthy life per 1,000 dollars (range 0.000–0.003359, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.000220 (×2.15). Verdict: pass.
Model-sha: 1a615ec3ed76c924748451a63a9a8e8947e91540236fce0a71edb8fb4e2cc56f
Rules: 0.5.11
Scope: a scoped verification (Rounds) of commit 5a328f5a against round 2's one medium, plus anything new it brought in. The commit changes only one sentence of writeups/ai-farm-observatory-charityevals.md. The model is unchanged since round 2: same Model-sha, same result, range, share of draws at zero and tornado. Scope as in round 2: evidence packs on planning applications for new or larger permit-size pig and poultry units in England and Wales, plus the advocacy spending the data informs. The budget is $1.79M over five years.
Preflight: pass (re-run on the committed model, the same output as preflight-r2.txt: no blocking line). The only lows are that generated/distributions.json is missing and generated/usage.json is stale (`npx tsx scripts/summaries.ts`).
Previous round:
1. (medium, the write-up's "positive in essentially every draw") **Resolved.** The sentence now reads: "No draw is below zero: with no loss to people counted, only the side effects are set against the good, and they are small. About a fifth of draws are exactly zero, the ones where the new charity closes in its first years and does no lasting good." This matches the model and the page. `organisation_success` = `@new_charity.survival_chance` (0.8, "keeps going past its first two years") is drawn as one event. `failure_money_share` is 0, so a closed charity's draw is exactly zero. audit-model prints 20% of draws at or below zero and a range starting at 0.000. Nothing is set against the good except the side effects, which are bounded fractions of it, so no draw is below zero. The wording differs from round 2's suggested fix: it drops the `{{row:organisation_success}}` placeholder and the stale-map clause. The "Success" bullet (line 29) already gives both, so this is not a finding.

Round 2's lows (the `beneficiaries` split and note, the egg fact's boundary label, the leakage note and the duplicate air-pollution facts) are the builder's to fix and do not re-open a round. The fix brought in no new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `organisation_success`, `failure_money_share` | facts/new_charity.json `survival_chance`; Ambitious Impact Better Futures Guide CEA, "Probability of Success!B28" | as in round 2 | The rows are unchanged. They are read here only to check that the new sentence is true: the closed fifth gets exactly zero ("About ⅕ shut down in their first 24 months without having a significant impact"). |

## Drivers
Unchanged from round 2. The top drivers are `$mobiliser_share` and `$missing_data_discount` (shared); `$deaths_per_tco2e` (shared estimate); `p_success` (judgment anchored on case counts); and `$discount_rate` and `$win_years_counted` (shared). At the defaults, farm ammonia's fine particles are about 65% of the result and the greenhouse gases' heat and ozone deaths about 27%. What would most improve the model is still a count of livestock planning outcomes with and without technical objections since Finch, and the permit registers by unit type.
