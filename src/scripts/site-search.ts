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
        // Only if the visitor is still in the box: leaving it while the index loaded closes the list.
        if (input.value && document.activeElement === input) render();
      })
      .catch(() => {
        loading = undefined;
      }));

  // Rows are built with DOM methods and textContent, never HTML strings.
  function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: Node[]) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  }
  const option = (e: SearchEntry, i: number) => {
    const a = el("a", { href: `/${e.id}`, tabIndex: -1 }, el("span", { className: "ss-name", textContent: e.name }), el("span", { className: "ss-cause", textContent: e.cause }));
    a.dataset.i = String(i);
    const li = el("li", { id: `ss-${i}` }, a);
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    return li;
  };
  // The last row, always: a way to ask for a charity that is not here. An option, so arrows and Enter reach it.
  const suggestRow = (i: number, text: string) => {
    const a = el("a", { href: "/suggest", tabIndex: -1, textContent: text });
    a.dataset.i = String(i);
    const li = el("li", { id: "ss-suggest", className: "ss-note ss-suggest" }, a);
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    return li;
  };
  const note = (...kids: (Node | string)[]) => {
    const li = el("li", { className: "ss-note" });
    li.append(...kids);
    return li;
  };

  function show(open: boolean) {
    list.hidden = !open;
    input.setAttribute("aria-expanded", String(open));
  }

  function render() {
    const q = input.value.trim();
    active = -1;
    input.removeAttribute("aria-activedescendant");
    if (!q) {
      hits = [];
      return show(false);
    }
    if (!index) {
      list.replaceChildren(note("Loading…"));
      return show(true);
    }
    hits = search(index, q);
    if (hits.length) {
      list.replaceChildren(...hits.map(option), suggestRow(hits.length, "Not listed? Suggest a charity"));
    } else {
      const near = nearest(index, q);
      hits = near;
      list.replaceChildren(
        note(`No charity matches “${q}”.${near.length ? " Did you mean:" : ""}`),
        ...near.map(option),
        suggestRow(near.length, "Suggest a charity for us to add"),
      );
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
    if (!e) {
      const a = list.querySelector<HTMLAnchorElement>(`a[data-i="${i}"]`);
      if (a) {
        track("search_suggest");
        location.href = a.href;
      }
      return;
    }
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
      move(active < 0 ? -1 : active - 1); // from the box, Up goes to the last row
    } else if (ev.key === "Escape") {
      if (!list.hidden) show(false);
      else if (root.classList.contains("open")) close();
    }
  });
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    // Enter with nothing chosen opens the top charity, if there is one; an empty box does nothing.
    if (!input.value.trim()) return;
    if (active >= 0) pick(active);
    else if (hits.length) pick(0);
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
