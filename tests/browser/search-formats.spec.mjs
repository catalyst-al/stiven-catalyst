// The Search page (pages/search.njk, js/search.js) in English, German and Albanian: a compact field, the formats of
// what was found, every result reachable thirty at a time, an address to share, and the way back from a result to
// the same list at the same place.
import { test, expect, expectTheme, expectAccessible, untilSettled } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", word: "manager", book: "Longing for Durrës" },
  { lang: "de", prefix: "/de", word: "Führung", book: "Sehnsucht nach Durrës" },
  { lang: "sq", prefix: "/sq", word: "punë", book: "Mall për Durrësin" },
];
const results = (page) => page.locator("[data-search-results] > li");
const count = (page) => page.locator("[data-search-count]");
const numbers = async (locator) => ((await locator.textContent()).match(/\d+/g) || []).map(Number);
const showMore = async (page) => {
  const button = page.locator("[data-search-more] button");
  await button.scrollIntoViewIfNeeded();
  await untilSettled(button);
  await button.click();
};

for (const { lang, prefix, word, book } of LOCALES) {
  test(`search: a compact field, formats of the results, and every result thirty at a time (${lang})`, async ({ page, theme }) => {
    await page.goto(`${prefix}/search.html`);
    await expectTheme(page, theme);
    // The field is on the first screen and has the focus; nothing to narrow before a question.
    const field = page.locator("[data-search-input]");
    await expect(field).toBeFocused();
    const box = await field.boundingBox();
    expect(box.y + box.height).toBeLessThan(page.viewportSize().height * 0.6);
    await expect(page.locator("[data-search-formats]")).toBeHidden();
    await field.fill(word);
    await expect(results(page)).toHaveCount(30);
    const [shown, total] = await numbers(count(page));
    expect([shown, total > 60]).toEqual([30, true]);
    // The formats: every chip has results, the numbers add up to all, and nothing is wider than the screen.
    const chips = await page.locator("[data-search-formats] [data-format]:visible").evaluateAll((list) => list.map((chip) => [chip.dataset.format, Number(chip.querySelector("[data-chip-count]").textContent)]));
    expect(chips[0]).toEqual(["", total]);
    expect(chips.slice(1).reduce((sum, [, n]) => sum + n, 0)).toBe(total);
    expect(chips.every(([, n]) => n > 0)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    await expectAccessible(page);
    // "Show more" to the end: every result is listed, none twice, and the button goes.
    for (let listed = 30; listed < total;) {
      await showMore(page);
      listed = Math.min(total, listed + 30);
      await expect(results(page)).toHaveCount(listed);
    }
    await expect(page.locator("[data-search-more]")).toBeHidden();
    expect(await numbers(count(page))).toEqual([total]);
    const links = await results(page).locator("a").evaluateAll((list) => list.map((a) => a.getAttribute("href")));
    expect(new Set(links).size).toBe(total);
    // One format: only its results, counted, and in the address.
    const [format, n] = chips.find(([id]) => id === "essay") || chips[1];
    await page.locator(`[data-search-formats] [data-format="${format}"]`).click();
    await expect(results(page)).toHaveCount(Math.min(30, n));
    expect((await numbers(count(page))).pop()).toBe(n);
    await expect(page).toHaveURL(new RegExp(`[?&]format=${format}$`));
  });

  test(`search: an address to share, and back from a result to the same list and place (${lang})`, async ({ page, context }) => {
    // The way back is made by loading the page again, not from the browser's memory of it.
    await page.addInitScript(() => { addEventListener("unload", () => {}); addEventListener("pageshow", (event) => { window.searchFromCache = event.persisted; }); });
    await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}&format=essay`);
    await expect(page.locator('[data-search-formats] [data-format="essay"]')).toHaveAttribute("aria-pressed", "true");
    await expect(results(page)).toHaveCount(30);
    const links = await results(page).locator("a").evaluateAll((list) => list.map((a) => a.getAttribute("href")));
    expect(links.every((href) => href.includes("/insights/"))).toBe(true);
    // The same address elsewhere: the same list. A format the question has nothing in: all results, address put right.
    const other = await context.newPage();
    await other.goto(page.url());
    await expect(results(other)).toHaveCount(30);
    expect(await results(other).locator("a").evaluateAll((list) => list.map((a) => a.getAttribute("href")))).toEqual(links);
    // The book is among the first results, not necessarily the first: an essay may carry the word in its title too.
    await other.goto(`${prefix}/search.html?q=durres&format=tool`);
    await expect(results(other).filter({ hasText: book }).first()).toBeVisible();
    await expect(other).toHaveURL(/search\.html\?q=durres$/);
    await other.goto(`${prefix}/search.html?q=durres&format=nothing`);
    await expect(results(other).filter({ hasText: book }).first()).toBeVisible();
    await other.close();
    // Further down the list, a result opened, and back: the list as long, the format chosen, the result where it was.
    await showMore(page);
    await expect(results(page)).toHaveCount(await page.locator('[data-format="essay"] [data-chip-count]').textContent().then((n) => Math.min(60, Number(n))));
    const listed = await results(page).count();
    const target = results(page).nth(listed - 3).locator("a");
    const href = await target.getAttribute("href");
    await target.scrollIntoViewIfNeeded();
    await untilSettled(target);
    // A real click, and the place read at the click itself: a listener in the page, ahead of the page's own, tells
    // where the link is when the press arrives. A click from outside first waits for the row to be still and, when
    // it is not, scrolls the page again before it presses, so a place measured before the click can be stale.
    await page.evaluate(() => document.addEventListener("click", (event) => {
      const link = event.target.closest?.("[data-search-results] a[href]");
      if (link) console.log(`place-at-click ${link.getAttribute("href")} ${link.getBoundingClientRect().top}`);
    }, { capture: true, once: true }));
    const told = page.waitForEvent("console", (message) => message.text().startsWith("place-at-click "));
    await target.click();
    const [, clicked, at] = (await told).text().split(" ");
    expect(clicked, "the result that was pressed").toBe(href);
    const top = Number(at);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(page.viewportSize().height);
    await expect(page).toHaveURL(new RegExp(href.replace(/[.]/g, "\\.") + "$"));
    await page.goBack();
    await expect(page).toHaveURL(/search\.html\?q=.*&format=essay$/);
    expect(await page.evaluate(() => window.searchFromCache), "the page was loaded again").toBe(false);
    await expect(results(page)).toHaveCount(listed);
    await expect(page.locator('[data-search-formats] [data-format="essay"]')).toHaveAttribute("aria-pressed", "true");
    await expect.poll(async () => Math.abs((await page.locator(`[data-search-results] a[href="${href}"]`).boundingBox()).y - top), "the result is at the height of the screen it was at").toBeLessThan(12);
  });

  test(`search at 360 and 1024 px: the formats wrap inside the screen and nothing is stored (${lang})`, async ({ page }) => {
    for (const [width, height] of [[360, 740], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      await page.goto(`${prefix}/search.html?q=${encodeURIComponent(word)}`);
      await expect(results(page)).toHaveCount(30);
      const keys = await page.evaluate(() => [Object.keys(localStorage).sort(), Object.keys(sessionStorage).sort()]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}px`).toBeLessThanOrEqual(0);
      const chips = await page.locator("[data-search-formats] [data-format]:visible").evaluateAll((list) => list.map((chip) => chip.getBoundingClientRect().toJSON()));
      for (const box of chips) expect(box.left >= 0 && box.right <= width, `${width}px: chip inside the screen`).toBe(true);
      // The first result is on the first screen, and the share button is over no control.
      expect((await results(page).first().boundingBox()).y, `${width}px: results begin on the first screen`).toBeLessThan(height);
      const covered = await page.evaluate(() => {
        const orb = document.querySelector("[data-share-toggle]").getBoundingClientRect();
        return [...document.querySelectorAll("[data-search] :is(input, button)")].filter((node) => node.getClientRects().length)
          .filter((node) => { const box = node.getBoundingClientRect(); return box.left < orb.right && box.right > orb.left && box.top < orb.bottom && box.bottom > orb.top; }).length;
      });
      expect(covered, `${width}px: the share button is over no control`).toBe(0);
      await page.locator('[data-search-formats] [data-format]:visible').nth(1).click();
      await showMore(page).catch(() => {});
      expect(await page.evaluate(() => [Object.keys(localStorage).sort(), Object.keys(sessionStorage).sort()])).toEqual(keys);
    }
  });
}
