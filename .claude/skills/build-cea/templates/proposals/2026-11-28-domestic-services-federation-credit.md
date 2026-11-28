# domestic-services: a recipe for national offices of federations (credit by share of the movement's spending)

**What.** Add to `references/families/domestic-services.md`, under Pitfalls ("Grants to local member
charities"), a recipe for a national or international office whose members are separate charities with
their own accounts, and whose reach is only published for the whole movement:

```
units_credited = (grants_to_members + own_support_spend * national_vs_local_value) / movement_cost_per_unit
attribution_share_shared = 1 / (1 + volunteer_hours_value / (movement_units * movement_cost_per_unit) + in_kind_share)
```

- `movement_cost_per_unit`: a ranged judgment anchored on the members' own accounts (Form 990s via
  ProPublica's API or the IRS e-file data; a sample when there are many) over the movement's reported
  reach, excluding money the office passes through (it is in the numerator already) and money for
  programmes modelled elsewhere.
- `national_vs_local_value`: a ranged judgment (0.4 to 1.5), the value of a dollar of the office's own
  support against a dollar spent locally; no study measures it.
- Volunteers and donated goods: others' resources (Convention 2), against the movement's paid spending.
- Several of the office's programmes in one family: one branch each (Convention 4), and a programme
  run with the office's own pass-through grants (federal school or health money) gets its own reach
  rather than the movement's average.

**Why.** Two builds have now invented this independently: boys-girls-clubs-of-america-charityevals
(Clubs) and special-olympics-charityevals (accredited Programmes). The family doc says only "count as
what the members do, split by activity", which leaves each builder to choose between crediting the
whole movement's reach to the office (wrong: the members raise most of the money) and building the
share by hand. A shared recipe keeps the two, and future federations (YMCA, United Way's members,
Habitat affiliates), consistent.

**Diff.** Documentation only (families/domestic-services.md); no template row changes.
