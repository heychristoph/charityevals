# Rule change rare-long-shots (4 Dec 2026)

Rare single events (a chance under 2%) are drawn by stratifying, with 10,000 draws and their chance read from each draw, and the risk factor is anchored on the draws with them missed, so a positive long shot never lowers a headline. Applied by `/tmp/ps/apply-engine.sh`; files changed: 1. 0 models moved; 0 receipts re-stamped (headline within 1%), 0 to verify, 0 other models moved more than 2×.

Rules 0.11.2 → 0.11.3 (patch); 0 receipts moved to 0.11.3, the 0 to verify stay on theirs until verified.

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
| growth-policy-advocacy-aim | 0.0123 | 0.0156 |
| centre-for-effective-aid-policy-aim-2020 | 0.0062 | −0.056 |

Both are a 1% chance of success with small costs or harms in the other 99%: at the default setting (a chance
p weighs about p^1.5) the long shot counts at about a tenth of its odds, and with 10,000 draws the rest's
spread now shows. Centre for Effective Aid Policy turns slightly negative at the default (its expected value,
setting 10, stays positive: 0.128); before, 1,000 draws held about 10 successes and the figure was noise.

Every other model's stored simulation is unchanged (checked by regenerating it: only these two entries differ).

**Later in the same release:** the anchor misses only the events under 2%. A likely event that shares a rare event's key (the success a long shot needs first) stays in the draws the anchor is set on; before, it was missed too, setting the anchor on the failures. Neither model above shares a key with its long shot, so their figures are unchanged; the first model it reaches is prosocial-movement-charityevals (PR 99).

**And:** a rare key is stratified at the least chance its rare events have in each draw, not at their best guess, so every draw where the long shot happens falls in the stratum. Before, where the chance had a range, the draws with a higher chance than its best guess happened outside the stratum at many times the weight, and the figure swung from seed to seed (prosocial-movement-charityevals' default figure ran from 0.04 to 0.60 across 20 seeds). The two models above have a range on their chance, so their figures moved again a little; the table gives the final ones, against main as of 9 December 2026 (rules 0.11.2).

**Patch, 9 December 2026 (rules 0.11.4):** half the draws, not a tenth, fall in a rare key's stratum, and a stored simulation with a rare event takes 100,000 draws (`RARE_STORED_DRAWS`), not 10,000 (a page re-simulating after the reader's edits still takes 10,000). At 10,000 draws the weighted harm tail of prosocial-movement-charityevals' long shot moved its default figure from 0.15 to 0.50 across 20 seeds (audit round 8); at 100,000 ten seeds give 0.33 to 0.39 (as the page reads it, every model's stored simulation loaded; audit round 9). A draw now reads the long shot's chance from the rows the headline already computes, and the anchor's middle from the first 10,000 draws, so a stored simulation of such a model takes about 20 seconds. The two models with a rare event move at the default setting: growth-policy-advocacy-aim 0.0156 → 0.0171, centre-for-effective-aid-policy-aim-2020 −0.056 → −0.012 (still slightly negative; 0.147 at the expected-value setting). No best guess moves.
