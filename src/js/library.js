// The Library page (pages/library.njk): a field over the titles and summaries, the formats, two narrower filters for
// the essays (series, situation), the order, and "show more". Every row is in the page already; this only hides,
// orders and counts them. What is chosen stays in the address (?q, format, series, situation, sort), so a list can be
// shared and is there again on the way back from a piece; how far the list was opened is kept with the history
// entry. Nothing is stored and nothing is requested.
(() => {
  const root = document.querySelector("[data-library]");
  const list = root?.querySelector("[data-library-list]");
  if (!root || !list) return;

  const nodes = [...list.children];
  const rows = nodes.filter((node) => node.matches("[data-library-item]"));
  const headings = nodes.filter((node) => node.matches("[data-library-heading]"));
  const search = root.querySelector("[data-library-search]");
  const chips = [...root.querySelectorAll("[data-format]")];
  const series = root.querySelector("[data-library-series]");
  const situation = root.querySelector("[data-library-situation]");
  const sort = root.querySelector("[data-library-sort]");
  const narrow = root.querySelector("[data-library-narrow]");
  const count = root.querySelector("[data-library-count]");
  const clear = root.querySelector("[data-library-clear]");
  const empty = root.querySelector("[data-library-empty]");
  const more = root.querySelector("[data-library-more]");
  const shown = more.querySelector(".weekly-shown");
  const fullText = [...root.querySelectorAll("[data-library-fulltext]")];
  const page = Number(root.dataset.page) || 24;
  const label = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

  // Letters without their accents, so "durres" finds "Durrës", "fuhrung" finds "Führung" and "strasse" finds "Straße".
  const fold = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").toLowerCase();
  // What a word is looked for in: the words of the row itself (its kind, title, line, category and date); for a
  // collection only its own row, not the issues folded under it; for an issue its title and its summary, which the
  // page carries without showing it.
  // How many issues a collection holds is not among its words: "191" is not an issue because there are 191 of them.
  const textOf = (node) => (node.libraryText ??= fold((node.matches("[data-library-issue]") ? `${node.textContent} ${node.dataset.summary || ""}`
    : node.querySelector("[data-library-issues]") ? node.querySelector(".library-text").textContent : (node.querySelector(".library-row") || node).textContent)));
  const titleOf = (row) => (row.libraryTitle ??= row.querySelector("h3").textContent);
  const issuesOf = (row) => (row.libraryIssues ??= [...row.querySelectorAll("[data-library-issue]")]);
  // A question that asks for an issue or a volume by its number (js/publication-number.js), as the Search page reads it.
  let publications = [];
  try { publications = JSON.parse(root.dataset.publications || "[]"); } catch { /* an ordinary search */ }
  const numbers = window.publicationNumber;
  const has = (select, value) => !!value && [...select.options].some((option) => option.value === value);

  // What the address asks for; a value the page does not know is left out.
  const params = new URLSearchParams(location.search);
  const state = {
    q: params.get("q") || "",
    format: chips.some((chip) => chip.dataset.format === params.get("format")) ? params.get("format") : "",
    series: has(series, params.get("series")) ? params.get("series") : "",
    situation: has(situation, params.get("situation")) ? params.get("situation") : "",
    sort: has(sort, params.get("sort")) ? params.get("sort") : "",
    limit: Math.max(page, Number(history.state?.libraryLimit) || 0),
  };
  // The series and the situations belong to the essays. With another format chosen they do not apply: the format
  // wins, here and in an address that names both.
  const essaysOnly = () => state.format === "" || state.format === "essay";
  if (!essaysOnly()) state.series = state.situation = "";
  // The collections the reader opened by hand, kept with the history entry so the way back finds them open.
  const boxes = [...list.querySelectorAll("[data-library-issues]")];
  const idOf = (box) => box.closest("[data-library-item]").dataset.id;
  const opened = new Set(Array.isArray(history.state?.libraryOpen) ? history.state.libraryOpen : []);
  boxes.forEach((box) => { if (opened.has(idOf(box))) box.open = true; });
  search.value = state.q;
  series.value = state.series;
  situation.value = state.situation;
  sort.value = state.sort;
  if (state.series || state.situation) narrow.open = true;

  const language = document.documentElement.lang || "en";
  const orders = {
    newest: (a, b) => (b.dataset.date || "").localeCompare(a.dataset.date || ""),
    title: (a, b) => titleOf(a).localeCompare(titleOf(b), language, { sensitivity: "base", numeric: true }),
  };
  let arranged = "";

  const apply = () => {
    const words = fold(state.q.trim()).split(/\s+/).filter(Boolean);
    const found = (node) => words.every((word) => textOf(node).includes(word));
    const number = numbers && words.length ? numbers.parse(state.q, publications) : null;
    const askedIn = (row) => (number ? issuesOf(row).filter((issue) => numbers.is(number, row.dataset.series, issue.dataset.number)) : []);
    // A question that names its publication and a number is answered by that collection alone: a number it has not
    // published yet finds nothing, not an issue of another publication with the same digits among its words.
    const only = number?.series || "";
    const matches = rows.filter((row) => {
      // A collection is found by its own name or by one of its issues; with a word typed, only those issues show.
      // The issue or the volume asked for by its number is found whatever its words, and stands first in its collection.
      const issues = issuesOf(row);
      const asked = askedIn(row);
      const apart = !!only && issues.length > 0 && row.dataset.series !== only;
      const inside = words.length && !apart ? [...asked, ...issues.filter((issue) => !asked.includes(issue) && found(issue))] : [];
      if (issues.length) {
        const box = row.querySelector("[data-library-issues]");
        const text = row.querySelector("[data-library-issues-label]");
        // The issues stand in the order of the page; the one asked for is moved to the front, and back when it is not.
        const lead = asked.map((issue) => issue.dataset.id).join(" ");
        if ((row.libraryLead || "") !== lead) {
          issues[0].parentNode.append(...asked, ...issues.filter((issue) => !asked.includes(issue)));
          row.libraryLead = lead;
        }
        issues.forEach((issue) => { issue.hidden = inside.length > 0 && !inside.includes(issue); });
        text.textContent = inside.length === 1 && root.dataset.issueLabel ? root.dataset.issueLabel : inside.length ? label(root.dataset.issuesLabel, { n: inside.length }) : text.dataset.all;
        if (inside.length && !box.open) { box.open = true; box.libraryOpened = true; }
        if (!inside.length && box.libraryOpened) { box.open = false; box.libraryOpened = false; }
      }
      return (!state.format || row.dataset.kind === state.format)
        && (!state.series || row.dataset.series === state.series)
        && (!state.situation || row.dataset.situations.split(" ").includes(state.situation))
        && ((found(row) && !apart) || inside.length > 0);
    });
    // The order: as the page arranges it (with its headings), or one list by date or by title.
    if (arranged !== state.sort) {
      list.append(...(state.sort ? [...headings, ...[...rows].sort(orders[state.sort])] : nodes));
      arranged = state.sort;
      list.toggleAttribute("data-sorted", !!state.sort);
    }
    const ordered = state.sort ? [...matches].sort(orders[state.sort]) : matches;
    const visible = new Set(ordered.slice(0, state.limit));
    rows.forEach((row) => { row.hidden = !visible.has(row); });
    headings.forEach((heading) => { heading.hidden = !!state.sort || ![...visible].some((row) => row.dataset.group === heading.dataset.group); });

    const filtered = !!(words.length || state.format || state.series || state.situation);
    chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.format === state.format)));
    narrow.hidden = !essaysOnly();
    count.textContent = label(filtered ? root.dataset.countLabel : root.dataset.allLabel, { a: matches.length, b: rows.length });
    clear.hidden = !filtered && !state.sort;
    empty.hidden = matches.length > 0;
    more.hidden = matches.length <= state.limit;
    shown.textContent = more.hidden ? "" : label(root.dataset.shownLabel, { a: visible.size, b: matches.length });
    // The full-text search of the site, with the word already in it.
    fullText.forEach((link) => { link.href = root.dataset.searchUrl + (state.q.trim() ? `?q=${encodeURIComponent(state.q.trim())}` : ""); });

    const next = new URLSearchParams();
    for (const key of ["q", "format", "series", "situation", "sort"]) if (state[key].trim()) next.set(key, state[key].trim());
    const query = next.toString();
    history.replaceState({ ...history.state, libraryLimit: state.limit, libraryOpen: boxes.filter((box) => box.open && !box.libraryOpened).map(idOf) }, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
  };

  // A change of what is asked starts the list from its first page again.
  const change = (values) => { Object.assign(state, values, { limit: page }); apply(); };
  search.addEventListener("input", () => change({ q: search.value }));
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const format = chip.dataset.format;
    if (format && format !== "essay") series.value = situation.value = "";
    change(format && format !== "essay" ? { format, series: "", situation: "" } : { format });
  }));
  // A collection opened or closed by hand is remembered with this entry of the history.
  boxes.forEach((box) => box.addEventListener("toggle", () => {
    history.replaceState({ ...history.state, libraryOpen: boxes.filter((other) => other.open && !other.libraryOpened).map(idOf) }, "");
  }));
  series.addEventListener("change", () => change({ series: series.value }));
  situation.addEventListener("change", () => change({ situation: situation.value }));
  sort.addEventListener("change", () => change({ sort: sort.value }));
  clear.addEventListener("click", () => {
    search.value = series.value = situation.value = sort.value = "";
    change({ q: "", format: "", series: "", situation: "", sort: "" });
  });
  more.querySelector("button").addEventListener("click", () => { state.limit += page; apply(); });

  apply();

  // The way back. The browser puts the page where it was before this script has narrowed the list, so the place
  // would be wrong; the page keeps it itself, with the history entry: the row or the issue the reader opened and how
  // far down the screen it was (or, leaving another way, how far the page was scrolled), and returns there.
  history.scrollRestoration = "manual";
  const keep = (place) => history.replaceState({ ...history.state, libraryPlace: place }, "");
  list.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    const holder = link?.closest("[data-id]");
    if (!holder) return;
    keep({ id: holder.dataset.id, top: Math.round(link.getBoundingClientRect().top), y: Math.round(scrollY) });
    clicked = true;
  });
  // Leaving another way than by a link of the list, the page keeps how far it was scrolled. A place kept by a
  // click is not replaced: on the way out the page may already have moved.
  let clicked = false;
  addEventListener("pageshow", () => { clicked = false; });
  addEventListener("pagehide", (event) => { if (!event.persisted && !clicked) keep({ y: Math.round(scrollY) }); });
  const place = history.state?.libraryPlace;
  const back = () => {
    const holder = place.id && list.querySelector(`[data-id="${CSS.escape(place.id)}"]`);
    const link = holder?.matches("a") ? holder : holder?.querySelector("a[href]");
    if (link?.getClientRects().length) scrollBy(0, link.getBoundingClientRect().top - place.top);
    else scrollTo(0, place.y || 0);
  };
  if (place) {
    back();
    // Once more when everything of the page has arrived (fonts, covers), unless the reader has moved already.
    const at = Math.round(scrollY);
    addEventListener("load", () => { if (Math.abs(scrollY - at) < 4) back(); }, { once: true });
  }
})();
