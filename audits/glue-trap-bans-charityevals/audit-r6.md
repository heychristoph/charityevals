# Audit: glue-trap-bans-charityevals, round 6 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.02039 ced/$ = 1.207e-4 years of healthy life per 1,000 dollars (engine 0.00012066), unchanged from round 5: the fix is text only.
Verdict: pass
Model-sha: 1a30b25722d62d28a40b3569abf63a30b77e3bbc2f09278517871c4a81b89d2e
Rules: 0.11.1
Scope: the fix commit df130819 (`git diff 38123601..df130819`: summary and gaps[0] note of the model; the write-up's opening paragraph and 'Costs to those who comply' bullet).
Previous round: round 5 finding 1 (medium, break-even typed at the old slider): resolved. Recomputed from the engine: ban 1.276 and business 1.623 SADs a rodent x slider 0.0051832 (1/193) x daly_per_sad 0.0011416 = 7.6e-6 and 9.6e-6 healthy years; against the text's own dollar (1.46e-5 healthy years) that is 52 and 66 cents: 'about 50 cents' for the ban and 'about 65 cents' for a business's switch match. '1/193' replaces '1/10,000'. At Rethink Priorities' chicken weight (0.332 of a person, the animal-view preset's value) the same sum gives 1.276 x 0.332 x 0.0011416 / 1.46e-5 = $33 and $42: 'about thirty' and 'about forty' match. The model summary, gaps[0] note, write-up opening and bullet are consistent (50 cents); no 'a cent' or 1/10,000 remains.

No open finding. The fixer's cents are typed text, not rows (round 5 suggested rendering them from a row, a nicety for the builder: low).

## Checks
- Preflight: one blocking line, `routes` list missing, pre-existing and identical on main 6ca6ece6 (model body unchanged); no new line.
- No value changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to the fix. |

## Drivers
Unchanged from round 5.
