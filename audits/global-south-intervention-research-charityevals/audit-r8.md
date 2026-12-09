# Audit: global-south-intervention-research-charityevals, round 8
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Scoped verification of the story-wording change (change notes: /tmp/fixnotes/story-fix.md). Previous round passed with no open high or medium. Only the story sentence and step text changed ("if the charity succeeds" to "counting the chance the new charity fails"); no row, input or result changed. Pre-existing preflight lines (missing routes/gaps list, stale generated simulation) are lows outside this round.

Medium (story): the sentence figure and the step "dollars of funders' and advocates' spending changed" are 1000 * moved_per_dollar, with moved_per_dollar = informed_money / cost_total; informed_money has no success step (success_adj enters only moved_value and total_adj). Conditional on success, so "counting the chance the new charity fails" is false. Fix: multiply by the money-success factor (organisation_success + (1 - organisation_success) * failure_money_share), or restore "if the charity succeeds".

Low (pre-existing, preflight): no gaps list and no routes list (out of scope); generated simulation out of date.
Verdict: fail
Model-sha: 8cb8f308ddab4caa17803e2bc33667667419500b3b45be4514ac9664d8b6cee8
Rules: 0.10.1
