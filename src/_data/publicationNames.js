// The names of the numbered publications in the three languages, for the Search page and the Library
// (js/publication-number.js): a reader who types "Management Review 23", "Nga terreni 6" or "Band 23" is led to that
// issue or volume in any language. Read from the data of each publication; nothing is typed a second time here.
import weekly from "./weekly.js";
import treatise from "./treatise.js";
import magazine from "./magazine.js";

const LANGS = ["en", "sq", "de"];
const unique = (names) => [...new Set(names.filter(Boolean))];

export default [
  { series: "management-review", names: unique([weekly.name, ...LANGS.map((lang) => weekly[lang]?.name)]) },
  { series: "operational-treatise", volumes: true, names: unique(LANGS.flatMap((lang) => [treatise[lang]?.short, treatise.volumes[0]?.[lang]?.edition])) },
  { series: "from-the-floor", names: unique(LANGS.map((lang) => magazine.names[lang]?.name)) },
];
