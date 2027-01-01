# Bubble of Thoughts

The landing page and solution catalogue for **Bubble of Thoughts Solutions** — home of [IntenZone](https://bubbleofthoughts.com/solutions/intenzone/).

Built with [Astro](https://astro.build) as a fast, static site with no client-side framework. Every page works without JavaScript; the interactive parts (hero slideshow, screenshot lightbox, mobile menu, copy buttons, contact form and FAQ accordion) are small progressive enhancements.

## What is in the site

| Route | What it does |
| --- | --- |
| `/` | Brand landing page: hero, why we build, the catalogue, the IntenZone focus loop, trust details, about band and contact form. |
| `/solutions/` | The solution catalogue: IntenZone (available now) and a plain-spoken "on the workbench" section for what comes next. |
| `/solutions/intenzone/` | Full IntenZone 1.0.2 product page: the official 68-second **IntenZone story auto-playing in a loop at the top** as a crisp 1600×900 animated WebP with the official GIF fallback and a larger viewer (exam tomorrow → the pull → IntenZone guarding → focus → credits → earned leisure), an 11-screen official stills gallery with lightbox, a text recap of the story, how it works, features, system-change disclosure, download + SHA-256 verification, install notes, release notes and FAQ. |
| `/about/` | What Bubble of Thoughts is building, principles, how we build and what we will not do. |
| `/contact/` | Contact page and message form with topic preselection (`?topic=suggest`, `?topic=feedback`, etc.). |
| `/legal/` | Plain-language legal hub. |
| `/legal/eula/`, `/legal/terms/`, `/legal/privacy/` | IntenZone EULA (v1.4), Terms and Conditions (v1.3) and Privacy Notice (v1.5), matching the versions in the app. |
| `/legal/website-privacy/`, `/legal/website-terms/` | Website privacy policy and terms of use. |
| `/404/` | Friendly not-found page. |
| `/robots.txt`, `/sitemap-index.xml`, `/manifest.webmanifest` | Generated SEO and PWA basics. |

The IntenZone download links point at the official GitHub release asset:

- Release page: <https://github.com/ancloas/IntenZone-Release/releases/tag/v1.0.2>
- Installer: `Intenzone_v1.0.2.exe` (80,521,242 bytes)
- SHA-256: `55c7c68a7558db99b343e4690a34be37e63aabe6fc0bbd4aecb313311b7bd675`

## Messaging

The copy is built around the owner's underlying ideology: **Bubble of Thoughts is where solutions to the most painful problems in our lives come from. We think. Then we build.**

- **Who we are:** **Bubble of Thoughts is a technology company building solutions to painful problems.** Keep site copy focused on what we are doing and building now. Do not add company history, “started as a blog” backstory, origin dates, personal names or leadership profiles.
- **Brand line:** “Your machine, on your side.”
- **The belief:** the machine should serve your intention, not take you away from it. Apps and websites are engineered to tug at our reward pathways; people open a laptop to work and lose the next hour to a feed.
- **The bigger vision:** a system that proactively serves the user — remembering projects, priorities and state, helping them continue where they left off, and keeping them focused so they can use their machine to enhance their capabilities tenfold.
- **IntenZone tagline:** “Do what you intent to. Work on what matters. Enjoy as if you have earned it.”
- **IntenZone pitch (lead with the pain, not the mechanics):** you sit down to work and an hour later you are still scrolling. IntenZone blocks the distracting sites and apps you choose, so you can do what you intent to — and enjoy your entertainment as if you have earned it, because you did. The mechanics (focus coins, one coin per focused minute, two coins per minute of leisure, automatic re-blocking) are explained further down the product page, not dumped in the hero.
- **Naming note:** the app's UI and legal documents call the currency “credits”; marketing copy calls them **focus coins** and notes once that the app shows them as credits.

When editing copy, avoid “hold the line” / “holding the line” phrasing, avoid leading with the full coin rules, and avoid promising that IntenZone is a parental control or security boundary.

## Tech stack

- **Astro 7** (static output, content collections for legal documents, `astro:assets` for responsive WebP screenshots)
- **Self-hosted fonts** via Fontsource: Fraunces (display), Manrope (UI/body), JetBrains Mono (hashes/code)
- **Playwright** end-to-end tests (uses your installed Chrome via `channel: 'chrome'`)
- **GitHub Actions + GitHub Pages** for deployment

## Local development

Requires Node.js **22.23.4 or newer** (Node 24 is used in CI).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run check      # Astro + TypeScript diagnostics
npm run test:e2e   # Playwright tests (desktop + mobile viewports)
```

`npm run test:e2e` starts `npm run preview` automatically on port 4321 unless a server is already running. To test another server, set `PREVIEW_URL`:

```bash
PREVIEW_URL=https://ancloas.github.io/Bubble-Of-Thoughts npx playwright test
```

The `test:e2e` script uses the locally installed Google Chrome. If you do not have Chrome, change `channel: 'chrome'` in `playwright.config.ts` to `channel: 'chromium'` after running `npx playwright install chromium`.

## Project structure

```text
public/
  brand/            IntenZone mark + wordmark (PNG/SVG)
  demos/            intenzone-story-v3.webp (1600×900 animated story) + intenzone-story-v3.gif (official 1200×675 fallback), auto-playing at the top of /solutions/intenzone/
  favicon.ico, favicon.svg, icon-*.png, apple-touch-icon.png, og-image.png
  manifest.webmanifest
src/
  assets/intenzone/ Optimised WebP screenshots used by the gallery and hero
  components/       Header, Footer, Logo, BrandMark, Icon, HeroShowcase,
                    DemoGallery, ContactForm, SectionHeading
  content/legal/    Markdown legal documents (IntenZone + website)
  data/legal-links.ts  Stable links to the legal documents
  data/intenzone.ts    Single source of truth for version, download URL, hash,
                       release notes, features, install notes, FAQs and screenshots
  layouts/Layout.astro  HTML head, SEO/Open Graph, JSON-LD, header/footer, reveal observer
  lib/site.ts       Brand constants, base-path helpers, canonical URL helper
  pages/            Routes listed above
  styles/global.css Design tokens, reset, shared buttons/cards/prose/forms
tests/site.spec.ts  End-to-end checks: pages, overflow, images, nav, gallery/lightbox,
                    copy buttons, contact form, FAQ, legal pages
scripts/visual-check.mjs  Dev helper for full-page screenshots
```

## Updating the IntenZone release

Almost everything the site says about IntenZone lives in [`src/data/intenzone.ts`](src/data/intenzone.ts). When a new version ships:

1. Update `version`, `releaseUpdated`, `size`, `sizeBytes`, `fileName`, `downloadUrl`, `releasePageUrl` and `sha256`.
2. Update `INTENZONE_WHATS_NEW`, `INTENZONE_FAQS` and (if needed) `INTENZONE_INSTALL_NOTES`.
3. Update the legal documents in `src/content/legal/` when their versions change, and refresh the version pills in `src/pages/index.astro` and `src/pages/solutions/intenzone.astro` if the EULA/Terms/Privacy versions move.
4. Replace the screenshots in `src/assets/intenzone/` and the story files in `public/demos/` (animated WebP + GIF fallback), then update the `INTENZONE_SCREENS` entries.
5. Run `npm run check`, `npm run build` and `npm run test:e2e`.

The product page reads the hash, version, size and links from this file, so there is no second copy to forget.

## Adding the next solution

The catalogue is deliberately ready for more than one product:

1. Add a data file in `src/data/` (copy `intenzone.ts`) for the new solution.
2. Create `src/pages/solutions/<slug>.astro` using `intenzone.astro` as the template and `DemoGallery.astro` for its screenshots.
3. Add a card to `src/pages/solutions/index.astro` and replace one of the "On the workbench" placeholders; add a featured card or row on the home page.
4. Add any solution-specific legal documents to `src/content/legal/` and mark them with `product` in the front matter.
5. Update the navigation in `src/lib/site.ts` if the new product deserves a top-level link.

## Contact form

The form is functional with **no backend by default**. On submit it validates the fields, builds a complete email and opens the visitor's email app with a `mailto:` draft addressed to `bubbleofthoughts@proton.me`. A status panel then offers "Open email app again" and "Copy message" fallbacks. Nothing is sent until the visitor presses Send in their own mail app.

If you prefer a form backend (for example Formspree, Basin or your own endpoint) set a build-time environment variable:

```bash
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

In that mode the form POSTs JSON (`name`, `email`, `topic`, `message`, `_subject`) and shows a success state; if the request fails, it falls back to the email draft.

- Local: put `PUBLIC_FORM_ENDPOINT=...` in `.env` (see `.env.example`).
- GitHub Actions: add a repository **Actions variable** named `FORM_ENDPOINT`; the workflow passes it to the build.

For visitors who prefer GitHub, the repository also has issue forms for **Suggest a solution** and **IntenZone feedback or problem** (`.github/ISSUE_TEMPLATE/`).

## Deployment

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys to GitHub Pages on every push to `main`.

### Preview URL (used only when `CUSTOM_DOMAIN` is unset)

If the `CUSTOM_DOMAIN` variable is missing, the workflow builds for the GitHub Pages **project site**:

```text
https://ancloas.github.io/Bubble-Of-Thoughts/
```

It sets `SITE_URL=https://ancloas.github.io` and `BASE_PATH=/Bubble-Of-Thoughts` so every link, image, font and canonical URL includes the sub-path. This mode is useful for a fork or a preview deployment; it is not the current production configuration (see below).

### Custom domain: bubbleofthoughts.com (current production)

The site is live at **https://bubbleofthoughts.com** (and `www.bubbleofthoughts.com` redirects there). Current GitHub configuration:

- **Repository visibility:** Public. GitHub Pages on the free plan requires a public repository; switching the repository to private takes the site down.
- **Actions variable:** `CUSTOM_DOMAIN` = `bubbleofthoughts.com` (Settings → Secrets and variables → Actions → Variables).
- **Pages source:** **GitHub Actions** (Settings → Pages → Build and deployment → Source). Do not use “Deploy from a branch”: this repository is an Astro source tree, not a pre-built Jekyll site, so the branch/Jekyll build fails.
- **Custom domain:** `bubbleofthoughts.com`, with **Enforce HTTPS** on.
- **CNAME file:** the repository root contains `CNAME` with `bubbleofthoughts.com` (GitHub adds this when the custom domain is saved). The workflow also writes `CNAME` into the deployed artifact.
- **DNS:** apex `A` records point to `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`; `www` is a `CNAME` to `ancloas.github.io`.

With `CUSTOM_DOMAIN` set, the workflow builds with `SITE_URL=https://bubbleofthoughts.com` and `BASE_PATH=/`, so every link, image, font, canonical URL and sitemap entry points at the root domain. If the workflow is ever run without that variable, it builds the `/Bubble-Of-Thoughts` preview instead, which will look unstyled on the custom domain because the assets sit under the sub-path.

**To redeploy manually:** open **Actions → Deploy to GitHub Pages → Run workflow** on `main`, or push any commit to `main`.

> Note: the domain is `bubbleofthoughts.com` (with an **s**). `bubbleofthought.com` does not resolve in DNS.

## Assets and provenance

- **IntenZone promo stills and story visual** come from `Intenzone/Focus-App/promo/` (generated by `src/tools/build_promo.py` from the real app with demo profile **Alex**): `stills/01-closed.png` through `stills/11-end-card.png` and `intenzone-story-v3.gif` (1200×675, 68 seconds, 338 frames, ~6.8 MB). The stills are regenerated from the 1920×1080 PNGs as **1920×1080 WebP at quality 92** (no tiny low-quality source files) and drive the hero showcase, feature cards and 11-screen gallery. Astro emits responsive variants up to 1920w with `quality={92}`, and gallery/hero/lightbox components request high-DPI sizes. The story is converted from the official GIF frames to a **1600×900 full-colour animated WebP** (~5.3 MB) served through `<picture>`, with the official GIF as fallback. It auto-plays in a loop in the product hero at the top of `/solutions/intenzone/` (`loading="eager"`, `fetchpriority="high"`) and has an **Expand** larger-view dialog. The **Before & after** section recaps the three story beats with the `01-closed` still and a “Watch at the top” link to `#story`. Home and catalogue feature cards use the `07-in-focus` still; the home hero rotator uses Study home, In focus, Leisure screen and Zones.
- **Wording in the supplied promo assets:** the story GIF and the `11-end-card` still retain the app-era lines “Hold the line while you do it.” and “credits”; they are used as supplied by the owner. Website copy uses “focus coins” and avoids “hold the line” outside the embedded artwork.
- **IntenZone legal documents** are public-facing copies based on `Intenzone/Focus-App/legal/*.md` (EULA v1.4, Terms v1.3, Privacy Notice v1.5, effective 2026-12-29), converted into readable Markdown. The public copies keep the rights, data practices and system changes a user needs to know, but omit internal implementation detail that should not be public — exact update endpoint URLs, local service addresses, polling timings, request formats, signing algorithm names, helper-process/task names and internal storage paths. The in-app documents remain the authoritative versions and may contain more technical detail. The Privacy Notice contact email on the website points to `bubbleofthoughts@proton.me`. Keep the public copies aligned when the app's legal terms change.
- **IntenZone brand assets** (`public/brand/intenzone-*`) come from the Focus-App brand asset set (open teal ring + amber intent dot).
- **Bubble of Thoughts brand mark** is the open-ring thought-bubble mark defined in `src/components/BrandMark.astro`: an evergreen ring with an amber centre, a teal trailing bubble and a small ring-coloured trailing dot. `Logo.astro` pairs it with the “Bubble of Thoughts · Solutions” wordmark. The mark has a light variant for dark surfaces, and is mirrored in `public/favicon.svg` and the generated favicons/app icons.

## Editorial notes

- No invented social proof: there are no fake testimonials, user counts, ratings or "as seen in" logos on the site. If you add real ones later, make sure they are verifiable.
- Trust copy is aligned with IntenZone 1.0.2's actual behaviour: local data, minimal anonymous usage statistics (default on, switchable off during onboarding or in Profile → Privacy), update checks that send only the app version, signed manifest + SHA-256 verification for updates, normal user rights with a temporary loopback HTTP/HTTPS filtering proxy (no adapter DNS changes and no local root certificate), and the explicit "not parental control / not a security boundary" limits. The installer is not Authenticode code-signed, and the download section says so along with the SmartScreen guidance.
- Keep the site focused on what Bubble of Thoughts is doing and building now. `/about/` and the home about band describe the current mission, product direction, principles and process in `src/pages/about.astro` and `src/pages/index.astro`. Do not add a company history, origin story, blog backstory, personal names or leadership profiles.
- Keep public product copy user-facing. Do not expose update endpoints, local service addresses, polling timings, request/signing internals, helper-process or scheduled-task names, old setup tooling (`Git`, `OpenSSL`) or local storage paths on marketing pages. Keep necessary removal/security details in the legal documents, where users need them.

## License

Site code and brand content © 2026 Bubble of Thoughts Solutions. IntenZone is proprietary software distributed under its EULA; see `/legal/eula/`.
