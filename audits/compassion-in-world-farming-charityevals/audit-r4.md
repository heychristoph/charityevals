# Audit: compassion-in-world-farming-charityevals, round 4 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.004745 years of healthy life per 1,000 dollars (0.8019 ced/$), unchanged from round 3: the fix is text only. Composition from round 3's rows: Chinese award winners' caged hens 25% of the net result, extra emissions -5.4%.
Verdict: pass
Model-sha: a8993c15cd10381c3a6e0bb9bc1551bd538c74c5a4351702942b7a0dcdfe7d97
Rules: 0.11.1
Scope: the fix commit df130819 (`git diff 38123601..df130819`: two explainers and one write-up paragraph).
Previous round: round 3 finding 1 (medium, composition words in the write-up): resolved. 'carry about a quarter of the result' (25% net) and 'take off about a twentieth' (5.4%) match the rows. Finding 2 (low, se_extra_birds_share explainer): also done: 'about 1.7 of the 2.4 SADs ... less the 0.76' matches lives.sads_per_broiler 2.413, sads_per_broiler_bcc 0.7607 (2.413 - 0.761 = 1.65); '10% of the gain' still holds. Finding 3 (low, bcc_sads_per_chicken explainer): done: 'about 0.8 days a broiler on the 2026 basis' matches the fact (0.79).

No open finding.

## Checks
- Result re-run: 0.004745 (engine), as round 3.
- Preflight: passes, no blocking line (low: simulation out of date), same as main.
- No value changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to the fix. |

## Drivers
Unchanged from round 3.
