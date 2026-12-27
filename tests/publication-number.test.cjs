// A publication asked for by its number (js/publication-number.js, read by js/search.js and js/library.js; audit
// K-01, K-02, K-03, K-05, K-06): "Management Review 23", "Nr. 23", "23", "Volume 23" lead to that issue or volume on
// the Search page and in the Library, in the three languages; a year in a text, "5S" or "top 10" stay ordinary
// searches; a number nobody published is not answered by how many issues there are; the workbook is found by
// "coaching"; and one match is written in the singular. The pages are read as built, over the catalogue of the build.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const SITE = path.join(ROOT, '_site');
const source = (name) => fs.readFileSync(path.join(ROOT, 'src', 'js', name), 'utf8');
const hasSite = fs.existsSync(path.join(SITE, 'library.html')) && fs.existsSync(path.join(ROOT, '.cache', 'catalogue', 'en.json'));
const PREFIX = { en: '', sq: 'sq/', de: 'de/' };
const LANGS = ['sq', 'en', 'de'];
const SERIES = ['management-review', 'operational-treatise', 'from-the-floor'];
const catalogue = (lang) => JSON.parse(fs.readFileSync(path.join(ROOT, '.cache', 'catalogue', `${lang}.json`), 'utf8'));
const numbered = (lang) => catalogue(lang).filter((item) => SERIES.includes(item.series) && Number.isInteger(item.number));
const built = (lang, file) => fs.readFileSync(path.join(SITE, PREFIX[lang], file), 'utf8');
const withoutScripts = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

// The rule alone, as a page loads it.
const rule = () => {
  const window = {};
  vm.runInNewContext(source('publication-number.js'), { window });
  return window.publicationNumber;
};
const PUBLICATIONS = [
  { series: 'management-review', names: ['Management Review'] },
  { series: 'operational-treatise', volumes: true, names: ['Operational Treatise', 'Traktati operacional', 'Traktat operacional', 'Operativer Traktat'] },
  { series: 'from-the-floor', names: ['From the Floor', 'Nga terreni', 'Aus der Praxis'] },
];

// The Search page of a language over its index; numbers: false leaves the rule out, as the page was before.
const openSearch = (lang, { numbers = true } = {}) => {
  const index = JSON.parse(built(lang, 'search-index.json'));
  const dom = new JSDOM(withoutScripts(built(lang, 'search.html')), { url: `https://example.test/${PREFIX[lang]}search.html`, runScripts: 'outside-only' });
  const w = dom.window;
  w.HTMLElement.prototype.focus = () => {};
  w.fetch = async () => ({ json: async () => index });
  if (numbers) w.eval(source('publication-number.js'));
  w.eval(source('search.js'));
  const search = async (text) => {
    w.document.querySelector('[data-search-input]').value = text;
    w.document.querySelector('[data-search] form').dispatchEvent(new w.Event('submit', { cancelable: true }));
    await tick(); await tick();
    return { count: w.document.querySelector('[data-search-count]').textContent, results: [...w.document.querySelectorAll('[data-search-results] li a')].map((a) => a.getAttribute('href')) };
  };
  return { w, index, search };
};

// The Library of a language. Rows: what is shown, a collection with the issues it shows, in their order on the page.
const openLibrary = (lang, address = 'library.html') => {
  const dom = new JSDOM(withoutScripts(built(lang, 'library.html')), { url: `https://example.test/${PREFIX[lang]}${address}`, runScripts: 'outside-only' });
  const w = dom.window;
  w.eval(source('publication-number.js'));
  w.eval(source('library.js'));
  const d = w.document;
  const rows = () => [...d.querySelectorAll('[data-library-item]')].filter((row) => !row.hidden).map((row) => {
    const box = row.querySelector('[data-library-issues]');
    return { id: row.dataset.id, kind: row.dataset.kind, open: box ? box.open : null, label: box ? row.querySelector('[data-library-issues-label]').textContent : null,
      issues: box ? [...row.querySelectorAll('[data-library-issue]')].filter((issue) => !issue.hidden).map((issue) => issue.getAttribute('href')) : null };
  });
  const type = (text) => { const input = d.querySelector('[data-library-search]'); input.value = text; input.dispatchEvent(new w.Event('input')); return rows(); };
  const order = () => [...d.querySelectorAll('[data-library-issue]')].map((issue) => issue.dataset.id);
  return { w, d, rows, type, order, count: () => d.querySelector('[data-library-count]').textContent, empty: () => !d.querySelector('[data-library-empty]').hidden };
};

test('the rule: a name, a word for "number" or "volume" and one number of up to three digits, and nothing else', () => {
  const { parse, is } = rule();
  // A copy, so the answer can be compared with an object of this file.
  const copy = (answer) => answer && { ...answer };
  const ask = (query) => copy(parse(query, PUBLICATIONS));
  const review = { number: 23, series: 'management-review' };
  for (const query of ['Management Review 23', 'management review nr. 23', 'MANAGEMENT REVIEW No 23', 'Management Review, Nr.23', 'Management Review 023', 'Management Review issue 23', 'Management Review Ausgabe 23', '23 Management Review']) assert.deepEqual(ask(query), review, query);
  for (const query of ['23', '023', 'Nr. 23', 'No. 23', 'nr 23', 'Numri 23', 'Nummer 23', '#23']) assert.deepEqual(ask(query), { number: 23, series: '' }, query);
  for (const query of ['Vëllimi 23', 'vellimi 23', 'Volume 23', 'Vol. 23', 'Band 23', 'Operational Treatise 23', 'Traktati operacional 23', 'Operativer Traktat Band 23', 'Operational Treatise Nr. 23']) assert.deepEqual(ask(query), { number: 23, series: 'operational-treatise' }, query);
  for (const query of ['Nga terreni 6', 'From the Floor 6', 'Aus der Praxis Nr. 6', 'nga terreni nr 06']) assert.deepEqual(ask(query), { number: 6, series: 'from-the-floor' }, query);
  // Ordinary searches: a year, a word beside the number, two numbers, two publications, a volume of the Review.
  for (const query of ['', '   ', '1907', '2026', '5S', '10 vjet', '10 years', 'top 10', '5 why', 'Management Review', 'Nr.', 'Volume', '23 24', '0', '000', 'Management Review Volume 3', 'Management Review Nga terreni 3', 'kaizen 23', 'Management Review 23 kaizen', '2.5', '10%', '10 %', '€ 5', '5€', '24/7', '1,5', '10:30', '23°']) assert.equal(ask(query), null, JSON.stringify(query));
  // Without the names of the page the number alone is still read; a volume has no publication to belong to.
  assert.deepEqual(copy(parse('Nr. 5')), { number: 5, series: '' });
  assert.equal(parse('Volume 5'), null);
  assert.equal(is(review, 'management-review', 23), true);
  assert.equal(is(review, 'management-review', '23'), true, 'the number as the page carries it');
  assert.equal(is(review, 'operational-treatise', 23), false);
  assert.equal(is({ number: 23, series: '' }, 'operational-treatise', 23), true);
  for (const none of [null, undefined, '']) assert.equal(is({ number: 23, series: '' }, 'management-review', none), false, 'a special edition has no number');
  assert.equal(is(null, 'management-review', 23), false);
});

test('the two pages read the number by one rule, loaded before their own script', () => {
  for (const [page, script] of [['pages/search.njk', 'search.js'], ['pages/library.njk', 'library.js']]) {
    const template = fs.readFileSync(path.join(ROOT, 'src', '_includes', page), 'utf8');
    const first = template.indexOf("'/js/publication-number.js' | assetUrl");
    assert.ok(first > 0 && first < template.indexOf(`'/js/${script}' | assetUrl`), `${page}: the rule comes first`);
    assert.match(template, /data-publications='\{\{ publicationNames \| dump \}\}'/, `${page}: the names of the publications`);
    const code = source(script);
    assert.match(code, /window\.publicationNumber/, `${script} reads the shared rule`);
    assert.ok(!/management-review|operational-treatise|from-the-floor|\\d\{1,3\}/.test(code), `${script} keeps no rule of its own`);
  }
});

test('the index carries the number and the publication of the catalogue, for the numbered pieces only', { skip: !hasSite }, async () => {
  const { indexEntry } = await import('../lib/search-index.js');
  assert.deepEqual(indexEntry({ kind: 'issue', title: 'T', summary: 'S', body: 'B', url: '/u', series: 'management-review', number: 7 }), { k: 'issue', t: 'T', s: 'S', b: 'B', u: '/u', n: 7, c: 'management-review' });
  // An essay has a number in its series too: it is not a publication, and gets no number in the index.
  assert.deepEqual(indexEntry({ kind: 'essay', title: 'T', summary: '', body: '', url: '/e', series: 'ten-years', number: 7 }), { k: 'essay', t: 'T', s: '', b: '', u: '/e' });
  assert.deepEqual(indexEntry({ kind: 'issue', title: 'Special', summary: '', body: '', url: '/s', series: 'management-review', number: null }), { k: 'issue', t: 'Special', s: '', b: '', u: '/s' });
  for (const lang of LANGS) {
    const index = JSON.parse(built(lang, 'search-index.json'));
    const expected = numbered(lang).map((item) => [item.url, item.number, item.series]);
    assert.ok(expected.length > 200, `${lang}: the catalogue has its numbered pieces`);
    assert.deepEqual(index.filter((item) => 'n' in item || 'c' in item).map((item) => [item.u, item.n, item.c]), expected, `${lang}: n and c are those of the catalogue`);
    // The Library carries the same number on the same issue.
    const page = built(lang, 'library.html');
    const onPage = [...page.matchAll(/<a class="library-issue" href="([^"]*)" data-library-issue data-id="[^"]*"(?: data-number="(\d+)")?/g)].map((match) => [match[1], match[2] ? Number(match[2]) : null]);
    const byUrl = Object.fromEntries(catalogue(lang).map((item) => [item.url, item.number]));
    assert.ok(onPage.length >= expected.length);
    for (const [url, number] of onPage) assert.equal(number, byUrl[url], `${lang}: ${url}`);
  }
});

test('Search: every numbered piece is the first result for its name and number, in the three languages', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const { w, search } = openSearch(lang);
    const names = Object.fromEntries(JSON.parse(w.document.querySelector('[data-search]').dataset.publications).map((item) => [item.series, item.names]));
    assert.deepEqual(Object.keys(names), SERIES, `${lang}: the names on the page`);
    for (const item of numbered(lang)) {
      const pad = String(item.number).padStart(2, '0');
      for (const name of names[item.series]) {
        for (const query of [`${name} ${item.number}`, `${name} Nr. ${pad}`, `${name} No. ${item.number}`]) {
          const { results } = await search(query);
          assert.equal(results[0], item.url, `${lang}: ${query}`);
        }
      }
      if (item.series === 'operational-treatise') for (const word of ['Vëllimi', 'Volume', 'Band']) assert.equal((await search(`${word} ${item.number}`)).results[0], item.url, `${lang}: ${word} ${item.number}`);
    }
  }
});

test('Search: the cases of the audit, and ordinary searches left as they were', { skip: !hasSite }, async () => {
  for (const lang of LANGS) {
    const { search } = openSearch(lang);
    const before = openSearch(lang, { numbers: false });
    const url = Object.fromEntries(numbered(lang).map((item) => [`${item.series}:${item.number}`, item.url]));
    const review = (n) => url[`management-review:${n}`];
    const first = async (query, n = 1) => (await search(query)).results.slice(0, n);
    for (const query of ['Management Review 23', 'Nr. 23', 'No. 23']) assert.deepEqual(await first(query), [review(23)], `${lang}: ${query}`);
    // No. 190 before No. 83, which holds the year 1907 in its text; and 1907 still finds No. 83.
    for (const query of ['Management Review 190', 'Management Review Nr. 190', '190']) {
      const { results } = await search(query);
      assert.equal(results[0], review(190), `${lang}: ${query}`);
      if (results.includes(review(83))) assert.ok(results.indexOf(review(83)) > 0, `${lang}: ${query}, No. 83 after`);
    }
    assert.ok((await search('1907')).results.includes(review(83)), `${lang}: 1907 finds No. 83`);
    // A bare number: the issue of the Review, then the volume of the treatise, then the magazine, where they exist.
    assert.deepEqual(await first('23', 2), [review(23), url['operational-treatise:23']], `${lang}: 23`);
    assert.deepEqual(await first('1', 3), [review(1), url['operational-treatise:1'], url['from-the-floor:1']], `${lang}: 1`);
    for (const query of ['01', '10', '123']) assert.deepEqual(await first(query), [review(Number(query))], `${lang}: ${query}`);
    for (const query of ['Vëllimi 23', 'Volume 23', 'Band 23', 'vellimi 23']) {
      const { results } = await search(query);
      assert.equal(results[0], url['operational-treatise:23'], `${lang}: ${query}`);
      assert.ok(results.indexOf(review(23)) !== 0, `${lang}: ${query}, not the Review`);
    }
    for (const query of ['Nga terreni 6', 'From the Floor 6', 'Aus der Praxis 6']) assert.deepEqual(await first(query), [url['from-the-floor:6']], `${lang}: ${query}`);
    // Ordinary searches: the same results in the same order as without the rule.
    for (const query of ['1907', '5S', '10 vjet', '10 years', '10 Jahre', 'top 10', 'handover', 'KPI', 'Management Review', 'kaizen 5', 'C#', 'R']) {
      assert.deepEqual(await search(query), await before.search(query), `${lang}: ${query} is an ordinary search`);
    }
    // A number nobody published: no issue leads, and the search is the ordinary one.
    const missing = Math.max(...numbered(lang).filter((item) => item.series === 'management-review').map((item) => item.number)) + 1;
    for (const query of [`Management Review ${missing}`, `${missing}`]) assert.deepEqual(await search(query), await before.search(query), `${lang}: ${query}`);
    // What was found before is still found: the piece asked for is added in front, nothing is taken away.
    for (const query of ['23', '1', '190', 'Nr. 23']) {
      const now = (await search(query)).count;
      const old = (await before.search(query)).count;
      assert.ok(Number(now.match(/\d+(?!.*\d)/)?.[0] || 0) >= Number(old.match(/\d+(?!.*\d)/)?.[0] || 0), `${lang}: ${query}: ${old} → ${now}`);
    }
  }
});

test('Search: "coaching" finds the workbook and keeps what else it found; 0, 1 and 2 results are named rightly', { skip: !hasSite }, async () => {
  const one = { sq: '1 rezultat', en: '1 result', de: '1 Ergebnis' };
  const two = { sq: '2 rezultate', en: '2 results', de: '2 Ergebnisse' };
  for (const lang of LANGS) {
    const { w, index, search } = openSearch(lang);
    const before = openSearch(lang, { numbers: false });
    const workbooks = index.filter((item) => item.k === 'coaching');
    assert.ok(workbooks.length >= 1, `${lang}: a workbook in the index`);
    for (const query of ['coaching', 'Coaching', 'COACHING']) {
      const { results } = await search(query);
      for (const workbook of workbooks) assert.ok(results.includes(workbook.u), `${lang}: ${query} finds ${workbook.u}`);
    }
    // The name of the kind is in the text of the workbooks only: a book is found by "coaching" only if it says the word.
    for (const item of index.filter((entry) => entry.k === 'book')) assert.ok(!/^Coaching · /.test(item.b), `${lang}: ${item.u} is a book, not a workbook`);
    for (const workbook of workbooks) assert.match(workbook.b, /^Coaching · /, `${lang}: the public name, once`);
    // What else says "coaching" is still found, and the formats tell the workbook from the rest.
    const others = index.filter((item) => item.k !== 'coaching' && /coaching/i.test(`${item.t} ${item.s} ${item.b}`)).map((item) => item.u);
    const { results } = await search('coaching');
    for (const other of others) assert.ok(results.includes(other), `${lang}: ${other} is still found`);
    assert.equal(results.length, others.length + workbooks.length, `${lang}: nothing else`);
    const chip = w.document.querySelector('[data-search-formats] [data-format="coaching"]');
    if (others.length) { assert.equal(chip.hidden, false); assert.equal(chip.querySelector('[data-chip-count]').textContent, String(workbooks.length)); }
    // The technical names of the kinds are not words of the index.
    for (const word of ['treatise:', 'issue:', 'floor:']) assert.deepEqual(await search(word.replace(':', 'zzq')), await before.search(word.replace(':', 'zzq')));
    // The count in the singular and in the plural.
    assert.equal((await search('zzqx nothing')).count, w.document.querySelector('[data-search]').dataset.noneLabel, `${lang}: nothing`);
    assert.equal((await search('Vëllimi 23')).count, one[lang], `${lang}: one`);
    assert.equal((await search('Management Review 190')).count, two[lang], `${lang}: two`);
  }
});

test('Library: every numbered piece is shown first in its own collection, opened, for its name and number', { skip: !hasSite }, () => {
  for (const lang of LANGS) {
    const library = openLibrary(lang);
    const names = Object.fromEntries(JSON.parse(library.d.querySelector('[data-library]').dataset.publications).map((item) => [item.series, item.names]));
    for (const item of numbered(lang)) {
      const pad = String(item.number).padStart(2, '0');
      for (const query of [`${names[item.series][0]} ${item.number}`, `${names[item.series].at(-1)} Nr. ${pad}`, `${names[item.series][0]} No. ${item.number}`]) {
        const rows = library.type(query);
        const collections = rows.filter((row) => row.issues);
        assert.deepEqual(collections.map((row) => row.id), [`collection:${item.series}`], `${lang}: ${query}: its collection alone`);
        assert.equal(rows[0].id, `collection:${item.series}`, `${lang}: ${query}: the collection first`);
        assert.equal(collections[0].issues[0], item.url, `${lang}: ${query}: the issue first`);
        assert.equal(collections[0].open, true, `${lang}: ${query}: opened`);
      }
    }
  }
});

test('Library: the cases of the audit, a number nobody published, the singular, and the list back as it was', { skip: !hasSite }, () => {
  const one = { sq: '1 rezultat', en: '1 matching', de: '1 Treffer' };
  const some = { sq: /^\d+ rezultate$/, en: /^\d+ matching$/, de: /^\d+ Treffer$/ };
  for (const lang of LANGS) {
    const library = openLibrary(lang);
    const url = Object.fromEntries(numbered(lang).map((item) => [`${item.series}:${item.number}`, item.url]));
    const original = library.order();
    const first = library.rows();
    const all = library.count();
    const collection = (rows, series) => rows.find((row) => row.id === `collection:${series}`);
    // "23": the Review first with No. 23 leading, then the treatise with volume 23 leading; the collection's place
    // and the issue's place inside it are two things.
    let rows = library.type('23');
    assert.deepEqual(rows.filter((row) => row.issues).map((row) => row.id), ['collection:management-review', 'collection:operational-treatise'], `${lang}: 23, the collections`);
    assert.equal(rows[0].id, 'collection:management-review');
    assert.equal(collection(rows, 'management-review').issues[0], url['management-review:23']);
    assert.equal(collection(rows, 'operational-treatise').issues[0], url['operational-treatise:23']);
    assert.ok(collection(rows, 'management-review').issues.length > 1, `${lang}: 23 is still found as a word in other issues`);
    assert.match(collection(rows, 'management-review').label, some[lang]);
    assert.equal(collection(rows, 'operational-treatise').label, one[lang], `${lang}: one match in the singular`);
    for (const query of ['1', '01', '10', '123']) {
      rows = library.type(query);
      assert.equal(rows[0].id, 'collection:management-review', `${lang}: ${query}`);
      assert.equal(rows[0].issues[0], url[`management-review:${Number(query)}`], `${lang}: ${query}: the exact number first`);
    }
    for (const query of ['Nr. 23', 'No. 23']) {
      rows = library.type(query);
      assert.deepEqual(rows.map((row) => [row.id, row.issues, row.label]), [['collection:management-review', [url['management-review:23']], one[lang]], ['collection:operational-treatise', [url['operational-treatise:23']], one[lang]]], `${lang}: ${query}`);
    }
    for (const query of ['Management Review 190', 'Management Review Nr. 190', '190']) {
      rows = library.type(query);
      assert.deepEqual([rows[0].id, rows[0].issues[0], rows[0].open], ['collection:management-review', url['management-review:190'], true], `${lang}: ${query}`);
    }
    for (const query of ['Vëllimi 23', 'Volume 23', 'Band 23']) {
      rows = library.type(query);
      assert.deepEqual(rows.map((row) => [row.id, row.issues[0]]), [['collection:operational-treatise', url['operational-treatise:23']]], `${lang}: ${query}`);
    }
    for (const query of ['Nga terreni 6', 'From the Floor 6', 'Aus der Praxis 6']) {
      rows = library.type(query);
      assert.deepEqual(rows.map((row) => [row.id, row.issues[0]]), [['collection:from-the-floor', url['from-the-floor:6']]], `${lang}: ${query}`);
    }
    // A number nobody published, taken from the catalogue: how many issues there are is not an issue.
    for (const series of SERIES) {
      const count = catalogue(lang).filter((item) => item.series === series && ['issue', 'treatise', 'floor'].includes(item.kind)).length;
      const missing = Math.max(...numbered(lang).filter((item) => item.series === series).map((item) => item.number)) + 1;
      const name = JSON.parse(library.d.querySelector('[data-library]').dataset.publications).find((item) => item.series === series).names[0];
      for (const number of new Set([missing, count])) {
        if (url[`${series}:${number}`]) continue;
        rows = library.type(`${name} ${number}`);
        assert.deepEqual(rows, [], `${lang}: ${name} ${number} does not exist`);
        assert.equal(library.empty(), true, `${lang}: ${name} ${number}: the page says nothing was found`);
      }
    }
    // Ordinary words are looked for as before: a year is not in titles, and the name alone finds the collection, closed.
    assert.deepEqual(library.type('1907').filter((row) => row.issues && row.issues.some((href) => /nr-190\./.test(href))), [], `${lang}: 1907 is not No. 190`);
    rows = library.type('Management Review');
    assert.equal(rows[0].id, 'collection:management-review');
    assert.equal(rows[0].open, false, `${lang}: the name alone leaves the collection closed`);
    // Zero, one and two matches.
    assert.equal(library.type('zzqx nothing').length, 0);
    assert.match(library.count(), /^0 /, `${lang}: nothing`);
    assert.match((library.type('Volume 23'), library.count()), /^1 /, `${lang}: one entry`);
    assert.match((library.type('Nr. 23'), library.count()), /^2 /, `${lang}: two entries`);
    // A format stays chosen with a number typed, and wins over it.
    library.d.querySelector('[data-format="essay"]').click();
    assert.deepEqual(library.type('Management Review 23'), [], `${lang}: no issue among the essays`);
    library.d.querySelector('[data-format="publication"]').click();
    assert.deepEqual(library.rows().map((row) => row.id), ['collection:management-review'], `${lang}: among the publications`);
    assert.match(library.w.location.search, /format=publication/);
    // "Show more" still limits a long answer: the first page of rows, the rest behind the button.
    library.d.querySelector('[data-format=""]').click();
    rows = library.type('1');
    assert.equal(rows.length, 24, `${lang}: the first page`);
    assert.equal(library.d.querySelector('[data-library-more]').hidden, false);
    // The search taken away: the issues back in their order, none hidden, the collections closed, the first page as it was.
    library.d.querySelector('[data-library-clear]').click();
    assert.deepEqual(library.order(), original, `${lang}: the order of the issues is back`);
    assert.deepEqual(library.rows(), first, `${lang}: the first page is back`);
    assert.equal(library.count(), all);
    assert.equal(library.w.location.search, '', `${lang}: nothing left in the address`);
    assert.equal([...library.d.querySelectorAll('[data-library-issue]')].some((issue) => issue.hidden), false);
    // An address with the question opens on the same answer, and a collection opened by hand stays open afterwards.
    const shared = openLibrary(lang, `library.html?q=${encodeURIComponent('Management Review 23')}`);
    assert.deepEqual(shared.rows().map((row) => [row.id, row.issues, row.open]), [['collection:management-review', [url['management-review:23']], true]], `${lang}: shared address`);
  }
});
