# Visitor analytics

What visitors do on the site, collected by our own Worker into Cloudflare Workers Analytics Engine. No
third-party scripts, no cookies, no IP addresses, no free text. What visitors are told is on
[the privacy page](../src/pages/privacy.astro); this is the owner's side.

## How it works

- `src/lib/analytics.ts` sends events with `navigator.sendBeacon` to `POST /api/event`.
- `worker/index.ts` drops crawlers and cross-site requests, and `worker/events.ts` turns the body into one
  data point through an allow-list (unknown events dropped, every field cut to a short token, query
  strings removed from paths). It writes to the `EVENTS` binding, dataset `charityevals_events`
  (`wrangler.jsonc`). The dataset is created on the first write after deploy.
- `src/components/Consent.astro` is the banner that asks on the first visit (not on `/privacy`, and not when
  the browser sends Global Privacy Control or Do Not Track, which counts as declining). It doesn't block the
  page: a visitor who ignores it stays in the first tier ("Before choosing") on every page until they answer.
  The privacy page reopens it to change the choice.
- Because the banner can be ignored, more traffic is anonymous than under the old blocking dialog (until
  18 December 2026). Visitor and session counts cover only those who accepted; compare the consent share
  (query below) before and after that date rather than raw session counts.

Two tiers, chosen by the visitor:

| | Before choosing | Accepted | Declined, or GPC / Do Not Track |
| --- | --- | --- | --- |
| Events sent | yes | yes | none |
| Visitor id (localStorage) and session id (sessionStorage) | no | yes | deleted |
| Country | no | yes | — |
| Legal basis | Telecommunicatiewet 11.7a(3)(b): analytics with no privacy impact; stored rows are not personal data | consent (GDPR 6(1)(a), Tw 11.7a(1)) | — |

Consent is kept in `localStorage["charityevals:consent"]` as `{ analytics, at }` and asked again after
a year.

## Columns

Analytics Engine columns are positional. The order is fixed in `BLOBS` in `worker/events.ts`; append new
fields at the end, never reorder.

| Column | Field | Notes |
| --- | --- | --- |
| `blob1` | event | see below |
| `blob2` | path | no query string or hash |
| `blob3` | charity | charity id on charity pages and for donate clicks |
| `blob4` | model | model id on model pages |
| `blob5` | tier | `anon` or `consent` |
| `blob6` | visitor | random, consent only |
| `blob7` | session | random, per tab, consent only |
| `blob8` | key | what was acted on |
| `blob9` | detail | how |
| `blob10` | referrer | other site's host name, page views and session starts only |
| `blob11` | country | two letters, consent only |
| `blob12` | source | campaign tag from `?src=` or `?utm_source=`, page views and session starts only: a tag in `SOURCES` (`worker/events.ts`), any other as `other` |
| `double1` | value | a number, two significant figures |
| `index1` | sampling key | session id, or `anon:<event>` |

| Event (`blob1`) | `blob8` key | `blob9` detail | `double1` |
| --- | --- | --- | --- |
| `page_view` | | | |
| `session_start` | | | (sent once on "Accept", with the page it happened on; not a view) |
| `donate_click` | `charity_page`, `rankings`, `hub` (a country's giving hub, `/give/<country>`: its Donate link or an "Also" route) or `quiz` (the values quiz's result) | the route: `charity` (its own entity), an intermediary id from `giving/intermediaries.json`, or `direct` (its donate link, no route checked for the country) | |
| `route_click` | country code the route is for (`AU`) | the route: `charity` or an intermediary id | (a route in the "Where a gift is tax-deductible" table on a charity's page; `blob3` is the page's charity. Not counted in the weekly summary's donate clicks, which are the donate button and hubs) |
| `assumption_change` | assumption id | `higher`, `lower`, `default`, `on`, `off` | new value (sent 1.5 s after the slider settles) |
| `assumption_reset` | | | how many were changed |
| `link_copy` | | | how many were changed |
| `view_toggle` | `charityevals` or `evaluator` | | |
| `evaluator_tab` | evaluator id | `page` or `other` | |
| `derivation_open` | | | depth (1 = a term of the bottom line) |
| `table_open` | | | rows in the table (retired: the table became the tree) |
| `tree_open` | | `lever` or `spread` when following the biggest lever or uncertainty | depth opened (1 = the bottom line) |
| `tree_metric` | `spread` or `lever`: what the tree's bars show | | |
| `suggestion_sent` | | | |
| `correction_sent` | | | (the correction form on `/for-charities` sent; `blob3` is the charity it is about. Never what it said) |
| `metric` | measure picked: `daly`, `dollars`, `wellby` | | |
| `preset` | value set picked | | |
| `values_jump` | | | how many values were changed (the phone's "Your values" button) |
| `onboarding_open` | | | (the values screen opened on a first visit) |
| `onboarding_done` | value set the visitor left it with (`quiz` when they went to the values quiz instead) | | |
| `quiz_open` | where: `home` (the dek), `onboarding` (the values screen) or `link` (a link to `/#quiz`) | | |
| `quiz_answer` | question id (`src/lib/quiz.ts`: `chicken`, `future`, `long-shot`, `unmeasured`, `unborn`) | answer id | |
| `quiz_result` | the value set nearest the answers (`default` for the site's own) | | |
| `quiz_share` | the value set shared | `native` (the device's share sheet) or `copy` (link copied) | |
| `embed_open` | | | (the Embed panel opened on a charity's page) |
| `embed_copy` | | | (its "Copy code" button) |
| `embed_engaged` | the other site's host name, from the referrer; empty if the browser sent none | | (a page view that arrived with `?src=embed`, the link on a charity's card; sent besides the `page_view`) |
| `embed_view` | the other site's host name | `png` or `svg` | (written by the Worker, not the page: a card shown on another site; `blob2` is the card's path, `blob3` its charity) |
| `amount_change` | | | the amount typed in a charity page's gift box, in dollars (sent 1.5 s after typing stops) |
| `tax_calc` | country code of the hub (`GB`) | what shapes the rule: the option and the rate band picked, joined by `:` (`itemize:24`, `ordinary:37.56`, `higher`); never the income | the gift typed in a hub's tax calculator, in that country's currency (sent 1.5 s after typing stops, rounded to two significant figures) |
| `search_open` | | | (the header search box focused, once a page) |
| `search_pick` | charity id picked | | its place in the list (1 is the top) |
| `search_none` | | | the length of a query that found no charity; never the words |
| `search_suggest` | | | (the "Suggest a charity" row at the bottom of the search list) |
| `compare_pick` | charity id the visitor picked to compare with | | |
| `outbound_click` | host name | `source`, `spreadsheet`, `model-file`, `history`, `charity`, `resource-<type>`, `giving-source` (a route's source in a charity's tax table or on a hub), `tax-source` (a tax authority's page under a hub's tax calculator) or `link` | |

## Charity cards

Each charity with a card (`src/lib/card.ts`: not for models built on work whose licence restricts reuse, nor for net harms) has
`/card/<id>.png` and `.svg`, and an Embed panel on its page with a plain `<a><img></a>` snippet whose link
carries `?src=embed`. Two counts, both anonymous:

- **Shown** (`embed_view`): the site is static and another site's visitors never run our script, so the
  Worker serves `/card/*` (`run_worker_first` in `wrangler.jsonc`) and writes one row per request whose
  `Referer` is another site: that site's host name (browsers send only the origin across sites by default;
  any path is dropped), the card and its format. Nothing else from the request is read except the user
  agent, to drop crawlers, and `Sec-GPC` / `DNT`, which stop the count. No Referer (a strict referrer
  policy, an image opened directly), our own pages and crawlers aren't counted, and browsers cache the
  image, so this undercounts. Fetching the card through the Worker costs one Worker request per load.
- **Followed** (`embed_engaged`): a page view arriving with `?src=embed`, keyed by the referring host. Like
  every page event it follows the visitor's choice (none after "Decline" or with GPC / Do Not Track).

Cards on other sites by host, last 30 days:

```sql
SELECT blob8 AS site, blob3 AS charity, sumIf(_sample_interval, blob1 = 'embed_view') AS shown,
       sumIf(_sample_interval, blob1 = 'embed_engaged') AS followed
FROM charityevals_events
WHERE blob1 IN ('embed_view', 'embed_engaged') AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY site, charity
ORDER BY shown DESC
```

## Querying

Queries go to the SQL API with an API token. Create one yourself in the Cloudflare dashboard (My Profile →
API Tokens → Create token → custom, permission **Account → Account Analytics → Read**, this account only).
Keep it out of the repo.

```sh
export CF_ACCOUNT_ID=7c6c4c53ba700e67460bb6724cd7108c
export CF_API_TOKEN=...   # Account Analytics: Read
q() { curl -s "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT_ID/analytics_engine/sql" \
  -H "Authorization: Bearer $CF_API_TOKEN" --data "$1"; }
q "SELECT count() FROM charityevals_events FORMAT TabSeparated"
```

Analytics Engine samples at high volume. Every row carries `_sample_interval`, the number of events it
stands for, so count with `sum(_sample_interval)` rather than `count()`. Consenting visitors' events are
sampled by session (whole sessions kept or dropped), so per-session funnels stay intact; at this site's
volume sampling is unlikely to kick in at all. Distinct visitors can't be scaled up that way (a visitor
with several sessions has several chances to be kept), so the weekly summary counts them as seen and says
so when a week was sampled. Only one table per query, no joins; subqueries in `FROM`
work.

Most viewed charities, last 30 days:

```sql
SELECT blob3 AS charity, sum(_sample_interval) AS views
FROM charityevals_events
WHERE blob1 = 'page_view' AND blob3 != '' AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY charity
ORDER BY views DESC
LIMIT 50
```

Donate clicks per charity, and where they happened:

```sql
SELECT blob3 AS charity, blob8 AS place, sum(_sample_interval) AS clicks
FROM charityevals_events
WHERE blob1 = 'donate_click' AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY charity, place
ORDER BY clicks DESC
```

Most changed assumptions, and which way:

```sql
SELECT blob8 AS assumption, blob9 AS direction, sum(_sample_interval) AS changes
FROM charityevals_events
WHERE blob1 = 'assumption_change' AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY assumption, direction
ORDER BY changes DESC
```

Where people settle a slider (weighted median of the values they leave it at):

```sql
SELECT blob8 AS assumption, quantileExactWeighted(0.5)(double1, _sample_interval) AS median_value
FROM charityevals_events
WHERE blob1 = 'assumption_change' AND blob9 IN ('higher', 'lower')
GROUP BY assumption
```

Funnel, view to donate (consenting visitors only, per session): of the sessions that viewed a charity's
page, how many clicked a donate link in the same session. A visitor who accepts on a charity page starts
their session with `session_start` on that page (its view was sent before they had an id), so it counts
as a view here.

```sql
SELECT count() AS sessions_viewing_a_charity, countIf(donates > 0) AS of_which_clicked_donate
FROM (
  SELECT blob7 AS session,
         countIf(blob1 IN ('page_view', 'session_start') AND blob3 != '') AS views,
         countIf(blob1 = 'donate_click') AS donates
  FROM charityevals_events
  WHERE blob5 = 'consent' AND blob7 != '' AND timestamp > NOW() - INTERVAL '30' DAY
  GROUP BY session
)
WHERE views > 0
```

For one charity, count sessions that viewed it and sessions that then clicked its donate link:

```sql
SELECT countIf(views > 0) AS viewed, countIf(views > 0 AND donates > 0) AS viewed_and_donated
FROM (
  SELECT blob7 AS session,
         countIf(blob1 IN ('page_view', 'session_start') AND blob3 = 'givedirectly') AS views,
         countIf(blob1 = 'donate_click' AND blob3 = 'givedirectly') AS donates
  FROM charityevals_events
  WHERE blob5 = 'consent' AND blob7 != ''
  GROUP BY session
)
```

Share of events from consenting visitors (how representative the funnels are):

```sql
SELECT blob5 AS tier, sum(_sample_interval) AS events
FROM charityevals_events
WHERE blob1 = 'page_view' AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY tier
```

Other useful ones: `blob10` for where page views come from, `blob8` of `outbound_click` for which evidence
sites people follow, `double1` of `derivation_open` for how deep they read.

## Campaign tags

Links we place ourselves carry `?src=<tag>`, for example the agent's mail (`agent`), the embed card
(`embed`) or a newsletter (`newsletter`); `?utm_source=` works too. Only tags in `SOURCES` in
`worker/events.ts` are kept, so add a tag there, in the same pull request, before using it in a link. Any
other value is stored as `other`, so no tag can carry a name or an address.

## Weekly summary

Analytics Engine keeps three months. `scripts/analytics-weekly.ts` summarises one week (Monday to Monday,
UTC): page views, interactions and donate clicks for everyone; visitors, engaged visitors and donating
visitors among those who accepted; sessions, engaged sessions and donate clicks by source (campaign tag,
else referring site, else direct); top referrers; donate clicks by charity; charity cards shown and followed
by site; every event's count.
"Engaged" means any event in `INTERACTIONS` in that script: anything beyond opening pages.

```sh
CF_ACCOUNT_ID=... CF_API_TOKEN=... npx tsx scripts/analytics-weekly.ts          # last full week, Markdown
CF_ACCOUNT_ID=... CF_API_TOKEN=... npx tsx scripts/analytics-weekly.ts --json --end 2026-12-21
```

Each Monday the JSON goes into the private `charityevals-marketing` repo as
`analytics/weekly/<start date>.json`, so a year can be compared after the raw events expire.

## Locally

`npx wrangler dev` runs the Worker with a local Analytics Engine binding: `/api/event` answers 204 and
the write is accepted but not stored anywhere you can query. `astro dev` has no Worker, so events get a
404, which the page ignores.
