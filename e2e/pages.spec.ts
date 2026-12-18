import { expect, test } from '@playwright/test';
import { sitePages, watchProblems } from './helpers';

/**
 * Every page of the built site, once its JavaScript has loaded and the page has
 * been scrolled to the bottom (lazy images, reveal animations):
 * no console error, no failed request, no horizontal scroll, one H1.
 */
for (const p of sitePages()) {
  test(`page ${p.slug}`, async ({ page }) => {
    const problems = watchProblems(page);
    const response = await page.goto(p.slug === '/404/' || p.slug === '/en/404/' ? p.slug.replace('404/', 'no-such-page/') : p.slug);
    expect(response?.status()).toBe(p.template === 'notFound' ? 404 : 200);
    await expect(page.locator('h1')).toHaveCount(1);
    // Wait for the deferred app bundle (cookie banner = app running).
    await expect(page.locator('#ck-text')).toBeVisible({ timeout: 15_000 });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    await page.waitForLoadState('networkidle');
    // Compare with the device width: a phone browser widens innerWidth itself when content is too wide.
    const width = page.viewportSize()!.width;
    const layout = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth));
    expect(layout, 'page wider than the screen').toBeLessThanOrEqual(width);
    // On an unknown URL the app first asks for that page's content (404) before showing the 404 page.
    const expected = (s: string) => p.template === 'notFound' && (/content\/pages\/.*no-such-page\.json/.test(s) || /Failed to load resource.*404/.test(s));
    expect(problems.filter((s) => !expected(s))).toEqual([]);
  });
}
