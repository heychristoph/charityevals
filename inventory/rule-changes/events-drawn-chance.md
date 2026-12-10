# Rule change events-drawn-chance (10 Dec 2026)

Every single event is drawn at its chance in that draw (a formula over drawn inputs included), not only rare ones; before, a formula event was drawn at its best-guess chance. Applied by a patch to src/engine/montecarlo.ts and docs/normalization.md; files changed: 2. 0 models moved; 0 receipts re-stamped (headline within 1%), 0 to verify, 0 other models moved more than 2×.

Rules 0.16.1 → 0.16.2 (patch); 0 receipts moved to 0.16.2, the 0 to verify stay on theirs until verified.

## Verification list

None.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|

## Stored simulations (generated/distributions.json), which the table above doesn't measure

The rule changes only the stored simulations, so no best guess moves and no receipt is touched. 89 of 717 stored simulations changed: every model with a single event whose chance is a formula over ranged inputs (most idea models, through `organisation_success` and `scale_share_if_running`; ballot measures, policy wins). The simulation's average, as a multiple of the best guess, moved by 5% or more in 8:

| model | average before | after | move |
|---|---|---|---|
| ai-worm-monitoring-charityevals | 1.159 | 1.831 | +58% |
| open-source-pluralism-research-charityevals | -0.517 | -0.6865 | +33% |
| animal-simulation-data-charityevals | 2.258 | 1.875 | -17% |
| animal-clauses-ai-policy-charityevals | 5.369 | 4.541 | -15% |
| reliability-tracker-charityevals | -0.4679 | -0.426 | -9% |
| darkweb-ai-misuse-monitoring-charityevals | 3.235 | 2.972 | -8% |
| aspca-charityevals-farm-animals | 1.527 | 1.414 | -7% |
| law-following-ai-eval-charityevals | 17.4 | 16.49 | -5% |

The rest moved by under 5%. Raised by a code review on PR 129 (the ballot-measure idea model), where the drawn chance and the expected chance the model divides by disagreed in each draw; the owner chose a separate engine change for every model (10 December 2026).
