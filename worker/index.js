/**
 * Runs before the static assets: one canonical address per page, with permanent redirects.
 * Headers for assets live in public/_headers.
 */
const APEX = 'bharattourstravels.com';

/** The canonical path for a request path: no trailing slash, no ".html", no "/index". */
export function canonicalPath(pathname) {
  const path = pathname
    .replace(/\/{2,}/g, '/')
    .replace(/(.)\/+$/, '$1')
    .replace(/\.html$/, '')
    .replace(/\/index$/, '') || '/';
  return path;
}

/** Where a request should be redirected to, or null when it is already canonical. */
export function redirectTarget(requestUrl) {
  const url = new URL(requestUrl);
  const isLiveHost = url.hostname === APEX || url.hostname === `www.${APEX}`;
  const target = new URL(url);
  target.pathname = canonicalPath(url.pathname);
  if (isLiveHost) Object.assign(target, { protocol: 'https:', hostname: APEX });
  return target.href === url.href ? null : target.href;
}

export default {
  async fetch(request, env) {
    const target = redirectTarget(request.url);
    if (target) return Response.redirect(target, 301);

    const response = await env.ASSETS.fetch(request);
    // Opening the error page by its own address must still answer 404, not 200.
    if (new URL(request.url).pathname === '/404') return new Response(response.body, { status: 404, headers: response.headers });
    return response;
  },
};
