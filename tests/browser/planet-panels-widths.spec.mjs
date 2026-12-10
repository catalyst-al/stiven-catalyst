// The planet panels of the homepage at the widths between the projects' own and at short and tall windows, then
// without scripts and in a browser that does not know :has() (#462). Each test sets its own window, so the spec runs
// at one width of the projects only (playwright.config.mjs), once per theme. One window and one language to a test.
import { test, expect } from "./fixtures.mjs";
import { LOCALES, geometry, COPY, gaps, openPanel } from "./planet-panels.helpers.mjs";

// 900 and 901 are the two sides of the one-column layout; 620 and 650 high are short desktop windows, where the words
// are taller than the planets; 1300 is a tall one.
const WINDOWS = [[900, 900], [901, 900], [1024, 900], [1280, 900], [1366, 650], [1440, 620], [1280, 1300]];

for (const { lang, prefix } of LOCALES) {
  for (const [width, height] of WINDOWS) {
    test(`planet panels at ${width} × ${height}: the words stay, the panel keeps its place and width (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(`${prefix}/`);
      const chips = page.locator(".cosmos-chip");
      const closed = await geometry(page);
      expect(Math.abs(closed.copy[0] - closed.system[0]) > 1, "two columns above 900 px, one below").toBe(width > 900);
      for (let i = 0; i < 4; i += 1) {
        await chips.nth(i).click();
        await openPanel(page);
        const open = await geometry(page);
        for (const part of [...COPY, "anchor", "chips"]) expect(open[part], `${part} with panel ${i + 1} open`).toEqual(closed[part]);
        const g = gaps(open);
        expect(Math.abs(g.underRow - 14), `panel ${i + 1} is 14px under the row of the words and the planets (${g.underRow})`).toBeLessThanOrEqual(1);
        expect(Math.abs(g.toShelf - g.heroGap), `the shelf is one gap under panel ${i + 1} (${g.toShelf} for ${g.heroGap})`).toBeLessThanOrEqual(1.5);
        expect(Math.abs(g.panelCentre - g.systemCentre), `panel ${i + 1} is centred under the planets`).toBeLessThanOrEqual(1);
        expect(g.panelWidth).toBe(Math.min(540, open.system[2]));
        expect(open.overflow).toBeLessThanOrEqual(0);
      }
      await chips.nth(3).click();
      await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
      expect(await geometry(page)).toEqual(closed);
    });
  }

  for (const [width, height] of [[1440, 900], [390, 844]]) {
    test(`planet panels without scripts at ${width} px: the four panels can be read and their links used (${lang})`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, viewport: { width, height }, javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(`${prefix}/`);
      const panels = page.locator(".cosmos-family");
      await expect(panels).toHaveCount(4);
      for (const panel of await panels.all()) await expect(panel).toBeVisible();
      // Every link of every panel, looked at in the page in one go: it has a size and an address, and brought to the
      // middle of the window nothing lies over it.
      const links = await page.evaluate(() => [...document.querySelectorAll(".cosmos-family")].map((panel) => ({
        head: Boolean(panel.querySelector(".cosmos-family-head")?.getClientRects().length),
        links: [...panel.querySelectorAll("a")].map((a) => {
          a.scrollIntoView({ block: "center", behavior: "instant" });
          const r = a.getBoundingClientRect();
          return { href: a.getAttribute("href"), shown: r.width > 0 && r.height > 0 && getComputedStyle(a).visibility === "visible", free: document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("a") === a };
        }),
      })));
      expect(links).toHaveLength(4);
      for (const panel of links) {
        expect(panel.head).toBe(true);
        expect(panel.links.length, "tools and the way to the planet").toBeGreaterThanOrEqual(2);
        for (const link of panel.links) expect(link, `the link to ${link.href}`).toEqual({ href: expect.stringMatching(/^\//), shown: true, free: true });
      }
      // One under the other, under the planets, none over another or over the shelf; the words stay beside the planets.
      const g = await page.evaluate(() => {
        const box = (element) => { const r = element.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width, r.height]; };
        return { panels: [...document.querySelectorAll(".cosmos-family")].map(box), copy: box(document.querySelector(".cosmos-copy")), system: box(document.querySelector(".cosmos-system")),
          shelf: box(document.querySelector(".hero-shelf")), overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      const bottom = (b) => b[1] + b[3];
      expect(g.panels[0][1]).toBeGreaterThanOrEqual(bottom(g.system));
      for (let i = 1; i < 4; i += 1) expect(g.panels[i][1]).toBeGreaterThanOrEqual(bottom(g.panels[i - 1]));
      expect(g.shelf[1]).toBeGreaterThanOrEqual(bottom(g.panels[3]));
      expect(bottom(g.copy), "the words end before the panels begin").toBeLessThanOrEqual(g.panels[0][1]);
      expect(g.overflow).toBeLessThanOrEqual(0);
      // A link of a panel leads to its page.
      const first = panels.first().locator("ul a").first();
      const href = await first.getAttribute("href");
      await first.click();
      await page.waitForURL(`**${href}`);
      await context.close();
    });
  }

  test(`planet panels where :has() is not known: an empty row at most, nothing missing, nothing moved (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${prefix}/`);
    const withRule = await geometry(page);
    // Such a browser drops the whole rule; here it is taken out of the stylesheet.
    const removed = await page.evaluate(() => {
      let count = 0;
      for (const sheet of document.styleSheets) {
        const walk = (owner) => { for (let i = owner.cssRules.length - 1; i >= 0; i -= 1) { const rule = owner.cssRules[i]; if (rule.selectorText?.includes(".cosmos-panels") && rule.selectorText.includes(":has(")) { owner.deleteRule(i); count += 1; } else if (rule.cssRules) walk(rule); } };
        walk(sheet);
      }
      return count;
    });
    expect(removed).toBe(1);
    const closed = await geometry(page);
    // Closed: the words and the planets are where they are with the rule; only the shelf is lower, by less than a gap.
    for (const part of [...COPY, "anchor", "chips"]) expect(closed[part], `${part} without the rule`).toEqual(withRule[part]);
    expect(closed.shelf[1] - withRule.shelf[1]).toBeGreaterThanOrEqual(0);
    expect(closed.shelf[1] - withRule.shelf[1]).toBeLessThanOrEqual(withRule.heroGap);
    // Open: every panel is there with its links, and the words have not moved.
    const chips = page.locator(".cosmos-chip");
    for (let i = 0; i < 4; i += 1) {
      await chips.nth(i).click();
      const panel = await openPanel(page);
      await expect(chips.nth(i)).toHaveAttribute("aria-expanded", "true");
      await expect(panel.locator("ul a").first()).toBeVisible();
      const open = await geometry(page);
      for (const part of COPY) expect(open[part], `${part} with panel ${i + 1} open`).toEqual(closed[part]);
      expect(Math.abs(gaps(open).underRow - 14)).toBeLessThanOrEqual(1);
      expect(open.overflow).toBeLessThanOrEqual(0);
    }
    await page.keyboard.press("Escape");
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
    expect(await geometry(page)).toEqual(closed);
  });
}
