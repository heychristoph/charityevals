# Audit: refugee-council-charityevals, round 5 (scoped verification)

Result: 0.0004835 years of healthy life per $1,000 (range 2.385e-4 – 0.001405, 0% of draws at or below zero, as audit-model prints it); headline 0.0004259 (HEAD, 0.19.12) → 0.0004835 (+13.5%), as audits/versions.json says (+14%); global-health median 0.355 (×0.0014). Verdict: **fix needed** (0 high, 1 medium, 3 low).
Model-sha: c766d1015bb0494a5b17ef8f72ec8db654fbd508dd22fbfef9ccb63acdb61568
Rules: 0.19.14
Scope: rule freed-public-money (docs/normalization.md 2.20 as of 0.19.14). Rows added: `freed_public_share` (judgment 0.6, 0.3–0.76), `public_dollar_next_use_value` (UK payers), `public_drawn_in_value` = `program_spend × (leverage_funging_adj − 1) × freed_public_share × value`, the bridge `dalys_from_public_drawn_in`; `outcome_total` takes it away.
Previous round: round 4 passed (no open high or medium).

## Checks

- **Classification.** Right. `leverage_funging_adj` (0.9) names council and Home Office contracts and other funders; the public part is UK public money, valued at its payers' cost.
- **UK formula.** `@public_funds.mcpf × $uov_per_ln_consumption / (@public_funds.uk_tax_payer_multiple × @united_kingdom.consumption_per_person_2024 × @survey_consumption.survey_to_na_gbr)`: character for character British Heart Foundation's health model's row, and 2.23's recipe for rich payers (2.14's survey scale). 5.68e-5 uov/$.
- **Basis.** `program_spend` (the four lines, £12.25m, support costs included) is the spending all three branches' `*_total_adj` scale by `leverage_funging_adj`. Right. −53.3 uov = −1.04 healthy years, 11.9% of `outcome_total`, subtracted.
- **The 76% claim.** Verified against the model's own source (Trustees' Report and Accounts 2024/25, SOFA p. 34): restricted spending Resettlement 5,317 (no unrestricted), Children's Services 2,569, Integration 1,336, Destitution 86 = £9.31m of £12.25m = 76.0%. "Mostly council and Home Office contracts": note 5a lists Leeds City Council £4.23m, Home Office £2.22m, Herts Councils £0.80m and Lewisham £0.60m for these lines, £7.85m, 84% of the restricted money; the rest is unnamed restricted grants.
- **Sign.** A freed public pound × 0.6 (6.7e-7 healthy years per dollar) is worth more than a dollar of the work before the step (7.726 / 0.9 / 15.64m = 5.5e-7), so a lower `leverage_funging_adj` now raises the result (0.8 → 0.000494, 1.05 → 0.000468).
- **Preflight.** Blocking only "no gaps list" (pre-existing; out of scope); two low "generated" lines. audit-model's far-below line is pre-existing.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `summary` | "About half the result is resettlement ..., two-fifths integration and destitution ... and the rest children's services". The rows give resettlement 0.93 of 8.77 healthy years (11%), integration and destitution 2.32 (26%), children's services 4.47 (51%) and, new with this change, the freed council and Home Office money 1.04 (12%). The breakdown was already wrong at HEAD (12/30/58%); the change adds a fifth of the "rest" that is not children's services. | rows `res_dalys`, `int_dalys`, `chd_dalys`, `dalys_from_public_drawn_in`, `outcome_total` | "About half the result is children's services, including children moved from adult hotels into care after age-dispute challenges, a quarter integration and destitution (support secured, homelessness averted), a tenth resettlement (benefits and earnings brought forward) and a tenth the council and Home Office money a gift frees for other uses." | none |
| 2 | low | presentation | `leverage_funging_adj` explainer | Doesn't say that below 1 now raises the result (the freed public money is worth more than the work it replaces). | scratch runs at 0.8 and 1.05 | Append: "The public money freed (or drawn in) is valued at its next use (public_drawn_in_value, docs/normalization.md 2.20); at the defaults a freed public pound is worth a little more than a pound of this work, so below 1 raises the result slightly." | none |
| 3 | low | sensitivity | `freed_public_share` | The judgment names the restricted share as a ceiling but not its anchor. Note 5a gives one: the named public grants are £7.85m, 64% of these lines' spending. The leverage explainer says a donor's pound mostly tops up children's services and integration, whose public share is lower (Home Office £2.22m plus about £0.3m of council money of £6.93m, about 36%). | Accounts 2024/25 note 5a, p. 40; SOFA p. 34 | Cite note 5a: "public grants are 64% of these lines' spending (note 5a), 36% of children's services, integration and destitution, where a donor's pound mostly goes"; keep 0.6 (0.3–0.76) or set 0.5 (0.36–0.64) and say which. | 0.64: +0.5%; 0.36: −4.8% |
| 4 | low | presentation | write-up "What drives the result" | "Services: the value of support secured for integration clients, their consumption, and the counterfactuals": the tornado's top services inputs are the children's life-satisfaction gain and its duration (`daly_per_wellby`, `ls_gain_per_person_year`, `ls_effect_years`). Pre-existing. | audit-model tornado | "Services: the children's life-satisfaction gain and how long it lasts, the value of support secured for integration clients, and the counterfactuals." | none |

Note (out of scope): the Charity Commission register now has the accounts for the year to 31 March 2026 (audited); build-cea step 0 asks for the latest year. A rebuild on them is a separate change.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `freed_public_share`, `leverage_funging_adj` (76% restricted) | register-of-charities.charitycommission.gov.uk, charity 1014576, accounts 2024/25 | verified | SOFA p. 34 restricted column; note 5a funders p. 40 |
| `@public_funds.*`, `@united_kingdom.consumption_per_person_2024`, `@survey_consumption.survey_to_na_gbr` | facts (shared) | read | 2.14, 2.23 |

## Drivers
Unchanged: `$missing_data_discount`, `daly_per_wellby`, `ls_gain_per_person_year`, `ls_effect_years`, `chd_counterfactual_adj`. `freed_public_share` and `leverage_funging_adj` are outside the top 12.

Findings by severity: high 0, medium 1, low 3.
