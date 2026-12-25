// A publication asked for by its number, in a real browser (js/publication-number.js, js/search.js, js/library.js;
// audit K-01, K-02, K-03, K-05, K-06): the Search page and the Library lead to the issue or the volume, the Library
// shows its collection opened on it and reached with the keyboard, an ordinary search stays as it was, the way back
// from the issue finds the answer again, and the list is whole again once the search is taken away.
import { test, expect } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", one: "1 matching", result: "1 result", results: "2 results" },
  { lang: "de", prefix: "/de", one: "1 Treffer", result: "1 Ergebnis", results: "2 Ergebnisse" },
  { lang: "sq", prefix: "/sq", one: "1 rezultat", result: "1 rezultat", results: "2 rezultate" },
];
const review = (prefix, n) => `${prefix}/magazine/management-review-nr-${String(n).padStart(2, "0")}.html`;
const volume = (prefix, n) => `${prefix}/magazine/operational-treatise-vol-${String(n).padStart(2, "0")}.html`;
const floor = (prefix, n) => `${prefix}/magazine/nga-terreni-${String(n).padStart(2, "0")}.html`;

// The Search page: what was asked, and the addresses of the results in their order once the count is written.
const ask = async (page, prefix, query) => {
  // The page is opened once; the next questions are typed into it and sent with Enter, as a reader does.
  if (new URL(page.url(), "http://x").pathname !== `${prefix}/search.html`) await page.goto(`${prefix}/search.html?q=${encodeURIComponent(query)}`);
  else {
    await page.locator("[data-search-input]").fill(query);
    await page.locator("[data-search-input]").press("Enter");
  }
  await page.waitForFunction((asked) => new URL(location.href).searchParams.get("q") === asked && document.querySelector("[data-search-count]").textContent !== "", query);
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 200)));
  return page.locator("[data-search-results] > li > a").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
};
// The Library: the rows shown, a collection with the issues it shows in their order on the page.
const shown = (page) => page.locator("[data-library-item]").evaluateAll((rows) => rows.filter((row) => !row.hidden).map((row) => {
  const box = row.querySelector("[data-library-issues]");
  return { id: row.dataset.id, open: box ? box.open : null, label: box ? row.querySelector("[data-library-issues-label]").textContent : null,
    issues: box ? [...row.querySelectorAll("[data-library-issue]")].filter((issue) => issue.getClientRects().length).map((issue) => issue.getAttribute("href")) : null };
}));
const type = async (page, query) => {
  await page.locator("[data-library-search]").fill(query);
  return shown(page);
};

for (const { lang, prefix, one, result, results } of LOCALES) {
  test(`Search leads to the issue or the volume asked for by its number (${lang})`, async ({ page }) => {
    for (const query of ["Management Review 23", "Nr. 23", "No. 23"]) expect((await ask(page, prefix, query))[0], query).toBe(review(prefix, 23));
    for (const query of ["Management Review 190", "Management Review Nr. 190", "190"]) {
      const found = await ask(page, prefix, query);
      expect(found[0], query).toBe(review(prefix, 190));
      expect(found.indexOf(review(prefix, 83)), `${query}: No. 83, which names the year 1907, comes after`).not.toBe(0);
    }
    expect((await ask(page, prefix, "23")).slice(0, 2)).toEqual([review(prefix, 23), volume(prefix, 23)]);
    for (const query of ["1", "01", "10", "123"]) expect((await ask(page, prefix, query))[0], query).toBe(review(prefix, Number(query)));
    for (const query of ["Vëllimi 23", "Volume 23", "Band 23"]) expect((await ask(page, prefix, query))[0], query).toBe(volume(prefix, 23));
    for (const query of ["Nga terreni 6", "From the Floor 6", "Aus der Praxis 6"]) expect((await ask(page, prefix, query))[0], query).toBe(floor(prefix, 6));
    // An ordinary search: the year in a text still finds its issue, and a word beside a number is only words.
    expect(await ask(page, prefix, "1907")).toContain(review(prefix, 83));
    for (const query of ["5S", "10 vjet", "top 10"]) {
      const found = await ask(page, prefix, query);
      expect(found[0] === review(prefix, 5) || found[0] === review(prefix, 10), `${query} is not read as a number`).toBe(false);
    }
    // The workbook is found by the name of its kind, and the count is in the singular for one result.
    expect(await ask(page, prefix, "coaching")).toContain(`${prefix}/coaching/jeta-ne-nderkohe.html`);
    await ask(page, prefix, "Volume 23");
    await expect(page.locator("[data-search-count]")).toHaveText(result);
    await ask(page, prefix, "Management Review 190");
    await expect(page.locator("[data-search-count]")).toHaveText(results);
    // The way back from the issue: the question and its first result are there again.
    await page.locator("[data-search-results] > li > a").first().click();
    await expect(page).toHaveURL(new RegExp(`${review(prefix, 190).replace(/\./g, "\\.")}$`));
    await page.goBack();
    await expect(page.locator("[data-search-input]")).toHaveValue("Management Review 190");
    await expect(page.locator("[data-search-results] > li > a").first()).toHaveAttribute("href", review(prefix, 190));
  });

  test(`the Library opens the right collection on the issue asked for, and gives the list back (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/library.html`);
    const before = await shown(page);
    const order = () => page.locator("[data-library-issue]").evaluateAll((issues) => issues.map((issue) => issue.dataset.id));
    const original = await order();
    // "23": the place of the collection and the place of the issue inside it are looked at apart.
    let rows = await type(page, "23");
    expect(rows.filter((row) => row.issues).map((row) => row.id)).toEqual(["collection:management-review", "collection:operational-treatise"]);
    expect(rows[0].id).toBe("collection:management-review");
    expect(rows[0].issues[0]).toBe(review(prefix, 23));
    expect(rows[1].issues[0]).toBe(volume(prefix, 23));
    expect(rows[1].label, "one match in the singular").toBe(one);
    for (const query of ["Management Review 23", "Nr. 23", "No. 23", "1", "01", "10", "123", "190", "Management Review Nr. 190"]) {
      rows = await type(page, query);
      const number = Number(query.match(/\d+/)[0]);
      expect([rows[0].id, rows[0].issues[0], rows[0].open], query).toEqual(["collection:management-review", review(prefix, number), true]);
    }
    for (const query of ["Vëllimi 23", "Volume 23", "Band 23"]) expect((await type(page, query)).map((row) => [row.id, row.issues[0], row.open]), query).toEqual([["collection:operational-treatise", volume(prefix, 23), true]]);
    for (const query of ["Nga terreni 6", "From the Floor 6", "Aus der Praxis 6"]) expect((await type(page, query)).map((row) => [row.id, row.issues[0]]), query).toEqual([["collection:from-the-floor", floor(prefix, 6)]]);
    // A number nobody published, read from the page: one more than the highest number of the Review.
    const missing = 1 + await page.locator('[data-id="collection:management-review"] [data-library-issue][data-number]').evaluateAll((issues) => Math.max(...issues.map((issue) => Number(issue.dataset.number))));
    expect(await type(page, `Management Review ${missing}`)).toEqual([]);
    await expect(page.locator("[data-library-empty]")).toBeVisible();
    expect((await type(page, "coaching"))[0].id).toBe("coaching:jeta-ne-nderkohe");
    // With the keyboard: from the field to the collection, its list of issues, and the issue asked for; Enter opens it.
    await type(page, "Management Review 23");
    const issue = page.locator(`[data-library-issue][href="${review(prefix, 23)}"]`);
    await expect(issue).toBeVisible();
    await page.locator("[data-library-search]").focus();
    let reached = false;
    for (let i = 0; i < 40 && !reached; i++) {
      await page.keyboard.press("Tab");
      reached = await issue.evaluate((link) => link === document.activeElement);
    }
    expect(reached, "the issue is reached with Tab").toBe(true);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${review(prefix, 23).replace(/\./g, "\\.")}$`));
    // The way back: the question, the collection opened on the issue, as it was left.
    await page.goBack();
    await expect(page.locator("[data-library-search]")).toHaveValue("Management Review 23");
    await expect(issue).toBeVisible();
    expect((await shown(page)).map((row) => [row.id, row.issues, row.open])).toEqual([["collection:management-review", [review(prefix, 23)], true]]);
    // The search taken away: the first page, the order of the issues and the closed collections are back.
    await page.locator("[data-library-clear]").click();
    await expect(page.locator("[data-library-search]")).toHaveValue("");
    expect(await shown(page)).toEqual(before);
    expect(await order()).toEqual(original);
    await expect(page).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
  });

  test(`the ten essays of the series on work a CV leaves out are found by their titles on both pages (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/library.html`);
    const essays = await page.locator('[data-library-item][data-series="the-work-a-cv-leaves-out"]').evaluateAll((rows) => rows.map((row) => ({ id: row.dataset.id, href: row.getAttribute("href"), title: row.querySelector("h3").textContent.trim() })));
    expect(essays).toHaveLength(10);
    for (const essay of essays) {
      const rows = await type(page, essay.title);
      expect(rows[0].id, `Library: ${essay.title}`).toBe(essay.id);
    }
    for (const essay of essays) expect((await ask(page, prefix, essay.title))[0], `Search: ${essay.title}`).toBe(essay.href);
  });
}
