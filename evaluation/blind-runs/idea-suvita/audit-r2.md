# Audit: sms-immunisation-reminders-charityevals, round 2

**SELF-AUDIT, NOT INDEPENDENT.** The builder ran this pass because no subagent tool was available in this run (the
coordinator said to self-audit). It is a scoped verification of round 1's findings, following audit-cea (with
references/idea-models.md); the builder wrote the model.

Result: 0.001602 uov/$ = 0.511 years of healthy life per 1,000 dollars (range 0.000–2.905, 24% of draws at or below zero, as audit-model prints them); cause median 0.323 (×1.6). Verdict: pass.
Model-sha: 74e077a259684a638a9a1597564c258847219e92076369f3be3f9f2624a93c1e
Rules: 0.5.8
Scope: an idea; the programme chosen is text reminders before each routine dose, with one state's (Madhya Pradesh's) health department, from the state's births register; five years' budget against five years' enrolments.
Preflight: pass (two lows: generated summaries not refreshed, not run in this sandbox by instruction)
Previous round: audit-r1.md (Model-sha 49eddbb1…, 0.583 years per $1,000)

## Round 1 findings

| # | Round 1 severity | Status | Check |
|---|---|---|---|
| 1 | medium | resolved | share_births_enrolled_full_scale best 0.25 (range 0.10–0.60); the note now gives about 11 million births in Kilkari's six first-phase states and its ~2M first-year subscribers as about a fifth. Result 0.583 → 0.511 as predicted. |
| 2 | medium | resolved | The write-up's "How this model was checked" says the audits were self-audits by the builder, not independent, and lists the rounds and changes. |
| 3 | low | resolved | state_vs_national_mortality note uses Liu et al. 2019's national 2015 rate (47.8 per 1,000, fetched) against NFHS-4 MP (65): 1.36; range unchanged. |
| 4 | low | resolved | facts/immunisation.json pcv_effect_pneumococcal_deaths and the write-up use https://doi.org/10.1002/14651858.CD004977.pub2. |
| 5 | low | left (by design) | theoretical.url points at the site's idea page; fill the incubator's URL when the run is unblinded. |
| 6 | low | no fix needed | Reach at full size ~2× mMitra's yearly enrolment; explainer says why. |

## New findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | source.published / estimate age | source.published is 2020-06-30 (the blind date), so the estimate-age slider divides the result by about 1.36; at the real build date the divisor would differ. The blind rules set this date; noted only. | audit-model output | None in this run. | none |

No high or medium finding. check.ts passes ("all models valid").

## Drivers
1. `$missing_data_discount` and `$estimate_age_discount` (shared sliders).
2. share_births_enrolled_full_scale (0.24–0.90 years per $1,000 across its range).
3. @immunisation.sms_reminder_coverage_rr_lmic (0.24–0.80).
4. external_validity_adj (0.28–0.77).
5. lasting_gain_share, implementation_adj, measles_deaths_2015.
What would most improve the model: a trial of register-based SMS reminders in north India measuring coverage at 24 months; the share of register records with a working mother's number.
