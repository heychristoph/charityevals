# Backtest report: audit-common-cause-education-fund-charityevals (batch 2026-12-b)

Task: round-1 audit (audit-cea skill, the whole skill) of `models/global-health/common-cause-education-fund-charityevals.json` in the blind sandbox. Findings are in `sandbox/audits/common-cause-education-fund-charityevals/audit-r1.md`.

## Verdict
**Fix needed.** The model as it stands gives 0.00588 years of healthy life per $1,000 (page range 0.00079–0.0341, 0% of draws at or below zero).

Findings: **1 high, 3 medium, 7 low.**
- High: no `gaps` list (preflight blocking, rule 0.5.9).
- Medium: the write-up's "What drives the result" is wrong (it omits the top driver, the mobiliser-share slider, and misorders the rest).
- Medium: the next-dollar room of 0.6 is out of line with the reference class at about 6 months of unrestricted reserves. Setting it to 0.7 gives 0.525 and +16.7%.
- Medium: the charity's `donate` link goes to the 501(c)(4)'s form, not the Education Fund's.
- Lows: the other-reforms branch is a shared stand-in rather than the family recipe (a note for the owner); California's Proposition 50; the slide wait is typed per model rather than shared; no cost line for running won reforms; a hard-coded "1%" in the write-up; redistricting dollars not split between commission and other fair-maps work; the simulation is stale.

Scope, accounts and every cost and reach number check out against the audited statements. The far-below-median flag is the domain, not a wrong row: the US democracy peers sit at 0.003–0.018.

Audit loop: this case is the audit itself (one round-1 audit, done in this session). No build/fix rounds apply.

## Sources not accessible
- https://doi.org/10.1073/pnas.2007249117 (Thompson et al. 2020): 403 at pnas.org. Read through Europe PMC (PMC7322007) instead; the quote and the "roughly 2%" turnout effect were verified there.
- Every other source fetched was reachable: the Common Cause audited FS PDF, Wikipedia (population list, Prop 11, Ohio Issue 1, Redistricting commission), arXiv 2407.11336, MIT DSpace (Caughey et al.), the Acemoglu et al. PDF, and the commoncause.org donate and Education Fund pages.

## Skill: unclear, missing or wrong
- "Rules: <first version in audits/versions.json>": "first" is ambiguous. The file's releases are newest first, so I used the top entry (0.5.9).
- Rule 0.5.9 (gaps, "an unlisted gap is high") is dated the day of this audit, after the model was built (2026-11-14). The skill doesn't say whether rules newer than the model apply in full. I applied them, since preflight blocks on them.
- The template's `mobiliser_share` explainer ends "Fixed." But `$mobiliser_share` is a reader slider and this model's top driver. The word reads as "not adjustable" to builders writing the drivers paragraph, which is how this write-up came to leave it out.
- The rights-advocacy family recipe ("A reform within a democracy … a ranged share of the democratization gain") and the shared `@democracy.other_reform_relative_effect` stand-in disagree. The stand-in is used by three models (Common Cause, League of Women Voters, RepresentUs). The skill doesn't say whether a site-wide stand-in is a breach (high) or the current one way (a note). I filed it as low plus a gaps entry.
- Section 3's "unreachable: ask for an archived copy" could name Europe PMC's full-text API, which worked for a paywalled PNAS paper.
- No severity is given for a wrong `donate` link in charities/*.json (it misdirects donors). I filed it as medium under presentation.

## Not modelled or improvised
What the model leaves out, folds into a catch-all, or models with a stand-in, with rough shares:
- **Other reforms** (voting access, money in politics, ethics, fair courts, media policy). This is a stand-in: valued as 0.25 × the redistricting movement's value per dollar (@democracy.other_reform_relative_effect), not on the people covered by reforms actually won. It is about 55% of spending and 37% of the result, and the direction of the error is unknown.
- **Split of the state programmes across issues.** This is a catch-all judgment (`states_maps_share` 15%, 5–30%) over 43% of spending. Moving it to 30% gives +13%.
- **Split between direct anti-slide work and reform work.** A judgment (`bs_direct_share` 35%, 20–55%) over the whole programme. It barely moves the result (0.0056–0.0063), because the per-dollar values are close.
- **Election Protection's help to individual voters.** Counted only through the slide branch (the family rule: turnout counts through who is elected). It sits inside the 35% direct share; per-voter value is not counted.
- **Redistricting work that isn't commission campaigns** (legislative and court fights, mid-decade redistricting). Credited at the commission movement's rate. Part of the redistricting branch's 10% of spending; about −3% if 30% of it were moved to the other-reforms rate.
- **California's Proposition 50** (2025 suspension of the commission's congressional maps). Covered only by the generic repeal hazard; about −2% to −3%.
- **Deaths from political violence.** Left out of the slide branch's side effects; under 1% of the result.
- **Costs of running won reforms** (commission budgets, public matching funds). Not counted; under 0.1%.
- **Staff pay split between the two arms.** A stand-in: the combined pay share. It matters only with credit by share of resources on (donor_cost_share is 1 at the defaults).
- **Common Cause's (the c4's) litigation, lobbying and $5.7M of donated legal services.** Out of scope (0% of the Education Fund's spending). Court wins are credited only through the field's risk cut.
- **The slide branch** itself is a past-average share of the whole field's judged effect (`@democracy.field_risk_cut_per_year` 4.5%). It is a field-level stand-in for the charity's own effect, at 35% of the result, and is discounted by the missing-data slider.
