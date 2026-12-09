# Audit: animal-movement-growth-charityevals, round 6
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Scoped verification of the story-wording change (change notes: /tmp/fixnotes/story-fix.md). Previous round passed with no open high or medium. Only the story sentence and step text changed ("if the charity succeeds" to "counting the chance the new charity fails"); no row, input or result changed. Pre-existing preflight lines (missing routes/gaps list, stale generated simulation) are lows outside this round.

Medium (story): the sentence figure and the step "days of a newcomer's work at an animal organisation" are 1000 * apprentices_funded * placement_years * 365 / cost_total. apprentices_funded (apprentices_per_year * (years_counted - 1) * later_years_scale_share) has no success step; success_adj enters only careers_value. So the days figure is conditional on the charity running and "counting the chance the new charity fails" is false for it. Fix: multiply the days figure in the sentence and steps by the money-success factor (organisation_success + (1 - organisation_success) * failure_money_share), or restore "if the charity succeeds".

Low (pre-existing, preflight): no gaps list and no routes list (blocking lines from before this change, out of scope); generated simulation out of date.
Verdict: fail
Model-sha: 4518607846c4d11754de95080cbf221be09af0b6f42768b631b2cc1bada6eee5
Rules: 0.10.1
