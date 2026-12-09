// The menu (layouts/base.njk) in English, German and Albanian: four places, the brand as the way home, what left the
// first row one step under its place, by pointer, by keyboard and in the phone menu, with the controls beside it.
import { test, expect, expectTheme, expectAccessible, untilSettled } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "" },
  { lang: "de", prefix: "/de" },
  { lang: "sq", prefix: "/sq" },
];
const PLACES = ["start", "library", "tools", "about"];
const UNDER = { library: ["writing", "publications", "downloads"], tools: ["cv"], about: ["projects", "contact"] };
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const { lang, prefix } of LOCALES) {
  test(`menu: four places, the brand leads home, and every destination is one step away (${lang})`, async ({ page, theme }) => {
    await page.goto(`${prefix}/insights.html`);
    await expectTheme(page, theme);
    const wide = page.viewportSize().width > 900;
    await expect(page.locator(".site-header .brand")).toHaveAttribute("href", `${prefix}/`);
    for (const control of [".shelf-link", `.header-actions a[href="${prefix}/search.html"]`, "[data-theme-toggle]"]) await expect(page.locator(control)).toBeVisible();
    if (wide) {
      const top = page.locator(".main-nav > a, .main-nav > .nav-item > a");
      expect(await top.evaluateAll((list) => list.map((a) => a.getAttribute("href")))).toEqual(PLACES.map((name) => `${prefix}/${name}.html`));
      for (const link of await top.all()) await expect(link).toBeVisible();
      // One line, and the menu does not reach the controls beside it.
      const boxes = await top.evaluateAll((list) => list.map((a) => a.getBoundingClientRect().top));
      expect(new Set(boxes.map(Math.round)).size).toBe(1);
      expect(await page.evaluate(() => document.querySelector(".main-nav").getBoundingClientRect().right <= document.querySelector(".header-actions").getBoundingClientRect().left)).toBe(true);
      // On an essay list Library is the place, with Writing lit under it.
      await expect(page.locator(".main-nav > .nav-item > a[aria-current='page']")).toHaveAttribute("href", `${prefix}/library.html`);
      await expect(page.locator(".lang-switch").first()).toBeVisible();
      // By keyboard: focus on a place opens what is under it, and each line there can be reached and followed.
      for (const [place, inner] of Object.entries(UNDER)) {
        const item = page.locator(`.main-nav > .nav-item:has(> a[href="${prefix}/${place}.html"])`);
        await item.locator("> a").focus();
        for (const name of inner) await expect(item.locator(`.nav-menu-link[href="${prefix}/${name}.html"]`)).toBeVisible();
      }
      await expect(page.locator(`.nav-menu-link[href="${prefix}/writing.html"]`)).toHaveAttribute("aria-current", "page");
      await expectAccessible(page);
      // Tab from Tools walks down its little menu to the CV, its last line, with no wait for the menu to appear: its
      // lines can take the focus the moment the place has it. Enter follows the line.
      await page.locator(`.main-nav > .nav-item > a[href="${prefix}/tools.html"]`).focus();
      await page.keyboard.press("Tab");
      await expect(page.locator(`.nav-menu-link[href="${prefix}/tools.html"]`)).toBeFocused();
      for (let step = 0; step < 5; step += 1) await page.keyboard.press("Tab");
      await expect(page.locator(`.nav-menu-link[href="${prefix}/cv.html"]`)).toBeFocused();
      // Escape with the focus on a line of the menu: the menu closes and the focus is on its place, Tools, put there
      // by the page (the test sets no focus from here on).
      const place = (name) => page.locator(`.main-nav > .nav-item > a[href="${prefix}/${name}.html"]`);
      await page.keyboard.press("Escape");
      await expect(page.locator(`.nav-menu-link[href="${prefix}/cv.html"]`)).toBeHidden();
      await expect(place("tools")).toBeFocused();
      // Tab goes on to the next place, past the lines that are put away; its own menu opens.
      await page.keyboard.press("Tab");
      await expect(place("about")).toBeFocused();
      await expect(page.locator(`.nav-menu-link[href="${prefix}/contact.html"]`)).toBeVisible();
      // Escape on a place itself keeps the focus there. Shift+Tab then goes back to Tools, the place before it (a
      // closed menu is not walked through), and its menu, put away a moment ago, is there again.
      await page.keyboard.press("Escape");
      await expect(page.locator(`.nav-menu-link[href="${prefix}/contact.html"]`)).toBeHidden();
      await expect(place("about")).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      await expect(place("tools")).toBeFocused();
      await expect(page.locator(`.nav-menu-link[href="${prefix}/cv.html"]`)).toBeVisible();
      await page.keyboard.press("Shift+Tab");
      await expect(place("library")).toBeFocused();
      // Forward again: down the lines under Library, on to Tools, and down its lines to the CV.
      for (let step = 0; step < 4; step += 1) await page.keyboard.press("Tab");
      await expect(page.locator(`.nav-menu-link[href="${prefix}/downloads.html"]`)).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(place("tools")).toBeFocused();
      for (let step = 0; step < 6; step += 1) await page.keyboard.press("Tab");
      await expect(page.locator(`.nav-menu-link[href="${prefix}/cv.html"]`)).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`${prefix}/cv\\.html$`));
      await expect(page.locator(".main-nav > .nav-item > a[aria-current='page']")).toHaveAttribute("href", `${prefix}/tools.html`);
    } else {
      await expect(page.locator(".main-nav")).toBeHidden();
      const button = page.locator("[data-menu-toggle]");
      await button.click();
      await expect(button).toHaveAttribute("aria-expanded", "true");
      const panel = page.locator("[data-mobile-panel]");
      expect(await panel.locator("> a").evaluateAll((list) => list.map((a) => a.getAttribute("href")))).toEqual(PLACES.map((name) => `${prefix}/${name}.html`));
      for (const name of Object.values(UNDER).flat()) await expect(panel.locator(`.mobile-sub a[href="${prefix}/${name}.html"]`)).toBeVisible();
      // The languages are in the header on a tablet and inside the menu on a phone: one of the two shows.
      await expect(page.locator(".site-header .lang-switch:visible")).toHaveCount(1);
      // The whole menu fits the screen without scrolling sideways, and its last line is within reach.
      expect(await overflow(page)).toBeLessThanOrEqual(0);
      await untilSettled(panel.locator(".mobile-sub").last());
      await expect(panel.locator(".mobile-sub").last()).toHaveCSS("opacity", "1");
      const last = await panel.locator(".mobile-sub").last().boundingBox();
      expect(last.y + last.height).toBeLessThanOrEqual(page.viewportSize().height);
      await expectAccessible(page);
      await panel.locator(`.mobile-sub a[href="${prefix}/publications.html"]`).click();
      await expect(page).toHaveURL(new RegExp(`${prefix}/publications\\.html$`));
    }
    // The brand is the way home, where no place is marked.
    await page.locator(".site-header .brand").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/$`));
    await expect(page.locator(".main-nav [aria-current='page']")).toHaveCount(0);
  });

  // One test for each width, so each has its own time: four pages are loaded in it, not twenty-four.
  for (const [width, height] of [[360, 740], [900, 768], [901, 768], [920, 768], [980, 768], [1024, 768]]) {
    test(`menu at ${width} px: the right menu for the width, nothing wider than the screen (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const path of ["/", "/library.html", "/tools.html", "/about.html"]) {
        await page.goto(`${prefix}${path}`);
        if (width <= 900) {
          await expect(page.locator(".main-nav")).toBeHidden();
          await page.locator("[data-menu-toggle]").click();
          await expect(page.locator(`[data-mobile-panel] > a[href="${prefix}/library.html"]`)).toBeVisible();
        } else {
          await expect(page.locator("[data-menu-toggle]")).toBeHidden();
          for (const link of await page.locator(".main-nav > a, .main-nav > .nav-item > a").all()) await expect(link).toBeVisible();
          expect(await page.evaluate(() => { const brand = document.querySelector(".site-header .brand").getBoundingClientRect(); return brand.right <= document.querySelector(".main-nav").getBoundingClientRect().left && brand.width > 0; }), `${path}: clear of the brand at ${width}`).toBe(true);
          expect(await page.locator(".header-actions > *:visible").evaluateAll((list) => list.every((el) => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })), `${path}: the controls inside the screen at ${width}`).toBe(true);
          await page.locator(".main-nav > .nav-item > a").last().focus();
          const tops = await page.locator(".main-nav > a, .main-nav > .nav-item > a").evaluateAll((list) => list.map((a) => Math.round(a.getBoundingClientRect().top)));
          expect(new Set(tops).size, `${path}: one line at ${width}`).toBe(1);
          expect(await page.evaluate(() => document.querySelector(".main-nav").getBoundingClientRect().right <= document.querySelector(".header-actions").getBoundingClientRect().left), `${path}: clear of the controls at ${width}`).toBe(true);
        }
        expect(await overflow(page), `${path} at ${width}`).toBeLessThanOrEqual(0);
      }
    });
  }

  test(`menu: Contact lights About, the light card is solid, and a tablet without hover opens a place by a tap (${lang})`, async ({ page, browser, theme, baseURL }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(`${prefix}/contact.html`);
    await expect(page.locator(".main-nav > .nav-item > a[aria-current='page']")).toHaveAttribute("href", `${prefix}/about.html`);
    await expect(page.locator(".nav-menu-link[aria-current='page']")).toHaveAttribute("href", `${prefix}/contact.html`);
    // Two menus at once, one under the pointer and one with the focus: Escape puts both away.
    await page.locator(`.main-nav > .nav-item > a[href="${prefix}/library.html"]`).hover();
    await page.locator(`.main-nav > .nav-item > a[href="${prefix}/tools.html"]`).focus();
    await expect(page.locator(`.nav-menu-link[href="${prefix}/writing.html"]`)).toBeVisible();
    await expect(page.locator(`.nav-menu-link[href="${prefix}/cv.html"]`)).toBeVisible();
    // In the light theme nothing behind the card shows through it.
    if (theme === "light") expect(await page.locator(".nav-menu-inner").first().evaluate((card) => getComputedStyle(card).backgroundColor)).toMatch(/^rgb\(/);
    await page.keyboard.press("Escape");
    await expect(page.locator(`.nav-menu-link[href="${prefix}/writing.html"]`)).toBeHidden();
    await expect(page.locator(`.nav-menu-link[href="${prefix}/cv.html"]`)).toBeHidden();
    // A tablet in landscape, touch only: the first tap on a place opens what is under it instead of leaving the
    // page, each line there answers a tap, and a tap elsewhere closes it.
    const tablet = await browser.newContext({ baseURL, viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true, colorScheme: theme });
    const touch = await tablet.newPage();
    await touch.goto(`${prefix}/about.html`);
    expect(await touch.evaluate(() => matchMedia("(hover: none)").matches)).toBe(true);
    await expect(touch.locator(".main-nav")).toBeVisible();
    for (const [place, inner] of Object.entries(UNDER)) {
      await touch.locator(`.main-nav > .nav-item > a[href="${prefix}/${place}.html"]`).tap();
      await expect(touch).toHaveURL(new RegExp(`${prefix}/about\\.html$`));
      for (const name of [place, ...inner]) await expect(touch.locator(`.nav-menu-link[href="${prefix}/${name}.html"]`)).toBeVisible();
      for (const [other, lines] of Object.entries(UNDER)) if (other !== place) await expect(touch.locator(`.nav-menu-link[href="${prefix}/${lines[0]}.html"]`)).toBeHidden();
    }
    await touch.locator("main h1").first().tap();
    await expect(touch.locator(`.nav-menu-link[href="${prefix}/contact.html"]`)).toBeHidden();
    await touch.locator(`.main-nav > .nav-item > a[href="${prefix}/library.html"]`).tap();
    await touch.locator(`.nav-menu-link[href="${prefix}/writing.html"]`).tap();
    await expect(touch).toHaveURL(new RegExp(`${prefix}/writing\\.html$`));
    await touch.locator(`.main-nav > .nav-item > a[href="${prefix}/tools.html"]`).tap();
    await touch.locator(`.nav-menu-link[href="${prefix}/cv.html"]`).tap();
    await expect(touch).toHaveURL(new RegExp(`${prefix}/cv\\.html$`));
    // A second tap on the open place goes to the place itself.
    await touch.locator(`.main-nav > .nav-item > a[href="${prefix}/library.html"]`).tap();
    await touch.locator(`.main-nav > .nav-item > a[href="${prefix}/library.html"]`).tap();
    await expect(touch).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
    await tablet.close();
  });
}
