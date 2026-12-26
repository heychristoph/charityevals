// The header search box (Base.astro): find a charity by name as you type. Plain DOM, no framework, so it
// works the moment the page is shown. The index (/search-index.json, src/pages/search-index.json.ts) is
// fetched the first time the box is focused; matching is src/lib/search.ts. A combobox with a listbox
// (WAI-ARIA pattern): arrows move, Enter opens, Escape closes, "/" anywhere outside a field focuses it.
// On phones the box is behind a Search button and opens full width under the header.
import { nearest, search, type SearchEntry } from "../lib/search";
import { track } from "../lib/analytics";

const root = document.querySelector<HTMLElement>("[data-site-search]");
if (root) {
  const input = root.querySelector<HTMLInputElement>("input")!;
  const list = root.querySelector<HTMLUListElement>("[role=listbox]")!;
  const toggle = root.querySelector<HTMLButtonElement>(".search-toggle")!;
  const form = root.querySelector<HTMLFormElement>("form")!;
  root.hidden = false;

  let index: SearchEntry[] | undefined;
  let loading: Promise<void> | undefined;
  let hits: SearchEntry[] = [];
  let active = -1;
  let opened = false;
  let noneSent = "";

  const load = () =>
    (loading ??= fetch("/search-index.json")
      .then((r) => r.json())
      .then((d: SearchEntry[]) => {
        index = d;
        if (input.value) render();
      })
      .catch(() => {
        loading = undefined;
      }));

  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const option = (e: SearchEntry, i: number) =>
    `<li role="option" id="ss-${i}" aria-selected="false"><a href="/${esc(e.id)}" data-i="${i}" tabindex="-1"><span class="ss-name">${esc(e.name)}</span><span class="ss-cause">${esc(e.cause)}</span></a></li>`;

  function show(open: boolean) {
    list.hidden = !open;
    input.setAttribute("aria-expanded", String(open));
  }

  function render() {
    const q = input.value.trim();
    active = -1;
    input.removeAttribute("aria-activedescendant");
    if (!q) return show(false);
    if (!index) {
      list.innerHTML = `<li class="ss-note">Loading…</li>`;
      return show(true);
    }
    hits = search(index, q);
    if (hits.length) {
      list.innerHTML = hits.map(option).join("");
    } else {
      const near = nearest(index, q);
      hits = near;
      list.innerHTML =
        `<li class="ss-note">No charity matches “${esc(q)}”.${near.length ? " Did you mean:" : ""}</li>` +
        near.map(option).join("") +
        `<li class="ss-note"><a href="/suggest" tabindex="-1">Suggest a charity for us to add</a></li>`;
      // Counted once per query, never the words typed (worker/events.ts takes no free text).
      if (noneSent !== q) {
        noneSent = q;
        track("search_none", { value: q.length });
      }
    }
    show(true);
  }

  function move(to: number) {
    const opts = [...list.querySelectorAll<HTMLElement>("[role=option]")];
    if (!opts.length) return;
    active = (to + opts.length) % opts.length;
    opts.forEach((o, i) => o.setAttribute("aria-selected", String(i === active)));
    input.setAttribute("aria-activedescendant", opts[active].id);
    opts[active].scrollIntoView({ block: "nearest" });
  }

  function pick(i: number) {
    const e = hits[i];
    if (!e) return;
    track("search_pick", { key: e.id, value: i + 1 });
    location.href = `/${e.id}`;
  }

  input.addEventListener("focus", () => {
    load();
    if (!opened) {
      opened = true;
      track("search_open");
    }
    if (input.value) render();
  });
  input.addEventListener("input", render);
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      if (list.hidden) render();
      move(active + 1);
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      move(active - 1);
    } else if (ev.key === "Escape") {
      if (!list.hidden) show(false);
      else if (root.classList.contains("open")) close();
    }
  });
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    pick(active >= 0 ? active : 0);
  });
  list.addEventListener("mousedown", (ev) => ev.preventDefault()); // keep focus in the box while clicking
  list.addEventListener("click", (ev) => {
    const a = (ev.target as Element).closest<HTMLAnchorElement>("a[data-i]");
    if (!a) return;
    ev.preventDefault();
    pick(Number(a.dataset.i));
  });
  input.addEventListener("blur", () => setTimeout(() => show(false), 120));

  // Phones: the Search button opens the box full width; Escape or the button again closes it.
  function close() {
    root!.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    show(false);
    toggle.focus();
  }
  toggle.addEventListener("click", () => {
    if (root.classList.contains("open")) return close();
    root.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    input.focus();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "/" || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const t = ev.target as HTMLElement;
    if (t.closest("input, textarea, select, [contenteditable=true]")) return;
    ev.preventDefault();
    if (getComputedStyle(toggle).display !== "none") toggle.click();
    else input.focus();
  });
}
