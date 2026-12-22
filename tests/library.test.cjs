// The Library (lib/library.js, pages/library.njk): one page per language that lists the catalogue once. The books
// and the publications first, a numbered publication as one collection that holds its issues, the essays series by
// series, the reflections the newest first, the field notes as one collection and never as rows.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const hasSite = fs.existsSync('_site/library.html') && fs.existsSync('.cache/catalogue/en.json');
const built = (file) => fs.readFileSync(path.join('_site', file), 'utf8');
const json = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const LANGS = [['en', '', 'Library'], ['de', 'de/', 'Bibliothek'], ['sq', 'sq/', 'Biblioteka']];
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const rowsOf = (page) => [...page.matchAll(/<(?:a|div) class="library-(?:row|collection)[^"]*"[^>]*\sdata-library-item[^>]*>/g)].map(([tag]) => ({
  id: attr(tag, 'data-id'), kind: attr(tag, 'data-kind'), group: attr(tag, 'data-group'), series: attr(tag, 'data-series'), situations: attr(tag, 'data-situations'), date: attr(tag, 'data-date'),
}));
const decode = (text) => text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const issuesOf = (page) => [...page.matchAll(/<a class="library-issue"[^>]*>/g)].map(([tag]) => ({ id: attr(tag, 'data-id'), url: attr(tag, 'href'), summary: decode(attr(tag, 'data-summary') || '') }));

test('the view of the Library: collections hold their issues, the notes are counted, nothing is listed twice', async () => {
  const { libraryView } = await import('../lib/library.js');
  const entry = (id, kind, extra = {}) => ({ id, kind, title: id, summary: '', url: `/${id}`, date: '', series: '', number: null, category: '', problems: [], ...extra });
  const entries = [
    entry('essay:b', 'essay', { series: 'second', number: 1, date: '2026-10-02', problems: ['handover'] }),
    entry('essay:a2', 'essay', { series: 'first', number: 2, date: '2026-10-03', problems: ['handover', 'new-role'] }),
    entry('essay:a1', 'essay', { series: 'first', number: 1, date: '2026-10-01' }),
    entry('reflection:old', 'reflection', { date: '2026-09-01' }), entry('reflection:new', 'reflection', { date: '2026-11-01' }),
    entry('note:1', 'note', { date: '2026-09-05' }), entry('note:2', 'note', { date: '2026-09-09' }),
    entry('issue:1', 'issue', { series: 'management-review', number: 1, date: '2026-09' }), entry('issue:2', 'issue', { series: 'management-review', number: 2, date: '2026-10' }),
    entry('issue:special', 'issue', { series: 'management-review' }),
    entry('guide:tools-guide', 'guide'), entry('podcast:podcast', 'podcast'), entry('book:one', 'book'), entry('coaching:one', 'coaching'),
  ];
  const view = libraryView(entries, {
    seriesOrder: [{ id: 'first' }, { id: 'empty' }, { id: 'second' }],
    collections: [{ kind: 'issue', series: 'management-review', title: 'Review' }, { kind: 'treatise', series: 'operational-treatise', title: 'None yet' }],
    notes: { url: '/field-notes.html', title: 'Field Notes' },
  });
  assert.deepEqual(view.books.map((item) => item.id), ['book:one']);
  assert.deepEqual(view.coaching.map((item) => item.id), ['coaching:one'], 'a workbook is not among the books');
  assert.deepEqual(view.collections.map((item) => [item.id, item.date, item.issues.map((issue) => issue.id)]), [['collection:management-review', '2026-10', ['issue:2', 'issue:1', 'issue:special']]], 'the newest number first, a collection without issues left out');
  assert.deepEqual(view.singles.map((item) => item.id), ['guide:tools-guide', 'podcast:podcast']);
  assert.deepEqual([view.notes.id, view.notes.count, view.notes.date], ['collection:field-notes', 2, '2026-09-09']);
  assert.deepEqual(view.series.map((series) => [series.id, series.items.map((item) => item.id)]), [['first', ['essay:a1', 'essay:a2']], ['second', ['essay:b']]], 'series in their order, essays by number');
  assert.deepEqual(view.reflections.map((item) => item.id), ['reflection:new', 'reflection:old']);
  assert.equal(view.rows, 1 + 1 + 1 + 2 + 1 + 3 + 2);
  assert.deepEqual(view.counts, { book: 1, coaching: 1, publication: 3, notes: 1, essay: 3, reflection: 2 });
  assert.deepEqual(view.situations, ['handover', 'new-role']);
  assert.equal(libraryView(entries.filter((item) => item.kind !== 'note'), { notes: { url: '/x' } }).notes, null);
});

test('the Library of each language lists the catalogue of the build once, in the arranged order', { skip: !hasSite }, () => {
  const series = json('src/_data/essaySeries.json').map((entry) => entry.id);
  const ids = {};
  for (const [lang, prefix] of LANGS) {
    const page = built(`${prefix}library.html`);
    const catalogue = json(`.cache/catalogue/${lang}.json`);
    const rows = rowsOf(page);
    const issues = issuesOf(page);
    const numbered = catalogue.filter((item) => ['issue', 'treatise', 'floor'].includes(item.kind));
    const single = catalogue.filter((item) => !['issue', 'treatise', 'floor', 'note'].includes(item.kind));
    // Every piece but the notes and the issues is a row; every issue is inside its collection; a note is not listed.
    const listed = [...rows.map((row) => row.id), ...issues.map((issue) => issue.id)];
    assert.equal(new Set(listed).size, listed.length, `${lang}: nothing twice`);
    assert.deepEqual(rows.filter((row) => !row.id.startsWith('collection:')).map((row) => row.id).sort(), single.map((item) => item.id).sort(), `${lang}: a row for every book, essay, reflection, the guide and the podcast`);
    assert.deepEqual(issues.map((issue) => issue.id).sort(), numbered.map((item) => item.id).sort(), `${lang}: every issue inside a collection`);
    assert.deepEqual(rows.filter((row) => row.id.startsWith('collection:')).map((row) => row.id), ['collection:management-review', 'collection:operational-treatise', 'collection:from-the-floor', 'collection:field-notes'], `${lang}: the collections`);
    assert.ok(!listed.some((id) => id.startsWith('note:')) && !page.includes('#note-'), `${lang}: no field note as a row`);
    assert.match(page, new RegExp(`>${catalogue.filter((item) => item.kind === 'note').length}\\D`), `${lang}: the notes are counted`);
    // The addresses are those of the catalogue.
    const urls = Object.fromEntries(catalogue.map((item) => [item.id, item.url]));
    for (const issue of issues) assert.equal(issue.url, urls[issue.id], `${lang}: ${issue.id}`);
    // An issue carries the summary of the catalogue for the field, without showing it.
    const summaries = Object.fromEntries(catalogue.map((item) => [item.id, item.summary]));
    for (const issue of issues) assert.equal(issue.summary, summaries[issue.id], `${lang}: summary of ${issue.id}`);
    assert.ok(issues.filter((issue) => issue.summary).length > issues.length / 2, `${lang}: the issues have summaries`);
    for (const item of single) assert.ok(page.includes(`href="${item.url}" data-library-item data-id="${item.id}"`), `${lang}: ${item.id} leads to ${item.url}`);
    // The order: books, coaching, publications, the essays series by series and by number, the reflections the newest first, the notes.
    const groups = rows.map((row) => row.group).filter((group, i, all) => group !== all[i - 1]);
    assert.deepEqual(groups, ['book', 'coaching', 'publication', ...series.filter((id) => rows.some((row) => row.group === `essay:${id}`)).map((id) => `essay:${id}`), 'reflection', 'notes'], `${lang}: order of the groups`);
    const byId = Object.fromEntries(catalogue.map((item) => [item.id, item]));
    for (const id of series) {
      const numbers = rows.filter((row) => row.group === `essay:${id}`).map((row) => byId[row.id].number);
      assert.deepEqual(numbers, numbers.map((_, i) => i + 1), `${lang}: ${id} by number`);
    }
    const dates = rows.filter((row) => row.kind === 'reflection').map((row) => row.date);
    assert.deepEqual(dates, [...dates].sort().reverse(), `${lang}: reflections, the newest first`);
    // What a row carries for the filters is what the catalogue says: only the essays have a series and situations.
    for (const row of rows.filter((item) => !item.id.startsWith('collection:'))) {
      const item = byId[row.id];
      assert.deepEqual([row.series, row.situations], item.kind === 'essay' ? [item.series, item.problems.join(' ')] : ['', ''], `${lang}: ${row.id}`);
    }
    // A heading for every group, and the choices of the filters: the formats that exist, the series and situations of the essays.
    assert.equal([...page.matchAll(/data-library-heading/g)].length, groups.length, `${lang}: headings`);
    assert.deepEqual([...page.matchAll(/data-format="([^"]*)"/g)].map((match) => match[1]), ['', 'book', 'coaching', 'publication', 'essay', 'reflection', 'notes'], `${lang}: formats`);
    const options = (name) => [...page.match(new RegExp(`<select[^>]*${name}[^>]*>([\\s\\S]*?)</select>`))[1].matchAll(/value="([^"]*)"/g)].map((match) => match[1]).filter(Boolean);
    assert.deepEqual(options('data-library-series'), series.filter((id) => catalogue.some((item) => item.series === id)), `${lang}: series`);
    assert.deepEqual(options('data-library-situation').sort(), [...new Set(catalogue.flatMap((item) => item.problems))].sort(), `${lang}: situations`);
    assert.ok(options('data-library-situation').length <= json('src/_data/challenges.json').length && !/class="chip"[^>]*data-situation/.test(page), `${lang}: the situations are a list to open, not a wall of chips`);
    ids[lang] = listed.sort();
  }
  assert.deepEqual(ids.de, ids.en, 'German lists what English lists');
  assert.deepEqual(ids.sq, ids.en, 'Albanian lists what English lists');
});

test('the Library is a page of its own in each language: named, canonical, linked between languages, in the sitemap, found in the search', { skip: !hasSite }, () => {
  const sitemap = built('sitemap.xml');
  for (const [lang, prefix, name] of LANGS) {
    const page = built(`${prefix}library.html`);
    const address = `https://stivencatalyst.com/${prefix}library.html`;
    assert.match(page, new RegExp(`<h1[^>]*>${name}</h1>`), `${lang}: named ${name}`);
    assert.match(page, new RegExp(`<title>${name} [^<]*</title>`), `${lang}: title`);
    assert.ok(page.includes(`<link rel="canonical" href="${address}">`), `${lang}: canonical`);
    for (const [other, otherPrefix] of LANGS) assert.match(page, new RegExp(`<link rel="alternate" hreflang="${other}" href="https://stivencatalyst.com/${otherPrefix}library.html">`), `${lang}: hreflang ${other}`);
    assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(page), `${lang}: indexable`);
    assert.ok(sitemap.includes(`<loc>${address}</loc>`), `${lang}: in the sitemap`);
    // Reached from Writing and from Publications, and from the search; in the menu it is the place of everything to read.
    for (const from of ['writing.html', 'publications.html']) assert.ok(built(`${prefix}${from}`).includes(`class="library-entry"><a class="text-link" href="/${prefix}library.html"`), `${lang}: linked from ${from}`);
    assert.ok(JSON.parse(built(`${prefix}search-index.json`)).some((item) => item.k === 'page' && item.t === name && item.u === `/${prefix}library.html`), `${lang}: in the search`);
    const menu = (html) => (html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/) || [''])[0];
    assert.ok(menu(page).includes(`<a aria-current="page" href="/${prefix}library.html">`), `${lang}: Library is lit in the menu on its own page`);
    // Without scripts the whole list is there and the controls are not: nothing of the list is hidden in the page.
    const list = page.slice(page.indexOf('data-library-list'), page.indexOf('data-library-empty')).replace(/="[^"]*"/g, '=""');
    assert.ok(!/<[a-z0-9]+(?:\s[^<>]*)?\shidden(?:[\s>]|=)/.test(list), `${lang}: no row hidden in the page itself`);
    assert.match(fs.readFileSync('src/css/66-library.css', 'utf8'), /html:not\(\.js\) \.library-controls \{ display: none; \}/);
    // One script of the site's own, no storage, no request.
    assert.match(page, /<script src="\/js\/library\.js\?v=[^"]+" defer><\/script>/, `${lang}: its script`);
  }
  const script = fs.readFileSync('src/js/library.js', 'utf8');
  assert.ok(!/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|cookie/.test(script), 'the script stores nothing and requests nothing');
});
