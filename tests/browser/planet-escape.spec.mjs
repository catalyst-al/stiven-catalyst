// Escape and the planet panels of the homepage when the focus is on no element (#466): after a tap on a planet in the
// canvas, or a click on an empty part of the page, the key was not heard and the panel stayed open. Here it closes
// the panel, the focus goes to the panel's chip and the page does not scroll; and the key stays with whatever else
// uses it: an element that has the focus outside the hero, the menu, the little menus under the places, the share
// planet. Inside the hero the key closes the panel from anywhere, as it did (its search field included). Escape from a chip and from
// inside a panel is in planet-panels.spec.mjs.
import { test, expect } from "./fixtures.mjs";
import { LOCALES, openPanel, findPlanets } from "./planet-panels.helpers.mjs";

const state = (page) => page.evaluate(() => ({
  open: document.querySelectorAll(".cosmos-family.is-open").length,
  expanded: document.querySelectorAll('.cosmos-chip[aria-expanded="true"]').length,
  focus: document.activeElement === document.body ? "body" : document.activeElement?.className || document.activeElement?.nodeName,
  focusFamily: document.activeElement?.dataset?.family || null,
  scroll: Math.round(scrollY),
}));
// A click on a part of the page that takes no focus: the paragraph under the headline.
const clickEmpty = async (page) => {
  await page.locator(".cosmos-copy .hero-copy").click({ position: { x: 4, y: 4 } });
  expect((await state(page)).focus).toBe("body");
};

for (const { lang, prefix } of LOCALES) {
  test(`Escape closes a panel opened by a tap on a planet, and the focus goes to its chip (${lang})`, async ({ page }) => {
    await page.addInitScript(() => { try { localStorage.setItem("sc-motion", "paused"); } catch { /* not this page */ } });
    await page.goto(`${prefix}/`);
    await expect(page.locator(".cosmos")).toHaveClass(/is-live/);
    await page.locator(".cosmos-anchor").scrollIntoViewIfNeeded();
    const found = await findPlanets(page);
    expect(found, "four planets under the pointer").toHaveLength(4);
    const planet = found[0];
    await page.mouse.click(planet.x, planet.y - planet.height * 0.4);
    const panel = await openPanel(page);
    const family = await panel.getAttribute("data-family-panel");
    const before = await state(page);
    expect(before.focus, "a tap on the canvas leaves the focus on no element").toBe("body");
    await page.keyboard.press("Escape");
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
    const after = await state(page);
    expect(after.expanded).toBe(0);
    expect(after.focusFamily, "the focus is on the chip of the panel that closed").toBe(family);
    expect(after.scroll, "the page has not scrolled").toBe(before.scroll);
    // From the chip the keyboard goes on as before: Enter opens the panel again, Escape closes it.
    await page.keyboard.press("Enter");
    await openPanel(page);
    await page.keyboard.press("Escape");
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
    expect((await state(page)).focusFamily).toBe(family);
  });

  test(`Escape closes a panel after a click on an empty part of the page, without scrolling (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/`);
    await expect(page.locator(".cosmos")).toHaveClass(/is-live/);
    const chip = page.locator(".cosmos-chip").nth(2);
    const family = await chip.getAttribute("data-family");
    await chip.click();
    await openPanel(page);
    // Back at the top of the page, where on a phone the chips are out of sight.
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await clickEmpty(page);
    const before = await state(page);
    expect(before.open).toBe(1);
    await page.keyboard.press("Escape");
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
    const after = await state(page);
    expect(after.expanded).toBe(0);
    expect(after.focusFamily).toBe(family);
    expect(after.scroll, "the page has not scrolled to the chip").toBe(before.scroll);
    // With no panel open the key does nothing here.
    await clickEmpty(page);
    await page.keyboard.press("Escape");
    expect((await state(page)).focus).toBe("body");
  });

  test(`Escape stays with a focused element, the menu, a little menu and the share planet while a panel is open (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/`);
    await expect(page.locator(".cosmos")).toHaveClass(/is-live/);
    await page.locator(".cosmos-chip").first().click();
    await openPanel(page);
    const stillOpen = async (why) => expect((await state(page)).open, why).toBe(1);

    // The focus on an element outside the hero (the logo in the header): the key is not the panel's.
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.locator(".site-header a").first().focus();
    expect((await state(page)).focus).not.toBe("body");
    await page.keyboard.press("Escape");
    await stillOpen("Escape with the focus on a link of the header");

    const menuButton = page.locator("[data-menu-toggle]");
    if (await menuButton.isVisible()) {
      // The menu of a narrow screen: Escape closes the menu, and only the menu.
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await menuButton.click();
      await expect(page.locator("[data-mobile-panel]")).toHaveAttribute("data-open", "true");
      await page.evaluate(() => document.activeElement.blur());
      await page.keyboard.press("Escape");
      await expect(page.locator("[data-mobile-panel]")).toHaveAttribute("data-open", "false");
      await stillOpen("Escape with the menu open");
    } else {
      // A little menu under a place, opened by the pointer with the focus on no element: Escape puts it away, and
      // only it; the next Escape, with the pointer gone, closes the panel.
      await clickEmpty(page);
      const place = page.locator(".main-nav .nav-item:has(.nav-menu)").first();
      await place.hover();
      await expect(place.locator(".nav-menu")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(place).toHaveClass(/is-dismissed/);
      await stillOpen("Escape with a little menu open");
      await page.mouse.move(5, 400);
    }

    // The share planet: Escape closes it, and only it.
    const share = page.locator("[data-share-orbit]");
    await page.evaluate(() => scrollTo({ top: innerHeight, behavior: "instant" }));
    await expect(share).not.toHaveClass(/is-resting/);
    await share.locator("[data-share-toggle]").click();
    await expect(share).toHaveClass(/is-open/);
    await page.evaluate(() => document.activeElement.blur());
    await page.keyboard.press("Escape");
    await expect(share).not.toHaveClass(/is-open/);
    await stillOpen("Escape with the share planet open");

    // Nothing else open and the focus on no element: now the key closes the panel.
    await page.evaluate(() => { document.activeElement.blur(); scrollTo({ top: 0, behavior: "instant" }); });
    await clickEmpty(page);
    await page.keyboard.press("Escape");
    await expect(page.locator(".cosmos-family.is-open")).toHaveCount(0);
  });
}
