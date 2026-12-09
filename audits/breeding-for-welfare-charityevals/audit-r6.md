# Audit: breeding-for-welfare-charityevals, round 6
Result: 7.706 ced/$ = 0.02044 years of healthy life per 1,000 dollars (range 0.000–0.5477, 88% of draws at or below zero, as audit-model prints them from generated/distributions.json, which is stale for this model); headlines.ts 0.0204407. Verdict: pass.
Model-sha: 44e09db91f2ed1aa009ddca502f047f56f5f6e4232e71175fd82903606c02709
Rules: 0.8.0
Scope: a scoped verification round (round 2 and later) of the fix for round 5's one medium, made in e077659c (HEAD). That commit changes this model and its write-up. It also touches writeups/china-animal-welfare-charityevals.md, which is outside this audit. No shared fact or waiver changed. The model is unchanged otherwise: an I11 idea that explores broiler and laying hen breeders and then picks one. Its budget is $1.854M over five years. At the best guesses:
- broilers: about 8.8 ced/$ if picked (9.81 before), weight 0.7;
- laying hens: 5.08 ced/$ if picked, weight 0.3.

The pick does not flip. `scripts/summaries.ts` was not run, per the brief, so the page's range and zero share above are from the stale stored simulation.
Preflight: pass. Its two lows are generated/distributions.json and usage.json being out of date, which the summaries run clears.
Previous round (round 5):
- 1 medium, dwarf-dam broilers' growth not counted: **resolved**. The new row's size holds up against sources, but its cited link does not carry the claim (low 1 below).
- Lows 2 and 3: not in scope, and lows do not re-open a round.

Effects below are from the point value 0.02044, each change alone, run through audit-model on scratch copies.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `broiler_dwarf_dam_growth_side_effect` explainer | **The link in the explainer does not support its claim, and the best guess is a little high.** The explainer says trials of dwarf-dam progeny report lower slaughter weight, "e.g." an AGRIS record. That record is Mincheva et al. 2015. It compares the dwarf hens themselves with their sisters (body weight −29%, egg weight −5.7%). It reports nothing about their broilers. The claim is in other papers:<br>• Tona et al. 2004: dwarf dams keep "progeny broiler chick weights at 1 d of age … but with lower weight at slaughter";<br>• Whiting and Pesti 1984 put the size: 78 g lighter for males and 34 g for females at 49–50 days, "approximately 1.2 days growth for males and .8 days for females" (about 1–3% of weight);<br>• Tahir et al. 2011 find 45 g and 27 g, not significant.<br>"A few per cent lighter" is therefore at the top of the evidence, which points to about 1.5–2%. On the explainer's own chain that is about −5% to −7%, not −10%. | AGRIS record fetched (abstract text); Consensus search: Tona et al. 2004 (doi:10.1093/ps/83.3.507), Whiting and Pesti 1984 (doi:10.3382/ps.0630425), Tahir et al. 2011 (doi:10.3382/ps.2010-01165). | Replace the AGRIS link with Tona et al. 2004 (https://doi.org/10.1093/ps/83.3.507), and anchor the size on Whiting and Pesti 1984 (https://doi.org/10.3382/ps.0630425: about 1 day of growth, about 2% of weight). Set the best guess to −0.06 and the range to −0.15 to 0. | +3.6% at −0.06 (→ 0.02117) |
| 2 | low | presentation | write-up "How the impact would happen" table; "More animals for the same product" | The write-up's routes table does not list the new modelled harm. The model's `routes` has it at 0.07. The table's "More animals for the same meat or eggs … about 1%" row and the paragraph in "What we're unsure of" describe only the slower-growth side effect. "Counting once" and the history paragraph do mention the new harm. | Write-up lines 20–31 and 73; `routes` entry "Broilers from dwarf dams grow lighter". | Add a table row: "Broilers from dwarf dams grow lighter (parent-stock part of the ask) \| modelled (harm) \| under a tenth \| More broilers raised or each grown about a day longer". Add one sentence to the parent-stock paragraph (line 69). | none |
| 3 | low | missing-adjustment | `broiler_never_started_good` | The never-started row reads the whole dwarf-dam share as extra birds. The new explainer says the cost is "either more birds or each bird grown a day or two longer". The grown-longer part adds no lives, so the good of extra lives is overstated, but only with the settings for lives that never start and for pain-free time, which are both 0% by default. | Formula of `broiler_never_started_good`; explainer of the new row. | Say in the explainer that the row treats the whole share as extra birds, an upper end. Or multiply the dwarf-dam term by a judged share that is extra birds (e.g. 0.5). | none at the defaults |

## Previous mediums, checked

**R5-1 (medium), dwarf-dam broilers' growth: resolved.**

The new row is `broiler_dwarf_dam_growth_side_effect`:
- domain signed, kind judgment, `side_effect: "added"`;
- best −0.10, range −0.25 to 0;
- inside `broiler_outcome`'s `(1 + …)` beside the slower-growth side effect;
- read by `broiler_never_started_good` in the sum of the two side effects.

The sign is right. The harm is negative in the outcome. In the never-started row the minus sign turns it into a positive good of the extra lives, which is 0 at the defaults.

The chain is 0.1 chance that a commitment includes dwarf dams × about 3% lighter × about 1.8 2025 SADs per broiler life (5.2 in 2026 SADs) ≈ 0.0054 SADs. Against the branch's 0.050 SADs per broiler that is about 10%. The arithmetic is right; the 3% is high against the sources (low 1).

No double count:
- the shared fact `sads_per_broiler_breeder_hunger_selection` counts only the breeder hens' hunger (round 5);
- the slower-growth side effect is about the main ask's growth, and its best guess is 0;
- the new row is the one place the broilers' lighter weight from dwarf dams is counted.

Timing: the row is a share of the branch result, so it builds up with the parent-stock gain on the same timing.

Effect: with the row at 0 the result is 0.02226, as in round 5; with the row at −0.10 it is 0.02044 (−8.2%). That matches round 5's estimate.

Route: added as modelled harm, share 0.07. A rough check gives about 0.08. The two agree.

Write-up: "Counting once" has the new sentence. The history paragraph gives "{{row:…}} of its result (from −25% to none)" and "about 0.0204", which matches headlines.ts (0.0204407). The summary has no typed result.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `broiler_dwarf_dam_growth_side_effect` (source) | https://edepot.wur.nl/217695 | verified | p. 5: "the use of dwarf or other slower growing genotypes is unacceptable for economic reasons in many cases" (PDF text) |
| same (explainer link) | https://agris.fao.org/search/ru/records/6473aa6813d110e4e7a7c441 | unsupported | Mincheva et al. 2015 is about the dwarf hens (−29% body weight, −5.7% egg weight), not their broilers' slaughter weight (low 1) |
| proposed | https://doi.org/10.1093/ps/83.3.507 | verified (abstract) | Tona et al. 2004: "maintaining progeny broiler chick weights at 1 d of age … but with lower weight at slaughter" |
| proposed | https://doi.org/10.3382/ps.0630425 | verified (abstract) | Whiting and Pesti 1984: 78 g (males) and 34 g (females) lighter, "approximately 1.2 days growth for males and .8 days for females" |

## Drivers

The tornado is unchanged in order from round 5:
1. `$mobiliser_share`, `$win_years_counted`, `$daly_per_sad` and `$missing_data_discount`: shared.
2. `@sad_factors.commitment_fulfilment_breeder`: a judgment between two shared anchors.
3. `$chicken_vs_person`: shared.
4. `broiler_commitment_chance`: a judgment with a reference class.
5. `sads_per_broiler_welfare_selection_per_generation`: a judgment with a chain.

The new side effect is not in the top 12.

Peers: the result is above the cause median from reach (about 1.9e10 broilers a year under one breeder's lines), as noted in rounds 4 and 5. This is a note, not site text.

Re-stamped (4 Dec 2026): Species shares keep the sign of a net harm (outcome_total <> 0 instead of > 0, I11), from the Codex review of PR 106; values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
