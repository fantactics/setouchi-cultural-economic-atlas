// Run after Astro builds, before publishing to GitHub Pages.
// Verify that both common sitemap entry points and their indexed page URLs
// are present at the actual repository subpath used by the public site.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const base = 'https://fantactics.github.io/setouchi-cultural-economic-atlas/';
const expected = ['sitemap.xml', 'sitemap-index.xml', 'sitemap-0.xml', 'robots.txt'];

for (const file of expected) {
  assert.ok(existsSync(path.join(dist, file)), `Missing generated output: ${file}`);
}

const read = (file) => readFileSync(path.join(dist, file), 'utf8');
const xmlLocs = (xml) => [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) => match[1]);

const conventional = read('sitemap.xml');
const index = read('sitemap-index.xml');
const pages = read('sitemap-0.xml');
const robots = read('robots.txt');

assert.match(conventional, /<sitemapindex\b/, 'sitemap.xml must be an XML sitemap index');
assert.deepEqual(xmlLocs(conventional), [`${base}sitemap-0.xml`], 'sitemap.xml target must be canonical');
assert.match(index, /<sitemapindex\b/, 'Astro should generate a sitemap index');
assert.ok(xmlLocs(index).includes(`${base}sitemap-0.xml`), 'Astro sitemap index must include the page URL set');
assert.match(pages, /<urlset\b/, 'Astro should generate a page URL sitemap');
const urls = xmlLocs(pages);
assert.ok(urls.length >= 60, `Unexpectedly few sitemap URLs: ${urls.length}`);
assert.ok(urls.every((url) => url.startsWith(base)), 'Sitemap must not escape the GitHub Pages project path');
assert.ok(urls.some((url) => url.includes('/book/setouchi-sushi-not-nigiri/')), 'A known essay URL must be indexed');
// Guard against an article present in bookArticles but omitted from storyOrder.
const onomichiSlug = 'onomichi-capital-to-culture-and-ships';
assert.ok(existsSync(path.join(dist, 'book', onomichiSlug, 'index.html')), 'Onomichi essay was not generated; check storyOrder');
assert.ok(urls.some((url) => url.includes(`/book/${onomichiSlug}/`)), 'Onomichi essay missing from sitemap');
assert.ok(urls.some((url) => url.includes('/book/')), 'The essay index must be included');
assert.ok(urls.some((url)=>url.includes('/chapters/')), 'Research and methods index must be included');
assert.ok(urls.some(url=>url.endsWith('/diagrams/')), 'Diagram gallery must be indexed');
const gallery=read('diagrams/index.html');
assert.ok(gallery.includes('図解で読み解く瀬戸内'));
for(const match of gallery.matchAll(/<img[^>]+src="([^"]+\.svg)"/g)){
  const relative=match[1].replace('/setouchi-cultural-economic-atlas/','');
  if(relative.startsWith('images/'))assert.ok(existsSync(path.join(dist,relative)),'Missing gallery image '+relative);
}
for(const match of gallery.matchAll(/href="\/setouchi-cultural-economic-atlas\/book\/([^/"]+)\/"/g))assert.ok(existsSync(path.join(dist,'book',match[1],'index.html')),'Missing gallery essay '+match[1]);
for(const oldPath of ['methodology','editorial-methodology','research-workflow','evolution']){
  assert.ok(!urls.some((url)=>url.includes('/'+oldPath+'/')), 'Internal or retired page must not be indexed: '+oldPath);
}
assert.ok(robots.includes(`Sitemap: ${base}sitemap.xml`), 'robots.txt and sitemap entry point differ');

// Search index cleanup: preserve the old URLs for existing links and bookmarks.
for (const [oldRoute, targetRoute] of [
  ['book/citrus-prunings-to-soil/','book/'],
  ['book/farmland-or-solar/','chapters/farmland-solar-land-use-note/'],
  ['book/setouchi-life-year/','chapters/setouchi-life-year/'],
  ['book/miura-matsuyama-small-boiler-revolution/','chapters/miura-matsuyama-boiler-note/']
]) {
  assert.ok(!urls.includes(base+oldRoute),'Non-indexable URL still in sitemap: '+oldRoute);
  assert.ok(urls.includes(base+targetRoute),'Replacement URL missing in sitemap: '+targetRoute);
  const markup=read(oldRoute+'index.html');
  assert.match(markup, /<meta\b[^>]*name="robots"[^>]*content="noindex,\s*follow"/, 'Archived URL must be noindex,follow: '+oldRoute);
  assert.ok(markup.includes('/setouchi-cultural-economic-atlas/'+targetRoute), 'Archived URL must preserve the reader link: '+oldRoute);
}

console.log(`Sitemap verification passed: ${urls.length} URLs, correct GitHub Pages project path, both XML entry points.`);
