# Audit: world-vision-charityevals, round 8 (re-verification of coverage gap)

Result: 0.086 years of healthy life per $1,000 (was 0.082). Verdict: pass.
Model-sha: ddb363578aa717b094af5c7821d1b290aa23e8e1e702dfd79c04a7d0c0d80d7e
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap added: faith and church programmes (faith_share 6% of development spending, $29.7M) have no value and are left out of the cost by a new row faith_uncredited_spend. The cost cut is 4.1% of this model's $731M, but 2.4% of the charity's $1,222M programme spending (the domestic model's $231M is separate), which is the gap share 0.024; the headline rises 4.2%.
Previous round: round 7: pass.

| Severity | Finding | Fix |
|---|---|---|
| Medium | The faith_share explainer still said its cost stays in the model. | Reworded: it is left out of the cost (a gap). |

No open high or medium.
