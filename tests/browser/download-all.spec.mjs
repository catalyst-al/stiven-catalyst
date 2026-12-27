// "Download all" in a real browser (js/download-all.js): one section of the Downloads page as a ZIP, made in the
// browser from the files of the site. The archive is opened here and checked the way a ZIP program checks it: its
// end record counts the files, every name is in the section's folder, and every file's CRC-32 matches its bytes.
import { test, expect } from "./fixtures.mjs";
import { readFile } from "node:fs/promises";

const table = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (bytes) => {
  let c = 0xffffffff;
  for (const b of bytes) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

// One project is enough for a download: the others leave this spec out (playwright.config.mjs).
test("one section of the Downloads page comes as a ZIP that a ZIP program opens", async ({ page }) => {
  await page.goto("/sq/downloads.html");
  const button = page.locator('[data-download-all][data-section="floor"]');
  await expect(button).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  expect(download.suggestedFilename()).toMatch(/^stiven-catalyst-sq-floor-\d{4}-\d{2}-\d{2}\.zip$/);
  await expect(page.locator("#download-all-status-floor")).toContainText(download.suggestedFilename());
  const zip = new DataView((await readFile(await download.path())).buffer);
  const end = zip.byteLength - 22;
  expect(zip.getUint32(end, true)).toBe(0x06054b50);
  const count = zip.getUint16(end + 10, true);
  const manifest = await (await page.request.get("/downloads/all-sq.json")).json();
  const expected = manifest.sections.find((s) => s.id === "floor").files;
  expect(count).toBe(expected.length);
  let at = 0;
  const names = [];
  for (let i = 0; i < count; i++) {
    expect(zip.getUint32(at, true)).toBe(0x04034b50);
    const crc = zip.getUint32(at + 14, true);
    const size = zip.getUint32(at + 18, true);
    const nameLength = zip.getUint16(at + 26, true);
    const name = new TextDecoder().decode(new Uint8Array(zip.buffer, at + 30, nameLength));
    const data = new Uint8Array(zip.buffer, at + 30 + nameLength, size);
    expect(crc32(data), name).toBe(crc);
    names.push(name);
    at += 30 + nameLength + size;
  }
  expect(names).toEqual(expected.map((f) => `${manifest.archive}/${f.name}`));
});

// The files of a downloaded archive by its central directory, each CRC checked: { name: bytes }.
const unzip = async (download) => {
  const data = await readFile(await download.path());
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const end = view.byteLength - 22;
  expect(view.getUint32(end, true)).toBe(0x06054b50);
  const files = {};
  let at = view.getUint32(end + 16, true);
  for (let i = 0; i < view.getUint16(end + 10, true); i++) {
    expect(view.getUint32(at, true)).toBe(0x02014b50);
    const [crc, size, nameLength, offset] = [view.getUint32(at + 16, true), view.getUint32(at + 24, true), view.getUint16(at + 28, true), view.getUint32(at + 42, true)];
    const name = new TextDecoder().decode(data.subarray(at + 46, at + 46 + nameLength));
    const bytes = data.subarray(offset + 30 + nameLength, offset + 30 + nameLength + size);
    expect(crc32(bytes), name).toBe(crc);
    files[name] = bytes;
    at += 46 + nameLength;
  }
  return files;
};
const LOCALES = [
  { lang: "sq", prefix: "/sq", ready: "Gati: ", partial: "Arkiv i paplotë: ", one: "Mungon 1 skedar:", retry: "Provo sërish", suffix: "i-paplote" },
  { lang: "en", prefix: "", ready: "Ready: ", partial: "Incomplete archive: ", one: "1 file is missing:", retry: "Try again", suffix: "incomplete" },
  { lang: "de", prefix: "/de", ready: "Fertig: ", partial: "Unvollständiges Archiv: ", one: "1 Datei fehlt:", retry: "Erneut versuchen", suffix: "unvollstaendig" },
];

for (const { lang, prefix, ready, partial, one, retry, suffix } of LOCALES) {
  // The buttons are found by the section they name (data-section), never by their place: the sections differ by
  // language (an edition in another language adds a file and with it a button).
  test(`a section found by its name holds the files of the list, each as long as the list says (${lang})`, async ({ page }) => {
    await page.goto(`${prefix}/downloads.html`);
    const manifest = await (await page.request.get(`/downloads/all-${lang}.json`)).json();
    const sections = await page.locator("[data-download-all]").evaluateAll((buttons) => buttons.map((button) => button.dataset.section || ""));
    expect([...sections].sort()).toEqual(["", ...manifest.sections.filter((s) => s.files.length > 1).map((s) => s.id)].sort());
    for (const id of ["floor", "coaching"].filter((section) => sections.includes(section))) {
      const expected = manifest.sections.find((s) => s.id === id).files;
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator(`[data-download-all][data-section="${id}"]`).click()]);
      expect(download.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-${id}-\\d{4}-\\d{2}-\\d{2}\\.zip$`));
      const files = await unzip(download);
      expect(Object.keys(files)).toEqual(expected.map((f) => `${manifest.archive}/${f.name}`));
      for (const f of expected) {
        const bytes = files[`${manifest.archive}/${f.name}`];
        expect(bytes.length, f.name).toBe(f.bytes);
        expect(new TextDecoder("latin1").decode(bytes.subarray(0, 5)), f.name).toBe("%PDF-");
      }
      await expect(page.locator(`#download-all-status-${id}`)).toHaveText(`${ready}${download.suggestedFilename()}`);
    }
  });

  test(`a file that fails, comes in part or is a page: an incomplete archive that says so, then "try again" (${lang})`, async ({ page }) => {
    // Several archives in one journey: each takes seconds on the CI runner, where the usual 30 s are not enough.
    test.setTimeout(90_000);
    await page.goto(`${prefix}/downloads.html`);
    const manifest = await (await page.request.get(`/downloads/all-${lang}.json`)).json();
    const expected = manifest.sections.find((s) => s.id === "floor").files;
    const [victim] = expected.slice(2);
    const button = page.locator('[data-download-all][data-section="floor"]');
    const status = page.locator("#download-all-status-floor");
    const sound = await (await page.request.get(victim.href)).body();
    // The answers are made here for one file of the section; the others are the files of the built site.
    const answers = {
      "the connection breaks": (route) => route.abort(),
      "503": (route) => route.fulfill({ status: 503, body: "unavailable" }),
      "a part of it (206)": (route) => route.fulfill({ status: 206, contentType: "application/pdf", headers: { "content-range": `bytes 0-99/${sound.length}` }, body: sound.subarray(0, 100) }),
      "the not-found page with 200": async (route) => route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: await (await page.request.get("/404.html")).body() }),
      "not as long as the list says": (route) => route.fulfill({ status: 200, contentType: "application/pdf", body: sound.subarray(0, sound.length - 10) }),
    };
    for (const [what, answer] of Object.entries(answers)) {
      await page.route(`**${victim.href}`, answer);
      const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
      expect(download.suggestedFilename(), what).toMatch(new RegExp(`^stiven-catalyst-${lang}-floor-\\d{4}-\\d{2}-\\d{2}-${suffix}\\.zip$`));
      expect(Object.keys(await unzip(download)), what).toEqual(expected.filter((f) => f !== victim).map((f) => `${manifest.archive}/${f.name}`));
      await expect(status, what).toContainText(`${partial}${download.suggestedFilename()}. ${one}`);
      await expect(status, what).not.toContainText(ready.replace(": ", ""));
      await expect(status.locator('[role="listitem"]'), what).toHaveText([victim.name.split("/").pop()]);
      await expect(status, what).toHaveAttribute("role", "status");
      await expect(button, what).toBeEnabled();
      await page.unroute(`**${victim.href}`);
    }
    // "Try again", with the keyboard, now that the file is there: the whole archive under its usual name.
    const again = status.getByRole("button", { name: retry });
    await again.focus();
    const [download] = await Promise.all([page.waitForEvent("download"), page.keyboard.press("Enter")]);
    expect(download.suggestedFilename()).toMatch(new RegExp(`^stiven-catalyst-${lang}-floor-\\d{4}-\\d{2}-\\d{2}\\.zip$`));
    expect(Object.keys(await unzip(download))).toHaveLength(expected.length);
    await expect(status).toHaveText(`${ready}${download.suggestedFilename()}`);
    await expect(button).toBeFocused();
    // Every file fails: no archive, an error, and the buttons are back.
    await page.route("**/media/magazine/**/*.pdf", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><html><body>not here</body></html>" }));
    let made = false;
    page.once("download", () => { made = true; });
    await button.click();
    await expect(status).toHaveText(await button.getAttribute("data-error"));
    await expect(button).toBeEnabled();
    expect(made).toBe(false);
  });
}
