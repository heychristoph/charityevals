# Audit: footpad-burn-turkeys-charityevals, round 8
Result: 1.018 ced/$ = 0.002699 years of healthy life per 1,000 dollars (range 0.000–0.06721, 78% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001187 (×2.274). Verdict: fix needed.
Model-sha: c5067f68c29369fa2fdcdbd9e3ad25ef2b129f1215607c0b511303e3905e4cdc
Rules: 0.9.1
Scope: scoped verification of rule broiler-fulfilment-2026 (inventory/rule-changes/broiler-fulfilment-2026.md), which lowered the shared `sad_factors.commitment_fulfilment_broiler` from 30% (15-50%) to 20% (8-40%). The model file is unchanged since round 7 (sha confirmed with `npx tsx scripts/audit-receipt.ts`). Idea model: a new US charity's footpad-standard campaign, as in earlier rounds.
Preflight: 1 blocking line (finding 1), plus one low (generated/distributions.json stale: `npx tsx scripts/summaries.ts`, the builder's).
Previous round: round 7 passed (name-only change); no open high or medium carried over.

The move: in a scratch copy with `facts/sad_factors.json` reverted to HEAD, `scripts/audit-model.ts` gives 0.003894; with the working tree's fact, 0.002699 (-31%), exactly the rule log's before and after. The fact is read in `implementation_adj` (the turkey pledges kept) and in `bcc_loss_sads` (the broilers' loss), as the formulas say, so the turkeys' gain and the broilers' loss both fall by about a third and their ratio is unchanged. Nothing else differs: the model file, its inputs and the other facts are the same. The move is the rule's, applied as it says. Whether a turkey model should read the broiler rate is out of scope; the move does not make it wrong (the model's own stand-in note says why it does, and the explainer says a footpad standard argues for more or less).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | missing-route | `routes` (model top level) | Preflight blocks: the model has no `routes` list. It predates rule 0.7.2 (impact routes), and round 7 was stamped on 0.7.1. Not caused by the fact change, but a blocking preflight line is high. | `npx tsx scripts/preflight.ts footpad-burn-turkeys-charityevals`: "high routes: no routes list" | Add `routes` listing every way the campaign could do good or harm (turkeys' footpad burn averted; broiler pledges slowed; price rise and demand effect; growers' space and litter cost; no pledge or charity closes), each decided (modelled, catch-all, left-out or ruled-out) with a rough share, per .claude/skills/build-cea/references/impact-routes.md. | None expected: the existing rows (turkey gain, `bcc_loss_sads`, `demand_side_effect`, the closing and no-pledge chances) are the routes. |
| 2 | medium | presentation | `implementation_adj` explainer | States the old shared figure: "our judgment at ACE's 30%, from 15% to 50%". The fact is now 20% (8-40%), judged below ACE's 30%. | model line 570 | Replace "(facts: sad_factors.commitment_fulfilment_broiler, our judgment at ACE's 30%, from 15% to 50%)" with "(facts: sad_factors.commitment_fulfilment_broiler, our judgment of 20%, from 8% to 40%, after the 2026 withdrawals from the Better Chicken Commitment)". Better, drop the numbers so it cannot go stale: "(facts: sad_factors.commitment_fulfilment_broiler, our judgment)". | None (text) |
| 3 | medium | presentation | `gaps` entry "Turkey pledges kept, at the shared broiler rate" | Note states the old figure: "(30%, from 15% to 50%)". | model line 801 | Replace "the shared rate for broiler pledges (30%, from 15% to 50%)" with "the shared rate for broiler pledges (20%, from 8% to 40%)", or drop the figures: "the shared rate for broiler pledges". | None (text) |

The write-up (writeups/footpad-burn-turkeys-charityevals.md) states no number for the shared rate ("the model takes the shared rate at which broiler pledges are kept"), and its "about a tenth ... a third" shares of the broilers' loss are unaffected because the turkeys' gain and the broilers' loss scale together. No change needed there.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `commitment_fulfilment_broiler` (shared fact, re-sourced by the rule) | https://thefern.org/2026/11/unbuilding-the-chicken-of-tomorrow/ | not re-fetched | Reading shared facts is not a finding; the rule's own change is out of this round's scope. |

## Drivers
Unchanged from earlier rounds, with the fulfilment rate now at its lower value: `sads_per_turkey_footpad_standard` (judgment), `win_years_counted`, `mobiliser_share`, `daly_per_sad`, `missing_data_discount` (all judgments); `commitment_fulfilment_broiler` is 8th in the tornado (0.001129-0.004986). The model improves most by the routes list, then by sourcing the per-turkey pain figure.
