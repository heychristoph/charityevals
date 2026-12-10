# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 9 (re-verification of rules coalition-credit and pledge-cost)

Result: 0.001823 years of healthy life per $1,000 (0.3081 ced/$; check.ts prints 0.0018), unchanged by the fix (one explainer). Verdict: **pass** (0 high, 0 medium, 1 low).
Verdict: pass
Model-sha: 1d7df21b6a7b83a479d9aca600a02cfce14b75422b63f01d9fa767f38e70e442
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/humane-society-of-the-united-states-charityevals-plant-based.json writeups/humane-society-of-the-united-states-charityevals-plant-based.md scripts/beneficiary-countries.ts`: the intl_brazil_share explainer only (the script diff touches other models' rows).
Previous round: round 8 (pass: 0 high, 0 medium, 1 low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text | intl_brazil_share explainer | Round 8's low (the sentence read as a contradiction) is resolved in wording, but the figure it ties to is still off: the explainer says the 2.3 million meals abroad are 1.6% of the model's SADs "hence the beneficiaries field's about 1% of the result in Brazil"; a fifth of 1.6% is 0.3%, not 1%. The beneficiaries note (scripts/beneficiary-countries.ts: BRA 0.01, IND, ZAF, CAN, GBR 0.005 each, 3% abroad) is a coarse judgment, preexisting. | Rows (intl_meals_committed 2.3M against us_meals_committed 160.6M; outcome 8.636e5 SADs); scripts/beneficiary-countries.ts line 247. | Say "(about 0.3% of the result in Brazil, which the beneficiaries field rounds to 1%)", or set BRA 0.003 and the rest abroad 0.0035 each in the script. | none |

## Previous round
- Finding 1 (low, intl_brazil_share explainer): reworded, see finding 1; no effect on any number.

## Checks
- The model's rows are unchanged since round 8 apart from this explainer; check.ts 0.308 ced/$, 0.0018 years/$1k.
- Preflight: five blocking lines (four shared-fact lines, `gaps`), the same five main shows; low: distributions.json out of date. No new line.
- No new high or medium introduced.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.001966 → 0.0111 (+4.6e+2%), 5 rows changed, against 95314ddc.
