# Audit: farmed-animal-life-quality-charityevals, round 6 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 1.453e-5 uov/$ = 2.846e-4 years of healthy life per 1,000 dollars (range -3.318e-5 – 0.002131, 7% of draws at or below zero, as audit-model prints them: the page's). Composition: grants informed by the findings plus giving persuaded, valued at the animal-welfare portfolio (`value_destinations` 0.0008005 -> 0.0008384, moved_value 39.56 -> 41.42). Headline 2.718e-4 -> 2.834e-4 (sads-v2) -> 2.846e-4 (broiler-breeders).
Verdict: pass
Model-sha: a9808503af4c7aa05be30b672f09bbdaffe4d71956ade7c7f4cb94b98aea515c
Rules: 0.11.1
Scope: The two rules (sads-v2, broiler-breeders; docs/normalization.md 2.4) against this model: the model JSON and its write-up are byte-identical to main 6ca6ece6 (`git diff 6ca6ece6..HEAD` empty), so only shared facts moved. Checked that the headline moved by the rules' factor and direction, that no model-own judgment is anchored on a restated figure, and that no text types a figure or composition the rules changed. Engine run in a clean export of 6ca6ece6 and at HEAD. Headline before -> now: 2.718e-4 -> 2.846e-4 (+4.7%). The move is the rules': only `#cause:animal-welfare` and the global-health portfolio (+0.08%) moved, and the result is linear in them (informed_money_value 2.944 -> 3.083, moved_value +4.7%); `shifted_gain_share` 0.9707 -> 0.9704 (still below 1, as the explainer says).
Preflight: pass (no blocking problem).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text | gaps[0] ('Giving drawn out of global health') and writeups/farmed-animal-life-quality-charityevals.md lines 5 and 39 | Typed sensitivities computed before the rules: 'about 81 times this model's result at the defaults, 8 times at a 1:1,000 chicken ... 2,800 times ... 280 ... 73% ... about 1%'. The result moved +4.7% and GiveDirectly's headline +1.0% (0.5738 -> 0.5797), GiveWell's portfolio +0.08%, and the meal and chicken figures behind the other settings moved too. | engine headlines at both trees; shared rule in the proposal file named in the note. | At the defaults restate to 'about 78 times' and 'about 2,700 times' (81 x 1.010 / 1.047; 2,800 x 1.0008 / 1.047); recompute the 1:1,000-chicken and Rethink Priorities figures (8, 280, 73%, 1%) with the engine at those settings and replace them. The signs and the conclusion (loss at the defaults and at 1:1,000, a small gain at Rethink Priorities' weight) are unchanged on the moves seen. | none |


## Sources checked
| (all rows) | engine run at 6ca6ece6 and at HEAD | verified | row-by-row compare of the rows named in the scope |
| facts/sad_factors.json, facts/aim_wp.json, facts/lives.json | (shared) | read | restated values as the rules' diff shows them; their sources are the rules' own |

## Drivers
- Grants its findings change and the net giving they persuade (`giving_persuaded_share`, `p_verdict_not_worth_living`): unchanged judgments.
- The portfolio value: the one input the rules moved.

Sanity check: 2.8e-4, a research idea whose value is the money it moves; the page's text (summary and write-up) types no restated figure except the sensitivity multiples in finding 1.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0001206 → 0.00012 (−0.47%), 12 rows changed, against the tree before the rule.
