// Visitor analytics, in two tiers (see src/pages/privacy.astro and docs/analytics.md):
//
// 1. Until the visitor chooses, anonymous counts: an event name, the page path and what was acted on
//    (a charity, an assumption). Nothing is stored on the device and no identifier is sent, so no two
//    events can be tied to each other or to a person. Not sent at all after "Decline", or when the
//    browser asks not to be tracked (Global Privacy Control, Do Not Track).
// 2. After "Accept", the same events also carry two random ids, one kept in localStorage (visitor)
//    and one per tab in sessionStorage (session), so a visit can be followed from page to page.
//    Withdrawing consent deletes both.
//
// Events go to our own Worker (POST /api/event, worker/index.ts), which writes them to Cloudflare
// Workers Analytics Engine. No third parties, no cookies, no IP addresses, no free text.

const CONSENT_KEY = "charityevals:consent";
const VISITOR_KEY = "charityevals:visitor";
const SESSION_KEY = "charityevals:session";
/** Ask again after a year. */
const CONSENT_MAX_AGE = 365 * 24 * 3600 * 1000;
export const CONSENT_EVENT = "charityevals:consent";

export type Consent = "granted" | "denied" | undefined;

type Props = {
  /** Charity id; defaults to the page's (data-track-charity). */
  charity?: string;
  /** Model id; defaults to the page's (data-track-model). */
  model?: string;
  /** What was acted on: an assumption id, an evaluator, a view, a link's host. */
  key?: string;
  /** How: "higher", "lower", "on", a link kind. */
  detail?: string;
  /** One number: a depth, or an assumption's new value (rounded to two significant figures). */
  value?: number;
};

const store = (s: "local" | "session") => {
  try {
    return s === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return undefined;
  }
};

/** A choice made on this page that couldn't be saved (storage blocked or full). When saving works,
 * the stored choice, shared by every tab, is the source of truth and this stays empty. */
let chosen: Consent;

export function getConsent(): Consent {
  if (typeof window === "undefined") return undefined;
  if (chosen) return chosen;
  try {
    const c = JSON.parse(store("local")?.getItem(CONSENT_KEY) ?? "null") as { analytics: boolean; at: number } | null;
    if (!c || typeof c.at !== "number" || Date.now() - c.at > CONSENT_MAX_AGE) return undefined;
    return c.analytics ? "granted" : "denied";
  } catch {
    return undefined;
  }
}

/** The browser asks sites not to track: Global Privacy Control or Do Not Track. */
export function privacySignal(): boolean {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean };
  return n.globalPrivacyControl === true || n.doNotTrack === "1";
}

/**
 * Whether to ask on page load: no choice yet, and the browser doesn't already ask not to be tracked.
 * A Global Privacy Control or Do Not Track signal counts as "Decline" without a dialog (no events are
 * sent, see `collecting`); such a visitor can still accept from the privacy page.
 */
export function shouldAsk(): boolean {
  return getConsent() === undefined && !privacySignal();
}

export function setConsent(analytics: boolean) {
  const was = getConsent();
  // In memory first, so the choice takes effect even if saving it fails.
  chosen = analytics ? "granted" : "denied";
  const attempt = (f: () => void) => {
    try {
      f();
    } catch {
      /* storage blocked or full: the in-memory choice still holds for this page */
    }
  };
  let saved = false;
  attempt(() => {
    const local = store("local");
    if (!local) return;
    local.setItem(CONSENT_KEY, JSON.stringify({ analytics, at: Date.now() }));
    saved = true;
  });
  if (saved) chosen = undefined;
  if (!analytics) {
    // Each id is removed on its own, whatever happened to the write above.
    attempt(() => store("local")?.removeItem(VISITOR_KEY));
    attempt(() => store("session")?.removeItem(SESSION_KEY));
  }
  // Changes made under the previous choice aren't sent under the new one.
  if (getConsent() !== was) cancelAssumptionEvents();
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: analytics }));
  // The page's anonymous view can't be tied to the new session, so start the session here, with this
  // page's context. It's its own event, so view counts don't count this page twice.
  // It carries where this page's visit came from, so the session keeps its source (the view that
  // first carried it was anonymous).
  if (analytics && was !== "granted") track("session_start", {}, landing);
}

function randomId(): string {
  const b = new Uint8Array(12);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

function idIn(s: Storage | undefined, key: string): string | undefined {
  if (!s) return undefined;
  try {
    let id = s.getItem(key);
    if (!id || !/^[a-f0-9]{24}$/.test(id)) s.setItem(key, (id = randomId()));
    return id;
  } catch {
    return undefined;
  }
}

function pageContext(): { charity?: string; model?: string } {
  const el = document.querySelector<HTMLElement>("[data-track-charity]");
  return { charity: el?.dataset.trackCharity, model: el?.dataset.trackModel };
}

/** Whether events may be sent under this choice: not after "Decline", nor, before a choice, when the
 * browser asks not to be tracked. */
const collecting = (consent: Consent) => consent === "granted" || (consent === undefined && !privacySignal());

/** Sends one event, if the visitor's choice allows it. Never throws, never waits. */
export function track(name: string, props: Props = {}, extra: { referrer?: string; source?: string } = {}) {
  if (typeof window === "undefined") return;
  try {
    const consent = getConsent();
    if (!collecting(consent)) return;
    const granted = consent === "granted";
    const ctx = pageContext();
    const body = {
      e: name,
      p: location.pathname,
      ch: props.charity ?? ctx.charity,
      m: props.model ?? ctx.model,
      k: props.key,
      d: props.detail,
      n: props.value,
      r: extra.referrer,
      src: extra.source,
      c: granted ? 1 : 0,
      v: granted ? idIn(store("local"), VISITOR_KEY) : undefined,
      s: granted ? idIn(store("session"), SESSION_KEY) : undefined,
    };
    const json = JSON.stringify(body);
    if (!navigator.sendBeacon?.("/api/event", json))
      fetch("/api/event", { method: "POST", body: json, keepalive: true, credentials: "omit" }).catch(() => {});
  } catch {
    /* analytics must never break the page */
  }
}

const timers = new Map<string, { t: ReturnType<typeof setTimeout>; send: () => void }>();

/** Sends `send` 1.5 s after the last call with the same `key`, under the choice in force when the change
 * was made: none while collection is off, and none if the choice changes before it's sent (see setConsent). */
function settled(key: string, send: () => void) {
  clearTimeout(timers.get(key)?.t);
  timers.delete(key);
  const consent = getConsent();
  if (!collecting(consent)) return;
  const run = () => {
    timers.delete(key);
    if (getConsent() !== consent) return;
    send();
  };
  timers.set(key, { t: setTimeout(run, 1500), send: run });
}

/**
 * An assumption changed. Dragging a slider fires many changes; only the value it settles on is sent,
 * 1.5 s after the last move, rounded to two significant figures.
 */
export function trackAssumption(id: string, value: number, defaultValue: number, toggle = false) {
  settled(id, () => {
    const detail = toggle ? (value >= 0.5 ? "on" : "off") : value > defaultValue ? "higher" : value < defaultValue ? "lower" : "default";
    track("assumption_change", { key: id, detail, value });
  });
}

/** The amount in a charity page's gift box changed: as an assumption, only the amount typing settles on
 * is sent, 1.5 s after the last key (the Worker rounds it to two significant figures). */
export function trackAmount(value: number) {
  // Not an assumption id: assumption ids are snake_case words.
  settled(":amount", () => track("amount_change", { value }));
}

/** The tax calculator on a country's giving hub (src/components/TaxCalculator.tsx) was used: the country,
 * the choice that shapes the rule (a filing status, a kind of gift, a rate band) and the gift, in that
 * country's currency, once typing settles (the Worker rounds it to two significant figures). */
export function trackTaxCalc(country: string, detail: string, value: number) {
  settled(":tax", () => track("tax_calc", { key: country, detail, value }));
}

/** Drops changes still waiting out their 1.5 s (the gift box's amount among them): after "Reset", they're
 * values the visitor discarded; after a new analytics choice, they were made under the old one. */
export function cancelAssumptionEvents() {
  for (const { t } of timers.values()) clearTimeout(t);
  timers.clear();
}

/** Sends changes still waiting out their 1.5 s, when the visitor leaves the page. */
function flush() {
  for (const { t, send } of [...timers.values()]) {
    clearTimeout(t);
    send();
  }
}

/** Where this page's visit came from: the other site and the link's campaign tag, if any. */
let landing: { referrer?: string; source?: string } = {};

/** Page view and link clicks, wired once per page by the Consent component. */
export function initAnalytics() {
  const ref = document.referrer ? new URL(document.referrer).hostname : "";
  // A campaign tag on the link (?src=agent, ?utm_source=hn): the Worker keeps it only if it's on its list.
  const q = new URLSearchParams(location.search);
  const source = q.get("src") ?? q.get("utm_source") ?? undefined;
  const referrer = ref && ref !== location.hostname ? ref : undefined;
  landing = { referrer, source };
  track("page_view", {}, landing);
  // Arrived from a charity's card on another site (src/lib/card.ts): which site, by its host name only.
  if (source?.toLowerCase() === "embed") track("embed_engaged", { key: referrer });
  window.addEventListener("pagehide", flush);
  // A choice made in another tab replaces whatever this tab holds in memory.
  window.addEventListener("storage", (e) => {
    if (e.key !== CONSENT_KEY && e.key !== null) return;
    chosen = undefined;
    cancelAssumptionEvents();
    // Withdrawn elsewhere (or storage cleared): this tab's session id goes too, so a later "Accept" here
    // starts a fresh session that can't be linked to the earlier one.
    if (getConsent() !== "granted") {
      try {
        store("session")?.removeItem(SESSION_KEY);
      } catch {
        /* nothing stored to clear */
      }
    }
  });

  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.dataset.track === "donate") {
        // Where: a country's giving hub (data-track-place="hub") or the values quiz (data-track-key="quiz") names
        // itself; else a charity page or the rankings.
        const place = a.dataset.trackPlace ?? a.dataset.trackKey ?? (document.querySelector("[data-track-charity]") ? "charity_page" : "rankings");
        track("donate_click", { charity: a.dataset.charity, key: place, detail: a.dataset.trackDetail });
        return;
      }
      // A route in a charity page's "Where a gift is tax-deductible" table: the country and the route.
      if (a.dataset.track === "route") {
        track("route_click", { key: a.dataset.trackCountry, detail: a.dataset.trackDetail });
        return;
      }
      const url = new URL(a.href, location.href);
      if (!/^https?:$/.test(url.protocol) || url.hostname === location.hostname) return;
      track("outbound_click", { key: url.hostname, detail: a.dataset.trackKind ?? "link" });
    },
    { capture: true },
  );
}
