# Handoff: animal welfare follow-up (2026-12-09)

Branch: `claude/project-thread-32bwdh` (pushed). No PR open yet. Christoph's standing rule: fix audit findings yourself, open the PR, merge when CI is green.

## Done on this branch (after PR 118, merged)
- Rules 0.13.0 coalition-credit: `facts/coalition_credit.json` (shared credit pools: Brazil school meals, US institutional meals, Tesco shrimp, US cage-free pledges; test `src/engine/coalition-credit.test.ts`), `facts/cage_free_counterfactual.json` (pledge stage nets US state laws; accountability 0.2 shared), MFA hen flow cap. 0.13.1 docs/test patch.
- Rules 0.14.0 pledge-cost: corporate pledges carry compliance cost (docs/normalization.md 2.21, INV-28), egg/pork leakage split, egg-to-chicken substitution. Corporate-campaign template: cost on its own branch (cost_adj without the evidence step).
- FarmKind and ACE fund read `#ace:the-humane-league` again (imports must reproduce the source's conclusion; our THL models are much lower: known disagreement shown in text).
- All 19 edited models re-verified: pass (audits/<id>/ latest rounds). Main merged in (rules renumbered; 0.14.1 patch for the merge).
- Proposals and briefs: /mnt/project-files/proposals/followup/ (project files).

## Pending
1. Confirm `npm run check`, `npx tsc --noEmit` (both passed after merge) and `npx vitest run src` (bust the import.meta.glob cache first: append a comment to src/lib/data.ts, run, `git checkout src/lib/data.ts`). Expected: all pass.
2. Open the PR (template .github/pull_request_template.md), merge when green.
3. Open lows (optional): see latest audit rounds (e.g. CIWF "three eighths" -> "about a third", Asia "falls below zero" wording, OWA gaps share 0.08).

## Queued by Christoph (next, after the PR)
- "A won reform would have happened anyway N years later" (default 5, range 1-20) is a global value slider: replace with per-intervention evidence-based defaults with ranges, drop it from value sliders; find every model using it (all causes).
- Model Animal Equality and Fish Welfare Initiative (flag first if the result would be a press risk for them).
- Shared cattle/dairy suffering figure (replace "cattle as pigs" stand-in in diet meals) and a live transport/export term, shared and MECE.

## Gotchas
- Machine memory-starved: run tsx/vitest one at a time (`flock /tmp/tsx.lock ...`).
- Edit model JSON by raw string replacement only (re-serialising reformats the file).
- rule-change.ts needs a clean tracked tree; after value edits run scripts/summaries.ts and scripts/headlines.ts --snapshot.
