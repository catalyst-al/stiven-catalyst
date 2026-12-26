// The number of a publication in what the reader typed, read the same way by the Search page (js/search.js) and by
// the Library (js/library.js): "Management Review 23", "Nr. 23", "No. 23", "23", "Volume 23", "Nga terreni 6".
// A question asks for a number when, with the name of a publication and the words for "number" or "volume" taken
// out, one number of one to three digits is all that is left. Then the issue or the volume that has this number in
// the catalogue (lib/catalogue.js: series, number) comes first; everything else is found and ordered as before.
// "1907", "5S", "10 years" or "top 10" are not such questions: a year has four digits, and a word beside the number
// makes it an ordinary search. The names come from the page (data-publications, src/_data/publicationNames.js), in
// the three languages, so a publication is found by any of its names whatever the language of the page.
(() => {
  // "Nr. 23", "No. 23", "Numri 23", "Issue 23", "Ausgabe 23": a number of any publication.
  const NUMBER = new Set(["nr", "no", "numri", "number", "nummer", "issue", "ausgabe"]);
  // "Vëllimi 23", "Volume 23", "Band 23": a number of the publication that comes in volumes.
  const VOLUME = new Set(["vellimi", "vellim", "volume", "vol", "band"]);
  const wordsOf = (text) => String(text || "").normalize("NFD").replace(/\p{M}/gu, "").replace(/ß/g, "ss").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

  // publications: [{ series, names: [...], volumes: true for the one that comes in volumes }].
  // Returns { number, series } (series "" when the question names no publication), or null for an ordinary search.
  const parse = (query, publications = []) => {
    // A share, a price, a degree or a figure with a point ("10%", "€ 5", "2.5", "24/7") is not a number of an issue.
    if (/\d\s*[%‰€$£°]|[€$£]\s*\d|\d[.,:/]\d/u.test(String(query || ""))) return null;
    let words = wordsOf(query);
    if (!words.length || words.length > 8) return null;
    const named = new Set();
    for (const publication of publications) {
      for (const name of [...(publication.names || [])].map(wordsOf).filter((name) => name.length).sort((a, b) => b.length - a.length)) {
        for (let at = 0; at + name.length <= words.length; at++) {
          if (name.every((word, i) => words[at + i] === word)) {
            words = [...words.slice(0, at), ...words.slice(at + name.length)];
            named.add(publication.series);
            at--;
          }
        }
      }
    }
    if (words.some((word) => VOLUME.has(word))) {
      const volumes = publications.find((publication) => publication.volumes);
      if (!volumes) return null;
      named.add(volumes.series);
    }
    if (named.size > 1) return null;
    const left = words.filter((word) => !NUMBER.has(word) && !VOLUME.has(word));
    if (left.length !== 1 || !/^\d{1,3}$/.test(left[0])) return null;
    const number = Number(left[0]);
    return number > 0 ? { number, series: [...named][0] || "" } : null;
  };
  // Whether a piece of the catalogue (its series and its number) is the one the question asks for.
  const is = (asked, series, number) => !!asked && number !== null && number !== undefined && number !== "" && Number(number) === asked.number && (!asked.series || asked.series === series);

  window.publicationNumber = { parse, is };
})();
