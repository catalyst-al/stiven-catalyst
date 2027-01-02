// "Download all" behind the site's own service worker, in a real browser (audit N-13). The worker answers a list of
// downloads (/downloads/all-<lang>.json) from its copy and refreshes the copy afterwards (sw.js, staleWhileRevalidate),
// so a reader who downloaded before held an older list; when issues were added since and nothing else changed, the
// archive was made by the older list, without the new issues, and announced as ready. Here a server of this spec
// serves the built site and changes the list during the test, as a deploy does; the worker is the site's own,
// registered by a tool page as it is for a reader, never switched off or replaced. The archive of the first click is
// opened and held against the files of the server. The same server gives a list that is not the page's (N-14) and
// another page under the address of the writing (N-15), and serves the writing and the media as a host does, to be
// kept for ten minutes by the browser's own cache (N-16). Runs in one project (playwright.config.mjs, as download-all.spec.mjs);
// the widths of a phone and of a desktop are set here.
import { test, expect } from "./fixtures.mjs";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const SITE = resolve(process.cwd(), "_site");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".pdf": "application/pdf", ".mp3": "audio/mpeg", ".webmanifest": "application/manifest+json" };
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const LANGS = [{ lang: "sq", prefix: "/sq", ready: "Gati: " }, { lang: "en", prefix: "", ready: "Ready: " }, { lang: "de", prefix: "/de", ready: "Fertig: " }];

// The server: the built site, with the lists of downloads and two new issues as the test sets them.
// keep: the Cache-Control of the writing and the media ("" for none); count: the requests that reached the server.
const state = { server: null, base: "", lists: {}, extra: {}, pages: {}, asked: [], keep: "", count: { list: 0, writing: 0, media: 0 } };
const fileFor = async (pathname) => {
  const path = normalize(join(SITE, decodeURIComponent(pathname)));
  if (path !== SITE && !path.startsWith(SITE + sep)) return null;
  try {
    const info = await stat(path);
    if (info.isFile()) return path;
    if (info.isDirectory()) { await stat(join(path, "index.html")); return join(path, "index.html"); }
  } catch { /* not found */ }
  return null;
};
test.beforeAll(async () => {
  state.server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const kind = /^\/downloads\/all-\w+\.json$/.test(pathname) ? "list" : /^\/downloads\/stiven-catalyst-writing-\w+\.html$/.test(pathname) ? "writing" : /\.(?:pdf|mp3)$/.test(pathname) ? "media" : "";
    if (kind) state.count[kind] += 1;
    // The writing and the media carry the freshness a host gives them and an ETag that follows their bytes.
    const send = (status, type, body) => {
      const kept = state.keep && (kind === "writing" || kind === "media") ? { "cache-control": state.keep, etag: `"${sha(body).slice(0, 16)}"` } : {};
      if (kept.etag && request.headers["if-none-match"] === kept.etag) { response.writeHead(304, kept); response.end(); return; }
      response.writeHead(status, { "content-type": type, ...kept });
      response.end(body);
    };
    if (kind === "list") state.asked.push(request.url);
    if (state.lists[pathname]) return send(200, "application/json", JSON.stringify(state.lists[pathname]));
    if (state.extra[pathname]) return send(200, "application/pdf", await readFile(state.extra[pathname]));
    if (state.pages[pathname]) return send(200, "text/html; charset=utf-8", state.pages[pathname]);
    const file = await fileFor(pathname);
    if (!file) return send(404, "text/html; charset=utf-8", await readFile(join(SITE, "404.html")));
    return send(200, types[extname(file).toLowerCase()] || "application/octet-stream", await readFile(file));
  });
  await new Promise((done) => state.server.listen(0, "127.0.0.1", done));
  state.base = `http://127.0.0.1:${state.server.address().port}`;
});
test.afterAll(async () => { await new Promise((done) => state.server.close(done)); });
// One server with one state for a worker of the runner: the tests of this file run one after another in it.
test.describe.configure({ mode: "default" });

// The list of the build for a language, and the same list after two issues were added to "From the Floor": the
// first six keep their addresses, bytes and lengths; the new ones are two other PDFs of the site under new addresses.
const listsOf = async (lang, whole) => {
  const built = JSON.parse(await readFile(join(SITE, "downloads", `all-${lang}.json`), "utf8"));
  const floor = built.sections.find((s) => s.id === "floor");
  const donors = built.sections.find((s) => s.id === "treatise").files.slice(0, 2);
  const added = donors.map((donor, i) => ({ href: `/media/magazine/test-new-issue-${i + 7}.pdf`, name: `${floor.name}/test-new-issue-${i + 7}.pdf`, bytes: donor.bytes, sha256: donor.sha256, from: donor.href }));
  // "Download all" over the whole list of the build is some 200 MB a language; here the list holds one section and
  // the writing, which is every kind of entry the whole one has.
  const sections = (files) => (whole ? built.sections.map((s) => (s.id === "floor" ? { ...s, files } : s)) : [{ ...floor, files }]);
  const before = { ...built, sections: sections(floor.files) };
  const after = { ...built, sections: sections([...floor.files, ...added.map(({ from, ...file }) => file)]) };
  return { before, after, added, floor };
};
const unzip = async (download) => {
  const data = await readFile(await download.path());
  const end = data.length - 22;
  expect(data.readUInt32LE(end)).toBe(0x06054b50);
  const files = {};
  let at = data.readUInt32LE(end + 16);
  for (let i = 0; i < data.readUInt16LE(end + 10); i++) {
    const [size, nameLength, offset] = [data.readUInt32LE(at + 24), data.readUInt16LE(at + 28), data.readUInt32LE(at + 42)];
    files[data.subarray(at + 46, at + 46 + nameLength).toString("utf8")] = data.subarray(offset + 30 + nameLength, offset + 30 + nameLength + size);
    at += 46 + nameLength;
  }
  return files;
};
// A reader who has been here before: the worker is in charge of the Downloads page and holds the list as it was.
const visitor = async (page, { lang, prefix }, lists) => {
  const address = `/downloads/all-${lang}.json`;
  state.lists[address] = lists.before;
  for (const file of lists.added) state.extra[file.href] = join(SITE, file.from);
  await page.goto(`${state.base}/tools/pareto/`);
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await page.goto(`${state.base}${prefix}/downloads.html`);
  expect(await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL)).toBe(`${state.base}/sw.js`);
  // The list as an earlier visit left it in the worker's copy.
  const kept = () => page.evaluate(async (href) => { const copy = await caches.match(href); return copy ? (await copy.json()).sections.find((s) => s.id === "floor").files.length : null; }, address);
  await page.evaluate((href) => fetch(href).then((r) => r.text()), address);
  await expect.poll(kept).toBe(lists.floor.files.length);
  // The deploy: two issues more on the server. The copy of the worker is not touched and still has the older list.
  state.lists[address] = lists.after;
  const onServer = await (await page.request.get(`${state.base}${address}`)).json();
  expect(onServer.sections.find((s) => s.id === "floor").files.length).toBe(lists.floor.files.length + 2);
  expect(await kept()).toBe(lists.floor.files.length);
  return { address, kept };
};
// The entries of the archive are the files the server has now: the same names in the same order, the same bytes.
const expectFilesOfServer = async (files, list, expected) => {
  expect(Object.keys(files)).toEqual(expected.map((f) => `${list.archive}/${f.name}`));
  for (const f of expected) {
    const source = await readFile(state.extra[f.href] || join(SITE, f.href));
    expect(sha(files[`${list.archive}/${f.name}`]), f.name).toBe(sha(source));
  }
};
// No copy of a list under an address made for one reading is left in the worker's cache.
const leftovers = (page) => page.evaluate(async () => {
  const found = [];
  for (const name of await caches.keys()) for (const key of await (await caches.open(name)).keys()) if (/\/downloads\/all-\w+\.json\?/.test(key.url)) found.push(key.url);
  return found;
});

for (const locale of LANGS) {
  const { lang, ready } = locale;
  test(`issues added since the last visit are in the archive of the first click, behind the service worker (${lang}, a section)`, async ({ page }) => {
    // Several archives in one journey: each takes seconds on the CI runner, where the usual 30 s are not enough.
    test.setTimeout(90_000);
    const lists = await listsOf(lang, true);
    const { address } = await visitor(page, locale, lists);
    const [download] = await Promise.all([page.waitForEvent("download"), page.locator('[data-download-all][data-section="floor"]').click()]);
    const expected = lists.after.sections.find((s) => s.id === "floor").files;
    expect(expected).toHaveLength(lists.floor.files.length + 2);
    await expectFilesOfServer(await unzip(download), lists.after, expected);
    expect(download.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-floor-\\d{4}-\\d{2}-\\d{2}\\.zip$`));
    await expect(page.locator("#download-all-status-floor")).toHaveText(`${ready}${download.suggestedFilename()}`);
    expect(await leftovers(page), "no copy of the list is added to the cache by a click").toEqual([]);
    // A second and a third click add none either, and the worker still answers the plain address for the page.
    for (let i = 0; i < 2; i++) await Promise.all([page.waitForEvent("download"), page.locator('[data-download-all][data-section="floor"]').click()]);
    expect(await leftovers(page)).toEqual([]);
    expect(await page.evaluate((href) => fetch(href).then((r) => r.status), address)).toBe(200);
  });

  test(`"Download all" on a phone: the new issues and the writing in the archive of the first click (${lang})`, async ({ page }) => {
    // Several archives in one journey: each takes seconds on the CI runner, where the usual 30 s are not enough.
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 390, height: 844 });
    const lists = await listsOf(lang, false);
    await visitor(page, locale, lists);
    const button = page.locator("[data-download-all]:not([data-section])");
    await button.scrollIntoViewIfNeeded();
    const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
    const expected = [...lists.after.sections.flatMap((s) => s.files), lists.after.writing];
    expect(expected).toHaveLength(lists.floor.files.length + 2 + 1);
    await expectFilesOfServer(await unzip(download), lists.after, expected);
    expect(download.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-\\d{4}-\\d{2}-\\d{2}\\.zip$`));
    await expect(page.locator("#download-all-status-all")).toHaveText(`${ready}${download.suggestedFilename()}`);
    expect(await leftovers(page)).toEqual([]);
    // The message fits the width of the phone.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
}

for (const { lang, prefix, ready } of LANGS) {
  const words = { sq: ["Arkiv i paplotë: ", "Mungon 1 skedar:", "Provo sërish", "i-paplote"], en: ["Incomplete archive: ", "1 file is missing:", "Try again", "incomplete"], de: ["Unvollständiges Archiv: ", "1 Datei fehlt:", "Erneut versuchen", "unvollstaendig"] }[lang];
  test(`another page under the address of the writing is not the writing: an incomplete archive, then the whole one (${lang})`, async ({ page }) => {
    // Several archives in one journey: each takes seconds on the CI runner, where the usual 30 s are not enough.
    test.setTimeout(90_000);
    const lists = await listsOf(lang, false);
    const list = lists.before;
    const address = `/downloads/all-${lang}.json`;
    state.lists[address] = list;
    const other = lang === "de" ? "en" : "de";
    const wrong = {
      "a host's not-found page with 200": "<!doctype html><html><body><h1>404</h1></body></html>",
      "the Downloads page": await readFile(join(SITE, prefix, "downloads.html")),
      "the writing of another language": await readFile(join(SITE, "downloads", `stiven-catalyst-writing-${other}.html`)),
    };
    await page.goto(`${state.base}${prefix}/downloads.html`);
    const button = page.locator("[data-download-all]:not([data-section])");
    const status = page.locator("#download-all-status-all");
    try {
      for (const [what, body] of Object.entries(wrong)) {
        state.pages[list.writing.href] = body;
        const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
        expect(download.suggestedFilename(), what).toMatch(new RegExp(`^stiven-catalyst-${lang}-\\d{4}-\\d{2}-\\d{2}-${words[3]}\\.zip$`));
        await expectFilesOfServer(await unzip(download), list, lists.floor.files);
        await expect(status, what).toContainText(`${words[0]}${download.suggestedFilename()}. ${words[1]}`);
        await expect(status.locator('[role="listitem"]'), what).toHaveText([list.writing.name]);
        await expect(status, what).not.toContainText(ready.replace(": ", ""));
      }
      // The writing is back on the server: "try again" gives the media files and the writing of the build.
      delete state.pages[list.writing.href];
      const [download] = await Promise.all([page.waitForEvent("download"), status.getByRole("button", { name: words[2] }).click()]);
      expect(download.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-\\d{4}-\\d{2}-\\d{2}\\.zip$`));
      await expectFilesOfServer(await unzip(download), list, [...lists.floor.files, list.writing]);
      await expect(status).toHaveText(`${ready}${download.suggestedFilename()}`);
    } finally {
      delete state.pages[list.writing.href];
    }
  });

  test(`the list of another language, or one without the writing, gives no archive (${lang})`, async ({ page }) => {
    // Several archives in one journey: each takes seconds on the CI runner, where the usual 30 s are not enough.
    test.setTimeout(90_000);
    const lists = await listsOf(lang, false);
    const address = `/downloads/all-${lang}.json`;
    const other = lang === "de" ? "en" : "de";
    const { writing, ...noWriting } = lists.before;
    const cases = {
      "the list of another language": [(await listsOf(other, false)).before, ["", "floor"]],
      "no writing in the list": [noWriting, [""]],
      "a section twice": [{ ...lists.before, sections: [...lists.before.sections, ...lists.before.sections] }, ["", "floor"]],
      "a length of -1": [{ ...lists.before, sections: [{ ...lists.floor, files: lists.floor.files.map((f, i) => (i === 1 ? { ...f, bytes: -1 } : f)) }] }, ["", "floor"]],
    };
    await page.goto(`${state.base}${prefix}/downloads.html`);
    let made = 0;
    page.on("download", () => { made += 1; });
    for (const [what, [list, sections]] of Object.entries(cases)) {
      state.lists[address] = list;
      for (const section of sections) {
        const button = page.locator(section ? `[data-download-all][data-section="${section}"]` : "[data-download-all]:not([data-section])");
        await button.click();
        await expect(page.locator(`#download-all-status-${section || "all"}`), what).toHaveText(await button.getAttribute("data-error"));
        await expect(button, what).toBeEnabled();
        await page.locator(`#download-all-status-${section || "all"}`).evaluate((status) => { status.textContent = ""; });
      }
    }
    expect(made, "no archive by a list that is not the page's").toBe(0);
    // The list of the page again: the archive is made.
    state.lists[address] = lists.before;
    const [download] = await Promise.all([page.waitForEvent("download"), page.locator('[data-download-all][data-section="floor"]').click()]);
    await expectFilesOfServer(await unzip(download), lists.before, lists.floor.files);
  });
}

// N-16: the browser's own cache (HTTP). The list is fresh at every click, but the writing keeps one address and has
// no length in the list, so a copy the browser kept (the host lets it keep one for ten minutes) passed for the
// writing: an older text in an archive said to be ready, or the page of an error kept in place of the writing after
// it was back. The writing is asked of the server at every "Download all"; the media still come from the cache.
// The cache is the browser's, in one profile for both clicks; nothing is intercepted in these contexts (a routed
// context has no HTTP cache), and addresses outside this server go to a proxy that is not there.
const profile = async (browser, { lang, prefix }, worker) => {
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1440, height: 900 }, proxy: { server: "http://127.0.0.1:9", bypass: "127.0.0.1" } });
  const page = await context.newPage();
  if (worker) {
    await page.goto(`${state.base}/tools/pareto/`);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  }
  await page.goto(`${state.base}${prefix}/downloads.html`);
  expect(await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL || "")).toBe(worker ? `${state.base}/sw.js` : "");
  return { context, page, button: page.locator("[data-download-all]:not([data-section])"), status: page.locator("#download-all-status-all") };
};
const counted = async (act) => {
  const before = { ...state.count };
  const result = await act();
  return { result, asked: Object.fromEntries(Object.keys(before).map((kind) => [kind, state.count[kind] - before[kind]])) };
};
for (const locale of LANGS) {
  const { lang, ready } = locale;
  const words = { sq: ["Arkiv i paplotë: ", "Provo sërish", "i-paplote"], en: ["Incomplete archive: ", "Try again", "incomplete"], de: ["Unvollständiges Archiv: ", "Erneut versuchen", "unvollstaendig"] }[lang];
  for (const [keep, worker] of [["public, max-age=600", false], ["public, max-age=600", true], ["public, max-age=0", false]]) {
    test(`the writing changed on the server is the writing of the next archive, and of "try again" (${lang}, ${keep}, ${worker ? "service worker in charge" : "no service worker"})`, async ({ browser }) => {
    // Several archives in one journey: each takes seconds on the CI runner, where the usual 30 s are not enough.
    test.setTimeout(90_000);
      const lists = await listsOf(lang, false);
      const list = lists.before;
      const address = `/downloads/all-${lang}.json`;
      const built = await readFile(join(SITE, list.writing.href), "utf8");
      // Two versions of the writing, both the writing of this language with its three parts; they differ by a line.
      const versionA = built;
      const versionB = built.replace('<h2 class="part" id="essays"', '<p class="meta">N-16 · version B</p>\n<h2 class="part" id="essays"');
      expect(versionB).not.toBe(versionA);
      const writingOf = (files) => files[`${list.archive}/${list.writing.name}`]?.toString("utf8");
      const media = lists.floor.files.map((f) => `${list.archive}/${f.name}`);
      state.lists[address] = list;
      state.keep = keep;
      try {
        // A · the writing is replaced by a newer one between two downloads.
        state.pages[list.writing.href] = versionA;
        let reader = await profile(browser, locale, worker);
        const first = await counted(async () => (await Promise.all([reader.page.waitForEvent("download"), reader.button.click()]))[0]);
        expect(writingOf(await unzip(first.result)), "the first archive holds version A").toBe(versionA);
        expect(first.asked).toEqual({ list: 1, writing: 1, media: media.length });
        state.pages[list.writing.href] = versionB;
        const second = await counted(async () => (await Promise.all([reader.page.waitForEvent("download"), reader.button.click()]))[0]);
        const files = await unzip(second.result);
        expect(Object.keys(files)).toEqual([...media, `${list.archive}/${list.writing.name}`]);
        // (Soft, so that a failure here still lets "try again" below be seen in the same run.)
        expect.soft(writingOf(files) === versionB ? "version B" : writingOf(files) === versionA ? "version A" : "neither", "the second archive holds the writing of the server").toBe("version B");
        for (const f of lists.floor.files) expect(sha(files[`${list.archive}/${f.name}`]), f.name).toBe(sha(await readFile(join(SITE, f.href))));
        await expect(reader.status).toHaveText(`${ready}${second.result.suggestedFilename()}`);
        // The list and the writing were asked of the server; the media, which did not change, came from the browser's
        // cache while it may keep them (so the cache was at work), and were asked about again when it may not.
        expect.soft(second.asked, "what reached the server at the second click").toEqual({ list: 1, writing: 1, media: keep.endsWith("=600") ? 0 : media.length });
        await reader.context.close();

        // B · the page of an error is kept in place of the writing; the writing comes back; "try again".
        state.pages[list.writing.href] = "<!doctype html><html><body><h1>404</h1></body></html>";
        reader = await profile(browser, locale, worker);
        const partial = await counted(async () => (await Promise.all([reader.page.waitForEvent("download"), reader.button.click()]))[0]);
        expect(partial.result.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-\\d{4}-\\d{2}-\\d{2}-${words[2]}\\.zip$`));
        expect(Object.keys(await unzip(partial.result))).toEqual(media);
        await expect(reader.status).toContainText(words[0]);
        await expect(reader.status.locator('[role="listitem"]')).toHaveText([list.writing.name]);
        state.pages[list.writing.href] = versionB;
        const retried = await counted(async () => (await Promise.all([reader.page.waitForEvent("download"), reader.status.getByRole("button", { name: words[1] }).click()]))[0]);
        const whole = await unzip(retried.result);
        expect(Object.keys(whole), '"try again" gives the media and the writing').toEqual([...media, `${list.archive}/${list.writing.name}`]);
        expect(writingOf(whole) === versionB, "the writing of the server, byte for byte").toBe(true);
        for (const f of lists.floor.files) expect(sha(whole[`${list.archive}/${f.name}`]), f.name).toBe(sha(await readFile(join(SITE, f.href))));
        expect(retried.result.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-\\d{4}-\\d{2}-\\d{2}\\.zip$`));
        await expect(reader.status).toHaveText(`${ready}${retried.result.suggestedFilename()}`);
        expect(retried.asked.list).toBe(1);
        expect(retried.asked.writing).toBeGreaterThanOrEqual(1);
        expect(retried.asked.media).toBe(keep.endsWith("=600") ? 0 : media.length);
        await reader.context.close();
      } finally {
        state.keep = "";
        delete state.pages[list.writing.href];
      }
    });
  }
}

test("the server cannot be reached for the list: no archive from the older copy, the error, and the buttons back", async ({ page }) => {
  const locale = LANGS[0];
  const lists = await listsOf(locale.lang, true);
  const { address, kept } = await visitor(page, locale, lists);
  // The list is gone from the server (as when there is no connection for it); the worker still holds its older copy.
  state.lists[address] = null;
  await page.route(`**${address}*`, (route) => route.abort());
  const refuse = state.server.listeners("request")[0];
  state.server.removeAllListeners("request");
  state.server.on("request", (request, response) => (/^\/downloads\/all-/.test(request.url) ? request.socket.destroy() : refuse(request, response)));
  try {
    const button = page.locator('[data-download-all][data-section="floor"]');
    let made = false;
    page.once("download", () => { made = true; });
    await button.click();
    await expect(page.locator("#download-all-status-floor")).toHaveText(await button.getAttribute("data-error"));
    await expect(button).toBeEnabled();
    expect(made, "no archive by a list that could not be confirmed").toBe(false);
    expect(await kept(), "the older copy is still there, and was not used").toBe(lists.floor.files.length);
  } finally {
    state.server.removeAllListeners("request");
    state.server.on("request", refuse);
  }
});
