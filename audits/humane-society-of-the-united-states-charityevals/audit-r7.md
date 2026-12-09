# Audit: humane-society-of-the-united-states-charityevals, round 7 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.05518 ced/$ = 3.265e-4 years of healthy life per $1,000 (range 1.319e-4 - 9.130e-4, 0% of draws at or below zero), unchanged (the fix sets the beneficiary fields only). Composition (engine rows): owners' wellbeing ced_from_wellby 0.02870 (52.0%), the animals' own days 0.016106 (29.2%; of which ced_other 0.010669, 98.5% of it the fur farms' days: Poland about 0.0105, 19.0% of the result), rabies deaths averted ced_from_uov 0.010372 (18.8%, India).
Verdict: pass
Model-sha: a2b1b3b2b96b51303efb32292fc90543a2df1f12cbdd8ad3eef868b85dba48e4
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416`: `beneficiaries` and `beneficiaries_note` of the model, OURS entry in scripts/beneficiary-countries.ts); the split recomputed from the rows; the script's `--check`; preflight.
Previous round: round 6 finding 1 (medium, `beneficiaries` on the old composition, script not updated): resolved. USA 0.494, POL 0.220, IND 0.202, MEX 0.035, ZAF 0.021, CHL 0.014, ROU 0.014 sum to 1.000, all codes valid; the script's OURS entry now carries the same values and the same note as the model file, and `npx tsx scripts/beneficiary-countries.ts --check` no longer lists this model (it lists 25 others, none ours). The note's shares (about half owners, about a fifth rabies, about three tenths animals) match 52.0 / 18.8 / 29.2%. India: rabies 0.188 plus its share of the owners' programmes gives about 0.20, as typed; the US 0.494 is the owners' US part (about 0.42) plus the animals' US part (puppy mills, declawing, training, care), consistent. One figure is off (finding 1, low).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | data | `beneficiaries` POL (0.220), and the script's OURS entry | Poland is set from "about three quarters of the animals' share" (round 6's estimate, 74% of the pain days), but the animals' share is weighed by species: the fur farms are 98.5% of ced_other (1,904,186 of 1,933,009 days), so Poland is 0.0105 of 0.0552 = 19.0% of the result, not 22%; dogs and cats and the other non-fur animals (puppy mills, declawing, dog meat trade, training, India's and Germany's neutering) are the rest, about 0.10 in all, so the typed split puts about 3 points too much on Poland (the same 3 points missing from the US, India and the dog-meat and German stand-ins). | POL 0.19 and add the 0.03 to the non-fur animals' countries (e.g. USA 0.51, IND 0.205); same in the script and `npx tsx scripts/beneficiary-countries.ts humane-society-of-the-united-states-charityevals`. Optional: the weight is a judgment ("A judgment from the branch shares"). | none at the default view; reader-country weight shifts by about 3 points |

## Checks
- Composition words against the rows: 52.0 / 29.2 / 18.8% ("about half", "about three tenths", "about a fifth"). Holds.
- Preflight: three blocking lines (`shared-fact` neu_young_per_litter, `shared-fact` rsc_suffering_share_avoided, `gaps`), the same three as on main and in round 6; none new. audit-model: no finding.
- Value changes: none.

## Sources checked
No source or number changed; none re-fetched.

## Drivers
Unchanged: missing_data_discount, daly_per_wellby, owner_years_burdened, owner_burden_gap_sd, mobiliser_share, deaths averted per dog vaccinated, daly_per_sad, win_years_counted, chicken_vs_person; fur_pain_days_per_animal carries the Polish branch.
