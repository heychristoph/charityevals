# Audit: ai-risk-forecasting-service-charityevals, round 2
Result: 2.060e-4 daly/$ = 0.2060 years of healthy life per 1,000 dollars (range 0.000–1.765, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 1.385 (×0.149). Verdict: pass.
Model-sha: b61367a4d9e3a618d9f731fa3a78c6660a416c028bc564d19a505e4bc480558e
Rules: 0.6.1
Scope: a scoped verification of round 1's high and mediums and the builder's changes for them (`git log -p 6cd80523..HEAD`, commit 1bdfec62): model, write-up and inventory row. The programme and spending split are unchanged from round 1 (five shared years; AI work 90% of the budget, policy-facing biological questions 10% as pandemic work), except that the base is now Brussels.
Preflight: pass. One low line: generated/distributions.json is out of date (summaries.ts not run here).
Previous round:
- H1 (base justified by the owner's home): **resolved**. "Where." now argues Brussels on its merits: the EU AI Office, the AI Act's general-purpose model rules and the Code of Practice's systemic-risk assessments, which are the European measures the existing trackers cover least, since AIRO's and LEAP's scenarios are US-centred. London is two hours away by train, and Washington is reached remotely. The summary, the `budget_year_1`, `fixed_costs_at_scale` and `variable_costs_later_years` explainers, and the inventory row say Brussels. Pay is re-anchored on Brussels: the Policy Expert posting is "Brussels or Paris", and it says "We can also employ you in Belgium, and will offer an equivalent package under Belgian rules" (verified). Employer charges are 30%. No mention of the owner, the owner's home or the owner's preference remains in the model, the write-up, the charity record or generated/ (grep "owner", "Amsterdam", "Dutch": only the `owner: charityevals` field and the posting's verbatim quote "on a Dutch contract").
- M1 (the "owner's rule" in public text): **resolved**. All seven places now say "the site's rule for AI-risk models" or "the site's one line for AI-bio work". Each states the rule in full where it is used: misuse is weapons, cyber and biology only; power concentration and harmful manipulation count as misalignment; technical work on AI models is AI misuse, biosecurity policy is pandemic work. So the reader no longer depends on a private document. The rule is still not written in the family reference (L1).
- M2 (no misuse-specific counterfactual): **resolved**. A new `misuse_counterfactual_adj` is 0.5 (0.25–0.8). It is anchored on the developers' uplift and cyber evaluations against redlines (the AIRO white paper's "bespoke benchmarks ... redlines") and on the security institutes' pre-deployment testing. It applies on top of the trackers' share. The new `ai_misuse_deaths_averted` and `ai_misuse_future_dalys` repeat `ai_deaths_per_million`'s and `ai_future_per_million`'s misuse terms exactly. `w_ai_misuse` and `w_ai_misalignment` split `w_ai` by value. `ai_counterfactual_adj` = (w_ai_misuse × tracker × misuse + w_ai_misalignment × tracker) / w_ai, which is the same pattern as frontier-lab-accountability's `ai_cf_misuse` (0.45, 0.25–0.7). The pandemic branch now takes `tracker_counterfactual_adj` alone, with a stated reason. The EU Code of Practice's systemic-risk list was added to `cyber_weapons_share`'s anchors.
- M3 (`conditional_counterfactual_adj` too high; DSIT claim unsourced): **resolved**. The value is 0.25 (0.10–0.50). The explainer cites AIRO's published policy-conditional panel, its redline forecasts for companies and its policymakers' sandbox, its launch post's jurisdiction-specific conditionals, and LEAP's superforecaster panels. The DSIT claim is gone from both explainers and the write-up (grep "DSIT", "Department for Science": none). The Swift Centre is described as LongTermWiki puts it ("some AI companies", AI safety not its main focus), and LongTermWiki is in the sources.

Result moved 0.467 → 0.206, which matches round 1's projection for M2 and M3 together (0.206). No new high or medium was introduced by the changes. The misuse and tracker shares both net decision-makers' existing information, but against different baselines: public forecasts in one case, private evaluations in the other. AIRO's redline forecasts for companies appear in both explainers, so multiplying the two overlaps slightly. That overlap is within the misuse row's range and does not reach 10% of the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | `cyber_weapons_share`, `bio_question_share`, `ai_misuse_cost_share`, `bio_policy_share`, `bio_cost_share` explainers | "The site's rule for AI-risk models" is stated in full in the explainers, but it is not in the family reference: catastrophic-risk.md's "AI: misuse or misalignment" bullet lists only uplift evaluations, unlearning and refusal work. No other model uses the phrase. | grep of .claude/skills/build-cea/references/families/catastrophic-risk.md and models/. | Add to catastrophic-risk.md's "AI: misuse or misalignment" bullet: "misuse is weapons, cyber and biology only; AI-enabled power concentration and harmful manipulation count as misalignment; technical work on AI models is AI misuse, biosecurity policy pandemic work". | None. |
| L2 | low | source | `research_uptake_adj` anchor 1 | The archived copy (ea.greaterwrong.com) could not be reached from here (connection reset), so "near $100M" is still unverified. The closures now cite Newport's post, which has "the UK closed its internal forecasting market and the US intelligence agency ended theirs" (verified). | fetch.sh error 35. | Keep the citation. If it cannot be read, give the figure as "tens of millions" or more, per the search snippets. | None. |

Checked without a finding:
- **Write-up.** The result uses `{{result}}` and the rows are live. "How this model was checked" lists round 1 truthfully and says that round 2 is pending (update it to list this round). The reliability tracker is described as proposed (round 1 L5).
- **Speedup harm.** `speedup_harm_share` is 0 (−0.03–0). `hazard_harm_share` is kept, as round 1 L4 advised.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `variable_costs_later_years`, write-up "Where." | https://www.moralambition.org/jobs/policy-expert-ai-in-europe | verified | "Brussels or Paris"; "€66,400–€75,000 gross per year, including 8% holiday allowance, on a Dutch contract. We can also employ you in Belgium, and will offer an equivalent package under Belgian rules". |
| `variable_costs_later_years` | https://app.joinhandshake.com/jobs/10483597/share_preview | verified | Halogion, "Superforecaster": "$140–245/hour for U.S.-based applicant[s]", "~10–20 hours/week". |
| `research_uptake_adj` | https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers | verified | "the UK closed its internal forecasting market and the US intelligence agency ended theirs". |
| `research_uptake_adj` | https://ea.greaterwrong.com/posts/zmbfZjK54xF4oGjSB/forecasting-is-way-overrated-and-we-should-stop-funding-it | unreachable | Connection reset (L2). |
| `conditional_counterfactual_adj`, `misuse_counterfactual_adj` | https://forecastingresearch.org/pdf/airo-working-paper.pdf; https://www.lesswrong.com/posts/sxsFWAbWHWt9bxbo2/airo-automated-forecasts-of-catastrophic-risks | verified in round 1 | The quotes used (redlines, sandbox, "continue to update this panel", jurisdiction-specific conditionals) match round 1's reading. |
| `variable_costs_later_years` | https://projects.propublica.org/nonprofits/organizations/920693558 | verified in round 1 | 2025 expenses $4,429,518, now cited. |
| Swift Centre (write-up) | https://www.longtermwiki.com/knowledge-base/organizations/epistemic-orgs/swift-centre | verified in round 1 | "some AI companies"; not primarily AI safety. |

## Drivers
1. `$ai_catastrophe_chance` (shared slider): 0.066–1.57.
2. `$mobiliser_share` (shared): 0.034–0.69.
3. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate, Rethink Priorities): 0.077–1.50. The misuse share still carries most of the result, now behind `misuse_counterfactual_adj` (0.13–0.29).
4. `$win_years_counted`, `$missing_data_discount` (shared).
5. `research_uptake_adj` (judgment, 0.25–1.3): 0.064–0.33. Then `conditional_counterfactual_adj` (judgment, 0.10–0.50): 0.10–0.38.

Ranges: the joint low–high of the model's own ranges is 0.0023–2.58.

Peers: ×0.149 the cause median. The result now sits just below threat-modeling-institute (0.23), and the gap to state-of-ai-risk-report (1.99) is explained by the misuse share (33% against 82%) and by the two counterfactuals, which net out AIRO, LEAP and the developers' and security institutes' own evaluations. No unexplained gap; never to appear in site text.

What would most improve the model: a source on how often the AI companies' policy teams or the security institutes have used outside forecasts in a release or safeguard decision, which would anchor both `research_uptake_adj` and `misuse_counterfactual_adj`.
