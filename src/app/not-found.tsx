import Link from 'next/link';

/** Fallback for requests that never reach a locale (rare: the proxy localizes every path). */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: 'Georgia, serif',
          background: '#F8F5EE',
          color: '#252D29',
          display: 'grid',
          placeItems: 'center',
          minHeight: '100vh',
          margin: 0,
        }}
      >
        <main style={{ textAlign: 'center', padding: '2rem' }}>
          <h1 style={{ fontWeight: 400, fontSize: '2.5rem' }}>This path leads elsewhere.</h1>
          <p>
            <Link href="/" style={{ color: '#8E4B5D' }}>
              Return to A Beautiful Day Spa
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
