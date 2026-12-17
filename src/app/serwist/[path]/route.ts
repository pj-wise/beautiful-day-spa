import { createSerwistRoute } from '@serwist/turbopack';
import { OFFLINE_REVISION } from '@/config/pwa';

// Builds and serves the service worker at /serwist/sw.js (registered with scope "/").
export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute({
  swSrc: 'src/app/sw.ts',
  useNativeEsbuild: true,
  // Keep the precache small: app shell code, icons and the paper texture. Fonts are excluded:
  // the CJK families ship as ~200 unicode-range slices (~11 MB) and are cached on demand instead. Artwork and pages are
  // cached at runtime instead (see src/app/sw.ts).
  globPatterns: ['.next/static/**/*.{js,css}', 'public/icons/*.png', 'public/art/washi.webp'],
  additionalPrecacheEntries: [
    { url: '/offline', revision: OFFLINE_REVISION },
    { url: '/es/offline', revision: OFFLINE_REVISION },
    { url: '/zh-CN/offline', revision: OFFLINE_REVISION },
  ],
  maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
});
