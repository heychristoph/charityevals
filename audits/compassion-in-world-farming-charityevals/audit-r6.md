# Audit: compassion-in-world-farming-charityevals, round 6 (re-verification of rules coalition-credit and pledge-cost)

Result: 0.003406 years of healthy life per $1,000 (0.5756 ced/$), 0.003349 -> 0.003406 (+1.7%, finding 4's side-effect fix). Composition at the defaults (net ced 0.5756): China hens and 2024 branch 0.1844 (32%), broilers 0.6434 (112%), pledges' compliance costs -0.2091 (-36%), extra emissions -0.0432 (-7.5%). Verdict: **pass** (0 high, 0 medium, 1 low).
Verdict: pass
Model-sha: 741b4f1cb3f6fc1c856a08335b13972be7865aef2c80480e32673e449e138934
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/compassion-in-world-farming-charityevals.json writeups/compassion-in-world-farming-charityevals.md`: cn_compliance_uov (merged), compliance_uov, outcome_total, sads_chicken, the se_extra_birds_share explainer, payer_consumption_hic explainer, summary, story step 4, write-up.
Previous round: round 5 (fail: 2 high, 2 medium, 2 low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text | write-up "What drives the result" | "the pledges' compliance costs take off about three eighths": the share is 36.3% of the net ced (0.2091 of 0.5756), nearer "over a third"; "about three eighths" is 37.5%. | Rows: ced_from_uov -0.2091, ced_per_donor_dollar 0.5756. | "about a third" or "more than a third". | none |

## Previous round
- Finding 1 (high, `credit` lint on cnhen_/cnbro_compliance_uov): RESOLVED. The two rows are one `cn_compliance_uov` (hens part + broilers part, each over its own total_adj / cn_evidence_adj, so cn_attribution_share reaches it once); compliance_uov = bcc + acc + cn. Preflight now passes with no blocking line. The value is unchanged (-558.5 uov = -532.9 + -25.6), compliance_uov -765.2.
- Finding 2 (medium, peer mention in payer_consumption_hic): RESOLVED (explainer now "standing in for the rich countries' shoppers (docs/normalization.md 2.21)").
- Finding 3 (medium, stale text): RESOLVED. (a) the write-up says "pledges and laws carry their compliance costs"; (b) the clause that voluntary commitments' costs are not counted is deleted; (c) the drivers paragraph now reads hens about a third (32%), broilers more than all of the net (112%), costs about three eighths (36%, see finding 1), emissions about a thirteenth (7.5%); (d) summary and story step 4 name the pledges' compliance costs. Numbers recomputed from the rows above.
- Finding 4 (low, hens' gain carried the more-birds row): RESOLVED. outcome_total and sads_chicken add cnhen_outcome x (leakage + substitution - se_extra_birds_share) back, so the hens' gain and cost (1 + spillover + leakage + substitution) have the same side effects; the extra-birds explainer says so. The result moves +1.7%, as the round said (about +2%). unmodelled_benefits_adj = spillover + extra birds, checked.
- Finding 5 (low, broiler cost without the more-birds row): left, now stated in the se_extra_birds_share explainer.

## Checks
- `npx tsx scripts/preflight.ts compassion-in-world-farming-charityevals`: passes; low: distributions.json out of date.
- The merged row's formula is the sum of the two earlier formulas term by term (diff read), including the (1 + spillover + leakage + substitution) factor on the hens and (1 + spillover) on the broilers.
- No new high or medium introduced.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
