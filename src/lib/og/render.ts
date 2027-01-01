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
  { name: 'Nunito', weight: 900 as const, data: await fontsource('nunito', 900) },
  { name: 'ServerMono', weight: 400 as const, data: await readFile(resolve('src/assets/fonts/ServerMono-Regular.woff')) },
]

type Style = Record<string, string | number>
type Node = { type: 'div'; props: { style: Style; children?: string | Node[] } }
const div = (style: Style, children?: string | Node[]): Node => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } })

const textLayer = async (root: Node, layer = size) =>
  Buffer.from(await satori(root as unknown as Parameters<typeof satori>[0], { ...layer, fonts }))

const raw = { raw: { ...size, channels: 3 as const } }

/** The name image is double size, so its small characters stay sharp */
const nameSize = { width: OG_WIDTH * 2, height: OG_HEIGHT * 2 }
/** Size of one character in the name image, in pixels */
const NAME_CELL = 10

/** The default image: the clouds' own characters turn bold and bright to spell the name */
export async function renderNameImage(): Promise<Buffer> {
  const { width, height } = nameSize
  const line = { fontSize: 516, fontWeight: 900, lineHeight: 0.9, letterSpacing: -8, color: '#fff' }
  const name = div(
    { width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito' },
    SITE_TITLE.split(' ').map((word) => div(line, word)),
  )
  const shape = sharp(await textLayer(name, nameSize))
    .ensureAlpha()
    .extractChannel('alpha')
  const letters = await shape.clone().raw().toBuffer()
  const nearLetters = await shape.clone().blur(28).raw().toBuffer()

  /** How much of the cell centered here is inside a letter, 0 to 1 */
  const coverage = (centerX: number, centerY: number) => {
    const left = centerX - NAME_CELL / 2
    const top = centerY - NAME_CELL / 2
    let sum = 0
    for (let y = top; y < top + NAME_CELL; y++) for (let x = left; x < left + NAME_CELL; x++) sum += letters[y * width + x]
    return sum / (NAME_CELL ** 2 * 255)
  }

  const pixels = drawClouds({
    ...nameSize,
    state: { ...showcase, cellSize: NAME_CELL },
    background: BACKGROUND,
    bold: (x, y) => (coverage(x, y) > 0.35 ? 0.06 : 0),
    adjust: (cloud, x, y) => {
      // Dimmer than on the site, and more so around the letters so their edges stand out
      const behind = cloud * 0.7 * (1 - (0.7 * nearLetters[y * width + x]) / 255)
      // All rings and crosses; the clouds still show as the mix between them
      const letter = Math.min(1, 0.9 + cloud * 0.2)
      const inside = coverage(x, y)
      if (inside < 0.12) return behind
      // Cells only partly in a letter step down to rings and pluses, which rounds off the curves
      return Math.max(behind, 0.35 + (letter - 0.35) * Math.min(1, inside / 0.8))
    },
  })
  return sharp(pixels, { raw: { ...nameSize, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer()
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
