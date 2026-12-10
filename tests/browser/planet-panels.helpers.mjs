// Shared by the two specs of the planet panels: the places of the parts of the hero, and the distances that matter.
import { expect } from "./fixtures.mjs";

export const LOCALES = [{ lang: "en", prefix: "" }, { lang: "de", prefix: "/de" }, { lang: "sq", prefix: "/sq" }];
// The words beside the planets.
export const COPY = ["eyebrow", "h1", "lede", "search", "actions"];

// Left, top (in the page), width and height of each part, to a tenth of a pixel; null for a part that is not shown.
export const geometry = (page) => page.evaluate(() => {
  const box = (selector) => {
    const element = document.querySelector(selector);
    if (!element || !element.getClientRects().length) return null;
    const r = element.getBoundingClientRect();
    return [r.x, r.y + scrollY, r.width, r.height].map((value) => Math.round(value * 10) / 10);
  };
  return {
    eyebrow: box(".cosmos-copy .eyebrow"), h1: box(".cosmos-copy h1"), lede: box(".cosmos-copy .hero-copy"), search: box(".hero-search"), actions: box(".cosmos-copy .hero-actions"),
    copy: box(".cosmos-copy"), system: box(".cosmos-system"), anchor: box(".cosmos-anchor"), chips: box(".cosmos-families"), shelf: box(".hero-shelf"), hero: box(".cosmos"),
    panel: box(".cosmos-family.is-open"),
    heroGap: parseFloat(getComputedStyle(document.querySelector(".cosmos-inner")).rowGap),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
});

const bottom = (box) => box[1] + box[3];
// With a panel open: how far it is under the row of the words and the planets (the lower of the two), how far the
// shelf is under it, and where its centre is against the centre of the system.
export const gaps = (g) => {
  const twoColumns = Math.abs(g.copy[0] - g.system[0]) > 1;
  return {
    twoColumns,
    underRow: Math.round((g.panel[1] - (twoColumns ? Math.max(bottom(g.copy), bottom(g.system)) : bottom(g.system))) * 10) / 10,
    underChips: Math.round((g.panel[1] - bottom(g.chips)) * 10) / 10,
    toShelf: Math.round((g.shelf[1] - bottom(g.panel)) * 10) / 10,
    heroGap: g.heroGap,
    panelCentre: g.panel[0] + g.panel[2] / 2,
    systemCentre: g.system[0] + g.system[2] / 2,
    panelWidth: g.panel[2],
  };
};

// The open panel, once it has risen to its place.
export const openPanel = async (page) => {
  const panel = page.locator(".cosmos-family.is-open");
  await expect(panel).toHaveCount(1);
  await expect(panel).toBeVisible();
  await expect.poll(() => panel.evaluate((element) => element.getAnimations().filter((animation) => animation.playState === "running").length)).toBe(0);
  return panel;
};
