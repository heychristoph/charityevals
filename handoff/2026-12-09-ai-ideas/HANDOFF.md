# Handoff: rework of Christoph's AI idea models (9 Dec 2026)
Delete this folder before merging the PR.

Branch: `claude/project-thread-rx48t5` (all work pushed). Not yet a PR.

## Scope
Christoph's change list of 9 Dec plus the staff-alumni family rule:
- 20 reworked or new catastrophic-risk idea models;
- alumni rows in 26 running and 14 other idea models;
- retired: open-source-ai-forecaster and forecaster-auditor, merged into ai-risk-forecasting-service.

## Audit state (latest audits/<id>/audit-rN.md)
**PASS:**
- uplift, grant-evaluator, forecasting-service, open-forecasting-contributions, worm, pluralism;
- darkweb monitoring and briefings, continual-learning, safeguard-drift-monitor;
- secret-loyalty, social-manipulation, agent-reputation, registry-verification;
- insurance-data, threat-modeling, adoption-benchmark, research-work-benchmark;
- 22 of the 40 alumni models.

**FIXED, NEEDS ONE VERIFICATION ROUND (use VERIFY.md and AUDIT-ALUMNI.md):**
- ai-liability-insurance-mandate (fixC: counterfactual 0.55, EU Code text), law-following-ai-eval (fixC: FraudBench removed).
- Alumni stale-prose fixes, text only except where noted:
  - allfed;
  - center-for-ai-safety (compute subtracted from staff: 3.582→3.475);
  - arms-control-association, blueprint, bulletin;
  - redwood (Constellation transfers excluded: 0.03281→0.03206);
  - securebio, metr, ibbis, ican, jhu-chs, nti, oversight-of-cot;
  - council-on-strategic-risks, horizon, mats, epoch, fas;
  - government-ai-watchdog (alumni mix fixed; result unchanged);
  - pauseai-global, independent-ai-auditors, iaps.

**Known lows left:** typed numbers in prose; some idea models' alumni_adj still applies evidence, leverage and success; and the `max(0,…)` guard in the template. One open medium is non-blocking: programme_share 0.85 is typed in many models and needs a shared fact.

## Rules learned today
- Never put generic template row ids or labels into a shared facts file: preflight id and label collisions break unrelated models. forecasting_org rows were renamed forecast_*; ai_work_benchmark.json was folded back.
- Memory: keep at most ~10 agents at once. Preflight takes ~50 s, audit-model ~50 s and summaries.ts ~3 min.

## Next steps
1. Run the verification round on the models listed above; fix and re-verify until each passes.
2. Run `npx tsx scripts/summaries.ts`, `npx tsx scripts/check.ts`, `npx tsc --noEmit` and `npx vitest run src`.
3. Delete handoff/, open the PR (it needs the attribution footer), and merge when green. Christoph's standing rule is to merge green PRs.
4. Report old vs new years per $1,000 for every model. Old values are in the PR #115–117 era audits; new values are in the latest audit files.
5. Tell the "Check AI models against cluelessness critique" thread that the branch merged.
