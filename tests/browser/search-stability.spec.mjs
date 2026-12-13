// The Search page while a question waits for its answer (#473): the page fills the first screen, so the footer is not
// in view to be pushed away when the list arrives after the first paint. Nothing is hidden meanwhile: the line
// "Or browse" and its links are there from the first paint on, whatever the index does, and without scripts. The
// search itself (formats, order, "Show more", books, the address, the way back) is tested in search-formats.spec.mjs
// and book-search.spec.mjs.
import { test, expect } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", word: "handover", other: "manager" },
  { lang: "de", prefix: "/de", word: "Übergabe", other: "Führung" },
  { lang: "sq", prefix: "/sq", word: "dorëzim", other: "punë" },
];
const INDEX = /search-index\.json/;
const root = (page) => page.locator("[data-search]");
const browse = (page) => page.locator(".search-browse");
const results = (page) => page.locator("[data-search-results] > li");
const count = (page) => page.locator("[data-search-count]");
// Every movement of what is on screen is added up from the first paint on (Chromium reports it).
const watchShifts = (page) => page.addInitScript(() => {
  window.searchShift = 0;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.searchShift += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
});
const shift = (page) => page.evaluate(() => window.searchShift);
// The line is drawn, and its links can be used.
const expectBrowse = async (page) => {
  await expect(browse(page)).toBeVisible();
  expect(await browse(page).locator("a").count()).toBe(5);
};
// The index is held back for a while, or for good.
const holdIndex = async (page, ms) => {
  let release;
  const held = new Promise((resolve) => { release = resolve; });
  await page.route(INDEX, async (route) => {
    await Promise.race([held, new Promise((resolve) => setTimeout(resolve, ms))]);
    await route.continue().catch(() => {});
  });
  return release;
};

for (const { lang, prefix, word, other } of LOCALES) {
  test(`search opened with a question: the list arrives without moving the page (${lang})`, async ({ page }) => {
    await watchShifts(page);
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}`);
    await expect(results(page).first()).toBeVisible();
    await expectBrowse(page);
    // The search fills the first screen at least.
    const box = await root(page).boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(page.viewportSize().height - 1);
    await page.waitForTimeout(300);
    expect(await shift(page), "layout shift of the whole load").toBeLessThanOrEqual(0.1);
  });

  test(`search with nothing found, with signs only and without a question: the line is there, nothing moves (${lang})`, async ({ page }) => {
    await watchShifts(page);
    for (const query of ["?q=zzzzqq", "?q=" + encodeURIComponent("?!"), ""]) {
      await page.goto(`${prefix}/search.html${query}`);
      if (query) await expect(count(page)).not.toBeEmpty();
      await expect(results(page)).toHaveCount(0);
      await expectBrowse(page);
      await page.waitForTimeout(300);
      expect(await shift(page), `layout shift, ${query || "no question"}`).toBeLessThanOrEqual(0.1);
    }
  });

  test(`search with a single result: the line follows it (${lang})`, async ({ page }) => {
    // The index of this language, cut down to its first entry; the question is a word of that entry's title.
    const all = await (await page.request.get(`${prefix}/search-index.json`)).json();
    const query = all[0].t.split(/\s+/).filter((part) => part.length > 3)[0];
    expect(query, "the first entry has a word to ask for").toBeTruthy();
    await page.route(INDEX, (route) => route.fulfill({ json: [all[0]] }));
    await watchShifts(page);
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(query)}`);
    await expect(results(page)).toHaveCount(1);
    await expectBrowse(page);
    const list = await results(page).first().boundingBox();
    const line = await browse(page).boundingBox();
    expect(line.y).toBeGreaterThan(list.y + list.height - 1);
    await page.waitForTimeout(300);
    expect(await shift(page)).toBeLessThanOrEqual(0.1);
  });

  test(`search while the index is late: the line stays, the question can be cleared or changed, and the list arrives without moving the page (${lang})`, async ({ page }) => {
    const release = await holdIndex(page, 15000);
    await watchShifts(page);
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}`);
    // Nothing is hidden while the index is on its way.
    await expectBrowse(page);
    await expect(count(page)).toBeEmpty();
    // The question is cleared while the index is still on its way.
    await page.locator("[data-search-input]").fill("");
    await expectBrowse(page);
    await expect(count(page)).toBeEmpty();
    // One question after another: the last one is answered.
    await page.locator("[data-search-input]").fill(word);
    await page.locator("[data-search-input]").fill(other);
    await expectBrowse(page);
    release();
    await expect(results(page).first()).toBeVisible();
    await expect(page.locator("[data-search-input]")).toHaveValue(other);
    expect(new URL(page.url()).searchParams.get("q")).toBe(other);
    await expectBrowse(page);
    await page.waitForTimeout(300);
    expect(await shift(page), "layout shift with a late index").toBeLessThanOrEqual(0.1);
  });

  test(`search when the index is refused, and when it never comes: the line and its links are there (${lang})`, async ({ page }) => {
    // Refused: nothing is found, said in the page, and the line is there.
    await page.route(INDEX, (route) => route.abort());
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}`);
    await expect(count(page)).not.toBeEmpty();
    await expect(results(page)).toHaveCount(0);
    await expectBrowse(page);
    // Never answered: the line is there all the same, and its link leads on.
    await page.unroute(INDEX);
    await holdIndex(page, 12000);
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}`);
    await expectBrowse(page);
    await expect(count(page)).toBeEmpty();
    await browse(page).locator("a").first().click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
  });
}

test("search without scripts: the line and its links are there", async ({ browser, baseURL }, testInfo) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: testInfo.project.use.viewport });
  const page = await context.newPage();
  for (const { prefix, word } of LOCALES) {
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}`);
    await expect(browse(page)).toBeVisible();
    expect(await browse(page).locator("a").count()).toBe(5);
  }
  await browse(page).locator("a").first().click();
  await expect(page).toHaveURL(/\/sq\/library\.html$/);
  await context.close();
});
