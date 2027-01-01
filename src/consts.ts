export const SITE_TITLE = 'Caidan Williams'
export const SITE_DESCRIPTION =
  'Partner at the Internet Development Studio in Seattle. I write Swift, Rust, and too much TypeScript. Mainly developing websites, but starting to dabble in native apps.'

export const INTDEV_URL = 'https://internet.dev'

/** Used for the X profile link and the twitter:site / twitter:creator meta tags */
export const X_HANDLE = '@caidanwilliams'

/** Social profiles, in the order the homepage shows them. Icons are matched by `id`. */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/caidanw' },
  { id: 'bluesky', label: 'Bluesky', href: 'https://bsky.app/profile/caidan.dev' },
  { id: 'x', label: 'X (Twitter)', href: `https://x.com/${X_HANDLE.slice(1)}` },
  { id: 'threads', label: 'Threads', href: 'https://www.threads.com/@caidan.dev' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/caidan-williams' },
] as const

export type SocialId = (typeof SOCIALS)[number]['id']
