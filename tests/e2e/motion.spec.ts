import { expect, test } from '@playwright/test';

test.describe('motion', () => {
  test('falling petals render when motion is allowed and can be paused', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const hero = page.locator('section[aria-labelledby="hero-title"]');
    await expect(hero.locator('canvas')).toHaveCount(1);
    const toggle = hero.getByRole('button', { name: 'Pause animation' });
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');
    await expect(hero.locator('canvas')).toHaveCount(0);

    // The preference persists across visits.
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');
    await expect(hero.getByRole('button', { name: 'Play animation' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('reduced motion: no canvas, no CSS animation, no pause control needed', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Pause animation' })).toHaveCount(0);
    const animation = await page
      .locator('.anim-sway')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe('none');
  });
});
