import { HtmlBasePlugin } from "@11ty/eleventy";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { clearCache, localUrl, quoted, QUOTES, keepUnits } from "./lib/translations.js";
import { splitStylesheet } from "./lib/css-split.js";
import { minifyScripts } from "./lib/js-minify.js";
import { markPairs } from "./lib/display-pairs.js";
import { fitTitles } from "./lib/title-fit.js";
import { softHyphens } from "./lib/soft-hyphens.js";
import { essayBody, essayContents } from "./lib/essay-body.js";
import { withDiagram } from "./lib/diagrams.js";
import { searchIndex } from "./lib/search-index.js";
import { catalogue } from "./lib/catalogue.js";
import { libraryView } from "./lib/library.js";
import { feedEntries } from "./lib/feed-entries.js";
import { LIVE_PAGES, livePagesCss, clearLivePages } from "./lib/live-pages.js";
import { writingLinks } from "./lib/writing-links.js";
import { writeStylesheet } from "./lib/css-parts.js";
import { fitTitle } from "./lib/fit-title.js";

const site = JSON.parse(fs.readFileSync("src/_data/site.json", "utf8"));
// Interface texts in German and Albanian, keyed by the English text (also used
// by the tools' scripts). Read once per build; a rebuild in watch mode reads them again.
const ui = new Map();
const readUi = (lang) => {
  if (!ui.has(lang)) ui.set(lang, JSON.parse(fs.readFileSync(`src/_data/${lang}/ui.json`, "utf8")));
  return ui.get(lang);
};
const TRANSLATED = new Set(["de", "sq"]);
const LOCALES = { en: "en-GB", de: "de-DE", sq: "sq-AL" };
const assetVersions = new Map();

const byDate = (a, b) => a.date - b.date || a.fileSlug.localeCompare(b.fileSlug, "en", { numeric: true });

export default function (eleventyConfig) {
  // Pages are written with root-relative links ("/styles.css"); this plugin
  // prefixes them with the folder the site lives in (for example /stiven-catalyst/ on a GitHub Pages project address).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Eleventy copies every plain object of the global data into each page's data, unless the object is frozen. With
  // the translations and the data of every tool in three languages, those copies came to gigabytes. A data file read
  // from JSON is frozen at its top level, so the pages share it; nothing writes to data files at that level.
  eleventyConfig.addDataExtension("json", (contents) => {
    const data = JSON.parse(contents);
    return data && typeof data === "object" && !Array.isArray(data) ? Object.freeze(data) : data;
  });

  for (const path of ["styles.css", "coaching.css", "script.js", "sw.js", "manifest.webmanifest", "favicon.svg", "social.png", "fonts", "icons", "media", "js"]) {
    eleventyConfig.addPassthroughCopy(`src/${path}`);
  }

  // Insights, oldest first, each numbered within its series (01, 02, ...), as on the Insights page.
  const numberInSeries = (items) => {
    const counts = {};
    return items.map((item) => {
      const id = item.data.series || "ten-years";
      counts[id] = (counts[id] || 0) + 1;
      item.data.number = String(counts[id]).padStart(2, "0");
      return item;
    });
  };
  eleventyConfig.addCollection("insights", (api) => numberInSeries(api.getFilteredByGlob("src/content/insights/*.md").sort(byDate)));
  eleventyConfig.addCollection("notes", (api) =>
    api.getFilteredByGlob("src/content/notes/*.md").sort((a, b) => b.date - a.date || a.fileSlug.localeCompare(b.fileSlug, "en", { numeric: true }))
  );
  // Reflections: personal essays, newest first.
  eleventyConfig.addCollection("reflections", (api) =>
    api.getFilteredByGlob("src/content/reflections/*.md").filter((item) => item.data.status !== "soon").sort((a, b) => b.date - a.date)
  );
  // The feed carries the English essays and reflections together.
  eleventyConfig.addCollection("feed", (api) =>
    api.getFilteredByGlob(["src/content/insights/*.md", "src/content/reflections/*.md"]).filter((item) => item.data.status !== "soon").sort(byDate)
  );
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // The writing and the tools, linked (lib/writing-links.js), read from the English essays and notes: each essay's
  // tools, each note's essay and tool, and the other way round, the essays and notes of each tool.
  eleventyConfig.addCollection("writingLinks", (api) => writingLinks({
    essays: api.getFilteredByGlob("src/content/insights/*.md").filter((item) => item.data.status !== "soon")
      .map((item) => ({ slug: item.fileSlug, date: item.date, text: item.rawInput, data: item.data })),
    notes: api.getFilteredByGlob("src/content/notes/*.md").map((item) => ({ slug: item.fileSlug, date: item.date, quote: item.data.quote })),
  }));

  // The challenges each essay answers ("problems" on the English essay, ids from src/_data/challenges.json), by
  // the essay's slug; the German and Albanian essays follow their English original (challengesOf, below).
  eleventyConfig.addCollection("challengeMap", (api) => Object.fromEntries(
    api.getFilteredByGlob("src/content/insights/*.md").map((item) => [item.fileSlug, Array.isArray(item.data.problems) ? item.data.problems : []])
  ));
  // The LinkedIn post of an essay ("linkedin" on the English essay), by slug, so "Discuss this essay on LinkedIn"
  // under the German and Albanian essays leads to the same post unless their own front matter names another.
  eleventyConfig.addCollection("linkedinMap", (api) => Object.fromEntries(
    api.getFilteredByGlob("src/content/insights/*.md").filter((item) => item.data.linkedin).map((item) => [item.fileSlug, item.data.linkedin])
  ));
  // The challenge ids of an essay in any language, and the challenge entries for a list of ids, in their order.
  eleventyConfig.addFilter("challengesOf", (item, map) => (map || {})[item.data.original || item.fileSlug] || []);
  eleventyConfig.addFilter("challengeList", (ids, challenges) => (ids || []).map((id) => (challenges || []).find((c) => c.id === id)).filter(Boolean));
  eleventyConfig.addFilter("withChallenge", (items, id, map) => (items || []).filter((item) => ((map || {})[item.data.original || item.fileSlug] || []).includes(id)));

  // The same collections in German and Albanian: insightsDe, notesSq, ...
  for (const [lang, suffix] of [["de", "De"], ["sq", "Sq"]]) {
    eleventyConfig.addCollection(`insights${suffix}`, (api) => numberInSeries(api.getFilteredByGlob(`src/content/${lang}/insights/*.md`).sort(byDate)));
    eleventyConfig.addCollection(`notes${suffix}`, (api) =>
      api.getFilteredByGlob(`src/content/${lang}/notes/*.md`).sort((a, b) => b.date - a.date || a.fileSlug.localeCompare(b.fileSlug, "en", { numeric: true }))
    );
    eleventyConfig.addCollection(`reflections${suffix}`, (api) =>
      api.getFilteredByGlob(`src/content/${lang}/reflections/*.md`).filter((item) => item.data.status !== "soon").sort((a, b) => b.date - a.date)
    );
    // The feed in this language: its essays and reflections together.
    eleventyConfig.addCollection(`feed${suffix}`, (api) =>
      api.getFilteredByGlob([`src/content/${lang}/insights/*.md`, `src/content/${lang}/reflections/*.md`]).filter((item) => item.data.status !== "soon").sort(byDate)
    );
    eleventyConfig.addCollection(`projects${suffix}`, (api) =>
      api.getFilteredByGlob(`src/content/${lang}/projects/*.md`).sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
    );
  }

  eleventyConfig.addGlobalData("year", new Date().getFullYear());

  // {{ note.data.quote | quoted(lang) }}: a quotation in the quotes of its language, “…” in English and Albanian,
  // „…“ in German; a quotation inside it takes the inner quotes, ‘…’ or ‚…‘.
  eleventyConfig.addFilter("quoted", quoted);
  // A long German compound in a source title gets its places to break (lib/soft-hyphens.js).
  eleventyConfig.addFilter("softHyphens", softHyphens);
  // A value written once for every language ("PubMed") or in each of them ({ en, sq, de }), in one language.
  eleventyConfig.addFilter("inLang", (value, lang) => (value && typeof value === "object" && !Array.isArray(value) ? value[lang] ?? value.en : value));
  // {{ "Add to log" | t(lang) }}: the German or Albanian text on those pages, else the English one.
  eleventyConfig.addFilter("t", (text, lang) => (TRANSLATED.has(lang) ? readUi(lang)[text] ?? text : text));
  // The interface texts a tool page hands to tool-kit.js: only those the scripts can ask for, that is every
  // text that appears as a string in src/js (literal tx("…") calls and the labels the tools keep in their own
  // tables, such as the KPI names of the CX Control Tower). Texts used only in templates are already in the HTML.
  const scriptSource = () => fs.readdirSync("src/js").filter((file) => file.endsWith(".js"))
    .map((file) => fs.readFileSync(`src/js/${file}`, "utf8")).join("\n");
  // A text is in the scripts when it stands there whole between quotes of one kind. Looking for each of 8 000 texts
  // three times in 4 MB of source took 32 of the build's 72 seconds, so the starts of everything that follows a quote
  // are gathered once (the first 16 characters, or fewer for a shorter text): a text whose start is not among them is
  // not in the scripts, and only the others are looked for whole. The answer is the same as before.
  const START = 16;
  const startsAfter = (source, quote) => {
    const sets = Array.from({ length: START + 1 }, () => new Set());
    for (let at = source.indexOf(quote); at >= 0; at = source.indexOf(quote, at + 1)) {
      for (let n = 1; n <= START; n++) sets[n].add(source.slice(at + 1, at + 1 + n));
    }
    return sets;
  };
  const scriptIndex = (source) => ({ source, known: new Map(), starts: { '"': startsAfter(source, '"'), "'": startsAfter(source, "'"), "`": startsAfter(source, "`") } });
  const quotedIn = ({ source, starts }, quote, inner) => {
    if (inner.length && !starts[quote][Math.min(inner.length, START)].has(inner.slice(0, START))) return false;
    return source.includes(`${quote}${inner}${quote}`);
  };
  // The answer for a text is kept: the German and the Albanian texts have the same English keys.
  const inScripts = (index, text) => {
    if (!index.known.has(text)) {
      index.known.set(text, quotedIn(index, '"', JSON.stringify(text).slice(1, -1))
        || quotedIn(index, "'", text.replace(/\\/g, "\\\\").replace(/'/g, "\\'"))
        || quotedIn(index, "`", text));
    }
    return index.known.get(text);
  };
  const scriptStringsCache = new Map();
  let scriptIndexCache = null;
  eleventyConfig.on("eleventy.before", () => { scriptStringsCache.clear(); scriptIndexCache = null; });
  const scriptStrings = (lang) => {
    if (!TRANSLATED.has(lang)) return {};
    if (!scriptStringsCache.has(lang)) {
      scriptIndexCache = scriptIndexCache || scriptIndex(scriptSource());
      scriptStringsCache.set(lang, Object.fromEntries(Object.entries(readUi(lang)).filter(([text]) => inScripts(scriptIndexCache, text))));
    }
    return scriptStringsCache.get(lang);
  };
  eleventyConfig.addFilter("uiStrings", (lang) => JSON.stringify(scriptStrings(lang)));
  // The address of that text as one file (src/ui-strings.njk), which the browser keeps between
  // tool pages; it changes when the translations do.
  eleventyConfig.addFilter("uiStringsUrl", (lang) =>
    `/js/ui-${lang}.js?v=${createHash("sha256").update(JSON.stringify(scriptStrings(lang))).digest("hex").slice(0, 10)}`
  );
  // A short stamp of any data (its JSON), for the address of a file made from it, so the browser keeps the file
  // until the data changes: {{ dayNotes | noteDayData(lang) | stamp }}.
  eleventyConfig.addFilter("stamp", (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 10));
  // JSON embedded in HTML must not be able to close its script element.
  eleventyConfig.addFilter("scriptJson", (value) => JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, char => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`));
  // The coaching curriculum as one file (src/coaching-data.njk) the browser keeps; its address changes with the content.
  const coachingUrls = new WeakMap();
  eleventyConfig.addFilter("coachingDataUrl", (coaching) => {
    if (!coachingUrls.has(coaching)) coachingUrls.set(coaching, `/js/coaching-data.js?v=${createHash("sha256").update(JSON.stringify(coaching)).digest("hex").slice(0, 10)}`);
    return coachingUrls.get(coaching);
  });
  // collections["notes" + (lang | langSuffix)]: notes, notesDe or notesSq.
  eleventyConfig.addFilter("langSuffix", (lang) => (TRANSLATED.has(lang) ? lang[0].toUpperCase() + lang.slice(1) : ""));
  // A changed asset gets a new URL, so browsers do not keep an old script or stylesheet.
  // The pixel size of an image in src/ (JPEG, PNG or WebP), so an <img> can carry width and height
  // and the page does not move when the picture arrives; null when it cannot be read.
  const imageSizes = new Map();
  eleventyConfig.addFilter("imageSize", (path) => {
    const file = `src${String(path || "").split("?")[0]}`;
    if (!imageSizes.has(file)) {
      let size = null;
      try {
        const b = fs.readFileSync(file);
        if (b[0] === 0x89 && b.toString("ascii", 1, 4) === "PNG") size = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
        else if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
          const kind = b.toString("ascii", 12, 16);
          if (kind === "VP8X") size = { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
          else if (kind === "VP8L") { const bits = b.readUInt32LE(21); size = { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) }; }
          else if (kind === "VP8 ") size = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
        } else if (b[0] === 0xff && b[1] === 0xd8) {
          for (let i = 2; i + 9 < b.length && !size;) {
            if (b[i] !== 0xff) { i += 1; continue; }
            const marker = b[i + 1];
            if ([0xc0, 0xc1, 0xc2].includes(marker)) size = { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
            else i += 2 + b.readUInt16BE(i + 2);
          }
        }
      } catch { size = null; }
      imageSizes.set(file, size);
    }
    return imageSizes.get(file);
  });
  // The hash of an inline script, for the Content Security Policy in layouts/base.njk.
  // A short stamp of what a part of the site holds (Writing, Publications): it changes when an item is added, so the
  // menu can show the reader that something came out since their last visit (script.js). Items "soon" do not count.
  eleventyConfig.addFilter("navStamp", (...lists) => createHash("sha256")
    .update(lists.flat().filter((item) => item && item.data?.status !== "soon").map((item) => item.url || item.slug || item.fileSlug).sort().join("\n"))
    .digest("hex").slice(0, 10));
  eleventyConfig.addFilter("cspHash", (code) => `'sha256-${createHash("sha256").update(String(code)).digest("base64")}'`);
  const assetUrl = (path) => {
    const file = `src${path}`;
    if (!assetVersions.has(file)) {
      assetVersions.set(file, createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 10));
    }
    return `${path}?v=${assetVersions.get(file)}`;
  };
  eleventyConfig.addFilter("assetUrl", assetUrl);
  // A field note as an image to post (made by scripts/note-cards.mjs), or "" while it has none.
  const noteImage = (slug, lang) => {
    const path = `/media/notes/${lang || "en"}/${slug}.jpg`;
    return fs.existsSync(`src${path}`) ? assetUrl(path) : "";
  };
  eleventyConfig.addFilter("noteImage", noteImage);
  // Links stay in the page's language: /tools/x/ becomes /de/tools/x/ or /sq/tools/x/.
  eleventyConfig.addFilter("local", localUrl);
  // The tools of one family (families.json), in the page's language and in the family's order:
  // its own tools, or with key "learn" its training modules, or with "also" the tools it borrows from other families.
  eleventyConfig.addFilter("familyTools", (family, tools, lang, key = "tools") =>
    (family?.[key] || []).map((url) => tools.find((tool) => tool.url === localUrl(url, lang))).filter(Boolean)
  );
  // All the tools in one line, role by role as on the Tools page (families.json: its tools, then its training
  // modules), so a tool page leads on to the next one; after the last tool of a role, the first of the next role, and
  // after the very last, the first again. Gives { prev, next, number, total, nextFamily, prevFamily } for a tool page.
  eleventyConfig.addFilter("toolNeighbours", (families, tools, lang, url) => {
    const line = (families || []).flatMap((family) => [...family.tools, ...family.learn]
      .map((path) => (tools || []).find((tool) => tool.url === localUrl(path, lang)))
      .filter(Boolean)
      .map((tool) => ({ tool, family })));
    const index = line.findIndex((entry) => entry.tool.url === url);
    if (index < 0 || line.length < 2) return null;
    const here = line[index];
    const next = line[(index + 1) % line.length];
    const prev = line[(index - 1 + line.length) % line.length];
    return {
      next: next.tool,
      prev: prev.tool,
      nextFamily: next.family !== here.family ? next.family : null,
      prevFamily: prev.family !== here.family ? prev.family : null,
      number: index + 1,
      total: line.length,
    };
  });
  // The family of a tool page, a training module or a role page (/tools/x/, /roles/x/, in any language), else null.
  eleventyConfig.addFilter("familyOf", (url, families) => {
    const path = String(url || "").replace(/^\/(de|sq)(?=\/)/, "");
    return families.find((family) => family.tools.includes(path) || family.learn.includes(path) || path === `/roles/${family.slug}/`) || null;
  });
  // The text of a guide (toolsGuide.js): [[Label]] is a button or field of a tool, written in quotes in the guide's language.
  eleventyConfig.addFilter("guideText", (text, lang) => {
    const [open, close] = QUOTES[lang] || QUOTES.en;
    return String(text || "").replace(/\[\[(.+?)\]\]/g, (_, label) => `${open}${TRANSLATED.has(lang) ? readUi(lang)[label] ?? label : label}${close}`);
  });
  // The page of a family's role: /roles/shift-lead/, /de/roles/shift-lead/ ...
  eleventyConfig.addFilter("roleUrl", (family, lang) => localUrl(`/roles/${family.slug}/`, lang));
  // One tool by its English address, in the page's language.
  // The essays before and after this one in its language's list (published only), for the series navigation at the end of an essay.
  // The body of an essay with ids on its section titles, and the list of those sections (lib/essay-body.js).
  eleventyConfig.addFilter("essayBody", essayBody);
  eleventyConfig.addFilter("essayContents", essayContents);
  // The diagram of an essay ("diagram" in its front matter, lib/diagrams.js) in place of its "{diagram}" paragraph.
  eleventyConfig.addFilter("withDiagram", withDiagram);
  // Today's place in a cycle of {count} items, counted in whole days since 1970 (UTC at build time; the
  // browser counts by the reader's own date, js/note-of-the-day.js).
  eleventyConfig.addFilter("dayOfCycle", (count) => (count ? Math.floor(Date.now() / 864e5) % count : 0));
  // The essays that have a page, without those marked "soon".
  eleventyConfig.addFilter("published", (items) => (items || []).filter((item) => item.data.status !== "soon"));
  // An essay's place in its series: the essays before and after it, its number, and how many the series has
  // (the planned number while it is still being written).
  eleventyConfig.addFilter("seriesNeighbours", (items, url, planned = 0) => {
    const published = (items || []).filter((item) => item.data.status !== "soon");
    const index = published.findIndex((item) => item.url === url);
    if (index < 0) return null;
    return { prev: published[index - 1] || null, next: published[index + 1] || null, first: published[0], number: index + 1, total: Math.max(published.length, planned) };
  });
  // All the reading in one line, so a reader can go from each text to the next without going back to a list: the
  // essays series by series (src/_data/essaySeries.json), then the reflections, newest first.
  eleventyConfig.addFilter("readingOrder", (essays, seriesList, reflections) => {
    const published = (items) => (items || []).filter((item) => item.data.status !== "soon");
    const inOrder = (seriesList || []).flatMap((entry) => published(essays).filter((item) => (item.data.series || "ten-years") === entry.id));
    return [...inOrder, ...published(reflections)];
  });
  // The publications in one line, so the newest issue of one series leads into the next instead of back to a list:
  // the Management Review of September 2026, its issues, the magazine, the treatise, the book, and the review again.
  // Takes { weekly, magazine, treatise, books, review, magazinePages } and the publication just read; gives the
  // first of the next one as { url, cover, label, title, meta } (partials/book-onward.njk, next-publication-card.njk).
  eleventyConfig.addFilter("nextPublication", (data, after, lang) => {
    const l = lang || "en";
    const t = (text) => (TRANSLATED.has(l) ? readUi(l)[text] ?? text : text);
    const { weekly, magazine, treatise, books, review, magazinePages } = data || {};
    const label = (name) => `${t("Next publication")} · ${name}`;
    const issue = (first, name) => first && {
      url: localUrl(`/magazine/${first.slug}.html`, l),
      cover: magazinePages?.[first.slug]?.[l]?.pages?.[0] || null,
      label: label(name),
      title: first[l]?.heading,
      meta: first[l]?.date,
    };
    if (after === "review") return issue(weekly?.issues?.[0], weekly?.[l]?.name);
    if (after === "weekly") return issue(magazine?.issues?.[0], magazine?.names?.[l]?.name);
    if (after === "magazine") return issue(treatise?.volumes?.[0], treatise?.[l]?.short);
    if (after === "treatise") {
      const book = books?.[l] || books?.sq;
      return book && { url: localUrl("/books/mall-per-durresin.html", l), cover: book.pages?.[0] || null, label: label(t("Book")), title: book.title, meta: book.author };
    }
    return review && { url: localUrl(`/magazine/${review.slug}.html`, l), cover: magazinePages?.[review.slug]?.[l]?.pages?.[0] || null, label: label(review[l]?.name), title: review[l]?.theme, meta: review[l]?.date };
  });
  // The reading order as the homepage's "Continue where you left off" needs it (partials/home-continue.njk): for each
  // essay and reflection its key in "sc-reading" (the file slug, as js/article.js keeps it), title, address, kind
  // and summary, in the page's language.
  eleventyConfig.addFilter("readingList", (items, lang) => {
    const l = lang || "en";
    const t = (text) => (TRANSLATED.has(l) ? readUi(l)[text] ?? text : text);
    return (items || []).map((item) => ({
      s: item.fileSlug,
      t: item.data.title,
      u: item.url,
      k: t(String(item.inputPath || "").includes("/reflections/") ? "Reflection" : "Essay"),
      d: item.data.teaser || item.data.summary || "",
    }));
  });
  // The essays of one series (src/_data/essaySeries.json), and a series by its id or the one after it.
  eleventyConfig.addFilter("inSeries", (items, id) => (items || []).filter((item) => (item.data.series || "ten-years") === id));
  eleventyConfig.addFilter("seriesById", (all, id) => (all || []).find((entry) => entry.id === (id || "ten-years")) || null);
  eleventyConfig.addFilter("seriesAfter", (all, id) => {
    const index = (all || []).findIndex((entry) => entry.id === (id || "ten-years"));
    return index >= 0 ? all[index + 1] || null : null;
  });
  // The origin of an address (https://host), for naming a form provider in the Content Security Policy.
  eleventyConfig.addFilter("originOf", (url) => { try { return new URL(url).origin; } catch { return ""; } });
  eleventyConfig.addFilter("toolAt", (tools, url, lang) => tools.find((tool) => tool.url === localUrl(url, lang)) || null);
  // A family by its id (the "next" orbit of a role).
  eleventyConfig.addFilter("familyById", (families, id) => families.find((family) => family.id === id) || null);
  // Essays by file slug, in the order given.
  eleventyConfig.addFilter("bySlugs", (items, slugs) =>
    (slugs || []).map((slug) => (items || []).find((item) => item.fileSlug === slug)).filter(Boolean)
  );
  // The social preview of the homepage, the Tools page, a tool page or a role page (made by scripts/social-cards.mjs), if there is one.
  eleventyConfig.addFilter("socialCard", (url, lang) => {
    const path = String(url || "").replace(/^\/(de|sq)(?=\/)/, "");
    const role = path.match(/^\/roles\/([^/]+)\/$/)?.[1];
    // The writing pages and Start here have cards of their own (made by scripts/page-cards.mjs).
    const page = path.match(/^\/(start|insights|reflections|field-notes|about)\.html$/)?.[1];
    const slug = path === "/" ? "home" : path === "/tools.html" ? "tools" : page ? `page-${page}` : role ? `role-${role}` : path.match(/^\/tools\/([^/]+)\/$/)?.[1];
    const file = slug && `/media/social/${TRANSLATED.has(lang) ? lang : "en"}/${slug}.jpg`;
    return file && fs.existsSync(`src${file}`) ? file : null;
  });
  // The catalogue of a language (lib/catalogue.js): everything published to read, once, from the collections of the
  // language and the data of the publications.
  const catalogues = new Map();
  const catalogueOf = (lang, collections, publications) => {
    const suffix = TRANSLATED.has(lang) ? lang[0].toUpperCase() + lang.slice(1) : "";
    const code = TRANSLATED.has(lang) ? lang : "en";
    const list = catalogue({
      essays: collections[`insights${suffix}`],
      reflections: collections[`reflections${suffix}`],
      notes: collections[`notes${suffix}`],
      situations: collections.challengeMap,
      publications,
      local: (url) => localUrl(url, lang),
    }, code);
    catalogues.set(code, list);
    return list;
  };
  // The catalogues as this build made them, written beside the site and not into it (.cache/ is not deployed and not
  // tracked), without the long text: what tests/catalogue.test.cjs reads to check the build itself, not a copy of it.
  eleventyConfig.on("eleventy.before", () => catalogues.clear());
  eleventyConfig.on("eleventy.after", () => {
    fs.mkdirSync(".cache/catalogue", { recursive: true });
    for (const [code, list] of catalogues) fs.writeFileSync(`.cache/catalogue/${code}.json`, JSON.stringify(list.map(({ body, ...rest }) => rest)));
  });
  eleventyConfig.addFilter("catalogue", catalogueOf);
  // The Library page's view of the catalogue (lib/library.js), and a month ("2026-10") in the words of a language.
  eleventyConfig.addFilter("libraryView", (entries, options) => libraryView(entries, options));
  eleventyConfig.addFilter("monthLabel", (id, lang) => {
    if (!/^\d{4}-\d{2}/.test(id || "")) return "";
    const name = new Date(`${id.slice(0, 7)}-01T00:00:00Z`).toLocaleDateString(LOCALES[lang] || LOCALES.en, { month: "long", year: "numeric", timeZone: "UTC" });
    return name.charAt(0).toUpperCase() + name.slice(1);
  });
  // The search index of a language, as JSON (lib/search-index.js, read by js/search.js): the catalogue, the tools and
  // the main pages.
  eleventyConfig.addFilter("searchIndex", (lang, collections, tools, pages, publications) =>
    JSON.stringify(searchIndex({ entries: catalogueOf(lang, collections, publications), tools, pages, local: (url) => localUrl(url, lang) })));
  // The pieces of a collection that carry a correction made after publication (corrections in their front matter).
  eleventyConfig.addFilter("corrected", (items = []) => items.filter((item) => item.data.corrections?.length));
  // The entries of a language's feed, essays and publications together, newest first (lib/feed-entries.js).
  eleventyConfig.addFilter("feedEntries", (posts, lang, data) => feedEntries(posts, lang, { ...data, local: (url) => localUrl(url, lang) }));
  // The link preview of an essay or a reflection (made by scripts/page-cards.mjs), if there is one; it follows
  // the file, so an essay that keeps an older address still finds it.
  eleventyConfig.addFilter("pieceCard", (page, lang) => {
    const section = String(page?.inputPath || "").match(/\/(insights|reflections)\/[^/]+\.md$/)?.[1];
    if (!section) return null;
    const file = `/media/social/${TRANSLATED.has(lang) ? lang : "en"}/${section === "insights" ? "insight" : "reflection"}-${page.fileSlug}.jpg`;
    return fs.existsSync(`src${file}`) ? file : null;
  });
  // The picture of a tool's result on its card (made by scripts/tool-previews.mjs), if there is one.
  // The smaller WebP copies of an image (scripts/thumbnails.mjs: name-240.webp, name-480.webp, name-720.webp)
  // and the image itself, as a srcset; only copies that exist are offered, so a missing one costs nothing.
  eleventyConfig.addFilter("srcsetFor", (src) => {
    const clean = String(src || "").split("?")[0];
    const base = clean.replace(/\.(webp|jpg|png)$/, "");
    if (!clean || base === clean) return "";
    const copies = [240, 480, 720].filter((width) => fs.existsSync(`src${base}-${width}.webp`)).map((width) => `${base}-${width}.webp ${width}w`);
    if (!copies.length) return "";
    const size = eleventyConfig.getFilter("imageSize")(clean);
    return size ? [...copies, `${src} ${size.width}w`].join(", ") : copies.join(", ");
  });
  // The two sizes of a reader page (scripts/page_images.py): on a high-density or a large screen the browser takes
  // the 2000 px picture, so the text is never enlarged from a smaller one. The sizes follow the reader (js/book.js,
  // styles.css): from 900 px one large page up to 1000 px wide, below that one page as wide as the window allows.
  const READER_SIZES = "(min-width: 900px) min(calc(100vw - 32px), 1000px), min(calc(100vw - 32px), max(280px, calc((100vh - 230px) * .705)))";
  eleventyConfig.addFilter("pageSrcset", (page) =>
    page && page.large ? ` srcset="${page.image} ${page.width}w, ${page.large} ${page.largeWidth}w" sizes="${READER_SIZES}"` : "");
  // The stylesheets of the live pages (lib/live-pages.js): the text of each, for src/live-pages.njk, and the
  // address with a version, for the reader pages that load it (livePages in their front matter).
  eleventyConfig.addGlobalData("livePageSheets", Object.entries(LIVE_PAGES).map(([name, sheet]) => ({ name, path: sheet.path })));
  eleventyConfig.addFilter("livePagesCss", (name) => livePagesCss(name).css);
  eleventyConfig.addFilter("livePagesUrl", (name) => livePagesCss(name).url);
  eleventyConfig.addFilter("toolPreview", (url, lang) => {
    const slug = String(url || "").replace(/^\/(de|sq)(?=\/)/, "").match(/^\/tools\/([^/]+)\/$/)?.[1];
    const file = slug && `/media/tools/${TRANSLATED.has(lang) ? lang : "en"}/${slug}.jpg`;
    return file && fs.existsSync(`src${file}`) ? file : null;
  });
  // The English address of a page in any language: /de/tools/x/ becomes /tools/x/.
  // The page title fitted for search results (lib/fit-title.js; audit SEO-08).
  eleventyConfig.addFilter("fitTitle", (title) => fitTitle(title));
  eleventyConfig.addFilter("enPath", (url) => String(url || "").replace(/^\/(de|sq)(?=\/)/, ""));
  // The essay of a language that translates the English essay with this file slug (its "original"), or the English one itself.
  eleventyConfig.addFilter("byOriginal", (items, slug) => (items || []).find((item) => item.data.original === slug || item.fileSlug === slug) || null);
  // Tools that no family lists yet, so a new tool is never left off the page.
  eleventyConfig.addFilter("unassigned", (tools, families, lang) =>
    tools.filter((tool) => !families.some((family) => [...family.tools, ...family.learn].some((url) => localUrl(url, lang) === tool.url)))
  );
  // A large title with a word too long for a phone at full size ("Selbstwahrnehmung") gets the class hero-long:
  // <h1{{ title | longTitle | safe }}>.
  eleventyConfig.addFilter("longTitle", (text, limit = 14) =>
    Math.max(0, ...String(text || "").replace(/<[^>]+>/g, "").split(/[\s\u2013\u2014/-]+/).map((word) => word.length)) > limit ? ' class="hero-long"' : "");
  // Lower case mid-sentence, except in German, where nouns keep their capital.
  eleventyConfig.addFilter("lc", (text, lang) => (lang === "de" ? String(text) : String(text).toLowerCase()));
  eleventyConfig.addWatchTarget("src/_data/de/");
  eleventyConfig.addWatchTarget("src/_data/sq/");
  // The stylesheet from its parts in src/css/ (lib/css-parts.js), before anything reads or copies it.
  eleventyConfig.on("eleventy.before", () => writeStylesheet());
  eleventyConfig.addWatchTarget("src/css/");
  eleventyConfig.on("eleventy.before", () => { ui.clear(); clearCache(); assetVersions.clear(); imageSizes.clear(); clearLivePages(); });
  // A minified stylesheet, and a lighter one for the pages that are not tools (lib/css-split.js).
  eleventyConfig.on("eleventy.after", ({ dir }) => splitStylesheet(dir?.output || "_site"));
  // Letter pairs that would touch in the tight display titles get their space (lib/display-pairs.js).
  eleventyConfig.addTransform("display-pairs", function (content) {
    return (this.page.outputPath || "").endsWith(".html") ? markPairs(content) : content;
  });
  // Each heading carries the width of its longest word, so a large title is never larger than that word allows
  // and no word is split across two lines (lib/title-fit.js).
  eleventyConfig.addTransform("title-fit", function (content) {
    return (this.page.outputPath || "").endsWith(".html") ? fitTitles(content) : content;
  });
  // "5 %" stays on one line on the German pages (keepUnits in lib/translations.js).
  eleventyConfig.addTransform("keep-units", function (content) {
    return (this.page.outputPath || "").endsWith(".html") ? keepUnits(content) : content;
  });
  // Minified scripts in the output; the sources stay readable (lib/js-minify.js).
  eleventyConfig.on("eleventy.after", async ({ dir }) => { await minifyScripts(dir?.output || "_site"); });

  eleventyConfig.addFilter("readableDate", (date, lang) =>
    new Date(date).toLocaleDateString(LOCALES[lang] || LOCALES.en, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );
  // Oldest first, and in file order within a day (the order the note of the day cycles through).
  eleventyConfig.addFilter("chronological", (items) => [...(items || [])].sort((a, b) => a.date - b.date || a.fileSlug.localeCompare(b.fileSlug, "en", { numeric: true })));
  // The field notes as the home page's note of the day reads them (js/note-of-the-day.js).
  eleventyConfig.addFilter("noteDayData", (notes, lang) =>
    (notes || []).map((note) => ({
      q: quoted(note.data.quote, lang),
      id: `note-${note.fileSlug}`,
      d: new Date(note.date).toLocaleDateString(LOCALES[lang] || LOCALES.en, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
      iso: new Date(note.date).toISOString().slice(0, 10),
      // The note as an image to post (scripts/note-cards.mjs), when there is one.
      img: noteImage(note.fileSlug, lang),
    }))
  );
  eleventyConfig.addFilter("pad", (value) => String(value).padStart(2, "0"));
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));
  // The month of a date as "2026-10", and the months of a list of essays, the newest first, each with its name in the
  // page's language ("Tetor 2026") and how many essays it has: the months above the list of Insights (filter.js).
  const monthId = (date) => new Date(date).toISOString().slice(0, 7);
  eleventyConfig.addFilter("monthId", monthId);
  eleventyConfig.addFilter("monthsOf", (items, lang) => {
    const ids = [...new Set((items || []).map((item) => monthId(item.date)))].sort().reverse();
    return ids.map((id) => {
      const name = new Date(`${id}-01T00:00:00Z`).toLocaleDateString(LOCALES[lang] || LOCALES.en, { month: "long", year: "numeric", timeZone: "UTC" });
      return { id, label: name.charAt(0).toUpperCase() + name.slice(1), count: items.filter((item) => monthId(item.date) === id).length };
    });
  });
  // One object over another, for the structured data (partials/structured-data.njk).
  eleventyConfig.addFilter("merge", (base, extra) => ({ ...base, ...extra }));
  // The first item of a list whose key has this value (a tool by its url).
  eleventyConfig.addFilter("where", (list, key, value) => (list || []).find((item) => item[key] === value));
  eleventyConfig.addFilter("absoluteUrl", (path) => new URL(String(path).replace(/^\//, ""), site.url).href);
  // The newest published essay marked "featured", for the homepage.
  eleventyConfig.addFilter("featured", (items) =>
    items.filter((item) => item.data.featured && item.data.status !== "soon").at(-1)
  );
  eleventyConfig.addFilter("topics", (items, key) =>
    [...new Set(items.map((item) => item.data[key]).filter(Boolean))].sort()
  );
  eleventyConfig.addFilter("except", (items, excluded) => items.filter((item) => item !== excluded));
  eleventyConfig.addFilter("last", (items, count) => items.slice(-count));
  eleventyConfig.addFilter("first", (items, count) => items.slice(0, count));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: new URL(site.url).pathname,
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
