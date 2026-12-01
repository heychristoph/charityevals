# Backtest report: Aquatic Life Institute (build-cea, blind), batch 2026-12-b

Model: `models/animal-welfare/aquatic-life-institute-charityevals.json` (id `aquatic-life-institute-charityevals`), write-up `writeups/aquatic-life-institute-charityevals.md`, audits `audits/audit-r1.md` to `audit-r3.md` (round 3 passes, Model-sha 4b9971306b4b0f13523e685c6a2e1922ee03d9904ae32f73894784dd2f8eae80, matching the model as left).

## Bottom line

- Native: **0.215 SADs averted per dollar of ALI's cost** (`sads_per_dollar`; a mix of 2026-basis fish SADs and 2025-basis shrimp SADs), 0.0903 SADs per donor dollar after the next-dollar step; **0.0318 chicken-equivalent pain days per dollar you give** (`ced_per_donor_dollar`).
- **3.64e-6 years of healthy life per $1,000** at the defaults.
- Range as the page shows it (5–95% of the simulation): 3.19e-8 – 4.47e-5; no draws at or below zero.
- Joint low–high, every input at its end: 1.77e-14 – 148. With the shared assumptions at their defaults: 1.67e-10 – 0.279. The model's own ranges only (shared facts and assumptions at their best): 4.36e-8 – 1.98e-4.
- Against the ranked animal-welfare median (5.45e-5): ×0.067. The gap comes from the slaughter-only per-animal gain (minutes of suffering per fish or shrimp) and the fish and shrimp welfare ranges, not from scope (see below).

## Canonical rows (defaults)

| Row | Value |
|---|---|
| program_spend | $667,972 (2025 programme expenses, all three lines) |
| overhead_ratio | 1.430 |
| cost_total | $792,200 (average 2023–2025 real spending, 2025 dollars, incl. overhead) |
| animals_per_year | 2.29e10 (ASC fish 4.0e8 + ASC shrimp 2.25e10 + Co-op prawns 3.8e7; reading only) |
| sads_per_animal_year | 0.0034 (reading only; per animal whose slaughter changes) |
| years_of_impact | 5 ($win_years_counted) |
| years_until_effect | 2.99 (reading only; ASC 3, Co-op 2) |
| wait_discount | 0.890 |
| discounted_years | 4.12 |
| evidence_adj | 1 |
| counterfactual_adj | 0.599 (reading only; ASC 0.6, Co-op 0.5) |
| attribution_share_shared | 0.192 (reading only; ASC fish 0.25, ASC shrimp 0.15, Co-op 0.4) |
| attribution_share | 0.0463 (× period share 0.8 for ASC × mobiliser 0.3) |
| implementation_adj | 0.660 (reading only; ASC fish 0.6, ASC shrimp 0.7, Co-op 0.55) |
| missing_data_adj | 0.5 ($missing_data_discount; every branch thin) |
| total_adj | 0.00892 |
| unmodelled_benefits_adj | 0.10 (side effect, catch-all) |
| outcome_total | 170,300 SADs per average year |
| staff_cost_share | 0.740 (990 salaries $706,611 ÷ $955,449) |
| salary_gap | 0.35 (@staff_pay.gap_advocacy) |
| donor_cost_share | 1 ($resource_shares off) |
| marginal_vs_past_average | 0.42 (@next_dollar.aquatic_life_institute, new: room 0.7 × use 0.6 × run 1.0) |
| ced_per_donor_dollar | 0.0318 |

Year modelled: wins of **2023–2025** against average 2023–2025 spending (2025 Form 990 the latest year; ALI has filed full 990s only since 2023, all unaudited, cash basis). `estimate_basis`: **past_average** (the template's; reads the next-dollar figure).

## Programmes and funding weights

Form 990 2025 Part III: public and corporate policy $318,718 (48%), coalitions / Aquatic Animal Alliance $185,878 (28%), certifier campaign $163,376 (24%). All three are covered by the one model (one line in `charities/aquatic-life-institute.json`, $667,972): the wins are credited against all programme spending, the alliance being carried as a cost of the wins it supports.

Branches, by share of the result at the defaults:
- **ASC Farm Standard, crustacean slaughter rule (4.2.3)**, `ascshrimp_`: about 68%. Certified shrimp (6% of world farmed shrimp, about 22.5 billion a year) must be killed at once in ice slurry from May 2028; 15% now die slowly; a quick kill spares 50% of the shared shrimp-stun figure.
- **ASC Farm Standard, finfish stunning rule (4.1.3, Appendix 12.5)**, `asc_`: about 29%. About 400 million pangasius, tilapia, seabass/bream and other fish a year must be stunned from May 2028 (salmonids, wrasse and lumpfish already were).
- **Co-op prawn stunning pledge (2025, by 2027)**, `coop_`: about 3%.
- Catch-all share (10% on top): other ASC welfare rules, ablation-free sourcing, BAP's ablation ban, other certifiers and retailers (Hilton Foods, Tesco, M&S), EU/UN/Nepal policy.

No programme of a tenth or more of spending is left out. Policy-line outcomes that are not modelled: the octopus-farming bans (left out, about 4% of the result by a rough count, see below).

## Audit rounds

| Round | High | Medium | Low | What changed |
|---|---|---|---|---|
| 1 (full, opus) | 1 | 3 | 10 | New fact `sads_per_farmed_fish_stunned` 0.05 (0.01–0.2) → 0.015 (0.004–0.1), re-anchored on Welfare Footprint's trout pain-track (Schuck-Paim et al. 2025); ALI's ASC credit 0.35 → 0.25; ASC tilapia from a snippet (96,088 t) → ASC Impacts Report portions (65,000, later 68,000 t); the Farm Standard's crustacean slaughter rule added as a branch; Co-op counterfactual 0.8 → 0.5; beneficiaries by result share; labels, next-dollar kind and write-up placeholders. Result 5.76e-6 → 2.64e-6. |
| 2 (verification, opus) | 1 | 2 | 5 | Share of ASC shrimp dying slowly 0.05 → 0.15 (0.05–0.4) on Rethink Priorities' slaughter-practice table; separate shrimp credit share 0.15 (Shrimp Welfare Project on the same ASC working group); story sentence fixed; gain-vs-stun range to 0.2–1.5; catch-all 0.15 → 0.10; tilapia 68,000 t; gap shares and beneficiaries reweighted. Result 2.64e-6 → 3.64e-6. |
| 3 (verification, opus) | 0 | 0 | 4 | Pass. Fixed after it (write-up only, value-preserving, model sha unchanged): "What drives the result" now names the shrimp gain and shared shrimp figure; "SWP led" softened to "sat on the same working group". Not fixed (listed): the shrimp rule reuses the fish rule's period share 0.8 (auditor suggests 0.9, +8.5%: a value change, left for a later round); the shrimp-stun note should cite SWP's own page; the story questions have no shrimp-rule question (changing the model's text would need a re-stamp, which can't run in the sandbox). |

Round 3 was cut off once by an API rate limit and resumed after the reset; it completed.

## Shared data and proposals added

- `facts/sad_factors.json` `sads_per_farmed_fish_stunned` (2026 basis, judgment 0.015, 0.004–0.1), registered in `SAD_FACT_VERSION` (src/engine/templates.ts).
- `facts/next_dollar.json` `aquatic_life_institute` (0.42, 0.2–0.75).
- `charities/aquatic-life-institute.json`: `spending` and one line; `scripts/beneficiary-countries.ts` entry.
- Proposal `.claude/skills/build-cea/templates/proposals/2026-12-01-corporate-fish-shrimp-implementation-lint.md`.

## Sources not accessed

- ALI's 2025 Annual Report on Google Drive: the research subagent read it (quotes on budget, alliance size, wins), but the auditor could not (sign-in wall), so those quotes are unverified by the audit.
- fishcount.org.uk (403); ResearchGate tilapia-certification paper (snippet only; its figures were dropped from the model's values after round 1, kept only as the tilapia range's high end); seafoodsource (403); PMC behind bot checks (abstracts used).
- No ASC certified tonnage for seabass/seabream or shrimp by species was found (judgments; ASC's shrimp share checked against the Certifications and Ratings Collaboration's 348,218 t for 2023).
- `scripts/summaries.ts` could not run (the sandbox is not a git repository), so `generated/distributions.json` is stale for this model (a low preflight line).

## Blind-rule incidents

- None of substance. No ACE page, sheet or post on ALI was opened; no evaluator cost-effectiveness figure for ALI appeared in any search snippet.
- `docs/normalization.md` in the sandbox still mentions "ACE's ALI sheet" (as the source of a 2024 shrimp SAD weight and a ×3.18 pain term, `'SADs Estimate'!B16`): the text-removal step missed the abbreviation. It was seen while reading section 2.4; no link was opened and no figure used. ali.fish links to the ACE review; only the link text was seen.
- `scripts/check.ts` prints an "evaluator" figure on this model's line (the auditor noted it; not used).
- I read `evaluation/cloud-finish.sh` with `git show HEAD:` in the clone (the harness script itself, not a model or history of models).

## Skill and template issues (for fixing the skill)

1. **No recipe for a certifier's standard.** corporate-campaign covers pledges; ASC/BAP standards needed choices the skill doesn't make: count only species whose rule is new, treat farms leaving the scheme as non-delivery, use the standard's species deadlines. Proposal filed.
2. **The pledges-kept lint fires on fish and shrimp branches** although its own text exempts them; no waiver kind exists for a lint shared read. Proposal filed.
3. **No shared SAD figure for fish slaughter/stunning**, the main lever of most fish-welfare charities; the build had to add one (now a judgment anchored on Welfare Footprint's trout pain-track). It should be owned centrally, with a matching figure for shrimp killed quickly in slurry vs slowly in air (this model uses a judged share of the stun figure).
4. **Intensity weights for "hurtful" and "excruciating" pain** in 2026-basis SADs are not stated anywhere central; facts use ad hoc weights (the in-ovo chick note uses "between disabling and excruciating" ≈ 2× disabling; this fact uses excruciating ≈ 3, hurtful 0.1).
5. **Fish and shrimp welfare ranges and SAD versions are mixed in one model** (2026 fish, 2025 shrimp); the reading-only `sads_per_animal_year` then mixes versions. The template should say how to label it.
6. **INV-9 fires on the word "death"** in a shrimp explainer ("a slow death in air"), asking for `$life_value_multiplier`; animal models need an exemption.
7. **Octopus has no welfare range or SAD figure** in facts, although normalization.md's species table lists RP's octopus figure; octopus-farming bans (a common animal-policy win) can't be modelled.
8. **`scripts/summaries.ts` and `scripts/restamp.ts` need git**, which a blind sandbox lacks; preflight's "simulation out of date" line can't be cleared and a value-preserving fix after a passing round can't be re-stamped.
9. **Research.md says `scripts/fetch.sh` writes to `$TMPDIR/charityevals-fetch`**, by default under /tmp, outside the blind run's allowed paths; runs must set TMPDIR to their scratch folder (the prompt doesn't say so).
10. A catch-all share judged before a large branch was added grows with that branch; the skill could say catch-alls are judged against the modelled branches they actually stand beside.

## Not modelled or improvised

| Part | Handling | Rough share |
|---|---|---|
| Octopus-farming bans (Washington, California 2024; other bills), ALI a supporter | left out (no octopus figures; probably no farm planned in those states) | about 4% of the result |
| Running the Aquatic Animal Alliance (coalitions line) | no branch; its cost carried by the wins it supported | 28% of programme spending (cost in, no own benefit) |
| ASC Farm Standard's other welfare rules (density, water quality, handling, training) and ablation-free shrimp broodstock sourcing | catch-all (`se_other_wins_share`) | about 4% of the result |
| BAP's 2030 eyestalk-ablation ban, other certifiers (RSPCA Assured, Certified Humane), retailers' policies (Hilton Foods 2024, Tesco, M&S, Iceland) | catch-all | about 3.5% of the result |
| EU, UN, FAO, WOAH, Nepal policy work, alliance letters (no rule won) | catch-all | about 1.5% of the result; its spending (part of the 48% policy line) counted in cost |
| ASC seabass/seabream tonnage | stand-in judgment (50,000 t) | about 9% of the result (a third of the fish branch's fish) |
| World farmed shrimp tonnage behind ASC's 6% | stand-in judgment (7.5 Mt), checked against an independent 2023 figure | scales the 68% shrimp branch |
| Share of ASC shrimp now dying slowly, and the gain of a quick slurry kill over it | judgments anchored on Rethink Priorities' shrimp chapter (15%; 50% of the shared stun figure) | drive the 68% shrimp branch |
| Suffering a fish stun spares | new shared judgment (0.015 SADs, 2026 basis) | drives the 29% fish branch |
| ALI's credit shares (fish 0.25, shrimp 0.15, Co-op 0.4), counterfactuals and delivered shares | judgments; no resource counts exist | all of the result |
| Stunning and slaughter compliance costs to farms | one explainer line (voluntary standard, no regulator's analysis), not a negative row | small, unquantified |
| Fish-price effects of stunning costs on how many fish are farmed | not counted | very small |
