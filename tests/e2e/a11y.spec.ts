import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/massage-therapy',
  '/massage-therapy/signature-massage',
  '/massage-therapy/couples-massage',
  '/acupuncture',
  '/practitioners',
  '/gift-certificates',
  '/etiquette-faq',
  '/contact',
  '/book',
  '/careers',
  '/privacy',
  '/terms',
  '/offline',
  '/es',
  '/zh-CN',
  '/zh-CN/contact',
];

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  for (const path of pages) {
    test(`${path} has no detectable WCAG A/AA violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const summary = results.violations.map(
        (v) =>
          `${v.id}: ${v.nodes
            .map((n) => n.target.join(' '))
            .slice(0, 3)
            .join(' | ')}`,
      );
      expect(summary).toEqual([]);
    });
  }

  test('contact form errors are announced and focus moves to the first invalid field', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send message' }).click();
    const name = page.getByLabel(/Your name/);
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('Please enter your name.')).toBeVisible();
  });

  test('FAQ answers are native disclosures operable by keyboard', async ({ page }) => {
    await page.goto('/etiquette-faq');
    const summary = page.locator('summary').first();
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('details').first()).toHaveAttribute('open', '');
  });
});
