// Every project on the site, in the order the homepage index and the portfolio show them.
// Terminal Graph is the flagship and is laid out separately on the portfolio page.

const SOURCE = 'https://github.com/caidanw/caidanw.github.io/blob/main/src/pages/portfolio'

export interface Project {
  name: string
  href: string
  /** Lives on another site; links open in a new tab and get a ↗ */
  external?: boolean
  type: 'app' | 'sim' | 'sketch' | 'tool'
  description: string
  /** Shown under the description, e.g. "TypeScript, WebGL2, WebAudio" */
  stack: string
  year: number
  /** Preview image under /public */
  image: string
  /** CSS object-position for the preview when it's cropped */
  imagePosition?: string
  sourceUrl: string
}

export const flagship: Project = {
  name: 'Terminal Graph',
  href: 'https://terminalgraph.com',
  external: true,
  type: 'app',
  description:
    'A spatial development environment for macOS. Terminals, browsers, editors, and notes on one infinite canvas, connected by dataflow.',
  stack: 'Swift · Metal · AppKit · libghostty',
  year: 2026,
  image: '/images/work/terminal-graph.jpg',
  sourceUrl: 'https://terminalgraph.com',
}

export const experiments: Project[] = [
  {
    name: 'Fireside',
    href: 'https://fireside.caidan.dev',
    external: true,
    type: 'sim',
    description:
      'A firelit clearing at night, where a last knight keeps his vigil and a village of shroomfolk tends the fire. Hover to read the story and drag to carry things.',
    stack: 'TypeScript, WebGL2, WebAudio',
    year: 2026,
    image: '/images/work/fireside.jpg',
    sourceUrl: 'https://github.com/caidanw/fireside',
  },
  {
    name: 'ASCII Clouds',
    href: '/portfolio/ascii_clouds/',
    type: 'sketch',
    description:
      'Domain-warped simplex noise drawn with five glyphs. Every setting is saved in the URL, so a link reproduces the exact frame.',
    stack: 'WebGL2 shader',
    year: 2026,
    image: '/images/work/ascii-clouds.jpg',
    sourceUrl: `${SOURCE}/ascii_clouds.astro`,
  },
  {
    name: 'Boids',
    href: '/portfolio/boids/',
    type: 'sim',
    description: 'Three species share one energy loop. Predators eat herbivores, and scavengers turn the carrion back into food.',
    stack: 'Canvas 2D',
    year: 2025,
    image: '/images/work/boids.png',
    sourceUrl: `${SOURCE}/boids.astro`,
  },
  {
    name: 'Orbit Simulation',
    href: '/portfolio/orbit_sim/',
    type: 'sim',
    description: 'N-body gravity with softened forces. Drag on empty space to launch a body, or drag a body to move it.',
    stack: 'Canvas 2D',
    year: 2025,
    image: '/images/work/orbit-sim.png',
    sourceUrl: `${SOURCE}/orbit_sim.astro`,
  },
  {
    name: 'Stipple Studio',
    href: '/portfolio/stipple_studio/',
    type: 'tool',
    description: 'Turns an image into as many as 50,000 dots and shows each step of the process on its own canvas.',
    stack: 'Canvas 2D',
    year: 2025,
    image: '/images/work/stipple-studio.png',
    imagePosition: 'center 20%',
    sourceUrl: `${SOURCE}/stipple_studio.astro`,
  },
]
