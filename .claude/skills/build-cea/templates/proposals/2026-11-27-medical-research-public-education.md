# medical-research: a public-education branch and shared field figures

**What.** Two additions to `references/families/medical-research.md` (no template rows change):

1. A recipe for a disease charity's **public education campaigns** (awareness, risk-factor and
   symptom campaigns), which many disease charities report as their largest donation-funded line
   (the American Heart Association's public health education is $376M, a third of its programmes).
2. A rule that the **field-level research figures** (the share of the burden a year of the field's
   research averts, and all funders' spending on the field) are shared facts, one per disease
   field, read by every model of that field's funders.

**Why.** Building american-heart-association-charityevals: the family doc covers research, guidelines
and advocacy, and sends patient support to other families, but says nothing about campaigns. The
build used an `edu_` branch (people reached × share making a lasting change × burden per adult ×
risk cut × discounted years), anchored on Snyder et al. (2004, meta-analysis of US health
campaigns), with donated media under Convention 2. For (2): british-heart-foundation-charityevals
types the cardiovascular field's figures (0.3% a year; ~$26bn of funding) as its own rows; the AHA
build moved them to `facts/cardiovascular_research.json`, and the BHF model now reads the first
(re-stamped); its `research_attribution_share_shared` still types its 0.5% share instead of its
spending ÷ `world_funding_usd`.

**Diff** (references/families/medical-research.md, after "## The chain"):

```
+public education  edu_people_reached × edu_change_share × (US or national burden per adult)
+            × edu_risk_cut × pv_annuity_due(1, $discount_rate, edu_effect_years)       = edu_dalys
+  edu_change_share is the change beyond unexposed people (counterfactual 1); anchor it on campaign
+  meta-analyses (Snyder et al. 2004: about 5 points for the people a campaign reaches; less for
+  light exposure). Donated airtime off the cost (Convention 2): edu_attribution_share_shared =
+  own spending ÷ (own + donated media). Joint costs with fundraising stay as the accounts allocate.
```

and under "## Shared figures it reads":

```
+- The field's own figures, one per disease field (`@cardiovascular_research.*`, and the like for
+  cancer): `share_burden_averted_per_research_year` and `world_funding_usd`; a funder's
+  `research_attribution_share_shared` is its research spending ÷ `world_funding_usd`.
```
