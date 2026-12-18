import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests against the built static site (run `npm run build` first).
 * The preview server reproduces the production routing (trailing slashes, 404.html).
 *
 *   npm run test:e2e
 */
const PORT = 4380;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI'] ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    // Smallest phones still in use (iPhone SE 1st gen class): every page must fit 320px.
    { name: 'small-phone', testMatch: 'pages.spec.ts', use: { ...devices['Pixel 7'], viewport: { width: 320, height: 640 } } },
  ],
  webServer: {
    command: 'node scripts/preview-server.mjs',
    env: { PORT: String(PORT) },
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env['CI'],
  },
});
