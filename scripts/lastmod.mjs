import { execFileSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

/** A shallow clone would stamp every page with the latest commit, so no date is better than a wrong one. */
function hasHistory() {
  try {
    return git('rev-parse', '--is-shallow-repository') === 'false';
  } catch {
    return false;
  }
}
const usable = hasHistory();

const sources = (path) => {
  if (path === '/') return ['src/pages/index.astro'];
  if (path === '/services') return ['src/pages/services/index.astro', 'src/data/services.ts'];
  return [`src/pages${path}.astro`];
};

/** Sitemap entry dated by the last commit that changed the page. */
export function withLastmod(item) {
  if (!usable) return item;
  const path = new URL(item.url).pathname.replace(/(.)\/$/, '$1');
  const date = git('log', '-1', '--format=%cI', '--', ...sources(path));
  return date ? { ...item, lastmod: date } : item;
}
