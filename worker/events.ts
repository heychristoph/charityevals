// Visitor analytics: what the page script (src/lib/analytics.ts) may send to POST /api/event, and how
// one event becomes one Analytics Engine data point. Everything here is an allow-list: unknown events
// are dropped, unknown fields ignored, every string is cut to a short, plain token. Nothing that
// identifies a person or device is ever written: no IP address, no user agent, no free text. The two
// random ids (visitor, session) are only accepted when the event says the visitor opted in, and the
// page only sends them then. See src/pages/privacy.astro and docs/analytics.md.

export const EVENTS = [
  "page_view",
  "session_start",
  "donate_click",
  "route_click",
  "assumption_change",
  "assumption_reset",
  "link_copy",
  "view_toggle",
  "evaluator_tab",
  "derivation_open",
  "table_open",
  "tree_open",
  "tree_metric",
  "suggestion_sent",
  "correction_sent",
  "outbound_click",
  "metric",
  "preset",
  "values_jump",
  "onboarding_open",
  "onboarding_done",
  "embed_open",
  "embed_copy",
  "embed_engaged",
  "embed_view",
  "quiz_open",
  "quiz_answer",
  "quiz_result",
  "quiz_share",
  "amount_change",
  "compare_pick",
  "tax_calc",
  "search_open",
  "search_pick",
  "search_none",
  "search_suggest",
] as const;
export type EventName = (typeof EVENTS)[number];

/** Campaign tags a link may carry (`?src=` or `?utm_source=`), kept on the page view it lands on. Any
 * other value is stored as "other", so a tag can never carry a name or an address. Add a tag here before
 * using it in a link. */
export const SOURCES = [
  "agent", // mail from the charity desk agent
  "embed", // the embed card on another site
  "card", // a shared result or social card
  "quiz",
  "hn",
  "newsletter",
  "substack",
  "mcp",
  "plugin",
  "dataset",
  "reddit",
  "linkedin",
  "x",
  "bluesky",
  "mastodon",
] as const;

/** The data point layout. Analytics Engine columns are positional, so this order is the schema. */
export const BLOBS = [
  "event", // blob1
  "path", // blob2: page path, no query string or hash
  "charity", // blob3: charity id on charity pages and for donate clicks
  "model", // blob4: model id on model pages
  "tier", // blob5: "anon" (no consent) or "consent"
  "visitor", // blob6: random id kept in localStorage, consent only
  "session", // blob7: random id per tab, consent only
  "key", // blob8: what was acted on: assumption id, evaluator, view, link host, ...
  "detail", // blob9: how: "higher"/"lower"/"default", "on"/"off", link kind, ...
  "referrer", // blob10: referring site's host name, page views and session starts only, external sites only
  "country", // blob11: two-letter country from Cloudflare, consent only
  "source", // blob12: campaign tag from the link (SOURCES, else "other"), page views and session starts only
] as const;

export type DataPoint = { indexes: [string]; blobs: string[]; doubles: number[] };

const TOKEN = /[^a-z0-9_.:\-/]/gi;
/** A short id-like token: letters, digits and _ . : - / only. Anything else (spaces, @, ?) is dropped. */
export function token(v: unknown, max = 80): string {
  return typeof v === "string" ? v.replace(TOKEN, "").slice(0, max) : "";
}

const ID = /^[a-z0-9]{16,32}$/i;
const HOST = /^[a-z0-9.-]{1,100}$/i;

/** Events only the Worker writes (embedView), never accepted from a page. */
const WORKER_ONLY: readonly EventName[] = ["embed_view"];
/** Events whose key is another site's host name: kept as a host name or not at all. */
const HOST_KEYED: readonly EventName[] = ["embed_engaged", "embed_view"];

/** Turns a posted body into a data point, or undefined to drop it. */
export function toDataPoint(body: unknown, country?: string): DataPoint | undefined {
  if (!body || typeof body !== "object") return undefined;
  const b = body as Record<string, unknown>;
  const event = token(b.e, 40) as EventName;
  if (!EVENTS.includes(event) || WORKER_ONLY.includes(event)) return undefined;
  // Path only: the site keeps assumption values in the query string, and they belong to the visitor.
  const path = typeof b.p === "string" && b.p.startsWith("/") ? token(b.p.split(/[?#]/)[0], 200) || "/" : "/";
  const consent = b.c === 1;
  const visitor = consent && typeof b.v === "string" && ID.test(b.v) ? b.v : "";
  const session = consent && typeof b.s === "string" && ID.test(b.s) ? b.s : "";
  // Where a visit came from: on page views, and on the session start that follows a first "Accept".
  const arrival = event === "page_view" || event === "session_start";
  const referrer = arrival && typeof b.r === "string" && HOST.test(b.r) ? b.r.toLowerCase() : "";
  const tag = arrival && typeof b.src === "string" ? b.src.toLowerCase().slice(0, 40) : "";
  const source = tag ? ((SOURCES as readonly string[]).includes(tag) ? tag : "other") : "";
  const n = typeof b.n === "number" && Number.isFinite(b.n) ? Number(b.n.toPrecision(2)) : 0;
  const blobs = [
    event,
    path,
    token(b.ch),
    token(b.m, 120),
    consent ? "consent" : "anon",
    visitor,
    session,
    HOST_KEYED.includes(event) ? (typeof b.k === "string" && HOST.test(b.k) ? b.k.toLowerCase() : "") : token(b.k, 100),
    token(b.d, 40),
    referrer,
    consent && country && /^[A-Z]{2}$/.test(country) ? country : "",
    source,
  ];
  // The index is Analytics Engine's sampling key: per session with consent (a journey is kept or
  // dropped whole), otherwise per event name.
  return { indexes: [session || `anon:${event}`], blobs, doubles: [n] };
}

/**
 * A card shown on another site (GET /card/<id>.png or .svg, worker/index.ts): the card's path, its charity
 * and the host name of the page it's on, from the Referer header (browsers send only the origin to other
 * sites by default; the path, if sent, is dropped). Nothing else from the request: no IP address, no user
 * agent, no id, and the visitor of that site was never asked, so this is an anonymous count like the
 * first tier. Undefined, so not counted, without an outside host: no Referer, our own pages, a bad path.
 */
export function embedView(path: string, referer: string | null, ownHost: string): DataPoint | undefined {
  const m = path.match(/^\/card\/([a-z0-9-]{1,80})\.(png|svg)$/);
  if (!m || !referer) return undefined;
  let host: string;
  try {
    host = new URL(referer).hostname.toLowerCase();
  } catch {
    return undefined;
  }
  const bare = (h: string) => h.replace(/^www\./, "");
  if (!HOST.test(host) || bare(host) === bare(ownHost.toLowerCase())) return undefined;
  const blobs = BLOBS.map(() => "");
  const set = (name: (typeof BLOBS)[number], v: string) => (blobs[BLOBS.indexOf(name)] = v);
  set("event", "embed_view");
  set("path", path);
  set("charity", m[1]);
  set("tier", "anon");
  set("key", host);
  set("detail", m[2]);
  return { indexes: ["anon:embed_view"], blobs, doubles: [0] };
}
