# Audit: family-planning-radio-charityevals, round 2
Result: 0.004499 uov/$ = 1.436 years of healthy life per 1,000 dollars (range 0.000-6.268, 21% of draws at or below zero, as audit-model prints them). Verdict: pass.
Model-sha: 3c76d3fe55441b84e7d92fa175f7d13916ca2484863254b3643e2f2028fbf16c
Scope: round 2, scoped verification (audit-cea "Rounds", idea models): round 1's high and medium and the changes made for them, plus any new high or medium they introduced. **Not independent**: the builder's own pass (no Agent tool in this session; the coordinator declined to spawn an auditor). Blind rules as round 1.
Preflight: pass (no blocking line; the same two lows: simulation not stored, usage.json stale, both need scripts/summaries.ts, not run on a shared machine). check.ts: all models valid.

Changes since round 1 (row values; text otherwise): share_reached 0.2/0.4/0.6 -> 0.3/0.5/0.7, relabelled "recall hearing the campaign"; implementation_adj 0.75/0.9/1 -> formula 1 with the reason; cyp_added relabelled "counted, after adjustments and discounts"; story wording; mcpr_increase_exposed and external_validity_adj explainers name the all-women population and the "ever heard" exposure.

Previous round:
- H1 (share_reached measured as "regularly" against an effect per woman who ever heard): resolved. The row is now the recall share, the same measure as NURHI's exposure (Table 3: "Ever heard ... NURHI radio spot/jingle") and as its anchors (DMI 75-82% recognition, NURHI 74.7%); the best guess 0.5 sits below those full-intensity campaigns for a budget under half DMI's per person. Effect x1.25.
- M1 (missed broadcasts cut twice): resolved. implementation_adj is 1, the explainer says the anchors' measured recognition already carries missed broadcasts. campaign_cost_per_cyp reads it (now 1): no cycle, attribution_share_shared 0.953 -> 0.96. Effect x1.11 (with the credit step).

New result: 1.052 x 1.25 x 1.111 x (credit 0.96/0.953) ≈ 1.47, audit-model 1.436 (the lives-added term and the age slider are not linear in these): consistent. No new high or medium: the reach (0.5 x 0.696 of 2.62M married women ≈ 0.91M) stays under the full-intensity campaigns' ~75% recognition (I3); success counted once (I4); years and waits unchanged (I1).

Lows left (round 1): L2 done (explainers); L3 spread (no change, said in the summary); estimate-age slider note (artefact of the blind date).
