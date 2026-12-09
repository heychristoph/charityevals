# Audit: ai-incident-investigations-charityevals, round 5
Scoped verification of the story-wording change (change notes: /tmp/fixnotes/story-fix.md). Previous round passed with no open high or medium. Only the story sentence and step text changed ("if the charity succeeds" to "counting the chance the new charity fails"); no row, input or result changed. Pre-existing preflight lines (missing routes/gaps list, stale generated simulation) are lows outside this round.

The deaths figure 1000 * deaths_averted * total_adj * donor_cost_share / cost_total includes success_adj through total_adj, so it is the unconditional expectation and the words are true. No open high or medium.

Low: the first figure (ai_spend_counted / cost_total, work at a typical project's effect) is scaled by scale_share_if_running, the reach of a charity that keeps running, so it is conditional on running; the trailing clause reads as covering only the deaths figure. Optional fix: say "if it keeps running" for the work figure or multiply it by organisation_success.
Low (pre-existing): lint range lines on several rows; generated simulation out of date.
Verdict: pass
Model-sha: db60621b3e2bf681e1ef52e1206a77625e6123bc4b5cb8cea630baf70bfaf953
Rules: 0.11.1

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
