import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import launch from './src/data/launch.json' with { type: 'json' };

const SITE = 'https://www.theboardworkshop.com';

// Writes robots.txt and Netlify _headers into the build based on src/data/launch.json.
const launchSwitch = {
  name: 'launch-switch',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const robots = launch.indexable
        ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap-index.xml\n`
        : `# Pre-launch: hidden from search engines. Flip src/data/launch.json at launch.\nUser-agent: *\nDisallow: /\n`;
      await writeFile(new URL('robots.txt', dir), robots);
      if (!launch.indexable) {
        await writeFile(new URL('_headers', dir), '/*\n  X-Robots-Tag: noindex, nofollow\n');
      }
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks') }), launchSwitch],
});
