// @ts-check
import { readFile, writeFile } from 'node:fs/promises'
import { defineConfig, fontProviders } from 'astro/config'
import sitemap from '@astrojs/sitemap'

const selectedTheme = 'vitesse-dark'
// import selectedTheme from './src/themes/neo-tokyo.js'

// Old addresses. GitHub Pages can only redirect with a refresh page, which drops query
// strings, so old ASCII Clouds share links open the default settings.
const redirects = {
  '/lab/boids/': '/work/boids/',
  '/portfolio/': '/work/',
  '/portfolio/ascii_clouds/': '/work/ascii_clouds/',
  '/portfolio/boids/': '/work/boids/',
  '/portfolio/orbit_sim/': '/work/orbit_sim/',
  '/portfolio/stipple_studio/': '/work/stipple_studio/',
  '/blog/': '/writing/',
  '/blog/2026-01-29-a-beans-based-ai-workflow/': '/writing/2026-01-29-a-beans-based-ai-workflow/',
  '/blog/2019-11-07-coding-the-purest-form-of-art/': '/writing/2019-11-07-coding-the-purest-form-of-art/',
}

/**
 * Link previews don't follow refresh pages, so give each one the preview tags of the page it
 * points to. Otherwise old links lose their picture when shared.
 * @returns {import('astro').AstroIntegration}
 */
const redirectPreviews = () => ({
  name: 'redirect-previews',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const [from, to] of Object.entries(redirects)) {
        const target = await readFile(new URL(`.${to}index.html`, dir), 'utf8')
        const tags = target.match(/<meta (?:property="og:|name="twitter:)[^>]*>/g) ?? []
        const page = new URL(`.${from}index.html`, dir)
        await writeFile(page, (await readFile(page, 'utf8')).replace('<body>', () => `${tags.join('')}<body>`))
      }
    },
  },
})

// https://astro.build/config
export default defineConfig({
  site: 'https://caidan.dev',
  trailingSlash: 'always',
  redirects,
  // Astro 7 defaults to JSX-style whitespace stripping ('jsx'), which collapses
  // spaces between inline elements. Keep the HTML-aware behavior from v6.
  compressHTML: true,
  integrations: [
    redirectPreviews(),
    // Lab pages are unlisted (noindex); drafts are never emitted as routes.
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/lab/') }),
  ],
  // Fonts are downloaded at build time and served from this site. Layout.astro
  // renders them with <Font />, which also defines --font-sans and --font-mono.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Nunito',
      cssVariable: '--font-sans',
      // Variable font: one file covers every weight the site uses.
      weights: ['200 1000'],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
    {
      // Copied from internet-development/www-server-mono (SIL OFL 1.1, see
      // src/assets/fonts/ServerMono-LICENSE.md).
      provider: fontProviders.local(),
      name: 'ServerMono',
      cssVariable: '--font-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/ServerMono-Regular.woff2'] },
          { weight: 400, style: 'oblique', src: ['./src/assets/fonts/ServerMono-RegularOblique.woff2'] },
        ],
      },
    },
  ],
  markdown: {
    shikiConfig: {
      theme: selectedTheme,
    },
  },
})
