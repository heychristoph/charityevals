# Audit: participatory-learning-and-action-groups-for-idea-charityevals, round 3
Result: 0.004613 uov/$ = 1.789 years of healthy life per 1,000 dollars (range 0.000–6.991, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3279 (×5.46). Verdict: pass.
Model-sha: a5a43779ea61c0cf8a57f83ba4cd2b60481d3576e87e3e447fc5a627bf4f3ee9
Rules: 0.5.9
Scope: unchanged from round 2 (idea model of one programme, PLA women's groups with men's groups beside them, rural North West Nigeria; no accounts exist).
Preflight: pass (only the low, environmental "simulation out of date" line).
Previous round:
- R2 #1 (medium, summary/story/charity record did not name the men's groups as our adaptation): resolved. The model summary now says "with a men's group beside each (our adaptation, as in a 2021-2022 trial in Jigawa, because husbands decide much about care at birth)"; the story sentence says "women's and men's groups"; the cost question says "one group, women's or men's"; the charity record's summary ends "with men's groups alongside"; the write-up's Summary names the adaptation as ours. Value unchanged (1.789).
- R2 lows #2 to #4 (checked as context): fixed. The `mens_groups_per_womens_group` explainer now says INSPIRING counted both kinds within one group per 500 and that the design density plus men's groups on top is our choice; the write-up says about four fifths, and no "three quarters" remains in the model; King 2022 and Tripathy 2010 are in the Sources; "How this model was checked" is filled in. The remaining preflight low is environmental.

No new high or medium was introduced by the text changes. The change is text only and the result is identical to round 2.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| all | — | not re-checked | Round 3 is scoped to text changes; sources verified in rounds 1 and 2. |

## Drivers
1. `$missing_data_discount` (shared slider): 0.36–3.58.
2. `external_validity_adj` (judgment, 0.4–1): 0.95–2.39.
3. `cost_per_group_year` (judgment, 150–1,000): 2.24–0.92.
4. `daly_per_child_death` (shared): 1.07–2.51.
5. `population_covered_full_size` (judgment, 150k–600k): 1.12–2.55.

Most useful improvement: a neonatal result from a West African PLA trial, which would replace most of `external_validity_adj`'s judgment.
