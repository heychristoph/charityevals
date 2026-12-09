# Audit: compassion-in-world-farming-charityevals-other, round 8 (re-verification of rules coalition-credit and pledge-cost)

Result: 0.00009511 years of healthy life per $1,000 (0.016074 ced/$), unchanged by the fix (the two rows merged, same value: bb_compliance_uov -7.758 uov = -4.44 + -3.32; compliance_uov -11.97). Verdict: **pass** (0 high, 0 medium, 0 low).
Verdict: pass
Model-sha: 53eb551ed677ced1c9908298932528892b59b501dc3b146ec4b7ea47cfd23871
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/compassion-in-world-farming-charityevals-other.json writeups/compassion-in-world-farming-charityevals-other.md`: bb_compliance_uov (merged), compliance_uov, summary, the finance bullet and drivers paragraph and the farmland share in the write-up.
Previous round: round 7 (fail: 2 high, 3 low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | - | - | - | No open finding. | - | - | - |

## Previous round
- Findings 1 and 2 (high, `credit` lint on bb_hen_ and bb_broiler_compliance_uov): RESOLVED. One row `bb_compliance_uov` (hens part + broilers part over bb_total_adj / bb_evidence_adj; the prefix `bb_` finds bb_attribution_share), compliance_uov points at it. Preflight passes with no blocking line. Value unchanged.
- Finding 3 (low, summary and finance bullet): RESOLVED. Summary: "for laws and the finance branch's pledges, their cost (for laws, also their chance)"; the finance bullet ends "less the cost of keeping the hens cage-free and the broilers at lower density (docs/normalization.md 2.21)"; "about half" -> "more than half" (the branch is about 57% net, as round 7 computed; unchanged rows).
- Finding 4 (low, explainer on side effects): RESOLVED ("The branch has no side effects of its own; the five companies' payers are valued at the UK stand-in.").
- Finding 5 (low, farmland share): RESOLVED ("about 2.5%": ced_from_existence 0.0003966 of 0.016074 = 2.47%).

## Checks
- Preflight: passes; low: distributions.json out of date.
- The merged formula equals the two earlier formulas summed; no leakage or substitution added (the brief lists none for this model).
- No new high or medium introduced.
