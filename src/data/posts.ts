// Every post under src/pages/writing, newest first. Used by the writing index, the homepage
// post count, and the RSS feed so they always agree on what's published.

interface PostModule {
  frontmatter: {
    title: string
    date: string
    description?: string
    draft?: boolean
  }
  url: string
  rawContent(): string
}

export interface Post {
  title: string
  date: string
  description?: string
  url: string
  /** Rounded up, at 230 words a minute */
  readingMinutes: number
}

const WORDS_PER_MINUTE = 230

// `_`-prefixed files are drafts; Astro doesn't build them as pages
const modules = Object.values(import.meta.glob<PostModule>(['../pages/writing/*.md', '!../pages/writing/_*.md'], { eager: true }))

/** Published posts; `draft: true` ones are included only when `includeDrafts` is set. */
export function getPosts({ includeDrafts = false } = {}): Post[] {
  return modules
    .filter((post) => includeDrafts || !post.frontmatter.draft)
    .map((post) => ({
      title: post.frontmatter.title,
      date: post.frontmatter.date,
      description: post.frontmatter.description,
      url: post.url,
      readingMinutes: Math.max(1, Math.ceil(post.rawContent().split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE)),
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

/** Reading time for a post page, which gets its own markdown rather than the module */
export function readingMinutes(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE))
}
