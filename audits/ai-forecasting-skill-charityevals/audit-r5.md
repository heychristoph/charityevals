# Audit: ai-forecasting-skill-charityevals, round 5 (scoped verification of the round 4 fix)
Result: unchanged from round 4 (0.0185 years of healthy life per $1,000; route decision and text only).
Verdict: pass (0 high, 0 medium)
Model-sha: fab9d17e8cc7a416cbdbf915cb3b553f77468a7e8479e954d555b3383c370c57
Rules: 0.17.0
Scope: the uncommitted edits to the model and write-up since round 4 (git diff HEAD), against the round 4 findings.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | prose | write-up, "The race" bullet | Says the race takes back "about two-fifths of the good"; 25.8% against the other routes' about 69% is nearer 37%, so "over a third" is closer. Wording only. | Say "over a third". | none |

## Checks
- Round 4 high 1 (26% catch-all route): resolved. The race route is now decision "modelled" with rows capabilities_dollars_per_dollar and speedup_dalys (already a modelled row counted in healthy years), share 25.8%; no value moves, nothing double counted. Write-up table says "modelled, in healthy years (speedup_dalys)".
- Route shares sum to 0.999 (43.5 / 23.4 / 1.1 / 0.5 / 0.3 / 1.5 / 0.3 / 25.8 / 0.1 ...); table matches the model.
- Earlier merge text fixes (alumni staff route left out, race bullet with typed range) read correctly.
- Preflight: passes (no blocking problem); only low simulation notes, the stale generated file and pre-existing typed-row prose notes.
