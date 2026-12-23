// The Library (pages/library.njk, js/library.js) in English, German and Albanian: a manageable first page, the
// formats, a field that does not mind accents, issues found inside their collection and never twice, the narrower
// filters of the essays, the order, an address that can be shared, the way back from a piece, the page without
// scripts, and nothing stored or requested.
import { test, expect, expectTheme, expectAccessible, untilSettled } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", name: "Library", durres: "Longing for Durrës", word: "durres" },
  { lang: "de", prefix: "/de", name: "Bibliothek", durres: "Sehnsucht nach Durrës", word: "durres" },
  { lang: "sq", prefix: "/sq", name: "Biblioteka", durres: "Mall për Durrësin", word: "durresin" },
];
const rows = (page) => page.locator("[data-library-item]:visible");
const count = (page) => page.locator("[data-library-count]");
const total = (page) => page.locator("[data-library-item]").count();
const numbers = async (locator) => (await locator.textContent()).match(/\d+/g).map(Number);
// "Show more" is under a list that has just been drawn again: it is clicked once it has stopped moving, so the click
// cannot land beside it.
const showMore = async (page) => {
  const button = page.locator("[data-library-more] button");
  await button.scrollIntoViewIfNeeded();
  await untilSettled(button);
  await button.click();
};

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
    expect(await page.locator("[data-format]").count()).toBeLessThanOrEqual(7);
    // Nothing is wider than the screen, and the page passes the accessibility check.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    await expectAccessible(page);
    // "Show more" opens the next 24 and says how many are shown.
    await showMore(page);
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
    // Coaching: the workbook, apart from the books, on a page of its own.
    await page.locator('[data-format="coaching"]').click();
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toHaveAttribute("href", `${prefix}/coaching/jeta-ne-nderkohe.html`);
    await expect(page).toHaveURL(/\?format=coaching$/);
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
    await showMore(page);
    await expect(rows(page)).toHaveCount(48);
    const target = rows(page).nth(40);
    const id = await target.getAttribute("data-id");
    await target.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => Math.round(scrollY));
    expect(before).toBeGreaterThan(500);
    const top = (await target.boundingBox()).y;
    await target.click();
    await expect(page).not.toHaveURL(/library\.html/);
    await page.goBack();
    await expect(page).toHaveURL(/library\.html\?format=reflection$/);
    await expect(page.locator('[data-format="reflection"]')).toHaveAttribute("aria-pressed", "true");
    await expect(rows(page)).toHaveCount(48);
    await expect(page.locator(`[data-library-item][data-id="${id}"]`)).toBeInViewport();
    await expect.poll(async () => Math.abs((await page.locator(`[data-library-item][data-id="${id}"]`).boundingBox()).y - top), "the row is at the height of the screen it was at").toBeLessThan(12);
  });

  test(`the filters of the essays never empty another format, by a click or by an address (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/library.html`);
    await page.locator("[data-library-narrow] summary").click();
    await page.locator("[data-library-series]").selectOption("ten-years");
    await page.locator("[data-library-situation]").selectOption("handover");
    // Another format: its rows show, the filters of the essays are let go and put away, the address says so.
    for (const [format, least] of [["book", 2], ["coaching", 1], ["publication", 5], ["reflection", 24], ["notes", 1]]) {
      await page.locator(`[data-format="${format}"]`).click();
      await expect(rows(page), format).toHaveCount(least);
      await expect(page.locator("[data-library-narrow]")).toBeHidden();
      await expect(page).toHaveURL(new RegExp(`library\\.html\\?format=${format}$`));
    }
    // Back to the essays: the filters are offered again, empty.
    await page.locator('[data-format="essay"]').click();
    await expect(page.locator("[data-library-narrow]")).toBeVisible();
    await expect(page.locator("[data-library-series]")).toHaveValue("");
    await expect(page.locator("[data-library-situation]")).toHaveValue("");
    expect(await rows(page).count()).toBe(24);
    // An address that names a format and the filters of the essays: the format wins and the address is put right.
    await page.goto(`${prefix}/library.html?format=book&series=ten-years&situation=handover`);
    await expect(rows(page)).toHaveCount(2);
    await expect(page.locator("[data-library-empty]")).toBeHidden();
    await expect(page).toHaveURL(/library\.html\?format=book$/);
    // With every format, the filters narrow to the essays that match, and say how many.
    await page.goto(`${prefix}/library.html?situation=handover`);
    expect(await rows(page).count()).toBeGreaterThan(0);
    expect(await rows(page).evaluateAll((list) => list.every((row) => row.dataset.kind === "essay"))).toBe(true);
    await expect(page.locator("[data-library-situation]")).toBeVisible();
  });

  test(`an issue is found by its summary, and a collection opened by hand is open again on the way back (${lang})`, async ({ page }) => {
    // The way back is made by loading the page again, not from the browser's memory of it.
    await page.addInitScript(() => { addEventListener("unload", () => {}); addEventListener("pageshow", (event) => { window.libraryFromCache = event.persisted; }); });
    await page.goto(`${prefix}/library.html`);
    const collection = page.locator('[data-library-item][data-id="collection:management-review"]');
    // The summary of an issue is not shown, and still finds it.
    const issue = collection.locator("[data-library-issue][data-summary]").nth(5);
    const summary = await issue.getAttribute("data-summary");
    const title = (await issue.locator(".library-issue-title").textContent()).trim();
    const words = summary.split(/\s+/).filter((word) => word.length > 3 && !title.toLowerCase().includes(word.toLowerCase())).slice(0, 4).join(" ");
    expect(words.length, "the summary says something the title does not").toBeGreaterThan(3);
    await page.locator("[data-library-search]").fill(words);
    await expect(issue).toBeVisible();
    await expect(issue).not.toContainText(summary);
    await page.locator("[data-library-clear]").click();
    await expect(issue).toBeHidden();
    // Opened by hand, an issue far down read, and back: the collection is open and the issue is where it was.
    await collection.locator("summary").click();
    const far = collection.locator("[data-library-issue]").nth(60);
    const address = await far.getAttribute("href");
    await far.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => Math.round(scrollY));
    expect(before).toBeGreaterThan(1000);
    await far.click();
    await expect(page).toHaveURL(new RegExp(address.replace(/[.]/g, "\\.") + "$"));
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
    expect(await page.evaluate(() => window.libraryFromCache), "the page was loaded again").toBe(false);
    await expect(collection.locator("[data-library-issues]")).toHaveAttribute("open", "");
    await expect(far).toBeInViewport();
    await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBeGreaterThan(before - 80);
    // Closed by hand, it stays closed on the next return.
    await collection.locator("summary").click();
    // The book is really opened before the way back is taken (#476): its address is waited for, as the issue's was.
    const book = page.locator('[data-library-item][data-kind="book"]').first();
    const bookAddress = await book.getAttribute("href");
    await book.click();
    await expect(page).toHaveURL(new RegExp(bookAddress.replace(/[.]/g, "\\.") + "$"));
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
    await expect(collection.locator("[data-library-issues]")).not.toHaveAttribute("open", "");
    await expect(far).toBeHidden();
  });

  test(`at 360 and 1024 px: every format in sight, nothing wider than the screen, the share button over no control (${lang})`, async ({ page }) => {
    for (const [width, height] of [[360, 740], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      await page.goto(`${prefix}/library.html`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}px: no sideways scroll`).toBeLessThanOrEqual(0);
      // All seven formats are on the screen at once, whole, without scrolling sideways.
      const chips = await page.locator("[data-format]").evaluateAll((list) => list.map((chip) => chip.getBoundingClientRect().toJSON()));
      expect(chips).toHaveLength(7);
      for (const box of chips) {
        expect(box.left, `${width}px: chip inside the screen`).toBeGreaterThanOrEqual(0);
        expect(box.right).toBeLessThanOrEqual(width);
        expect(box.bottom).toBeLessThan(height);
      }
      // The list begins on the first screen.
      expect((await page.locator("[data-library-list]").boundingBox()).y, `${width}px: the list begins on the first screen`).toBeLessThan(height);
      // The share button covers no control: at the top with the filters open, and at the end of the list.
      const covered = () => page.evaluate(() => {
        const orb = document.querySelector("[data-share-toggle]").getBoundingClientRect();
        return [...document.querySelectorAll("[data-library-controls] :is(input, button, select, summary, a), [data-library-more] button")]
          .filter((node) => node.getClientRects().length)
          .filter((node) => { const box = node.getBoundingClientRect(); return box.left < orb.right && box.right > orb.left && box.top < orb.bottom && box.bottom > orb.top; })
          .map((node) => node.outerHTML.slice(0, 80));
      });
      await page.locator("[data-library-narrow] summary").click();
      expect(await covered(), `${width}px: controls at the top`).toEqual([]);
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await expect(page.locator("[data-library-more] button")).toBeInViewport();
      expect(await covered(), `${width}px: "show more" at the end`).toEqual([]);
      // Typed at this width, the list answers.
      await page.evaluate(() => scrollTo(0, 0));
      await page.locator("[data-library-search]").fill(word);
      await expect(page.locator('[data-library-item][data-id="book:mall-per-durresin"]')).toBeVisible();
    }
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
