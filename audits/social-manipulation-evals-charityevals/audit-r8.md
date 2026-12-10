# Audit: social-manipulation-evals-charityevals, round 8 (scoped verification)
Result: -0.01413 years of healthy life per $1,000 (range -0.03457 to 5.075e-4, 82% of draws at or below zero)
Verdict: fail
Model-sha: 89f29a4ca5a63991bac0516ff48f4633a7dc25a585f61182db4dca031981496f
Rules: 0.15.2
Scope: round 7's open medium (safety stamp counted twice) and the changes of b4c42945 (`git show b4c42945`) for it, plus any new high or medium they introduced. No source or scope re-audit.
Previous round: round 7 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 7) | double count | unmodelled_benefits_adj | Resolved in the numbers: the stamp left the explainer and the range (best -8% to -5%: +5 +3 -3 -5 -3 -2 = -5%; low -25% to -20%, fair for the items left), and the formula reads safety_washing_share separately. Nothing else was dropped. Explainer and write-up (table line 63, bullet line 113) agree with the model. | - | resolved |
| 2 | medium (new) | contradiction with model | the model's route lists (`"what": "Harm: a good score used as a safety stamp..."`, handling catch-all, note "In unmodelled_benefits_adj, about -3%", near line 204; the route with rows ["unmodelled_benefits_adj"], share 0.015, note "-3%, down to -8%", near line 395) | Both entries still say the stamp is in unmodelled_benefits_adj at -3%, which is now false (the row's explainer says it is counted in safety_washing_share). The page's route list contradicts the explainer and the write-up table. | Set both entries to handling "modelled", rows ["safety_washing_share"], note "In safety_washing_share, the shared safety-washing share." | text only |

## Checks
- Placeholders in the write-up all name existing rows (checked by script).
- Grep of the write-up: no sentence says the AI cut includes Rethink's backfire chance; speed-up is stated in healthy years (capabilities_dollars_per_dollar), not a share.
- audit-model headline as above; audit-receipt Model-sha as above.
