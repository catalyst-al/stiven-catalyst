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
      // Tab from Tools walks down its little menu to the CV, its last line; Enter follows it.
      await page.locator(`.main-nav > .nav-item > a[href="${prefix}/tools.html"]`).focus();
      await expect(page.locator(`.nav-menu-link[href="${prefix}/tools.html"]`)).toBeVisible();
      for (let step = 0; step < 8 && await page.evaluate(() => document.activeElement.getAttribute("href")) !== `${prefix}/cv.html`; step += 1) await page.keyboard.press("Tab");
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

  test(`menu at 360 and 1024 px: nothing is wider than the screen (${lang})`, async ({ page }) => {
    for (const [width, height] of [[360, 740], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      for (const path of ["/", "/library.html", "/tools.html", "/about.html"]) {
        await page.goto(`${prefix}${path}`);
        if (width <= 900) await page.locator("[data-menu-toggle]").click();
        else {
          await page.locator(".main-nav > .nav-item > a").last().focus();
          const tops = await page.locator(".main-nav > a, .main-nav > .nav-item > a").evaluateAll((list) => list.map((a) => Math.round(a.getBoundingClientRect().top)));
          expect(new Set(tops).size, `${path}: one line at ${width}`).toBe(1);
          expect(await page.evaluate(() => document.querySelector(".main-nav").getBoundingClientRect().right <= document.querySelector(".header-actions").getBoundingClientRect().left), `${path}: clear of the controls at ${width}`).toBe(true);
        }
        expect(await overflow(page), `${path} at ${width}`).toBeLessThanOrEqual(0);
      }
    }
  });
}
