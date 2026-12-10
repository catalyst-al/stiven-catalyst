// The German headline of the homepage keeps its lines when the display font arrives (#464): beside the planets its
// size leaves room for "OHNE THEATER." in the wider of the two fonts. Here: what the stylesheet promises, and that
// nothing else is sized by that rule; the measurements are in tests/browser/headline-fit.spec.mjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const css = fs.readFileSync('src/css/02-homepage.css', 'utf8');
// The homepage has a stylesheet of its own, a part of the whole one.
const built = ['_site/styles.css', '_site/styles-home.css'].map((file) => fs.readFileSync(file, 'utf8'));
const RULE = /@media \(min-width: 901px\) \{\s*\.cosmos h1:lang\(de\) \{ font-size: min\(clamp\(34px, 12cqi, 108px\), calc\(100cqi \/ ([\d.]+)\), var\(--fit-d, 1000px\)\); \}\s*\}/;

test('the German headline beside the planets is sized for the wider font, and only that headline', () => {
  const rule = RULE.exec(css);
  assert.ok(rule, 'the rule is in css/02-homepage.css');
  // The line is 8.34em in the fallback (measured); the column must be wider than that, and the title at most 2% smaller.
  const em = Number(rule[1]);
  assert.ok(em > 8.34 && em <= 100 / 12 * 1.02, `the column is ${em}em of the title`);
  const flat = rule[0].replace(/\s+/g, '').replace(/;\}/g, '}');
  for (const sheet of built) assert.ok(sheet.replace(/\s+/g, '').includes(flat), 'and in the built stylesheets');
  // One rule sizes a headline by language; the general one is as it was.
  assert.equal((css.match(/h1:lang\([a-z]+\)\s*\{[^}]*font-size/g) || []).length, 1);
  assert.match(css, /\.cosmos h1 \{[^}]*font-size: min\(clamp\(34px, 12cqi, 108px\), var\(--fit-d, 1000px\)\);/);
});

test('the fonts of the headline are as they were', () => {
  const base = fs.readFileSync('src/css/01-foundation.css', 'utf8');
  assert.match(base, /--display: "Arial Black", "Archivo Black", "Archivo Black Fallback", "Helvetica Neue", Arial, sans-serif;/);
  assert.match(base, /font-family: "Archivo Black Fallback";[^}]*size-adjust: 113%;/);
  assert.match(base, /font-family: "Archivo Black";[^}]*font-display: swap;/);
});
