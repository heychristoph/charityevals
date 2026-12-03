# Audit: open-farm-monitoring-data-charityevals, round 6
Result: 0.4987 ced/$ = 5.694e-5 years of healthy life per 1,000 dollars (range 0.000 – 0.001149, 68% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×0.29). Verdict: pass.
Model-sha: 8bfec7782b21c2c963b341555a746fc557dbb36525451f679be4b5460cee3e27
Rules: 0.7.1
Scope: a scoped verification round on the strongest model (the fix adds a branch to the result): round 5's high and medium, the changes made for them, and any new high or medium those changes introduced. Changed since round 5: a third branch for an EU rule (eu_chickens_per_year, eu_poland_chickens, eu_other_scored_chickens, eu_units, eu_animals_affected, eu_years_until_effect, eu_discounted_years, eu_p_success, eu_attribution_share_shared, eu_attribution_share, eu_implementation_adj, eu_total_adj, eu_outcome); outcome_total now (buyer + rule + EU) × (1 + catch-all); unmodelled_benefits_adj 0.28 → 0.12 (−0.02 to 0.40), its EU part moved out; rule_p_success's explainer now builds 8% from a base rate and a lift; rule_implementation_adj's explainer carries the Danish-paw-payment point (round 5 low 3); routes, gaps, summary and write-up. The buyer branch, the French rule branch's other rows, budget and success step are unchanged and not re-audited.
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: open-farm-monitoring-data-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_severe_footpad_lesion_averted: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round:
- 1 (high, EU route mis-sized in the catch-all): **resolved**. It is its own branch on the French rule's per-bird chain, and the catch-all no longer carries it. At the defaults: buyers 352,674 SADs, French rule 485,050, EU rule 160,658 (16% of the branches; routes give 14% of the total after the +12% catch-all). eu_units = (6.5bn − 1.233bn − 0.727bn − 1.3bn) × 0.79 × 0.6 = 1.536bn. Against the French rule, the EU branch has 6.4× the birds × 0.75 the chance × a tenth of the share × 0.75 the delivery × 0.92 for the longer wait, so a third of the French rule branch. The arithmetic reproduces.
- 2 (medium, rule_p_success without a base rate): **resolved**. The explainer now states the base rate (2 of 27 member states in about twenty years, about 2% per state per five years) and the lift (a serious attempt about 15% likely × about 40% success, anchored on glue-trap-bans' 5 successes in 8 attempts and cut for a rule producers resist): 2% + 6% ≈ 8%, range 2% to 20%. The step is stated and the 8% follows from it.

New branch, checked for double counting and inflation. No flock is counted twice: France, Poland and the four states already scoring are taken out, and the EU branch leaves out the French flocks an EU rule would also cover, a small understatement. The French rule and an EU rule are separate single events. The EU branch's credit (3% × mobiliser_share), delivery (60%) and chance (6% = 0.35 × 0.5 × 0.35, each step reasoned from the Commission's untabled 2023 revision, the transport proposal's pace and EFSA 2023) are all below the French branch's. No parameter of the older branches was raised. The result moved from 5.460e-5 to 5.694e-5 (×1.04): +16% from the EU branch, less the EU part taken out of the catch-all. The summary ("a smaller chance and share that the EU does"; "most draws are zero", 68%) and the write-up's EU paragraph match the model.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | eu_other_scored_chickens | The 1.3 billion for Germany, the Netherlands, Denmark and Sweden is "as recalled, not fetched" and filed as a judgment. Eurostat's 2023 slaughter counts confirm it: Germany 631.5 million, the Netherlands 509.3 million, Denmark 102.7 million, Sweden 106.3 million, 1.350 billion together. | Eurostat apro_mt_pann, meat B7100 (chicken), SLAUGHT, THS_HD, 2023 (API, fetched 2026-12-03): DK 102,739; DE 631,516; NL 509,315; SE 106,311 thousand heads. | Cite Eurostat apro_mt_pann (2023, thousand heads) with the four figures, set the row to 1.35 billion (1.3 to 1.4 billion), kind observed. | ×0.998 (5.694e-5 → 5.680e-5, scratch run) |
| 2 | low | source | rule_p_success explainer | "5 successes in 8 attempts before 2020 for bans with a sponsor in government": the glue-trap model gives 5 in 8 attempts before 2020 (Ambitious Impact's base rate) without that qualifier. The sponsor point there is about England, Wales and Scotland after 2020. | models/animal-welfare/glue-trap-bans-charityevals.json p_success explainer. | Drop "with a sponsor in government", or cite where the 8 attempts are described that way. | None |
| 3 | low | plausibility | eu_years_until_effect | 7 years (5 to 10) is near the earliest the chance's own steps allow: up to 3 years to table, 2 to 3 to adopt, then the member states' transposition (the 2007 Broiler Directive gave three years). | eu_p_success explainer; Directive 2007/43/EC. | Best 8 or 9 years, the range 6 to 12, or say why application could come faster. | ×0.99 at 9 (6–12) (5.624e-5, scratch run) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| eu_chickens_per_year | https://www.humaneworld.org/sites/default/files/docs/250225_PeckingOrder24_PL_eng.pdf | verified | "More than 6.4 billion chickens, commonly known as 'broiler chickens', were slaughtered in the European Union in 2023" (FAOSTAT, accessed December 20, 2024, notes 1–2). |
| eu_poland_chickens, chickens_per_year | same | verified | "Poland ranked first, about 1.233 billion chickens, followed by France with 726.8 million and Spain with 710.5 million" (FAOSTAT, note 19). |
| eu_other_scored_chickens | https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_mt_pann (meat B7100, 2023) | verified (by a second source; the row cites none) | 1.350 billion; low 1. FAOSTAT's own API needs a token (HTTP 401), so FAOSTAT was not fetched directly. |
| eu_p_success, rule_p_success | https://doi.org/10.2903/j.efsa.2023.7788 | verified in round 5 | The abstract's footpad-dermatitis indicator. |

## Routes
My list from round 5 (made from the source page, "Steer towards centralization of farm data", and the lenses before reading `routes`), with the statuses now:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Retailers' purchasing agreements use the data | ~32% | modelled | modelled |
| France's official controls use the data | ~43% | modelled | modelled (base rate now stated) |
| Rules elsewhere in the EU | ~14% | modelled (EU branch) | **resolved**; import rules left out, small |
| Certifications and pledge checks | ~5% | catch-all | holds |
| Data trusts or fees | not a route | ruled out | holds |
| Slaughter camera aggregation | the means of the branches | modelled | holds |
| Researchers find risk factors | small, later | left-out | holds |
| Public and media benchmarks; funders and campaigners | ~1–3% | catch-all | holds |
| Farmers outside the branches benchmark for productivity | small | catch-all (with other buyers) | holds (round 5 low 5 done) |
| AI training data; lock-in | later | left-out | holds |
| Other indicators (DOA, injuries) | inside | ruled out (inside) | holds |
| Harm: welfare-washing, producers resisting | ~−2% | catch-all | holds |
| Harm: costs change birds raised | ~0 | modelled side effect, on all three branches | holds |
| Versions: pigs, another country, a data trust | smaller | ruled out | holds |

Counted twice: no (above). Ceiling: the three branches reach 54M, 168M and about 1.1bn birds a year before the chances, against 6.5bn EU chickens, which is plausible for the stated chances. Steelman inflation: none. Harms got the same search as before.

## Drivers
1. $chicken_vs_person (shared). 2. $mobiliser_share (shared). 3. $win_years_counted (shared). 4. @sad_factors.sads_per_severe_footpad_lesion_averted (shared fact). 5. $daly_per_sad and $missing_data_discount (shared). Then rule_p_success (judgment, anchored), baseline_severe_share, evidence_adj, rule_attribution_share_shared, denmark_relative_fall.
audit-model's medium "spread 15,880×" is real uncertainty from three stacked single events and wide judgments, and the summary says most draws are zero and the rest span more than a hundredfold. Not a finding.
What would most improve the model: a French base rate for footpad scoring outside the large groups (rule_share_not_yet_compliant), and Eurostat's counts cited for the states already scoring.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (Eurostat figure cited, ×0.998; wording). Mechanical: headline 0.00005694 → 0.0000568 (−0.25%), 10 rows changed, against HEAD~1.
