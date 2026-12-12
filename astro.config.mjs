// @ts-check
import { defineConfig, fontProviders } from 'astro/config'
import sitemap from '@astrojs/sitemap'

const selectedTheme = 'vitesse-dark'
// import selectedTheme from './src/themes/neo-tokyo.js'

// https://astro.build/config
export default defineConfig({
  site: 'https://caidan.dev',
  trailingSlash: 'always',
  // Boids moved out of the unlisted lab into the portfolio
  redirects: {
    '/lab/boids/': '/portfolio/boids/',
  },
  // Astro 7 defaults to JSX-style whitespace stripping ('jsx'), which collapses
  // spaces between inline elements. Keep the HTML-aware behavior from v6.
  compressHTML: true,
  integrations: [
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
