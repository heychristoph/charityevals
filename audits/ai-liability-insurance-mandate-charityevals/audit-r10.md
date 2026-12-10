# Audit: ai-liability-insurance-mandate-charityevals, round 10 (scoped verification of the round 9 fix)
Result: unchanged from round 9 (0.004291 years of healthy life per $1,000; route decision and text only).
Verdict: pass (0 high, 0 medium)
Model-sha: 91e299847ecdccc41391ad1aeb6727abbb590528ead5078f557d491d97c24f74
Rules: 0.17.0
Scope: the uncommitted edits to the model and write-up since round 9 (git diff HEAD), against the round 9 findings.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No new finding. | | none |

## Checks
- Round 9 high 1 (35% catch-all route): resolved. The harm route "moral hazard, and cheaper cover that makes risky deployment easier" is now decision "modelled" with rows capabilities_dollars_per_dollar and speedup_dalys; the speed-up harm was already a modelled row counted in healthy years, so no value moves and nothing is counted twice. Write-up table says "modelled, in healthy years (speedup_dalys)", 35%.
- Route shares sum to 0.999 (52.3 / 2.5 / 0.8 / 8.4 / 35.1 / 0.8); the table matches the model.
- Round 9 low 3 and the earlier merge text fixes: unchanged; the pol_p_success placeholders and the new range sentence read correctly.
- Preflight: passes (no blocking problem); only low simulation notes and the stale generated file.
