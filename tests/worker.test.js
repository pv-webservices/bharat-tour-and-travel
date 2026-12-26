import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { redirectTarget } from '../worker/index.js';

const apex = 'https://bharattourstravels.com';

test('leaves canonical addresses alone', () => {
  for (const path of ['/', '/about-us', '/services/airport-transfers', '/favicon.ico', '/sitemap-index.xml']) {
    assert.equal(redirectTarget(`${apex}${path}`), null, path);
  }
});

test('redirects every variant to the canonical address in one hop', () => {
  const cases = {
    'http://bharattourstravels.com/': `${apex}/`,
    'https://www.bharattourstravels.com/pricing': `${apex}/pricing`,
    'http://www.bharattourstravels.com/about-us/': `${apex}/about-us`,
    [`${apex}/index.html`]: `${apex}/`,
    [`${apex}/index`]: `${apex}/`,
    [`${apex}/services/index.html`]: `${apex}/services`,
    [`${apex}/contact.html?x=1`]: `${apex}/contact?x=1`,
    [`${apex}//evil.example/`]: `${apex}/evil.example`,
  };
  for (const [from, to] of Object.entries(cases)) assert.equal(redirectTarget(from), to, from);
});

test('does not move local or preview hosts to the live domain', () => {
  assert.equal(redirectTarget('http://localhost:8787/about-us/'), 'http://localhost:8787/about-us');
});

test('serves /404 with a 404 status', async () => {
  const env = { ASSETS: { fetch: async () => new Response('page', { status: 200 }) } };
  assert.equal((await worker.fetch(new Request(`${apex}/404`), env)).status, 404);
  assert.equal((await worker.fetch(new Request(`${apex}/pricing`), env)).status, 200);
});
