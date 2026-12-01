# Discount lifelong illness by its age profile (medical-research, direct-health, domestic-services)

**What.** When a branch turns a cause's GBD/WHO DALYs into healthy years, the illness part (YLD) of a cause whose illness runs for decades after the event (preterm birth's cerebral palsy, chronic lung disease and developmental delay; birth defects; childhood stroke) is discounted by its age profile, not counted as if it all fell in the year the burden is averted.

**Why.** WHO's and GBD's YLDs are prevalence-based: a year's preterm-birth YLD is spread over survivors of every age (world 2023: mean age about 25; US about 31). A birth cohort spared it gains those healthy years over its lifetime, so counting them undiscounted breaks "every future benefit reads `$discount_rate`" (SKILL.md step 3). In charityevals' March of Dimes models the step lowers the illness part to about 45% (world) and 37% (US) at 4%, and the research model's result by about a quarter (audit round 1, march-of-dimes-charityevals-research, finding 1). Maternal YLDs fall at the mother's age of the event and need no change; nor do causes whose illness falls mostly in the years after the event (most adult diseases already modelled).

**The recipe (as built in march-of-dimes-charityevals and -research).**
- Facts in facts/death_ages.json: `<cause>_yld_share_<band>_<place>`, the share of the cause's YLD in each age band (WHO GHE API, `VAL_YLD_COUNT_NUMERIC` by `DIM_AGEGROUP_CODE`, bands under 5, 5-14, 15-29, 30-49, 50-69, 70+), and `age_band_midpoint_<band>` (2.5, 10, 22.5, 40, 60, 77.5).
- A row `<cause>_yld_pv_<place>` = Σ share_b × (1 + `$discount_rate`)^−midpoint_b.
- The branch's YLD share multiplies the cause's term by it: `<cause>_share * @death_ages.<cause>_yld_share_<place> * <cause>_yld_pv_<place> + ...`.

**The diff.** references/families/medical-research.md, "The chain", after the sentence on splitting each branch's DALYs:

```diff
 The WELLBY bridge stays at 0 unless a branch measures wellbeing.
+A cause whose illness lasts decades after the event (preterm birth, birth defects, childhood
+stroke) has its illness part discounted by its age profile: `<cause>_yld_pv_<place>` =
+Σ `@death_ages.<cause>_yld_share_<band>_<place>` × (1 + `$discount_rate`)^−`@death_ages.age_band_midpoint_<band>`,
+multiplying that cause's term of the branch's YLD share (march-of-dimes-charityevals-research does this).
```

And the same line under templates.md, direct-health, "Illness in one place only", for `dalys_illness_averted_per_person` built from a lifelong condition.
