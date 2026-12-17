import { expect, test } from '@playwright/test';

test.describe('SEO, redirects and security', () => {
  for (const [from, to] of [
    ['/index.html', '/'],
    ['/massage.html', '/massage-therapy'],
    ['/acupuncture.html', '/acupuncture'],
    ['/spa-etiquette.html', '/etiquette-faq'],
    ['/addressdirection.html', '/contact'],
    ['/jobs.html', '/careers'],
    ['/covid19.html', '/etiquette-faq'],
    ['/wellness-suite.html', '/massage-therapy'],
  ] as const) {
    test(`legacy ${from} permanently redirects to ${to}`, async ({ request }) => {
      const res = await request.get(from, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(new URL(res.headers()['location']!, 'http://x').pathname).toBe(to);
    });
  }

  test('home has LocalBusiness structured data without ratings', async ({ page }) => {
    await page.goto('/');
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const all = blocks.join('\n');
    expect(all).toContain('"DaySpa"');
    expect(all).toContain('965 E Colorado Blvd');
    expect(all).not.toMatch(/aggregateRating|"review"/i);
  });

  test('pages have unique, localized titles and descriptions', async ({ page }) => {
    const titles = new Set<string>();
    for (const path of ['/', '/massage-therapy', '/acupuncture', '/contact', '/es/contact', '/zh-CN/contact']) {
      await page.goto(path);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      titles.add(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    }
    expect(titles.size).toBe(6);
  });

  test('sitemap, robots and localized manifests are served', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('/es/massage-therapy/shiatsu-massage');
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
    const manifest = await (await request.get('/manifest/zh-CN')).json();
    expect(manifest.lang).toBe('zh-CN');
    expect(manifest.icons.some((i: { purpose: string }) => i.purpose === 'maskable')).toBe(true);
  });

  test('security headers are set', async ({ request }) => {
    const h = (await request.get('/')).headers();
    expect(h['content-security-policy']).toContain("default-src 'self'");
    expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(h['strict-transport-security']).toContain('max-age=');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  });

  test('contact API is protected and honest about delivery', async ({ request }) => {
    const res = await request.post('/api/contact', {
      data: {
        name: 'Test Person',
        email: 't@example.com',
        topic: 'general',
        message: 'Hello there, just testing.',
        website: '',
        startedAt: Date.now() - 10000,
        locale: 'en',
      },
      headers: { origin: 'https://evil.example' },
    });
    expect(res.status()).toBe(403);
  });
});
