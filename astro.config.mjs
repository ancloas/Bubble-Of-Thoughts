import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the deployment origin (no path). BASE_PATH is the sub-path the
// site is served from. The defaults target the custom domain; the GitHub Pages
// workflow overrides both for the project-site preview and for custom-domain
// builds.
const site = process.env.SITE_URL || 'https://bubbleofthoughts.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
});
