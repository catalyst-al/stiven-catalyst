// "Download all" (js/download-all.js; audit N-08, N-11): what goes into the archive is checked first. An answer that
// is only a part (206), empty, a page under the name of a PDF or an MP3, or not as long as the list says is left out;
// the archive is then named and announced as incomplete, with the names of what is missing and a way to try again,
// and never as ready. The list is read from the server at every click, under an address no copy can answer (N-13), and
// has to be the list of the page's language in the form the site writes it (N-14); the writing has to be the writing
// (N-15). A list that changes during the download is read anew once, and the archive is made by one list only. The
// answers of the network are made here; the buttons and their words are those of the built Downloads page.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(ROOT, 'src', 'js', 'download-all.js'), 'utf8');
const hasSite = fs.existsSync(path.join(ROOT, '_site', 'downloads.html'));
const PREFIX = { en: '', sq: 'sq/', de: 'de/' };
const LANGS = ['sq', 'en', 'de'];
const today = new Date().toISOString().slice(0, 10);

// Small files that are what their names say.
const pdf = (text, length = 64) => Buffer.from(`%PDF-1.5\n${text}`.padEnd(length, ' '));
const mp3 = (text, length = 48) => Buffer.concat([Buffer.from('ID3'), Buffer.from(String(text).padEnd(length - 3, ' '))]);
const html = (text) => Buffer.from(`<!doctype html><html lang="en"><body>${text}</body></html>\n`);
const NOT_FOUND = html('Page not found');
// The file with all the writing, in the form of src/downloads-writing.njk: the language and the three parts.
const writingOf = (lang, text = '') => Buffer.from(`<!doctype html>\n<html lang="${lang}">\n<head><meta charset="utf-8"><title>Stiven Catalyst</title></head>\n<body>\n<h1>Shkrimet · ë ç ü ß</h1>\n<h2 class="part" id="essays">Essays</h2>\n<article id="essay-one"><h3>One</h3><p>${text}</p></article>\n<h2 class="part" id="reflections">Reflections</h2>\n<h2 class="part" id="notes">Field Notes</h2>\n</body>\n</html>\n`);

// A list of two sections and the writing, with the bytes of every file, and the answers for them.
const site = (version = 'v1', lang = 'en') => {
  const files = {
    '/media/floor-1.pdf': pdf(`floor 1 ${version}`), '/media/floor-2.pdf': pdf(`floor 2 ${version}`, 80), '/media/floor-3.pdf': pdf(`floor 3 ${version}`, 96),
    '/media/talk-1.mp3': mp3(`talk ${version}`), '/downloads/writing.html': writingOf(lang, `all the writing ${version}`),
  };
  const entry = (href, name) => ({ href, name, bytes: files[href].length });
  const list = {
    format: 2, lang, archive: `stiven-catalyst-${lang}`,
    sections: [
      { id: 'floor', name: 'From the Floor', files: [entry('/media/floor-1.pdf', 'From the Floor/floor-1.pdf'), entry('/media/floor-2.pdf', 'From the Floor/floor-2.pdf'), entry('/media/floor-3.pdf', 'From the Floor/floor-3.pdf')] },
      { id: 'review', name: 'Review', files: [entry('/media/talk-1.mp3', 'Review/talk-1.mp3')] },
    ],
    writing: { href: '/downloads/writing.html', name: 'All the writing.html' },
  };
  return { files, list };
};

// The buttons of the built Downloads page of a language (their words and attributes), over a network made here.
// answer(href, options, n): a Response, or a thrown error, for the n-th request of that address.
const open = (lang, answer) => {
  const page = fs.readFileSync(path.join(ROOT, '_site', PREFIX[lang], 'downloads.html'), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  const dom = new JSDOM(page, { url: `https://example.test/${PREFIX[lang]}downloads.html`, runScripts: 'outside-only' });
  const w = dom.window;
  const requests = [];
  // once: the address was made for this one reading (…?fresh=<never used before>), so no copy can answer it.
  w.fetch = async (address, options) => {
    const href = String(address).replace(/[?&]fresh=\w+$/, '');
    const once = /[?&]fresh=\w+$/.test(String(address)) && !requests.some((r) => r.address === String(address));
    requests.push({ href, address: String(address), once, cache: options?.cache || '', fresh: options?.cache === 'reload' });
    return answer(href, { ...(options || {}), once }, requests.filter((r) => r.href === href).length);
  };
  const archives = [];
  // What a browser has and this DOM lacks: the encoder of names and a Blob that can be read back.
  w.TextEncoder = TextEncoder;
  w.TextDecoder = TextDecoder;
  w.Blob = Blob;
  w.URL.createObjectURL = (blob) => { archives.push({ blob }); return `blob:${archives.length}`; };
  w.URL.revokeObjectURL = () => {};
  w.HTMLAnchorElement.prototype.click = function click() { if (this.download) archives.at(-1).name = this.download; };
  w.eval(script);
  const d = w.document;
  const button = (section) => d.querySelector(section ? `[data-download-all][data-section="${section}"]` : '[data-download-all]:not([data-section])');
  const status = (section) => d.getElementById(`download-all-status-${section || 'all'}`);
  const press = async (section, element = button(section)) => {
    element.click();
    for (let i = 0; i < 400 && [...d.querySelectorAll('[data-download-all]')].some((b) => b.disabled); i++) await new Promise((resolve) => setTimeout(resolve, 5));
    return archives.at(-1);
  };
  return { w, d, button, status, press, archives, requests };
};
// The files of an archive as a ZIP program reads them: by its central directory, each with its bytes and a checked CRC.
const table = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (bytes) => { let c = 0xffffffff; for (const b of bytes) c = table[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const unzip = async (archive) => {
  const data = Buffer.from(await archive.blob.arrayBuffer());
  const end = data.length - 22;
  assert.equal(data.readUInt32LE(end), 0x06054b50, 'the end record');
  const out = {};
  let at = data.readUInt32LE(end + 16);
  for (let i = 0; i < data.readUInt16LE(end + 10); i++) {
    assert.equal(data.readUInt32LE(at), 0x02014b50, 'a directory entry');
    const [crc, size, nameLength, offset] = [data.readUInt32LE(at + 16), data.readUInt32LE(at + 24), data.readUInt16LE(at + 28), data.readUInt32LE(at + 42)];
    const name = data.subarray(at + 46, at + 46 + nameLength).toString('utf8');
    const bytes = data.subarray(offset + 30 + nameLength, offset + 30 + nameLength + size);
    assert.equal(crc32(bytes), crc, `${name}: CRC`);
    out[name] = bytes;
    at += 46 + nameLength;
  }
  return out;
};
const ok = (bytes, type = 'application/octet-stream') => new Response(bytes, { status: 200, headers: { 'content-type': type } });
// The site as it should answer: the list and every file whole.
const whole = ({ files, list }) => (href) => (href.endsWith('.json') ? ok(JSON.stringify(list), 'application/json') : files[href] ? ok(files[href]) : new Response(NOT_FOUND, { status: 404 }));
const enabled = (page) => [...page.d.querySelectorAll('[data-download-all]')].every((b) => !b.disabled && !b.hidden);
const WORDS = {
  sq: { ready: /^Gati: /, partial: 'Arkiv i paplotë', one: 'Mungon 1 skedar:', many: (n) => `Mungojnë ${n} skedarë:`, more: (n) => (n === 1 ? 'dhe 1 tjetër' : `dhe ${n} të tjerë`), retry: 'Provo sërish', suffix: 'i-paplote' },
  en: { ready: /^Ready: /, partial: 'Incomplete archive', one: '1 file is missing:', many: (n) => `${n} files are missing:`, more: (n) => (n === 1 ? 'and 1 more' : `and ${n} more`), retry: 'Try again', suffix: 'incomplete' },
  de: { ready: /^Fertig: /, partial: 'Unvollständiges Archiv', one: '1 Datei fehlt:', many: (n) => `${n} Dateien fehlen:`, more: (n) => (n === 1 ? 'und 1 weitere' : `und ${n} weitere`), retry: 'Erneut versuchen', suffix: 'unvollstaendig' },
};

test('every answer whole: the archive keeps its name, holds every file of the section, and is said to be ready', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const data = site('v1', lang);
    const page = open(lang, whole(data));
    const archive = await page.press('floor');
    assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}.zip`, `${lang}: the name of a whole archive is as it was`);
    const files = await unzip(archive);
    assert.deepEqual(Object.keys(files), data.list.sections[0].files.map((f) => `stiven-catalyst-${lang}/${f.name}`));
    for (const f of data.list.sections[0].files) assert.ok(files[`stiven-catalyst-${lang}/${f.name}`].equals(data.files[f.href]), f.name);
    assert.match(page.status('floor').textContent, WORDS[lang].ready);
    assert.ok(page.status('floor').textContent.includes(archive.name));
    assert.equal(page.status('floor').querySelector('button'), null, `${lang}: nothing to try again`);
    assert.deepEqual([page.status('floor').getAttribute('role'), page.status('floor').getAttribute('aria-live')], ['status', 'polite']);
    assert.ok(enabled(page), `${lang}: the buttons are back`);
    assert.deepEqual(page.requests.map((r) => r.fresh), page.requests.map(() => false), `${lang}: nothing is asked for twice`);
    assert.equal(page.requests.length, 1 + 3);
  }
});

test('"Download all" holds every section and the writing, which is a page and has no length in the list', { skip: !hasSite }, async () => {
  const data = site();
  const page = open('en', whole(data));
  const archive = await page.press('');
  assert.equal(archive.name, `stiven-catalyst-en-${today}.zip`);
  const files = await unzip(archive);
  assert.deepEqual(Object.keys(files), [...data.list.sections.flatMap((s) => s.files.map((f) => `stiven-catalyst-en/${f.name}`)), 'stiven-catalyst-en/All the writing.html']);
  assert.ok(files['stiven-catalyst-en/All the writing.html'].equals(data.files['/downloads/writing.html']));
  assert.match(page.status('').textContent, /^Ready: /);
  // The writing cut short, or the "not found" page of another site in its place, is not the writing.
  for (const [what, bytes, status] of [['cut short', data.files['/downloads/writing.html'].subarray(0, 40), 200], ['empty', Buffer.alloc(0), 200], ['a part of it', data.files['/downloads/writing.html'], 206]]) {
    const broken = open('en', (href, options, n) => (href === '/downloads/writing.html' ? new Response(bytes, { status }) : whole(data)(href, options, n)));
    const partial = await broken.press('');
    assert.equal(partial.name, `stiven-catalyst-en-${today}-incomplete.zip`, what);
    assert.ok(!Object.keys(await unzip(partial)).some((name) => name.endsWith('.html')), `${what}: left out`);
    assert.ok(broken.status('').textContent.includes('All the writing.html'), `${what}: named`);
  }
});

test('one file that fails: an incomplete archive by name and by word, the missing file named, and "try again" completes it', { skip: !hasSite }, async () => {
  const cases = {
    'the connection breaks': () => { throw new TypeError('Failed to fetch'); },
    'a 503': () => new Response('unavailable', { status: 503 }),
    'a part of the file (206)': (bytes) => new Response(bytes.subarray(0, 20), { status: 206, headers: { 'content-range': `bytes 0-19/${bytes.length}` } }),
    'the whole file as a part (206)': (bytes) => new Response(bytes, { status: 206 }),
    'a page under the name of a PDF (200)': () => ok(NOT_FOUND, 'text/html; charset=utf-8'),
    'a page as long as the PDF (200)': (bytes) => ok(Buffer.from(`<!DOCTYPE html><html><body>${' '.repeat(200)}`).subarray(0, bytes.length)),
    'nothing at all (200)': () => ok(Buffer.alloc(0)),
    'shorter than the list says (200)': (bytes) => ok(bytes.subarray(0, bytes.length - 7)),
    'longer than the list says (200)': (bytes) => ok(Buffer.concat([bytes, Buffer.from('more')])),
  };
  for (const lang of LANGS) {
    for (const [what, bad] of Object.entries(cases)) {
      const data = site('v1', lang);
      let broken = true;
      const page = open(lang, (href, options, n) => (broken && href === '/media/floor-2.pdf' ? bad(data.files[href]) : whole(data)(href, options, n)));
      const archive = await page.press('floor');
      const words = WORDS[lang];
      assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}-${words.suffix}.zip`, `${lang}, ${what}: the name says it`);
      assert.deepEqual(Object.keys(await unzip(archive)), [`stiven-catalyst-${lang}/From the Floor/floor-1.pdf`, `stiven-catalyst-${lang}/From the Floor/floor-3.pdf`], `${lang}, ${what}: the sound files are kept`);
      const status = page.status('floor');
      const lines = [...status.querySelectorAll('[role="listitem"]')].map((line) => line.textContent);
      assert.ok(status.firstChild.textContent.startsWith(`${words.partial}: ${archive.name}. ${words.one}`), `${lang}, ${what}: ${status.textContent}`);
      assert.doesNotMatch(status.textContent, words.ready, `${lang}, ${what}: not "ready"`);
      assert.ok(!/\bReady\b|\bGati\b|\bFertig\b/.test(status.textContent), `${lang}, ${what}: not "ready" in any word`);
      assert.deepEqual(lines, ['floor-2.pdf'], `${lang}, ${what}: the missing file by its name`);
      assert.equal(status.querySelector('[role="list"]').children.length, 1);
      assert.deepEqual([status.getAttribute('role'), status.getAttribute('aria-live')], ['status', 'polite']);
      assert.ok(enabled(page), `${lang}, ${what}: the buttons are back`);
      // No endless asking: the list once (twice when a length was wrong), the failed file at most twice.
      assert.ok(page.requests.filter((r) => r.href === '/media/floor-2.pdf').length <= 2, `${lang}, ${what}: the file is asked for at most twice`);
      assert.ok(page.requests.filter((r) => r.href.endsWith('.json')).length <= 2, `${lang}, ${what}: the list at most twice`);
      assert.ok(page.requests.length <= 1 + 3 + 1 + 1, `${lang}, ${what}: ${page.requests.length} requests`);
      // "Try again", with the file back: a whole archive under the usual name, said to be ready.
      const retry = status.querySelector('button');
      assert.equal(retry.textContent, words.retry);
      assert.equal(retry.type, 'button');
      broken = false;
      const second = await page.press('floor', retry);
      assert.equal(second.name, `stiven-catalyst-${lang}-floor-${today}.zip`, `${lang}, ${what}: whole on the second try`);
      assert.equal(Object.keys(await unzip(second)).length, 3);
      assert.match(page.status('floor').textContent, words.ready);
      assert.equal(page.status('floor').querySelector('button'), null);
      assert.equal(page.archives.length, 2);
      assert.equal(page.d.activeElement, page.button('floor'), `${lang}, ${what}: the focus is on the button, not lost with the message`);
    }
  }
});

test('a sound file served as a general kind of file is taken; a page under the name of an MP3 is not', { skip: !hasSite }, async () => {
  const data = site();
  const plain = open('en', (href, options, n) => (data.files[href] ? new Response(data.files[href], { status: 200 }) : whole(data)(href, options, n)));
  assert.equal((await plain.press('')).name, `stiven-catalyst-en-${today}.zip`, 'no type named at all');
  const general = open('en', (href, options, n) => (data.files[href] ? ok(data.files[href], 'application/octet-stream') : whole(data)(href, options, n)));
  assert.equal(Object.keys(await unzip(await general.press(''))).length, 5);
  // An MP3 that starts with a frame instead of an ID3 tag, and a PDF whose header comes after a few bytes.
  const other = site();
  other.files['/media/talk-1.mp3'] = Buffer.concat([Buffer.from([0xff, 0xfb, 0x90, 0x00]), Buffer.alloc(44)]);
  other.files['/media/floor-1.pdf'] = Buffer.concat([Buffer.from('\n\n'), pdf('late header', 62)]);
  assert.equal((await open('en', whole(other)).press('')).name, `stiven-catalyst-en-${today}.zip`);
  const page = open('en', (href, options, n) => (href === '/media/talk-1.mp3' ? ok(NOT_FOUND, 'audio/mpeg') : whole(data)(href, options, n)));
  const archive = await page.press('');
  assert.equal(archive.name, `stiven-catalyst-en-${today}-incomplete.zip`);
  assert.deepEqual([...page.status('').querySelectorAll('[role="listitem"]')].map((line) => line.textContent), ['talk-1.mp3']);
});

test('N-13: the list is the server\'s at the first click, whatever copy the browser or a service worker holds', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    for (const section of ['floor', '']) {
      const old = site('v1', lang);
      const now = site('v1', lang);
      // Two issues were added; the three older files keep their addresses, bytes and lengths.
      for (const n of [4, 5]) {
        now.files[`/media/floor-${n}.pdf`] = pdf(`floor ${n}, new`, 70 + n);
        now.list.sections[0].files.push({ href: `/media/floor-${n}.pdf`, name: `From the Floor/floor-${n}.pdf`, bytes: 70 + n });
      }
      // A copy answers the plain address of the list with the older list, as the site's service worker does
      // (sw.js, staleWhileRevalidate) and as the browser's own cache may; only an address never asked for reaches the server.
      const page = open(lang, (href, options) => (href.endsWith('.json') ? ok(JSON.stringify(options.once ? now.list : old.list)) : ok(now.files[href])));
      const archive = await page.press(section);
      const expected = section ? now.list.sections[0].files : [...now.list.sections.flatMap((s) => s.files), now.list.writing];
      const files = await unzip(archive);
      assert.deepEqual(Object.keys(files), expected.map((f) => `stiven-catalyst-${lang}/${f.name}`), `${lang}, ${section || 'all'}: the files of the server's list at the first click, the new issues too`);
      for (const f of expected) assert.ok(files[`stiven-catalyst-${lang}/${f.name}`].equals(now.files[f.href]), f.name);
      assert.equal(archive.name, `stiven-catalyst-${lang}${section ? '-floor' : ''}-${today}.zip`);
      assert.match(page.status(section).textContent, WORDS[lang].ready);
      const lists = page.requests.filter((r) => r.href.endsWith('.json'));
      assert.deepEqual(lists.map((r) => [r.once, r.cache]), [[true, 'no-store']], `${lang}: the list once, under an address of its own and past the browser's cache`);
      // A second click reads the list again, under another address.
      await page.press(section);
      const again = page.requests.filter((r) => r.href.endsWith('.json'));
      assert.equal(again.length, 2);
      assert.equal(new Set(again.map((r) => r.address)).size, 2, `${lang}: no address of the list is used twice`);
      assert.ok(again.every((r) => r.once));
    }
  }
});

test('N-13: no answer from the server for the list: no archive by an older copy, in any language', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const old = site('v1', lang);
    const answers = {
      'no connection': () => { throw new TypeError('Failed to fetch'); },
      'the server is down (503)': () => new Response('unavailable', { status: 503 }),
    };
    for (const [what, fail] of Object.entries(answers)) {
      // The copy still answers the plain address; the server gives no list.
      const page = open(lang, (href, options, n) => (href.endsWith('.json') ? (options.once ? fail() : ok(JSON.stringify(old.list))) : whole(old)(href, options, n)));
      for (const section of ['floor', '']) {
        await page.press(section);
        assert.equal(page.archives.length, 0, `${lang}, ${what}: no archive`);
        assert.equal(page.status(section).textContent, page.button(section).dataset.error, `${lang}, ${what}: the error, never "ready"`);
        assert.ok(enabled(page), `${lang}, ${what}: the buttons are back`);
      }
      assert.equal(page.requests.filter((r) => !r.href.endsWith('.json')).length, 0, `${lang}, ${what}: no file is asked for without a list`);
    }
  }
});

test('the copy a service worker makes of a list read once is taken out again, and nothing else is touched', { skip: !hasSite }, async () => {
  const data = site('v1', 'en');
  const page = open('en', whole(data));
  // A cache as the worker of the site keeps it: the plain list, a file, and copies of readings (one left by a click cut off).
  const kept = new Map([['https://example.test/downloads/all-en.json', 1], ['https://example.test/js/search.js?v=abc123', 1], ['https://example.test/downloads/all-de.json?fresh=old1', 1], ['https://example.test/downloads/all-en.json?fresh=left0ver', 1]]);
  const cache = {
    keys: async (address, options) => {
      assert.equal(options.ignoreSearch, true);
      const path = new URL(address, 'https://example.test/').pathname;
      return [...kept.keys()].filter((url) => new URL(url).pathname === path).map((url) => ({ url }));
    },
    delete: async (key) => kept.delete(key.url),
  };
  page.w.caches = { keys: async () => ['sc-offline-v1'], open: async () => cache };
  // The worker stores what it fetched under the address it was asked for.
  const fetchOf = page.w.fetch;
  page.w.fetch = async (address, options) => { const response = await fetchOf(address, options); if (/\.json\?/.test(String(address))) kept.set(new URL(address, 'https://example.test/').href, 1); return response; };
  for (let i = 0; i < 3; i++) await page.press('floor');
  assert.equal(page.archives.length, 3);
  assert.deepEqual([...kept.keys()].sort(), ['https://example.test/downloads/all-de.json?fresh=old1', 'https://example.test/downloads/all-en.json', 'https://example.test/js/search.js?v=abc123'], 'only the readings of this list are taken out, the one left behind too');
  // A browser that refuses the cache: the archive is made all the same.
  page.w.caches = { keys: async () => { throw new Error('SecurityError'); } };
  assert.equal((await page.press('floor')).name, `stiven-catalyst-en-floor-${today}.zip`);
});

test('the list changes on the server during the download: read anew once, and the archive is made by the newer list alone', { skip: !hasSite }, async () => {
  const old = site('v1');
  const now = site('v2 with a longer second file');
  now.files['/media/floor-2.pdf'] = pdf('floor 2 after the new issue went online', 120);
  now.list.sections[0].files[1].bytes = 120;
  now.files['/media/floor-4.pdf'] = pdf('floor 4, new', 70);
  now.list.sections[0].files.push({ href: '/media/floor-4.pdf', name: 'From the Floor/floor-4.pdf', bytes: 70 });
  // The deploy lands between the reading of the list and the files: the first reading is the older list, the files
  // and every later reading are the new ones.
  const page = open('en', (href, options, n) => (href.endsWith('.json') ? ok(JSON.stringify(n === 1 ? old.list : now.list)) : ok(now.files[href])));
  const archive = await page.press('floor');
  assert.equal(archive.name, `stiven-catalyst-en-floor-${today}.zip`, 'whole, by the newer list');
  const files = await unzip(archive);
  assert.deepEqual(Object.keys(files), now.list.sections[0].files.map((f) => `stiven-catalyst-en/${f.name}`), 'the files of the newer list, the new one too');
  for (const f of now.list.sections[0].files) assert.ok(files[`stiven-catalyst-en/${f.name}`].equals(now.files[f.href]), f.name);
  assert.match(page.status('floor').textContent, /^Ready: /);
  const lists = page.requests.filter((r) => r.href.endsWith('.json'));
  assert.deepEqual(lists.map((r) => [r.once, r.cache]), [[true, 'no-store'], [true, 'no-store']], 'the list twice, each time from the server');
  assert.ok(page.requests.length <= 2 + 2 + 2 + 4, `${page.requests.length} requests`);

  // The files change again and again under one list: two passes and no more, then an incomplete archive.
  let turn = 0;
  const moving = open('en', (href) => {
    if (href.endsWith('.json')) { turn += 1; const list = site(`turn ${turn}`).list; list.sections[0].files[1].bytes = 1000 + turn; return ok(JSON.stringify(list)); }
    return ok(old.files[href]);
  });
  const partial = await moving.press('floor');
  assert.equal(partial.name, `stiven-catalyst-en-floor-${today}-incomplete.zip`);
  assert.equal(moving.requests.filter((r) => r.href.endsWith('.json')).length, 2, 'the list is read anew once only');
  assert.ok(moving.requests.length <= 2 + 2 * 4, `${moving.requests.length} requests, no endless asking`);
  assert.deepEqual([...moving.status('floor').querySelectorAll('[role="listitem"]')].map((line) => line.textContent), ['floor-2.pdf']);

  // The newer list read during the download is not a list: the archive stays with the first list, incomplete.
  const broken = open('en', (href, options, n) => (href.endsWith('.json') ? ok(n === 1 ? JSON.stringify(old.list) : JSON.stringify({ ...now.list, lang: 'de' })) : ok(now.files[href])));
  const first = await broken.press('floor');
  assert.equal(first.name, `stiven-catalyst-en-floor-${today}-incomplete.zip`);
  assert.deepEqual(Object.keys(await unzip(first)), ['stiven-catalyst-en/From the Floor/floor-1.pdf', 'stiven-catalyst-en/From the Floor/floor-3.pdf'], 'the files of one list only');

  // The browser kept an older file, the list is the new one: the file is taken once more past its copy.
  const kept = open('en', (href, options) => (href.endsWith('.json') ? ok(JSON.stringify(now.list)) : ok(href === '/media/floor-2.pdf' && options.cache !== 'reload' ? old.files[href] : now.files[href])));
  const fresh = await kept.press('floor');
  assert.equal(fresh.name, `stiven-catalyst-en-floor-${today}.zip`);
  assert.ok((await unzip(fresh))['stiven-catalyst-en/From the Floor/floor-2.pdf'].equals(now.files['/media/floor-2.pdf']));
  assert.equal(kept.requests.filter((r) => r.href.endsWith('.json')).length, 1, 'the list was right: not read again');
});

test('many files missing: the first five by name and the rest counted, in the singular and in the plural', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    for (const total of [2, 5, 6, 7, 40]) {
      const data = site('v1', lang);
      const extra = Array.from({ length: total }, (_, i) => ({ href: `/media/gone-${i + 1}.pdf`, name: `From the Floor/gone-${String(i + 1).padStart(2, '0')}.pdf`, bytes: 64 }));
      data.list.sections[0].files.push(...extra);
      const page = open(lang, whole(data));
      const archive = await page.press('floor');
      const words = WORDS[lang];
      const status = page.status('floor');
      assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}-${words.suffix}.zip`);
      assert.ok(status.firstChild.textContent.endsWith(words.many(total)), `${lang}, ${total}: ${status.firstChild.textContent}`);
      const lines = [...status.querySelectorAll('[role="listitem"]')].map((line) => line.textContent);
      assert.deepEqual(lines, [...extra.slice(0, 5).map((f) => f.name.split('/').pop()), ...(total > 5 ? [words.more(total - 5)] : [])], `${lang}, ${total}`);
      assert.ok(lines.length <= 6, 'the message stays short');
      assert.equal(Object.keys(await unzip(archive)).length, 3);
    }
  }
});

test('no file is sound, or the list is missing or not a list: no archive, an error, and the buttons back', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const data = site('v1', lang);
    const cases = {
      'every file fails': (href) => (href.endsWith('.json') ? ok(JSON.stringify(data.list)) : new Response('', { status: 503 })),
      'every file is a page': (href) => (href.endsWith('.json') ? ok(JSON.stringify(data.list)) : ok(NOT_FOUND)),
      'the list is not found': (href, o, n) => (href.endsWith('.json') ? new Response(NOT_FOUND, { status: 404 }) : whole(data)(href, o, n)),
      'the list is a page': (href, o, n) => (href.endsWith('.json') ? ok(NOT_FOUND) : whole(data)(href, o, n)),
      'the list comes in part': (href, o, n) => (href.endsWith('.json') ? new Response(JSON.stringify(data.list), { status: 206 }) : whole(data)(href, o, n)),
      'the list has no sections': (href, o, n) => (href.endsWith('.json') ? ok(JSON.stringify({ archive: 'x' })) : whole(data)(href, o, n)),
      'the list names a folder outside the archive': (href, o, n) => (href.endsWith('.json') ? ok(JSON.stringify({ ...data.list, archive: '../x' })) : whole(data)(href, o, n)),
      'a file of the list has no address': (href, o, n) => (href.endsWith('.json') ? ok(JSON.stringify({ ...data.list, sections: [{ id: 'floor', files: [{ name: 'a.pdf' }] }] })) : whole(data)(href, o, n)),
      'the connection breaks at once': () => { throw new TypeError('Failed to fetch'); },
    };
    // The list as it is here is a list: the archive is made, so each case below fails by what it changes alone.
    assert.equal((await open(lang, whole(data)).press('floor')).name, `stiven-catalyst-${lang}-floor-${today}.zip`);
    for (const [what, answer] of Object.entries(cases)) {
      const page = open(lang, answer);
      const label = page.button('floor').querySelector('span').textContent;
      await page.press('floor');
      assert.equal(page.archives.length, 0, `${lang}, ${what}: no archive`);
      assert.equal(page.status('floor').textContent, page.button('floor').dataset.error, `${lang}, ${what}`);
      assert.ok(page.status('floor').textContent.length > 20);
      assert.ok(enabled(page), `${lang}, ${what}: the buttons are back`);
      assert.equal(page.button('floor').querySelector('span').textContent, label, `${lang}, ${what}: the button says what it said`);
    }
  }
});

test('N-14: a list that is not the list of this page in the form the site writes it gives no archive', { skip: !hasSite }, async () => {
  const copy = (list) => JSON.parse(JSON.stringify(list));
  // What is changed in a sound list, and for which button the list is then no list ('' is "Download all").
  const cases = {
    'the writing is missing': [(list) => { delete list.writing; }, ['']],
    'the writing is not a page by its name': [(list) => { list.writing.name = 'All the writing.pdf'; }, ['']],
    'the writing has no address': [(list) => { list.writing = { name: 'All the writing.html' }; }, ['']],
    'the writing has a length that is no length': [(list) => { list.writing.bytes = -1; }, ['']],
    'the writing has the name of a file of a section': [(list) => { list.writing.name = list.sections[0].files[0].name; list.writing.href = '/media/x.pdf'; }, ['']],
    'no sections, only the writing': [(list) => { list.sections = []; }, ['', 'floor']],
    'a section twice, with the same files': [(list) => { list.sections.push(copy(list.sections[0])); }, ['', 'floor']],
    'two sections with one id': [(list) => { list.sections[1].id = 'floor'; }, ['', 'floor']],
    'a file twice in a section': [(list) => { list.sections[0].files.push(copy(list.sections[0].files[0])); }, ['', 'floor']],
    'one name for two files, in other letters': [(list) => { list.sections[1].files[0] = { href: '/media/another.pdf', name: list.sections[0].files[0].name.toUpperCase(), bytes: 64 }; }, ['', 'floor']],
    'a length of -1': [(list) => { list.sections[0].files[1].bytes = -1; }, ['', 'floor']],
    'a length of 0': [(list) => { list.sections[0].files[1].bytes = 0; }, ['', 'floor']],
    'no length for a media file': [(list) => { delete list.sections[0].files[1].bytes; }, ['', 'floor']],
    'a length as text': [(list) => { list.sections[0].files[1].bytes = '80'; }, ['', 'floor']],
    'a length with a fraction': [(list) => { list.sections[0].files[1].bytes = 80.5; }, ['', 'floor']],
    'the list of another language': [(list, lang) => { const other = lang === 'de' ? 'en' : 'de'; list.lang = other; list.archive = `stiven-catalyst-${other}`; }, ['', 'floor']],
    'the language of another list, the folder of this one': [(list, lang) => { list.lang = lang === 'de' ? 'en' : 'de'; }, ['', 'floor']],
    'the folder of another archive': [(list) => { list.archive = 'stiven-catalyst-xx'; }, ['', 'floor']],
    'no language': [(list) => { delete list.lang; }, ['', 'floor']],
    'a section without an id': [(list) => { delete list.sections[1].id; }, ['', 'floor']],
    'a section without files': [(list) => { list.sections[1].files = []; }, ['', 'floor']],
    'the section of the button is not in the list': [(list) => { list.sections[0].id = 'ground'; }, ['floor']],
    'a name that leaves the folder': [(list) => { list.sections[0].files[0].name = '../floor-1.pdf'; }, ['', 'floor']],
    'a name from the root': [(list) => { list.sections[0].files[0].name = '/floor-1.pdf'; }, ['', 'floor']],
    'an address on another site': [(list) => { list.sections[0].files[0].href = 'https://example.org/floor-1.pdf'; }, ['', 'floor']],
    'an address on another site, without its scheme': [(list) => { list.sections[0].files[0].href = '//example.org/floor-1.pdf'; }, ['', 'floor']],
    'a page among the media': [(list) => { list.sections[0].files[0].name = 'From the Floor/floor-1.html'; list.sections[0].files[0].href = '/media/floor-1.html'; }, ['', 'floor']],
    'a name of another kind than its address': [(list) => { list.sections[0].files[0].name = 'From the Floor/floor-1.mp3'; }, ['', 'floor']],
    'the list is a list of lists': [(list) => { list.sections = [list.sections]; }, ['', 'floor']],
    'null': [() => null, ['', 'floor']],
  };
  for (const lang of LANGS) {
    for (const [what, [change, sections]] of Object.entries(cases)) {
      const data = site('v1', lang);
      const list = copy(data.list);
      const changed = change(list, lang) === null ? null : list;
      // The truncated file of the audit: only the head of the PDF comes for the file whose length is -1.
      const answer = (href, o, n) => (href.endsWith('.json') ? ok(JSON.stringify(changed)) : what === 'a length of -1' && href === '/media/floor-2.pdf' ? ok(data.files[href].subarray(0, 8)) : whole(data)(href, o, n));
      for (const section of ['', 'floor']) {
        const page = open(lang, answer);
        await page.press(section);
        if (sections.includes(section)) {
          assert.equal(page.archives.length, 0, `${lang}, ${what}, ${section || 'all'}: no archive`);
          assert.equal(page.status(section).textContent, page.button(section).dataset.error, `${lang}, ${what}, ${section || 'all'}: the error in the language of the page`);
          assert.equal(page.requests.length, 1, `${lang}, ${what}: the list alone was asked for, no file`);
        } else {
          // What one button needs and the other does not (the writing; a section the other does not name) does not stop the other.
          assert.equal(page.archives.at(-1).name, `stiven-catalyst-${lang}${section ? `-${section}` : ''}-${today}.zip`, `${lang}, ${what}, ${section || 'all'}: whole`);
          assert.match(page.status(section).textContent, WORDS[lang].ready);
        }
        assert.ok(enabled(page), `${lang}, ${what}: the buttons are back`);
      }
    }
    // A list in the form the site writes it, with more or fewer sections and files than today, is a list: nothing
    // is asked of their number, and no section is asked for that the page does not offer.
    const data = site('v1', lang);
    data.list.sections.pop();
    data.list.sections[0].files.pop();
    data.list.writing.bytes = data.files['/downloads/writing.html'].length;
    data.list.sections[0].bytes = 144;
    data.list.sections[0].name = 'From the Floor';
    const page = open(lang, whole(data));
    assert.equal(Object.keys(await unzip(await page.press(''))).length, 3, `${lang}: one section of two files and the writing`);
    assert.match(page.status('').textContent, WORDS[lang].ready);
  }
});

test('N-14: a file of a sound list that fails is another thing than a list that is not sound', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const data = site('v1', lang);
    // The file is listed rightly and comes cut short: an incomplete archive with the others, the file named.
    const cut = open(lang, (href, o, n) => (href === '/media/floor-2.pdf' ? ok(data.files[href].subarray(0, 8)) : whole(data)(href, o, n)));
    const archive = await cut.press('floor');
    assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}-${WORDS[lang].suffix}.zip`);
    assert.deepEqual([...cut.status('floor').querySelectorAll('[role="listitem"]')].map((line) => line.textContent), ['floor-2.pdf']);
    assert.ok(cut.status('floor').querySelector('button'), `${lang}: a way to try again`);
    // The same file listed with a length that is none: no archive, the error, nothing to try again by.
    const list = JSON.parse(JSON.stringify(data.list));
    list.sections[0].files[1].bytes = -1;
    const bad = open(lang, (href, o, n) => (href.endsWith('.json') ? ok(JSON.stringify(list)) : whole(data)(href, o, n)));
    await bad.press('floor');
    assert.equal(bad.archives.length, 0);
    assert.equal(bad.status('floor').textContent, bad.button('floor').dataset.error);
    assert.equal(bad.status('floor').querySelector('button'), null);
  }
});

test('N-15: a page that is not the writing of this language is not the writing', { skip: !hasSite }, async () => {
  const other = { sq: 'en', en: 'de', de: 'sq' };
  for (const lang of LANGS) {
    const data = site('v1', lang);
    const real = fs.readFileSync(path.join(ROOT, '_site', 'downloads', `stiven-catalyst-writing-${lang}.html`));
    const pages = {
      'the "not found" page of a host, with 200': Buffer.from('<!doctype html><html><body><h1>404</h1></body></html>'),
      'the "not found" page of this site': fs.readFileSync(path.join(ROOT, '_site', '404.html')),
      'another page of this site, in the language of the archive': fs.readFileSync(path.join(ROOT, '_site', PREFIX[lang], 'downloads.html')),
      'the Essays page, whose parts have other names': fs.readFileSync(path.join(ROOT, '_site', PREFIX[lang], 'insights.html')),
      'the writing of another language': fs.readFileSync(path.join(ROOT, '_site', 'downloads', `stiven-catalyst-writing-${other[lang]}.html`)),
      'the writing of this language cut short': real.subarray(0, real.length - 2000),
      'the writing without its last part': Buffer.from(real.toString('utf8').replace('<h2 class="part" id="notes"', '<h2 class="part"')),
      'the writing with no language': Buffer.from(real.toString('utf8').replace(`<html lang="${lang}">`, '<html>')),
    };
    for (const [what, body] of Object.entries(pages)) {
      assert.ok(body.length > 40 && !body.equals(real), `${lang}, ${what}: another document than the writing`);
      let back = false;
      const page = open(lang, (href, o, n) => (href === '/downloads/writing.html' && !back ? ok(body, 'text/html; charset=utf-8') : href === '/downloads/writing.html' ? ok(real, 'text/html; charset=utf-8') : whole(data)(href, o, n)));
      const archive = await page.press('');
      const words = WORDS[lang];
      const media = data.list.sections.flatMap((s) => s.files.map((f) => `stiven-catalyst-${lang}/${f.name}`));
      assert.equal(archive.name, `stiven-catalyst-${lang}-${today}-${words.suffix}.zip`, `${lang}, ${what}: an incomplete archive`);
      assert.deepEqual(Object.keys(await unzip(archive)), media, `${lang}, ${what}: the media files and nothing under the name of the writing`);
      const status = page.status('');
      assert.ok(status.firstChild.textContent.startsWith(`${words.partial}: ${archive.name}. ${words.one}`), `${lang}, ${what}: ${status.textContent}`);
      assert.deepEqual([...status.querySelectorAll('[role="listitem"]')].map((line) => line.textContent), ['All the writing.html'], `${lang}, ${what}: the writing is named as missing`);
      assert.doesNotMatch(status.textContent, words.ready);
      // The writing is back: "try again" gives the whole archive, the writing of the build in it byte for byte.
      back = true;
      const second = await page.press('', status.querySelector('button'));
      assert.equal(second.name, `stiven-catalyst-${lang}-${today}.zip`, `${lang}, ${what}: whole on the second try`);
      const files = await unzip(second);
      assert.deepEqual(Object.keys(files), [...media, `stiven-catalyst-${lang}/All the writing.html`]);
      assert.ok(files[`stiven-catalyst-${lang}/All the writing.html`].equals(real), `${lang}: the writing of the build, which has no length in the list`);
      assert.match(page.status('').textContent, words.ready);
    }
    // Nothing else is sound either: no archive at all.
    const none = open(lang, (href) => (href.endsWith('.json') ? ok(JSON.stringify(data.list)) : href.endsWith('.html') ? ok(pages['the "not found" page of a host, with 200']) : new Response('', { status: 503 })));
    await none.press('');
    assert.equal(none.archives.length, 0, `${lang}: no archive when nothing is sound`);
    assert.equal(none.status('').textContent, none.button('').dataset.error);
  }
});

test('N-16: the writing is asked of the server at every "Download all"; a copy the browser kept does not pass for it', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const data = site('v1', lang);
    const versionA = writingOf(lang, 'version A');
    const versionB = writingOf(lang, 'version B');
    const name = `stiven-catalyst-${lang}/All the writing.html`;
    // The browser's cache as it answers an address it may still keep: what it got first, until it is asked to
    // fetch anew (cache: "reload"), which also replaces what it keeps.
    const browser = (server) => {
      const kept = new Map();
      return (href, options, n) => {
        if (href.endsWith('.json')) return whole(data)(href, options, n);
        if (options.cache === 'reload' || !kept.has(href)) kept.set(href, server(href));
        return ok(kept.get(href));
      };
    };
    // A · the writing changes between two downloads.
    let now = versionA;
    let page = open(lang, browser((href) => (href === '/downloads/writing.html' ? now : data.files[href])));
    assert.ok((await unzip(await page.press('')))[name].equals(versionA), `${lang}: the first archive holds version A`);
    now = versionB;
    const second = await page.press('');
    assert.ok((await unzip(second))[name].equals(versionB), `${lang}: the second archive holds version B, the writing of the server`);
    assert.equal(second.name, `stiven-catalyst-${lang}-${today}.zip`);
    assert.match(page.status('').textContent, WORDS[lang].ready);
    // The writing past the copy, every time; the media as the browser has them, never forced.
    const asked = (kind) => page.requests.filter((r) => (kind === 'writing' ? r.href.endsWith('.html') : /\.(pdf|mp3)$/.test(r.href)));
    assert.deepEqual(asked('writing').map((r) => r.cache), ['reload', 'reload'], `${lang}: the writing is fetched anew at each click`);
    assert.deepEqual([...new Set(asked('media').map((r) => r.cache))], [''], `${lang}: no media file is fetched anew`);
    assert.equal(asked('media').length, 2 * 4);
    assert.equal(page.requests.filter((r) => r.href.endsWith('.json')).length, 2, `${lang}: the list once a click, no more`);
    // A section has no writing: nothing is fetched anew for it.
    await page.press('floor');
    assert.equal(page.requests.filter((r) => r.cache === 'reload').length, 2, `${lang}: a section forces nothing`);

    // B · the page of an error was kept in place of the writing; the writing is back; "try again".
    now = Buffer.from('<!doctype html><html><body><h1>404</h1></body></html>');
    page = open(lang, browser((href) => (href === '/downloads/writing.html' ? now : data.files[href])));
    const partial = await page.press('');
    assert.equal(partial.name, `stiven-catalyst-${lang}-${today}-${WORDS[lang].suffix}.zip`);
    assert.equal(Object.keys(await unzip(partial)).length, 4);
    now = versionB;
    const retried = await page.press('', page.status('').querySelector('button'));
    assert.equal(retried.name, `stiven-catalyst-${lang}-${today}.zip`, `${lang}: "try again" gives the whole archive`);
    const files = await unzip(retried);
    assert.equal(Object.keys(files).length, 5);
    assert.ok(files[name].equals(versionB), `${lang}: with the writing of the server`);
    assert.match(page.status('').textContent, WORDS[lang].ready);
  }
});

test('the buttons are found by their section, and the list of the build gives every media file its length', { skip: !hasSite }, () => {
  for (const lang of LANGS) {
    const page = fs.readFileSync(path.join(ROOT, '_site', PREFIX[lang], 'downloads.html'), 'utf8');
    const list = JSON.parse(fs.readFileSync(path.join(ROOT, '_site', 'downloads', `all-${lang}.json`), 'utf8'));
    const sections = [...page.matchAll(/<button[^>]*data-download-all[^>]*>/g)].map(([tag]) => (tag.match(/data-section="([^"]*)"/) || [])[1] || '');
    // One button for everything, and one for each section that has more than one file, whatever their order.
    assert.deepEqual([...sections].sort(), ['', ...list.sections.filter((s) => s.files.length > 1).map((s) => s.id)].sort(), `${lang}: the buttons`);
    assert.equal(new Set(sections).size, sections.length);
    for (const section of list.sections) {
      for (const file of section.files) {
        const onDisk = fs.statSync(path.join(ROOT, '_site', file.href)).size;
        assert.equal(file.bytes, onDisk, `${lang}: ${file.href} is ${onDisk} bytes on the site`);
        assert.match(file.name, /\.(pdf|mp3)$/, `${lang}: ${file.name}`);
      }
    }
    // The writing is a page of the site, with no length in the list, and it ends as a page ends.
    assert.equal('bytes' in list.writing, false, `${lang}: the writing has no length in the list`);
    assert.match(list.writing.name, /\.html$/);
    const writing = fs.readFileSync(path.join(ROOT, '_site', list.writing.href), 'utf8');
    assert.match(writing, /^\s*<!doctype html/i, `${lang}: the writing is a page`);
    assert.match(writing, /<\/html>\s*$/i, `${lang}: and ends as one`);
    // Every button names the language and the folder of its archive, which are those of the list of the build.
    assert.deepEqual([list.lang, list.archive], [lang, `stiven-catalyst-${lang}`], `${lang}: the list of the build`);
    for (const [tag] of page.matchAll(/<button[^>]*data-download-all[^>]*>/g)) assert.ok(tag.includes(` data-lang="${lang}" data-archive="${list.archive}"`) && tag.includes(` data-download="/downloads/all-${lang}.json"`), `${lang}: ${tag.slice(0, 160)}`);
    for (const name of ['data-partial', 'data-partial-one', 'data-more', 'data-more-one', 'data-retry', 'data-suffix', 'data-done', 'data-error', 'data-busy']) assert.match(page, new RegExp(` ${name}="[^"]+"`), `${lang}: ${name}`);
    assert.ok(!page.includes('data-failed='), `${lang}: the old word for a partial archive is gone`);
    assert.match(page, /<span class="download-all-status" id="download-all-status-all" role="status" aria-live="polite"><\/span>/, `${lang}: the status is announced`);
  }
});
