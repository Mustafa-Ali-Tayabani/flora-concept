import { expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(__dirname, '../web/dist/web/browser');

/** Pages of the built site (written by scripts/sync-content.mjs). */
export function sitePages(): { slug: string; lang: 'fr' | 'en'; template: string }[] {
  return JSON.parse(readFileSync(join(DIST, 'content/index.json'), 'utf8')).pages;
}

/**
 * Opens a page and waits until the app is interactive. The JavaScript is loaded
 * after `load` + first paint (scripts/postbuild.mjs); the cookie banner is the
 * first thing it renders for a new visitor, so it doubles as the readiness signal.
 * The banner is then dismissed with « refuse all » unless `keepBanner`.
 */
export async function openReady(page: Page, path: string, { keepBanner = false } = {}): Promise<void> {
  await page.goto(path);
  const banner = page.getByRole('dialog').filter({ has: page.locator('#ck-text') });
  await expect(banner).toBeVisible({ timeout: 15_000 });
  if (!keepBanner) {
    await banner.getByRole('button', { name: /Tout refuser|Refuse all/ }).click();
    await expect(banner).toBeHidden();
  }
}

/** Collects console errors, uncaught exceptions and failed same-origin requests. */
export function watchProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`exception: ${e.message}`));
  page.on('response', (r) => {
    const local = r.url().startsWith('http://localhost');
    // The 404 page is served with status 404 on purpose.
    if (local && r.status() >= 400 && r.request().resourceType() !== 'document') problems.push(`${r.status()} ${r.url()}`);
  });
  return problems;
}
