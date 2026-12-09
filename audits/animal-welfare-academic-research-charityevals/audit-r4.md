# Audit: animal-welfare-academic-research-charityevals, round 4
Result: 3.479e-5 uov/$ = 6.813e-4 years of healthy life per 1,000 dollars (range 3.277e-5 – 0.006227, 0% of draws at or below zero, as audit-model prints them; the range comes from generated/distributions.json, which preflight reports out of date, and this round did not regenerate it); cause median 0.001540 (×0.4423). Verdict: fix needed.
Model-sha: 2dcade34d7ee7727534a69abada52e90b3a8d7763ed5d40e43b31681b167fa3a
Rules: 0.8.5
Scope: A scoped verification (round 4) of the changes since round 3 (commits 2176f315 and af24c701). The grant, advice, outreach, use and share-changed figures moved into the shared facts in facts/welfare_research.json, which foundational-animal-welfare-research-charityevals also reads. The grant per study is now $55k (was $40k) and the grants a year $400k (unchanged). The not-funded share is now 0.47 (0.3–0.75), was 0.6 (0.4–0.85). A routes list was added. The idea, its four paths and its budget ($2.69M over five years) are unchanged.
Preflight: pass (no blocking line). Its one low is the out-of-date generated/distributions.json. `npx tsx scripts/headlines.ts animal-welfare-academic-research-charityevals` prints 0.000681334.
Previous round (r3): pass, with no high or medium. Rounds 1–2: every high and medium was resolved in round 2, and none is re-opened by these changes.

**The headline is 6.813e-4, not about 5.07e-4.** The model's own changes lower the result ×0.778, measured in memory against the current tree with only `cost_per_study` and `studies_not_funded_otherwise` put back to their old values (old: 8.763e-4).
- The grant per study alone: ×0.849.
- The not-funded share alone: ×0.927.
- So "about a fifth" is right.

The 6.514e-4 → 5.065e-4 measured in the sister's round 5 was true on the branch at 2176f315. The merge of main since then (2f24cab3, many animal-welfare models changed) moved the live reads (`#cause:animal-welfare` in `value_destinations` and `prior_dollar_value`) by about ×1.35. That move is outside this model.

**Changed figures against their sources** (fetched today):
- `grant_per_study` $55k: verified. WAI 2025: "Fifteen research projects have been selected to receive a total of $711,309", which is $47,421 a project. WAI 2026: "13 new research projects to receive a total of $727,658", which is $55,974. The range of $20k–$150k is a stated judgment.
- `grants_per_year` $400k: verified. AIM sheet, Organisational cost!B7: "Grantamking 400000". The total is 600000.
- `share_changed`: verified. The OpenAlex abstract of Hjort et al. 2021 says "increases the probability the policy is implemented by 10 percentage points". The cross-check, AIM CEA!B26, is 0.15. The value and range are unchanged.
- The advice, outreach and use shares were moved to facts with their values and ranges unchanged, checked one by one against the old rows: 5/15/40; 0.05/0.15/0.3; 20/40/80; 0.03/0.1/0.25; 0.4/0.7/0.9; 0.07/0.2/0.4.
- `studies_not_funded_otherwise` 0.47: the arithmetic holds. The sister's field shares are 0.6 (aqua) and 0.4 (chicken). Weighting them by $29M against $50M gives 0.473, and against $65M gives 0.462. Weighting the ends the same way gives 0.27–0.77, against the model's 0.3–0.75. Stray Dog Institute 2024 was fetched: "Aquatic animals received 11% of all in-scope spending" of "$259.6 million", which is $28.6M, verified. For chickens, the page gives "26% of animal-specific advocacy spending", and "only one-third of spending" is animal-specific, which is about $22M direct. The $50–80M also counts part of the 39% "All Terrestrial Farmed Animals", so it is a judgment (L1).

**Routes:** there are nine. Four are modelled (grants, advice, outreach, own research), and their shares match the path arithmetic: the project-equivalents are 8.75, 7.2, 8.96 and 5.82, so 0.25, 0.20, 0.25 and 0.17 of the result after the +15% side effects. Three are catch-alls carried in `research_side_effects`, each named in `gaps`. One is left out (projects after the first, in gaps). One is ruled out with its reason (the 2027 two-field version, its own page). The shares sum to 1. Each modelled route states its overlap: the four paths are summed once in `project_equivalents`, grants are counted only as grants, and `outreach_takeup_share` counts projects paid for by others.

**Double counting and conventions:** none introduced.
- Each changed figure is read once through `@welfare_research.*`. No shared figure is retyped.
- `mobiliser_share` is still applied once, in `shifted_dollar_value` (INV-22).
- `internal_project_equivalents` now falls with the higher grant per study (×0.727 on that path), consistently. Round 2's low 5 (a grant pays only 80% of a project) still stands as a builder's low.

**Write-up:** the {{row:}} and {{result}} tags are live. The text's claims about what was moved and how are verified as above, except for the stale absolute figures in M1.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| M1 | medium | presentation | writeups/animal-welfare-academic-research-charityevals.md, last paragraph of the audit history (line 80) | The write-up gives a stale result as typed numbers: "Together these lower the result by about a fifth, from about 0.00065 to about 0.00051 years of healthy life per 1,000 dollars at the best guesses." The page's live headline ({{result}}) is 0.00068, so the reader sees a result above the figure the change says it brought it "to". The relative move (×0.78) is right. The absolute figures were true only before the merge of main moved the live cause reads. | headlines.ts 0.000681334; scratch run with the old values on the current tree 8.763e-4 (×0.778). | Replace "from about 0.00065 to about 0.00051 years of healthy life per 1,000 dollars at the best guesses" with "(×0.78 at the best guesses, everything else held)". Keep absolute figures in the write-up only as {{result}}. The write-up is outside the model fingerprint, so a text-only round 5 can pass on this Model-sha. | none (text) |
| L1 | low | source | `studies_not_funded_otherwise` | The source block still cites AIM's "Cost of research projects!C5" (Open Philanthropy's grant range), which bears on who funds, not on 0.47. The new anchor, the spending weights from Stray Dog Institute 2024, appears only in the explainer. "$50M to $80M for chickens" is a judgment: the page gives 26% of the one-third that is animal-specific (about $22M), plus a part of the 39% "all terrestrial". | Stray Dog Institute page, fetched (quotes above). | Add a `note` to the source: "Stray Dog Institute, State of the Movement 2024, https://straydoginstitute.org/state-of-the-movement-2024: 'Aquatic animals received 11% of all in-scope spending' of $259.6M ($29M); chickens 26% of animal-specific spending (about a third of the total) plus part of the 39% 'All Terrestrial Farmed Animals', judged $50M–$80M". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `welfare_research.grant_per_study` (`cost_per_study`) | https://www.wildanimalinitiative.org/blog/2025-grants-announcement | verified | $711,309 for 15 projects, $47,421 each |
| same (note) | https://www.wildanimalinitiative.org/blog/2026-grants | verified | $727,658 for 13 projects, $55,974 each |
| `welfare_research.grants_per_year` (`variable_costs_later_years`) | https://docs.google.com/spreadsheets/d/1eZ6zKRIERRNOR5ktBqPSJsqJasUJL3-ZAZssmFsZjMc/export?format=xlsx | verified | Organisational cost!B7 400000. Also B3 Internal research 100000, CEA!B26 0.15, B45 40, B61 30000 |
| `welfare_research.share_changed` | https://doi.org/10.1257/aer.20190830 (via api.openalex.org) | verified | "by 10 percentage points" |
| `studies_not_funded_otherwise` (weights in the explainer) | https://straydoginstitute.org/state-of-the-movement-2024 | verified (aquatic); judgment (chicken) | L1 |
| advice, outreach and use shares (now facts) | as round 1 | not re-fetched | values and sources moved unchanged |

## Drivers
The top five, in years per $1,000 at each input's low and high end:
- `$mobiliser_share`: shared, 1.89e-5 – 7.57e-3.
- `$win_years_counted`: shared, 3.43e-5 – 6.15e-3.
- `$missing_data_discount`: shared.
- `money_informed_per_study_year`: judgment, 1.36e-4 – 3.41e-3.
- `welfare_research.share_changed`: shared judgment anchored on Hjort et al., 1.36e-4 – 2.04e-3.

`grant_per_study` is now ninth (1.25e-3 – 4.77e-4). The model would improve most from any measure of how much campaign spending one used study bears on.
