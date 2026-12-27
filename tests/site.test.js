// Checks the built site in dist/. Run `npm run build` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('dist', { recursive: true })
  .map((file) => String(file).replaceAll('\\', '/'))
  .filter((file) => file.endsWith('.html'))
  .map((file) => ({ file, html: readFileSync(join('dist', file), 'utf8') }));
const publicPages = pages.filter(({ file }) => file !== '404.html');
const match = (html, pattern) => html.match(pattern)?.[1] ?? '';
const route = (file) => (file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`);

test('builds every page in the sitemap brief', () => {
  const expected = ['/', '/about-us', '/services', '/our-fleet', '/pricing', '/contact', '/privacy-policy',
    ...['car-taxi-rentals', 'tempo-traveller', 'airport-transfers', 'pilgrimage-tours', 'group-tours', 'corporate-travel', 'wedding-transportation'].map((s) => `/services/${s}`)];
  assert.deepEqual(publicPages.map(({ file }) => route(file)).sort(), expected.sort());
});

test('every page has one h1, a unique title and description, and its own canonical', () => {
  const titles = new Set();
  const descriptions = new Set();
  publicPages.forEach(({ file, html }) => {
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${file}: h1 count`);
    const title = match(html, /<title>(.*?)<\/title>/);
    const description = match(html, /name="description" content="(.*?)"/);
    assert.ok(title.length >= 20 && title.length <= 65, `${file}: title length ${title.length}`);
    assert.ok(description.length >= 70 && description.length <= 170, `${file}: description length ${description.length}`);
    titles.add(title);
    descriptions.add(description);
    const expected = route(file) === '/' ? 'https://bharattourstravels.com/' : `https://bharattourstravels.com${route(file)}`;
    assert.equal(match(html, /rel="canonical" href="(.*?)"/), expected, file);
  });
  assert.equal(titles.size, publicPages.length);
  assert.equal(descriptions.size, publicPages.length);
});

test('internal links and assets resolve', () => {
  pages.forEach(({ file, html }) => {
    [...html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)].forEach(([, path]) => {
      const found = path === '/' || existsSync(join('dist', path)) && /\.\w+$/.test(path) || existsSync(join('dist', `${path}.html`));
      assert.ok(found, `${file}: broken link ${path}`);
    });
  });
});

test('every image has an alt attribute and dimensions', () => {
  pages.forEach(({ file, html }) => {
    (html.match(/<img[^>]*>/g) ?? []).forEach((img) => {
      assert.match(img, /\salt(=|\s|>)/, `${file}: ${img}`);
      assert.match(img, /\swidth="\d+"/, `${file}: ${img}`);
    });
  });
});

test('contact links use only the confirmed details', () => {
  pages.forEach(({ html }) => {
    [...html.matchAll(/href="tel:([^"]+)"/g)].forEach(([, n]) => assert.ok(['+918252235529', '+919752312785'].includes(n), n));
    [...html.matchAll(/href="https:\/\/wa\.me\/(\d+)/g)].forEach(([, n]) => assert.equal(n, '918252235529'));
    [...html.matchAll(/href="mailto:([^"]+)"/g)].forEach(([, m]) => assert.equal(m, 'bharattourandtravelsbhopal@gmail.com'));
    assert.match(html, /mailto:bharattourandtravelsbhopal@gmail\.com/);
    assert.doesNotMatch(html, /type="email"/);
  });
});

test('pricing table matches the published rates', () => {
  const html = pages.find(({ file }) => file === 'pricing.html').html;
  const rows = [...html.matchAll(/<th scope="row"[^>]*>(.*?)<\/th>\s*<td[^>]*><strong[^>]*>₹(\d+)<\/strong>\/km<\/td>\s*<td[^>]*>(\d+) km/g)].map(([, ...row]) => row.join('|'));
  assert.deepEqual(rows, ['Sedan (Dzire / Aura)|12|250', 'Wagon R|10|250', 'Ertiga|14|250', 'Innova|15|250', 'Innova Crysta|17|250', '17-Seater Traveller|24|300', '26-Seater Traveller|32|300']);
});

test('structured data parses and describes the business on every page', () => {
  pages.forEach(({ file, html }) => {
    const data = JSON.parse(match(html, /<script type="application\/ld\+json">(.*?)<\/script>/s));
    assert.equal(data['@graph'][0]['@type'], 'TravelAgency', file);
  });
});

test('sitemap lists every public page and not the 404', () => {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  assert.equal((xml.match(/<loc>/g) ?? []).length, publicPages.length);
  assert.doesNotMatch(xml, /404/);
});
