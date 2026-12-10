// The signature of the homepage headline (PR 06, issue #461), in English, German and Albanian: on a fresh arrival
// the point appears, the ring is drawn and the mark settles as the full stop of the headline, in place, in two
// seconds. It takes no room, holds nothing up, is drawn once, and gives way to reduced motion and to the motion switch.
import { test, expect, expectTheme } from "./fixtures.mjs";

const LOCALES = [
  { lang: "en", prefix: "", other: "/de/" },
  { lang: "de", prefix: "/de", other: "/sq/" },
  { lang: "sq", prefix: "/sq", other: "/" },
];

// Before the page's own scripts: what the mark's animations did, and, where a test asks for it (hold), the signature
// stopped at its first frame so the page can be used and measured while it is under way.
const watch = ({ hold, motion }) => {
  if (motion) try { localStorage.setItem("sc-motion", motion); } catch { /* not this page */ }
  const ours = (name) => name === "mark-point" || name === "mark-ring";
  window.__mark = { started: [], ended: [], cancelled: [], errors: [] };
  addEventListener("error", (event) => window.__mark.errors.push(String(event.message)));
  document.addEventListener("animationstart", (event) => {
    if (!ours(event.animationName)) return;
    window.__mark.started.push(`${event.animationName}${event.pseudoElement}`);
  }, true);
  // Held from the very first frame in which the animations exist, before anything of them is painted.
  if (hold) {
    const until = performance.now() + 10_000;
    const grip = () => {
      const found = document.getAnimations().filter((animation) => ours(animation.animationName));
      for (const animation of found) { animation.pause(); animation.currentTime = 0; }
      if (found.length < 2 && performance.now() < until) requestAnimationFrame(grip);
    };
    requestAnimationFrame(grip);
  }
  document.addEventListener("animationend", (event) => { if (ours(event.animationName)) window.__mark.ended.push(`${event.animationName}${event.pseudoElement} ${event.elapsedTime}`); }, true);
  document.addEventListener("animationcancel", (event) => { if (ours(event.animationName)) window.__mark.cancelled.push(event.animationName); }, true);
};
// The mark as it is painted now: the box of the full stop and of the headline, and the styles of the point and the ring.
const mark = (page) => page.evaluate(() => {
  const stop = document.querySelector(".cosmos-copy h1 .hero-stop");
  const box = (element) => { const r = element.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((n) => Math.round(n * 100) / 100).join(" "); };
  const style = (pseudo) => { const s = getComputedStyle(stop, pseudo); return [s.left, s.top, s.bottom, s.width, s.height, s.backgroundColor, s.opacity, s.scale, s.rotate, s.translate, s.transform, s.maskImage, s.maskComposite, s.maskSize, s.maskPosition].join(" | "); };
  return {
    intro: document.documentElement.classList.contains("mark-intro"),
    stop: box(stop), headline: box(stop.closest("h1")), copy: box(document.querySelector(".cosmos-copy")),
    point: style("::before"), ring: style("::after"),
    running: document.getAnimations().filter((a) => a.animationName === "mark-point" || a.animationName === "mark-ring").map((a) => `${a.animationName} ${a.effect.pseudoElement} ${a.effect.getComputedTiming().duration} ${a.playState}`).sort(),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
});
const at = (page, time) => page.evaluate((t) => { for (const a of document.getAnimations()) if (a.animationName === "mark-point" || a.animationName === "mark-ring") a.currentTime = t; }, time);
const sweep = (page) => page.evaluate(() => getComputedStyle(document.querySelector(".hero-stop"), "::after").getPropertyValue("--signature-sweep"));

for (const { lang, prefix, other } of LOCALES) {
  test(`signature: drawn in place on a fresh arrival, the page usable meanwhile, and not drawn again (${lang})`, async ({ page, theme }) => {
    // The light projects ask for reduced motion (playwright.config.mjs): here the system allows motion in both themes.
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(watch, { hold: true, motion: "on" });
    await page.goto(`${prefix}/`);
    await expectTheme(page, theme);
    // Held at its first frame: the point is not there yet, the ring is not drawn, and nothing has moved.
    await at(page, 0);
    const first = await mark(page);
    expect(first.intro).toBe(true);
    expect(first.running).toEqual(["mark-point ::before 350 paused", "mark-ring ::after 2000 paused"]);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector(".hero-stop"), "::before").opacity)).toBe("0");
    expect(await sweep(page)).toBe("0deg");
    // The page is usable while the mark is being drawn: the menu, the search field, the two ways in.
    await expect(page.locator(".site-header .brand")).toBeVisible();
    for (const way of await page.locator(".cosmos-copy .hero-actions a").all()) {
      expect(await way.evaluate((a) => { const r = a.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("a") === a; }), "nothing lies over the buttons").toBe(true);
    }
    const field = page.locator("#hero-search-input");
    await field.fill("kpi");
    await expect(field).toBeFocused();
    await expect(field).toHaveValue("kpi");
    await field.fill("");
    // Along the way: at .35 s the point is whole and the ring begins; at 1 s it is partly drawn; at 1.65 s it is whole.
    await at(page, 350);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector(".hero-stop"), "::before").opacity)).toBe("1");
    expect(await sweep(page)).toBe("0deg");
    await at(page, 1000);
    const half = parseFloat(await sweep(page));
    expect(half).toBeGreaterThan(60);
    expect(half).toBeLessThan(330);
    const middle = await mark(page);
    await at(page, 1650);
    expect(await sweep(page)).toBe("360deg");
    // Nothing took room at any moment: the full stop, the headline and the column are where they were.
    for (const moment of [middle, await mark(page)]) {
      expect(moment.stop).toBe(first.stop);
      expect(moment.headline).toBe(first.headline);
      expect(moment.copy).toBe(first.copy);
      expect(moment.overflow).toBeLessThanOrEqual(0);
    }
    // Let it end: the class goes, and the mark is exactly the static mark.
    await page.evaluate(() => { for (const a of document.getAnimations()) if (a.animationName === "mark-point" || a.animationName === "mark-ring") a.finish(); });
    await expect(page.locator("html")).not.toHaveClass(/mark-intro/);
    const drawn = await mark(page);
    expect(drawn.running).toEqual([]);
    const events = await page.evaluate(() => window.__mark);
    expect(events.started.sort()).toEqual(["mark-point::before", "mark-ring::after"]);
    expect(events.ended.sort()).toEqual(["mark-point::before 0.35", "mark-ring::after 2"]);
    expect(events.errors).toEqual([]);
    // A reload is not a fresh arrival: the mark is simply there, and it is the same mark, in the same place.
    await page.reload();
    const still = await mark(page);
    expect(still.intro).toBe(false);
    expect(still.running).toEqual([]);
    expect(await page.evaluate(() => window.__mark.started)).toEqual([]);
    expect(drawn.point).toBe(still.point);
    expect(drawn.ring).toBe(still.ring);
    expect(drawn.stop).toBe(still.stop);
    expect(drawn.headline).toBe(still.headline);
    expect(first.stop).toBe(still.stop);
    expect(first.headline).toBe(still.headline);
    // Nor is a link of the site, the way back, the way forward or the other language.
    await page.locator(".cosmos-copy .hero-actions a.hero-read").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/library\\.html$`));
    await page.locator(".site-header .brand").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/$`));
    expect((await mark(page)).intro).toBe(false);
    await page.goBack();
    await expect(page).toHaveURL(/library\.html$/);
    await page.goForward();
    await expect(page).toHaveURL(new RegExp(`${prefix}/$`));
    await expect(page.locator(".cosmos-copy h1 .hero-stop")).toBeVisible();
    expect((await mark(page)).intro).toBe(false);
    await page.goto(`${prefix}/library.html`);
    await page.locator(".site-header .brand").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/$`));
    await page.evaluate((href) => { location.href = href; }, other);
    await expect(page).toHaveURL(new RegExp(`${other}$`));
    const moved = await mark(page);
    expect(moved.intro).toBe(false);
    expect(moved.running).toEqual([]);
    expect(await page.evaluate(() => window.__mark.started)).toEqual([]);
    // Nothing was stored for it.
    expect(await page.evaluate(() => [Object.keys(sessionStorage).length, Object.keys(localStorage).filter((key) => /mark|intro|signature/i.test(key)).length, document.cookie])).toEqual([0, 0, ""]);
  });

  test(`signature: runs to its end by itself in two seconds (${lang})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(watch, { hold: false, motion: "on" });
    await page.goto(`${prefix}/`, { waitUntil: "commit" });
    await expect.poll(() => page.evaluate(() => window.__mark?.ended.length ?? 0), { timeout: 15_000 }).toBe(2);
    await expect(page.locator("html")).not.toHaveClass(/mark-intro/);
    const events = await page.evaluate(() => window.__mark);
    expect(events.ended.sort()).toEqual(["mark-point::before 0.35", "mark-ring::after 2"]);
    expect(events.cancelled).toEqual([]);
    expect(events.errors).toEqual([]);
    const done = await mark(page);
    expect(done.running).toEqual([]);
    // The planets and the switch beside them work as before.
    await expect(page.locator(".cosmos-chip")).toHaveCount(4);
    const pause = page.locator(".cosmos-pause");
    await pause.click();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
    await pause.click();
    await expect(page.locator("html")).not.toHaveAttribute("data-motion", "paused");
    expect(await page.evaluate(() => window.__mark.started.length), "playing the motion again does not draw the mark again").toBe(2);
  });

  test(`signature: gives way to reduced motion, to the paused motion and to the switch (${lang})`, async ({ page }) => {
    // Reduced motion asked of the system, with no choice made: the mark is simply there.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(watch, { hold: false });
    await page.goto(`${prefix}/`);
    let now = await mark(page);
    expect(now.running).toEqual([]);
    expect(now.intro).toBe(false);
    expect(await page.evaluate(() => window.__mark.started)).toEqual([]);
    const still = now;
    // The motion paused by the reader, on a system that allows motion: the same.
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const context = page.context();
    const paused = await context.newPage();
    await paused.emulateMedia({ reducedMotion: "no-preference" });
    await paused.addInitScript(watch, { hold: false, motion: "paused" });
    await paused.goto(`${prefix}/`);
    now = await mark(paused);
    expect(now.running).toEqual([]);
    expect(now.intro).toBe(false);
    expect(await paused.evaluate(() => window.__mark.started)).toEqual([]);
    expect(now.point).toBe(still.point);
    expect(now.ring).toBe(still.ring);
    await paused.close();
    // Paused while it is being drawn: the whole mark at once, and playing the motion does not start it again.
    const held = await context.newPage();
    await held.emulateMedia({ reducedMotion: "no-preference" });
    await held.addInitScript(watch, { hold: true, motion: "on" });
    await held.goto(`${prefix}/`);
    expect((await mark(held)).running).toHaveLength(2);
    await at(held, 900);
    await held.locator(".cosmos-pause").click();
    await expect(held.locator("html")).toHaveAttribute("data-motion", "paused");
    now = await mark(held);
    expect(now.intro).toBe(false);
    expect(now.running).toEqual([]);
    expect(now.point).toBe(still.point);
    expect(now.ring).toBe(still.ring);
    await held.locator(".cosmos-pause").click();
    await expect(held.locator("html")).not.toHaveAttribute("data-motion", "paused");
    now = await mark(held);
    expect(now.running).toEqual([]);
    expect(now.point).toBe(still.point);
    expect(now.ring).toBe(still.ring);
    expect(await held.evaluate(() => window.__mark.started.length)).toBe(2);
    await held.close();
  });
}

// The switch beside the planets (#454): its words on its ground, in both themes, at rest, under the pointer and with
// the keyboard, saying "Pause" and saying "Play". The ground is measured with the words taken away: the lightest point
// of it against the colour of the words.
test("the motion control of the hero reads at 4.5:1 or more in every state", async ({ page, theme }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => { try { localStorage.setItem("sc-motion", "on"); } catch { /* not this page */ } });
  await page.goto("/");
  await expectTheme(page, theme);
  const control = page.locator(".cosmos-pause");
  await expect(control).toBeVisible();
  const ratio = async () => {
    const colour = await control.evaluate((button) => getComputedStyle(button).color);
    await control.evaluate((button) => { button.style.color = "transparent"; });
    const ground = await control.screenshot();
    await control.evaluate((button) => { button.style.color = ""; });
    return page.evaluate(async ({ colour, data }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width: image.width, height: image.height });
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);
      const light = (r, g, b) => { const [x, y, z] = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * x + 0.7152 * y + 0.0722 * z; };
      // Inside the border and the round corners: the middle band of the button.
      const pixels = context.getImageData(Math.round(image.width * 0.12), Math.round(image.height * 0.25), Math.round(image.width * 0.76), Math.round(image.height * 0.5)).data;
      let lightest = 0;
      for (let i = 0; i < pixels.length; i += 4) lightest = Math.max(lightest, light(pixels[i], pixels[i + 1], pixels[i + 2]));
      const [r, g, b] = colour.match(/[\d.]+/g).map(Number);
      const words = light(r, g, b);
      return (Math.max(words, lightest) + 0.05) / (Math.min(words, lightest) + 0.05);
    }, { colour, data: ground.toString("base64") });
  };
  for (const state of ["pause", "play"]) {
    expect(await ratio(), `${theme}, "${state}", at rest`).toBeGreaterThanOrEqual(4.5);
    await control.hover();
    expect(await ratio(), `${theme}, "${state}", under the pointer`).toBeGreaterThanOrEqual(4.5);
    await page.mouse.move(0, 0);
    await control.focus();
    expect(await ratio(), `${theme}, "${state}", with the keyboard`).toBeGreaterThanOrEqual(4.5);
    if (state === "pause") await control.click();
  }
});
