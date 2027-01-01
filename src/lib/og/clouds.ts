// CPU version of the ASCII Clouds shaders in src/lib/ascii-clouds.ts, for drawing preview images
// at build time, where there's no browser or GPU. Keep the two in step.
import { hashSeed, type AsciiCloudsState } from '../ascii-clouds'

const mod289 = (x: number) => x - Math.floor(x / 289) * 289
const permute = (x: number) => mod289((x * 34 + 1) * x)
const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** 3D simplex noise (Ashima Arts), -1 to 1 */
function snoise(vx: number, vy: number, vz: number): number {
  const skew = (vx + vy + vz) / 3
  const ix = Math.floor(vx + skew)
  const iy = Math.floor(vy + skew)
  const iz = Math.floor(vz + skew)
  const unskew = (ix + iy + iz) / 6
  const x0 = [vx - ix + unskew, vy - iy + unskew, vz - iz + unskew]

  // step(x0.yzx, x0.xyz)
  const g = [x0[0] >= x0[1] ? 1 : 0, x0[1] >= x0[2] ? 1 : 0, x0[2] >= x0[0] ? 1 : 0]
  const l = [1 - g[2], 1 - g[0], 1 - g[1]]
  const corners = [[0, 0, 0], g.map((v, k) => Math.min(v, l[k])), g.map((v, k) => Math.max(v, l[k])), [1, 1, 1]]

  let sum = 0
  for (const [n, corner] of corners.entries()) {
    const d = x0.map((v, k) => v - corner[k] + n / 6)
    const falloff = Math.max(0.6 - (d[0] ** 2 + d[1] ** 2 + d[2] ** 2), 0)
    if (falloff === 0) continue

    const p = permute(permute(permute(mod289(iz) + corner[2]) + mod289(iy) + corner[1]) + mod289(ix) + corner[0])
    const j = p - 49 * Math.floor(p / 49)
    const gx = Math.floor(j / 7)
    const gy = Math.floor(j - 7 * gx)
    const x = (gx * 2 + 0.5) / 7 - 1
    const y = (gy * 2 + 0.5) / 7 - 1
    const h = 1 - Math.abs(x) - Math.abs(y)
    const sh = h <= 0 ? -1 : 0
    const ax = x + (Math.floor(x) * 2 + 1) * sh
    const ay = y + (Math.floor(y) * 2 + 1) * sh
    const norm = 1.79284291400159 - 0.85373472095314 * (ax * ax + ay * ay + h * h)
    sum += falloff ** 4 * norm * (ax * d[0] + ay * d[1] + h * d[2])
  }
  return 42 * sum
}

function fbm(x: number, y: number, z: number): number {
  let value = 0
  for (let i = 0, amplitude = 0.5, f = 1; i < 4; i++, amplitude /= 2, f *= 2) value += amplitude * snoise(x * f, y * f, z * f)
  return value
}

/** Cloud brightness (0 to 1) at a point. u and v run 0 to 1 from the bottom left. */
function brightnessAt(state: AsciiCloudsState, time: number, aspect: number, u: number, v: number): number {
  const seed = hashSeed(state.noiseSeed)
  const x = u * aspect
  const speed = 0.02 + 0.02 * state.waveSpeed
  const driftX = time * speed * 0.3
  const driftY = time * speed * 0.2
  const warpTime = time * Math.max(0.025, 0.04 * state.waveSpeed)

  const qx = fbm(x + driftX, v + driftY, warpTime + seed)
  const qy = fbm(x + driftX + 5.2, v + driftY + 1.3, warpTime * 0.9 + seed)
  const speedR = 0.016 + 0.016 * state.waveSpeed
  const driftRX = time * speedR * 0.25
  const driftRY = time * speedR * 0.15
  const rx = fbm(x + 4 * qx + 1.7 + driftRX, v + 4 * qy + 9.2 + driftRY, warpTime * 0.8 + seed)
  const ry = fbm(x + 4 * qx + 8.3 + driftRX, v + 4 * qy + 2.8 + driftRY, warpTime * 0.7 + seed)

  const warp = state.waveAmplitude * 1.5
  let density = fbm((x + warp * rx + driftX) * 4, (v + warp * ry + driftY) * 4, warpTime * 0.5 + seed) * 0.5 + 0.5
  density += (snoise(x * 50 + driftX * 10, v * 50 + driftY * 10, seed) * 0.5 + 0.5) * state.noiseIntensity

  const vignette = smoothstep(state.vignetteRadius * 0.5, state.vignetteRadius, Math.hypot(u - 0.5, v - 0.5))
  const visible = smoothstep(0.35, 0.7, density) * (1 - vignette * state.vignetteIntensity)
  return clamp((visible + state.brightnessAdjust) * state.contrastAdjust)
}

/**
 * Coverage (0 to 1) of the glyph for `brightness` at a point inside its cell. `bold` thickens
 * rings and crosses, in cell widths.
 */
function glyph(state: AsciiCloudsState, brightness: number, x: number, y: number, bold: number): number {
  const s = smoothstep
  const band = (v: number, a: number, b: number) => s(a, a + 0.05, v) * s(b, b - 0.05, v)
  const dist = Math.hypot(x - 0.5, y - 0.5)
  if (brightness < state.threshold1) return 0
  if (brightness < state.threshold2) return s(0.2, 0.15, dist)
  if (brightness < state.threshold3) return band(y, 0.35, 0.65) * band(x, 0.15, 0.85)
  if (brightness < state.threshold4) return Math.max(band(y, 0.35, 0.65) * band(x, 0.1, 0.9), band(x, 0.35, 0.65) * band(y, 0.1, 0.9))
  if (brightness < state.threshold5) return s(0.4 + bold, 0.35 + bold, dist) * s(0.2 - bold, 0.25 - bold, dist)
  const cx = x - 0.5
  const cy = y - 0.5
  const line = (d: number) => s(0.15 + bold, 0.1 + bold, Math.abs(d))
  const edge = (d: number) => s(0.45 + bold, 0.4 + bold, Math.abs(d))
  return Math.max(line(cx - cy), line(cx + cy)) * edge(cx) * edge(cy)
}

function hslToRgb(h: number, s: number, l: number): number[] {
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))
  }
  return [f(0), f(8), f(4)]
}

/**
 * The site shows the clouds in Display P3. Preview images have to be sRGB, so this converts the
 * color to the closest sRGB one instead of letting it turn paler.
 */
function p3ToSrgb([r, g, b]: number[]): number[] {
  const [lr, lg, lb] = [r, g, b].map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return [1.2249401 * lr - 0.2249404 * lg, -0.0420569 * lr + 1.0420571 * lg, -0.0196376 * lr - 0.0786361 * lg + 1.0982735 * lb].map((c) =>
    clamp(c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055),
  )
}

export interface CloudImageOptions {
  width: number
  height: number
  state: AsciiCloudsState
  /** Seconds into the animation */
  time?: number
  /** RGB, 0 to 255 */
  background: [number, number, number]
  /** Changes a cell's brightness, given its center in pixels from the top left */
  adjust?: (brightness: number, x: number, y: number) => number
  /** Thickens a cell's glyph, in cell widths, given its center */
  bold?: (x: number, y: number) => number
}

/** Draws one frame as raw RGB pixels */
export function drawClouds({ width, height, state, time = 20, background, adjust, bold }: CloudImageOptions): Buffer {
  const pixels = Buffer.alloc(width * height * 3, Buffer.from(background))
  const size = state.cellSize
  const columns = Math.ceil(width / size)
  const rows = Math.ceil(height / size)

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const centerX = (column + 0.5) * size
      const centerY = (row + 0.5) * size
      const cloud = brightnessAt(state, time, width / height, centerX / width, 1 - centerY / height)
      const brightness = adjust ? adjust(cloud, centerX, centerY) : cloud
      const weight = bold?.(centerX, centerY) ?? 0
      const ink = p3ToSrgb(hslToRgb(state.hue, state.saturation, 0.5 + brightness * 0.3))
      const color = ink.map((c, k) => c * 255 * brightness + background[k] * (1 - brightness))

      for (let y = 0; y < size && row * size + y < height; y++) {
        for (let x = 0; x < size && column * size + x < width; x++) {
          const coverage = glyph(state, brightness, (x + 0.5) / size, (y + 0.5) / size, weight)
          if (coverage === 0) continue
          const i = ((row * size + y) * width + column * size + x) * 3
          for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(background[c] * (1 - coverage) + color[c] * coverage)
        }
      }
    }
  }
  return pixels
}
