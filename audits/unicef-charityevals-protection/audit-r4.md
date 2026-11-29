# Audit: unicef-charityevals-protection, round 4
Result: 1.799e-4 wellby/$ = 0.01174 years of healthy life per 1,000 dollars (range 0.003892–0.04404, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.0129). Verdict: pass (0 high, 0 medium open).
Model-sha: 45c6a175f70ce8cfc10a1009bed00e818dc9fc598ac6298bcf9b0534ab8a8a16
Rules: 0.5.1
Scope: unchanged from rounds 1–3 (all of Goal Area 3, 2025: $610M + $277M + $47M = $934M; line `protection`).
Preflight: pass. Low lines only: generated/distributions.json (simulation missing) and generated/usage.json are out of date. I re-ran preflight on HEAD 7528dbaa and the result matches the given output.
Previous round (scoped verification of `git diff aa434692 7528dbaa`):
- M1 (`par_cost`, a judgment without a reference class, below the published costings): **resolved.**
  - The row is now $150 ($80–300), the value round 3 asked for. Its source block quotes Redfern et al. 2019, and the quote is verbatim in the abstract: "US$135 954, or US$504 per family enrolled".
  - The explainer's figures check out:
    - "About $267 at scale" is the authors' own scaling: $504 × $972 / $1,837 = $266.7.
    - "$82–195 per caregiver trained from the provider's perspective" is verbatim in the Thailand PLH-YC costing (Crossref abstract, doi:10.1111/cch.70216).
    - The provider's perspective is the right one for a full cost paid by funders. The societal $262–300 adds the participants' own time.
  - Both studies are in `resources`.
  - The result moved 0.01547 → 0.01174, matching round 3's scratch copy (0.01174, range 0.00389–0.0440).
  - `par_service_share` is now 0.33 × $610M / (0.4 × $150 × 17.9M) = 18.7%, about 3.35M parents in all. The explainer no longer types a total; it renders the share live.
- Round 3 low 2 (the 5.1 million target read as a target for full courses): fixed. The explainer now says "UNICEF's target for parents reached in any form was 5.1 million".
- The changes introduce no new high or medium. The two low findings below are new.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | par_cost | **The costings are in their own years' dollars, not 2025's.** Sinovuyo Teen's trial ran in 2015–16. In 2025 prices its at-scale ~$267 is about $340. Thailand's $82–195 is in 2024 USD and barely moves (about +3%). The best guess of $150 still sits inside the reference class, so this is a wording and range point. | Redfern 2019 (trial 2015–2016); cch.70216 ("1 USD = 35.36 THB in 2024"). Scratch copy at $180 ($100–350): 0.01050 (−11%). | Say in the explainer that the figures are in their studies' years' dollars, and put the at-scale South African figure in 2025 prices (~$340). Raise `high` to about $350. Keep $150 unless the builder judges the government-delivered, lower-wage end less likely. | none at $150; −11% if moved to $180 |
| 2 | low | presentation | writeups/unicef-charityevals.md ("How this model was checked") | **Each round's step shows the live result as its endpoint.** The round 1–2 sentences ("protection 0.018 to {{result}}", "raising protection from 0.009 to {{result}}") now both render 0.0117. Round 2's fix actually raised it to about 0.015, and round 3's cost fix brought it to 0.0117. | Write-up line 47 | Give the round 2 step its own figure ("from 0.009 to 0.015"). Keep the live `{{result:…}}` only on the last step. | none |
| 3 | low | sensitivity | (model's own ranges) | Round 3 low 3, still open: audit-model's spread line puts the model's own ranges at 3,878× jointly (4,499× in round 3). `par_cost`'s sourced range narrowed it. | audit-model | Narrow `par_effect_years` (finding 5) or `par_spend_share` with a source. | none |
| 4 | low | presentation | (cause median) | Round 3 low 4, still open: audit-model's far-below line (×0.0129). Its cause is traced in rounds 2–3: light reach, few structured courses, about 16% with a disorder, and 40% credit for government-run services. No row is wrong. | audit-model | None. This is noted here, not in the summary. | none |
| 5 | low | source | par_effect_years | Round 2 low 3, still open: the explainer gives no follow-up times from the meta-analysis. | Row explainer | Quote the meta-analysis's range of follow-up times. | ±25% across 0.5–2 |
| 6 | low | presentation | generated/distributions.json, generated/usage.json | These are preflight's low lines. | Preflight r4 | `npx tsx scripts/summaries.ts` | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| par_cost | https://doi.org/10.1136/bmjgh-2018-001147 | verified (abstract via Europe PMC) | "The total implementation cost for Sinovuyo Teen over the duration of the trial was US$135 954, or US$504 per family enrolled." "US$1837, which is likely to decrease to approximately US$972 if implemented at scale". Implied ~$267 a family at scale. |
| par_cost (reference class) | https://doi.org/10.1111/cch.70216 | verified (abstract via Crossref) | "From the provider's perspective, the cost per caregiver trained was estimated at 82–195 USD." The figures are in 2024 USD. Crossref dates the paper 18 Dec 2025 online; the resource title gives 2026, which is presumably its issue year. |

## Other UNICEF models' receipts
For each model, `npx tsx scripts/audit-receipt.ts <id>` on HEAD 7528dbaa against its latest audit's Model-sha. All four match:
- unicef-charityevals: 66e0337c… (audit-r2)
- unicef-charityevals-education: 415adc31… (audit-r3)
- unicef-charityevals-wash: 771d16a9… (audit-r2)
- unicef-charityevals-social-protection: c028547a… (audit-r2)

## Drivers
Shared:
1. `$missing_data_discount`
2. `$daly_per_wellby`

The model's own:
3. `par_effect_years` (a judgment; finding 5).
4. `par_cost`, now a judgment anchored on two published costings.
5. `par_evidence_adj` (a judgment).
6. `par_spend_share` (a judgment; UNICEF publishes no split of result area 33-01).

What would most improve the model: a count from UNICEF or a country office of parents completing group programmes. It would replace `par_spend_share` and `par_cost` together.
