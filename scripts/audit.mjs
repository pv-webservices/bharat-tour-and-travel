/** SEO and integrity audit of the built site in dist/. Exits 1 on any problem. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ORIGIN = 'https://bharattourstravels.com';
const WHATSAPP = '918252235529';
const EMAIL = 'bharattourandtravelsbhopal@gmail.com';
const PHONES = ['+918252235529', '+919752312785'];
const ICONS = ['favicon.ico', 'favicon.svg', 'favicon-48x48.png', 'favicon-96x96.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'site.webmanifest', 'og-image.jpg'];

const problems = [];
const report = (where, message) => problems.push(`${where}: ${message}`);

const files = readdirSync(DIST, { recursive: true }).map((file) => String(file).replaceAll('\\', '/'));
const read = (file) => readFileSync(join(DIST, file), 'utf8');
const route = (file) => (file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`);
const pages = files.filter((file) => file.endsWith('.html')).map((file) => ({ file, path: route(file), html: read(file) }));

const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&#38;', '&');
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].slice(1).map(([, key, value]) => [key, decode(value ?? '')]));
const tags = (html, name) => (html.match(new RegExp(`<${name}\\b[^>]*>`, 'g')) ?? []).map(attributes);
const meta = (html, key) => tags(html, 'meta').find((tag) => tag.name === key || tag.property === key)?.content;

const seen = { title: new Map(), description: new Map() };
const unique = (kind, value, file) => {
  if (seen[kind].has(value)) report(file, `duplicate ${kind} (also on ${seen[kind].get(value)})`);
  seen[kind].set(value, file);
};

/** A site path resolves when it is a file, or a page served without ".html". */
const resolves = (path) => path === '/' || (/\.\w+$/.test(path) ? !path.endsWith('.html') && existsSync(join(DIST, path)) : existsSync(join(DIST, `${path}.html`)));

function checkLinks({ file, html }) {
  const urls = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map(([, url]) => decode(url));
  const sets = [...html.matchAll(/\s(?:srcset|imagesrcset)="([^"]*)"/g)].flatMap(([, set]) => set.split(',').map((part) => part.trim().split(' ')[0]));
  for (const url of [...urls, ...sets]) {
    if (url === '' || url === '#') report(file, 'placeholder link');
    else if (url.startsWith('/')) {
      const [path, hash] = url.split('#');
      const clean = path.split('?')[0];
      if (!resolves(clean)) report(file, `broken internal link ${url}`);
      else if (hash && !pages.find((page) => page.path === clean)?.html.includes(`id="${hash}"`)) report(file, `missing anchor ${url}`);
    } else if (url.startsWith('#') && !html.includes(`id="${url.slice(1)}"`)) report(file, `missing anchor ${url}`);
    else if (url.startsWith('tel:') && !PHONES.includes(url.slice(4))) report(file, `unconfirmed phone ${url}`);
    else if (url.startsWith('https://wa.me/')) {
      const link = new URL(url);
      if (link.pathname !== `/${WHATSAPP}`) report(file, `wrong WhatsApp number ${url}`);
      if (!link.searchParams.get('text')) report(file, 'WhatsApp link without a message');
    }
  }
}

function checkPage(page) {
  const { file, path, html } = page;
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? '');
  const description = meta(html, 'description') ?? '';
  const robots = meta(html, 'robots') ?? '';
  const noindex = robots.includes('noindex');
  const canonical = tags(html, 'link').find((tag) => tag.rel === 'canonical')?.href;

  if (!title || title.length > 65) report(file, `title length ${title.length}`);
  if (!noindex && (description.length < 70 || description.length > 170)) report(file, `description length ${description.length}`);
  unique('title', title, file);
  unique('description', description, file);

  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map(([, level]) => Number(level));
  if (levels.filter((level) => level === 1).length !== 1) report(file, 'needs exactly one h1');
  // The drawer and top bar carry no headings, so document order is reading order.
  levels.reduce((previous, level) => {
    if (level > previous + 1) report(file, `heading jumps from h${previous} to h${level}`);
    return level;
  }, 0);

  for (const img of body.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt(=|\s|>)/.test(img)) report(file, `image without alt: ${img.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(img) || !/\sheight="\d+"/.test(img)) report(file, `image without dimensions: ${img.slice(0, 80)}`);
  }

  if (noindex) {
    if (canonical) report(file, 'noindex page has a canonical');
    if (robots !== 'noindex, follow') report(file, `robots is "${robots}"`);
  } else {
    if (robots !== 'index, follow, max-image-preview:large') report(file, `robots is "${robots}"`);
    if (canonical !== new URL(path, ORIGIN).href) report(file, `canonical is ${canonical}`);
    for (const key of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
      if (!meta(html, key)) report(file, `missing ${key}`);
    }
  }

  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  try {
    const types = JSON.parse(json)['@graph'].map((node) => node['@type']);
    for (const type of ['TravelAgency', 'WebSite']) if (!types.includes(type)) report(file, `JSON-LD lacks ${type}`);
    if (!noindex && path !== '/' && !types.includes('BreadcrumbList')) report(file, 'JSON-LD lacks BreadcrumbList');
  } catch {
    report(file, 'JSON-LD does not parse');
  }

  if (/type="email"|formsubmit/i.test(html)) report(file, 'email form field or service');
  for (const [found] of html.matchAll(/[\w.+-]+@[\w-]+\.(?:com|in|org|net)\b/gi)) if (found !== EMAIL) report(file, `unconfirmed email ${found}`);
  if (!html.includes('href="https://sitecraf.com/"')) report(file, 'footer credit missing');
  checkLinks(page);
}

pages.forEach(checkPage);

const indexable = pages.filter(({ html }) => !(meta(html, 'robots') ?? '').includes('noindex')).map(({ path }) => new URL(path, ORIGIN).href).sort();
const sitemap = files.filter((file) => /^sitemap-\d+\.xml$/.test(file)).flatMap((file) => [...read(file).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url)).sort();
for (const url of indexable) if (!sitemap.includes(url)) report('sitemap', `missing ${url}`);
for (const url of sitemap) if (!indexable.includes(url)) report('sitemap', `lists non-indexable ${url}`);

const inbound = new Set(pages.flatMap(({ html }) => [...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)].map(([, path]) => path)));
for (const { path, html } of pages) if (!(meta(html, 'robots') ?? '').includes('noindex') && !inbound.has(path)) report(path, 'no internal link points here');

for (const icon of ICONS) if (!files.includes(icon)) report('assets', `missing ${icon}`);
const robotsTxt = read('robots.txt');
if (!robotsTxt.includes(`Sitemap: ${ORIGIN}/sitemap-index.xml`)) report('robots.txt', 'missing sitemap line');
if (/^Disallow:\s*\S/m.test(robotsTxt)) report('robots.txt', 'blocks crawling');

console.log(`Audited ${pages.length} pages, ${indexable.length} indexable, ${sitemap.length} in the sitemap.`);
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`${problems.length} problem(s).`);
  process.exit(1);
}
console.log('No problems found.');
