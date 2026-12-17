import { expect, test } from '@playwright/test';

test.describe('internationalization', () => {
  test('Spanish and Simplified Chinese routes set lang and translated content', async ({ page }) => {
    await page.goto('/es');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Un día hermoso');
    await page.goto('/zh-CN/acupuncture');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  });

  test('switching language keeps the current page and remembers the choice', async ({ page, context }) => {
    await page.goto('/massage-therapy/shiatsu-massage');
    await page.getByRole('button', { name: /Language/ }).click();
    await page.getByRole('link', { name: 'Español' }).first().click();
    await expect(page).toHaveURL(/\/es\/massage-therapy\/shiatsu-massage$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    const cookies = await context.cookies();
    expect(cookies.find((c) => c.name === 'NEXT_LOCALE')?.value).toBe('es');

    // Visiting the root again sends the visitor to their remembered language.
    await page.goto('/');
    await expect(page).toHaveURL(/\/es$/);
  });

  test('language selector shows names, never flags', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Language/ }).click();
    for (const name of ['English', 'Español', '简体中文'])
      await expect(page.getByRole('link', { name }).first()).toBeVisible();
  });

  test('non-English visitors are told the booking site is English-only', async ({ page }) => {
    await page.goto('/es/gift-certificates');
    await expect(page.getByText(/solo en inglés|sólo en inglés|en inglés/).first()).toBeVisible();
  });

  test('hreflang alternates and canonical are present', async ({ page }) => {
    await page.goto('/es/contact');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/es\/contact$/);
    for (const lang of ['en-US', 'es-US', 'zh-CN', 'x-default']) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveCount(1);
    }
  });
});
