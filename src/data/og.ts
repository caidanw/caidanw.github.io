// Which link preview image each page uses. The layout and src/pages/og both read this, so a new
// post or experiment gets its image without any extra step.
import { SITE_TITLE } from '../consts'
import { getPosts } from './posts'
import { experiments } from './work'

export interface OgImage {
  /** File under /og/, without the extension */
  slug: string
  alt: string
  /** Left out for the default image */
  page?: { title: string; section: string; picture?: string }
}

const defaultImage: OgImage = { slug: 'default', alt: `${SITE_TITLE}, spelled out in ASCII clouds` }

const trim = (path: string) => path.replace(/^\/+|\/+$/g, '')

export function getOgImages(): OgImage[] {
  const posts = getPosts({ includeDrafts: true }).map((post) => ({ slug: trim(post.url), alt: post.title, page: { title: post.title, section: 'writing' } }))
  const work = experiments
    .filter((project) => !project.external)
    .map((project) => ({
      slug: trim(project.href),
      alt: project.name,
      // ASCII Clouds is the artwork, so it needs no picture
      page: { title: project.name, section: 'work', picture: project.name === 'ASCII Clouds' ? undefined : project.image },
    }))
  return [defaultImage, ...posts, ...work]
}

export const getOgImage = (pathname: string): OgImage => getOgImages().find((image) => image.slug === trim(pathname)) ?? defaultImage
