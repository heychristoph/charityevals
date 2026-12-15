# Audit: samaritans-purse-charityevals, round 8 (re-verification of coverage gap)

Result: 0.010 years of healthy life per $1,000 (was 0.0093). Verdict: pass.
Model-sha: 1e415dac40f24d1021828cd93caeebcc5eec78fdc7558cf6d1d674456ce60323
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap added: the faith lines' non-aid part (80% of $103.1M = $82.5M, 7.2% of $1,152.8M programme spending) has no value on the site's scale and is left out of the cost by a new row faith_uncredited_spend; the material-aid fifth stays in aid_spend and its cost. The headline rises by 1/(1 - 0.0716).
Previous round: round 7: pass.

| Severity | Finding | Fix |
|---|---|---|
| Medium | A row explainer (unmodelled-benefits sum) still said the evangelism "has its cost stay in the model". | Reworded: it is left out of the cost (a gap). |

No open high or medium.
