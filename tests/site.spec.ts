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
const SHA256 = '243ee65c0edab7b9f6fc3d58ddfa06f60b6cc89d4ba93bc7d499c64585cc134a';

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
        await Promise.race([Promise.all(loaded), new Promise((resolve) => setTimeout(resolve, 8000))]);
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

    await showcase.getByRole('button', { name: 'Show Study home' }).click();
    await expect(label).toHaveText('Study home');
    await showcase.getByRole('button', { name: 'Show In focus' }).click();
    await expect(label).toHaveText('In focus');
    await expect(showcase.locator('[data-hero-caption]')).toHaveText('25 focused minutes.');

    // While paused, the caption stays put.
    await page.waitForTimeout(5200);
    await expect(label).toHaveText('In focus');

    // Playing again advances from In focus to the next slide.
    await toggle.click();
    await expect(toggle).toHaveAttribute('data-playing', 'true');
    await expect(label).toHaveText('Leisure screen', { timeout: 9000 });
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
    await expect(page.locator('.hero__lead')).toContainText('Bubble of Thoughts is a technology company building solutions to painful problems.');
    await expect(page.locator('.hero__lead')).toContainText('IntenZone is available now');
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

  test('about and home describe what we are building now, with no personal backstory', async ({ page }) => {
    const backstory = /started as a blog|began in 2023|from a blog|our story|found(?:er|ing|ed)|independent studio|software studio/i;

    await page.goto('/about/', { waitUntil: 'networkidle' });
    const about = page.locator('main');
    await expect(about).toContainText('We are a technology company building solutions to painful problems.');
    await expect(about).toContainText('What we are building');
    await expect(about).toContainText('IntenZone is available now');
    await expect(about).not.toContainText(backstory);
    const aboutJsonLd = await page.locator('script[type="application/ld+json"]').allInnerTexts();
    expect(aboutJsonLd.join('\n')).not.toMatch(/found(?:er|ing)/i);

    await page.goto('/', { waitUntil: 'networkidle' });
    const home = page.locator('main');
    await expect(home.locator('.about-band')).toContainText('A technology company built around');
    await expect(home.locator('.about-band')).toContainText('Bubble of Thoughts is a technology company building solutions to painful problems.');
    await expect(home).not.toContainText(backstory);
    await expect(page.locator('.site-footer')).not.toContainText(backstory);
    await expect(page.locator('body')).not.toContainText(/x\.com\//i);
  });

  test('contact email and social links reflect the current channels', async ({ page }) => {
    await page.goto('/contact/', { waitUntil: 'networkidle' });
    await expect(page.locator('.contact-methods')).toContainText('bubbleofthoughts@proton.me');
    const socials = await page.locator('.contact-method__socials a').evaluateAll((links) =>
      links.map((link) => link.textContent?.trim()),
    );
    expect(socials).toEqual(['LinkedIn']);
    await expect(page.locator('a[href*="instagram.com"]')).toHaveCount(0);
    await expect(page.locator('a[href*="x.com"]')).toHaveCount(0);
    await expect(page.locator('a[href="https://github.com/ancloas"]')).toHaveCount(0);

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('.site-header a[href="https://github.com/ancloas"]')).toHaveCount(0);
    await expect(page.locator('.site-footer__socials a')).toHaveCount(1);
    await expect(page.locator('a[href*="x.com"]')).toHaveCount(0);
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

    // The story GIF sits at the top of the product page and loads eagerly so it
    // starts looping as soon as the page opens.
    const story = page.locator('.product-hero .tour-frame__gif');
    await expect(story).toHaveCount(1);
    await expect(story).toHaveAttribute('src', /\/demos\/intenzone-story-v3\.gif$/);
    await expect(page.locator('.tour-frame__picture source')).toHaveAttribute(
      'srcset',
      /\/demos\/intenzone-story-v3\.webp$/,
    );
    await expect(story).toHaveAttribute('width', '1600');
    await expect(story).toHaveAttribute('height', '900');
    await expect(story).toHaveAttribute('loading', 'eager');
    await expect(page.locator('.tour-frame__top')).toContainText('IntenZone story');
    await expect(page.locator('.tour-frame__top')).toContainText('68 seconds · loops automatically');
    await expect(page.getByRole('button', { name: 'Open story larger' })).toBeVisible();
    await expect
      .poll(async () => story.evaluate((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0), {
        timeout: 15000,
      })
      .toBe(true);
    expect(await story.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThanOrEqual(1600);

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

  test('story GIF plays at the top in a loop and the before & after section recaps it', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });

    // Only one copy of the story visual is embedded in the page, at the top:
    // a 1600×900 full-colour WebP source with the official GIF as fallback.
    const storyGif = page.locator('img[src*="intenzone-story-v3.gif"]');
    await expect(storyGif).toHaveCount(1);
    await expect(page.locator('.product-hero .tour-frame__gif')).toHaveCount(1);
    await expect(storyGif).toHaveAttribute('alt', /IntenZone story demo/);
    await expect
      .poll(async () => storyGif.evaluate((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0), {
        timeout: 15000,
      })
      .toBe(true);
    expect(await storyGif.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThanOrEqual(1600);

    // The story can be opened in a larger viewer without leaving the page.
    await page.getByRole('button', { name: 'Open story larger' }).click();
    const storyDialog = page.locator('[data-story-dialog]');
    await expect(storyDialog).toBeVisible();
    const bigStory = storyDialog.locator('.story-dialog__media');
    await expect
      .poll(async () => bigStory.evaluate((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0), {
        timeout: 15000,
      })
      .toBe(true);
    await page.keyboard.press('Escape');
    await expect(storyDialog).toBeHidden();

    const section = page.locator('#before-after');
    await section.scrollIntoViewIfNeeded();

    await expect(section.getByRole('heading', { level: 2 })).toContainText('The same distracting tab.');
    await expect(section).toContainText('Before IntenZone');
    await expect(section).toContainText('After IntenZone · guarding');
    await expect(section).toContainText('After the work · earned leisure');
    await expect(section).toContainText('youtube.com is blocked');
    await expect(section).toContainText('Exam tomorrow. 9:00 PM.');
    await expect(section).toContainText('The 68-second story loops automatically at the top of this page');

    // The recap uses a still, not a second autoplaying copy of the GIF.
    const recap = section.locator('img.ba-frame__still');
    await expect(recap).toHaveCount(1);
    await expect(recap).toHaveAttribute('alt', /Before IntenZone: a YouTube-style feed/);
    await expect(section.locator('img[src*=".gif"]')).toHaveCount(0);
    await expect(section.getByRole('link', { name: /Watch at the top/ })).toHaveAttribute('href', '#story');
  });

  test('demo gallery browses the 11 official stills with buttons, thumbnails and keyboard', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const gallery = page.locator('[data-demo-gallery]');
    await gallery.scrollIntoViewIfNeeded();

    const stage = gallery.locator('.gallery__caption');
    const stageNext = gallery.locator('.gallery__stage').getByRole('button', { name: 'Next screen' });
    const stagePrev = gallery.locator('.gallery__stage').getByRole('button', { name: 'Previous screen' });

    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('01');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('One hour later, still scrolling.');
    await expect(gallery.locator('.gallery__slide img')).toHaveCount(11);

    // Previous from the first slide wraps to the end card, Next wraps back.
    // Navigating must never scroll the page away from the stage image (the
    // thumbnail strip may only scroll inside itself on mobile).
    await page.evaluate(() => {
      const stageEl = document.querySelector('.gallery__stage');
      if (stageEl) {
        window.scrollTo({ top: stageEl.getBoundingClientRect().top + window.scrollY - 88, behavior: 'instant' });
      }
    });
    await page.waitForTimeout(450);
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await stagePrev.click();
    await page.waitForTimeout(350);
    const scrollAfter = await page.evaluate(() => window.scrollY);
    expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThan(2);
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('11');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Your evening, on purpose.');
    await stageNext.click();
    await page.waitForTimeout(350);
    expect(Math.abs((await page.evaluate(() => window.scrollY)) - scrollBefore)).toBeLessThan(2);
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('01');

    await stageNext.click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('02');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('You did not come here on purpose.');

    // Jumping to the Zones still via its thumbnail must keep the slide image in
    // the stage (caption copy must never overwrite the slide contents).
    const zonesTab = gallery.getByRole('tab', { name: /^Zones:/ });
    await zonesTab.click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('09');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Set the rules once.');
    const activeImage = gallery.locator('.gallery__slide.is-active img');
    await expect(activeImage).toHaveCount(1);
    await expect(activeImage).toHaveAttribute('srcset', /1920w/);
    await expect
      .poll(async () => activeImage.evaluate((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))
      .toBe(true);
    await expect(stage.locator('[data-gallery-description]').first()).toContainText('playbooks');

    const leisureTab = gallery.getByRole('tab', { name: /^Leisure screen:/ });
    await leisureTab.click();
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('03');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Spend what you earned.');
    await expect(leisureTab).toHaveAttribute('aria-selected', 'true');

    // Arrow keys move from the focused thumbnail to the next still.
    await leisureTab.press('ArrowRight');
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('04');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Open on purpose.');

    // Arrow keys also work from other controls inside the gallery.
    await gallery.getByRole('button', { name: 'Open larger view' }).focus();
    await page.keyboard.press('ArrowLeft');
    await expect(stage.locator('[data-gallery-current]').first()).toHaveText('03');
    await expect(stage.locator('[data-gallery-title]').first()).toHaveText('Spend what you earned.');
  });

  test('demo gallery lightbox opens, navigates, and closes cleanly', async ({ page }) => {
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const gallery = page.locator('[data-demo-gallery]');
    const dialog = gallery.locator('[data-gallery-dialog]');

    await gallery.getByRole('button', { name: 'Open larger view' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-gallery-title]')).toHaveText('One hour later, still scrolling.');
    await expect(dialog.locator('.gallery-dialog__image.is-active')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');

    await dialog.getByRole('button', { name: 'Next screen' }).click();
    await expect(dialog.locator('[data-gallery-title]')).toHaveText('You did not come here on purpose.');
    await page.keyboard.press('ArrowRight');
    await expect(dialog.locator('[data-gallery-title]')).toHaveText('Spend what you earned.');
    await expect(dialog.locator('.gallery-dialog__image.is-active')).toHaveAttribute('data-index', '2');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect
      .poll(async () => page.evaluate(() => document.documentElement.style.overflow))
      .toBe('');
    await expect(gallery.locator('.gallery__caption [data-gallery-title]').first()).toHaveText('Spend what you earned.');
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
      ['End User License Agreement', '1.4'],
      ['Terms and Conditions', '1.3'],
      ['Privacy Notice', '1.5'],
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

  test('public legal pages explain what users need without exposing internal infrastructure', async ({ page }) => {
    const privateTerms = /127\.5\.5\.5|onrender\.com|check_update|Ed25519|HTTPS POST|every 6 hours|8 seconds|PowerShell helper|hidden recovery helper|IntenZoneDnsRepair|server\.crt/i;

    await page.goto('/legal/privacy/', { waitUntil: 'networkidle' });
    const privacy = page.locator('.prose');
    await expect(privacy).toContainText('Local proxy');
    await expect(privacy).toContainText('Update checks');
    await expect(privacy).toContainText('Anonymous usage statistics');
    await expect(privacy).toContainText('bubbleofthoughts@proton.me');
    await expect(privacy).not.toContainText(privateTerms);
    await expect(page.getByRole('navigation', { name: 'Legal documents' })).toBeVisible();

    await page.goto('/legal/eula/', { waitUntil: 'networkidle' });
    const eula = page.locator('.prose');
    await expect(eula).toContainText('System proxy changes');
    await expect(eula).toContainText('No TLS interception');
    await expect(eula).not.toContainText(privateTerms);
    await expect(eula).not.toContainText(/Task Scheduler (entry|task) named/i);

    await page.goto('/legal/', { waitUntil: 'networkidle' });
    await expect(page.locator('main')).toContainText('These public copies cover the same terms shown inside the app.');
    await expect(page.locator('main')).not.toContainText('technical setup detail');

    // Product-page copy should stay user-facing: no local paths, old setup
    // tooling names or stale checksum fragments.
    await page.goto('/solutions/intenzone/', { waitUntil: 'networkidle' });
    const product = page.locator('main');
    await expect(product).not.toContainText(/AppData|Git, OpenSSL|f62da6|Task Scheduler/i);
    await expect(product).toContainText(`sha256:${SHA256.slice(0, 6)}…${SHA256.slice(-8)}`);
  });
});
