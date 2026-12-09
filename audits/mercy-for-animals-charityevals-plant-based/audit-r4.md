# Audit: mercy-for-animals-charityevals-plant-based, round 4
Result: 0.08660 ced/$ = 0.000230 years of healthy life per 1,000 dollars (range 0.000063–0.00102, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×0.19). Verdict: pass.
Model-sha: 9b4604fae7110633960491113b413eaca4894969395d6d677581136fbec4980f
Rules: 0.9.1
Scope: unchanged from rounds 1-3 (2024; a fifth of the public-engagement line, four wins). The model file's content is unchanged since round 3 (same fingerprint; `beneficiaries` and the shared fact are outside it), so only the fact and the beneficiaries moved.
Preflight: pass (one low: stored simulation out of date, run `npx tsx scripts/summaries.ts`). audit-model: lint 0 findings.
Previous round:
- 1 (medium, `@next_dollar.mercy_for_animals_plant_based` and `beneficiaries` stale after the savings change): resolved. Commit ca6868ff: the fact's note and explainer use 0.6 × 0.27 / 0.5 = 0.32; value low 0.11, best 0.23, high 0.41 (0.75 × 0.32 × 0.95 = 0.231); `beneficiaries` BRA 0.73, USA 0.25, CAN 0.02 (also in scripts/beneficiary-countries.ts, so the after-merge script keeps it). The result is 0.000230, as the round-3 fix predicted (0.000231).

Scope of this round: the round-3 medium and the changes for it. No new high or medium: the change touched one shared fact and the beneficiaries, and the corporate model's note (the $16.27M no longer called Schedule F) is a wording fix; the Schedule F figures in the plant-based note ($4.70M of $6.79M) match what round 3 verified.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `generated/distributions.json` | Stored simulation of this model is out of date (preflight low). | preflight | Run `npx tsx scripts/summaries.ts` before merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@next_dollar.mercy_for_animals_plant_based` (2024 Schedule F: South America $4.70M of $6.79M) | https://projects.propublica.org/nonprofits/organizations/542076145/202502259349301135/full | verified | Verified in round 3; the passage is unchanged by ca6868ff. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders, judgments).
2. `@next_dollar.mercy_for_animals_plant_based` (0.23, range 0.11–0.41; estimate on a judged 50% US spending share).
3. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10–30%).
4. `@welfare_ranges.fish_vs_chicken` (shared; owner question from round 1 stands).
5. `sch_attribution_share_shared` and `evidence_adj` (judgments).

Peers: ×0.19 the cause median, inside the cause's spread, explained in round 3 (credit shares and the lower next-dollar figure). Best further evidence: MFA's split of plant-based spending between the US and Brazil, and whether Brazil grants resume in 2026.
