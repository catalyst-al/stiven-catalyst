// The homepage hero (partials/cosmos-hero.njk) in English, German and Albanian: the headline, search in sight, and two
// ways in, the tools and the Library. The search is a plain form: the words arrive on the search page as ?q=.
import { test, expect, expectTheme, expectAccessible } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", words: "handover" },
  { lang: "de", prefix: "/de", words: "Übergabe" },
  { lang: "sq", prefix: "/sq", words: "dorëzim" },
];
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const { lang, prefix, words } of LOCALES) {
  test(`home hero: search in sight and two ways in (${lang})`, async ({ page, theme }) => {
    await page.goto(`${prefix}/`);
    await expectTheme(page, theme);
    const hero = page.locator(".cosmos-copy");
    await expect(hero.locator("h1")).toBeVisible();
    await expect(hero.locator("h1 .hero-stop")).toBeVisible();
    // Two ways in, and no more, side by side or stacked, both inside the screen.
    const ways = hero.locator(".hero-actions a");
    expect(await ways.evaluateAll((list) => list.map((a) => a.getAttribute("href")))).toEqual([`${prefix}/tools.html`, `${prefix}/library.html`]);
    for (const way of await ways.all()) {
      await expect(way).toBeVisible();
      expect((await way.boundingBox()).height).toBeGreaterThanOrEqual(44);
    }
    // The field: named, large enough for a finger, with its button inside the screen and nothing cut off.
    const field = hero.locator("#hero-search-input");
    const go = hero.locator(".hero-search-go");
    await expect(field).toBeVisible();
    await expect(go).toBeVisible();
    await expect(go).toHaveAccessibleName(/\S/);
    expect((await go.boundingBox()).height).toBeGreaterThanOrEqual(40);
    const form = await hero.locator(".hero-search").boundingBox();
    expect(form.x).toBeGreaterThanOrEqual(0);
    expect(form.x + form.width).toBeLessThanOrEqual(page.viewportSize().width);
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    // The words in the field fit it: nothing of them is cut off, on a phone either.
    expect(await field.evaluate((input) => {
      const probe = document.createElement("span");
      probe.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font:${getComputedStyle(input).font}`;
      probe.textContent = input.placeholder;
      document.body.append(probe);
      const style = getComputedStyle(input);
      const room = input.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const needed = probe.getBoundingClientRect().width;
      probe.remove();
      return needed <= room;
    }), "the placeholder fits its field").toBe(true);
    // The Reflections are one step from the homepage, by a quiet line under the featured writing.
    const reflections = page.locator(`main a.text-link[href="${prefix}/reflections.html"]`);
    await expect(reflections).toHaveCount(1);
    await expect(reflections).toBeVisible();
    // The planets are still there.
    await expect(page.locator(".cosmos-chip")).toHaveCount(4);
    await expectAccessible(page);
    // An empty field sends nothing.
    await go.click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/$`));
    // With words, by the keyboard: the search page of this language opens with them and shows what it found.
    await field.fill(words);
    await field.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${prefix}/search\\.html\\?q=${encodeURIComponent(words)}$`));
    await expect(page.locator("[data-search-input]")).toHaveValue(words);
    await expect(page.locator("[data-search-count]")).toHaveText(/\d/);
    await expect(page.locator("[data-search-results] a").first()).toBeVisible();
    // And back on the homepage, by the button.
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${prefix}/$`));
    await page.locator("#hero-search-input").fill(words);
    await page.locator(".hero-search-go").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/search\\.html\\?q=`));
  });
}
