// The Library page (src/_includes/pages/library.njk) as a view of the catalogue (lib/catalogue.js): the books first,
// then the coaching workbooks, then each numbered publication as one collection that holds its issues, the guide and the podcast, the field notes
// as one collection, the essays series by series in the order of the series, and the reflections, the newest first.
// Nothing is listed twice: an issue is inside its collection and nowhere else, and the notes are counted, not listed.
const newest = (items) => items.reduce((latest, item) => (item.date > latest ? item.date : latest), "");

export const libraryView = (entries = [], { seriesOrder = [], collections = [], notes = null } = {}) => {
  const of = (kind) => entries.filter((item) => item.kind === kind);
  const essays = of("essay");
  const noteList = of("note");
  const view = {
    books: of("book"),
    // The workbooks for the reader, apart from the author's books.
    coaching: of("coaching"),
    // A collection is described by the page (its archive, its line, its cover); its issues are those of the catalogue,
    // the newest number first, a special edition without a number after them.
    collections: collections.map((collection) => {
      const issues = of(collection.kind).sort((a, b) => (b.number ?? -1) - (a.number ?? -1));
      return { ...collection, id: `collection:${collection.series}`, issues, date: newest(issues) };
    }).filter((collection) => collection.issues.length),
    singles: [...of("guide"), ...of("podcast")],
    notes: notes && noteList.length ? { ...notes, id: "collection:field-notes", count: noteList.length, date: newest(noteList) } : null,
    series: seriesOrder.map((series) => ({ ...series, items: essays.filter((item) => item.series === series.id).sort((a, b) => (a.number ?? 0) - (b.number ?? 0)) }))
      .filter((series) => series.items.length),
    reflections: of("reflection").sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
  };
  // What the page lists as rows, and what it holds in all.
  view.rows = view.books.length + view.coaching.length + view.collections.length + view.singles.length + (view.notes ? 1 : 0) + essays.length + view.reflections.length;
  view.counts = { book: view.books.length, coaching: view.coaching.length, publication: view.collections.length + view.singles.length, notes: view.notes ? 1 : 0, essay: essays.length, reflection: view.reflections.length };
  // The situations the essays answer, as ids; the page names them in their order (src/_data/challenges.json).
  view.situations = [...new Set(essays.flatMap((item) => item.problems))];
  return view;
};
