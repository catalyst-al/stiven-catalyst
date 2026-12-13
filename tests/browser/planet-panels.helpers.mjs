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

// Where the planets are: the places over which the system shows the hand, found in the page (the script draws on a
// canvas and tells nobody where), nearest the mark first. Each is the middle and the height of one body.
export const findPlanets = (page) => page.evaluate(() => {
    const root = document.querySelector("[data-cosmos]");
    const box = document.querySelector(".cosmos-anchor").getBoundingClientRect();
    const step = 6;
    const hand = new Set();
    for (let y = Math.ceil(box.top) + 3; y < box.bottom - 3; y += step) for (let x = Math.ceil(box.left) + 3; x < box.right - 3; x += step) {
      const target = document.elementFromPoint(x, y);
      if (!target) continue;
      target.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, pointerType: "mouse", bubbles: true }));
      if (root.classList.contains("is-pointing")) hand.add(`${x},${y}`);
    }
    // Each patch of hand is one body: its middle and its height.
    const seen = new Set();
    const bodies = [];
    for (const start of hand) {
      if (seen.has(start)) continue;
      const queue = [start];
      seen.add(start);
      let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
      while (queue.length) {
        const [x, y] = queue.pop().split(",").map(Number);
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        for (const [dx, dy] of [[step, 0], [-step, 0], [0, step], [0, -step]]) { const next = `${x + dx},${y + dy}`; if (hand.has(next) && !seen.has(next)) { seen.add(next); queue.push(next); } }
      }
      bodies.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, height: y1 - y0 + step });
    }
    // The mark is in the middle of the system; the others are the planets.
    const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    bodies.sort((a, b) => Math.hypot(a.x - middle.x, a.y - middle.y) - Math.hypot(b.x - middle.x, b.y - middle.y));
    return bodies.slice(1);
  });
