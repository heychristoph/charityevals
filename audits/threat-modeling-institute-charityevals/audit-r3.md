# Audit: threat-modeling-institute-charityevals, round 3
Result: 2.646e-4 daly/$ = 0.2646 years of healthy life per 1,000 dollars (range 0.000–2.420, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.468 (×0.1803). Verdict: pass.
Model-sha: 036d562a79c30973b094d523537367015ab3226634db89a3dff5a8bb25bb909c
Rules: 0.7.1
Scope: unchanged programme (in-house threat models of the seven named threats plus a clearing house, London, $4.93M over five years). This round audits the route audit's changes (diff against HEAD): `unmodelled_benefits_adj` {0, 0.1, 0.3} → {0.03, 0.25, 0.75} (funders and researchers retargeting AI-safety money, +14%), `routes`, `gaps` and the write-up. The source page (coefficientgiving.org/tailwind/initiatives/) returns 403 to scripts (checked today); read from the write-up's quotes and inventory/ideas-2026-11.md line 151.
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: threat-modeling-institute-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 2 passed with no open high or medium.

Result path: round 2's 0.2352 → 0.2646 (+12.5%), from the benefits share.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization (wording) | unmodelled_benefits_adj (informed money, +14%) | The route is valued "at the site's AI-safety dollar", which no row or shared figure names, so the +14% can't be reproduced from the model. Valuing the gain against money already in AI safety (not the ordinary-charity prior of normalization.md 2.8) is the right nested counterfactual (impact-routes.md section 4), and as a catch-all under a fifth it doesn't need the shared `informed_money_value` chain; but the figure it uses should be named. | Explainer and route note. | Name the value used (for example "the median of the site's ranked catastrophic-risk models per dollar, #cause:catastrophic-risk, 1.47 years per $1,000") and show the line: $9M × 20% × that value × 0.3 × 0.5 × success, against the modelled result. If it grows past a fifth, make it the family's informed-money branch with `shifted_dollar_value`. | 0 |
| 2 | low | routes | routes "EU AI Office guidance" | Left out at +10% by the family's policy calibration with no anchored chance: allowed. The calibration numbers (10% of the budget, a 0.25 chance, a 2× multiple, 0.6) are in the note only. | Route note. | Keep; add the same line to the gap note so the page shows it. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (funding scale) | https://80000hours.org/career-reviews/ai-safety-grantmaking/ | verified | "In 2025, a single funder, Coefficient Giving, gave over $400 million. In 2026, it plans to spend over $1 billion" |
| unmodelled_benefits_adj (0.5% of allocations changed, 20% within-field gain) | none | judgment, no anchor | Stated as such; range 3% to 75%. |
| idea source | https://coefficientgiving.org/tailwind/initiatives/ | unreachable | 403 to scripts; inventory line 151 and the write-up's quotes used. |

## Routes
My list, from the source (careful models of how catastrophes from AI could happen across seven named threats, and a clearing house that peer-reviews, synthesises and communicates the field's threat models to governments and companies) and the lenses, before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Labs and AI security institutes set tests and safeguards from reviewed misuse threat models (cyber, bio) | most of the value (misuse cut) | modelled | modelled |
| Policy-facing bio synthesis informs pandemic policy | about 15% | modelled (bio branch) | modelled |
| In-house loss-of-control and power threat models shape frameworks | about 5% of the AI branch | modelled | modelled |
| Funders and researchers retarget agendas and grants | +10% to +20% | catch-all +14% | catch-all (finding 1 on wording) |
| A regulator adopts canonical threat models (EU AI Office guidance) | +10% | left-out | gap, reason holds |
| Better threat-modelling practice; harms short of catastrophe | +10% | catch-all | catch-all |
| Staff who go on to other AI-safety jobs | +50% at the model's misuse-heavy cut, +4% at a misalignment cut | left-out, pending the family proposal | allowed by "one consistent way"; see the proposal note |
| Harms: threat models as a to-do list for attackers; modest threat models used to argue racing is safe | −3% to −5% | −2.5% and −1% | catch-alls |
| Overlap with a living-review idea | ideas not netted | left-out | reason holds |
| Version: in-house only | about a tenth per dollar | ruled-out | reason holds |

Counted twice: the clearing house's misuse share and the in-house share split the spending; the funders' route counts the money changed once, not the researchers' time too. No double count found. Harms searched like gains.

## Drivers
ai_catastrophe_chance (slider), @catastrophe.ai_misuse_catastrophe_cut_per_million (shared), mobiliser_share, win_years_counted, missing_data_discount (sliders); own judgments research_uptake_adj, cf_clearing_misuse, attr_clearing, inhouse_share. Unchanged from round 2 apart from the benefits share.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against HEAD.
