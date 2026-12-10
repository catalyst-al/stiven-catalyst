// The headline of the homepage while its display font loads (#464). In German, beside the planets, "OHNE THEATER."
// fitted its column in Archivo Black and not in the bold sans drawn until that font arrives, so the headline lost a
// line and the words moved. Here the font arrives at once, late, or never, at each width, and the headline keeps its
// lines and the words their place; in English and Albanian the size is the one it was. Each test sets its own
// window, so the spec runs at one width of the projects only (playwright.config.mjs). One window and one page load
// to a test.
import { test, expect } from "./fixtures.mjs";

const WIDTHS = [390, 768, 900, 901, 1024, 1280, 1366, 1440, 1920];
const FONT = "**/archivo-black-*.woff2";

// What the page reports as moved (layout shift), with the time of each and what moved, for a failing test's message.
const watchShifts = (page) => page.addInitScript(() => {
  window.__shifts = [];
  const name = (node) => (node ? `${node.nodeName.toLowerCase()}${typeof node.className === "string" && node.className ? `.${node.className.split(" ")[0]}` : ""}` : "?");
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      if (e.hadRecentInput) continue;
      window.__shifts.push({ value: e.value, at: e.startTime, moved: e.sources.map((s) => `${name(s.node)} ${Math.round(s.previousRect.x)},${Math.round(s.previousRect.y)} > ${Math.round(s.currentRect.x)},${Math.round(s.currentRect.y)}`).join("; ") });
    }
  }).observe({ type: "layout-shift", buffered: true });
});

const headline = (page) => page.evaluate(() => {
  const h = document.querySelector(".cosmos h1");
  const size = parseFloat(getComputedStyle(h).fontSize);
  const box = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10); };
  const stop = h.querySelector(".hero-stop").getBoundingClientRect();
  const last = h.querySelector(".hero-last").getBoundingClientRect();
  return {
    size: Math.round(size * 100) / 100,
    column: h.parentElement.getBoundingClientRect().width,
    lines: Math.round(h.getBoundingClientRect().height / (size * 0.88)),
    h1: box(h),
    copy: [".eyebrow", ".hero-copy", ".hero-search", ".hero-actions"].map((s) => box(document.querySelector(`.cosmos-copy ${s}`))),
    // The mark: its box in em, and that it ends the word it belongs to, on that word's line.
    stopEm: [Math.round(stop.width / size * 1000) / 1000, Math.round(stop.height / size * 1000) / 1000],
    stopOnWord: stop.right <= last.right + 0.5 && stop.left >= last.left && stop.top >= last.top - 0.5 && stop.bottom <= last.bottom + size * 0.3,
    font: document.fonts.check(`${size}px "Archivo Black"`),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
});

// The size the general rule gives: 12% of the column, between 34 and 108px.
const general = (column) => Math.round(Math.min(Math.max(34, column * 0.12), 108) * 100) / 100;

for (const width of WIDTHS) {
  for (const fonts of ["at once", "late", "never"]) {
    test(`German headline at ${width} px, display font ${fonts}: the same lines throughout, the words stay`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await watchShifts(page);
      // Late: the font file is held back until the headline has been looked at in the fallback, however slow the machine.
      let release;
      const held = new Promise((resolve) => { release = resolve; });
      if (fonts === "late") await page.route(FONT, async (route) => { await held; await route.continue(); });
      if (fonts === "never") await page.route(FONT, (route) => route.abort());
      await page.goto("/de/", { waitUntil: "domcontentloaded" });
      await page.locator(".cosmos h1").waitFor();
      let early = null;
      let seen = 0;
      if (fonts === "late") {
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
        early = await headline(page);
        seen = await page.evaluate(() => performance.now());
        release();
      }
      if (fonts !== "never") await page.waitForFunction(() => document.fonts.check('40px "Archivo Black"') && document.fonts.status === "loaded");
      else await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      const now = await headline(page);
      expect(now.font, "which font draws the headline").toBe(fonts !== "never");
      const twoColumns = width > 900;
      expect(now.lines, "MANAGEMENT / OHNE THEATER. beside the planets; THEATER. on its own line in one column").toBe(twoColumns ? 2 : 3);
      if (early) {
        expect(early.font, "seen before the font arrived").toBe(false);
        expect(early.lines).toBe(now.lines);
        expect(early.h1).toEqual(now.h1);
        expect(early.copy).toEqual(now.copy);
      }
      // About 1% smaller than the general size beside the planets, the general size in one column.
      const full = general(now.column);
      if (twoColumns) {
        expect(now.size).toBeLessThan(full);
        expect(now.size).toBeGreaterThanOrEqual(full * 0.98);
      } else expect(Math.abs(now.size - full)).toBeLessThanOrEqual(0.02);
      expect(now.stopOnWord, "the ring ends THEATER, on its line").toBe(true);
      expect(now.overflow).toBeLessThanOrEqual(0);
      // What moves when the font arrives, counted from the moment the headline was seen in the fallback: 0.036 to
      // 0.045 beside the planets before. What is left is the ring following its word, which is 3px narrower in
      // Archivo Black than in the fallback: at most 0.0001, in every language. Shifts before that moment are not the
      // font's: a half-parsed hero can be painted on a slow machine (#467), whatever the font does.
      if (fonts === "late") {
        const shifts = (await page.evaluate(() => window.__shifts)).filter((shift) => shift.at >= seen);
        expect(shifts.reduce((sum, shift) => sum + shift.value, 0), `layout shifts as the font arrives: ${JSON.stringify(shifts)}`).toBeLessThanOrEqual(0.001);
      }
    });
  }
}

for (const [lang, path, lines] of [["en", "/", 3], ["sq", "/sq/", 2]]) {
  test(`the headline keeps its size and its lines at every width, with and without the display font (${lang})`, async ({ page, browser, baseURL }) => {
    const without = await (await browser.newContext({ baseURL })).newPage();
    await without.route(FONT, (route) => route.abort());
    for (const [p, font] of [[page, true], [without, false]]) {
      await p.setViewportSize({ width: 1440, height: 900 });
      await p.goto(path);
      await p.evaluate(() => document.fonts.ready);
      for (const width of WIDTHS) {
        await p.setViewportSize({ width, height: 900 });
        const now = await headline(p);
        expect(now.font).toBe(font);
        expect(Math.abs(now.size - general(now.column)), `${now.size}px in a column of ${now.column} at ${width}`).toBeLessThanOrEqual(0.02);
        expect(now.lines, `lines at ${width}`).toBe(lines);
        expect(now.stopOnWord).toBe(true);
      }
    }
    await without.context().close();
  });
}

test("the mark of the headline has the same box, in em, in the three languages", async ({ page }) => {
  const marks = [];
  for (const path of ["/", "/de/", "/sq/"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    marks.push((await headline(page)).stopEm);
  }
  expect(marks[1]).toEqual(marks[0]);
  expect(marks[2]).toEqual(marks[0]);
});
