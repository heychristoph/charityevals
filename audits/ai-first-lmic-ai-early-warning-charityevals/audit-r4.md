# Audit: ai-first-lmic-ai-early-warning-charityevals, round 4
Result: 1.490e-4 uov/$ = 0.002917 years of healthy life per 1,000 dollars (range 0.000–0.02182, 23% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3340 (×0.0087). Verdict: pass.
Model-sha: 80db0325a9c585bca716e803712c3c6c7f4c333e9237df70407b1ddabad3e39b
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first, four-country version of the Coefficient Giving incubation RFP line "forecasting and early-warning efforts that track how fast advanced AI is changing jobs, growth, and public finances in LMICs". The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote of the owner's copy. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha 31c2a102…, kept in /home/user/wt-pr76): a branch for spending outside the four countries informed by the public series (`other_ai_sensitive_spending`, `other_share_informed`, `other_units_affected_per_year`, `other_p_success`, `other_downstream_value`); a social-protection share `ue_social_protection` (+10%, formerly a gap); `outcome_total` and `spending_changed_per_dollar` add them; a `routes` list (10); summary, story, sections and write-up updated. The budget ($1.65M) and every four-country row are as round 3 passed them.
Preflight: pass (no blocking line). Output:
```
# ai-first-lmic-ai-early-warning-charityevals
low generated generated/distributions.json: ai-first-lmic-ai-early-warning-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 (rule income-wellbeing-anchor) passed with no high or medium; rounds 1-2 resolved theirs. Result moves 0.002129 → 0.002917 (+37%): the outside branch adds 588 uov to the four countries' 2,449 before adjustments (+24%), and social protection ×1.105.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | missing-route | `routes` (philanthropic funders) | Ruled out for a reason that doesn't hold: that another RFP idea (donor advice on AI in development) exists doesn't stop this monitor's series from changing funders' grants; each idea counts its own effect. The conclusion survives on a different reason: donor spending in the four countries is already inside `ai_sensitive_spending` ("public and donor spending", write-up), and foundations' programmes elsewhere are the outside branch's kind of spending. | Write-up line 43; route note. | Change the note to: "Same change as the two branches: donor spending in the four countries is in ai_sensitive_spending, and foundations' programmes elsewhere in other_ai_sensitive_spending." Keep `ruled-out`. | none |
| 2 | low | source | `ue_social_protection` | Its only anchor (ODI on Revelio Labs' call-centre data) was "not re-read" by the builder and returns HTTP 403 here, so the 6% and 10% are unverified. It sets a +10% catch-all, not a top-10 driver. | https://odi.org/en/insights/beyond-adoption-turning-ai-productivity-into-better-jobs-in-african-economies/ → 403. | Give an archived copy (web.archive.org) or Revelio Labs' own release, quoting the two figures. | none |
| 3 | low | presentation | `ue_social_protection` | Tagged `side_effect: "added"` though it is a route of the monitor's own (warnings used by labour ministries), as the `routes` entry says; the tag puts it under side effects on the page. | Row and route. | Drop the `side_effect` tag, or keep it and say in the explainer why the page should show it with side effects. | none |
| 4 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `other_ai_sensitive_spending`, `other_share_informed`, `other_p_success` | https://www.worldbank.org/en/news/press-release/2026/03/11/world-bank-group-provides-137-million-help-accelerate-digital-integration-job-creation-in-benin-liberia-and-sierra-leone | verified (context) | "The World Bank Group Board of Directors today approved … This second operation under the Western Africa Regional Digital Integration Program (WARDIP), totaling $137 million". The $1.5bn total, 1% and 4% are judgments the explainers say have no anchor; the project shows the kind of spending only. |
| same (note) | https://www.worldbank.org/en/news/press-release/2025/12/19/world-bank-group-and-sri-lanka-partner-to-improve-digital-services-and-grow-the-digital-economy | verified | "approved a $50 million project to support Sri Lanka's digital transformation … complemented by training programs". |
| `ue_social_protection` | https://odi.org/en/insights/beyond-adoption-turning-ai-productivity-into-better-jobs-in-african-economies/ | unreachable (403) | #2. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. |

## Routes
My list, made from the RFP line ("jobs, growth, and public finances") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Ministries and lenders redesign digital-jobs and skills programmes in the four countries | $250M × 10% × 0.7 × 10% × 20% gain: the main branch, ~60% | branch | modelled |
| Other countries' ministries and lenders' regional teams use the public series | $1.5bn × 1% × 4%: ~15-25% | branch | modelled (new) |
| Labour ministries prepare social protection for displaced workers | small while displacement is a few % of jobs: ~+10% | catch-all | catch-all (anchor unverified, #2) |
| Finance ministries adjust revenue forecasts and labour-tax policy (public finances, named by the source) | ~+5% | left out | left-out; the separate growth-and-tax idea holds the tax policy itself |
| Growth strategy: IT-BPM incentives, investment promotion | ~+5% | left out | left-out |
| Young people, training providers and outsourcing firms use the series | +5-15% | left out | left-out |
| Philanthropic funders target AI-for-development grants | inside both branches' spending | ruled out | ruled out; reason to restate (#1) |
| Field: statistics offices and the ILO reuse the methods | small | in `signal_side_effects`' positive part | catch-all |
| Harm: false alarms pull money from programmes that would have worked | −5% (−30% to +15%) | `signal_side_effects` | modelled |
| Harm: a public warning scares investors away from the outsourcing sector (self-fulfilling) | inside the false-alarm range | not named | inside the −30% end; no finding |
| Version: add India | 0.8-1.3× per dollar | ruled out | ruled out; reason holds |
| Use after the fifth year | n/a | ruled out | ruled out (I1) |

Counted once: both branches end in development spending improved, on disjoint programmes (outside the four countries only; a lender's global strategy that changes a project in the four counts there only), as the overlap notes say. Both take the same `total_adj` (one success step, same credit), and the outside branch's informed share (1%) and redesign share (4%) are a tenth and two-fifths of the briefed ones, so the briefed branch is not counted again through the series. Social protection is distinct spending (transfers, not skills programmes).

No steelman inflation: no existing parameter moved; the outside branch's shares sit well below the briefed ones and the builder lowered the steelman audit's +35% by applying the running charity's reach. Harms got the same search (false alarm, and the scare harm inside its range).

Write-up and summary against the model: the summary's "its use outside the four countries, about a fifth of the result" holds (588 of 3,037 before adjustments, 19%); routes table shares match `routes`; live tokens; no comparison with others.

Peers: ×0.0087 of the cause median, traced as in round 2 to `value_development_dollar` (0.001675 uov per dollar of development spending) times a 20% redesign gain: the monitor improves money that is spent anyway. Not a finding.

## Drivers
1. `mobiliser_share` (shared slider).
2. `win_years_counted` (shared slider).
3. `redesign_gain_share` 20% (5–50%), judgment (reference class in round 2).
4. `missing_data_discount` (shared slider).
5. `p_success` 10% (3–30%) and `share_informed` 10% (4–30%), judgments (round 2).
The new branch's largest swing, `other_share_informed` (0.0025–0.0040), is twelfth. A count of other countries' AI-exposed skills projects (the World Bank's project list filtered for digital-jobs components) would anchor `other_ai_sensitive_spending`.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
