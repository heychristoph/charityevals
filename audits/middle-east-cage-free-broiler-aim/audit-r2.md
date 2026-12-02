# Audit: middle-east-cage-free-broiler-aim, round 2
Result: 4.292 ced/$ = 2.199e-4 years of healthy life per 1,000 dollars (range 0.000–7.718e-4, 20% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: fb895ef5e299039414206c52759f15290127d16dbce46caeed02706699aeb698
Rules: 0.6.1
Scope: a scoped verification of round 1's two highs and two mediums and the changes made for them (commit b5f0331e), plus the lows' fixes, any new high or medium they introduced, the hard-coded numbers in the summary and write-up, and the 6a57dbb2 wording. The idea, sheet and reach are unchanged from round 1.
Preflight: pass (no blocking line). One low: generated/distributions.json is out of date for this model (the caller's step: `npx tsx scripts/summaries.ts`).

Previous round:
1. high, `share_shifted_after_10_years`: resolved. Formula `avg(0.39 - 0.06, 0.60 - 0.41, 0.80 - 0.48)` (0.28), `published` 0.5966666667, the "Changed for accuracy" explainer quotes the source; the summary's "Where we differ" text names the 28 points against the 60% level.
2. high, `saudi_wjp_enforcement`: resolved. `kind: judgment`, value low 0.55, best 0.70, high 0.72, explainer names the anchors (Jordan, UAE, Europe).
3. medium, Egypt eggs per hen and production: resolved. 13.613 and 612,600,000 kg, `published` 17.55 and 614,154,000, "Changed for accuracy" explainers; `egypt_growth` unchanged.
4. medium, the two success chances: resolved. Both rows carry `single_event: {"with": "charity_success"}`; draws at or below zero are 20% (was 15%).
5. low, `retargeting_multiplier`: resolved (explainer says 140% of the flock before the cuts).
6. low, `egypt_caged_share`: resolved as far as possible (archived URL in the note; says it could not be fetched; no second source found).
7. low, write-up's "checked December 2026" link: resolved (ambitiousimpact.com/our-charities).
8. low, charity summary's broiler clause: resolved (dropped).

Evaluator view: `scripts/verify.ts` reproduces all 135 `expected` values (0 bad); evaluator bottom line 63.88 ced/$ (29.64 SADs/$, as the sheet).

Hard-coded text matches the engine. Summary: "about 30" SADs/$ (29.64), "Saudi Arabia 48, Egypt 34, the UAE 6" (48.38, 34.29, 6.24), "28 points" (33, 19, 32 average 0.28), "60%" (59.7%), "66 years" (years 10–75), 5% yearly chance. The write-up has only "135" cells (135) and {{result}}. Neither text gives a draw share, SADs per dollar of our view or a peer multiple.

6a57dbb2 wording: the ACE blog post (https://animalcharityevaluators.org/blog/announcing-our-latest-movement-grant-recipients/) was not fetched: the egress proxy refused the host (HTTP 403). The claims ($120,000 grant, April 2026, UAE, Saudi Arabia and Qatar, Animal Welfare League in Egypt) are unchecked here; the caller should check them before merging.

## Findings
None at high or medium.
| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | generated | whole model | `generated/distributions.json` is out of date. | Run `npx tsx scripts/summaries.ts` before merging. |
| 2 | low | source | `theoretical.reason`, write-up, charity summary | The Global Food Partners and Animal Welfare League claims rest on a page that could not be fetched. | Fetch the ACE post once; if the grant, date, countries or the Egypt role differ, change the wording to the post's. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| all `expected` rows | https://docs.google.com/spreadsheets/d/13ifpopc1fPIiGjnktZPpCGbzeIWNRTwHqhSzwj_5sEM | verified in round 1; reproduced here | verify.ts: 135 of 135 |
| the round-1 source fixes | farmanimalwelfare.substack.com, ourworldindata.org, worldjusticeproject.org | checked in round 1, quoted in the explainers | not re-fetched; text matches round 1's quotes |
| 6a57dbb2 wording | https://animalcharityevaluators.org/blog/announcing-our-latest-movement-grant-recipients/ | not fetched | proxy 403 |
