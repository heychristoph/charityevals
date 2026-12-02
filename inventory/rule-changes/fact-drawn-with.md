# Rule change fact-drawn-with (1 Dec 2026)

A shared fact's drawn_with (a fact in its own file) now joins the two facts' draws in the simulation, as a row's drawn_with does; ranges only, best estimates unchanged. Applied in commit 58fbf1ed (src/engine/montecarlo.ts and its test); files changed: 2. 0 models moved; 0 receipts re-stamped (headline within 1%), 0 to verify, 0 other models moved more than 2×.

Rules 0.5.11 → 0.5.12 (patch, the same release as that day's new SAD fact version; montecarlo.ts is not among the files the rules fingerprint tracks); 0 receipts moved to 0.5.12, the 0 to verify stay on theirs until verified.

## Verification list

None.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|

## Ranges (audit-model, the page's 5%–95%)

The change is in `plan()` of src/engine/montecarlo.ts (a fact's `drawn_with` joins the draw groups, and a fact driver takes its group), with a test in montecarlo.test.ts. Headlines move by 0, so the table above is empty; only the ranges of models reading a fact with `drawn_with` can move:

| model | before | after |
|---|---|---|
| ambitious-impact-charityevals | 2.733 – 13.86 | 2.934 – 13.22 (its audited range, restored) |
| ai-first-animal-incubator-charityevals | 6.640e-5 – 0.001636 | 7.575e-5 – 0.001419 |
| drug-policy-alliance-charityevals | -0.003887 – 5.520e-4 | unchanged |
| novah-charityevals | 0.007348 – 0.2832 | unchanged |
| vawg-community-activists-aim | 0.8017 – 1.834 | unchanged |
