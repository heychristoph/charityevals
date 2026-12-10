# Audit: ai-farm-observatory-charityevals, round 11 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.002341 years of healthy life per 1,000 dollars (range 3.652e-4 to 0.01179, 0% of draws at or below zero; round 10: 0.002236). Composition: an idea model that moves no animals itself; its value is the animal-welfare portfolio (`#cause:animal-welfare`, live) at the money it redirects, so the move is the portfolio's.
Verdict: pass
Model-sha: 5c6bf08ab8931b5232fdaf005542ca208f3a2354bb252046b7f61176bd3ec0ea
Rules: 0.11.1
Scope: rules sads-v2 (inventory: 0.002236 to 0.002331, +4.3%) and broiler-breeders (not on the model's list; the portfolio moves a further +0.4%). `git diff 6ca6ece6..HEAD` on the model and write-up is empty: the facts moved, not the model. No model-own SADs constant, no row typed on an old shared figure, no meal row.
Preflight: one blocking line, `routes` (no routes list), identical on main and not introduced by the rules; low: simulation out of date. audit-model: 0 high; one medium `spread` (the model's own ranges span 50,289x), unchanged in kind from earlier rounds.
Previous round: round 10 passed (no open high or medium).

Checks:
- The move is the rules': every row that changed (value_destinations, moved_dollar_value, own_harms_value, prior_dollar_value and the rows built on them) reads `#cause:animal-welfare` or `@meta.prior_vs_cash * #givedirectly / #cause:global-health * #cause:animal-welfare`; the portfolio's destinations moved with the rules (diet and meal models down, 2026-SADs and hen models up or flat), net +4.7% here.
- Text: no typed SADs, meal, hen-year or chicken-slider figure in the summary, row explainers or write-up. The write-up's "Rethink Priorities' welfare range for chickens, about a third of a person's, is far above the slider's default" is still true (default 0.0052).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No finding. | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: the animal-welfare portfolio's value (the animal slider), mobiliser_share, the share of redirected spending, the missing-data discount. The round passes.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0009921 → 0.0009874 (−0.47%), 15 rows changed, against the tree before the rule.
