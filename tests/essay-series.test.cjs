// The essays come in series (src/_data/essaySeries.json). Each series is numbered on its own ("Essay 1 of 10"),
// counts against the essays it plans, and its last published essay says what comes next.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');

const SERIES = JSON.parse(fs.readFileSync('src/_data/essaySeries.json', 'utf8'));
const dirs = { en: 'src/content/insights', de: 'src/content/de/insights', sq: 'src/content/sq/insights' };
const essays = (lang) => fs.readdirSync(dirs[lang]).filter((file) => file.endsWith('.md'))
  .map((file) => ({ file, data: matter.read(path.join(dirs[lang], file)).data }));

test('every series has a name in every language and a planned length', () => {
  assert.ok(SERIES.length >= 2);
  assert.equal(new Set(SERIES.map((entry) => entry.id)).size, SERIES.length);
  for (const entry of SERIES) {
    for (const lang of ['en', 'de', 'sq']) assert.ok(entry.name[lang], `${entry.id} ${lang}`);
    assert.ok(entry.planned > 0, entry.id);
  }
});

test('an essay belongs to a known series, the same one in every language', () => {
  const ids = SERIES.map((entry) => entry.id);
  const seriesOf = (lang) => Object.fromEntries(essays(lang).map(({ file, data }) => [file, data.series]));
  const en = seriesOf('en');
  for (const [file, id] of Object.entries(en)) assert.ok(!id || ids.includes(id), `${file}: ${id}`);
  for (const lang of ['de', 'sq']) assert.deepEqual(seriesOf(lang), en, lang);
});

test('the preview cards number an essay within its series', async () => {
  const { cards } = await import('../scripts/page-cards.mjs');
  const first = cards().find((card) => card.file === 'src/media/social/sq/insight-the-first-30-days.jpg');
  assert.equal(first.number, '01');
  assert.equal(first.sub, 'Operacioni që punon pa ty · Eseja 1 nga 10');
  const last = cards().find((card) => card.file === 'src/media/social/en/insight-the-operations-manager-i-want-to-be.jpg');
  assert.equal(last.sub, 'Ten years close to the work · Essay 12 of 12');
});

const built = (file) => fs.readFileSync(path.join('_site', file), 'utf8');

test('the site shows each series on its own', { skip: !fs.existsSync('_site/sq/insights/the-first-30-days/index.html') }, () => {
  // The first essay of the new series leads to the second.
  const first = built('sq/insights/the-first-30-days/index.html');
  assert.match(first, /Operacioni që punon pa ty · Eseja 1 nga 10/);
  assert.match(first, /href="\/sq\/insights\/ten-minutes-before-the-shift\/" rel="next"/);

  // The second series is complete: its last essay closes it and leads into the third.
  const closing = built('sq/insights/61-resellers/index.html');
  assert.match(closing, /Operacioni që punon pa ty · Eseja 10 nga 10/);
  assert.doesNotMatch(closing, /Merreni me email/);
  assert.match(closing, /Seria tjetër · Përmirësimi që mbahet/);
  assert.match(closing, /class="essay-series-next" href="\/sq\/insights\/how-we-worked-with-damage\/"/);

  // The third series is being written: its first essay leads to the second, the newest, whose next one is on its way.
  const third = built('sq/insights/how-we-worked-with-damage/index.html');
  assert.match(third, /Përmirësimi që mbahet · Eseja 1 nga 10/);
  assert.match(third, /href="\/sq\/insights\/where-part-of-the-order-goes-missing\/" rel="next"/);
  assert.equal((third.match(/<textarea[^>]*data-checklist-item/g) || []).length, 4);
  const second = built('sq/insights/where-part-of-the-order-goes-missing/index.html');
  assert.match(second, /Përmirësimi që mbahet · Eseja 2 nga 10/);
  assert.match(second, /href="\/sq\/insights\/gemba\/" rel="next"/);
  assert.match(second, /data-checklist-copy[^>]*>Kopjo listën</);
  const gemba = built('sq/insights/gemba/index.html');
  assert.match(gemba, /Përmirësimi që mbahet · Eseja 3 nga 10/);
  assert.match(gemba, /href="\/sq\/insights\/6s-without-a-poster\/" rel="next"/);
  assert.equal((gemba.match(/<textarea[^>]*data-checklist-item/g) || []).length, 5);
  const sixS = built('sq/insights/6s-without-a-poster/index.html');
  assert.match(sixS, /Përmirësimi që mbahet · Eseja 4 nga 10/);
  assert.match(sixS, /href="\/sq\/insights\/a-bad-day-or-a-problem\/" rel="next"/);
  const badDay = built('sq/insights/a-bad-day-or-a-problem/index.html');
  assert.match(badDay, /Përmirësimi që mbahet · Eseja 5 nga 10/);
  assert.match(badDay, /href="\/sq\/insights\/dmaic-without-a-black-belt\/" rel="next"/);
  const dmaic = built('sq/insights/dmaic-without-a-black-belt/index.html');
  assert.match(dmaic, /Përmirësimi që mbahet · Eseja 6 nga 10/);
  assert.match(dmaic, /href="\/sq\/insights\/80-vehicles-you-cannot-see\/" rel="next"/);
  const remote = built('sq/insights/80-vehicles-you-cannot-see/index.html');
  assert.match(remote, /Përmirësimi që mbahet · Eseja 7 nga 10/);
  assert.match(remote, /href="\/sq\/insights\/high-volume-days\/" rel="next"/);
  const volume = built('sq/insights/high-volume-days/index.html');
  assert.match(volume, /Përmirësimi që mbahet · Eseja 8 nga 10/);
  assert.match(volume, /href="\/sq\/insights\/the-angry-guest-at-2am\/" rel="next"/);
  const guest = built('sq/insights/the-angry-guest-at-2am/index.html');
  assert.match(guest, /Përmirësimi që mbahet · Eseja 9 nga 10/);
  assert.match(guest, /href="\/sq\/insights\/when-improvement-fades\/" rel="next"/);

  // The third series is complete: its last essay closes it and leads into the fourth.
  const thirdClosing = built('sq/insights/when-improvement-fades/index.html');
  assert.match(thirdClosing, /Përmirësimi që mbahet · Eseja 10 nga 10/);
  assert.doesNotMatch(thirdClosing, /serisë është në rrugë/);
  assert.match(thirdClosing, /Seria tjetër · Sistemi është më i shpejtë se ti/);
  assert.match(thirdClosing, /class="essay-series-next" href="\/sq\/insights\/the-system-is-faster-than-you\/"/);
  assert.equal((thirdClosing.match(/<textarea[^>]*data-checklist-item/g) || []).length, 6);

  // The fourth series is complete in eight essays: the first leads to the second, the second to the third, and the eighth closes it.
  const fourth = built('sq/insights/the-system-is-faster-than-you/index.html');
  assert.match(fourth, /Sistemi është më i shpejtë se ti · Eseja 1 nga 8/);
  assert.match(fourth, /href="\/sq\/insights\/when-the-dashboard-turns-red-before-you\/" rel="next"/);
  assert.equal((fourth.match(/<textarea[^>]*data-checklist-item/g) || []).length, 6);
  assert.match(fourth, /data-diagram="decision-split"/);
  const dashboard = built('sq/insights/when-the-dashboard-turns-red-before-you/index.html');
  assert.match(dashboard, /Sistemi është më i shpejtë se ti · Eseja 2 nga 8/);
  assert.match(dashboard, /href="\/sq\/insights\/the-tour-the-driver-does-not-understand\/" rel="next"/);
  assert.equal((dashboard.match(/<textarea[^>]*data-checklist-item/g) || []).length, 6);
  assert.match(dashboard, /data-diagram="dashboard-lag"/);
  const fourthClosing = built('sq/insights/the-tools-you-build-yourself/index.html');
  assert.match(fourthClosing, /Sistemi është më i shpejtë se ti · Eseja 8 nga 8/);
  assert.doesNotMatch(fourthClosing, /serisë është në rrugë/);
  // The fourth series closes and leads into the fifth.
  assert.match(fourthClosing, /Seria tjetër · Menaxheri në mes/);
  assert.match(fourthClosing, /class="essay-series-next" href="\/sq\/insights\/the-manager-in-the-middle\/"/);

  // The fifth series is complete in ten essays: the first leads to the second, and the tenth closes it.
  const fifth = built('sq/insights/the-manager-in-the-middle/index.html');
  assert.match(fifth, /Menaxheri në mes · Eseja 1 nga 10/);
  assert.match(fifth, /href="\/sq\/insights\/the-report-that-gets-read\/" rel="next"/);
  const fifthClosing = built('sq/insights/the-manager-who-keeps-learning/index.html');
  assert.match(fifthClosing, /Menaxheri në mes · Eseja 10 nga 10/);
  assert.doesNotMatch(fifthClosing, /serisë është në rrugë/);
  // The fifth series closes and leads into the sixth.
  assert.match(fifthClosing, /Seria tjetër · Anatomia e vendimit/);
  assert.match(fifthClosing, /class="essay-series-next" href="\/sq\/insights\/the-anatomy-of-a-decision\/"/);

  // The sixth series is complete in ten essays: the first leads to the second, and the tenth closes it.
  const sixth = built('sq/insights/the-anatomy-of-a-decision/index.html');
  assert.match(sixth, /Anatomia e vendimit · Eseja 1 nga 10/);
  assert.match(sixth, /href="\/sq\/insights\/when-the-data-is-not-enough\/" rel="next"/);
  const sixthClosing = built('sq/insights/the-decision-you-write-down/index.html');
  assert.match(sixthClosing, /Anatomia e vendimit · Eseja 10 nga 10/);
  assert.doesNotMatch(sixthClosing, /serisë është në rrugë/);
  // The sixth series closes and leads into the seventh.
  assert.match(sixthClosing, /Seria tjetër · Koha e tjetrit/);
  assert.match(sixthClosing, /class="essay-series-next" href="\/sq\/insights\/can-i-pop-out-for-bread\/"/);

  // The seventh series is complete in ten essays: the first leads to the second, and the tenth closes it.
  const seventh = built('sq/insights/can-i-pop-out-for-bread/index.html');
  assert.match(seventh, /Koha e tjetrit · Eseja 1 nga 10/);
  assert.match(seventh, /href="\/sq\/insights\/whose-twenty-minutes\/" rel="next"/);
  const seventhClosing = built('sq/insights/who-got-the-time-back/index.html');
  assert.match(seventhClosing, /Koha e tjetrit · Eseja 10 nga 10/);
  assert.doesNotMatch(seventhClosing, /serisë është në rrugë/);
  // The seventh series closes and leads into the eighth.
  assert.match(seventhClosing, /Seria tjetër · Ajo që nuk thuhet/);
  assert.match(seventhClosing, /class="essay-series-next" href="\/sq\/insights\/the-minute-in-the-report\/"/);

  // The eighth series is complete in ten essays: the first leads to the second, and the tenth closes it.
  const eighth = built('sq/insights/the-minute-in-the-report/index.html');
  assert.match(eighth, /Ajo që nuk thuhet · Eseja 1 nga 10/);
  assert.match(eighth, /href="\/sq\/insights\/when-i-speak-first\/" rel="next"/);
  const eighthClosing = built('sq/insights/the-second-time/index.html');
  assert.match(eighthClosing, /Ajo që nuk thuhet · Eseja 10 nga 10/);
  assert.doesNotMatch(eighthClosing, /serisë është në rrugë/);
  // The eighth series closes and leads into the ninth.
  assert.match(eighthClosing, /Seria tjetër · Puna që s’hyn në CV/);
  assert.match(eighthClosing, /class="essay-series-next" href="\/sq\/insights\/two-dates-on-one-line\/"/);

  // The ninth series is complete in ten essays: the first leads to the second, and the tenth closes it.
  const ninth = built('sq/insights/two-dates-on-one-line/index.html');
  assert.match(ninth, /Puna që s’hyn në CV · Eseja 1 nga 10/);
  assert.match(ninth, /href="\/sq\/insights\/in-those-same-years\/" rel="next"/);
  const ninthClosing = built('sq/insights/without-the-room-number/index.html');
  assert.match(ninthClosing, /Puna që s’hyn në CV · Eseja 10 nga 10/);
  assert.doesNotMatch(ninthClosing, /serisë është në rrugë/);
  // The last essay of the last series leads on to the reflections, newest first, and the oldest reflection back to essay 1.
  assert.match(ninthClosing, /Vazhdo me reflektimet/);
  assert.match(ninthClosing, /class="essay-series-next" href="\/sq\/reflections\/[^"]+\/" rel="next"/);
  const newestReflection = ninthClosing.match(/href="(\/sq\/reflections\/[^"]+\/)" rel="next"/)[1];
  assert.match(built(newestReflection.slice(1) + 'index.html'), /href="\/sq\/insights\/without-the-room-number\/" rel="prev"/);
  const oldestReflection = built('sq/reflections/ghost-in-a-room-of-mirrors/index.html');
  assert.match(oldestReflection, /Kthehu te esetë · Dhjetë vite pranë punës/);
  assert.match(oldestReflection, /class="essay-series-next" href="\/sq\/insights\/starting-from-zero\/"/);
  assert.equal((fourthClosing.match(/<textarea[^>]*data-checklist-item/g) || []).length, 6);

  // The last essay of the finished first series leads into the second.
  const last = built('insights/the-operations-manager-i-want-to-be/index.html');
  assert.match(last, /The next series/);
  assert.match(last, /href="\/insights\/the-first-30-days\/"/);

  const page = built('sq/insights.html');
  assert.match(page, /aria-labelledby="series-panel-without-you"/);
  assert.match(page, /aria-labelledby="series-panel-the-system"/);
  assert.match(page, /aria-labelledby="series-panel-ten-years"/);
  assert.match(page, /aria-labelledby="series-panel-improvement"/);
  assert.match(page, /aria-labelledby="series-panel-in-the-middle"/);
  assert.match(page, /aria-labelledby="series-panel-anatomy-of-a-decision"/);
  assert.match(page, /aria-labelledby="series-panel-other-peoples-time"/);
  assert.match(page, /aria-labelledby="series-panel-what-goes-unsaid"/);
  assert.match(page, /aria-labelledby="series-panel-the-work-a-cv-leaves-out"/);
  // Nine finished series: twelve, ten, ten, eight, ten, ten, ten, ten and ten essays.
  assert.equal((page.match(/>10 ese</g) || []).length, 7);
  assert.match(page, />12 ese</);
  assert.match(page, />8 ese</);
  assert.match(page, /10 ese</);
  assert.match(page, /12 ese</);
  const row = page.slice(page.indexOf('data-read-row="the-first-30-days"'));
  assert.match(row, /<span class="number">01<\/span>/);
  assert.match(row.slice(0, row.indexOf('</a>')), /Operacioni që punon pa ty · Operacione/);
});

test('an essay can end with a checklist the reader ticks off and copies', { skip: !fs.existsSync('_site/sq/insights/mistakes-get-lost-between-departments/index.html') }, () => {
  const html = built('sq/insights/mistakes-get-lost-between-departments/index.html');
  assert.match(html, /data-essay-checklist/);
  assert.equal((html.match(/data-checklist-item/g) || []).length, 5);
  assert.match(html, /data-checklist-count[^>]*>0\/5</);
  assert.match(html, />Kopjo 5 pyetjet</);
  // Every essay ends with one now; this one got a card to fill in (tests/challenges.test.cjs checks them all).
  assert.match(built('sq/insights/the-first-30-days/index.html'), /data-essay-checklist/);
});

test('a checklist can be a card to fill in', { skip: !fs.existsSync('_site/sq/insights/kpis-the-team-trusts/index.html') }, () => {
  const html = built('sq/insights/kpis-the-team-trusts/index.html');
  assert.equal((html.match(/<textarea[^>]*data-checklist-item/g) || []).length, 6);
  assert.match(html, /data-checklist-count[^>]*>0\/6</);
  assert.match(html, />Kopjo kartën</);
  assert.match(html, /<b>06<\/b> Çfarë bëjmë kur devijon\?/);
});

test('a fill-in card can carry a hint per line, a clear button and a note', { skip: !fs.existsSync('_site/sq/insights/talking-to-someone-who-made-a-mistake/index.html') }, () => {
  const html = built('sq/insights/talking-to-someone-who-made-a-mistake/index.html');
  assert.equal((html.match(/<textarea[^>]*data-checklist-item/g) || []).length, 5);
  assert.match(html, /<b>01<\/b> Përshkruaj faktin<\/span><small>Çfarë ndodhi realisht/);
  assert.match(html, /data-checklist-clear>Pastro</);
  assert.match(html, /class="essay-checklist-note">Shabllon orientues/);
  assert.doesNotMatch(built('sq/insights/mistakes-get-lost-between-departments/index.html'), /data-checklist-clear/);
});

test('a card can name its own copy button', { skip: !fs.existsSync('_site/sq/insights/teams-with-many-languages/index.html') }, () => {
  assert.match(built('sq/insights/teams-with-many-languages/index.html'), /data-checklist-copy[^>]*>Kopjo udhëzimin</);
  assert.match(built('sq/insights/kpis-the-team-trusts/index.html'), /data-checklist-copy[^>]*>Kopjo kartën</);
});
