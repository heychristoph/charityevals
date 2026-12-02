# Audit: threat-modeling-institute-charityevals, round 2
Result: 2.352e-4 daly/$ = 0.2352 years of healthy life per 1,000 dollars (range 0.000–1.705, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 1.897 (×0.124).
Verdict: pass
Model-sha: 701042d9b38a4c33479aec2c99a358afcbb8460d5aaca0f003cc527fe1138c62
Rules: 0.5.11
Scope: a scoped verification (round 2) of the fix commit d1864e7b (`git diff 66b7080e d1864e7b`). The idea and the programme are unchanged from round 1: the source's two-part version (in-house threat models of the seven named threats, and a clearing house for the field's threat models), placed in London, with a five-year budget of $4.93M. What changed is the split of the value. The clearing house's counterfactual is now three value-weighted parts. The policy-facing half of its biological reviews (`bio_cost_share` 0.05) now goes to the pandemic branch, under the owner's AI-bio line. AI work is 0.95 of spending; of that, 0.158 is misuse.
Preflight: pass. One low line: generated/distributions.json is out of date; run `npx tsx scripts/summaries.ts` before merging. The seven low `range` lints from round 1 are gone. audit-model finds no invariant violation and no lint above low.
Previous round: H1 (counterfactual for the clearing house's misuse half) resolved. M2 (overlap with state-of-ai-risk-report understated) resolved.

Where the value comes from now (computed rows at the defaults):
- `ai_misuse_value_share` 0.938, `inhouse_value_share` 0.047, the clearing house's other work 0.015. These are shares of the AI work's value.
- `w_ai` 43,483 and `w_bio` 7,788, so the pandemic branch carries 15% of the value before adjustments.
- `ai_counterfactual_adj` 0.359, `bio_counterfactual_adj` 0.35, `ai_attribution_share_shared` 0.473, `bio_attribution_share_shared` 0.45.
- `total_adj` 0.0212.
- The change from round 1 (0.4283 → 0.2352, −45%) is about −40% from H1's `cf_clearing_misuse` and about −10% from moving the bio-policy half off the misuse preset. The pandemic preset values it at about 11,400 per $1M per year, against about 20,200 for the misuse preset. The write-up says "about two-fifths" and "about a tenth more", which matches.

Previous findings, checked in the model as it now is:
- **H1, resolved.** The fix splits `cf_clearing` into `cf_clearing_misuse` (0.35, 0.15–0.6) and `cf_clearing_other` (0.6, 0.35–0.85). `ai_counterfactual_adj` weights the three parts by their value shares, and their weights add to 1: in-house, clearing-house misuse, and `1 − inhouse_value_share − ai_misuse_value_share`. `ai_attribution_share_shared` uses the same weights after the counterfactual and divides by `ai_counterfactual_adj`, so it is a proper weighted mean. The explainer for `cf_clearing_misuse` names and nets UK AISI and US CAISI, the FMF's public briefs, GovAI's Threat Modelling Team, and the companies' risk modelling under the Code of Practice (Measures 3.1 and 3.3). The FMF sentence is corrected. Its source and the FMF dates are verified (table below). The write-up and summary name the same bodies.
- **M2, resolved.** The `gaps` entry and the write-up's sibling paragraph now say the sibling as modelled synthesises the bio and cyber misuse evidence for officials. They call that the same subject as the clearing house's misuse work, give the direction and size ("lowering this result by up to about half"), and keep "nothing is taken out" (I8).
- **Lows 3–6, fixed** (lows don't re-open a round):
  - The explainers for `hazard_harm_share`, `catastrophe_relevant_share` and `research_uptake_adj` now reason on the misuse work first.
  - Palisade Research's 2024 Form 990 is added as the second comparable organisation, and its figure is verified.
  - The zero branches are now `observed`, citing the source's "does two things".
  - The worktree's generated/ folder is clean. The simulation still needs a rerun (preflight low).

The owner rule's bio split (SecureBio's line), checked:
- **The line is SecureBio's.** securebio-charityevals keeps "technical work on AI models" as AI misuse, and puts "biosecurity policy that bears on AI (gene synthesis screening, guardrails argued for in policy)" in the pandemic area. `bio_policy_share` puts policy-facing synthesis (synthesis screening, oversight of design tools, preparedness) in the pandemic branch and the technical half (tests and safeguards for developers and evaluators) in AI misuse. state-of-ai-risk-report applies the same row and the same 0.5 (0.3–0.7) to its bio review, with the same wording. Consistent.
- **The shared bio facts are reused like the biosecurity models.** The model's `bio_*` chain matches the template formula for formula, except the dollar rows (`bio_work_dollars`) and the wait. The computed `bio_extinction_per_year` 1.295e-4, `bio_catastrophe_per_year` 3.641e-4, `bio_smaller_per_year` 0.02, `bio_deaths_per_million` 308.4 and `bio_future_per_million` 1439 equal SecureBio's, IBBIS's, CLTR's and the others' exactly. COVID-scale deaths are valued at the COVID age mix (`bio_covid_scale_share`, `covid_value_per_death`) and enter `uov_bridged` and `w_bio` as in the template. IBBIS, also deliberate-misuse-only work, keeps the COVID-scale size too, so keeping it here is the site's one way.
- **`scale_share_if_running` is applied to the bio dollars.** `bio_work_dollars = cost_total · bio_cost_share · scale_share_if_running`. The template's `future_animal_harm` is rewritten to read `ai_work_dollars` and `bio_work_dollars`, so the harm side matches the benefit side.
- **Nothing is counted twice between the AI and bio branches.** `ai_cost_share = 1 − bio_cost_share` (others 0), and `cost_shares_total` is 1 in every draw because both are formulas of the same draws. The AI misuse share takes the bio-policy part out at its source: `clearing_ai_misuse_spend_share = (1−inhouse)·clearing_misuse·(1 − clearing_bio·bio_policy)`. `ai_misuse_cost_share` divides that by `ai_cost_share`, so it is a share of the AI dollars, not of all dollars. The value shares' denominator `inhouse·misalign + (1−inhouse)(1−clearing_misuse)·misalign + clearing_ai_misuse_spend·misuse` sums spending weights to `ai_cost_share`, so it covers the AI branch only. Each dollar acts on one risk pool: the XPT AI or the XPT bio forecast. The site-wide adjustments combine `w_ai` and `w_bio` by the template's value-weighted formulas. `bio_years_until_effect` = `ai_years_until_effect` and is discounted the same way.
- **Power concentration and manipulation** still take the misalignment cut, with the `gaps` stand-in entry. `ai_misuse_cost_share` counts only biological, chemical and cyber attack threat models. This complies with both owner rules.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `story.sentence` | **The story's "would fund … of that work" figure leaves out the pandemic branch's dollars since the bio split.** The figure is `1000 * ai_work_dollars / cost_total`, which shows $662. The work funded per $1,000 for a running charity is $697 once the policy-facing bio reviews are included. Those reviews are part of "writing and reviewing threat models". | Computed: `ai_work_dollars` 3,263,064 and `bio_work_dollars` 171,740, against `cost_total` 4,930,000. | Change the sentence's figure to `{1000 * (ai_work_dollars + bio_work_dollars) / cost_total|$}`. | None (text only). |
| 2 | low | plausibility | `bio_evidence_adj` (and `bio_counterfactual_adj`'s explainer) | **The bio branch reuses `catastrophe_relevant_share`, whose explainer takes its 10% cut from cyber threat models about ransomware and fraud. That part does not apply to policy-facing biological reviews of mass-casualty attacks.** The counterfactual's explainer names only the AI-side bodies. Policy-facing AI-bio synthesis for officials is also done by biosecurity organisations: NTI's bio programme, Johns Hopkins CHS, CLTR, RAND and the US National Academies. | `catastrophe_relevant_share`'s explainer; `w_bio` is 15% of `w_total`. | Either say in `bio_evidence_adj`'s explainer that the same relevance share is kept as a simplification, or give the bio branch its own relevance (about 0.95). Name the biosecurity bodies in `bio_counterfactual_adj`'s explainer. Keep `cf_clearing_misuse` unless naming them moves the judgment. | About +1% for relevance 0.95 on the bio branch; 0 for the text change. |
| 3 | low | presentation | generated/distributions.json | Preflight line: the stored simulation is out of date. | Preflight output. | `npx tsx scripts/summaries.ts` before merging. | None. |

No new high or medium finding comes from the fixes.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `cf_clearing_misuse` | https://www.aisi.gov.uk/frontier-ai-trends-report | verified | "Our first public, evidence-based assessment of how the world's most advanced AI systems are evolving, bringing together results from two years of AISI's frontier mo[del testing]". The page also covers the cyber and chemistry & biology evaluation domains. |
| `cf_clearing_misuse` (FMF dates) | https://www.frontiermodelforum.org/publications/ | verified | Frontier AI Biosafety Thresholds, May 12, 2025; Managing Advanced Cyber Risks in Frontier AI Frameworks, February 13, 2026; Frontier AI Agents and Biological Tools: Preliminary Risks and Considerations, July 31, 2026. |
| `research_staff` (Palisade, I2) | https://projects.propublica.org/nonprofits/organizations/931591014 | verified | Palisade Research Inc, EIN 93-1591014, tax exemption Jan 2024; "Expenses $1.51M (2024)"; filings 2023 to 2024, so 2024 is its second year. |
| `bio_policy_share` (the line) | models/catastrophic-risk/securebio-charityevals.json (`ai_misuse_cost_share`'s explainer) | verified | "Biosecurity policy that bears on AI (gene synthesis screening, guardrails argued for in policy) is pandemic-area work; this is technical work on AI models." |
| shared bio facts | audit-model's same-template table | verified | `bio_*` per-million rows are identical to the biosecurity peers'. |

The other sources were checked in round 1 and are unchanged.

## Drivers
1. `$ai_catastrophe_chance` (shared slider): 0.049–2.05.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared, Rethink Priorities' misuse preset): 0.076–1.81.
3. `$mobiliser_share`, `$win_years_counted`, `$missing_data_discount`, `@catastrophe.ai_catastrophe_death_share` (shared).
4. `cf_clearing_misuse` (judgment, 0.15–0.6): 0.116–0.384. Its reference class now names the government institutes, the FMF, GovAI and the companies.
5. `research_uptake_adj` (0.4–1.2): 0.094–0.282. `attr_clearing` (0.25–0.65): 0.140–0.330. `inhouse_share` (0.4–0.75): 0.336–0.159. All are judgments with anchors in their explainers.

The result sits at ×0.12 of the cause median. It is below the hand-built AI-policy peers (GovAI, IAPS) for the reasons round 1 gave: the shared success step, the missing-data discount, and the lower clearing-house attribution, now plus the netted misuse counterfactual. Those are reasons, not row errors. What would most improve the model is evidence on how much of the misuse synthesis the security institutes and the FMF already deliver to decision-makers, which would narrow `cf_clearing_misuse`.

Re-stamped (2 Dec 2026): Restamped after the round-2 lows L1 and L2: the story's funding figure now includes the pandemic branch's dollars; the bio branch has its own relevance share (bio_relevant_share 0.95, 0.85-1) and its own counterfactual naming NTI, Johns Hopkins CHS, CLTR, RAND and the National Academies (0.30, 0.15-0.55, a little below cf_clearing_misuse). Headline 0.2352 -> 0.2320 (-1.4%). Mechanical: headline 0.2352 → 0.232 (−1.4%), 11 rows changed, against d1864e7b.
