# Audit: danish-refugee-council-charityevals, round 6 (scoped verification)

Result: 0.009947 years of healthy life per $1,000 (range 0.004963 – 0.02738, as audit-model prints it); headline 0.00891 → 0.009947 (+12%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 21f2a85a8e3d2e68c7c44225157ebdaa2a310358a5ea63154e03fd82e08f6b98
Rules: 0.8.2
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: six evidence rows set to 1 (shl, pro, mna and others, old text quoted after "Was"); lfs kept and raised 0.75 → 0.85 (0.5-1 → 0.65-1); one legal and protection branch split, 0.55 → 0.8 (0.3-0.9 → 0.65-0.95).
Previous round: round 5 passed (no open high or medium).

## Checks

- **Only the rule's change.** The diff is evidence rows only. Set to 1: shelter (health effects without trials), mine action (casualty rates judged), site management, secondment, research and legal-integration rows, each with only "judgment, no study or evaluation" as its reason.
- **Kept and split rows are reasonable.** The livelihoods row keeps the harvest-and-market doubt (a named reason) at 0.85 (0.65-1). The legal and protection branch is half legal aid (not measured, so 1) and half protection (judged from psychosocial trials, 0.6, 0.3-0.9): the weighted 0.8 (0.65-0.95) follows.
- **Headline** matches the inventory (0.009947).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
