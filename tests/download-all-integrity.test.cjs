// "Download all" (js/download-all.js), audit M01-04, M01-04a and M01-11. The list of the archive is of format 2:
// every PDF of the publications has its fingerprint (SHA-256) in it, and the bytes that go into the archive are
// those. An older copy of the same length is taken once more past the browser's copy and, if it is still not the
// file, left out, by name, never as "ready". A list of no format (an older one), of another format, or one in which
// a PDF of the publications has no fingerprint is no list: no file is asked for by it and there is no archive. A list
// that changes during the download is read anew once, and the archive is of one edition only. The answers of the
// network are made here; the buttons and their words are those of the built Downloads page.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(ROOT, 'src', 'js', 'download-all.js'), 'utf8');
const hasSite = fs.existsSync(path.join(ROOT, '_site', 'downloads.html'));
const PREFIX = { en: '', sq: 'sq/', de: 'de/' };
const LANGS = ['sq', 'en', 'de'];
const today = new Date().toISOString().slice(0, 10);
const READY = /^(?:Gati|Ready|Fertig): /;
const SUFFIX = { sq: 'i-paplote', en: 'incomplete', de: 'unvollstaendig' };
// The words of the page when there is no archive: the files stay one by one below.
const NONE = {
  sq: 'Arkivi nuk u krijua dot këtu. Shkarko skedarët një nga një më poshtë.',
  en: 'The archive could not be made here. Download the files one by one below.',
  de: 'Das Archiv konnte hier nicht erstellt werden. Lade die Dateien unten einzeln herunter.',
};
const sha = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const pdf = (text, length = 96) => Buffer.from(`%PDF-1.5\n${text}`.padEnd(length, ' '));
const mp3 = (text) => Buffer.concat([Buffer.from('ID3'), Buffer.from(String(text).padEnd(45, ' '))]);
const writingOf = (lang) => Buffer.from(`<!doctype html>\n<html lang="${lang}">\n<head><meta charset="utf-8"><title>Stiven Catalyst</title></head>\n<body>\n<h2 class="part" id="essays">Essays</h2>\n<h2 class="part" id="reflections">Reflections</h2>\n<h2 class="part" id="notes">Notes</h2>\n</body>\n</html>\n`);
const ok = (bytes, type = 'application/octet-stream') => new Response(bytes, { status: 200, headers: { 'content-type': type } });
const floorOf = (n) => `/media/magazine/floor-${n}/floor-${n}.pdf`;
const FOUR = floorOf(4);
const SIX = floorOf(6);

// Two editions of a site: the same addresses and the same lengths, other bytes in the PDFs of the publications.
// The list is of format 2: the PDFs of the publications carry their fingerprint, the book and the recording none.
const site = (edition, lang = 'en') => {
  const files = {
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [floorOf(n), pdf(`floor ${n} ${edition}`)])),
    '/media/books/book.pdf': pdf('the book', 128), '/media/audio/talk.mp3': mp3('talk'), '/downloads/writing.html': writingOf(lang),
  };
  const entry = (href, name) => ({ href, name, bytes: files[href].length, ...(href.startsWith('/media/magazine/') ? { sha256: sha(files[href]) } : {}) });
  const list = {
    format: 2, lang, archive: `stiven-catalyst-${lang}`,
    sections: [
      { id: 'books', name: 'Books', files: [entry('/media/books/book.pdf', 'Books/book.pdf')] },
      { id: 'review', name: 'Review', files: [entry('/media/audio/talk.mp3', 'Review/talk.mp3')] },
      { id: 'floor', name: 'From the Floor', files: [1, 2, 3, 4, 5, 6].map((n) => entry(floorOf(n), `From the Floor/floor-${n}.pdf`)) },
    ],
    writing: { href: '/downloads/writing.html', name: 'All the writing.html' },
  };
  return { files, list };
};
const whole = ({ files, list }) => (href) => (href.endsWith('.json') ? ok(JSON.stringify(list), 'application/json') : files[href] ? ok(files[href]) : new Response('not found', { status: 404 }));

// The buttons of the built Downloads page over a network made here. hash: "here" (no Web Crypto, the script works
// the fingerprint out itself) or "browser" (Web Crypto, as on the site).
const open = (lang, answer, { hash = 'here' } = {}) => {
  const page = fs.readFileSync(path.join(ROOT, '_site', PREFIX[lang], 'downloads.html'), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  const dom = new JSDOM(page, { url: `https://example.test/${PREFIX[lang]}downloads.html`, runScripts: 'outside-only' });
  const w = dom.window;
  const requests = [];
  w.fetch = async (address, options) => {
    const href = String(address).replace(/[?&]fresh=\w+$/, '');
    requests.push({ href, cache: options?.cache || '', fresh: options?.cache === 'reload' });
    return answer(href, options || {}, requests.filter((r) => r.href === href).length);
  };
  Object.defineProperty(w, 'crypto', { value: hash === 'browser' ? { subtle: crypto.webcrypto.subtle } : {}, configurable: true });
  const archives = [];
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
  // The archive this press made, or null when it made none.
  const press = async (section, element = button(section)) => {
    const before = archives.length;
    element.click();
    for (let i = 0; i < 2000 && [...d.querySelectorAll('[data-download-all]')].some((b) => b.disabled); i++) await new Promise((resolve) => setTimeout(resolve, 5));
    return archives.length > before ? archives.at(-1) : null;
  };
  const asked = (href) => requests.filter((r) => r.href === href);
  return { w, d, button, status, press, archives, requests, asked };
};
// The files of an archive by their names inside its folder, each with its bytes.
const unzip = async (archive) => {
  const data = Buffer.from(await archive.blob.arrayBuffer());
  const end = data.length - 22;
  assert.equal(data.readUInt32LE(end), 0x06054b50, 'the end record');
  const out = {};
  let at = data.readUInt32LE(end + 16);
  for (let i = 0; i < data.readUInt16LE(end + 10); i++) {
    const [size, nameLength, offset] = [data.readUInt32LE(at + 24), data.readUInt16LE(at + 28), data.readUInt32LE(at + 42)];
    const name = data.subarray(at + 46, at + 46 + nameLength).toString('utf8');
    out[name.split('/').slice(1).join('/')] = data.subarray(offset + 30 + nameLength, offset + 30 + nameLength + size);
    at += 46 + nameLength;
  }
  return out;
};
const names = (page, section) => [...page.status(section).querySelectorAll('[role="listitem"]')].map((line) => line.textContent);
const back = (page) => [...page.d.querySelectorAll('[data-download-all]')].every((b) => !b.disabled && !b.hidden);
// No archive by this list: the words of the page say so, no file was asked for, and the buttons are back.
const refused = async (page, lang, section, what) => {
  assert.equal(await page.press(section), null, `${what}: no archive`);
  assert.equal(page.status(section).textContent, NONE[lang], `${what}: the page says there is no archive, and the files stay one by one below`);
  assert.equal(page.status(section).querySelector('button'), null, `${what}: nothing is offered as an archive`);
  assert.deepEqual(page.requests.map((r) => r.href), [`/downloads/all-${lang}.json`], `${what}: no file is asked for by such a list`);
  assert.ok(back(page), `${what}: the buttons are back`);
};

test('the fingerprint worked out by the script is the SHA-256 that Node works out', () => {
  const from = script.indexOf('const K = new Uint32Array');
  const sha256Here = new Function(`${script.slice(from, script.indexOf('const sha256 = async'))}; return sha256Here;`)();
  assert.equal(sha256Here(new Uint8Array(0)), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  assert.equal(sha256Here(new TextEncoder().encode('abc')), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  for (const length of [1, 55, 56, 57, 63, 64, 65, 119, 120, 121, 1000, 65537, 1 << 20]) {
    const bytes = crypto.randomBytes(length);
    assert.equal(sha256Here(new Uint8Array(bytes)), sha(bytes), `${length} bytes`);
  }
});

test('M01-04: an older copy of the same length is not the file: once more past the browser\'s copy, then ready with the file of the list', { skip: !hasSite }, async () => {
  for (const hash of ['here', 'browser']) {
    for (const lang of LANGS) {
      const now = site('A', lang);
      const older = site('B', lang);
      assert.equal(older.files[FOUR].length, now.files[FOUR].length, 'the same length');
      assert.notEqual(sha(older.files[FOUR]), sha(now.files[FOUR]), 'other bytes');
      // The browser's copy is the older file; past the copy (cache: "reload") the server gives the file of the list.
      const page = open(lang, (href, options) => (href === FOUR && options.cache !== 'reload' ? ok(older.files[href]) : whole(now)(href)), { hash });
      const archive = await page.press('floor');
      assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}.zip`, `${hash}, ${lang}`);
      const files = await unzip(archive);
      assert.equal(Object.keys(files).length, 6);
      for (const n of [1, 2, 3, 4, 5, 6]) assert.ok(files[`From the Floor/floor-${n}.pdf`].equals(now.files[floorOf(n)]), `${hash}, ${lang}: floor-${n}.pdf is the file the list names, not the copy`);
      assert.match(page.status('floor').textContent, READY);
      assert.deepEqual(page.asked(FOUR).map((r) => r.fresh), [false, true], `${hash}, ${lang}: one more reading, past the copy, and only one`);
      assert.equal(page.asked(`/downloads/all-${lang}.json`).length, 1, 'the list was right: not read again');
      assert.equal(page.requests.length, 1 + 6 + 1, 'no other file is asked for twice');
    }
  }
});

test('M01-04: the same wrong bytes from the server too: the file is left out by name, never "ready", and "try again" completes it', { skip: !hasSite }, async () => {
  for (const hash of ['here', 'browser']) {
    for (const lang of LANGS) {
      const now = site('A', lang);
      const older = site('B', lang);
      let repaired = false;
      const page = open(lang, (href) => (href === FOUR && !repaired ? ok(older.files[href]) : whole(now)(href)), { hash });
      const archive = await page.press('floor');
      assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}-${SUFFIX[lang]}.zip`, `${hash}, ${lang}: the name says it`);
      const files = await unzip(archive);
      assert.deepEqual(Object.keys(files), [1, 2, 3, 5, 6].map((n) => `From the Floor/floor-${n}.pdf`), 'the five sound files; the other is not in the archive at all');
      assert.doesNotMatch(page.status('floor').textContent, /\bReady\b|\bGati\b|\bFertig\b/);
      assert.deepEqual(names(page, 'floor'), ['floor-4.pdf']);
      assert.deepEqual(page.asked(FOUR).map((r) => r.fresh), [false, true], 'asked for twice and no more');
      assert.equal(page.asked(`/downloads/all-${lang}.json`).length, 2, 'the list once more, and it had not changed');
      repaired = true;
      const second = await page.press('floor', page.status('floor').querySelector('button'));
      assert.equal(second.name, `stiven-catalyst-${lang}-floor-${today}.zip`);
      const whole6 = await unzip(second);
      assert.equal(Object.keys(whole6).length, 6);
      assert.ok(whole6['From the Floor/floor-4.pdf'].equals(now.files[FOUR]));
      assert.match(page.status('floor').textContent, READY);
    }
  }
});

test('M01-04a: one PDF of the publications without its fingerprint, or all of them without, is no list: nothing is fetched and nothing is called ready', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const older = site('B', lang);
    // The copy a browser might hold is the older file: by a list that left its fingerprint out it would pass.
    const answer = (data) => (href, options) => (href === FOUR && options.cache !== 'reload' ? ok(older.files[href]) : whole(data)(href));
    const one = site('A', lang);
    delete one.list.sections[2].files[3].sha256;
    assert.deepEqual(one.list.sections[2].files.map((f) => 'sha256' in f), [true, true, true, false, true, true], 'five fingerprints stay');
    for (const section of ['floor', '']) await refused(open(lang, answer(one)), lang, section, `${lang}, one fingerprint missing, ${section || 'everything'}`);
    const none = site('A', lang);
    for (const f of none.list.sections[2].files) delete f.sha256;
    for (const section of ['floor', '']) await refused(open(lang, answer(none)), lang, section, `${lang}, every fingerprint missing, ${section || 'everything'}`);
    // A section without such a PDF is not taken by that list either: the list is one thing, sound or not.
    await refused(open(lang, answer(one)), lang, 'books', `${lang}, one fingerprint missing, another section`);
  }
});

test('M01-04a: a list of no format (an older list) or of another format is no list, whatever fingerprints it has', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    for (const [what, change] of [
      ['no format, no fingerprints: the list as it was before', (list) => { delete list.format; for (const f of list.sections[2].files) delete f.sha256; }],
      ['no format, every fingerprint', (list) => { delete list.format; }],
      ['format 1', (list) => { list.format = 1; }],
      ['format 3', (list) => { list.format = 3; }],
      ['format "2", a word', (list) => { list.format = '2'; }],
      ['format null', (list) => { list.format = null; }],
    ]) {
      const data = site('A', lang);
      change(data.list);
      await refused(open(lang, whole(data)), lang, 'floor', `${lang}, ${what}`);
    }
  }
});

test('M01-04a: a fingerprint that is none makes the list no list; one that is well formed but of other bytes leaves that file out', { skip: !hasSite }, async () => {
  const right = sha(site('A').files[FOUR]);
  for (const [what, value] of [['a word', 'not-a-fingerprint'], ['capitals', right.toUpperCase()], ['too short', right.slice(1)], ['too long', `${right}0`], ['a number', 12], ['nothing', null], ['empty', ''], ['a list', [right]]]) {
    const data = site('A');
    data.list.sections[2].files[3].sha256 = value;
    await refused(open('en', whole(data)), 'en', 'floor', what);
  }
  // A fingerprint given for a file that needs none (the book) is held to the same form, and checked like the others.
  const book = site('A');
  book.list.sections[0].files[0].sha256 = 'abc';
  await refused(open('en', whole(book)), 'en', 'books', 'a fingerprint that is none on the book');
  for (const hash of ['here', 'browser']) {
    for (const lang of LANGS) {
      // Well formed, and the fingerprint of other bytes (those of the file of another edition): the list is a list,
      // the file of the server is not the file it names. Left out, by name; the other five are in the archive.
      const data = site('A', lang);
      data.list.sections[2].files[3].sha256 = sha(site('B', lang).files[FOUR]);
      const page = open(lang, whole(data), { hash });
      const archive = await page.press('floor');
      assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}-${SUFFIX[lang]}.zip`, `${hash}, ${lang}`);
      assert.deepEqual(Object.keys(await unzip(archive)), [1, 2, 3, 5, 6].map((n) => `From the Floor/floor-${n}.pdf`));
      assert.deepEqual(names(page, 'floor'), ['floor-4.pdf']);
      assert.doesNotMatch(page.status('floor').textContent, /\bReady\b|\bGati\b|\bFertig\b/);
      assert.deepEqual(page.asked(FOUR).map((r) => r.fresh), [false, true]);
      assert.ok(back(page));
    }
  }
  const wrongBook = site('A');
  wrongBook.list.sections[0].files[0].sha256 = sha(Buffer.from('other bytes'));
  const page = open('en', whole(wrongBook));
  assert.equal(await page.press('books'), null, 'the only file of the section is not the file: no archive');
  assert.deepEqual(page.asked('/media/books/book.pdf').map((r) => r.fresh), [false, true]);
});

test('M01-11: the edition changes on the server during the download, lengths unchanged: the archive holds one edition only', { skip: !hasSite }, async () => {
  for (const hash of ['here', 'browser']) {
    for (const lang of LANGS) {
      const one = site('edition 1', lang);
      const two = site('edition 2', lang);
      for (const href of [FOUR, SIX]) assert.equal(one.files[href].length, two.files[href].length, 'the same lengths');
      const listAt = `/downloads/all-${lang}.json`;
      // The newer edition goes online after the second file was fetched: the list and every file from then on.
      const live = (page) => page.requests.some((r) => r.href === floorOf(2));
      const page = open(lang, (href, options) => {
        const now = live(page) ? two : one;
        // The browser kept what it fetched: without "reload" a file fetched before comes as it was then.
        if (!href.endsWith('.json') && options.cache !== 'reload' && page.kept[href]) return ok(page.kept[href]);
        if (!href.endsWith('.json')) page.kept[href] = now.files[href];
        return whole(now)(href);
      }, { hash });
      page.kept = {};
      const archive = await page.press('floor');
      assert.equal(archive.name, `stiven-catalyst-${lang}-floor-${today}.zip`, `${hash}, ${lang}`);
      const files = await unzip(archive);
      assert.equal(Object.keys(files).length, 6);
      for (const n of [1, 2, 3, 4, 5, 6]) assert.ok(files[`From the Floor/floor-${n}.pdf`].equals(two.files[floorOf(n)]), `${hash}, ${lang}: floor-${n}.pdf is of the newer edition`);
      assert.match(page.status('floor').textContent, READY);
      assert.equal(page.asked(listAt).length, 2, 'the list is read anew once');
      // The newer list is online but one file of the older edition is still handed out: left out, never mixed in.
      const lagging = open(lang, (href, options) => {
        const now = live(lagging) ? two : one;
        if (href === floorOf(1)) return ok(one.files[href]);
        if (!href.endsWith('.json') && options.cache !== 'reload' && lagging.kept[href]) return ok(lagging.kept[href]);
        if (!href.endsWith('.json')) lagging.kept[href] = now.files[href];
        return whole(now)(href);
      }, { hash });
      lagging.kept = {};
      const partial = await lagging.press('floor');
      assert.equal(partial.name, `stiven-catalyst-${lang}-floor-${today}-${SUFFIX[lang]}.zip`);
      const kept = await unzip(partial);
      assert.deepEqual(Object.keys(kept), [2, 3, 4, 5, 6].map((n) => `From the Floor/floor-${n}.pdf`));
      for (const n of [2, 3, 4, 5, 6]) assert.ok(kept[`From the Floor/floor-${n}.pdf`].equals(two.files[floorOf(n)]));
      assert.deepEqual(names(lagging, 'floor'), ['floor-1.pdf']);
      assert.equal(lagging.asked(listAt).length, 2);
    }
  }
});

test('the book, the recording and the writing go in as before: no fingerprint is asked of them, and nothing is fetched twice', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const data = site('A', lang);
    assert.deepEqual(data.list.sections.map((s) => s.files.filter((f) => f.sha256).length), [0, 0, 6]);
    const page = open(lang, whole(data), { hash: 'browser' });
    const archive = await page.press('');
    assert.equal(archive.name, `stiven-catalyst-${lang}-${today}.zip`);
    const files = await unzip(archive);
    assert.deepEqual(Object.keys(files), ['Books/book.pdf', 'Review/talk.mp3', ...[1, 2, 3, 4, 5, 6].map((n) => `From the Floor/floor-${n}.pdf`), 'All the writing.html']);
    assert.ok(files['Books/book.pdf'].equals(data.files['/media/books/book.pdf']));
    assert.ok(files['Review/talk.mp3'].equals(data.files['/media/audio/talk.mp3']));
    assert.ok(files['All the writing.html'].equals(data.files['/downloads/writing.html']));
    assert.match(page.status('').textContent, READY);
    // The list, eight files as the browser has them, and the writing from the server: ten requests, none repeated.
    assert.deepEqual(page.requests.map((r) => r.cache), ['no-store', '', '', '', '', '', '', '', '', 'reload']);
  }
});

test('the list of the build: format 2, and every PDF of the publications has the fingerprint of the file on the site; no other file has one', { skip: !hasSite }, () => {
  for (const lang of LANGS) {
    const list = JSON.parse(fs.readFileSync(path.join(ROOT, '_site', 'downloads', `all-${lang}.json`), 'utf8'));
    assert.equal(list.format, 2, `${lang}: the format`);
    const files = list.sections.flatMap((s) => s.files);
    const ofPublications = files.filter((f) => /^\/media\/magazine\/.+\.pdf$/i.test(f.href));
    assert.ok(ofPublications.length >= 220, `${lang}: ${ofPublications.length} PDFs of the publications`);
    for (const file of files) {
      const needs = ofPublications.includes(file);
      assert.equal('sha256' in file, needs, `${lang}: ${file.href}`);
      if (needs) assert.equal(file.sha256, sha(fs.readFileSync(path.join(ROOT, '_site', file.href))), `${lang}: ${file.href}`);
    }
    assert.equal('sha256' in list.writing, false);
    // The words the reader gets when a list is not taken are those of the page, in its language.
    const page = fs.readFileSync(path.join(ROOT, '_site', PREFIX[lang], 'downloads.html'), 'utf8');
    assert.ok(page.includes(`data-error="${NONE[lang]}"`), `${lang}: the words for "no archive"`);
  }
});
