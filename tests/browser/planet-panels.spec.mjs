// The panels of the four planets on the homepage (partials/cosmos-hero.njk) have a row of their own under the system:
// opening, changing or closing one leaves the words beside the planets where they are (#462). Here at the width of
// each project, by the pointer, the keyboard and a tap on a planet and on a moon, with the motion playing and stopped;
// the widths between, the heights, the page without scripts and a browser without :has() are in
// planet-panels-widths.spec.mjs.
import { test, expect, expectTheme } from "./fixtures.mjs";
import { LOCALES, geometry, COPY, gaps, openPanel } from "./planet-panels.helpers.mjs";

for (const { lang, prefix } of LOCALES) {
  test(`planet panels: the words stay where they are as panels open, change and close (${lang})`, async ({ page, theme }) => {
    await page.goto(`${prefix}/`);
    await expectTheme(page, theme);
    const chips = page.locator(".cosmos-chip");
    await expect(chips).toHaveCount(4);
    const closed = await geometry(page);
    expect(closed.panel, "no panel is open at first").toBeNull();
    for (let i = 0; i < 4; i += 1) {
      await chips.nth(i).click();
      const panel = await openPanel(page);
      // One panel, the one of this chip, and the chip says so.
      expect(await chips.evaluateAll((list) => list.map((chip) => chip.getAttribute("aria-expanded")))).toEqual([0, 1, 2, 3].map((n) => String(n === i)));
      expect(await panel.getAttribute("id")).toBe(await chips.nth(i).getAttribute("aria-controls"));
      await expect(page.locator(".cosmos-family.is-open")).toHaveCount(1);
      await expect(panel.locator("ul a").first()).toBeVisible();
      const open = await geometry(page);
      for (const part of [...COPY, "anchor", "chips"]) expect(open[part], `${part} with panel ${i + 1} open`).toEqual(closed[part]);
      // Under the chips and above the shelf as before, as wide as before, and centred under the planets.
      const g = gaps(open);
      expect(Math.abs(g.underRow - 14), `panel ${i + 1} is 14px under the row of the planets (${g.underRow})`).toBeLessThanOrEqual(1);
      expect(Math.abs(g.toShelf - g.heroGap), `the shelf is one gap under panel ${i + 1} (${g.toShelf} for ${g.heroGap})`).toBeLessThanOrEqual(1.5);
      expect(Math.abs(g.panelCentre - g.systemCentre), `panel ${i + 1} is centred under the planets`).toBeLessThanOrEqual(1);
      expect(g.panelWidth).toBeLessThanOrEqual(540);
      expect(open.overflow).toBeLessThanOrEqual(0);
    }
    // The same chip again closes it, and everything is where it was at first.
    await chips.nth(3).click();
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
    await expect(chips.nth(3)).toHaveAttribute("aria-expanded", "false");
    expect(await geometry(page)).toEqual(closed);
  });

  test(`planet panels: by the keyboard, into the panel, and Escape gives the chip the focus back (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/`);
    const chips = page.locator(".cosmos-chip");
    const closed = await geometry(page);
    // From the switch of the motion, Tab reaches the first chip; Enter opens its planet.
    await page.locator(".cosmos-pause").focus();
    await page.keyboard.press("Tab");
    await expect(chips.first()).toBeFocused();
    await page.keyboard.press("Enter");
    const panel = await openPanel(page);
    await expect(chips.first()).toHaveAttribute("aria-expanded", "true");
    // Past the other three chips, Tab is in the panel, at its first tool, and goes on to the second.
    for (let i = 1; i < 4; i += 1) { await page.keyboard.press("Tab"); await expect(chips.nth(i)).toBeFocused(); }
    await page.keyboard.press("Tab");
    await expect(panel.locator("ul a").first()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(panel.locator("ul a").nth(1)).toBeFocused();
    const open = await geometry(page);
    for (const part of COPY) expect(open[part], `${part} with the panel open`).toEqual(closed[part]);
    // Escape, from inside the panel: closed, and the focus is on its chip, from where Tab goes on as before.
    await page.keyboard.press("Escape");
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
    await expect(chips.first()).toBeFocused();
    await expect(chips.first()).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Tab");
    await expect(chips.nth(1)).toBeFocused();
    // Space opens the second; the first link of its panel leads to a page.
    await page.keyboard.press("Space");
    const second = await openPanel(page);
    expect(await second.getAttribute("id")).toBe(await chips.nth(1).getAttribute("aria-controls"));
    const href = await second.locator("ul a").first().getAttribute("href");
    await second.locator("ul a").first().focus();
    await page.keyboard.press("Enter");
    await page.waitForURL(`**${href}`);
  });

  test(`planet panels: a tap on a planet opens its panel, a tap on a moon opens its tool (${lang})`, async ({ page }) => {
    // The motion stopped, so that the planets and their moons wait where they are, the same after every load.
    await page.addInitScript(() => { try { localStorage.setItem("sc-motion", "paused"); } catch { /* not this page */ } });
    const home = async () => {
      await page.goto(`${prefix}/`);
      await expect(page.locator(".cosmos")).toHaveClass(/is-live/);
      await page.locator(".cosmos-anchor").scrollIntoViewIfNeeded();
    };
    await home();
    const closed = await geometry(page);
    const tools = await page.locator(".cosmos-family ul a").evaluateAll((list) => list.map((a) => a.href));
    // Where the pointer turns into a hand: gathered by moving the real pointer across the system.
    await page.evaluate(() => {
      const root = document.querySelector("[data-cosmos]");
      window.__points = [];
      root.addEventListener("pointermove", (event) => { if (root.classList.contains("is-pointing")) window.__points.push([event.clientX, event.clientY]); });
    });
    const box = await page.locator(".cosmos-anchor").boundingBox();
    // The planets are smaller on a phone, so the steps are too.
    const step = box.width < 420 ? 20 : 36;
    for (let y = box.y + 8; y < box.y + box.height - 8; y += step) for (let x = box.x + 8; x < box.x + box.width - 8; x += step) await page.mouse.move(x, y);
    const points = await page.evaluate(() => window.__points);
    expect(points.length, "the pointer finds planets and moons").toBeGreaterThan(1);
    // Tapped one by one, each from the page as it first is, until a planet has opened its panel and a moon its tool.
    let planet = "";
    let moon = "";
    for (const [x, y] of points) {
      if (planet && moon) break;
      const here = page.url();
      await page.mouse.click(x, y);
      await page.waitForTimeout(150);
      if (page.url() !== here) {
        moon = moon || page.url();
        await home();
      } else if (await page.locator('.cosmos-chip[aria-expanded="true"]').count()) {
        if (!planet) {
          const panel = await openPanel(page);
          planet = await panel.getAttribute("id");
          expect(await page.locator('.cosmos-chip[aria-expanded="true"]').getAttribute("aria-controls")).toBe(planet);
          const open = await geometry(page);
          for (const part of COPY) expect(open[part], `${part} after the tap on the planet`).toEqual(closed[part]);
        }
        await home();
      }
    }
    expect(planet, "a tap on a planet opens its panel").toMatch(/^family-/);
    expect(tools, `a tap on a moon opens one of the tools of the planets (${moon})`).toContain(moon);
  });

  test(`planet panels: nothing of the words moves while a panel rises, with the motion playing or stopped (${lang})`, async ({ page }) => {
    for (const motion of ["on", "paused"]) {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.addInitScript((value) => { try { localStorage.setItem("sc-motion", value); } catch { /* not this page */ } }, motion);
      await page.goto(`${prefix}/`);
      await expect(page.locator(".cosmos")).toHaveClass(/is-live/);
      expect(await page.evaluate(() => document.documentElement.dataset.motion || "playing")).toBe(motion === "paused" ? "paused" : "playing");
      // The top of every part of the words, frame by frame, from before the tap until the panel has risen.
      await page.evaluate(() => {
        window.__tops = new Set();
        const parts = [".cosmos-copy .eyebrow", ".cosmos-copy h1", ".hero-search", ".cosmos-copy .hero-actions"].map((s) => document.querySelector(s));
        const until = performance.now() + 900;
        const look = () => { window.__tops.add(parts.map((part) => Math.round((part.getBoundingClientRect().top + scrollY) * 10) / 10).join(" ")); if (performance.now() < until) requestAnimationFrame(look); else window.__looked = true; };
        look();
      });
      await page.locator(".cosmos-chip").nth(2).click();
      await openPanel(page);
      await page.waitForFunction(() => window.__looked === true);
      expect(await page.evaluate(() => [...window.__tops]), `one place for the words throughout (motion ${motion})`).toHaveLength(1);
    }
  });
}
