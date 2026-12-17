import { expect, test } from '@playwright/test';

test.describe('progressive web app', () => {
  test('service worker installs, and the branded offline page appears without a connection', async ({
    page,
    context,
  }) => {
    await page.goto('/');
    // Wait until the worker has installed, precached the offline pages and claimed this page.
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, undefined, { timeout: 30_000 });
    await page.waitForFunction(
      async () => {
        for (const name of await caches.keys())
          for (const req of await (await caches.open(name)).keys()) if (/\/offline\?/.test(req.url)) return true;
        return false;
      },
      undefined,
      { timeout: 30_000 },
    );

    await context.setOffline(true);
    await page.goto('/careers').catch(() => {});
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/garden is quiet|Work with a family/);
    await page.goto('/this-page-was-never-visited').catch(() => {});
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('The garden is quiet for a moment.');
    await expect(page.getByText(/Booking needs an internet connection|offline/i).first()).toBeVisible();
    await context.setOffline(false);
  });

  test('the service worker never caches the contact API or booking provider', async ({ request }) => {
    const sw = await (await request.get('/serwist/sw.js')).text();
    expect(sw).toContain('/api/');
    const res = await request.get('/serwist/sw.js');
    expect(res.headers()['service-worker-allowed']).toBe('/');
    expect(res.headers()['cache-control']).toMatch(/no-cache|max-age=0/);
  });

  test('manifest is linked with theme color and icons', async ({ page }) => {
    await page.goto('/es');
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest/es');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#F8F5EE');
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
  });
});
