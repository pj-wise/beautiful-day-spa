import { expect, test } from '@playwright/test';

test.describe('home and navigation', () => {
  test('home renders the hero with booking actions', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/A Beautiful Day Spa/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText('A beautiful day');
    await expect(h1).toContainText('begins with you.');
    const book = page.getByRole('link', { name: /Book Your Moment/ }).first();
    await expect(book).toHaveAttribute('href', 'https://go.booker.com/location/abeautifuldayspa/service-menu');
    await expect(book).toHaveAttribute('target', '_blank');
    await expect(page.getByRole('link', { name: 'Explore Treatments' })).toBeVisible();
  });

  test('has exactly one h1 and a skip link to main content', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skip).toBeFocused();
    await skip.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('primary navigation reaches every section', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const [label, path, heading] of [
      ['Treatments', '/massage-therapy', 'Massage, made to measure.'],
      ['Acupuncture', '/acupuncture', 'Listen first. Then treat.'],
      ['Our Story', '/practitioners', 'The people behind your hour.'],
      ['Gift Certificates', '/gift-certificates', 'A gift of unhurried time.'],
      ['Visit Us', '/contact', 'Find your way to us.'],
    ] as const) {
      await nav.getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
      await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
    }
  });

  test('treatment discovery tabs work with the keyboard', async ({ page }) => {
    await page.goto('/#treatments');
    const tabs = page.getByRole('tab');
    await tabs.first().focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    const panel = page.getByRole('tabpanel').filter({ visible: true });
    await expect(panel).toContainText('Shiatsu');
    await expect(panel).toContainText('Call to book');
  });

  test('every treatment page renders with pricing and a booking path', async ({ page }) => {
    for (const slug of [
      'signature-massage',
      'swedish-massage',
      'deep-tissue-massage',
      'shiatsu-massage',
      'tui-na-massage',
      'foot-reflexology',
      'prenatal-massage',
      'couples-massage',
    ]) {
      const res = await page.goto(`/massage-therapy/${slug}`);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'How to book' })).toBeVisible();
    }
  });

  test('call-to-book treatments never link to online booking', async ({ page }) => {
    await page.goto('/massage-therapy/shiatsu-massage');
    const main = page.locator('main article');
    await expect(main.locator('a[href*="booker.com"]')).toHaveCount(0);
    await expect(main.locator('a[href="tel:+16265789999"]').first()).toBeVisible();
  });

  test('unknown pages return a localized 404', async ({ page }) => {
    const res = await page.goto('/this-does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This path leads elsewhere.');
    const es = await page.goto('/es/no-existe');
    expect(es?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Este camino lleva a otra parte.');
  });
});
