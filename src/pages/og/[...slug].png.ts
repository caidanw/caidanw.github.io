import type { APIRoute, GetStaticPaths } from 'astro'
import { getOgImages, type OgImage } from '@/data/og'
import { renderNameImage, renderPageImage } from '@/lib/og/render'

export const getStaticPaths = (() => getOgImages().map((image) => ({ params: { slug: image.slug }, props: { page: image.page } }))) satisfies GetStaticPaths

export const GET: APIRoute<Pick<OgImage, 'page'>> = async ({ props }) => {
  const png = props.page ? await renderPageImage(props.page) : await renderNameImage()
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
