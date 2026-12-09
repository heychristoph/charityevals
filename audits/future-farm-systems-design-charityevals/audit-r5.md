# Audit: future-farm-systems-design-charityevals, round 5
Result: 0.04346 ced/$ = 1.153e-4 years of healthy life per 1,000 dollars (range 0.000–0.002517 ced/$, 74% of draws at or below zero, as audit-model prints them); cause median 0.001225 (×0.094). Verdict: pass.
Model-sha: 33d1c4365b626f3cb70170fd67e172c2ec61f69d0693069944000aa3ab178c31
Rules: 0.9.1
Scope: unchanged since round 4 (model file and write-up untouched). Scoped verification of rule broiler-fulfilment-2026 (shared fact sad_factors.commitment_fulfilment_broiler 30% (15-50%) to 20% (8-40%)); no re-audit of scope, sources or structure.
Preflight: pass (no blocking problem; one low: generated/distributions.json is out of date, run `npx tsx scripts/summaries.ts`, the builder's step)
Previous round: round 4 was a name-only re-stamp with no high or medium; round 3 passed. Nothing open.

Checks:
- Headline move is the rule's: 0.0001729 to 0.0001153 is x0.6669, equal to 20/30 (0.6667). The model reads the shared fact in two rows (`implementation_adj` = fulfilment * farmer_response_share, `barn_implementation_adj` = fulfilment * barn_farmer_takeup), both linear in it, and the tornado shows the fact at 0.08-0.40 as the rule says. Applied as the rule says; no other source of movement.
- Nothing else changed: the model and write-up files are unmodified (git status clean for both; Model-sha equals round 4's). The only shared-fact diffs are sad_factors.json (this fact) and the re-sourced preemption fact in farm_animal_laws.json, which this model does not read (0 matches for "preemption").

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | implementation_adj (explainer, model line 866) | The explainer states the old shared figure: "our judgment at ACE's 30%, from 15% to 50%". The shared fact is now 20%, from 8% to 40%, and no longer anchored at ACE's 30%. | facts/sad_factors.json commitment_fulfilment_broiler best 0.2, low 0.08, high 0.4 | In the explainer replace "(facts: sad_factors.commitment_fulfilment_broiler, our judgment at ACE's 30%, from 15% to 50%)" with "(facts: sad_factors.commitment_fulfilment_broiler, our judgment, 20% from 8% to 40%)", or better drop the figures and keep "(facts: sad_factors.commitment_fulfilment_broiler)" as barn_implementation_adj's explainer does, so it cannot go stale again. | none (text) |
| 2 | low | comparability | whole model | audit-model flags far-below: 0.094x the cause median (was about 0.14x before the rule). Row found: the idea-stage chain (win_years_counted, mobiliser_share, barn_commitment_chance, missing_data_discount) plus the rule's x2/3 on both branches; an idea model, never ranked. | audit-model output | None: the evidence supports a note; do not tune toward a peer. | none |

Write-up (writeups/future-farm-systems-design-charityevals.md): no mention of the 30% or 15-50% shared figure; the fulfilment rate appears only as "the shared fulfilment rate applies" (line 42), and the 15%/20%/30% figures in line 77 are other inputs' history. Nothing to fix.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source of this model changed. The shared fact's new source (FERN, Nov 2026) is the rule's, not re-audited here. |

## Drivers
Unchanged in kind: win_years_counted, mobiliser_share, daly_per_sad, missing_data_discount, engaged_vendor_share (all judgments); commitment_fulfilment_broiler (shared judgment, 8-40%) is 8th in the tornado, 4.6e-5 to 2.3e-4.

Re-stamped (8 Dec 2026), rule broiler-fulfilment-2026: wording: explainers and route note quote the lowered shared broiler fulfilment rate (rule broiler-fulfilment-2026). Mechanical: headline 0.0001729 → 0.0001153 (−33%), 15 rows changed, against e1305230.
