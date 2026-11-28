# Shared livelihood persistence: scale with the package's length and its assets?

**What.** `@relief_development.livelihood_gain_years` (2 years, 1-4, facts/relief_development.json) is read by
every livelihood branch abroad as the years a package's gain lasts from its start,
`ln(1 + gain) * pv_annuity_due(1, $discount_rate, livelihood_gain_years)`. Consider either splitting it into
(a) the years of support and (b) the years the gain lasts after support ends, or adding a shared multiplier for
packages that leave a breeding asset (livestock), so long multi-year packages and asset transfers are read the
same way in every model.

**Why.** The Heifer build (2026-11-27) first counted the shared years after the end of a 3.5-year package plus a
judged herd tail; audit round 1 found that a different counting rule for a shared concept (−68%) and it was
reverted. The question remains: the shared figure is anchored on savings-group trials whose support lasts 1-2
years, while Heifer's packages run 2.5-6 years and leave herds that breed (Nepal trial: herd gain held a year
after the programme; graduation programmes' livestock gains lasting 7-10 years, Banerjee, Duflo and Sharma 2021,
with consumption support). A single figure for all packages under-counts long, asset-heavy ones or over-counts
short ones, depending on where it sits.

**Diff.** facts/relief_development.json: either a new `livelihood_gain_years_after_support` (with
`livelihood_gain_years` restated as years during support) or `livelihood_asset_persistence_multiplier`
(judgment, anchored on the graduation follow-ups); the livelihood branches of salvation-army, mercy-corps,
save-the-children, care, world-vision, international-rescue-committee and heifer-international read it; no
template change (cash-income's measured-gain rows already allow a fading tail).
