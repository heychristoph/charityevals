# Rethink Priorities' Cross-Cause Cost-Effectiveness Model (CCM)

Everything public on RP's CCM and the research behind it, pulled 2026-11-09 (about 630 MB). ACE
pointed to it as the way to treat similar animal interventions as one class (see
[../ace-email-cea-use.md](../ace-email-cea-use.md)).

| Folder | What | Source | Licence |
|---|---|---|---|
| [forum/intro-and-overview.md](forum/intro-and-overview.md) | CCM introduction post, Derek Shiller et al., 2023-11-03 | [EA Forum](https://forum.effectivealtruism.org/posts/pniDWyjc9vY5sjGre/rethink-priorities-cross-cause-cost-effectiveness-model) | CC BY 4.0 |
| [rp-site/](rp-site/) | Text of 20 RP pages: the 10 CURVE sequence posts, plus the Moral Weight Project intro, Portfolio Builder and Moral Parliament tools (with key cases and instructions), bargaining among worldviews, difference-making risk aversion, incorporating uncertainty in CEAs, "We should be more uncertain about cause prioritization", "Taking uncertainty seriously" | rethinkpriorities.org/research-area/… | © RP |
| [rp-site/pdf/](rp-site/pdf/) | Full reports: risk aversion and cause prioritization; is x-risk most cost-effective over the next few generations; technical report on the value of existential risk mitigation (2025) | rethinkpriorities.org/wp-content/uploads | © RP |
| [docs/](docs/) | Model write-ups and supplements as PDF and text: animal welfare model (current, and V1 marked outdated as of CCM v0.3.0), x-risk model v0.2.0 and v0.1.0, welfare range and sentience distributions, the risk aversion report, addressing risk aversion uncertainty, fanaticism and decision theory, metanormative methods, the x-risk next-generations report, the bias-correction proof for Bayesian updating, Distributr, Portfolio tool FAQs, the human extinction report (VERM, abridged), axiological asymmetries (docx) | Public Google Docs and Drive files linked from the posts and pages | No notice; © RP |
| [docs/sheets/](docs/sheets/) | 13 linked spreadsheets as xlsx: risk aversion results, sentience-conditioned welfare ranges, x-risk common-sense results, moral parliament sheets, uncertainty examples, Portfolio Builder saved configurations | Public Google Sheets | © RP |
| [code/](code/) | CCM repo: Python model (`ccm/`), API, React front end, data | [GitHub](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public), one push, 2023-11-28 | No licence file, so all rights reserved |
| [repos/](repos/) | Related repos: `public_moral_weight_and_sentience`, `updated_moral_weights`, `ace_moral_weights` (397 MB, mostly simulation output), `moral-parliament`, `public_risk_model`, `Uncertainty-over-time-and-Bayesian-updating`, `verm`, `Distributr-application` | GitHub (rethinkpriorities, laurakduffy, arvomm) | None has a licence file |
| [api/](api/) | Live model data: all 156 interventions with their parameter distributions, default parameters, research project groups, OpenAPI spec | `cross-cause-model-579669a29b63.herokuapp.com`, the API behind ccm.rethinkpriorities.org | © RP |
| [api/estimates/](api/estimates/) | Live estimates, 50,000 samples each at default parameters, for the 7 animal interventions, the GiveWell and Open Philanthropy bars, and cash transfers. `summary.json` has the mean and the 5th, 50th and 95th percentiles | Same API, `POST /interventions/{id}/estimate` | © RP |

The live site is newer than the GitHub snapshot. For example, the live cage-free campaign
uses a suffering-years-per-dollar override of 160–3,630 (90% CI), and the 2023 code doesn't have
it. Use `api/` for current values and `code/` for the formulas. `ace_moral_weights` is the Moral
Weight Project run that RP did for ACE.

Units: DALY-equivalents averted per $1,000 (charityevals' scale is years of healthy life per
$1,000). Animal results apply RP's Moral Weight Project weights by default.

Live estimates, default settings (DALY-eq per $1,000):

| Intervention | 5th pct | Median | Mean | 95th pct |
|---|---|---|---|---|
| Cage-free chicken campaign | 0 | 549 | 714 | 2,109 |
| Generic chicken campaign | 0 | 555 | 723 | 2,126 |
| Shrimp ammonia | −6 | 0 | 833 | 275 |
| Generic carp | −13 | 0 | 33 | 145 |
| Generic black soldier fly | 0 | 0 | 34 | 72 |
| Generic shrimp | 0 | 0 | 5 | 5 |
| Shrimp slaughter | 0 | 0 | 4 | 4 |
| GiveWell bar | 11 | 18 | 21 | 41 |
| Open Philanthropy bar | 16 | 20 | 21 | 27 |
| Direct cash transfers | 1.1 | 1.5 | 1.6 | 2.5 |

Not pulled:

- The full text of "Uncertainty over time and Bayesian updating" (David Bernard). It is only
  on the [EA Forum](https://forum.effectivealtruism.org/posts/CpgQzQzJKx95Jgguh/uncertainty-over-time-and-bayesian-updating)
  (CC BY 4.0). RP's page is a summary, and the Google Doc version is private. Its data and code
  are in `repos/`.
- The interactive tools themselves (portfolio.rethinkpriorities.org,
  parliament.rethinkpriorities.org). The Moral Parliament code is in `repos/`. The Portfolio
  Builder has no public repo.
- Third-party papers the posts cite, and the Loom videos.

The repo is public. [.gitignore](.gitignore) keeps the RP-copyright copies local. Only this
README and the CC BY Forum post can be committed.
