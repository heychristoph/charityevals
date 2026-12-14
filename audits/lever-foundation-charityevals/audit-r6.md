# Audit: lever-foundation-charityevals, round 6 (re-verification of rules coalition-credit and pledge-cost)
Result: 1.309 ced/$ = 0.007747 years of healthy life per 1,000 dollars (range -0.03644 - 0.08197, 25% of draws at or below zero); unchanged by the fix (text only).
Verdict: pass
Model-sha: a24a2ef2e683832bc8aeafc8dc7a7c96c666e245d6f03ff4564ae01d40a47561
Rules: 0.14.0
Scope: `git show fa80b24f` (the `gaps` and `routes` entries on the cost of switching) against round 5 finding 1; the model, write-up and summary searched for any remaining "egg prices" or "not counted" wording.
Previous round: round 5 (fail: 1 medium).

Round 5 finding 1: resolved. The gap and the route are renamed "Companies' and producers' cost of switching" (`what`, `route`; actor "companies and producers"), stay left-out for those costs only, with the notes "Companies' and producers' own costs of switching are outside the credit (the mobiliser's share). The consumers' price (the resource cost of the cage-free change) is counted in the compliance rows (docs/normalization.md 2.21)." and "Outside the credit (the mobiliser's share); the consumers' price is counted in the compliance rows (docs/normalization.md 2.21)." The compliance rows exist (`egg_compliance_uov`, `prod_compliance_uov`, `compliance_uov`, `compliance_uov_per_donor_dollar`); docs section 2.21 is "Won rules: their compliance costs count"; route share 0.0 and decision left-out agree with the gap. No other text in the model or write-up says egg prices are left out or would lower the result (searched "egg price", "higher price", "prices", "cost of switching"; the one write-up hit on prices is the aquaculture line, unrelated). "would lower the result slightly" is gone, correct since the consumers' cost now lowers it explicitly.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none open) | | | | | | | |

Preflight: passes (no blocking line); lows: simulation notes on the shared cost inputs, simulation out of date.

## Drivers
Unchanged: `daly_per_sad`, `chicken_vs_person`, `sads_per_hen_year_cage_to_aviary`, `cage_free_cost_per_hen_year_eur`, `cost_price_level_lmic`, `compliance_cost_payer_multiple`, `egg_hens_per_pledge`.

Sanity check: 0.0077, 5.2x the ranked animal-welfare median, 25% of draws at or below zero; plausible for a result that carries the LMIC payers' cost.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (14 Dec 2026): gap share dropped: the grant is outside spending.programme, so coverage doesn't subtract it twice. Mechanical: headline unchanged, against origin/main.
