# Audit: farmkind-charityevals, round 6 (re-verification of rule lead-figure-refs)
Result: 0.001637 years of healthy life per 1,000 dollars (range not recomputed). Was 0.00294 before the rule, now The Humane League at charityevals' own models and the Good Food Institute at Giving Green's figure.
Verdict: fail (one open medium: stale explainer sentences contradict the new formula)
Model-sha: 22999cf9ed66506eac770b93913a6bcc393ea6b883500e845d530f95c5babade
Rules: 0.19.8
Scope: `git diff 31c3371..HEAD` on the model and write-up (rule lead-figure-refs, INV-29, docs/normalization.md 2.8 "15 December 2026 (owner): read at the lead, checked"). The diff touches four strings and one formula: `summary`, the `value_destinations` formula and explainer, and one write-up paragraph. Nothing else in the model changed.
Checked: (1) The formula reads `#charityevals:the-humane-league` and `#giving-green:good-food-institute`; `primaryModel` gives the-humane-league -> charityevals (the-humane-league-charityevals-other-programmes), good-food-institute -> giving-green (good-food-institute-giving-green), sinergia-animal, dansk-vegetarisk-forening and shrimp-welfare-project -> ace, matching the other three references. (2) Summary, the explainer's first sentence and the write-up paragraph agree with the formula; the explainer's later sentences do not (finding 1). (3) `npx tsx scripts/headlines.ts farmkind-charityevals` gives 0.00163711, the expected 0.00294 -> ~0.001637 move; the move is wholly the two destination switches (THL much lower at our models, GFI at Giving Green's). (4) See findings 2.
Preflight: not run in this round.
Previous round: round 5 passed (no open high or medium; rules 0.14.0).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | text vs formula | `value_destinations` (explainer) | The explainer was only half rewritten. Its first sentence now says The Humane League is read at our own models, but the same text then says "every recipient with an evaluator's estimate is read at that evaluator's own figure, The Humane League at ACE's. ACE's figure for The Humane League is read as published; our own estimates of its programmes put it much lower, a known disagreement we show rather than override: ACE credits The Humane League with most of every pledge it works on...". That is the old rule and contradicts the formula and INV-29. | models/animal-welfare/farmkind-charityevals.json line 415; diff 31c3371..HEAD shows only the first sentence changed. | Replace the two sentences with the new reason: each recipient is read at the figure its page leads with (INV-29); The Humane League's is our own models of its programmes, far below ACE's figure, which credits it with most of every pledge while other charities' models claim shares of the same hens. | None on the number; a reader of the row is told the wrong figure is used. |
| 2 | low | method | `value_destinations` (Good Food Institute) | The Good Food Institute is now valued at Giving Green's figure, a climate-only valuation (tonnes of CO2e per dollar, from the model's own native unit) that the site's standard steps convert to healthy years, used here for an animal donation. It leaves out the animal-welfare value of displaced livestock. Not a high or medium: the owner's lead rule names exactly this (the page leads with Giving Green's figure), the figure is the one the GFI page and rankings show, and the weight is about a fifth of the mix. | models/climate/good-food-institute-giving-green.json (output unit tco2e); primaryModel(good-food-institute) = giving-green. | None required. The summary and write-up already name Giving Green's as the figure; optionally add "a climate figure" to the summary. | Direction: likely understates GFI's value to animals; size not computed. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source changed. |

## Drivers
Unchanged: `mobiliser_share`, `@next_dollar.farmkind`, `missing_data_discount`, `daly_per_sad`, `win_years_counted`, `chicken_vs_person`; the destination mix now rests on our own models of The Humane League (about 0.0007 to 0.004 years per $1,000) and Giving Green's figure for the Good Food Institute, in place of ACE's THL figure (about 0.043).

Sanity check: 0.0016 is about the ranked animal-welfare median (about 0.0015) per the round 5 comparison, 0.0037 -> 0.0016; plausible now that The Humane League is no longer at ACE's high figure. Ranking position not recomputed.
