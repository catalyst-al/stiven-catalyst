// The panels of the four planets on the homepage have a row of their own in the hero, after the system and outside
// it, so that an open panel does not make the row of the words taller and move them (#462). Here: what the built
// pages and the stylesheet promise; the journeys are in tests/browser/planet-panels*.spec.mjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const css = fs.readFileSync('src/css/02-homepage.css', 'utf8');
const narrow = fs.readFileSync('src/css/07-lists-and-pages.css', 'utf8');
const PAGES = { en: '_site/index.html', de: '_site/de/index.html', sq: '_site/sq/index.html' };

for (const [lang, file] of Object.entries(PAGES)) {
  test(`the four panels follow the system, in their own row of the hero (${lang})`, () => {
    const html = fs.readFileSync(file, 'utf8');
    const hero = html.slice(html.indexOf('<section class="cosmos" data-cosmos>'), html.indexOf('</section>', html.indexOf('<section class="cosmos" data-cosmos>')));
    const system = hero.slice(hero.indexOf('<div class="cosmos-system">'), hero.indexOf('<div class="cosmos-panels">'));
    const panels = hero.slice(hero.indexOf('<div class="cosmos-panels">'), hero.indexOf('hero-shelf'));
    assert.ok(hero.indexOf('<div class="cosmos-copy">') < hero.indexOf('<div class="cosmos-system">'), 'the words, then the system');
    assert.ok(hero.indexOf('<div class="cosmos-system">') < hero.indexOf('<div class="cosmos-panels">'), 'then the panels');
    assert.ok(hero.indexOf('<div class="cosmos-panels">') < hero.indexOf('hero-shelf'), 'then the shelf');
    // The system keeps the planets, the hint, the switch and the chips, and no panel; it is closed before the panels begin.
    assert.equal((system.match(/class="cosmos-family"/g) || []).length, 0, 'no panel inside the system');
    for (const part of ['data-cosmos-anchor', 'data-cosmos-hint', 'class="cosmos-pause"', 'class="cosmos-families"']) assert.ok(system.includes(part), `${part} stays in the system`);
    assert.equal((system.match(/<div\b/g) || []).length, (system.match(/<\/div>/g) || []).length, 'the system is closed before the panels');
    // Four chips and four panels, each chip naming its panel, in the same order as before.
    const controls = [...system.matchAll(/class="cosmos-chip"[^>]*aria-expanded="false"[^>]*aria-controls="([^"]+)"/g)].map((m) => m[1]);
    const ids = [...panels.matchAll(/class="cosmos-family" id="([^"]+)" data-family-panel="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(controls.length, 4);
    assert.deepEqual(ids, controls, 'the panels are those the chips control, in their order');
    assert.equal(new Set(ids).size, 4);
    for (const id of ids) assert.equal(html.split(`id="${id}"`).length - 1, 1, `${id} is on the page once`);
    // Every panel keeps its tools and the way to its planet.
    for (const panel of panels.split('class="cosmos-family"').slice(1)) {
      assert.ok((panel.match(/<li><a href="\//g) || []).length >= 1, 'a panel lists its tools');
      assert.match(panel, /class="cosmos-family-role" href="\//);
    }
  });
}

test('the row of the panels: in the column of the planets, 14px under their row, and absent while no panel is open', () => {
  const rule = css.match(/\n\.cosmos-panels \{([^}]*)\}/)[1];
  assert.match(rule, /grid-column: 2;/);
  assert.match(rule, /justify-items: center;/);
  assert.match(rule, /gap: 14px;/);
  // The gap of the hero, taken back to the 14px the panels had under the chips; the same clamp as the gap itself.
  const gap = css.match(/\n\.cosmos-inner \{[^}]*?\n {2}gap: ([^;]+);/)[1];
  assert.ok(rule.includes(`margin-top: calc(14px - ${gap});`), 'the margin answers the gap of the hero');
  assert.match(css, /\n\.js \.cosmos-panels:not\(:has\(\.is-open\)\) \{ display: none; \}/);
  // In one column the gap is 36px, and the panels are in that column.
  const one = narrow.slice(narrow.indexOf('@media (max-width: 900px)'));
  assert.match(one.slice(0, one.indexOf('.cosmos-anchor')), /\.cosmos-inner \{[^}]*gap: 36px;[^}]*\}\s*\.cosmos-panels \{ grid-column: 1; margin-top: -22px; \}/);
});

test('the words are still centred beside the planets, and the planets are placed by the same script', () => {
  const inner = css.match(/\n\.cosmos-inner \{([^}]*)\}/)[1];
  assert.match(inner, /align-items: center;/);
  assert.match(inner, /grid-template-columns: minmax\(0, \.92fr\) minmax\(0, 1\.08fr\);/);
  // cosmos.js finds chips and panels anywhere inside the hero, so it needs no change for the new row.
  const script = fs.readFileSync('src/js/cosmos.js', 'utf8');
  assert.match(script, /const root = document\.querySelector\("\[data-cosmos\]"\);/);
  assert.match(script, /const panels = \[\.\.\.root\.querySelectorAll\("\[data-family-panel\]"\)\];/);
});
