// The Library (pages/library.njk, js/library.js) in English, German and Albanian: a manageable first page, the
// formats, a field that does not mind accents, issues found inside their collection and never twice, the narrower
// filters of the essays, the order, an address that can be shared, the way back from a piece, the page without
// scripts, and nothing stored or requested.
import { test, expect, expectTheme, expectAccessible } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", name: "Library", durres: "Longing for Durrës", word: "durres" },
  { lang: "de", prefix: "/de", name: "Bibliothek", durres: "Sehnsucht nach Durrës", word: "durres" },
  { lang: "sq", prefix: "/sq", name: "Biblioteka", durres: "Mall për Durrësin", word: "durresin" },
];
const rows = (page) => page.locator("[data-library-item]:visible");
const count = (page) => page.locator("[data-library-count]");
const total = (page) => page.locator("[data-library-item]").count();
const numbers = async (locator) => (await locator.textContent()).match(/\d+/g).map(Number);

for (const { lang, prefix, name, durres, word } of LOCALES) {
  test(`the Library opens on a short list, with the field and the formats at once (${lang})`, async ({ page, theme }) => {
    await page.goto(`${prefix}/library.html`);
    await expectTheme(page, theme);
    await expect(page.locator("h1")).toHaveText(name);
    // The first page: 24 rows of all there is, the books first with their covers, and a way to more.
    const all = await total(page);
    await expect(rows(page)).toHaveCount(24);
    expect(await numbers(count(page))).toEqual([all]);
    await expect(rows(page).first()).toContainText(durres);
    await expect(rows(page).first().locator("img")).toBeVisible();
    await expect(page.locator("[data-library-more] button")).toBeVisible();
    // The field and the formats are on the first screen; the narrower filters are closed, with no wall of chips.
    const viewport = page.viewportSize();
    for (const control of [page.locator("[data-library-search]"), page.locator("[data-format]").first()]) {
      const box = await control.boundingBox();
      expect(box.y + box.height, "on the first screen").toBeLessThan(viewport.height);
    }
    await expect(page.locator("[data-library-situation]")).toBeHidden();
    expect(await page.locator("[data-format]").count()).toBeLessThanOrEqual(6);
    // Nothing is wider than the screen, and the page passes the accessibility check.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    await expectAccessible(page);
    // "Show more" opens the next 24 and says how many are shown.
    await page.locator("[data-library-more] button").click();
    await expect(rows(page)).toHaveCount(48);
    expect(await numbers(page.locator("[data-library-more] .weekly-shown"))).toEqual([48, all]);
  });

  test(`formats, the field without accents, and issues inside their collection (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/library.html`);
    const all = await total(page);
    // A format: only its rows, counted against all.
    await page.locator('[data-format="book"]').click();
    await expect(rows(page)).toHaveCount(2);
    expect(await numbers(count(page))).toEqual([2, all]);
    await expect(page).toHaveURL(/\?format=book$/);
    await page.locator('[data-format="reflection"]').click();
    expect(await rows(page).evaluateAll((list) => list.every((row) => row.dataset.kind === "reflection"))).toBe(true);
    await page.locator('[data-format=""]').click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
    // The field: the book is found without its accent, and with capitals.
    for (const typed of [word, word.toUpperCase()]) {
      await page.locator("[data-library-search]").fill(typed);
      await expect(page.locator(`[data-library-item][data-id="book:mall-per-durresin"]`)).toBeVisible();
      await expect(page.locator(`[data-library-item][data-id="book:mall-per-durresin"] h3`)).toHaveText(durres);
    }
    // An issue is found by its title: its collection shows, opened on that issue, and the issue is there once.
    const issue = page.locator('[data-id="collection:management-review"] [data-library-issue]').nth(3);
    const title = (await issue.locator(".library-issue-title").textContent()).trim();
    const address = await issue.getAttribute("href");
    await page.locator("[data-library-search]").fill(title);
    await expect(page.locator('[data-library-item][data-id="collection:management-review"]')).toBeVisible();
    await expect(issue).toBeVisible();
    await expect(page.locator(`[data-library-list] a[href="${address}"]`)).toHaveCount(1);
    expect(await page.locator('[data-id="collection:management-review"] [data-library-issue]:visible').count()).toBeLessThan(10);
    // A word nothing has: the empty state, with the way to the search inside the texts carrying the word.
    await page.locator("[data-library-search]").fill("zzqx nothing");
    await expect(rows(page)).toHaveCount(0);
    await expect(page.locator("[data-library-empty]")).toBeVisible();
    await expect(page.locator("[data-library-empty] a")).toHaveAttribute("href", `${prefix}/search.html?q=zzqx%20nothing`);
    // "Clear filters" brings the whole first page back and closes the collection again.
    await page.locator("[data-library-clear]").click();
    await expect(rows(page)).toHaveCount(24);
    await expect(page.locator("[data-library-search]")).toHaveValue("");
    await expect(issue).toBeHidden();
  });

  test(`the essays by series and situation, the order, and an address to share (${lang})`, async ({ page, context }) => {
    await page.goto(`${prefix}/library.html`);
    await page.locator("[data-library-narrow] summary").click();
    // A situation: essays only, each of them naming it.
    await page.locator("[data-library-situation]").selectOption("handover");
    const withSituation = await rows(page).count();
    expect(withSituation).toBeGreaterThan(0);
    expect(await rows(page).evaluateAll((list) => list.every((row) => row.dataset.kind === "essay" && row.dataset.situations.split(" ").includes("handover")))).toBe(true);
    // A series as well: fewer or as many, all of that series.
    await page.locator("[data-library-series]").selectOption("ten-years");
    expect(await rows(page).count()).toBeLessThanOrEqual(withSituation);
    expect(await rows(page).evaluateAll((list) => list.every((row) => row.dataset.series === "ten-years"))).toBe(true);
    await expect(page).toHaveURL(/series=ten-years/);
    await expect(page).toHaveURL(/situation=handover/);
    // The order: the newest first, as one list without headings.
    await page.locator("[data-library-situation]").selectOption("");
    await page.locator("[data-library-sort]").selectOption("newest");
    const dates = await rows(page).evaluateAll((list) => list.map((row) => row.dataset.date));
    expect(dates).toEqual([...dates].sort().reverse());
    await expect(page.locator("[data-library-heading]:visible")).toHaveCount(0);
    // The same address in another tab gives the same list, with the filters set and shown.
    const ids = await rows(page).evaluateAll((list) => list.map((row) => row.dataset.id));
    const other = await context.newPage();
    await other.goto(page.url());
    expect(await rows(other).evaluateAll((list) => list.map((row) => row.dataset.id))).toEqual(ids);
    await expect(other.locator("[data-library-series]")).toBeVisible();
    await expect(other.locator("[data-library-series]")).toHaveValue("ten-years");
    await expect(other.locator("[data-library-sort]")).toHaveValue("newest");
    // A value the page does not know is left out, not shown as an error.
    await other.goto(`${prefix}/library.html?format=nothing&series=none&sort=up`);
    await expect(rows(other)).toHaveCount(24);
    await other.close();
  });

  test(`back from a piece: the filters, the opened list and the place on the page are as they were (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/library.html`);
    await page.locator('[data-format="reflection"]').click();
    await page.locator("[data-library-more] button").click();
    await expect(rows(page)).toHaveCount(48);
    const target = rows(page).nth(40);
    const id = await target.getAttribute("data-id");
    await target.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => Math.round(scrollY));
    expect(before).toBeGreaterThan(500);
    await target.click();
    await expect(page).not.toHaveURL(/library\.html/);
    await page.goBack();
    await expect(page).toHaveURL(/library\.html\?format=reflection$/);
    await expect(page.locator('[data-format="reflection"]')).toHaveAttribute("aria-pressed", "true");
    await expect(rows(page)).toHaveCount(48);
    await expect(page.locator(`[data-library-item][data-id="${id}"]`)).toBeInViewport();
    await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBeGreaterThan(before - 80);
  });

  test(`the Library stores nothing, asks for nothing, and reads whole without scripts (${lang})`, async ({ page, browser }, testInfo) => {
    const requests = [];
    await page.goto(`${prefix}/library.html`);
    const keys = () => page.evaluate(() => [Object.keys(localStorage).sort(), Object.keys(sessionStorage).sort()]);
    const stored = await keys();
    page.on("request", (request) => { if (!/\/(sw\.js|.*\.(png|jpg|webp|avif|svg|woff2|css|js|webmanifest|json))(\?|$)/.test(request.url()) || /search-index/.test(request.url())) requests.push(request.url()); });
    await page.locator("[data-library-search]").fill(word);
    await page.locator('[data-format="essay"]').click();
    await page.locator("[data-library-sort]").selectOption("title");
    await page.locator("[data-library-clear]").click();
    expect(await keys(), "no storage key is written").toEqual(stored);
    expect(requests, "filtering asks the network for nothing").toEqual([]);
    // Without scripts: no controls, every row, the issues folded under their collection, nothing wider than the screen.
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: testInfo.project.use.viewport });
    const plain = await context.newPage();
    await plain.goto(`http://127.0.0.1:${new URL(page.url()).port}${prefix}/library.html`);
    await expect(plain.locator("[data-library-controls]")).toBeHidden();
    await expect(plain.locator("[data-library-item]:visible")).toHaveCount(await total(page));
    await expect(plain.locator("[data-library-more]")).toBeHidden();
    await plain.locator('[data-id="collection:operational-treatise"] summary').click();
    await expect(plain.locator('[data-id="collection:operational-treatise"] [data-library-issue]').first()).toBeVisible();
    await context.close();
  });
}
