/// <reference lib="webworker" />
import { defaultCache } from '@serwist/turbopack/worker';
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
import { CacheFirst, ExpirationPlugin, NetworkFirst, NetworkOnly, Serwist } from 'serwist';

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const isSameOrigin = (url: URL) => url.origin === self.location.origin;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  // Updates wait until the visitor chooses to refresh (see UpdatePrompt), so a page never swaps
  // code underneath someone mid-visit.
  skipWaiting: false,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    // Never cache: our API (contact form), anything cross-origin (Booker booking & gift
    // certificates, Google Maps, analytics). Booking availability and payment flows always hit
    // the network.
    { matcher: ({ url }) => isSameOrigin(url) && url.pathname.startsWith('/api/'), handler: new NetworkOnly() },
    { matcher: ({ url }) => !isSameOrigin(url), handler: new NetworkOnly() },
    // Generated artwork is immutable — cache-first with a cap.
    {
      matcher: ({ url }) => isSameOrigin(url) && url.pathname.startsWith('/art/'),
      handler: new CacheFirst({
        cacheName: 'sakura-art',
        plugins: [new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 60 })],
      }),
    },
    // Public pages: network first, fall back to the last copy when offline.
    {
      matcher: ({ request, url }) => request.mode === 'navigate' && isSameOrigin(url),
      handler: new NetworkFirst({
        cacheName: 'pages',
        networkTimeoutSeconds: 4,
        plugins: [new ExpirationPlugin({ maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 14 })],
      }),
    },
    ...defaultCache,
  ],
  fallbacks: {
    entries: [
      {
        url: '/es/offline',
        matcher: ({ request }) => request.destination === 'document' && new URL(request.url).pathname.startsWith('/es'),
      },
      {
        url: '/zh-CN/offline',
        matcher: ({ request }) =>
          request.destination === 'document' && new URL(request.url).pathname.startsWith('/zh-CN'),
      },
      { url: '/offline', matcher: ({ request }) => request.destination === 'document' },
    ],
  },
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') void self.skipWaiting();
});

serwist.addEventListeners();
