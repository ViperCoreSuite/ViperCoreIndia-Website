// Cloudflare Pages middleware: one canonical host. www.vipercore.in redirects
// permanently to https://vipercore.in. (Only reachable once vipercore.in's
// DNS points at this Pages project; the pages.dev address keeps serving so
// the site stays reachable before and during the cutover.)
const CANONICAL = 'vipercore.in';
const REDIRECT_HOSTS = new Set(['www.vipercore.in']);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.hostname = CANONICAL;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
