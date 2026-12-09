# Audit: agi-animal-welfare-forecasting-charityevals, round 10
Scoped verification of the story-wording change (change notes: /tmp/fixnotes/story-fix.md). Previous round passed with no open high or medium. Only the story sentence and step text changed ("if the charity succeeds" to "counting the chance the new charity fails"); no row, input or result changed. Pre-existing preflight lines (missing routes/gaps list, stale generated simulation) are lows outside this round.

Medium (story): the sentence figure and the step "dollars of funders' and advocates' spending changed" are 1000 * moved_per_dollar and 1000 * outside_money_amount / cost_total. moved_per_dollar = informed_money / cost_total, and neither informed_money nor outside_money_amount includes success_adj (success is applied only later, inside moved_value). So both figures are conditional on the charity succeeding, and "counting the chance the new charity fails" is false for them. Fix: multiply both story figures by the money-success factor (organisation_success + (1 - organisation_success) * failure_money_share), or restore "if the charity succeeds" on the sentence and the step.

Low (pre-existing): generated simulation out of date.
Verdict: fail
Model-sha: b1e3fb7f3e12a47491e582b07b07e7db0b3e40be9807f2c890ca8e783f8af243
Rules: 0.10.1
