// The Downloads page (pages/downloads.njk): a publication with many files (the Tools Guide and its earlier editions)
// keeps its title readable. The files once took the whole row, and the title was set one letter under the other.
import { test, expect } from "./fixtures.mjs";

for (const [lang, prefix] of [["en", ""], ["de", "/de"], ["sq", "/sq"]]) {
  test(`Downloads: every title has room beside its files, and nothing is wider than the screen (${lang})`, async ({ page }) => {
    // The width of the project, and the widths between the phone and the desktop layout.
    for (const width of [page.viewportSize().width, 900, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${prefix}/downloads.html`);
      const rows = await page.locator(".downloads-row:visible").evaluateAll((list) => list.map((row) => ({
        title: row.querySelector(".downloads-title").textContent,
        room: row.querySelector(".downloads-copy").getBoundingClientRect().width,
        files: row.querySelectorAll(".downloads-file").length,
      })));
      expect(Math.max(...rows.map((row) => row.files)), "a row with many files is among them").toBeGreaterThan(5);
      for (const row of rows) expect(row.room, `${width}px: ${row.title}`).toBeGreaterThanOrEqual(240);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}px`).toBeLessThanOrEqual(0);
    }
  });
}
