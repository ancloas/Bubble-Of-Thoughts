import { test, expect, type Page } from '@playwright/test';

const PAGE_PATHS = [
  '/',
  '/solutions/',
  '/solutions/intenzone/',
  '/about/',
  '/contact/',
  '/legal/',
  '/legal/eula/',
  '/legal/terms/',
  '/legal/privacy/',
  '/legal/website-privacy/',
  '/legal/website-terms/',
  '/404/',
];

const DOWNLOAD_URL =
  'https://github.com/ancloas/IntenZone-Release/releases/download/v1.0.1/Intenzone_v1.0.1.exe';
const SHA256 = 'f6de66cb7e66bfcac397c9e64dc0b87a7d214ff12e13f5685997d11a80b930a4';

async function collectPageIssues(page: Page, path: string) {
  const issues: string[] = [];
  const onConsole = (message: { type(): string; text(): string }) => {
    if (message.type() === 'error') issues.push(`console: ${message.text()}`);
  };
  const onPageError = (error: Error) => issues.push(`pageerror: ${error.message}`);
  const onRequestFailed = (request: { url(): string; failure(): { errorText?: string } | null }) => {
    const failure = request.failure();
    // A mailto: launch attempt in headless Chrome is expected to be refused and
    // is not a site failure; the form exposes a copy/open fallback for it.
    if (!request.url().startsWith('mailto:')) {
      issues.push(`requestfailed: ${request.url()} ${failure?.errorText ?? ''}`);
    }
  };
  page.on('console', onConsole);
  page.on('pageerror', onPageError);
  page.on('requestfailed', onRequestFailed);

  const response = await page.goto(path, { waitUntil: 'networkidle' });
  if (!response || response.status() >= 400) {
    issues.push(`status: ${response?.status()} for ${path}`);
  }

  page.off('console', onConsole);
  page.off('pageerror', onPageError);
  page.off('requestfailed', onRequestFailed);
  return issues;
}

test.describe('Pages, metadata and resilience', () => {
  for (const path of PAGE_PATHS) {
    test(`${path} renders without errors, overflow or missing images`, async ({ page }) => {
      const issues = await collectPageIssues(page, path);
      expect(issues, issues.join('\n')).toEqual([]);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\//);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);

      // No broken images after lazy loading has been given a chance to settle.
      await page.evaluate(async () => {
        const images = Array.from(document.images);
        for (const img of images) img.loading = 'eager';
        const loaded = images.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              }),
        );
        await Promise.race([Promise.all(loaded), new Promise((resolve) => setTimeout(resolve, 4000))]);
        await new Promise((resolve) => setTimeout(resolve, 250));
      });
      const brokenImages = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.currentSrc || img.src),
      );
      expect(brokenImages, brokenImages.join('\n')).toEqual([]);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth, `horizontal overflow: ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(
        overflow.innerWidth + 1,
      );
    });
  }

  test('404 page is served for an unknown route with a helpful way back', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist/', { waitUntil: 'domcontentloaded' });
    // Static hosts serve the 404 document with a 404 status; the dev/preview
    // server does the same.
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('This bubble');
    await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
  });

  test('robots.txt and sitemap are present', async ({ request }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).toContain('Sitemap:');
    const sitemapIndex = await request.get('/sitemap-index.xml');
    expect(sitemapIndex.ok()).toBeTruthy();
    expect(await sitemapIndex.text()).toContain('sitemap-0.xml');
    const sitemap = await request.get('/sitemap-0.xml');
    expect(sitemap.ok()).toBeTruthy();
    const urls = await sitemap.text();
    expect(urls).toContain('/solutions/intenzone/');
    expect(urls).toContain('/legal/eula/');
  });
});

test.describe('Navigation and catalogue', () => {
  test('desktop header navigates between sections and marks the current page', async ({ page }) => {
    test.skip(test.info().project.name === 'mobile', 'Desktop navigation only');
    await page.goto('/', { waitUntil: 'networkidle' });
    const nav = page.getByRole('navigation', { name: 'Primary' });

    await nav.getByRole('link', { name: 'Solutions', exact: true }).click();
    await expect(page).toHaveURL(/\/solutions\/$/);
    await expect(nav.getByRole('link', { name: 'Solutions', exact: true })).toHaveAttribute('aria-current', 'page');

    await nav.getByRole('link', { name: 'IntenZone', exact: true }).click();
    await expect(page).toHaveURL(/\/solutions\/intenzone\/$/);
    await expect(nav.getByRole('link', { name: 'IntenZone', exact: true })).toHaveAttribute('aria-current', 'page');

    await nav.getByRole('link', { name: 'About', exact: true }).click();
    await expect(page).toHaveURL(/\/about\/$/);
    await nav.getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page).toHaveURL(/\/contact\/$/);
  });

  test('mobile menu opens, navigates, and closes with Escape', async ({ page }) => {
    test.skip(test.info().project.name !== 'mobile', 'Mobile navigation only');
    await page.goto('/', { waitUntil: 'networkidle' });
    const toggle = page.locator('[data-nav-toggle]');
    const panel = page.locator('[data-mobile-nav]');

    await expect(toggle).toBeVisible();
    await expect(panel).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Solutions' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await toggle.click();
    await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'IntenZone', exact: true }).click();
    await expect(page).toHaveURL(/\/solutions\/intenzone\/$/);
    await expect(panel).toBeHidden();
  });

  test('home hero slideshow rotates, responds to dots and can be paused', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const showcase = page.locator('[data-hero-showcase]');
    const label = showcase.locator('[data-hero-label]');
    const toggle = showcase.locator('[data-hero-toggle]');

    // Pause first so dot assertions cannot race the 4.8s auto-advance while
    // the test machine is busy.
    await toggle.click();
    await expect(toggle).toHaveAttribute('data-playing', 'false');
    await expect(toggle).toHaveAttribute('aria-label', 'Play automatic slideshow');

    await showcase.getByRole('button', { name: 'Show Focus HUD' }).click();
    await expect(label).toHaveText('Focus HUD');
    await showcase.getByRole('button', { name: 'Show Leisure' }).click();
    await expect(label).toHaveText('Leisure');
    await expect(showcase.locator('[data-hero-caption]')).toHaveText('Spend focus coins on a real break.');

    // While paused, the caption stays put.
    await page.waitForTimeout(5200);
    await expect(label).toHaveText('Leisure');

    // Playing again advances from Leisure to the next slide.
    await toggle.click();
    await expect(toggle).toHaveAttribute('data-playing', 'true');
    await expect(label).toHaveText('Zones', { timeout: 9000 });
  });

  test('uses the Bubble of Thoughts brand mark and icon links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // The header mark is the inline open-ring bubble SVG, not a raster image.
    const headerMark = page.locator('.site-header svg.brand__mark');
    await expect(headerMark).toHaveCount(1);
    await expect(headerMark.locator('circle')).toHaveCount(4);

    // The footer uses the light variant on the dark evergreen surface.
    await expect(page.locator('.site-footer .brand--light svg.brand__mark')).toHaveCount(1);
    await expect(page.locator('.site-footer .brand--light svg.brand__mark')).toHaveClass(/brand-mark--light/);

    await expect(page.locator('link[rel="icon"][href$="favicon.ico"]')).toHaveCount(1);
    await expect(page.locator('link[rel="icon"][href$="favicon.svg"]')).toHaveCount(1);
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', /apple-touch-icon\.png$/);
    await expect(page.locator('img[src*="bot-logo"]')).toHaveCount(0);
  });

  test('home and IntenZone lead with the brand belief and the new tagline', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('#hero-title')).toHaveText('Your machine should serve your intention. Not steal it.');
    await expect(page.locator('.hero__lead')).toContainText('Our first release is IntenZone');
    await expect(page.locator('.hero__lead')).not.toContainText('isIntenZone');
    await expect(page.locator('.manifesto__head h2')).toContainText('We think. Then we build.');
    await expect(page.locator('body')).not.toContainText(/hold(s|ing)? the line/i);

    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const tagline = page.locator('.product-hero__tagline');
    await expect(tagline).toContainText('Do what you intent to.');
    await expect(tagline).toContainText('Work on what matters.');
    await expect(tagline).toContainText('Enjoy as if you have earned it.');
    await expect(page.locator('body')).not.toContainText(/hold(s|ing)? the line/i);
  });

  test('contact email and social links reflect the current channels', async ({ page }) => {
    await page.goto('/contact/', { waitUntil: 'networkidle' });
    await expect(page.locator('.contact-methods')).toContainText('bubbleofthoughts@proton.me');
    const socials = await page.locator('.contact-method__socials a').evaluateAll((links) =>
      links.map((link) => link.textContent?.trim()),
    );
    expect(socials).toEqual(['LinkedIn', 'X']);
    await expect(page.locator('a[href*="instagram.com"]')).toHaveCount(0);
    await expect(page.locator('a[href="https://github.com/ancloas"]')).toHaveCount(0);

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('.site-header a[href="https://github.com/ancloas"]')).toHaveCount(0);
    await expect(page.locator('.site-footer__socials a')).toHaveCount(2);
    await expect(page.locator('.site-footer__email')).toHaveAttribute('href', 'mailto:bubbleofthoughts@proton.me');

    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    await expect(page.getByText('Release repository')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'GitHub release', exact: true })).toHaveCount(1);
  });

  test('catalogue links through to IntenZone and the suggestion form', async ({ page }) => {
    await page.goto('/solutions/', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: /Explore IntenZone/ }).click();
    await expect(page).toHaveURL(/\/solutions\/intenzone\/$/);

    await page.goto('/solutions/', { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: /Suggest a solution/ }).first().click();
    await expect(page).toHaveURL(/\/contact\/\?topic=suggest$/);
    await expect(page.locator('#cf-topic')).toHaveValue('suggest');
  });
});

test.describe('IntenZone product page', () => {
  test('hero, trust strip and download links are correct', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });

    await expect(page.getByRole('heading', { level: 1, name: 'IntenZone' })).toBeVisible();
    await expect(page.getByRole('img', { name: /Animated tour of IntenZone/ })).toBeVisible();
    await expect(page.locator('img[src*="intenzone-tour.gif"]')).toHaveAttribute('src', /intenzone-tour\.gif$/);

    const downloadLinks = page.locator('a[href*="Intenzone_v1.0.1.exe"]');
    expect(await downloadLinks.count()).toBeGreaterThanOrEqual(3);
    for (const link of await downloadLinks.all()) {
      await expect(link).toHaveAttribute('href', DOWNLOAD_URL);
    }

    await expect(page.getByRole('link', { name: 'GitHub release', exact: true })).toHaveAttribute(
      'href',
      'https://github.com/ancloas/IntenZone-Release/releases/tag/v1.0.1',
    );

    // The download URL in the page points at the real GitHub release asset.
    const downloadHref = await downloadLinks.first().getAttribute('href');
    expect(downloadHref).toBe(DOWNLOAD_URL);
  });

  test('before & after section shows the distraction GIF with real Focus Mode copy', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const section = page.locator('#before-after');
    await section.scrollIntoViewIfNeeded();

    await expect(section.getByRole('heading', { level: 2 })).toContainText('The same distracting tab.');
    await expect(section).toContainText('Before IntenZone');
    await expect(section).toContainText('After IntenZone · focus session');
    await expect(section).toContainText('After the session');
    await expect(section).toContainText('Focus Mode');

    const gif = section.locator('img[src*="intenzone-before-after.gif"]');
    await expect(gif).toHaveCount(1);
    await expect(gif).toHaveAttribute('src', /\/demos\/intenzone-before-after\.gif$/);
    await expect(gif).toHaveAttribute('alt', /Before and after IntenZone/);
    await expect
      .poll(async () => gif.evaluate((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))
      .toBe(true);

    // The section is honest about being an illustration built around the real block-page message.
    await expect(section).toContainText('Illustrative browser demo');
  });

  test('demo gallery browses with buttons, thumbnails and keyboard', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const gallery = page.locator('[data-demo-gallery]');
    await gallery.scrollIntoViewIfNeeded();

    const stage = gallery.locator('.gallery__caption');
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('01');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('See where your attention goes.');

    await gallery.locator('.gallery__stage').getByRole('button', { name: 'Next screen' }).click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('02');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Start with one clear intention.');

    // Switching to a photo-backed zone slide must keep the image in the stage
    // (caption copy must never overwrite the slide contents).
    await gallery.getByRole('tab', { name: /Zones:/ }).click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('03');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Your study zones, brought to life.');
    await expect(gallery.locator('.gallery__slide img')).toHaveCount(7);
    const activeImage = gallery.locator('.gallery__slide.is-active img');
    await expect(activeImage).toHaveCount(1);
    await expect
      .poll(async () => activeImage.evaluate((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))
      .toBe(true);
    await expect(stage.locator('[data-gallery-description]').first()).toContainText('cover photo');

    await gallery.getByRole('tab', { name: /Leisure:/ }).click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('04');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Spend focus coins on a real break.');
    await expect(gallery.getByRole('tab', { name: /Leisure:/ })).toHaveAttribute('aria-selected', 'true');

    await gallery.getByRole('tab', { name: /Leisure:/ }).press('ArrowRight');
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('05');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Pick up where you left off.');

    // Arrow keys work anywhere in the gallery (not only on the thumbnails).
    await gallery.locator('.gallery__stage').getByRole('button', { name: 'Next screen' }).click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('06');
    await gallery.locator('.gallery__stage').getByRole('button', { name: 'Next screen' }).click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('07');
    await gallery.locator('.gallery__stage').getByRole('button', { name: 'Next screen' }).click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('01');

    await gallery.getByRole('button', { name: 'Open larger view' }).focus();
    await page.keyboard.press('ArrowLeft');
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('07');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Know what pulled you away.');
  });

  test('demo gallery lightbox opens, navigates, and closes cleanly', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const gallery = page.locator('[data-demo-gallery]');
    const dialog = gallery.locator('[data-gallery-dialog]');

    await gallery.getByRole('button', { name: 'Open larger view' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-gallery-title]')).toHaveText('See where your attention goes.');
    await expect(dialog.locator('.gallery-dialog__image.is-active')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');

    await dialog.getByRole('button', { name: 'Next screen' }).click();
    await expect(dialog.locator('[data-gallery-title]')).toHaveText('Start with one clear intention.');
    await page.keyboard.press('ArrowRight');
    await expect(dialog.locator('[data-gallery-title]')).toHaveText('Your study zones, brought to life.');
    await expect(dialog.locator('.gallery-dialog__image.is-active')).toHaveAttribute('data-index', '2');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect
      .poll(async () => page.evaluate(() => document.documentElement.style.overflow))
      .toBe('');
    await expect(gallery.locator('.gallery__caption [data-gallery-title]').first()).toHaveText('Your study zones, brought to life.');
  });

  test('SHA-256 fingerprint can be copied', async ({ page, context }) => {
    test.skip(test.info().project.name === 'mobile', 'Clipboard read is not available in the mobile test context');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });

    await expect(page.locator('[data-hash]')).toHaveText(SHA256);
    const copyButton = page.locator('[data-copy-hash]');
    await copyButton.scrollIntoViewIfNeeded();
    await copyButton.click();
    await expect(copyButton.locator('[data-copy-label]')).toHaveText('Copied');
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(SHA256);
    await expect(copyButton.locator('[data-copy-label]')).toHaveText('Copy', { timeout: 4000 });
  });

  test('FAQ is an accordion and keeps answers readable', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const faq = page.locator('#faq');
    await faq.scrollIntoViewIfNeeded();
    const items = faq.locator('details');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(6);

    await expect(items.nth(0)).toHaveAttribute('open', '');
    await items.nth(1).locator('summary').click();
    await expect(items.nth(1)).toHaveAttribute('open', '');
    await expect(items.nth(0)).not.toHaveAttribute('open', '');
    await expect(items.nth(1)).toContainText('local folder on your PC');
  });
});

test.describe('Contact form', () => {
  test('validates fields before opening an email draft', async ({ page }) => {
    await page.goto('/contact/', { waitUntil: 'networkidle' });
    const form = page.locator('[data-contact-form-el]');
    await form.getByRole('button', { name: 'Open email draft' }).click();

    await expect(page.locator('#cf-name-error')).toHaveText(/name/i);
    await expect(page.locator('#cf-email-error')).toHaveText(/valid email/i);
    await expect(page.locator('#cf-message-error')).toHaveText(/at least 10/i);
    await expect(page.locator('#cf-name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#cf-name')).toBeFocused();
    await expect(page.locator('[data-form-status]')).toBeHidden();

    await page.locator('#cf-name').fill('Aarav Sharma');
    await page.locator('#cf-email').fill('not-an-email');
    await page.locator('#cf-message').fill('Short');
    await form.getByRole('button', { name: 'Open email draft' }).click();
    await expect(page.locator('#cf-name-error')).toHaveText('');
    await expect(page.locator('#cf-email-error')).toHaveText(/valid email/i);
    await expect(page.locator('#cf-message-error')).toHaveText(/at least 10/i);
    await expect(page.locator('#cf-email')).toBeFocused();
  });

  test('builds a complete mailto draft and exposes copy/open fallbacks', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/contact/?topic=suggest', { waitUntil: 'networkidle' });
    await expect(page.locator('#cf-topic')).toHaveValue('suggest');

    await page.locator('#cf-name').fill('Aarav Sharma');
    await page.locator('#cf-email').fill('aarav@example.com');
    await page.locator('#cf-message').fill('I would love a calm tool for planning my week and keeping reading notes in one place.');
    await page.locator('[data-contact-form-el]').getByRole('button', { name: 'Open email draft' }).click();

    const status = page.locator('[data-form-status]');
    await expect(status).toBeVisible();
    await expect(status).toContainText('Your email app should be opening.');
    await expect(page.locator('[data-status-actions]')).toBeVisible();

    const href = await page.locator('[data-mailto-link]').getAttribute('href');
    expect(href).toContain('mailto:bubbleofthoughts@proton.me?subject=');
    const decoded = decodeURIComponent(href ?? '');
    expect(decoded).toContain('Suggest a solution to build next');
    expect(decoded).toContain('Aarav Sharma');
    expect(decoded).toContain('aarav@example.com');
    expect(decoded).toContain('calm tool for planning my week');

    await page.locator('[data-copy-message]').click();
    await expect(page.locator('[data-copy-message] span')).toHaveText('Copied!');
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain('Topic: Suggest a solution to build next');
    expect(clipboard).toContain('calm tool for planning my week');

    // Editing a field clears its error and leaves the draft fallback usable.
    await page.locator('#cf-name').fill('');
    await expect(page.locator('#cf-name-error')).toHaveText('');
  });

  test('homepage contact section also prepares a draft', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('#contact').scrollIntoViewIfNeeded();
    const form = page.locator('#contact [data-contact-form-el]');
    await form.locator('#cf-name').fill('Maya');
    await form.locator('#cf-email').fill('maya@example.com');
    await form.locator('#cf-message').fill('Just wanted to say the new IntenZone page looks clear and honest.');
    await form.getByRole('button', { name: 'Open email draft' }).click();
    await expect(page.locator('#contact [data-form-status]')).toBeVisible();
    await expect(page.locator('#contact [data-mailto-link]')).toHaveAttribute('href', /mailto:bubbleofthoughts@proton\.me/);
  });
});

test.describe('Legal pages', () => {
  test('all IntenZone documents are reachable and show version metadata', async ({ page }) => {
    await page.goto('/legal/', { waitUntil: 'networkidle' });
    for (const [name, version] of [
      ['End User License Agreement', '1.1'],
      ['Terms and Conditions', '1.1'],
      ['Privacy Notice', '1.2'],
    ] as const) {
      const card = page.locator('.legal-card', { hasText: name }).first();
      await expect(card).toContainText(`Version ${version}`);
      await card.click();
      await expect(page.locator('h1')).toContainText(name);
      await expect(page.locator('.legal-hero__meta')).toContainText(version);
      await expect(page.locator('.legal-article .prose')).not.toBeEmpty();
      await page.goto('/legal/', { waitUntil: 'networkidle' });
    }
  });

  test('privacy notice explains the local certificate and update traffic', async ({ page }) => {
    await page.goto('/legal/privacy/', { waitUntil: 'networkidle' });
    await expect(page.locator('.prose')).toContainText('IntenzoneCA');
    await expect(page.locator('.prose')).toContainText('autoupdate-server-intenzone.onrender.com');
    await expect(page.locator('.prose')).toContainText('127.5.5.5');
    await expect(page.getByRole('navigation', { name: 'Legal documents' })).toBeVisible();
  });
});
