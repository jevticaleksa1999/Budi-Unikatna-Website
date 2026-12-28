import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name) => readFileSync(new URL('../samples/seo/' + name, import.meta.url), 'utf8');
const metadata = JSON.parse(read('page-metadata.json'));
const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
const origin = 'https://budiunikatna.com';
const routes = ["/galerija", "/", "/kontakt-rucno-radjen-nakit", "/mindjuse", "/narukvice-i-nanogice", "/ogrlice", "/ponuda-rucno-radjen-nakit"];
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

test('metadata covers all seven public routes', () => {
  assert.deepEqual(Object.keys(metadata).sort(), [...routes].sort());
});

test('each route has a non-empty title and description', () => {
  for (const route of routes) {
    assert.ok(metadata[route].title.trim());
    assert.ok(metadata[route].description.trim());
  }
});

test('page titles are distinct', () => {
  assert.equal(new Set(Object.values(metadata).map((page) => page.title)).size, routes.length);
});

test('sitemap has exactly the seven expected public URLs', () => {
  assert.deepEqual(urls.sort(), routes.map((route) => origin + route).sort());
});

test('robots.txt references the public sitemap', () => {
  assert.ok(robots.split(/\r?\n/).includes('Sitemap: ' + origin + '/sitemap.xml'));
});

import { collection } from '../samples/react/collections.js';

test('catalog contains five unique asset keys and four linked cards', () => {
  assert.equal(collection.length, 5);
  assert.equal(new Set(collection.map(item => item.image)).size, 5);
  assert.equal(collection.filter(item => item.link).length, 4);
  for (const item of collection) {
    assert.ok(item.title.trim());
    assert.ok(item.text.trim());
    if (item.link) assert.ok(routes.includes(item.link));
  }
});

test('bracelet and anklet cards share a gallery; coming-soon card has no link', () => {
  const byImage = Object.fromEntries(collection.map(item => [item.image, item]));
  assert.equal(byImage.bracelets.link, '/narukvice-i-nanogice');
  assert.equal(byImage.anklets.link, byImage.bracelets.link);
  assert.equal(byImage['coming-soon'].link, undefined);
});
