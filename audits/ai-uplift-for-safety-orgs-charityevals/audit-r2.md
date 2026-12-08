# Audit: ai-uplift-for-safety-orgs-charityevals, round 2 (scoped verification of round 1)
Result: 2.263e-4 daly/$ = 0.23 years of healthy life per 1,000 dollars (range 0.000–2.70, 19% of draws at or below zero, as audit-model prints them); cause median 0.532 (×0.43).
Verdict: pass
Model-sha: e41f35d3b6a94f261d9f89f9fbd12906281690733ceb0d89dc95b0aaf0e49dd0
Rules: 0.9.0
Scope: unchanged from round 1; budget about $3.09M.
Preflight: passes (only the low on the out-of-date simulation, the builder's step).
Auditor: the building agent, in a separate verification pass (no subagent tool was available; not independent).
Previous round (audit-r1.md: 1 high, 0 medium, 2 low):
- H1 (own adoption taken out twice): **resolved**: fb_counterfactual_adj now covers other providers only, at 0.5 (0.25 to 0.8); its explainer, fb_share_working's explainer and the write-up say own adoption sits in fb_share_working alone. Result 0.16 → 0.23, as round 1 predicted.
- Low 2: the explainer names the ceiling on reach. Low 3: noted in organisation_success's explainer.

No new high or medium. Top swings now: ai_catastrophe_chance, the misuse cut per million and mobiliser_share (shared); of its own judgments, fb_share_working, field_misuse_share and fb_work_years. The conflict of interest (the owner's company) is named in the summary, the write-up and the charity record; the product-subsidy version stays ruled out.

After the pass, the model's display name was shortened for the Ideas page (the site's 45-character limit); no row, route or text the verdict rests on changed, so the receipt is updated to the renamed model.
