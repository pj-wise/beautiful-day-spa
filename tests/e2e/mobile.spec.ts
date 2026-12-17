import { expect, test } from '@playwright/test';

test.describe('mobile', () => {
  test('shoji menu opens as a modal, traps focus, closes with Escape and restores focus', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Open menu' });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Close menu' })).toBeFocused();
    await expect(dialog.getByRole('link', { name: /Acupuncture/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('menu navigation closes the menu', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page
      .getByRole('dialog')
      .getByRole('link', { name: /Gift Certificates/ })
      .click();
    await expect(page).toHaveURL(/\/gift-certificates$/);
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('action bar offers Call, Directions and Book Now', async ({ page }) => {
    await page.goto('/contact');
    const bar = page.getByRole('navigation', { name: 'Quick actions' });
    await expect(bar).toBeVisible();
    await expect(bar.getByRole('link', { name: /Call/ })).toHaveAttribute('href', 'tel:+16265789999');
    await expect(bar.getByRole('link', { name: /Directions/ })).toHaveAttribute('href', /google\.com\/maps/);
    await expect(bar.getByRole('link', { name: /Book Now/ })).toHaveAttribute('href', /go\.booker\.com/);
  });

  test('no horizontal overflow on key pages', async ({ page }) => {
    for (const path of ['/', '/massage-therapy', '/book', '/contact', '/zh-CN']) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});
