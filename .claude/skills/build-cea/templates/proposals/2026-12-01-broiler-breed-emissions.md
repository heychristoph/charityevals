# Count slower-growing broiler breeds' extra emissions (corporate-campaign, every broiler model)

**What.** Every model that moves meat chickens to the Better Chicken Commitment's breeds (`@sad_factors.sads_per_broiler_bcc`) counts the extra greenhouse gases of those breeds as a side effect, through the tonnes bridge, as cage-free hens' extra emissions (`@climate.cage_free_extra_tco2e_per_hen_year`) are counted today.

**Why.** Slower-growing breeds eat more feed per kilogram of meat, so they emit more: Wageningen's study of the European Chicken Commitment (van Horne et al. 2025, report 2025-138) found 6% more at farm level with land-use change, 7% after slaughter and 11% after processing ([Faunalytics' summary](https://faunalytics.org/the-impact-of-the-european-chicken-commitment/)); ADAS for the UK National Farmers Union (2019) 23% to 24% more. On about 2 kg CO2e per kg live weight for a conventional US bird of about 3 kg, that is about 0.6 kg a bird (0.25 to 1.7). At the site's climate conversion this is of the same size as a bird's welfare gain or larger: in the ai-readable-animal-data idea model, a shared fact at 0.6 kg turned the result from about +2.5e-6 to about −5e-6 years per $1,000. Counting it in one model only would make that model look worse than its peers for no reason (audit round 1 of ai-readable-animal-data-charityevals, M3), so the idea model leaves it out and lists it in `gaps` until it is applied everywhere.

**The recipe.**
- A fact in facts/climate.json: `bcc_extra_tco2e_per_broiler`, {low 0.00025, best 0.0006, high 0.0017} tCO2e per bird, domain positive, kind estimate, with the sources above.
- In each model that credits broilers with `sads_per_broiler_bcc`: a row of credited slower-growing birds (the broiler SADs over SADs per bird, times the BCC share), and `tco2e_total` (side_effect added) subtracting birds × the fact, through the existing tonnes bridge (`ced_from_tco2e`, copied from the ASPCA farm-animal model) in models that lack one.
- Lands as a rule change (scripts/rule-change.ts, a normalization.md 2.16 note, a log in inventory/rule-changes/). Models affected (grep `sads_per_broiler_bcc`): breeding-for-welfare-charityevals, the-humane-league (ACE), the Humane League's charityevals models, animal-welfare-observatory, ASPCA farm animals and others. Some broiler branches would change sign.

**The diff.** references/families/corporate-campaign.md, under side effects, after the cage-free hens' emissions line:

```diff
+Broilers moved to the Better Chicken Commitment's breeds emit more per bird (slower growth, more
+feed per kg): `tco2e_total` also subtracts credited BCC birds × `@climate.bcc_extra_tco2e_per_broiler`.
```
