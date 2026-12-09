# Audit: agi-animal-welfare-forecasting-charityevals, round 13 (re-verification of rules sads-v2 and broiler-breeders)
Result: 4.806e-5 uov/$ = 9.411e-4 years of healthy life per $1,000 (range -5.661e-4 – 0.009546, 13% of draws at or below zero, as audit-model prints them); unchanged by the fix (text and route shares only). Composition at the defaults, in units of value before the success step: spending its work changes and keeps in animal work +105.5 (92.7 with no side effects), money moved to general AI-safety work +11.1, money AI-safety funders move to animal work -14.2; sum +102.4, x the success step 0.812 = +83.1.
Verdict: pass
Model-sha: 6e4ee7e98f68a475f6dc9a6db27d0cbdb9b174a29b509204279516ab06e206b9
Rules: 0.11.1
Scope: round 12's one medium and the fix commit df130819 (`git diff 38123601..df130819` on the model file and write-up: summary, three route shares, two route notes, write-up table, line 65, line 73). Numbers the fixer typed checked against `npx tsx scripts/audit-model.ts` and the composition of round 12; preflight run.
Previous round: round 12, finding 1 (medium, sign and sizes typed from an older valuation): resolved. The summary now says the harm is about a seventh of the gain, the result positive, turning negative at about eight times the outside share or at a high shared chance of an AI catastrophe; routes read +93 (+105 with side effects), -14, "about twice an animal-welfare dollar", "about a seventh of the gains", `share` 0.81 / 0.11 / 0.085; the write-up table and lines 65 and 73 agree.

## Checks
- **Numbers typed by the fixer against the rows.** Gains +105.5 against harm -14.2: 7.4 times ("about seven times"), harm 13% of the gain ("about a seventh"). Shares 105.5 / 14.2 / 11.1 of 130.8 = 0.81 / 0.11 / 0.085, as typed; "+93 before side effects (+105 with)" matches 92.7 / 105.5. The harm scales linearly with the outside share: it equals the gains at 14.2 k = 105.5 + 11.1, k = 8.2, so "about eight times the outside share (about 8%)" from the 1% default holds. At `ai_catastrophe_chance` 0.5 the tornado gives -8.4e-5 (negative), so "or at a high shared chance of an AI catastrophe" holds. 13% of draws at or below zero (the write-up's figure) is audit-model's.
- **Ordinary dollar "about twice an animal-welfare dollar"**: 0.001777 against 0.000838 (2.1 times), from round 12's reading of the live cause rows; the model is otherwise unchanged, so the result is the same as in round 12.
- **Composition words.** "most draws are positive" (87%) matches the 13%. No remaining text in the model or write-up types the old sign (grep for "twice the gains", "negative", "half the outside share").
- **Preflight:** passes; one low (generated/distributions.json out of date), as on main.
- **audit-model:** no finding.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none open) | | | | | | |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
`ai_catastrophe_chance` (0.0038 – 0.5: 0.001046 to -8.4e-5), mobiliser_share, missing_data_discount, share_changed, daly_per_sad, win_years_counted.
