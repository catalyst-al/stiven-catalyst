// The keyboard through the menu (#472): going from one line under a place to the next, the menu stays where it is,
// with motion and without, so the focus never has nowhere to land. One step of Tab is one line, forward and back.
import { test, expect } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "" },
  { lang: "de", prefix: "/de" },
  { lang: "sq", prefix: "/sq" },
];
// The order of the keyboard through the menu is the order of its links in the page: each place, then every line
// under it. "held" says the link is inside a place that the script has marked as holding the focus.
const order = (page) => page.locator(".main-nav a").evaluateAll((list) => list.map((a) => ({
  stop: `${a.getAttribute("href")}|${a.closest(".nav-item") ? "held" : "free"}`,
  place: a.parentElement.matches(".main-nav, .main-nav > .nav-item"),
  last: a.closest(".nav-item") === list[list.length - 1].closest(".nav-item"),
})));
const where = (page) => page.evaluate(() => {
  const at = document.activeElement;
  if (!at || at === document.body) return "nowhere";
  const item = at.closest(".main-nav .nav-item");
  return `${at.getAttribute("href") || at.tagName}|${item && item.classList.contains("is-within") ? "held" : "free"}`;
});

for (const { lang, prefix } of LOCALES) {
  for (const motion of ["reduce", "no-preference"]) {
    test(`menu by keyboard, motion ${motion}: every Tab lands on the next line, forward and back (${lang})`, async ({ page }) => {
      // The narrow projects have the phone menu; there the same walk is made on a tablet in landscape.
      if (page.viewportSize().width <= 900) await page.setViewportSize({ width: 1024, height: 768 });
      await page.emulateMedia({ reducedMotion: motion });
      await page.goto(`${prefix}/about.html`);
      const href = (name) => `${prefix}/${name}.html`;
      await page.locator(".site-header .brand").focus();
      const links = await order(page);
      const expected = links.map((link) => link.stop);
      // Four places; three of them with lines under them, and the lines that left the first row among those.
      expect(expected.length).toBeGreaterThan(12);
      for (const name of ["writing", "publications", "downloads", "cv", "projects", "contact"]) expect(expected).toContain(`${href(name)}|held`);
      const forward = [];
      for (let step = 0; step < expected.length; step += 1) { await page.keyboard.press("Tab"); forward.push(await where(page)); }
      expect(forward).toEqual(expected);
      // Only the place with the focus is marked, and its lines are there to be seen.
      expect(await page.locator(".main-nav .nav-item.is-within").count()).toBe(1);
      await expect(page.locator(`.nav-menu-link[href="${href("contact")}"]`)).toBeVisible();
      await expect(page.locator(`.nav-menu-link[href="${href("cv")}"]`)).toBeHidden();
      // And back: line by line through the open menu, then from place to place (a closed menu is not in the way),
      // to the first place. No step leaves the focus nowhere.
      const way = links.slice(0, -1).reverse().filter((link) => link.last || link.place).map((link) => link.stop);
      const back = [];
      for (let step = 0; step < way.length; step += 1) { await page.keyboard.press("Shift+Tab"); back.push(await where(page)); }
      expect(back).toEqual(way);
      expect(await page.locator(".main-nav .nav-item.is-within").count()).toBe(0);
      await expect(page.locator(`.nav-menu-link[href="${href("writing")}"]`)).toBeHidden();
    });

    test(`menu by keyboard, motion ${motion}: Escape puts the menu away and keeps the place, Enter follows a line (${lang})`, async ({ page }) => {
      // The narrow projects have the phone menu; there the same walk is made on a tablet in landscape.
      if (page.viewportSize().width <= 900) await page.setViewportSize({ width: 1024, height: 768 });
      await page.emulateMedia({ reducedMotion: motion });
      await page.goto(`${prefix}/about.html`);
      const href = (name) => `${prefix}/${name}.html`;
      const library = page.locator(`.main-nav > .nav-item > a[href="${href("library")}"]`);
      await library.focus();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await expect(page.locator(`.nav-menu-link[href="${href("writing")}"]`)).toBeFocused();
      await page.keyboard.press("Escape");
      // The focus is back on the place, its menu is away although the place still holds the focus.
      await expect(library).toBeFocused();
      await expect(page.locator(`.nav-menu-link[href="${href("writing")}"]`)).toBeHidden();
      // From there the keyboard goes on to the next place and back, and the menu put away comes again on return.
      await page.keyboard.press("Tab");
      await expect(page.locator(`.main-nav > .nav-item > a[href="${href("tools")}"]`)).toBeFocused();
      await expect(page.locator(`.nav-menu-link[href="${href("cv")}"]`)).toBeVisible();
      await page.keyboard.press("Shift+Tab");
      await expect(library).toBeFocused();
      await expect(page.locator(`.nav-menu-link[href="${href("writing")}"]`)).toBeVisible();
      await expect(page.locator(`.nav-menu-link[href="${href("cv")}"]`)).toBeHidden();
      // Enter on a line under the place goes to its page.
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await expect(page.locator(`.nav-menu-link[href="${href("publications")}"]`)).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`${prefix}/publications\\.html$`));
    });
  }
}
