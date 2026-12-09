# Audit: china-animal-welfare-charityevals, round 8 (scoped verification after merging main)
Result: 0.00059 years of healthy life per 1,000 dollars at the defaults.
Verdict: fail
Model-sha: 470c01e57694ed88a892c396838d895abf5a6fb86340fe38dac7156228d79f0c
Rules: 0.12.1
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Headline 0.00031 → 0.00059 (×1.9; animal-focused preset 3.43 → 2.75): the sads-v2 conversion, with the sow candidate falling from 0.115 to 0.053 chicken-equivalent pain days per dollar (×0.46, group housing restated on the 2026 figures), so in-ovo sexing (0.088) is now the runner-up behind the carp candidate (0.105); pick weights fish 0.7, in-ovo 0.3, sow 0. The route shares (0.7 producers, 0.2 farmers' income), farmers' income (0.035, a third of the candidate), electricity harm (a sixth) and the gaps' runner-up text match.

Findings:
1. High: preflight blocked (INV-2b on fish_ced_from_tco2e; INV-10 headline lines): main had changed the tCO2e conversion (tipping feedback, a species term), so the row no longer matched the shared bridge. Fix: fish_ced_from_tco2e = fish_tco2e_bridged × units.tco2e.to_common ÷ units.ced.to_common, exactly.
2. Medium: the INV-10 waivers typed the old ranking (sow 0.115; 0.116 against 0.115; 0.087). Fix: in-ovo 0.088; 0.105 against 0.088; 0.070.
3. Low: write-up 'first by a hair' and 'sized at about the sow and in-ovo candidates'. Fix: reworded on the new numbers.
