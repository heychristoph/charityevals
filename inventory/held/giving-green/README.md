# Giving Green models, held

Taken off the site on 17 December 2026 at Giving Green's request: it hasn't yet published its latest round of
cost-effectiveness analyses, and many of the ones these models import are several years old. Re-import from the
new round once Giving Green publishes it (import-cea), rather than moving these back unchanged.

- The 11 model files and their write-ups are kept here as they were (commit 97541ce), outside `models/` and
  `writeups/`, so nothing loads or ranks them.
- BURN Manufacturing, Climeworks, Sunrise Movement Education Fund and Tradewater had no other model, so they
  drop off the rankings. Carbon180, Evergreen Collaborative, Future Cleantech Architects, The Good Food Institute,
  Industrious Labs and Opportunity Green keep charityevals' own models.
- The climate portfolio (`#cause:climate`, the Giving Green Fund's grantees) now reads charityevals' own models of
  those grantees, so Project Drawdown, which moves money to them, falls about two thirds (0.0075 → 0.0024 years
  of healthy life per $1,000); other models that read the portfolio move by under 0.1%.
- Their entries in scripts' registers (missing-data.ts, beneficiary-countries.ts) and their next-dollar facts are
  left in place for the re-import; their entries in src/engine/mobiliser-share-snapshot.json were dropped when it
  was rewritten (a re-imported model gets a new one: `npx tsx scripts/headlines.ts --snapshot <id>`);
  two normalization waivers for them were removed (a stale waiver fails the tests) and need adding back if the
  same rows return.
