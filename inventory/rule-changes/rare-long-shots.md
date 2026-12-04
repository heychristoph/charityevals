# Rule change rare-long-shots (4 Dec 2026)

Rare single events (a chance under 2%) are drawn by stratifying, and the risk factor is anchored on the draws with them missed, so a positive long shot never lowers a headline. Applied by `/tmp/ps/apply-engine.sh`; files changed: 1. 0 models moved; 0 receipts re-stamped (headline within 1%), 0 to verify, 0 other models moved more than 2×.

Rules 0.8.4 → 0.8.5 (patch); 0 receipts moved to 0.8.5, the 0 to verify stay on theirs until verified.

## Verification list

None.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|

## Page figures (the risk factor), which the table above doesn't measure

The rule changes only the stored simulations (generated/distributions.json), so no best guess moves. Two
models carry a single event under 2%; their page figures at the default long-shot setting (years of healthy
life per $1,000) move with the better-sampled draws:

| model | before | after |
|---|---|---|
| growth-policy-advocacy-aim | 0.0244 | 0.0219 |
| centre-for-effective-aid-policy-aim-2020 | 0.0062 | 0.0081 |

Every other model's stored simulation is unchanged (checked by regenerating it: only these two entries differ).
