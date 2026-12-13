import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { SITE_DESCRIPTION, SITE_TITLE } from '@/consts'
import { getPosts } from '@/data/posts'

export function GET(context: APIContext) {
  const posts = getPosts()

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: new Date(post.date),
      description: post.description,
      link: post.url,
    })),
  })
}
