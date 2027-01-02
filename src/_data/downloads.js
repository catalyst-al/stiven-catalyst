// The Downloads page (src/_includes/pages/downloads.njk): every file the site offers to keep, in one place and in
// the reader's language. The book, the Tools Guide with its earlier editions, the special edition and every issue of
// the Management Review (with its recording, where there is one), every volume of the treatise and every issue of
// From the Floor. Each file is listed only when it is on the site (src/media), with its size, so a link never leads
// nowhere; the list grows by itself as the publications do.
import fs from "node:fs";
import crypto from "node:crypto";
import weekly from "./weekly.js";
import treatise from "./treatise.js";
import magazine from "./magazine.js";
import review from "./review.js";
import toolsGuide from "./toolsGuide.js";

const langs = ["en", "sq", "de"];
const read = (name) => JSON.parse(fs.readFileSync(new URL(name, import.meta.url), "utf8"));
// The book in each language: the Albanian original and its translations (src/_data/books/<lang>.json).
const editions = Object.fromEntries(langs.map((lang) => [lang, read(`./books/${lang}.json`)]));
// The further books (src/_data/library/<slug>.json, scripts/library-pages.py): the Albanian original and, where
// there is one, its translation into the reader's language (<slug>-<lang>.json).
const readIf = (name) => { try { return read(name); } catch { return null; } };
const libraryOf = (slugs) => slugs.map((slug) => ({ sq: read(`./library/${slug}.json`), en: readIf(`./library/${slug}-en.json`), de: readIf(`./library/${slug}-de.json`) }));
const library = libraryOf(["njeriu-i-urte"]);
// The coaching workbooks: made the same way, listed apart from the author's books, on pages under /coaching/.
const coaching = libraryOf(["jeta-ne-nderkohe"]);
const audio = read("./audio.json");

// The size of a file under src/media, or null when it is not there.
const bytesOf = (href) => {
  try { return fs.statSync(new URL(`..${href}`, import.meta.url)).size; } catch { return null; }
};
const sizeIn = (bytes, lang) => {
  const mb = bytes / 1048576;
  const n = mb < 10 ? mb.toFixed(1) : String(Math.round(mb));
  return `${lang === "en" ? n : n.replace(".", ",")} MB`;
};
// The fingerprint (SHA-256) of a PDF of the publications (src/media/magazine), worked out once per file in a build.
// The list of "Download all" names it (src/downloads-manifest.njk, format 2) and the browser checks the bytes it
// fetched against it (js/download-all.js), so an older copy of a file that kept its length does not pass for the file.
const PRINTED = /^\/media\/magazine\/.+\.pdf$/i;
const prints = new Map();
const printOf = (href) => {
  if (!PRINTED.test(href)) return null;
  if (!prints.has(href)) prints.set(href, crypto.createHash("sha256").update(fs.readFileSync(new URL(`..${href}`, import.meta.url))).digest("hex"));
  return prints.get(href);
};
const file = (kind, href, lang, label) => {
  const bytes = bytesOf(href);
  if (bytes === null) return null;
  const sha256 = printOf(href);
  return { kind, href, name: href.split("/").pop(), bytes, ...(sha256 ? { sha256 } : {}), size: sizeIn(bytes, lang), ...(label ? { label } : {}) };
};
const pdfOf = (slug, lang) => `/media/magazine/${slug}/${slug}-${lang}.pdf`;
const issueFiles = (slug, lang) => [file("PDF", pdfOf(slug, lang), lang), audio[slug]?.[lang] ? file("MP3", audio[slug][lang].src, lang) : null].filter(Boolean);

const labels = {
  en: {
    eyebrow: "Everything to keep", heading: "Downloads",
    lede: "Every publication of the site as a file to keep, read offline or print: the book, the guide, every issue and volume as a PDF, and the conversations about the issues as MP3. In your language, where it exists.",
    books: "Books and guide", review: "Management Review", treatise: treatise.en.short, floor: magazine.names.en.name,
    bookMeta: "A book · translated from the Albanian", albanianMeta: "A book · in Albanian", coachingMeta: "Coaching · in Albanian", coachingTranslated: "Coaching · translated from the Albanian", original: "the Albanian original", guideMeta: `Edition ${toolsGuide.edition} · ${toolsGuide.editions[0].date.en}`, earlier: "Edition {n}",
    special: "Special edition", no: "No.", volume: "Volume", issue: "Issue", open: "Open", more: "All {n} issues",
    files: "{n} files", oneFile: "1 file", note: "The PDFs are the printed pages; the MP3s are AI conversations about an issue, the issue is the reference.",
    all: "Download all", allTitle: "Everything at once", allLede: "Every file of this page and all the writing (essays, reflections, field notes) in one ZIP, put together in your browser from the files of the site. Nothing is sent.", allSection: "Download all {n}", allWriting: "All the writing", allBusy: "Downloading {a} of {b}…", allDone: "Ready: {name}", allPartial: "Incomplete archive: {name}. {n} files are missing:", allPartialOne: "Incomplete archive: {name}. 1 file is missing:", allMore: "and {n} more", allMoreOne: "and 1 more", allRetry: "Try again", allSuffix: "incomplete", allError: "The archive could not be made here. Download the files one by one below.",
  },
  sq: {
    eyebrow: "Gjithçka për ta mbajtur", heading: "Shkarkime",
    lede: "Çdo botim i faqes si skedar për ta mbajtur, për ta lexuar pa internet ose për ta printuar: libri, udhëzuesi, çdo numër dhe vëllim si PDF, dhe bisedat për numrat si MP3. Në gjuhën tënde, aty ku ekziston.",
    books: "Librat dhe udhëzuesi", review: "Management Review", treatise: treatise.sq.short, floor: magazine.names.sq.name,
    bookMeta: "Libër · në shqip", albanianMeta: "Libër · në shqip", coachingMeta: "Coaching · në shqip", coachingTranslated: "Coaching · në shqip", original: "origjinali shqip", guideMeta: `Botimi ${toolsGuide.edition} · ${toolsGuide.editions[0].date.sq}`, earlier: "Botimi {n}",
    special: "Botim i veçantë", no: "Nr.", volume: "Vëllimi", issue: "Numri", open: "Hape", more: "Të gjithë {n} numrat",
    files: "{n} skedarë", oneFile: "1 skedar", note: "PDF-të janë faqet e printuara; MP3-të janë biseda me AI për një numër, referenca mbetet numri.",
    all: "Shkarko të gjitha", allTitle: "Gjithçka njëherësh", allLede: "Çdo skedar i kësaj faqeje dhe gjithë shkrimet (esetë, reflektimet, shënimet nga terreni) në një ZIP, i mbledhur në shfletuesin tënd nga skedarët e faqes. Nuk dërgohet asgjë.", allSection: "Shkarko të gjithë {n}", allWriting: "Gjithë shkrimet", allBusy: "Po shkarkohet {a} nga {b}…", allDone: "Gati: {name}", allPartial: "Arkiv i paplotë: {name}. Mungojnë {n} skedarë:", allPartialOne: "Arkiv i paplotë: {name}. Mungon 1 skedar:", allMore: "dhe {n} të tjerë", allMoreOne: "dhe 1 tjetër", allRetry: "Provo sërish", allSuffix: "i-paplote", allError: "Arkivi nuk u krijua dot këtu. Shkarko skedarët një nga një më poshtë.",
  },
  de: {
    eyebrow: "Alles zum Behalten", heading: "Downloads",
    lede: "Jede Publikation der Seite als Datei zum Behalten, offline Lesen oder Drucken: das Buch, der Leitfaden, jede Ausgabe und jeder Band als PDF und die Gespräche über die Ausgaben als MP3. In deiner Sprache, wo es sie gibt.",
    books: "Bücher und Leitfaden", review: "Management Review", treatise: treatise.de.short, floor: magazine.names.de.name,
    bookMeta: "Ein Buch · aus dem Albanischen", albanianMeta: "Ein Buch · auf Albanisch", coachingMeta: "Coaching · auf Albanisch", coachingTranslated: "Coaching · aus dem Albanischen", original: "das albanische Original", guideMeta: `Ausgabe ${toolsGuide.edition} · ${toolsGuide.editions[0].date.de}`, earlier: "Ausgabe {n}",
    special: "Sonderausgabe", no: "Nr.", volume: "Band", issue: "Ausgabe", open: "Öffnen", more: "Alle {n} Ausgaben",
    files: "{n} Dateien", oneFile: "1 Datei", note: "Die PDFs sind die gedruckten Seiten; die MP3s sind KI-Gespräche über eine Ausgabe, maßgeblich ist die Ausgabe.",
    all: "Alles herunterladen", allTitle: "Alles auf einmal", allLede: "Jede Datei dieser Seite und alle Texte (Essays, Reflexionen, Field Notes) in einem ZIP, in deinem Browser aus den Dateien der Seite zusammengestellt. Es wird nichts gesendet.", allSection: "Alle {n} herunterladen", allWriting: "Alle Texte", allBusy: "Wird heruntergeladen: {a} von {b} …", allDone: "Fertig: {name}", allPartial: "Unvollständiges Archiv: {name}. {n} Dateien fehlen:", allPartialOne: "Unvollständiges Archiv: {name}. 1 Datei fehlt:", allMore: "und {n} weitere", allMoreOne: "und 1 weitere", allRetry: "Erneut versuchen", allSuffix: "unvollstaendig", allError: "Das Archiv konnte hier nicht erstellt werden. Lade die Dateien unten einzeln herunter.",
  },
};

// A further book or a workbook: the edition in the reader's language, else the Albanian original, and with a
// translation the original beside it.
const furtherBook = (book, lang, folder) => {
  const L = labels[lang];
  const own = book[lang] || book.sq;
  const [original, translated] = folder === "coaching" ? [L.coachingMeta, L.coachingTranslated] : [L.albanianMeta, L.bookMeta];
  return {
    title: own.title,
    meta: own.language === "sq" ? original : translated,
    page: `/${folder}/${book.sq.slug}.html`,
    files: [file("PDF", own.pdf, lang), own.language === "sq" ? null : file("PDF", book.sq.pdf, lang, L.original)].filter(Boolean),
  };
};

const sectionsFor = (lang) => {
  const L = labels[lang];
  const books = [
    {
      title: editions[lang].title,
      meta: L.bookMeta,
      page: `/books/${editions[lang].slug}.html`,
      // The edition in the reader's language, and with a translation the Albanian original beside it.
      files: [file("PDF", editions[lang].pdf, lang), lang === "sq" ? null : file("PDF", editions.sq.pdf, lang, L.original)].filter(Boolean),
    },
    ...library.map((book) => furtherBook(book, lang, "books")),
    {
      title: toolsGuide[lang].title,
      meta: L.guideMeta,
      page: "/guides/tools-guide.html",
      files: [
        file("PDF", `/media/guides/${toolsGuide.slug}/${toolsGuide.slug}-${lang}.pdf`, lang),
        ...toolsGuide.editions.filter((edition) => edition.pdf).map((edition) => file("PDF", edition.pdf[lang], lang, L.earlier.replace("{n}", edition.number))),
      ].filter(Boolean),
    },
  ];
  const reviewItems = [
    ...[...weekly.issues].reverse().map((issue) => ({ title: issue[lang].heading, meta: `${L.no} ${issue.no} · ${issue[lang].date}`, page: `/magazine/${issue.slug}.html`, files: issueFiles(issue.slug, lang) })),
    { title: review[lang].theme, meta: `${L.special} · ${review[lang].date}`, page: `/magazine/${review.slug}.html`, files: issueFiles(review.slug, lang) },
  ];
  const treatiseItems = [...treatise.volumes].reverse().map((volume) => ({ title: volume[lang].heading, meta: `${L.volume} ${volume.number} · ${volume[lang].date}`, page: `/magazine/${volume.slug}.html`, files: issueFiles(volume.slug, lang) }));
  const floorItems = [...magazine.issues].reverse().map((issue) => ({ title: issue[lang].theme, meta: `${L.issue} ${issue.number} · ${issue[lang].date}`, page: `/magazine/${issue.slug}.html`, files: issueFiles(issue.slug, lang) }));
  return [
    { id: "books", name: L.books, items: books },
    { id: "coaching", name: "Coaching", items: coaching.map((book) => furtherBook(book, lang, "coaching")) },
    { id: "review", name: L.review, items: reviewItems },
    { id: "treatise", name: L.treatise, items: treatiseItems },
    { id: "floor", name: L.floor, items: floorItems },
  ]
    .map((section) => ({ ...section, items: section.items.filter((item) => item.files.length) }))
    .filter((section) => section.items.length)
    .map((section) => ({
      ...section,
      count: section.items.reduce((n, item) => n + item.files.length, 0),
      // For "Download all" (js/download-all.js): the bytes of the section and its size as the page writes sizes.
      bytes: section.items.reduce((n, item) => n + item.files.reduce((m, f) => m + f.bytes, 0), 0),
    }))
    .map((section) => ({ ...section, size: sizeIn(section.bytes, lang) }));
};

export default Object.fromEntries(langs.map((lang) => {
  const sections = sectionsFor(lang);
  // Everything at once ("Download all"): every file of the page, and its size as the page writes sizes.
  const bytes = sections.reduce((n, section) => n + section.bytes, 0);
  return [lang, { ...labels[lang], sections, allCount: sections.reduce((n, section) => n + section.count, 0) + 1, allSize: sizeIn(bytes, lang) }];
}));
