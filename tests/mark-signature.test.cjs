// The signature of the homepage headline (PR 06, issue #461): on a fresh arrival from outside the site the point
// appears, the ring is drawn round it and the mark settles as the full stop of "Management without theatre.", in two
// seconds, in place. Here: what the stylesheet, the inline script of the head and script.js promise; the browser
// journeys are in tests/browser/mark-signature.spec.mjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');

const css = fs.readFileSync('src/css/02-homepage.css', 'utf8');
const base = fs.readFileSync('src/_includes/layouts/base.njk', 'utf8');
const script = fs.readFileSync('src/script.js', 'utf8');
const inline = base.match(/\{%- set themeScript -%\}([\s\S]*?)\{%- endset -%\}/)[1];

test('the signature is two animations of two seconds on the mark of the headline, and nothing else', () => {
  const block = css.slice(css.indexOf('@property --signature-sweep'), css.indexOf('@keyframes mark-ring'));
  assert.match(css, /@property --signature-sweep \{ syntax: "<angle>"; inherits: false; initial-value: 360deg; \}/, 'at rest the sweep is whole');
  assert.match(block, /\.hero-stop::before \{ animation: mark-point \.35s ease-out both; \}/, 'the point: .35 s');
  assert.match(block, /animation: mark-ring 2s linear both;/, 'the ring and the settling: 2 s in all');
  // The point only appears: it does not move, turn or change its size.
  assert.match(css, /@keyframes mark-point \{ from \{ opacity: 0; \} \}/);
  const ring = css.match(/@keyframes mark-ring \{[\s\S]*?\n\}/)[0];
  assert.match(ring, /0%, 17\.5% \{ --signature-sweep: 0deg;/, 'the ring waits for the point: .35 s of 2');
  assert.match(ring, /82\.5% \{ --signature-sweep: 360deg;/, 'the ring is drawn at 1.65 s');
  assert.match(ring, /100% \{ --signature-sweep: 360deg; opacity: 1; \}/, 'and it ends as it stands');
  const moved = new Set([...(ring + css.match(/@keyframes mark-point[^\n]*/)[0]).matchAll(/([a-z-]+):/g)].map((m) => m[1]));
  assert.deepEqual([...moved].sort(), ['--signature-sweep', 'animation-timing-function', 'opacity'], 'only the sweep and the opacity change: nothing that takes room');
  assert.equal((css.match(/(?<![-\w])mark-(point|ring)(?![-\w])/g) || []).length, 4, 'used once each, declared once each');
});

test('the ring is the one drawing, shown through a sweep; without the class the rules of the mark are as before', () => {
  assert.match(css, /\.hero-stop::after \{\n  content: "";\n  position: absolute;\n  left: calc\(\.095em - \.594em\);\n  top: calc\(\.095em - \.618em\);\n  width: 1\.188em;\n  height: 1\.188em;\n  background: var\(--ink\);\n  -webkit-mask: var\(--mark-ring-display\) center \/ contain no-repeat;\n  mask: var\(--mark-ring-display\) center \/ contain no-repeat;\n  pointer-events: none;\n\}/);
  assert.match(css, /\.hero-stop::before \{\n  content: "";\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: \.19em;\n  height: \.19em;\n  background: var\(--blue\);\n\}/);
  const sweep = 'mask: var(--mark-ring-display) center / contain no-repeat, conic-gradient(from 345deg, transparent calc(360deg - var(--signature-sweep)), #000 0);';
  assert.ok(css.includes(`    ${sweep}`) && css.includes(`    -webkit-${sweep}`), 'the same drawing, with the sweep as a second mask');
  assert.match(css, /mask-composite: intersect;/);
  assert.equal((fs.readFileSync('src/css/01-foundation.css', 'utf8').match(/--mark-ring-display:/g) || []).length, 1, 'one drawing of the ring');
});

test('the signature needs the class, motion allowed by the system and motion not paused', () => {
  const start = css.indexOf('@property --signature-sweep');
  const media = css.indexOf('@media (prefers-reduced-motion: no-preference) {', start);
  const end = css.indexOf('@keyframes mark-point');
  assert.ok(media > start && media < end);
  const rules = css.slice(media, end);
  const selectors = [...rules.matchAll(/^  (\S[^{]*) \{/gm)].map((m) => m[1]);
  assert.deepEqual(selectors, [':root.mark-intro:not([data-motion="paused"]) .hero-stop::before', ':root.mark-intro:not([data-motion="paused"]) .hero-stop::after']);
  // No other rule of the stylesheets names the class or the animations.
  for (const file of fs.readdirSync('src/css')) {
    if (file === '02-homepage.css') continue;
    assert.doesNotMatch(fs.readFileSync(`src/css/${file}`, 'utf8'), /mark-intro|signature-sweep|(?<![-\w])mark-(point|ring)(?![-\w])/, file);
  }
});

test('the class is set only on a fresh arrival from outside the site, where the sweep can be animated, and nothing is stored', () => {
  assert.ok(inline.includes('try{var n=performance.getEntriesByType("navigation")[0],r=document.referrer;if(n&&n.type==="navigate"&&r.indexOf(location.origin+"/")!==0&&r!==location.origin&&typeof CSS=="object"&&CSS.registerProperty&&CSS.supports("mask-composite","intersect"))d.classList.add("mark-intro")}catch(e){}'));
  assert.doesNotMatch(inline, /sessionStorage|cookie/);
  assert.deepEqual([...new Set([...inline.matchAll(/localStorage\.(\w+)\("([^"]+)"/g)].map((m) => `${m[1]} ${m[2]}`))].sort(), ['getItem sc-floor-mode-ui', 'getItem sc-motion', 'getItem sc-theme'], 'the keys the head script reads are the three it read before, and it writes none');
  assert.doesNotMatch(script.slice(script.indexOf('const endSignature'), script.indexOf('const setMotion')), /Storage|cookie/);
});

test('script.js ends the signature when it is drawn, given up, paused, not wanted, or restored from memory', () => {
  const part = script.slice(script.indexOf('const endSignature'), script.indexOf('const choiceOrSystem'));
  assert.match(part, /const endSignature = \(\) => root\.classList\.remove\("mark-intro"\);/);
  assert.match(part, /addEventListener\("animationend", drawn\)/);
  assert.match(part, /addEventListener\("animationcancel", drawn\)/);
  assert.match(part, /if \(event\.persisted\) endSignature\(\);/);
  assert.match(part, /if \(!stop \|\| reduceMotion\?\.matches\) endSignature\(\);/);
  assert.match(part, /if \(paused\) \{ root\.dataset\.motion = "paused"; endSignature\(\); \}/);
  assert.doesNotMatch(part, /classList\.add/, 'script.js never starts it');
});

const hasSite = fs.existsSync('_site/index.html');
test('the built homepage allows the head script by its hash, and the headline is as it was', { skip: !hasSite }, () => {
  for (const [lang, file] of [['en', '_site/index.html'], ['de', '_site/de/index.html'], ['sq', '_site/sq/index.html']]) {
    const html = fs.readFileSync(file, 'utf8');
    const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)[1];
    assert.doesNotMatch(policy.match(/script-src[^;]*/)[0], /'unsafe-inline'|'unsafe-eval'/, `${lang}: no inline script without a hash`);
    const head = html.match(/<script>(\(function\(\)\{var d=document\.documentElement[\s\S]*?)<\/script>/)[1];
    assert.ok(head.includes('d.classList.add("mark-intro")'), `${lang}: the head script`);
    const hash = crypto.createHash('sha256').update(head.replace(/&amp;/g, '&')).digest('base64');
    assert.ok(policy.includes(`'sha256-${hash}'`), `${lang}: its hash is in the policy`);
    assert.equal((html.match(/<span class="hero-stop"><span class="visually-hidden">\.<\/span><\/span>/g) || []).length, 1, `${lang}: the full stop is the mark, once`);
    assert.doesNotMatch(html, /class="[^"]*mark-intro/, `${lang}: without scripts the mark is simply there`);
  }
});

test('the motion control of the hero keeps a dark ground in both themes (#454)', () => {
  const rule = css.match(/\.cosmos-pause \{[\s\S]*?\n\}/)[0];
  assert.match(rule, /background: color-mix\(in srgb, #060a10 72%, transparent\);/);
  assert.match(rule, /color: var\(--muted\);/);
  assert.match(css, /\.cosmos-pause:hover, \.cosmos-pause:focus-visible \{ color: var\(--ink\); border-color: var\(--muted\); \}/);
});
