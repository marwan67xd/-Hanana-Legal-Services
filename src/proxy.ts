import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Redirects / -> /en (or the visitor's preferred locale) and keeps the
// locale in the URL. API routes, sitemap, robots and static files are
// excluded via the matcher below.
// (In Next.js 16 this file is `proxy.ts` — the old `middleware.ts` name is deprecated.)
export default createMiddleware(routing);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
