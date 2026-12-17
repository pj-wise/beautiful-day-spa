import { test } from '@playwright/test';

/**
 * Full-page screenshots at the widths named in the brief, for visual review.
 * Output: test-results/screenshots/<page>-<width>.png  (run: npm run test:e2e -- screenshots)
 */
const widths = [320, 375, 390, 768, 1024, 1440, 1920];
const pages = [
  ['home', '/'],
  ['massage', '/massage-therapy'],
  ['treatment', '/massage-therapy/signature-massage'],
  ['acupuncture', '/acupuncture'],
  ['contact', '/contact'],
  ['home-zh', '/zh-CN'],
] as const;

test.describe('screenshots', () => {
  test.skip(!process.env.SCREENSHOTS, 'Set SCREENSHOTS=1 to capture review screenshots.');
  for (const width of widths) {
    for (const [name, path] of pages) {
      test(`${name} @ ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        // Trigger lazy images below the fold.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 40));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(300);
        await page.screenshot({ path: `test-results/screenshots/${name}-${width}.png`, fullPage: true });
      });
    }
  }
});
