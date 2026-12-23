// When each publication went online, and when its text last changed, from the history of main (git log
// --first-parent, so a branch counts from the day it was merged). Writes src/_data/online.json, which the
// publication pages show ("Online since") and give to search engines (datePublished, dateModified in
// partials/structured-data.njk). The essays and reflections get the day their text last changed the same way, in
// src/_data/edited.json, for their byline, their dateModified, the feed and the sitemap. The books and the coaching
// workbooks are dated by the PDF of each language, in src/_data/bookDates.json, for the same data and the sitemap. The
// site is built from a shallow clone, without this history, so the three files are kept in the repository: run this
// again after a publication, a book, an essay or a reflection is added or changed, with main fetched in full.
//
//   node scripts/online-dates.mjs            from origin/main
//   node scripts/online-dates.mjs HEAD       from the branch checked out
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ref = process.argv[2] || "origin/main";
const days = (file) => execFileSync("git", ["log", "--first-parent", ref, "--format=%ad", "--date=short", "--", file], { cwd: ROOT })
  .toString().split("\n").filter(Boolean);

// The file each publication is written in, and the address of its page.
const publications = [
  ...fs.readdirSync(path.join(ROOT, "lib/weekly/issues")).filter((name) => /^\d{2,3}\.js$/.test(name))
    .map((name) => [`management-review-nr-${name.slice(0, -3)}`, `lib/weekly/issues/${name}`]),
  ...fs.readdirSync(path.join(ROOT, "lib/floor")).filter((name) => /^\d\d\.js$/.test(name))
    .map((name) => [`nga-terreni-${name.slice(0, 2)}`, `lib/floor/${name}`]),
  ...fs.readdirSync(path.join(ROOT, "lib/treatise/volumes")).filter((name) => /^\d\d\.js$/.test(name))
    .map((name) => [`operational-treatise-vol-${name.slice(0, 2)}`, `lib/treatise/volumes/${name}`]),
  ["management-review-2026-09", "src/_data/review.js"],
];

const online = {};
for (const [slug, file] of publications.sort(([a], [b]) => a.localeCompare(b))) {
  const seen = days(file);
  if (!seen.length) continue; // not on main yet: the page falls back to its build date
  online[slug] = { published: seen.at(-1), modified: seen[0] };
}
fs.writeFileSync(path.join(ROOT, "src/_data/online.json"), JSON.stringify(online, null, 1) + "\n");
console.log(`${Object.keys(online).length} publications written to src/_data/online.json from ${ref}.`);

// The essays and reflections in every language, by their path in the repository (Eleventy's page.inputPath without
// its "./").
const edited = {};
for (const prefix of ["", "de/", "sq/"]) {
  for (const kind of ["insights", "reflections"]) {
    const dir = path.join(ROOT, "src/content", prefix, kind);
    for (const name of fs.readdirSync(dir).filter((name) => name.endsWith(".md")).sort()) {
      const file = `src/content/${prefix}${kind}/${name}`;
      const seen = days(file);
      if (seen.length) edited[file] = seen[0];
    }
  }
}
fs.writeFileSync(path.join(ROOT, "src/_data/edited.json"), JSON.stringify(edited, null, 1) + "\n");
console.log(`${Object.keys(edited).length} essays and reflections written to src/_data/edited.json from ${ref}.`);

// The books and the coaching workbooks: each edition (one per language) by the address of its PDF, which is made again
// whenever its text changes.
const bookDates = {};
for (const folder of ["books", "library"]) {
  const dir = path.join(ROOT, "src/_data", folder);
  for (const name of fs.readdirSync(dir).filter((name) => name.endsWith(".json")).sort()) {
    const { pdf } = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
    const seen = days(`src${pdf}`);
    if (seen.length) bookDates[pdf] = { published: seen.at(-1), modified: seen[0] };
  }
}
fs.writeFileSync(path.join(ROOT, "src/_data/bookDates.json"), JSON.stringify(bookDates, null, 1) + "\n");
console.log(`${Object.keys(bookDates).length} book editions written to src/_data/bookDates.json from ${ref}.`);
