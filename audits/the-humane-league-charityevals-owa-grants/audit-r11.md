# Audit: the-humane-league-charityevals-owa-grants, round 11 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.8479 ced/$ = 0.005017 years of healthy life per 1,000 dollars, unchanged from round 10 (the fix sets the beneficiary fields only). Composition from the rows (chicken-equivalent days by branch, 2024-basis rows over 0.4640 and 2025-basis rows over 0.3473): the UK grant's branches 88.4% (supermarket space commitments 69.3%, ban's judicial review 10.9%, cage-free switches 5.5%, cage ban 2.6%), the Open Wing Alliance grants abroad 11.4% (new policies 8.2%, accountability 2.6%, broiler 0.6%), the US policy grants 0.2%.
Verdict: pass
Model-sha: a44c25fcf560edc7d7964aacf68d67341091bff0c3f9b341ac05fa5ea3d1e8eb
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416`: `beneficiaries` and `beneficiaries_note` in the model, the OURS entry in scripts/beneficiary-countries.ts), each share recomputed from the engine's branch rows; the write-up's "about three fifths" checked against them; preflight.
Previous round: round 10 finding 2 (low, weights not updated to the note, script held the old note): resolved. GBR 0.887, USA 0.002, GHA 0.033, BRA 0.029, POL 0.028, IDN 0.010, EGY 0.006, IND 0.005 sum to 1.000; the model file and the script now agree (`--check` does not list this model); the note says 89% UK, under 1% US, 11% abroad. My recomputation gives UK 88.4%, abroad 11.4%, US 0.2%: the typed 88.7 / 11.1 / 0.2 differ by under 0.4 points and the note's rounded "89%" is within the method's rounding; no finding. The regions split the 0.111 abroad by Schedule F's shares (Sub-Saharan Africa 30%, South America 26%, Europe 25%, East Asia 9%, Middle East and North Africa 6%, South Asia 4%): 0.0333 / 0.0289 / 0.0278 / 0.0100 / 0.0067 / 0.0044, matching the typed 0.033 / 0.029 / 0.028 / 0.010 / 0.006 / 0.005 (one rounds down). Round 10 finding 1 (low, "about three fifths"): NOT fixed, see below.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | write-up 'What drives the result' (line 28: "The UK space commitments are about three fifths of the result") | The UK space commitments (ukbcc) are 69.3% of the result by chicken-equivalent days (2.308m of 3.420m raw SADs, 67.5%, before the species conversion that gives the 2025-basis rows their weight), about seven tenths, not three fifths. Left open from round 10. | "about seven tenths of the result". | none (text) |

## Checks
- Compliance costs: ced_from_uov -0.002726, 0.3% of the result, as round 10.
- Preflight: passes, no blocking line (low: simulation out of date). audit-model: no medium or high.
- Value changes: none.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to the fix. |

## Drivers
Unchanged from round 10.

Re-stamped (9 Dec 2026), rule coalition-credit: groups that claim the same outcome read one split of it (Brazil's school meals, US institutional meals, Tesco's shrimp stunning, US cage-free pledges), and the cage-free counterfactuals are one value each (state-law share at the pledge stage, 0.2 for accountability). Mechanical: headline 0.005017 → 0.004987 (−0.60%), 31 rows changed, against the tree before the rule.
