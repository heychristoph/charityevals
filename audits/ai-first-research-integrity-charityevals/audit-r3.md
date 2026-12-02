# Audit: ai-first-research-integrity-charityevals, round 3
Result: 7.197e-4 daly/$ = 0.7197 years of healthy life per 1,000 dollars (range 0.000–6.684, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 1.128 (×0.6379). Verdict: pass.
Model-sha: 77356db335a1a5c3b7e2e14e864aa17af8bcf14c9b84a373bbfd57146b02ad52
Rules: 0.5.11
Scope: unchanged from rounds 1 and 2. This is an idea (theoretical, no runs), our version of Coefficient Giving's one-line RFP idea on research integrity: an AI-first team screening the trials behind Cochrane pregnancy and newborn reviews and WHO maternal and perinatal recommendations, at $1.94M over five years and 1.75 analysts at the defaults.
Preflight: pass. The scratchpad output was written with the fix commit (2745f127). Its one low, generated/ out of date, is the builder's and isn't blocking.
Previous round (scoped verification of fix commit 2745f127):
- #1 medium, the story counted the whole field's trials: **resolved**. `story.sentence` and all three formulas in `story.steps` now read `trials_to_screen` (8,000 × 0.75 = 6,000) instead of `field_trials`. The count is 1000 × 6000 × 1 × 0.6967 / 1,942,000 = 2.15 trials per $1,000, as round 2 expected. `story.ts --check` holds. The row `share_field_screened_if_full` is relabelled "Share of the trials left screened and followed through, at the planned size".
- The fix commit changed nothing in the result's chain. The only model changes are a label, an explainer, a new `source` object on a judgment row and the story text, so the result is unchanged at 0.7197. No new high or medium came from the fixes.

Lows from round 2, checked for the record (lows never reopen a round):
- #2, calcium wording: fixed. The write-up now says "after excluding trials for trustworthiness, eligibility or methodological flaws (the exclusions are disputed)", matching the page.
- #3, `share_unmasking` anchor: fixed. The explainer and the write-up now use Xu's conditional figures (20.6% changed, 3.9% completely different, about a fifth) and say most of those are redirects. The range {0.03, 0.1, 0.3} is unchanged and was not tuned.
- #4, `gain_unmasking` source: fixed. I checked the quote against the abstract (below), as the brief asked, because the builder wrote it from memory.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "How this model was checked" | The new round-2 sentence was put in front of the round-1 lows sentence. It reads "...three lows (...), all fixed. The lows were fixed: an unsourced count for the Medical Evidence Project dropped, ...", so the second "lows" seems to be the same round-2 lows, but it lists round 1's. | Write-up as of 2745f127. | Move the round-2 sentence after "...and freed money counted once." and start the old sentence "The first round's lows were fixed: ...". | none |
| 2 | low | source (context) | gain_unmasking | The WOMAN quote is verified, but the row's explainer doesn't mention that the trial's primary outcome, death from all causes or hysterectomy, did not fall (RR 0.97, 0.87–1.09). The fifth is the cut in the cause-specific outcome. The explainer already says the outcome is part of the patients' burden and judges well below 0.81, so the judgment {0.05, 0.15, 0.4} stands. | PubMed abstract 28456509: "The composite primary endpoint of death from all causes or hysterectomy was not reduced with tranexamic acid (... RR 0·97, 95% CI 0·87-1·09; p=0·65)". | Add to the explainer: "(the trial's composite primary outcome, death from any cause or hysterectomy, did not fall: RR 0.97)". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| gain_unmasking (WOMAN trial, new source object) | https://doi.org/10.1016/S0140-6736(17)30638-4 (abstract read via PubMed efetch, PMID 28456509) | verified | Lancet 2017 May 27;389(10084):2105-2116. The quote matches the Findings section word for word: "Death due to bleeding was significantly reduced in women given tranexamic acid (155 [1·5%] of 10 036 patients vs 191 [1·9%] of 9985 in the placebo group, risk ratio [RR] 0·81, 95% CI 0·65-1·00; p=0·045)". Only typography differs (the Lancet's middle-dot decimals). The title in the source object is the article's title without its subtitle (": an international, randomised, double-blind, placebo-controlled trial"), and the author is "WOMAN Trial Collaborators". Both are fine. |
| share_unmasking (Xu 2025, reworded anchor) | PMC12015725 | verified (round 2) | The 20.6% and 3.9% now in the explainer are the figures quoted in round 2's finding 3. 3.9/20.6 = 19%, "about a fifth". |
| write-up calcium sentence | cochrane.org calcium news | verified (round 2) | The new wording, "eligibility criteria, lack of trustworthiness, or methodological flaws", is the page's. |

## Drivers
Unchanged from round 2, because the fixes didn't touch the chain:
1. `mobiliser_share` (shared; 0.12–2.40).
2. `missing_data_discount` (shared; 0.14–1.44).
3. `years_brought_forward` (judgment, Jaidee 2010; 0.19–1.61).
4. `uptake_change` (judgment, Vogel 2019 and Ameh 2022; 0.18–1.44).
5. `share_unmasking` (judgment, Xu 2025, Weibel 2026; 0.35–1.79), then `gain_unmasking` (judgment, WOMAN, now sourced, and Magpie; 0.35–1.64).

What would most improve the model is still a measured anchor for how often correcting a maternal or neonatal recommendation for untrustworthy trials unmasks a real benefit or harm, and a measurement of an AI pipeline's sensitivity across a set of trials.

Re-stamped (2 Dec 2026): Round-3 lows fixed: gain_unmasking explainer notes WOMAN's primary outcome; write-up sentence order (no value changed). Mechanical: headline unchanged, against 2745f127.
