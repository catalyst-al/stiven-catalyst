// The first sync asks first (pull request #414): starting or joining a team opens a review with every tool unticked,
// nothing is sent before Confirm, Cancel changes nothing, and only a ticked tool travels. Two browser contexts are the
// two devices; the sync server is a fake inside the test (nothing leaves this machine, every record is fictional).
import { test, expect } from "./fixtures.mjs";

const SERVER = /^https:\/\/stiven-catalyst-sync\.[a-z0-9.-]+\//;
const fakeServer = () => {
  const spaces = new Map();
  const calls = [];
  const serve = async (route) => {
    const request = route.request();
    const id = /\/v1\/spaces\/([0-9a-f]{64})$/.exec(new URL(request.url()).pathname)?.[1];
    const reply = (status, body) => route.fulfill({ status, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS" }, body: body === undefined ? "" : JSON.stringify(body) });
    if (request.method() === "OPTIONS") return reply(204);
    calls.push({ method: request.method(), body: request.postData() || "" });
    if (!id) return reply(404, { error: "not-found" });
    const meta = spaces.get(id);
    if (request.method() === "GET") return meta ? reply(200, { rev: meta.rev, updated: meta.updated, iv: meta.iv, data: meta.data }) : reply(404, { error: "empty" });
    const token = /^Bearer ([0-9a-f]{64})$/.exec((await request.allHeaders()).authorization || "")?.[1];
    if (!token) return reply(401, { error: "token" });
    if (meta && meta.token !== token) return reply(403, { error: "token" });
    const body = JSON.parse(request.postData());
    if (body.rev !== (meta ? meta.rev : 0)) return reply(409, { rev: meta ? meta.rev : 0 });
    spaces.set(id, { rev: body.rev + 1, updated: Date.now(), iv: body.iv, data: body.data, token });
    return reply(200, { rev: body.rev + 1, updated: Date.now() });
  };
  return { serve, calls, methods: () => calls.map((call) => call.method) };
};
const LOG = { rows: [{ date: "2026-10-26", stage: "Loading", type: "Crushed", units: 1, note: "pallet (test)" }], volumes: {} };
const COMPLAINTS = { rows: [{ id: "GC-1", date: "2026-10-26", time: "09:00", room: "214", what: "No hot water (test)", guest: "Mr Test" }] };
// Everything the browser keeps, as one text: what Cancel must leave exactly as it was.
const kept = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((key) => [key, localStorage.getItem(key)])));
const openBox = async (page) => {
  await page.locator("[data-tm-start]").evaluate((button) => { for (let fold = button.closest("details"); fold; fold = fold.parentElement?.closest("details")) fold.open = true; });
  await expect(page.locator("[data-tm-start]")).toBeVisible();
};
const seed = (page, work) => page.evaluate((entries) => { for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, JSON.stringify(value)); }, work);

test("starting and joining a team ask first: nothing is sent before Confirm, Cancel changes nothing, only a ticked tool travels", async ({ page, browser, baseURL }) => {
  test.setTimeout(120000);
  const server = fakeServer();
  await page.context().route(SERVER, server.serve);
  const other = await browser.newContext();
  await other.route(/^(?!http:\/\/127\.0\.0\.1[:/])[a-z]+:\/\//, (route) => route.abort());
  await other.route(SERVER, server.serve);
  const second = await other.newPage();
  const errors = [];
  second.on("pageerror", (error) => errors.push(error.message));

  // The first device: work in two tools, one of them with a guest's name.
  await page.goto("/tools/damage-control/");
  await seed(page, { "sc-damage-control": LOG, "sc-guest-complaints": COMPLAINTS });
  await page.reload();
  await openBox(page);
  const before = await kept(page);
  await page.locator("[data-tm-start]").click();
  const review = page.locator("[data-tm-review]");
  await expect(review).toBeVisible();
  await expect(page.locator("[data-tm-review-title]")).toBeFocused();
  const boxes = review.locator('[data-tm-review-list] input[type="checkbox"]');
  expect(await boxes.count()).toBeGreaterThanOrEqual(2);
  expect(await boxes.evaluateAll((all) => all.filter((box) => box.checked).length)).toBe(0);
  expect(server.calls).toEqual([]);
  expect(await kept(page)).toBe(before);

  // Cancel: no request, nothing stored, the box as it was, the focus back on the button.
  await page.locator("[data-tm-review-cancel]").click();
  await expect(review).toBeHidden();
  await expect(page.locator("[data-tm-start]")).toBeFocused();
  expect(server.calls).toEqual([]);
  expect(await kept(page)).toBe(before);

  // Confirm with one tool ticked: the team exists, and what went up is sealed.
  await page.locator("[data-tm-start]").click();
  await review.locator('input[data-slug="damage-control"]').check();
  await page.locator("[data-tm-review-confirm]").click();
  await expect.poll(() => server.methods().includes("PUT"), { timeout: 60000 }).toBe(true);
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("sc-team-state") || "{}").rev || 0), { timeout: 60000 }).toBeGreaterThan(0);
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("sc-team-state")));
  expect(state.consent).toBe(true);
  expect(state.choices).toEqual({ "damage-control": true });
  for (const call of server.calls) expect(/pallet|No hot water|Mr Test|"214"/.test(call.body)).toBe(false);
  const code = await page.evaluate(() => JSON.parse(localStorage.getItem("sc-team")).code);

  // The second device joins: the team's copy is read (GET only), nothing is stored or sent before Confirm.
  await second.goto(`${baseURL}/tools/damage-control/`);
  await seed(second, { "sc-guest-complaints": { rows: [{ id: "GC-9", date: "2026-10-27", time: "08:00", room: "101", what: "Noise (test)", guest: "Ms Sample" }] } });
  await second.reload();
  await openBox(second);
  const secondBefore = await kept(second);
  const mark = server.calls.length;
  await second.locator("[data-tm-join-code]").fill(code);
  await second.locator("[data-tm-join]").click();
  const join = second.locator("[data-tm-review]");
  await expect(join).toBeVisible({ timeout: 60000 });
  const joinCalls = () => server.calls.slice(mark).map((call) => call.method);
  expect(joinCalls().length).toBeGreaterThan(0);
  expect(joinCalls().every((method) => method === "GET")).toBe(true);
  expect(await kept(second)).toBe(secondBefore);
  const offered = await join.locator("[data-tm-review-list] input").evaluateAll((all) => all.map((box) => `${box.dataset.slug}:${box.checked}`).sort());
  // The team's copy holds the ticked tool only; the first device's complaints never left it.
  expect(offered).toEqual(["damage-control:false", "guest-complaints:false"]);

  // Cancel on the second device: still only reads, nothing kept.
  await second.locator("[data-tm-review-cancel]").click();
  await expect(join).toBeHidden();
  expect(joinCalls().every((method) => method === "GET")).toBe(true);
  expect(await kept(second)).toBe(secondBefore);

  // Join for good, taking the floor log and keeping the complaints to itself.
  await second.locator("[data-tm-join-code]").fill(code);
  await second.locator("[data-tm-join]").click();
  await expect(join).toBeVisible({ timeout: 60000 });
  await join.locator('input[data-slug="damage-control"]').check();
  await second.locator("[data-tm-review-confirm]").click();
  await expect.poll(() => second.evaluate(() => (JSON.parse(localStorage.getItem("sc-damage-control") || '{"rows":[]}').rows || []).map((row) => row.note).join()), { timeout: 60000 }).toBe("pallet (test)");
  expect(await second.evaluate(() => JSON.parse(localStorage.getItem("sc-guest-complaints")).rows.map((row) => row.id).join())).toBe("GC-9");
  // The first device syncs again: the second device's complaints did not come.
  await page.locator("[data-tm-sync]").click();
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("sc-guest-complaints")).rows.map((row) => row.id).join())).toBe("GC-1");
  for (const call of server.calls) expect(/pallet|No hot water|Noise|Mr Test|Ms Sample/.test(call.body)).toBe(false);
  expect(errors).toEqual([]);
  await other.close();
});

for (const { lang, base, confirm } of [{ lang: "de", base: "/de", confirm: "Bestätigen" }, { lang: "sq", base: "/sq", confirm: "Konfirmo" }]) {
  test(`${lang}: the review speaks the page's language and sends nothing until Confirm`, async ({ page }) => {
    const server = fakeServer();
    await page.context().route(SERVER, server.serve);
    await page.goto(`${base}/tools/damage-control/`);
    await openBox(page);
    await page.locator("[data-tm-start]").click();
    await expect(page.locator("[data-tm-review]")).toBeVisible();
    await expect(page.locator("[data-tm-review-confirm]")).toContainText(confirm);
    expect(await page.locator("[data-tm-review-intro]").textContent()).not.toMatch(/^Tick the tools/);
    await page.locator("[data-tm-review-cancel]").click();
    expect(server.calls).toEqual([]);
    expect(await page.evaluate(() => localStorage.getItem("sc-team"))).toBe(null);
  });
}
