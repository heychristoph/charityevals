# Audit: 80000-hours-charityevals, round 12 (verification of rule reform-speedup)
Result: 0.1817 years of healthy life per 1,000 dollars (range 8.0e-7 – 2482, as the page shows it). Verdict: fail.
Model-sha: 73df3210247971547ad730d32faf6342c94d127b7246212de38caed3346693ec
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.other, reworded explainers/notes naming the slider); no other row changed. Kind used: other.
Previous round (r11): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Row years_of_impact reads @reform_speedup.other; the policy branch is 0 (years_until_effect says so), so the row multiplies nothing in this model and the headline move (0.1956 → 0.1817) comes from the AI destinations it reads live. Kind fits (no won reform).
3. Preflight: 1 blocking (high gaps: no gaps list), identical on main (no gaps key at 95314ddc either); not new.

| Severity | Finding | Fix |
|---|---|---|
| medium | Write-up line 45 still names the removed slider: 'The AI sliders: how likely an AI catastrophe is, and how many years a win counts'. $win_years_counted no longer exists. | Reword to: 'The AI models it reads: how likely an AI catastrophe is, and the years a won AI policy counts (@reform_speedup.catastrophic_policy), move the AI destinations and so this one.' |
