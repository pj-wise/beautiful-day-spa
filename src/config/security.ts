/**
 * Content Security Policy.
 *
 * Pages are statically generated, so per-request nonces aren't available; Next.js' inline
 * hydration scripts therefore require 'unsafe-inline' for scripts. Every other directive is
 * locked down: no third-party scripts unless an analytics provider is enabled, frames limited to
 * Google Maps (loaded only on request), and the site cannot be framed by others.
 */
export function buildCsp({ dev, analyticsOrigins }: { dev: boolean; analyticsOrigins: string[] }) {
  const scriptSrc = ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : []), ...analyticsOrigins];
  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': scriptSrc,
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:'],
    'font-src': ["'self'", 'data:'],
    'connect-src': ["'self'", ...analyticsOrigins, ...(dev ? ['ws:'] : [])],
    'frame-src': ['https://www.google.com', 'https://maps.google.com'],
    'worker-src': ["'self'"],
    'manifest-src': ["'self'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
  };
  const csp = Object.entries(directives)
    .map(([k, v]) => `${k} ${v.join(' ')}`)
    .join('; ');
  return dev ? csp : `${csp}; upgrade-insecure-requests`;
}

export function securityHeaders(csp: string) {
  return [
    { key: 'Content-Security-Policy', value: csp },
    // Conservative by default; add includeSubDomains (and preload) only once every subdomain serves HTTPS.
    { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
      key: 'Permissions-Policy',
      value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
    },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ];
}
