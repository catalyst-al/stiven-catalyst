// The catalogue (lib/catalogue.js): the one list of everything published to read, per language, which the search
// index is made from. Its entries have one shape and an id that is the same in every language; it holds every essay,
// reflection, note, issue, volume and book of its sources, once; and the search index is that list with the tools and
// the main pages, in the order and the form the search has always read.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');

const hasSite = fs.existsSync('_site/search-index.json');
// The catalogues as the build itself made them (eleventy.config.js writes them beside the site, without the long text).
const hasBuild = hasSite;
const built = (file) => fs.readFileSync(path.join('_site', file), 'utf8');
const LANGS = [['en', '', 'src/content'], ['de', 'de/', 'src/content/de'], ['sq', 'sq/', 'src/content/sq']];
const FIELDS = ['id', 'kind', 'title', 'summary', 'body', 'url', 'date', 'series', 'number', 'category', 'problems'];
const json = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

// The files of a section as Eleventy hands them over: the data of the front matter, the text, and the name without
// its date. The address is the one the section gives its pieces.
const items = (dir, address) =>
  fs.readdirSync(dir).filter((file) => file.endsWith('.md')).sort().map((file) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
    const fileSlug = file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
    return { data, rawInput: content, fileSlug, date: new Date(data.date), url: data.address || address(fileSlug) };
  });
const dataOf = async (name) => {
  const module = await import(`../src/_data/${name}.js`);
  return typeof module.default === 'function' ? module.default() : module.default;
};
const folder = (dir) => Object.fromEntries(fs.readdirSync(dir).filter((file) => file.endsWith('.json')).map((file) => [file.replace(/\.json$/, ''), json(path.join(dir, file))]));

// The catalogue of each language, made from the sources themselves, without a build.
const fromSources = async () => {
  const { catalogue } = await import('../lib/catalogue.js');
  const { localUrl } = await import('../lib/translations.js');
  const publications = {
    weekly: await dataOf('weekly'), treatise: await dataOf('treatise'), magazine: await dataOf('magazine'), review: await dataOf('review'),
    toolsGuide: await dataOf('toolsGuide'), podcast: await dataOf('podcast'), bookSources: [folder('src/_data/books'), folder('src/_data/library')],
  };
  // The situations of an essay are written on the English essay only (collections.challengeMap in eleventy.config.js).
  const situations = Object.fromEntries(items('src/content/insights', () => '').map((item) => [item.fileSlug, Array.isArray(item.data.problems) ? item.data.problems : []]));
  const lists = {};
  for (const [lang, prefix, content] of LANGS) {
    lists[lang] = catalogue({
      situations,
      essays: items(`${content}/insights`, (slug) => `/${prefix}insights/${slug}/`),
      reflections: items(`${content}/reflections`, (slug) => `/${prefix}reflections/${slug}/`),
      notes: items(`${content}/notes`, () => ''),
      publications,
      local: (url) => localUrl(url, lang),
    }, lang);
  }
  return { lists, publications };
};

test('an entry has one shape, and an id that a translation shares with its original', async () => {
  const { writingEntries } = await import('../lib/catalogue.js');
  const essay = (fileSlug, data) => ({ fileSlug, url: `/insights/${fileSlug}/`, date: new Date('2026-10-03T00:00:00Z'), rawInput: '## Head\n\n**Text** of the essay.', data: { title: 'A title', ...data } });
  const english = writingEntries({ essays: [essay('leadership-without-a-title', { teaser: 'A teaser', summary: 'A summary', series: 'in-the-middle', number: '03', category: 'Leadership', problems: ['new-role'] }), essay('not-yet', { status: 'soon' })] }, 'en');
  assert.equal(english.length, 1, 'an essay that is not out yet is not in the catalogue');
  assert.deepEqual(Object.keys(english[0]), FIELDS);
  assert.deepEqual(english[0], {
    id: 'essay:leadership-without-a-title', kind: 'essay', title: 'A title', summary: 'A teaser', body: 'Head Text of the essay.', url: '/insights/leadership-without-a-title/',
    date: '2026-10-03', series: 'in-the-middle', number: 3, category: 'Leadership', problems: ['new-role'],
  });
  // A translation with a name of its own says which English piece it belongs to; in English "original" means nothing.
  const german = writingEntries({ essays: [essay('fuehren-ohne-titel', { original: 'leadership-without-a-title' }), essay('same-name', {})] }, 'de');
  assert.deepEqual(german.map((item) => item.id), ['essay:leadership-without-a-title', 'essay:same-name']);
  assert.equal(german[1].series, 'ten-years', 'an essay that names no series is in the first one, as on its page');
  assert.equal(writingEntries({ essays: [essay('own-name', { original: 'other' })] }, 'en')[0].id, 'essay:own-name');
  // The situations are written on the English essay; a translation has none of its own and reads them from there,
  // by its own name or by the name of its original.
  const map = { 'leadership-without-a-title': ['new-role', 'red-number'], 'same-name': ['handover'] };
  const translated = writingEntries({ essays: [essay('fuehren-ohne-titel', { original: 'leadership-without-a-title' }), essay('same-name', {}), essay('no-situation', { problems: ['ignored'] })], situations: map }, 'de');
  assert.deepEqual(translated.map((item) => item.problems), [['new-role', 'red-number'], ['handover'], []]);
  // A reflection and a note: nothing the source does not say.
  const [reflection, note] = writingEntries({
    reflections: [{ fileSlug: 'a-reflection', url: '/sq/reflections/a-reflection/', date: new Date('2026-10-01T00:00:00Z'), rawInput: 'Text.', data: { title: 'R', summary: 'S' } }],
    notes: [{ fileSlug: '01-dashboard', date: new Date('2026-09-20T00:00:00Z'), data: { quote: 'A note.' } }],
    local: (url) => `/sq${url}`,
  }, 'sq');
  assert.deepEqual([reflection.id, reflection.series, reflection.number, reflection.category, reflection.problems], ['reflection:a-reflection', '', null, '', []]);
  assert.deepEqual([note.id, note.kind, note.title, note.url, note.date, note.body], ['note:01-dashboard', 'note', 'A note.', '/sq/field-notes.html#note-01-dashboard', '2026-09-20', '']);
});

test('a numbered publication keeps its number, its month and its series; the books are read from their data files', async () => {
  const { publicationEntries, bookList, catalogue } = await import('../lib/catalogue.js');
  const weekly = { name: 'Management Review', issues: [{ number: 14, no: '14', slug: 'management-review-nr-14', month: '2026-10', en: { heading: 'A heading', sub: 'A line', feature: 'Opening', teasers: [{ title: 'Teaser' }] }, de: { heading: 'Eine Überschrift' } }] };
  const [issue] = publicationEntries({ weekly }, 'en');
  assert.deepEqual(Object.keys(issue), FIELDS);
  assert.deepEqual([issue.id, issue.kind, issue.series, issue.number, issue.date, issue.url], ['issue:management-review-nr-14', 'issue', 'management-review', 14, '2026-10', '/magazine/management-review-nr-14.html']);
  assert.equal(issue.body, 'Management Review · No. 14 · Opening · Teaser');
  assert.equal(publicationEntries({ weekly }, 'de')[0].id, issue.id, 'the same issue in German has the same id');
  // Every data file with a slug and a language is an edition; the original comes first, whatever the file is called.
  const sq = { slug: 'njeriu-i-urte', language: 'sq', title: 'Njeriu i Urtë' };
  const en = { slug: 'njeriu-i-urte', language: 'en', title: 'The Good Man' };
  const durres = { slug: 'mall-per-durresin', language: 'sq', title: 'Mall për Durrësin' };
  const list = bookList({ sq: durres }, { 'njeriu-i-urte-en': en, 'njeriu-i-urte': sq, notes: { title: 'not a book' } });
  assert.deepEqual(list.map((book) => [book.slug, Object.keys(book.editions)]), [['mall-per-durresin', ['sq']], ['njeriu-i-urte', ['sq', 'en']]]);
  const books = publicationEntries({ bookSources: [{ sq: durres }, { a: en, b: sq }] }, 'en');
  assert.deepEqual(books.map((item) => [item.id, item.title, item.url]), [['book:mall-per-durresin', 'Mall për Durrësin', '/books/mall-per-durresin.html'], ['book:njeriu-i-urte', 'The Good Man', '/books/njeriu-i-urte.html']]);
  assert.match(books[1].body, /Njeriu i Urtë/, 'the name of the original finds the translation');
  // A workbook of the coaching collection is a kind of its own, with its page under /coaching/; so is its translation.
  const work = { slug: 'jeta', language: 'sq', title: 'Jeta', collection: 'coaching' };
  for (const editions of [{ a: work }, { a: work, b: { slug: 'jeta', language: 'en', title: 'Life' } }]) {
    const [item] = publicationEntries({ bookSources: [editions] }, 'en');
    assert.deepEqual([item.id, item.kind, item.url], ['coaching:jeta', 'coaching', '/coaching/jeta.html']);
  }
  // The catalogue gives a publication its address in the language.
  const all = catalogue({ publications: { weekly }, local: (url) => `/de${url}` }, 'de');
  assert.deepEqual(all.map((item) => item.url), ['/de/magazine/management-review-nr-14.html']);
});

test('the catalogue holds every piece of its sources once, under the same ids in English, German and Albanian', async () => {
  const { lists, publications } = await fromSources();
  const series = new Set(json('src/_data/essaySeries.json').map((entry) => entry.id));
  const situations = new Set(json('src/_data/challenges.json').map((entry) => entry.id));
  const slugsOf = (coaching) => new Set(publications.bookSources.flatMap((source) => Object.values(source)).filter((book) => book.slug && book.language && (book.collection === 'coaching') === coaching).map((book) => book.slug));
  const [bookSlugs, workbookSlugs] = [slugsOf(false), slugsOf(true)];
  const ids = {};
  for (const [lang, , content] of LANGS) {
    const list = lists[lang];
    const count = (kind) => list.filter((item) => item.kind === kind).length;
    const files = (section) => fs.readdirSync(`${content}/${section}`).filter((file) => file.endsWith('.md')).map((file) => matter(fs.readFileSync(`${content}/${section}/${file}`, 'utf8')).data);
    // What the sources hold is what the catalogue holds: counted from the sources, not written here.
    assert.equal(count('essay'), files('insights').filter((data) => data.status !== 'soon').length, `${lang}: essays`);
    assert.equal(count('reflection'), files('reflections').length, `${lang}: reflections`);
    assert.equal(count('note'), files('notes').length, `${lang}: notes`);
    assert.equal(count('issue'), publications.weekly.issues.length + 1, `${lang}: issues and the special edition`);
    assert.equal(count('treatise'), publications.treatise.volumes.length, `${lang}: volumes`);
    assert.equal(count('floor'), publications.magazine.issues.length, `${lang}: from the floor`);
    assert.equal(count('book'), bookSlugs.size, `${lang}: books`);
    assert.equal(count('coaching'), workbookSlugs.size, `${lang}: coaching workbooks`);
    assert.equal(count('guide') + count('podcast'), 2, `${lang}: the guide and the podcast`);
    assert.equal(list.length, ['essay', 'reflection', 'note', 'issue', 'treatise', 'floor', 'book', 'coaching', 'guide', 'podcast'].reduce((sum, kind) => sum + count(kind), 0), `${lang}: no other kind`);
    ids[lang] = list.map((item) => item.id);
    assert.equal(new Set(ids[lang]).size, list.length, `${lang}: no id twice`);
    assert.equal(new Set(list.map((item) => item.url).filter(Boolean)).size, list.filter((item) => item.url).length, `${lang}: no address twice`);
    for (const item of list) {
      assert.deepEqual(Object.keys(item), FIELDS, `${lang}: ${item.id}`);
      assert.ok(item.id.startsWith(`${item.kind}:`) && item.id.length > item.kind.length + 1 && item.title, `${lang}: ${item.id} has a reference and a title`);
      assert.match(item.date, /^(\d{4}-\d{2}(-\d{2})?)?$/, `${lang}: ${item.id} date`);
      if (item.kind === 'essay') {
        assert.ok(series.has(item.series), `${lang}: ${item.id} is in a known series (${item.series})`);
        for (const problem of item.problems) assert.ok(situations.has(problem), `${lang}: ${item.id} names a known situation (${problem})`);
        assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `${lang}: ${item.id} has its day`);
      }
      if (item.kind === 'reflection' || item.kind === 'note') assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `${lang}: ${item.id} has its day`);
    }
    // The numbered publications: every number once, from the first to the last, and the month of each.
    for (const [kind, source] of [['issue', publications.weekly.issues], ['treatise', publications.treatise.volumes], ['floor', publications.magazine.issues]]) {
      const numbered = list.filter((item) => item.kind === kind && item.number !== null);
      assert.deepEqual(numbered.map((item) => item.number).sort((a, b) => a - b), source.map((item) => item.number).sort((a, b) => a - b), `${lang}: ${kind} numbers`);
      assert.ok(numbered.every((item) => /^\d{4}-\d{2}$/.test(item.date) && item.series), `${lang}: ${kind} months and series`);
    }
  }
  // An essay answers the same situations in every language: they are written once, on the English essay.
  const answers = (lang) => Object.fromEntries(lists[lang].filter((item) => item.kind === 'essay').map((item) => [item.id, item.problems]));
  assert.ok(Object.values(answers('en')).every((problems) => problems.length), 'every English essay names a situation');
  assert.deepEqual(answers('de'), answers('en'), 'German essays answer the situations of their originals');
  assert.deepEqual(answers('sq'), answers('en'), 'Albanian essays answer the situations of their originals');
  assert.deepEqual([...ids.de].sort(), [...ids.en].sort(), 'German has the pieces of English, under the same ids');
  assert.deepEqual([...ids.sq].sort(), [...ids.en].sort(), 'Albanian has the pieces of English, under the same ids');
});

test('the search index is the catalogue with the tools and the pages, in the order and the form the search reads', { skip: !hasSite }, async () => {
  const { lists } = await fromSources();
  const publications = new Set(['issue', 'treatise', 'floor', 'guide', 'podcast', 'book', 'coaching']);
  for (const [lang, prefix] of LANGS) {
    const index = JSON.parse(built(`${prefix}search-index.json`));
    // An issue or a volume of a numbered publication also carries its number and its publication, as the catalogue
    // has them (js/publication-number.js); every other entry has the five fields and no more.
    const numbered = new Map(lists[lang].filter((item) => ['issue', 'treatise', 'floor'].includes(item.kind) && Number.isInteger(item.number)).map((item) => [item.url, item]));
    assert.ok(numbered.size > 200, `${lang}: the numbered pieces of the catalogue`);
    for (const item of index) {
      const piece = numbered.get(item.u);
      assert.deepEqual(Object.keys(item), piece ? ['k', 't', 's', 'b', 'u', 'n', 'c'] : ['k', 't', 's', 'b', 'u'], `${lang}: ${item.u}`);
      if (piece) assert.deepEqual([item.n, item.c], [piece.number, piece.series], `${lang}: ${item.u}`);
    }
    // The writing, the tools, the pages, then the publications: each kind in one run, in this order.
    const runs = index.map((item) => item.k).filter((kind, i, kinds) => kind !== kinds[i - 1]);
    assert.deepEqual(runs, ['essay', 'reflection', 'note', 'tool', 'page', 'issue', 'treatise', 'floor', 'guide', 'podcast', 'book', 'coaching'], `${lang}: order`);
    // Every entry of the catalogue is in the index once, with its kind and title, and nothing else is but tools and pages.
    const read = index.filter((item) => item.k !== 'tool' && item.k !== 'page');
    assert.equal(read.length, lists[lang].length, `${lang}: as many as the catalogue`);
    // The sources are read here in the order of their files, the site orders them by date: the pieces are compared, not their order.
    const pairs = (list) => list.map((pair) => pair.join(' | ')).sort();
    assert.deepEqual(pairs(read.map((item) => [item.k, item.t, item.u])), pairs(lists[lang].map((item) => [item.kind, item.title, item.url])), `${lang}: the same pieces at the same addresses`);
    const ordered = (kinds) => (list, key, url) => list.filter((item) => kinds.has(item[key])).map((item) => item[url]);
    assert.deepEqual(ordered(publications)(read, 'k', 'u'), ordered(publications)(lists[lang], 'kind', 'url'), `${lang}: the publications in their order`);
  }
});

test('the address of every field note leads to that note on the page of its language', { skip: !hasSite }, () => {
  for (const [lang, prefix, content] of LANGS) {
    const page = built(`${prefix}field-notes.html`);
    const anchors = new Set([...page.matchAll(/\sid="(note-[^"]+)"/g)].map((match) => match[1]));
    const notes = JSON.parse(built(`${prefix}search-index.json`)).filter((item) => item.k === 'note');
    assert.equal(notes.length, fs.readdirSync(`${content}/notes`).filter((file) => file.endsWith('.md')).length, `${lang}: every note`);
    for (const note of notes) {
      const [address, fragment] = note.u.split('#');
      assert.equal(address, `/${prefix}field-notes.html`, `${lang}: ${note.u}`);
      assert.ok(fragment && anchors.has(fragment), `${lang}: #${fragment} is on the page`);
    }
    assert.equal(new Set(notes.map((note) => note.u)).size, notes.length, `${lang}: no note address twice`);
  }
});

test('the catalogue the build made: an essay has the situations and the number of its page, the same in every language', { skip: !hasBuild }, async () => {
  const { lists } = await fromSources();
  const made = Object.fromEntries(LANGS.map(([lang]) => [lang, json(`.cache/catalogue/${lang}.json`)]));
  const essays = (lang) => made[lang].filter((item) => item.kind === 'essay');
  const by = (lang, field) => Object.fromEntries(essays(lang).map((item) => [item.id, item[field]]));
  const english = Object.fromEntries(fs.readdirSync('src/content/insights').filter((file) => file.endsWith('.md')).map((file) => [`essay:${file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '')}`, matter(fs.readFileSync(`src/content/insights/${file}`, 'utf8')).data]));
  for (const [lang, prefix] of LANGS) {
    // The build and the sources read without it agree on what there is; the build adds the number in the series.
    const plain = (list) => list.map(({ body, number, ...rest }) => JSON.stringify(rest)).sort();
    assert.deepEqual(plain(made[lang]), plain(lists[lang]), `${lang}: the build made the catalogue of the sources`);
    assert.deepEqual(Object.keys(made[lang][0]), FIELDS.filter((field) => field !== 'body'), `${lang}: shape`);
    // The situations: the ones of the English essay, in its order.
    for (const item of essays(lang)) assert.deepEqual(item.problems, english[item.id].problems, `${lang}: ${item.id} situations`);
    for (const field of ['problems', 'series', 'number', 'date']) assert.deepEqual(by(lang, field), by('en', field), `${lang}: ${field} as in English`);
    // The numbers: in every series 1, 2, 3 … without a gap, in the order of the dates.
    const series = {};
    for (const item of essays(lang)) (series[item.series] ||= []).push(item);
    for (const [id, list] of Object.entries(series)) {
      const ordered = [...list].sort((a, b) => a.number - b.number);
      assert.deepEqual(ordered.map((item) => item.number), list.map((_, i) => i + 1), `${lang}: ${id} is numbered without a gap`);
      assert.deepEqual(ordered.map((item) => item.date), ordered.map((item) => item.date).sort(), `${lang}: ${id} is numbered in the order of the dates`);
    }
    // And the page of the essays shows the same: each row its address, its situations and its number.
    const rows = [...built(`${prefix}insights.html`).matchAll(/<a class="list-row" href="([^"]+)"[^>]*? data-topic="([^"]*)"[^>]*>\s*<span class="number">(\d+)<\/span>/g)];
    assert.equal(rows.length, essays(lang).length, `${lang}: a row for every essay`);
    const shown = Object.fromEntries(rows.map(([, url, topics, number]) => [url, [topics ? topics.split('|') : [], Number(number)]]));
    for (const item of essays(lang)) assert.deepEqual([item.problems, item.number], shown[item.url], `${lang}: ${item.id} as on the page of the essays`);
  }
});
