// The search index of one language (/search-index.json, /de/…, /sq/…), read by js/search.js on the Search page.
// Each entry: { k: kind, t: title, s: summary, b: body text, u: address }; an issue or a volume of a numbered
// publication also carries { n: its number, c: its publication } as the catalogue has them, so a reader who asks for
// "Management Review 23" or "Volume 23" is led to it (js/publication-number.js). The kind is one of essay, reflection,
// note, tool or page, or a publication (issue, treatise, floor, guide, podcast, book, coaching); the Search page names it in the
// reader's language. Bodies are the written text without Markdown, so a word from inside an essay finds it too.
//
// What is published to read comes from the catalogue (lib/catalogue.js), the one list of it; the tools and the main
// pages, which are not pieces to read, are added here.
import { PUBLICATION_KINDS, SERIES, bookEntries as catalogueBooks, publicationEntries as cataloguePublications } from "./catalogue.js";

export { plainText } from "./catalogue.js";

// A catalogue entry as the search reads it.
export const indexEntry = (item) => ({
  k: item.kind, t: item.title, s: item.summary, b: item.body, u: item.url,
  ...(SERIES[item.kind] && item.series === SERIES[item.kind] && Number.isInteger(item.number) ? { n: item.number, c: item.series } : {}),
});

// The books and the publications as index entries (addresses are English; searchIndex is given them local).
export const bookEntries = (books, lang) => catalogueBooks(books, lang).map(indexEntry);
export const publicationEntries = (publications, lang) => cataloguePublications(publications, lang).map(indexEntry);

// entries: the catalogue of the language (lib/catalogue.js), tools: the tools list of the language,
// pages: [{ title, summary, url }], local(url): the address in this language.
// The order is the one the search has always had: the writing, the tools, the pages, then the publications.
export const searchIndex = ({ entries = [], tools = [], pages = [], local = (url) => url }) => [
  ...entries.filter((item) => !PUBLICATION_KINDS.has(item.kind)).map(indexEntry),
  ...tools.map((tool) => ({ k: "tool", t: tool.name, s: tool.summary || "", b: "", u: tool.url })),
  ...pages.map((page) => ({ k: "page", t: page.title, s: page.summary || "", b: "", u: local(page.url) })),
  ...entries.filter((item) => PUBLICATION_KINDS.has(item.kind)).map(indexEntry),
];
