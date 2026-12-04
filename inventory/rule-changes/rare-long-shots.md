# Rule change rare-long-shots (4 Dec 2026)

Rare single events (a chance under 2%) are drawn by stratifying, with 10,000 draws and their chance read from each draw, and the risk factor is anchored on the draws with them missed, so a positive long shot never lowers a headline. Applied by `/tmp/ps/apply-engine.sh`; files changed: 1. 0 models moved; 0 receipts re-stamped (headline within 1%), 0 to verify, 0 other models moved more than 2×.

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
| growth-policy-advocacy-aim | 0.0244 | 0.0154 |
| centre-for-effective-aid-policy-aim-2020 | 0.0062 | −0.078 |

Both are a 1% chance of success with small costs or harms in the other 99%: at the default setting (a chance
p weighs about p^1.5) the long shot counts at about a tenth of its odds, and with 10,000 draws the rest's
spread now shows. Centre for Effective Aid Policy turns slightly negative at the default (its expected value,
setting 10, stays positive: 0.122); before, 1,000 draws held about 10 successes and the figure was noise.

Every other model's stored simulation is unchanged (checked by regenerating it: only these two entries differ).

**Later in the same release:** the anchor misses only the events under 2%. A likely event that shares a rare event's key (the success a long shot needs first) stays in the draws the anchor is set on; before, it was missed too, setting the anchor on the failures. Neither model above shares a key with its long shot, so their figures are unchanged; the first model it reaches is prosocial-movement-charityevals (PR 99).
