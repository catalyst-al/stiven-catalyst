// robots.txt (src/robots.njk): the addresses a tool is opened with from another tool's result (?problem=, ?action=)
// are kept from crawlers; every page of the sitemap, and the scripts and styles the pages need, stay open.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const hasSite = fs.existsSync('_site/robots.txt') && fs.existsSync('_site/sitemap.xml');

test('robots.txt closes only the tools\' parameter addresses; the sitemap\'s pages and the assets stay open', { skip: !hasSite }, async () => {
  const { parseRobots, robotsBlocks } = await import('../lib/seo-audit.js');
  const groups = parseRobots(fs.readFileSync('_site/robots.txt', 'utf8'));
  for (const agent of ['Googlebot', '*']) {
    for (const closed of ['/sq/tools/five-whys/?problem=Makina', '/de/tools/five-whys/?problem=Beispielwoche', '/tools/action-tracker/?action=Countermeasure&source=damage-control']) {
      assert.equal(robotsBlocks(groups, agent, closed), true, `${agent}: ${closed}`);
    }
    for (const open of ['/', '/tools.html', '/tools/five-whys/', '/sq/tools/five-whys/', '/tools/action-tracker/', '/js/five-whys.js?v=abc', '/styles.css?v=abc', '/feed.xml', '/search.html?q=problem']) {
      assert.equal(robotsBlocks(groups, agent, open), false, `${agent}: ${open}`);
    }
    const locs = [...fs.readFileSync('_site/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/stivencatalyst\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
    assert.ok(locs.length > 1000, 'the sitemap was read');
    for (const loc of locs) assert.equal(robotsBlocks(groups, agent, loc), false, `${agent}: ${loc}`);
  }
});
