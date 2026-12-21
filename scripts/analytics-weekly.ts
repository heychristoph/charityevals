// A weekly summary of visitor analytics, to keep past Analytics Engine's three months (docs/analytics.md,
// "Weekly summary"). Prints Markdown, or JSON with --json; the growth agent files each week's JSON in
// the private charityevals-marketing repo, so a year can be compared.
//
//   CF_ACCOUNT_ID=... CF_API_TOKEN=... npx tsx scripts/analytics-weekly.ts [--end 2026-12-21] [--json]
//
// The week is the seven days before --end (00:00 UTC), by default the seven days before this Monday.
// "Engaged" means a visitor did something beyond opening pages: any event in INTERACTIONS. Visitors can
// be counted only among those who accepted analytics (they carry a random id); before a choice, events
// are anonymous, so for them the summary counts interactions, not people.

/** Events that show a visitor engaging, not just arriving. */
export const INTERACTIONS = [
  "donate_click",
  "route_click",
  "assumption_change",
  "assumption_reset",
  "link_copy",
  "view_toggle",
  "evaluator_tab",
  "derivation_open",
  "tree_open",
  "tree_metric",
  "suggestion_sent",
  "correction_sent",
  "outbound_click",
  "metric",
  "preset",
  "values_jump",
  "onboarding_done",
  "embed_open",
  "embed_copy",
  "quiz_answer",
  "quiz_result",
  "quiz_share",
  "amount_change",
  "compare_pick",
  "tax_calc",
];

const list = INTERACTIONS.map((e) => `'${e}'`).join(", ");

function weekEnd(arg?: string): Date {
  if (arg) return new Date(`${arg}T00:00:00Z`);
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  // Back to this Monday (getUTCDay: 0 Sunday … 6 Saturday).
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d;
}

const ts = (d: Date) => `toDateTime('${d.toISOString().slice(0, 19).replace("T", " ")}')`;

export function queries(start: Date, end: Date) {
  const when = `timestamp >= ${ts(start)} AND timestamp < ${ts(end)}`;
  return {
    totals: `SELECT
        sumIf(_sample_interval, blob1 = 'page_view') AS page_views,
        sumIf(_sample_interval, blob1 IN (${list})) AS interactions,
        sumIf(_sample_interval, blob1 = 'donate_click') AS donate_clicks,
        sumIf(_sample_interval, blob1 = 'page_view' AND blob5 = 'consent') AS consenting_page_views
      FROM charityevals_events WHERE ${when}`,
    // Sampling keeps or drops whole sessions (the Worker indexes by session), so a session's weight is its
    // _sample_interval, but a visitor's isn't: one with several sessions has several chances to be kept. So
    // visitors are counted as seen, not scaled up: exact while sample_interval is 1 (no sampling, the case
    // at this site's traffic), and a floor when it isn't. Sessions, below, are weighted.
    engaged: `SELECT count() AS visitors, countIf(engaged > 0) AS engaged_visitors, countIf(donates > 0) AS donating_visitors,
             max(si) AS sample_interval
      FROM (
        SELECT blob6 AS visitor, max(_sample_interval) AS si, countIf(blob1 IN (${list})) AS engaged, countIf(blob1 = 'donate_click') AS donates
        FROM charityevals_events WHERE ${when} AND blob5 = 'consent' AND blob6 != ''
        GROUP BY visitor
      )`,
    // A session's source is where its first arrival came from (the first page view or the session start on
    // "Accept", whichever is earlier): its campaign tag, else the other site, else direct. Later pages in the
    // same tab may carry other tags; the earliest wins. Only functions the Analytics Engine SQL reference
    // lists: argMax on minus the time picks the earliest row.
    bySource: `SELECT source, sum(w) AS sessions, sumIf(w, engaged > 0) AS engaged_sessions, sum(donates * w) AS donate_clicks
      FROM (
        SELECT blob7 AS session, max(_sample_interval) AS w,
               argMax(if(blob12 != '', format('src:{}', blob12), if(blob10 != '', blob10, 'direct')),
                      if(blob1 IN ('page_view', 'session_start'), -toUnixTimestamp(timestamp), -9999999999)) AS source,
               countIf(blob1 IN (${list})) AS engaged, countIf(blob1 = 'donate_click') AS donates
        FROM charityevals_events WHERE ${when} AND blob5 = 'consent' AND blob7 != ''
        GROUP BY session
      )
      GROUP BY source ORDER BY engaged_sessions DESC, sessions DESC LIMIT 25`,
    referrers: `SELECT if(blob12 != '', format('src:{}', blob12), blob10) AS source, sum(_sample_interval) AS page_views
      FROM charityevals_events WHERE ${when} AND blob1 = 'page_view' AND (blob10 != '' OR blob12 != '')
      GROUP BY source ORDER BY page_views DESC LIMIT 25`,
    donates: `SELECT blob3 AS charity, sum(_sample_interval) AS clicks
      FROM charityevals_events WHERE ${when} AND blob1 = 'donate_click'
      GROUP BY charity ORDER BY clicks DESC LIMIT 15`,
    // Charity cards on other sites (src/lib/card.ts): shown (embed_view, counted by the Worker) and
    // followed (embed_engaged), by the site's host name.
    embeds: `SELECT blob8 AS site, blob3 AS charity, sumIf(_sample_interval, blob1 = 'embed_view') AS shown,
        sumIf(_sample_interval, blob1 = 'embed_engaged') AS followed
      FROM charityevals_events WHERE ${when} AND blob1 IN ('embed_view', 'embed_engaged')
      GROUP BY site, charity ORDER BY shown DESC, followed DESC LIMIT 25`,
    events: `SELECT blob1 AS event, sum(_sample_interval) AS n
      FROM charityevals_events WHERE ${when}
      GROUP BY event ORDER BY n DESC`,
  };
}

type Row = Record<string, string | number>;

async function sql(q: string): Promise<Row[]> {
  const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env;
  if (!CF_ACCOUNT_ID || !CF_API_TOKEN) throw new Error("Set CF_ACCOUNT_ID and CF_API_TOKEN (Account Analytics: Read), see docs/analytics.md");
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/analytics_engine/sql`, {
    method: "POST",
    headers: { Authorization: `Bearer ${CF_API_TOKEN}` },
    body: `${q.replace(/\s+/g, " ")} FORMAT JSON`,
  });
  if (!res.ok) throw new Error(`Analytics Engine ${res.status}: ${await res.text()}`);
  return ((await res.json()) as { data: Row[] }).data;
}

function table(rows: Row[]): string {
  if (!rows.length) return "_none_\n";
  const cols = Object.keys(rows[0]);
  return [`| ${cols.join(" | ")} |`, `| ${cols.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${cols.map((c) => r[c]).join(" | ")} |`)].join("\n") + "\n";
}

async function main() {
  const args = process.argv.slice(2);
  const endArg = args.includes("--end") ? args[args.indexOf("--end") + 1] : undefined;
  const end = weekEnd(endArg);
  const start = new Date(end.getTime() - 7 * 864e5);
  const q = queries(start, end);
  const out: Record<string, Row[]> = {};
  for (const [k, v] of Object.entries(q)) out[k] = await sql(v);
  const week = { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
  if (args.includes("--json")) {
    console.log(JSON.stringify({ week, ...out }, null, 2));
    return;
  }
  console.log(`# charityevals analytics, ${week.start} to ${week.end} (end exclusive)\n`);
  console.log("## Totals (all visitors)\n\n" + table(out.totals));
  console.log("## Visitors who accepted analytics\n\n" + table(out.engaged));
  if (out.engaged.some((r) => Number(r.sample_interval) > 1))
    console.log("Sampled this week: visitor counts are visitors seen, a floor; the other figures are estimates of the whole.\n");
  console.log("## Sessions by source (accepted analytics)\n\n" + table(out.bySource));
  console.log("## Page views by referrer or campaign tag (all visitors)\n\n" + table(out.referrers));
  console.log("## Donate clicks by charity\n\n" + table(out.donates));
  console.log("## Charity cards on other sites\n\n" + table(out.embeds));
  console.log("## All events\n\n" + table(out.events));
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
