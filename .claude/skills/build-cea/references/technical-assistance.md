# Technical assistance to public services

For a charity whose yearly counts are services that someone else pays for and delivers (a ministry, a
district, a donor-funded national programme), while the charity's own money pays for training,
supervision, mentoring, systems, data, design or the case for adopting the service. Read it with
templates.md Conventions 2, 3 and 12 and the family's recipe (usually direct-health or cash-income).

## 1. Split the money: delivery or support

Follow each grant or programme line to what its money buys (accounts, grant descriptions, the funder's
award records):

- **Delivery**: the charity's money buys the service itself (commodities, the campaign's staff and
  transport, the clinic's running costs), even when it is run "with" or "through" the ministry. Model it
  on the family's chain as own delivery (`"credit": "delivery"`), the counterfactual asking whether
  those people would have been served without this money.
- **Support**: the service runs on someone else's money, and the charity's money buys the support. Model
  each support line as a branch (Convention 4) by section 2.

A charity with both gets both branches, weighted by spending. Never put the whole organisation on one
footing because its largest line is one kind.

## 2. A support branch

- **Reach**: the services in supported facilities or areas in the year, as the charity counts them.
- **Effect**: the service's effect per person, from the research on the service.
- **What the support added** (`<b>_counterfactual_adj`), never "would the patient have been treated
  anyway", which for a running public service is nearly always yes. Two parts, which can both apply:
  - *Quality added*: the gain in the service's effect from the support (adherence to guidelines,
    correct treatment, retention), anchored on evaluations of the support itself: supportive
    supervision, in-service training, quality-improvement collaboratives, mentoring. The government's
    resources would be spent anyway, so this part is the charity's own (`"credit": "delivery"`).
  - *Coverage added*: people served only because the support made the government start, expand or keep
    a service (a new service, new districts, a service scaled with its design). The government's
    delivery is then mobilised (normalization.md 2.24): that branch's share is
    `<b>_attribution_share_shared * mobiliser_share` with `"credit": "win"`, and the government's
    money is never in `cost_total`.
- **Attribution** (`<b>_attribution_share_shared`): the charity's share among those paying for the same
  support (other technical partners, the donors funding the same support): Convention 2.
- **Years**: support that continues is a flow, one year's gain against one year's cost (Convention 3).
  A service the government adopted and runs after the charity stepped back is an added commitment: its
  years are `@reform_speedup.<kind>`, the years it would have come anyway subtracted as for a won reform.
  A quality gain that outlasts the training (skills kept, systems kept) needs a decay anchored on
  follow-ups of the same kind of training; without one, count the year only.
- **Missing data** (Convention 12): thin unless a controlled evaluation measured the support's effect on
  the outcome (not on staff knowledge or process measures alone).

## 3. Check before the audit

- Each support branch says, in its counterfactual explainer, which part it counts (quality, coverage
  or both), the anchor for each, and why the rest of the service's benefit is not the charity's.
- An evaluator who models the same work as delivery (a grant that funds the campaign) is not wrong
  about that grant: check which of the charity's lines its model covers before calling it a
  disagreement.
- Support work left out, or folded into a catch-all share, goes in `gaps` (Convention 14).
