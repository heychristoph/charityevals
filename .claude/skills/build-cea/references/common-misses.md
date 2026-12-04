# Common misses

The findings audits raise most often. Builders check them before the first audit and after every fix
round; auditors check them in round 1 and wherever a later fix touched them.

1. **Someone already does it.** Another organisation runs the programme in the same place, or a
   charity already runs the idea. Search funders' grants, incubators' lists and the web first; name
   what you find; credit only what is added.
2. **Money moving between people** (transfers, subsidies, taxes, fees, shifted donations, lost
   margins). A transfer counts only the gap between what a dollar is worth to each side
   (normalization.md 2.8, 2.20–2.23), never a gain to one side; the same people get the same
   multiple in every row. Check the sign at the defaults and at the ends of the driving ranges.
   Money lent and repaid isn't spent: a lender's mobilised resource is its net cost only (often about
   zero, then no `$mobiliser_share` on the borrowers' gain), and repayments are the borrowers' own money
   (never a party, normalization.md 2.24), already netted in a measured gain.
3. **An optimistic top driver.** It needs a numbered anchor. Measure a change against what happens
   anyway (trends, other actors' plans), and make a chance and the effect it multiplies describe the
   same event. Far above the cause's median, recompute the chain by hand.
4. **Text left behind by numbers.** After every value change, reread the summary, story and write-up
   against `scripts/audit-model.ts`. Use placeholders; state the arithmetic of any figure that can't
   be one. Write files with the Edit tool or a quoted heredoc, which keeps `$` amounts intact.
5. **Shared facts twice.** Grep facts/ by concept and by value before adding one; a value typed in two
   models is a shared fact. A value the owner decided (normalization.md) isn't reopened: disagreement
   is a note for the owner.
6. **An untested fix.** Every fix an auditor proposes gives its effect from a scratch run and the rule
   it follows; a builder who finds it breaks a rule fixes it the rule's way and says so.
7. **Something not modelled, said nowhere** (templates.md Convention 14). The model's `gaps` lists each
   programme, outcome or cost left out, carried by a catch-all share, given a stand-in because no recipe
   fits, or modelled in part (`handling`), with its `share` of spending or of the result where it can be
   told and a `note`: why, and which way it moves the result. `[]` only when there is none; preflight
   checks a catch-all of a fifth or more and any programme line without a model.
8. **The main channel in a catch-all.** Before fixing the chain, list how the intervention's research
   and its evaluators value it, and size each channel from its own anchor (crime: victims of non-fatal
   crime, homicides, the offender's own life, custody; an asset: its yearly return over its life). A
   channel worth a fifth or more of the value gets its own branch, never a catch-all share; one that
   can't be sized is a `gaps` entry with the size the research gives.
9. **A route never listed.** The model credits one route (money redirected, one policy) while the
   source names others (evidence for regulators and courts, other groups' campaigns, precedent abroad).
   List every route first and decide each (impact-routes.md); the auditor lists them independently.
   The opposite miss too: two routes ending in the same change counted twice, or a steelman that raised
   parameters instead of adding routes (impact-routes.md section 4).
10. **The easy version.** The programme modelled is the narrowest the source allows (one country, one
   species, one actor) because its chain was easiest, while a version the source names reaches far more.
   Size two or three versions before choosing (impact-routes.md section 1.3).
11. **The same discount twice.** Each cause of a cut sits in one row (templates Convention 5): "not
   measured" in `missing_data_adj` only (`evidence_adj` is 1 without a study, lint `evidence-twice`);
   "brings it forward" in the years a win counts only; a co-campaigner in the credit share only, not
   also in `counterfactual_adj`; enforcement in `implementation_adj` only; adopters under
   `mobiliser_share` only, never also in the credit share. A row that applies to two outcomes takes one value for both: a doubt about one part gets its own row on that part, never a blend. Before the audit, list every cut on each
   branch with the cause it is for, and merge any two that name the same one (the double-counting audit
   of 4 December 2026 found 58 evidence rows and 4 counterfactual rows that didn't).

Severity: high when it sets the sign, moves the result over 25% or breaks a rule; medium for 10–25%,
or text that no longer matches; low for wording and arithmetic stated loosely.
