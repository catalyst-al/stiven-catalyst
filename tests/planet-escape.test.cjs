// Escape closes an open planet panel also when the focus is on no element (#466). Here: what js/cosmos.js promises,
// and that the other users of the key it steps aside for are still named as the page names them; the journeys are in
// tests/browser/planet-escape.spec.mjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const cosmos = fs.readFileSync('src/js/cosmos.js', 'utf8');

test('the hero still hears Escape itself, and gives the chip the focus', () => {
  assert.match(cosmos, /root\.addEventListener\("keydown", \(event\) => \{\s*if \(event\.key === "Escape" && selected\) \{\s*const chip = chips\.find\(\(c\) => c\.dataset\.family === selected\.id\);\s*select\(null\);\s*chip\?\.focus\(\);/);
});

test('with the focus on no element the document hears it: only then, only with nothing else open, and without scrolling', () => {
  const handler = /document\.addEventListener\("keydown", \(event\) => \{([\s\S]*?)\}, true\);/.exec(cosmos);
  assert.ok(handler, 'a listener on the document, on the way down');
  assert.match(handler[1], /event\.key !== "Escape" \|\| !selected \|\| event\.defaultPrevented/);
  assert.match(handler[1], /focused && focused !== document\.body && focused !== document\.documentElement\) return;/);
  assert.match(handler[1], /if \(document\.querySelector\(OTHER_LAYERS\)\) return;/);
  assert.match(handler[1], /select\(null\);\s*chip\?\.focus\(\{ preventScroll: true \}\);/);
  assert.equal((cosmos.match(/addEventListener\("keydown"/g) || []).length, 2, 'two listeners for keys, no more');
});

test('the other users of Escape are named as the page names them', () => {
  const layers = /const OTHER_LAYERS = '([^']+)';/.exec(cosmos)[1];
  assert.equal(layers, '[data-mobile-panel][data-open="true"], [data-share-orbit].is-open, .main-nav .nav-item:is(:hover, :focus-within, .is-open):not(.is-dismissed) .nav-menu');
  const script = fs.readFileSync('src/script.js', 'utf8');
  const base = fs.readFileSync('src/_includes/layouts/base.njk', 'utf8');
  const share = fs.readFileSync('src/js/share-orbit.js', 'utf8');
  assert.match(script, /document\.querySelector\("\[data-mobile-panel\]"\)/);
  assert.match(script, /panel\.dataset\.open = String\(open\)/);
  assert.match(script, /item\.classList\.add\("is-dismissed"\)/);
  assert.match(script, /classList\.toggle\("is-open", item === place\.parentElement\)/);
  assert.match(base, /class="nav-menu"/);
  assert.match(share, /document\.querySelector\("\[data-share-orbit\]"\)/);
  assert.match(share, /root\.classList\.toggle\("is-open", open\)/);
});
