# Audit: the-humane-league-charityevals-owa-grants, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.8479 ced/$ = 0.005017 years of healthy life per 1,000 dollars (cause median 0.001494), unchanged from round 9: the fix is text only. Composition from the rows (chicken-equivalent days by branch, 2025-basis rows at their own conversion): UK grant 88%, Open Wing Alliance grants abroad 11%, US policy grants 0.2%; supermarket space commitments 69%; compliance costs -0.3%.
Verdict: pass
Model-sha: 8c5af21555dc110935dd767a84b544d96b3593a14f513c7701c4ef1b2d63c95b
Rules: 0.11.1
Scope: the fix commit df130819 (`git diff 38123601..df130819`: summary, beneficiaries_note, apalocal_meal_mix explainer, write-up 'What drives the result').
Previous round: round 9 finding 1 (medium, compliance costs said to outweigh the gain): resolved. Summary now says the costs are small next to the gain, 'about an eighth of the UK ban's and a twenty-fifth of the US laws', 0.3% of the result in all': engine ced_from_uov -0.002727 of 0.8479 (0.3%); UK ban compliance 0.0027 against gain 87,431 SADs x 2.555e-7 = 0.0223 (12%); US laws -7.6e-5 against 0.0018 (4%). The 'biggest uncertainties' no longer list the costs; the write-up drops them from the drivers. Finding 2 (low, beneficiaries_note): text updated (see finding 1 below). Finding 3 (low, meal explainer): done.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | write-up 'What drives the result' ('about three fifths of the result') | The UK space commitments are 69% of the result (ukbcc 2.308m of the 2025-basis branches at the broiler conversion), about seven tenths, not three fifths (61% is their share of the raw SADs before the species conversion). | 'about seven tenths of the result'. | none (text) |
| 2 | low | data | `beneficiaries` and `beneficiaries_note`; scripts/beneficiary-countries.ts line 201 | The note now says 89% UK, under 1% US, 11% abroad, but the weights are unchanged (GBR 0.865, USA 0.014, regions 0.121) and the script that generates both still holds the old note; a rerun would overwrite the note. | Set GBR 0.887, USA 0.002, GHA 0.033, BRA 0.029, POL 0.028, IDN 0.010, EGY 0.006, IND 0.005 (sum 1.000) in the model and the script, with the note's wording. | negligible (distance weight only) |

## Checks
- Preflight: passes, no blocking line (low: simulation out of date).
- audit-model: no medium or high.
- No value changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to the fix. |

## Drivers
Unchanged from round 9.
