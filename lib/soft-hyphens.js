// The long German compounds (and the odd long English word) in the titles of the sources, with the places they break. The text of an issue or a
// volume lists its sources in a narrow column, and on a phone a word of 19 letters or more is wider than the line:
// with no place of its own to break, the browser would split it anywhere ("Betriebsverfassungsgeset/z"). A soft
// hyphen at each part of the compound lets it break there, with a hyphen, in every browser, whatever its
// dictionaries. The printed pages keep the titles as they are: their column holds them.
// tests/title-fit.test.cjs checks that every word this long in a source title is listed here.
export const LONG = 19;

const COMPOUNDS = [
  "Arbeits·schutz·gesetz",
  "Arbeits·schutz·verordnung",
  "Arbeits·stätten·verordnung",
  "Arbeits·unfall·geschehen",
  "Arbeits·unfähig·keiten",
  "Arbeits·zeit·nachweise",
  "Arbeits·zeit·rechnung",
  "Beschäftigten·größen·klassen",
  "Betriebs·sicherheits·verordnung",
  "Betriebs·verfassungs·gesetz",
  "Begriffs·bestimmungen",
  "Brutto·inlands·produkt",
  "Entgelt·fort·zahlungs·gesetz",
  "Entgelt·transparenz·gesetz",
  "Entgelt·transparenz·richt·linie",
  "Fachkräfte·engpass·analyse",
  "Jugend·arbeits·schutz·gesetz",
  "Inter·organizational",
  "Lasten·handhabungs·verordnung",
  "Lärm·Vibrations·ArbSchV",
  "Unternehmens·strategie",
  "Wirtschafts·standort",
];

const BREAKS = new Map(COMPOUNDS.map((word) => [word.replaceAll("·", ""), word.replaceAll("·", "­")]));

export const longWords = (text) => String(text || "").match(new RegExp(`\\p{L}{${LONG},}`, "gu")) || [];

// {{ s.title | softHyphens }}
export const softHyphens = (text) => String(text ?? "").replace(new RegExp(`\\p{L}{${LONG},}`, "gu"), (word) => BREAKS.get(word) ?? word);

export const hasBreaks = (word) => BREAKS.has(word);
