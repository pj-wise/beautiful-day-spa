import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, the service worker, manifests and any path with a file extension.
  matcher: ['/((?!api|_next|_vercel|serwist|manifest|.*\\..*).*)'],
};
