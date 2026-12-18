import { expect, test } from '@playwright/test';
import { openReady } from './helpers';

test.describe('navigation', () => {
  test('Réalisations → project → English version of the same project', async ({ page, isMobile }) => {
    await openReady(page, '/');
    if (isMobile) {
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await page.locator('#mobile-menu').getByRole('link', { name: 'Réalisations' }).click();
    } else {
      await page.getByRole('navigation', { name: 'Menu principal' }).getByRole('link', { name: 'Réalisations' }).click();
    }
    await expect(page).toHaveURL(/\/realisations\/$/);
    await expect(page.locator('h1')).toHaveText(/Nos réalisations/);

    await page.locator('main a[href="/realisations/crowne-marseille/"]').first().click();
    await expect(page).toHaveURL(/\/realisations\/crowne-marseille\/$/);
    await expect(page.locator('h1')).toHaveText('Crowne Marseille');
    await expect(page.getByRole('heading', { name: 'Le besoin' })).toBeVisible();

    const switcher = isMobile ? page.locator('#mobile-menu') : page.getByRole('navigation', { name: 'Menu principal' });
    if (isMobile) await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await switcher.locator('a[hreflang="en"]').click();
    await expect(page).toHaveURL(/\/en\/projects\/crowne-marseille\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { name: 'The brief' })).toBeVisible();
  });

  test('unknown URL shows the 404 page with a way back', async ({ page }) => {
    const res = await page.goto('/cette-page-nexiste-pas/');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText("Cette page n'existe pas");
    await expect(page.locator('main a[href="/devis/"]').first()).toBeVisible();
  });
});

test.describe('desktop menu', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop only');

  test('mega menu stays open while the pointer moves into it', async ({ page }) => {
    await openReady(page, '/');
    const nav = page.getByRole('navigation', { name: 'Menu principal' });
    const trigger = nav.getByRole('button', { name: 'Services' });
    const panel = page.locator('#dd-services');
    await trigger.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    // Leave the button downwards, through the gap, onto a tile.
    const box = (await trigger.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height + 10, { steps: 5 });
    const tile = panel.locator('a.tile').first();
    await tile.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await tile.click();
    await expect(page).not.toHaveURL(/localhost:\d+\/$/);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('menu opens with the keyboard and closes with Escape', async ({ page }) => {
    await openReady(page, '/');
    const trigger = page.getByRole('navigation', { name: 'Menu principal' }).getByRole('button', { name: 'Services' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');

  test('menu panel opens and closes', async ({ page }) => {
    await openReady(page, '/');
    const burger = page.getByRole('button', { name: 'Menu', exact: true });
    await burger.click();
    await expect(burger).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('button', { name: 'Fermer le menu' }).click();
    await expect(burger).toHaveAttribute('aria-expanded', 'false');
  });

  test('fixed bar offers the quote and a phone call', async ({ page }) => {
    await openReady(page, '/location-plantes-bureau/');
    const bar = page.locator('fc-mobile-bar');
    await expect(bar.locator('a[href="/devis/"]')).toBeVisible();
    await expect(bar.locator('a[href^="tel:+33"]')).toBeVisible();
  });
});

test.describe('quote form', () => {
  test('shows field errors, then sends and confirms', async ({ page }) => {
    let sent: Record<string, unknown> | undefined;
    await page.route('**/api/devis*', async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    });
    await openReady(page, '/devis/');
    const form = page.locator('fc-quote-form form');
    await form.getByRole('button', { name: /Recevoir mon devis/ }).click();
    await expect(form.locator('.field__err')).toHaveCount(3);
    await expect(page.locator('#f-nom')).toHaveAttribute('aria-invalid', 'true');

    await page.locator('#f-nom').fill('Test Playwright');
    await page.locator('#f-contact').fill('test@example.com');
    await page.locator('#f-besoin').fill('Une vingtaine de plantes pour nos bureaux.');
    await form.getByRole('button', { name: 'Nice et Côte d\'Azur' }).click();
    await form.getByRole('button', { name: /Recevoir mon devis/ }).click();

    await expect(page.getByRole('status')).toBeVisible();
    expect(sent).toMatchObject({ nom: 'Test Playwright', contact: 'test@example.com', zone: 'nice', website: '' });
  });

  test('explains a rate limit from the server', async ({ page }) => {
    await page.route('**/api/devis*', (route) => route.fulfill({ status: 429, contentType: 'application/json', body: '{"ok":false}' }));
    await openReady(page, '/devis/');
    await page.locator('#f-nom').fill('Test');
    await page.locator('#f-contact').fill('test@example.com');
    await page.locator('#f-besoin').fill('Test');
    await page.locator('fc-quote-form form').getByRole('button', { name: /Recevoir mon devis/ }).click();
    await expect(page.getByRole('alert')).toBeVisible();
  });
});

test.describe('cookies (Consent Mode v2, strict)', () => {
  test('nothing is loaded before consent, refusal is remembered, choice can be changed', async ({ page }) => {
    const thirdParty: string[] = [];
    page.on('request', (r) => !r.url().startsWith('http://localhost') && !r.url().startsWith('data:') && thirdParty.push(r.url()));
    await openReady(page, '/');
    expect(thirdParty).toEqual([]);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('fc_consent') ?? '{}'))).toMatchObject({ analytics: false, ergonomics: false });

    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    await expect(page.locator('#ck-text')).toBeHidden();

    await page.locator('footer [data-action="manage-cookies"]').first().click();
    await expect(page.locator('#ck-text')).toBeVisible();
    expect(thirdParty).toEqual([]);
  });
});
