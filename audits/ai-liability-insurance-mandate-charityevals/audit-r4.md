# Audit: ai-liability-insurance-mandate-charityevals, round 4 (scoped verification of rule reform-speedup)

Result: 0.01095 years of healthy life per $1,000 (audit-model.ts, our view). Verdict: pass
Verdict: pass
Model-sha: 433425cd31e6e1526b7127432434e4b19321ebe2ec63fb8297d602c6014ff9eb
Rules: 0.15.3
Scope: `git diff 61efceb0 HEAD` on the model and write-up: the move came only from reading @reform_speedup.<kind> in place of $win_years_counted, kind fit, stale typed years, old headline figures and the old slider name in the write-up and summary.

## Checks
- Diff: the only model change is the years row's formula and its explainer wording; nothing else changed.
- Kind: a won liability-insurance mandate (AI policy): catastrophic_policy fits.
- Text: write-up carries no typed years or old figure; the years row's explainer still said 'The site's one answer', changed by raw replacement to 'The site's answer for this kind of reform'.
- Preflight: no blocking line from this rule (see findings).

No high or medium finding. Low (pre-existing, not from this rule): see preflight (gaps list missing where flagged).

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.
