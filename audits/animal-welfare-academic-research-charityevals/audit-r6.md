# Audit: animal-welfare-academic-research-charityevals, round 6
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Scoped verification of the story-wording change (change notes: /tmp/fixnotes/story-fix.md). Previous round passed with no open high or medium. Only the story sentence and step text changed ("if the charity succeeds" to "counting the chance the new charity fails"); no row, input or result changed. Pre-existing preflight lines (missing routes/gaps list, stale generated simulation) are lows outside this round.

Medium (story): the sentence figure 1000 * informed_money / cost_total has no success step (informed_money = project_equivalents * study_use_share * ... * discounted_years; success_adj enters only moved_value and total_adj). The figure is conditional on success, so "counting the chance the new charity fails" is false for it (the later step text correctly says the chance of failure is applied after it). Fix: multiply the figure by the money-success factor (organisation_success + (1 - organisation_success) * failure_money_share) in the sentence and step, or restore "if the charity succeeds".

Low (pre-existing, preflight): no routes list (blocking line from before this change, out of scope); generated simulation out of date.
Verdict: fail
Model-sha: 28209c545bde719a1fa0822d42f1e766bb1541eea8865bb3fb320fea4884ab79
Rules: 0.10.1
