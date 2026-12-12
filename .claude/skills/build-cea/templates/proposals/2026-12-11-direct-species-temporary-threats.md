# Proposal: direct-species path, threats reduced for a while (not removed for good)

**What.** The direct-species path (proposal 2026-12-11-conservation-direct-species-path, normalization.md 2.28) multiplies a species' 100-year change in extinction chance by `@nature.extinction_change_lasting_vs_100y` when the threat is removed for good (an island kept free of rats). Much species work instead reduces a continuing threat for the years it runs: anti-poisoning work for vultures, mitigation instructors on fishing fleets, anti-trapping patrols. Say in the template and family doc how such work counts:

- `<p>_risk_removed` is the share of the species' 100-year extinction chance that the window's work removes (a population raised for a few years), not the share the threat causes;
- no lasting factor (`sp_horizon_factor` is not applied): the threat returns when the work stops;
- a won rule that keeps the threat lower (a bycatch regulation) counts like any won reform: its years are `@reform_speedup.<kind>` of the yearly cut, not a lasting change.

**Why.** birdlife-international-charityevals (2026-12-11) has three direct-species branches: Pacific eradications (lasting, with the factor) and African vultures and albatrosses (temporary, without it). Without a stated rule a builder could apply the factor to all three, doubling the temporary branches, or anchor `risk_removed` on the share of deaths the threat causes (61% of vulture deaths are poisoning) rather than on the work's reach (a few percent of the species' ranges for a few years), which overstates by one to two orders of magnitude.

## The diff

### references/families/conservation.md, "Direct-species path"

Add: "A continuing threat reduced while the work runs (patrols, fleet instructors, poison response): `risk_removed` is the share of the 100-year chance the window's work removes, anchored on the work's reach (share of the range or population covered × the share of deaths the threat causes there × the years), with no lasting factor. A rule won counts its years by `@reform_speedup.<kind>`."

### templates/conservation.json

In the explainer of the `<p>_risk_removed` example rows, add: "Removed for good (an eradication that holds): × sp_horizon_factor. Reduced while the work runs: no factor; anchor on the work's reach, not on the threat's share of deaths."

## Owner question

Should a population raised for a few years count beyond the 100-year change at all (a larger population is safer for longer)? The proposal counts the 100-year change only, a small downward bias.
