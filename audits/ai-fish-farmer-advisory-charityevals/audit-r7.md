# Audit: ai-fish-farmer-advisory-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 7 on main, renumbered.)
Result: 0.003159 years of healthy life per $1,000 (range 0.000 – 0.03119 as the page shows it; 21% of draws at zero or below), before 0.002194. 52% the fish's suffering averted (2026 SADs, unchanged), 48% the farmers' income gain. Verdict: fail.
Verdict: fail
Model-sha: da879e4d646f3a217975d92c2a74356237d4b15d3ccf0b902a1c842891119b55
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 (2026 SADs restatement, chicken slider re-anchored 0.0023237 to 0.0051832, replaced meal rebuilt) and broiler-breeders (Better Chicken Commitment 0.64 to 0.76) as they reach this model, plus the model's own text and judgments that type a figure those rules changed. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | writeups/ai-fish-farmer-advisory-charityevals.md (summary, 'Rough share' table, line 51, 'The farmers' gain') | The write-up says that at the site's default weights almost all of the figure is people's income and only a little the fish's, that the fish are 2% of the result, and that the farmers' gain 'decides most of the result'. After sads-v2 the split is farmers 48%, fish 52% (before: 67% / 33%): the farmers' branch fell with the re-anchored chicken slider (ced_from_uov 0.5515 to 0.2585) while the fish branch (2026 SADs, weight 1) did not move. | Engine rows at 6ca6ece6 and HEAD: farmers_share_of_result 0.667 to 0.484, fish_share_of_result 0.333 to 0.516; ced_fish 0.2754 both; farmers_uov 120.4 to 125.9 (+5%, the money conversion). | Summary paragraph: replace 'at the site's default weights almost all of that figure is people's income: {{row:farmers_share_of_result}} is the carp farmers' income gain and only {{row:fish_share_of_result}} is the fish's suffering averted' with 'at the site's default weights the figure is about evenly split: {{row:farmers_share_of_result}} is the carp farmers' income gain and {{row:fish_share_of_result}} the fish's suffering averted'; replace 'it would dominate only at a far higher weight of a fish's suffering against a person's than the site's default' with 'the farmers' income would dominate at a lower weight of a fish's suffering against a person's'. Line 51: 'at the site's default weights it is most of the result' becomes 'at the site's default weights it is about half of the result'. 'The farmers' gain': 'This decides most of the result at the default weights' becomes 'This decides about half of the result at the default weights'. Route table: rows 1 and 2 shares and 'the fish are 2% of the result' are the dated route audit's quick estimates; add a note 'Since the 2026 SADs rule the fish are about half of the result' under the table. 'What drives the result': add 'the suffering better water spares a carp (about half the result at the defaults)' as a main driver. | none (text) |
| 2 | low | presentation | audits/ | 'Joint low-high of the model's own ranges' spans 30514x (audit-model medium 'spread'); the summary already says the result is mostly uncertainty. Not new. | audit-model output | none needed | none |

Checks
- **The move is the rule's and goes the way it says**: the farmers' branch (money, divided by the slider) falls 2.1x in chicken pain days (ced_from_uov 0.5515 to 0.2585), the fish branch (2026 SADs, no species weight) is unchanged (0.2754), so ced_per_donor_dollar falls 0.827 to 0.534 while the headline (which multiplies the slider back) rises 0.002194 to 0.003159 (+44%): the 2026-SADs branch rises about 2.2x, the people branch is flat (+5% from the money conversion). As the rules say.
- **Model-own constants on an old basis**: none; the only SADs read is sads_per_carp_year_water_quality_management (2026 SADs, unchanged). No row reads the replaced meal, 2024/2025 SADs or hen figures.
- **Text with changed numbers**: finding 1 only. The model summary uses live rows for the split.
- **Preflight**: no blocking line (the file lists none; no new line versus main).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to shared facts. |

## Drivers
Not re-assessed (scoped). At the defaults the fish's suffering and the farmers' gain are now about equal in size; both rest on judgments (the fish figure and the crop loss to poor water).
