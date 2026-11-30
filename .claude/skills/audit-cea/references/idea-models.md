# Auditing idea models (build-idea-cea)

A charityevals model with `theoretical` and no `runs`: an idea no charity runs yet. Everything above
applies, scope read as "the programme chosen for the idea" (no accounts exist), plus build-idea-cea's
references/idea-rows.md (Conventions I1–I10) and these checks:

- **The idea**: open the source page; the programme modelled is the source's own example, or another version only with the reason in the write-up and the summary naming it as ours (a version the source argues against: never); otherwise high. No charity runs it (the source's list of charities founded, a web search): if one does, high
  (build-cea models it).
- **Success** (I4): the one shared chance (`@meta.success_chance_new_org`) through one success step, its
  single event only the closing (`@new_charity.survival_chance`) for a direct idea; a second "may not get
  going" or "may stay small" cut elsewhere (reach, `evidence_adj`, `implementation_adj`) double counts it.
  Two forms are correct, not a finding (I4 states the rule and its reason): a direct idea (its whole output
  stops if it closes) splits the chance into the closing drawn and the rest on reach, so about a fifth of
  draws are zero; a money-moved or careers idea takes the shared step alone with the meta failure branch
  (a failing one still moves some money), so no draw is zero. Both have the same expected chance. Flag
  only the wrong form for the idea (the split on an idea whose output outlives a closing, or the shared
  step alone on one whose output stops) or both forms at once.
- **Budget** (I2): the reference class checked against two comparable organisations' early accounts;
  variable costs that can't pay for the reach assumed (the staff it needs at local pay) are high.
- **Reach** (I3): the scale figure verified; a share reached over 3× what comparable organisations
  reached a few years in (their reach, sourced) is a finding.
- **Years and waits** (I1): the whole budget of the years counted against what those years buy, every
  wait from the gift discounted.
- **Existing charities** (I8): one doing the same work in the same place; the idea claims only what it adds.
- **Counterfactuals and thin evidence** (I5, I6, I8): founders' or funders' alternatives subtracted
  anywhere is high; every branch thin; `evidence_adj` 1 unless a named study's validity is in question
  (2.12), a shared figure not shaded for thinness; `counterfactual_adj` never a trend or later adoption
  (2.9); ranges as wide as the reference class.
- **Life stage** (I10): the animals counted at the stage the change touches, the figure pricing that
  stage, the shared stage weight.

## Checklist

- [ ] Success counted twice: `success_adj` *and* an evidence, implementation or `p_success` cut for "the
      charity may not get going".
- [ ] Years mismatched: five years' budget against one year's reach, or reach after the budget ends
      counted as a flow without `$win_years_counted`.
- [ ] Reach beyond the budget: more units than the variable costs and staff can serve, or a share above
      what comparable organisations reached a few years in.
- [ ] Others' work claimed: units an existing charity already serves (or will) counted as the idea's.
- [ ] Founders' or funders' alternatives subtracted.
- [ ] An incubator's own cost-effectiveness, or another charity's result, used as an input.
