// The catalogue: everything published to read, once per language, in one shape. It is the single list the search
// index is made from (lib/search-index.js) and the one a page that lists the publications reads; nothing is typed
// in a second place. An essay, a reflection or a note enters it by being a file in src/content, an issue or a volume
// by being in the data of its publication (src/_data/weekly.js, treatise.js, magazine.js, review.js), a book by its
// data file (src/_data/books, src/_data/library).
//
// An entry:
//   id        the same in every language: "<kind>:<reference>". The reference is the file name without its date for
//             an essay or a reflection (or the English one a translation names in "original", as lib/translations.js
//             pairs them), the file name for a note, the slug of the issue, the volume or the book.
//   kind      essay, reflection, note, issue, treatise, floor, guide, podcast, book, coaching (the kinds of the search
//             index). "coaching" is a workbook for the reader, kept apart from the author's books: its data file says
//             "collection": "coaching", and its page is under /coaching/ instead of /books/.
//   title, summary, body
//             as the search reads them, in this language: body is the searchable text, not shown as it stands.
//   url       the address of the piece in this language.
//   date      "YYYY-MM-DD" for an essay, a reflection or a note; "YYYY-MM" for an issue or a volume (the month it
//             belongs to); empty where the source has none.
//   series    the series of an essay (src/_data/essaySeries.json), or the publication a numbered piece belongs to
//             ("management-review", "operational-treatise", "from-the-floor"); empty otherwise.
//   number    the place in that series, as the source numbers it; null otherwise.
//   category  the category of an essay, in the words of this language; empty otherwise.
//   problems  the situations an essay names (src/_data/challenges.json), as ids; [] otherwise. They are written on
//             the English essay only; every language reads them from there (collections.challengeMap), as the pages do.
// Nothing is guessed: a field the source does not have stays empty.

// Markdown or HTML to plain text: links keep their words, marks and tags go.
export const plainText = (markdown) =>
  String(markdown || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\{diagram\}/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]+/g, "")
    .replace(/&[#\w]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// How much of an essay or a reflection the search reads.
export const MAX_BODY = 12000;

// The kinds that are publications: in the search index they come after the tools and the pages.
export const PUBLICATION_KINDS = new Set(["issue", "treatise", "floor", "guide", "podcast", "book", "coaching"]);
export const SERIES = { issue: "management-review", treatise: "operational-treatise", floor: "from-the-floor" };

const entry = (fields) => ({ id: "", kind: "", title: "", summary: "", body: "", url: "", date: "", series: "", number: null, category: "", problems: [], ...fields });
const day = (date) => {
  const value = date instanceof Date ? date : date ? new Date(date) : null;
  return value && !Number.isNaN(value.getTime()) ? value.toISOString().slice(0, 10) : "";
};
// The reference of an essay or a reflection: the English piece a translation belongs to, else its own file name.
const reference = (item, lang) => (lang !== "en" && item.data.original) || item.fileSlug;

// The essays, the reflections and the field notes of a language (Eleventy collection items), in the order given.
// local(url): the address of a page in this language.
export const writingEntries = ({ essays = [], reflections = [], notes = [], situations = null, local = (url) => url } = {}, lang = "en") => [
  ...essays
    .filter((item) => item.data.status !== "soon")
    .map((item) => entry({
      id: `essay:${reference(item, lang)}`, kind: "essay", title: item.data.title, summary: item.data.teaser || item.data.summary || "",
      body: plainText(item.rawInput).slice(0, MAX_BODY), url: item.url, date: day(item.date),
      series: item.data.series || "ten-years", number: Number(item.data.number) || null,
      category: item.data.category || "", problems: [...(situations ? situations[item.data.original || item.fileSlug] || [] : item.data.problems || [])],
    })),
  ...reflections.map((item) => entry({
    id: `reflection:${reference(item, lang)}`, kind: "reflection", title: item.data.title, summary: item.data.summary || "",
    body: plainText(item.rawInput).slice(0, MAX_BODY), url: item.url, date: day(item.date),
  })),
  // A note has no page of its own: its address is its place on the Field Notes page.
  ...notes.map((item) => entry({
    id: `note:${item.fileSlug}`, kind: "note", title: item.data.quote, url: `${local("/field-notes.html")}#note-${item.fileSlug}`, date: day(item.date),
  })),
];

// The books, each with its editions by language, from their data files: every object with a slug and a language is
// an edition of the book of that slug. The books come in the order of the sources given, then of their slugs; a new
// data file is a new book, or a new edition of one, with nothing else to write.
const EDITIONS = ["sq", "en", "de"]; // the Albanian original first, then the translations
export const bookList = (...sources) => {
  const books = new Map();
  for (const source of sources) {
    const editions = Object.values(source || {}).filter((book) => book && book.slug && book.language);
    for (const book of editions.sort((a, b) => a.slug.localeCompare(b.slug, "en"))) {
      if (!books.has(book.slug)) books.set(book.slug, { slug: book.slug, editions: {} });
      books.get(book.slug).editions[book.language] = book;
    }
  }
  return [...books.values()].map(({ slug, editions }) => ({
    slug,
    editions: Object.fromEntries([...EDITIONS, ...Object.keys(editions).filter((code) => !EDITIONS.includes(code)).sort()].filter((code) => editions[code]).map((code) => [code, editions[code]])),
  }));
};

// books: [{ slug, editions: { sq, en, de } }] (bookList). A book is found by its title in this language and by its
// title in the others (the Albanian original has a name of its own), by its line, its quote, the text of its cover
// and the titles of its chapters; the pages themselves are not read.
export const bookEntries = (books = [], lang = "en") =>
  books
    .map(({ slug, editions = {} }) => {
      // As the book page chooses its edition (pages/book.njk): this language, else the Albanian original.
      const book = editions[lang] || editions.sq;
      if (!book?.title || !slug) return null;
      const kind = editions.sq?.collection === "coaching" || book.collection === "coaching" ? "coaching" : "book";
      const others = Object.values(editions).filter((edition) => edition && edition !== book).flatMap((edition) => [edition.title, edition.subtitle]);
      // A workbook is also found by the name the site gives its kind, "Coaching", the same word in the three languages.
      const body = [kind === "coaching" && "Coaching", book.author, book.quote, ...[].concat(book.blurb || []), ...(book.chapters || []).map((chapter) => chapter.title), ...others];
      return entry({ id: `${kind}:${slug}`, kind, title: book.title, summary: book.subtitle || "", body: plainText(body.filter(Boolean).join(" · ")), url: `/${kind === "coaching" ? "coaching" : "books"}/${slug}.html` });
    })
    .filter(Boolean)
    .sort((a, b) => (a.kind === "coaching") - (b.kind === "coaching")); // the books first, then the workbooks

// The publications of a language, by what their reader shows first: each issue of the Management Review and its special
// edition, the volumes of the treatise, the magazine from the floor and the Tools Guide, the podcast page and the
// books. Title, line, the opening text and the teasers are read, not every page word for word (that would make the
// search index heavy). Addresses are English; the caller makes them local. books: bookList(...), or the data of the
// books themselves in bookSources.
export const publicationEntries = ({ weekly, treatise, magazine, review, toolsGuide, podcast, books, bookSources } = {}, lang = "en") => {
  const of = (item) => item?.[lang] || item?.en || {};
  const join = (...parts) => parts.flat().filter(Boolean).join(" · ");
  // name: the publication's own name in this language, so that "Management Review" or "No. 14" finds its issues.
  const numbered = (kind, item, name) => {
    const text = of(item);
    return entry({
      id: `${kind}:${item.slug}`, kind, title: text.heading || "", summary: text.sub || "",
      body: plainText(join(name, item.no && `${lang === "en" ? "No." : "Nr."} ${item.no}`, text.feature, (text.teasers || []).map((teaser) => teaser.title), text.figure?.by)),
      url: `/magazine/${item.slug}.html`, date: item.month || "", series: SERIES[kind], number: Number(item.number) || null,
    });
  };
  const reviewName = weekly ? of(weekly).name || weekly.name : "";
  const special = review ? of(review) : null;
  const guide = toolsGuide ? of(toolsGuide) : null;
  const listen = podcast ? of(podcast) : null;
  return [
    ...(weekly?.issues || []).map((item) => numbered("issue", item, reviewName)),
    ...(special ? [entry({ id: `issue:${review.slug}`, kind: "issue", title: join(special.theme), summary: special.sub || "", body: plainText(join(special.name, special.tagline)), url: `/magazine/${review.slug}.html`, series: SERIES.issue })] : []),
    ...(treatise?.volumes || []).map((item) => numbered("treatise", item, of(item).edition)),
    ...(magazine?.issues || []).map((item) => numbered("floor", item, of(magazine.names).name)),
    ...(guide ? [entry({ id: "guide:tools-guide", kind: "guide", title: guide.title || "", summary: guide.subtitle || "", url: "/guides/tools-guide.html" })] : []),
    ...(listen ? [entry({ id: "podcast:podcast", kind: "podcast", title: listen.heading || "", summary: listen.lede || "", body: plainText(join("Podcast", listen.lede)), url: "/podcast.html" })] : []),
    ...bookEntries(books || (bookSources ? bookList(...bookSources) : []), lang),
  ].filter((item) => item.title);
};

// The catalogue of a language: the writing, then the publications, each at its address in this language.
export const catalogue = ({ essays, reflections, notes, situations, publications, local = (url) => url } = {}, lang = "en") => [
  ...writingEntries({ essays, reflections, notes, situations, local }, lang),
  ...publicationEntries(publications, lang).map((item) => ({ ...item, url: local(item.url) })),
];
