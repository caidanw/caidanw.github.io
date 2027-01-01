// Draws the link preview images (Open Graph) at build time.
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import satori from 'satori'
import sharp from 'sharp'
import { SITE_TITLE } from '../../consts'
import { showcase } from '../ascii-clouds'
import { drawClouds } from './clouds'

export const OG_WIDTH = 1200
export const OG_HEIGHT = 630
const size = { width: OG_WIDTH, height: OG_HEIGHT }

/** --theme-bg, #121212 */
const BACKGROUND: [number, number, number] = [18, 18, 18]

// Satori can't read the variable woff2 files the site uses, so it gets plain woff copies
const fontsource = (name: string, weight: number) =>
  readFile(resolve(`node_modules/@fontsource/${name}/files/${name}-latin-${weight}-normal.woff`))
const fonts = [
  { name: 'Nunito', weight: 600 as const, data: await fontsource('nunito', 600) },
  { name: 'Nunito', weight: 700 as const, data: await fontsource('nunito', 700) },
  { name: 'Jersey 15', weight: 400 as const, data: await fontsource('jersey-15', 400) },
  { name: 'ServerMono', weight: 400 as const, data: await readFile(resolve('src/assets/fonts/ServerMono-Regular.woff')) },
]

type Style = Record<string, string | number>
type Node = { type: 'div'; props: { style: Style; children?: string | Node[] } }
const div = (style: Style, children?: string | Node[]): Node => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } })

const textLayer = async (root: Node) => Buffer.from(await satori(root as unknown as Parameters<typeof satori>[0], { ...size, fonts }))

const raw = { raw: { ...size, channels: 3 as const } }

/** Size of one background character in the name image, in pixels */
const NAME_CELL = 14

/**
 * A word in Jersey 15 as rows of on/off cells. It's a pixel font, so at this size each of its
 * pixels (1/27 em) is exactly one background character.
 */
async function wordCells(word: string): Promise<boolean[][]> {
  const text = div({ fontFamily: 'Jersey 15', fontSize: NAME_CELL * 27, lineHeight: 1, color: '#fff' }, word)
  const { data, info } = await sharp(await textLayer(text))
    .trim()
    .extractChannel('alpha')
    .raw()
    .toBuffer({ resolveWithObject: true })
  const middle = (cell: number) => Math.floor((cell + 0.5) * NAME_CELL)
  return Array.from({ length: Math.round(info.height / NAME_CELL) }, (_, row) =>
    Array.from({ length: Math.round(info.width / NAME_CELL) }, (_, column) => data[middle(row) * info.width + middle(column)] > 127),
  )
}

/** The default image: the clouds' own characters turn bold and bright to spell the name */
export async function renderNameImage(): Promise<Buffer> {
  const words = await Promise.all(SITE_TITLE.split(' ').map(wordCells))
  const gap = 2
  const letters = new Set<string>()
  let top = Math.round((OG_HEIGHT / NAME_CELL - words.reduce((rows, word) => rows + word.length + gap, -gap)) / 2)
  for (const word of words) {
    const left = Math.round((OG_WIDTH / NAME_CELL - word[0].length) / 2)
    word.forEach((cells, row) => cells.forEach((on, column) => on && letters.add(`${left + column},${top + row}`)))
    top += word.length + gap
  }
  const inLetter = (x: number, y: number) => letters.has(`${Math.floor(x / NAME_CELL)},${Math.floor(y / NAME_CELL)}`)

  const shape = Buffer.alloc(OG_WIDTH * OG_HEIGHT)
  for (let i = 0; i < shape.length; i++) if (inLetter(i % OG_WIDTH, Math.floor(i / OG_WIDTH))) shape[i] = 255
  const nearLetters = await sharp(shape, { raw: { ...size, channels: 1 } }).blur(16).extractChannel(0).raw().toBuffer()

  const pixels = drawClouds({
    ...size,
    state: { ...showcase, cellSize: NAME_CELL },
    background: BACKGROUND,
    bold: (x, y) => (inLetter(x, y) ? 0.09 : 0),
    adjust: (cloud, x, y) =>
      inLetter(x, y)
        ? // Always a ring or a cross; the clouds still show as the mix between them
          Math.min(1, 0.95 + cloud * 0.12)
        : // Dimmer than on the site, and more so around the letters so their edges stand out
          cloud * 0.8 * (1 - (0.8 * nearLetters[Math.floor(y) * OG_WIDTH + Math.floor(x)]) / 255),
  })
  return sharp(pixels, raw).png({ compressionLevel: 9 }).toBuffer()
}

export interface PageImage {
  title: string
  /** Shown after the domain, e.g. "writing" */
  section: string
  /** Picture for the right side, as a path under public/. Clouds when left out. */
  picture?: string
}

/** Fades the right-hand artwork in from the title's side */
const fade = `<svg width="${OG_WIDTH}" height="${OG_HEIGHT}"><defs><linearGradient id="g">${[
  [0.58, 0],
  [0.64, 0.08],
  [0.7, 0.3],
  [0.77, 0.7],
  [0.83, 0.93],
  [0.88, 1],
]
  .map(([offset, opacity]) => `<stop offset="${offset}" stop-color="#fff" stop-opacity="${opacity}"/>`)
  .join('')}</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`

/** A page's image: its title on the left, artwork on the right */
export async function renderPageImage({ title, section, picture }: PageImage): Promise<Buffer> {
  const artwork = picture
    ? await sharp({ create: { ...size, channels: 3, background: '#121212' } })
        .composite([
          {
            input: await sharp(resolve('public', picture.replace(/^\//, '')))
              .resize(620, OG_HEIGHT, { fit: 'cover' })
              .toBuffer(),
            left: OG_WIDTH - 620,
            top: 0,
          },
        ])
        .png()
        .toBuffer()
    : await sharp(drawClouds({ ...size, state: { ...showcase, cellSize: 12, noiseSeed: title }, background: BACKGROUND }), raw)
        .png()
        .toBuffer()

  const text = await textLayer(
    div(
      {
        width: 784,
        height: OG_HEIGHT,
        boxSizing: 'border-box',
        padding: '56px 0 56px 64px',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Nunito',
      },
      [
        div({ fontFamily: 'ServerMono', fontSize: 26, color: '#9a9a9a' }, [
          div({}, 'caidan.dev'),
          div({ color: '#5c5c5c', margin: '0 14px' }, '/'),
          div({}, section),
        ]),
        div({ fontSize: title.length > 24 ? 84 : 92, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2.2, color: '#f2f2f2', textWrap: 'balance' }, title),
        div({ fontSize: 32, fontWeight: 600, color: '#d6d6d6' }, SITE_TITLE),
      ],
    ),
  )

  return sharp({ create: { ...size, channels: 3, background: '#121212' } })
    .composite([
      {
        input: await sharp(artwork)
          .ensureAlpha()
          .composite([{ input: Buffer.from(fade), blend: 'dest-in' }])
          .png()
          .toBuffer(),
      },
      { input: text },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer()
}
