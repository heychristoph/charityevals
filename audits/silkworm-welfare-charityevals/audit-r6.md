# Audit: silkworm-welfare-charityevals, round 6 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.003403 years of healthy life per $1,000 (range 0.000 – 0.02735; 18% of draws at zero or below), before 0.003184 (+6.9%). 0.5751 chicken pain days a dollar: rearers' extra income 0.5512, silkworms 0.0239 (4.2% of the result, before 2.0%). Verdict: pass.
Verdict: pass
Model-sha: 787a39434bcbed5376ba335abe80975bc256763f93be50463585fd0514446f69
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 (2026 SADs restatement, chicken slider re-anchored 0.0023237 to 0.0051832, replaced meal rebuilt) and broiler-breeders (Better Chicken Commitment 0.64 to 0.76) as they reach this model, plus the model's own text and judgments that type a figure those rules changed. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | gaps ('How much silk and how many silkworms the practices lead to') and writeups line 52 | 'nothing at the default weights (where the silkworm side is well under 0.01% of the result)' and 'at most about half the silkworm side either way, which is nothing at the default weights': the silkworm side is 4.2% of the result (2.0% before), so the unmodelled offsetting effects are up to about 2% of the result, not nothing. The 0.01% figure did not match the model before the rules either. | Engine rows: silkworm_share_of_result 0.0199 to 0.0415. | Replace 'nothing at the default weights (where the silkworm side is well under 0.01% of the result)' with 'about 2% of the result at the default weights (the silkworm side is about 4% of it)'; in the write-up, 'which is nothing at the default weights' becomes 'which is about 2% of the result at the default weights'. | none |
| 2 | low | presentation | model summary and writeups summary | 'with Rethink Priorities' weight for a chicken it is about a seventh': at a chicken weight of 0.332 the silkworm side is about 73% of the result (silkworm 0.0239 against rearers 0.0086), the same before the rules (74%). Probably from an earlier state; unchanged by sads-v2. | Engine rows with chicken_vs_person = 0.332. | Replace 'about a seventh' with 'about three quarters'. | none |
| 3 | low | mechanical | audit-model | 'spread' medium (564238x) and the preflight 'routes' blocking line are pre-existing and identical on main. | preflight, audit-model | none | none |

Checks
- **The move is the rule's**: rearer_uov_per_dollar +4.5% (money conversion), ced_from_uov 1.176 to 0.551 (people divided by the 2.2x slider), silkworm ced unchanged (2026 SADs); silkworm_share 2.0% to 4.2% (x2.09). Headline +6.9%: the rearers' income side (96%) is flat in years, the silkworm side rises 2.2x. As the rules say.
- **Model-own constants**: none on the old basis.
- **Text**: lows above; the summary's 'tiny' still holds.
- **Preflight**: one blocking line, 'routes', identical on main; no new blocking line.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped. |

## Drivers
Not re-assessed. Disease prevented beyond what farms do, and the rearers' share of the extra cocoons' value; the silkworm side is about 4% at the defaults.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
