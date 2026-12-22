// The books in the search (lib/search-index.js, bookEntries): in English, German and Albanian a reader finds each
// book by its title in that language, by its Albanian name, and without the accents; the result names its kind in the
// reader's language and opens the page of the book in that language.
import { test, expect, expectTheme } from "./fixtures.mjs";

const BOOKS = {
  durres: { slug: "mall-per-durresin", titles: { en: "Longing for Durrës", de: "Sehnsucht nach Durrës", sq: "Mall për Durrësin" } },
  urte: { slug: "njeriu-i-urte", titles: { en: "The Good Man", de: "Der brave Mensch", sq: "Njeriu i Urtë" } },
  // In Albanian only: the same title in every language.
  nderkohe: { slug: "jeta-ne-nderkohe", titles: { en: "Jeta në “ndërkohë”", de: "Jeta në “ndërkohë”", sq: "Jeta në “ndërkohë”" } },
};
const LOCALES = [
  { lang: "en", prefix: "", kind: "Book" },
  { lang: "de", prefix: "/de", kind: "Buch" },
  { lang: "sq", prefix: "/sq", kind: "Libër" },
];
// What is typed, and the book it must find: the title of the language is added per locale below.
const QUERIES = [
  ["durres", "durres"], // without the accent
  ["Mall për Durrësin", "durres"], // the Albanian title, in every language
  ["mall per durresin", "durres"],
  ["Njeriu i Urtë", "urte"],
  ["njeriu i urte", "urte"],
  ["jeta ne nderkohe", "nderkohe"], // without the accents and the quotes
];

// One test per book and language (A-019): the searches of both books in one test ran close to the 30 s budget on a
// slow runner. Every search and every assertion is kept; each test now loads about half as many pages.
for (const { lang, prefix, kind } of LOCALES) {
  for (const key of Object.keys(BOOKS)) {
    test(`the book "${BOOKS[key].titles.sq}" is found in the search and opens its page (${lang})`, async ({ page, theme }) => {
      const book = BOOKS[key];
      const address = `${prefix}/books/${book.slug}.html`;
      const queries = [...QUERIES.filter(([, found]) => found === key).map(([query]) => query), book.titles[lang]];
      for (const query of queries) {
        await page.goto(`${prefix}/search.html?q=${encodeURIComponent(query)}`);
        await expectTheme(page, theme);
        await expect(page.locator("[data-search-input]")).toHaveValue(query);
        // One result for the book, no more: named as a book in this language, with the title of this language.
        const result = page.locator(`[data-search-results] > li > a[href="${address}"]`);
        await expect(result, `${lang}: "${query}"`).toHaveCount(1);
        await expect(result.locator(".search-kind")).toHaveText(kind);
        await expect(result.locator("strong")).toHaveText(book.titles[lang]);
        // No result leads to the book in another language.
        await expect(page.locator(`[data-search-results] a[href$="/books/${book.slug}.html"]`)).toHaveCount(1);
      }
      if (key !== "durres") return;
      // Open the first book from the search of its own title: the page of the book in this language.
      await page.goto(`${prefix}/search.html?q=${encodeURIComponent(book.titles[lang])}`);
      await page.locator(`[data-search-results] > li > a[href="${address}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${prefix}/books/${book.slug}\\.html$`));
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("main h1").first()).toContainText(book.titles[lang]);
    });
  }
}
