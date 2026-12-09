# Audit: mercy-for-animals-charityevals, round 4 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 1.321 ced/$ = 0.007817 years of healthy life per 1,000 dollars (range 0.002424 to 0.03207, 0% of draws at or below zero; round 3: 0.00709, after sads-v2 0.007534); cause median 0.001494 (x5.23). Composition by chicken-equivalent days: hens out of cages 88%, broilers under the Better Chicken Commitment 10%, shrimp 2%, Transfarmation 0.1%.
Verdict: pass
Model-sha: a425b06a33f7af721e2d30c86dac0452790caebff740ea41154ca4f52678e178
Rules: 0.11.1
Scope: rules sads-v2 (0.007092 to 0.007534, +6.2%) and broiler-breeders (0.007534 to 0.007817, +3.8%). `git diff 6ca6ece6..HEAD` on the model and write-up is empty.
Preflight: passes (no blocking line); low: simulation out of date.
Previous round: round 3 passed.

Checks:
- The hens' branch (88%): battery hens ride the 2024-basis fact (7.841 stored, 16.9 days on v2) and the slider rose x2.23, so the branch rises with the 2026-SADs/slider move less the fact's restatement (a cage-free hen figure barely moves: 17.49 to 16.9 days); enriched hens (2025 fact 3.05 to 3.716) rise a little more. As the rules say.
- The broilers' branch: `sads_per_broiler_bcc` 0.64 to 0.4867 on v2 (sads-v2), then 0.7607 with breeders (broiler-breeders): the branch is 10% of the result, so +6% and +4% overall are right in direction and size.
- Shrimp reads `sads_per_shrimp_stunned` (2025 basis), unchanged in kind. Transfarmation reads `@lives.sads_per_broiler` (restated), 0.1% of the result.
- No typed anchor: the model-own rows hold no SADs constant; the `ced_chicken` pair divides by the same stored-basis weights as the facts. The summary's "mostly from the hens" is true (88%).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | Low | Text | beneficiaries_note, routes | The beneficiaries note types hens 89%, broilers 9%, shrimp 2%; the routes list has cage-free 0.7, broilers 0.2, shrimp 0.05. Computed now: hens 88%, broilers 10%, shrimp 2%. The routes' 0.7/0.2 were rough from earlier rounds. | Computed from ced_chicken, ced_chicken_2025, ced_shrimp split by branch. | "Hens out of cages (about 88%)", "(about 10%)"; routes shares 0.88 / 0.10 / 0.02 (builder's). | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged from round 3: MFA's share among the groups, the hens its campaigns moved, hen_battery_share, the cost window. The round passes (one low, the builder's).
