import { defineConfig } from '@playwright/test';

const baseURL = process.env.PREVIEW_URL || 'http://127.0.0.1:4321';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 12_000 },
  // Keep a lid on parallelism: the product page loads two animated GIFs and a
  // seven-screen gallery, and too many Chromium instances starve each other.
  workers: 4,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL,
    channel: 'chrome',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile',
      use: { viewport: { width: 390, height: 844 }, hasTouch: true },
    },
  ],
  webServer: process.env.PREVIEW_URL
    ? undefined
    : {
        command: 'npm run preview -- --port 4321 --host 127.0.0.1',
        url: baseURL,
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
