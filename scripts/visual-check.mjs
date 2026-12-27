// Dev-only visual check helper. Usage: node scripts/visual-check.mjs [baseUrl] [outDir]
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const baseUrl = process.argv[2] ?? 'http://127.0.0.1:4321';
const outDir = process.argv[3] ?? path.join(process.env.TEMP ?? '.', 'opencode', 'bot-visual');
await mkdir(outDir, { recursive: true });

const pages = [
  ['home', '/', 1440, 900, true],
  ['home-mobile', '/', 390, 844, true],
  ['intenzone', '/solutions/intenzone/', 1440, 900, true],
  ['intenzone-mobile', '/solutions/intenzone/', 390, 844, true],
  ['solutions', '/solutions/', 1440, 900, true],
  ['about', '/about/', 1440, 900, true],
  ['contact', '/contact/', 1440, 900, true],
  ['legal', '/legal/', 1440, 900, true],
  ['legal-privacy', '/legal/privacy/', 1440, 900, true],
  ['not-found', '/404/', 1440, 900, true],
];

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];

for (const [name, route, width, height, fullPage] of pages) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`[${name}] console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`[${name}] pageerror: ${err.message}`));
  page.on('requestfailed', (req) => errors.push(`[${name}] requestfailed: ${req.url()} ${req.failure()?.errorText}`));

  const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
  if (!response || !response.ok()) errors.push(`[${name}] HTTP ${response?.status()}`);

  // Full-page captures do not scroll, so show every reveal target up front.
  await page.evaluate(() => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  });
  await page.waitForTimeout(850);
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage });
  console.log(`captured ${name}: ${await page.title()} (${await page.evaluate(() => document.body.scrollHeight)}px)`);
  await context.close();
}

await browser.close();
if (errors.length) {
  console.log('\nISSUES:');
  for (const error of errors) console.log(' -', error);
  process.exitCode = 1;
} else {
  console.log('\nNo console, page or request errors.');
}
