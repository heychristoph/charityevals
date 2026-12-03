# Audit: ai-incident-investigations-charityevals, round 3
Result: 2.493e-4 daly/$ = 0.2493 years of healthy life per 1,000 dollars (range 0.000–2.664, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 1.468 (×0.1698). Verdict: pass.
Model-sha: 6d353ce2a3155a59003c4570822a44341e385dcfd417ee1713197bc487fc4685
Rules: 0.7.1
Scope: unchanged programme (a small US team investigating AI incidents once public; $4.29M over five years). This round audits the route audit's changes (diff against HEAD): `unmodelled_benefits_adj` {0, 0.1, 0.3} → {0.05, 0.27, 0.75} (an official AI incident investigator, +20%, replacing the 3% for investigators trained for such a body; smaller incidents and the non-catastrophe quarter 7%), `speedup_harm_share` −2% → −5% (labs disclosing less to a public referee, −3%), `routes`, `gaps` and the write-up. The source page (coefficientgiving.org/tailwind/initiatives/) returns 403 to scripts (checked today); read from the write-up's quotes and inventory/ideas-2026-11.md line 148.
Preflight: pass (no blocking line). Output:
```
low lint range ai_smaller_per_year: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range ai_smaller_deaths: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range bio_cost_share: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range nuclear_smaller_per_year: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range nuclear_smaller_deaths: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range nuclear_cost_share: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range climate_cost_share: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range pol_cost_share: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range pol_wins: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range fb_cost_share: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low lint range fb_people: estimate with no range: If the source gives a confidence interval or the estimate is uncertain, give it as low/high.
low generated generated/distributions.json: ai-incident-investigations-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The eleven range lows are the template's zero-share placeholder rows, as in round 2 (no range on a remainder or an unused zero: waived, checked).
Previous round: round 2 passed with no open high or medium.

Result path: round 2's 0.220 → 0.2493 (+13%), from the benefits and harm shares.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | unmodelled_benefits_adj (official investigator, +20%) | The arithmetic checks: 0.05 × $10M × 4 × 0.75 × 0.5 × 0.2 × 0.3 = $0.045M against the field branch's $2.99M × 0.75 × 0.4 × 0.24 = $0.215M, 21%. An institution launched is what the family's policy branch is for ("Specific outcomes (a treaty, law, standard, institution launched) go in the policy branch"); as a catch-all at 12% of the total it is allowed, but its chance (0.05) and body size ($10M) have no anchor. | Engine values; families/catastrophic-risk.md. | Keep as a catch-all; when a bill or agency proposal names an AI incident body, move it to the policy branch (pol_wins, pol_p_success single_event, pol_relative_cut calibrated as the family says). Cite one proposal for the size if one exists (e.g. a draft bill's appropriation). | 0 |
| 2 | low | routes | speedup_harm_share (chilling disclosure, −3%) | The harm sits in speedup_harm_share, whose template wording is speeding capabilities; labs disclosing less is closer to an information loss on the main route. | Template explainer. | Either move the −3% to a negative part of unmodelled_benefits_adj (the main route's value lost) or add "and harms that weaken the main route" to the explainer. Sign and size unchanged. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (official investigator: chance, body size) | none | judgment, no anchor | Stated as such; NTSB budget given as context only. |
| speedup_harm_share (−3%) | none | judgment, no anchor | Stated as such. |
| idea source | https://coefficientgiving.org/tailwind/initiatives/ | unreachable | 403 to scripts; inventory line 148 and the write-up's quotes used. |

## Routes
My list, from the source (a small independent team that investigates serious AI incidents as they become public and publishes what happened, why and how serious, "as a referee"; NTSB analogy) and the lenses, before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Developers and governments close holes after credible accounts of misuse incidents | most of the value (misuse cut) | modelled | modelled |
| Labs secure sandboxes and change evaluations after rogue-agent incidents | about 9% | modelled | modelled |
| A government sets up an official investigator on the team's methods and people | +10% to +25% | catch-all +20% | catch-all (finding 1) |
| Incident-reporting rules use the team's judgments | +3% | left-out, counted with the investigator once | reason holds |
| Insurers and courts use findings on liability | +2% | left-out | gap |
| Calibrated responses (a minor incident not read as a disaster) | same change | ruled-out | reason holds |
| Smaller incidents and everyday harms | +7% | catch-all | catch-all |
| Staff who go on to other AI-safety jobs | +35% at the model's cut | left-out, pending the family proposal | allowed by "one consistent way"; the 3% for trained investigators moved into the official-investigator route, so no double count |
| Harms: dramatic reports advertise capabilities; exploit chains teach attackers; labs disclose less; legal risk from naming companies | −8% to −12% | −2%, −3%, −3%; legal risk a gap | catch-alls |
| Version: detection and investigation in one team | split budgets, no gain | ruled-out | reason holds |

Counted twice: the official investigator and the reporting rules count once; the misuse and rogue-agent routes split the spending. No double count found. Harms searched like gains.

## Drivers
ai_catastrophe_chance (slider), @catastrophe.ai_misuse_catastrophe_cut_per_million (shared), mobiliser_share, win_years_counted, missing_data_discount (sliders); own judgments ai_misuse_cost_share (10%, checked in rounds 1–2 against the source's misuse examples), research_uptake_adj, ai_misuse_counterfactual_adj. Unchanged from round 2 apart from the benefits share.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against HEAD.
