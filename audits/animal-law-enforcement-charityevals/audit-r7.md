# Audit: animal-law-enforcement-charityevals, round 7 (re-verification of rules sads-v2 and broiler-breeders)
Result: -2.450e-5 years of healthy life per $1,000 (range -0.004876 – 0.001976 as the page shows it; 91% of draws at zero or below), unchanged by the fix (text only). Composition: pigs' suffering spared +0.2025 chicken pain days per dollar, farms' compliance cost and State inspections -0.2066 (1.02 times the gain).
Verdict: pass
Model-sha: 9e164dc7a9b421d49ad3f6ca542552a4e58c449ea8a98a5057c3801e053205e3
Rules: 0.11.1
Scope: round 6's medium and two lows and the fix commit df130819 (`git diff 38123601..df130819`: model summary and the `steps` text; write-up summary, "What drives the result", "Where we differ", "The cost per pig"). Numbers the fixer typed checked against the engine's rows and `scripts/audit-model.ts`; preflight run.
Previous round: round 6, finding 1 (medium, text said the costs outweigh the pig's gain thousands of times, every draw at or below zero): resolved; each replacement round 6 gave is in place, and the `steps` text of the model ("far larger" -> "about as large as the pig's gain") was fixed too. Finding 2 (low, import "below zero too"): resolved ("close to zero or below"). Finding 3 (low, generated/ out of date): the builder's, not re-opened.

## Checks
- **Numbers typed by the fixer.** ced_pig 0.20248, ced_from_uov -0.20662: ratio 1.020 ("1.02 times", "within 2% of each other"); "0.20" and "0.21" chicken pain days a dollar match. The result -0.00414 ced/$ is 2.0% of the cost term: a pig's welfare range 2% higher (0.2025 x 1.02 = 0.2066) or the cost per pig about 2% lower turns the sign (the State's inspections, about a thirtieth of the cost term, do not scale with it, so 2.1%). 91% of draws at or below zero and 9% above: audit-model's 91%; "a fifth because the charity closes, most of the rest because the cases do not win" is unchanged. At the low cost per pig (EUR 9) the tornado gives +6.98e-4 per $1,000 (positive); at EUR 32, -4.9e-4.
- **"About 3 days of disabling pain (2.4 + 1.3 - 0.5)"**: `value_per_unit_year` = sads_docking_averted + sads_measures_gain - sads_tail_biting_added = 2.4 + 1.3 - 0.5 = 3.2 (facts/sad_factors.json best values), so "about 3" holds.
- **Text left on the old basis**: grep for "thousand", "far larger", "net harm", "far beyond" finds only unrelated uses (outside counsel "beyond", a history line).
- **Preflight:** one blocking line, `routes` (no routes list), identical on main (6ca6ece6) per round 6, outside these rules' scope; lows only otherwise. audit-model: one medium (`spread`, the model's own ranges span 84,185x), pre-existing; the summary says the result is mostly uncertainty.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none open from the rules) | | | | | | |

## Sources checked
No source changed; none re-fetched.

## Drivers
The result is the small difference of two terms near 0.2 chicken pain days a dollar: the pig's welfare range, the docking and enrichment figures, the cost per pig and the cost multiple each move it through zero (tornado).
