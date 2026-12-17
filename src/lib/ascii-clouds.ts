// ASCII Clouds renderer: domain-warped simplex noise drawn as glyphs in WebGL2.
// Shared by the ASCII Clouds experiment page and the homepage background.

export interface AsciiCloudsState {
  cellSize: number
  waveAmplitude: number
  waveSpeed: number
  noiseIntensity: number
  vignetteIntensity: number
  vignetteRadius: number
  brightnessAdjust: number
  contrastAdjust: number
  timeSpeed: number
  hue: number
  saturation: number
  threshold1: number
  threshold2: number
  threshold3: number
  threshold4: number
  threshold5: number
  noiseSeed: string
}

// Hash function to convert seed string to numeric value
export function hashSeed(seed: string): number {
  if (!seed) return 0 // Empty seed = no offset
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash) % 10000
}

export const STATE_PARAM_MAP: Record<keyof AsciiCloudsState, string> = {
  cellSize: 'cs',
  waveAmplitude: 'wa',
  waveSpeed: 'ws',
  noiseIntensity: 'ni',
  vignetteIntensity: 'vi',
  vignetteRadius: 'vr',
  brightnessAdjust: 'ba',
  contrastAdjust: 'ca',
  timeSpeed: 'ts',
  hue: 'h',
  saturation: 'sa',
  threshold1: 't1',
  threshold2: 't2',
  threshold3: 't3',
  threshold4: 't4',
  threshold5: 't5',
  noiseSeed: 'sd',
}

/** URL search params for a state, in the format the experiment page reads. */
export function stateToParams(state: AsciiCloudsState): URLSearchParams {
  const params = new URLSearchParams()
  for (const [key, shortKey] of Object.entries(STATE_PARAM_MAP)) {
    const value = state[key as keyof AsciiCloudsState]
    // Numbers are rounded to 3 decimal places with trailing zeros stripped
    params.set(shortKey, key === 'noiseSeed' ? String(value) : Number(value).toFixed(3).replace(/\.?0+$/, ''))
  }
  return params
}

/** Caidan's tuned look, used on the homepage and the card on the work page. */
export const showcase: AsciiCloudsState = {
  cellSize: 8,
  waveAmplitude: 0.05,
  waveSpeed: 1,
  noiseIntensity: 0.05,
  vignetteIntensity: 0.75,
  vignetteRadius: 0.75,
  brightnessAdjust: 0.1,
  contrastAdjust: 0.95,
  timeSpeed: 0.6,
  hue: 121,
  saturation: 1,
  // Even steps from 0 to 1: dot, dash, plus, ring, cross
  threshold1: 0,
  threshold2: 0.25,
  threshold3: 0.5,
  threshold4: 0.75,
  threshold5: 1,
  noiseSeed: '9wpbrf',
}

export const presets: Record<string, Partial<AsciiCloudsState>> = {
  default: {
    cellSize: 10,
    waveAmplitude: 0.15,
    waveSpeed: 0.5,
    noiseIntensity: 0.0,
    vignetteIntensity: 0.5,
    vignetteRadius: 0.5,
    brightnessAdjust: 0.0,
    contrastAdjust: 1.0,
    timeSpeed: 1.0,
    hue: 180,
    saturation: 0.5,
    threshold1: 0.25,
    threshold2: 0.3,
    threshold3: 0.4,
    threshold4: 0.5,
    threshold5: 0.65,
  },
  terminal: {
    cellSize: 12,
    waveAmplitude: 0.2,
    waveSpeed: 0.4,
    noiseIntensity: 0.025,
    vignetteIntensity: 0.65,
    vignetteRadius: 0.5,
    brightnessAdjust: -0.15,
    contrastAdjust: 1.5,
    timeSpeed: 0.8,
    hue: 120,
    saturation: 0.9,
    threshold1: 0.08,
    threshold2: 0.18,
    threshold3: 0.28,
    threshold4: 0.38,
    threshold5: 0.48,
  },
  retro: {
    cellSize: 16,
    waveAmplitude: 0.15,
    waveSpeed: 0.6,
    noiseIntensity: 0.035,
    vignetteIntensity: 0.8,
    vignetteRadius: 0.6,
    brightnessAdjust: -0.05,
    contrastAdjust: 1.5,
    timeSpeed: 0.7,
    hue: 35,
    saturation: 0.85,
    threshold1: 0.15,
    threshold2: 0.3,
    threshold3: 0.5,
    threshold4: 0.7,
    threshold5: 1.0,
  },
  cosmic: {
    cellSize: 6,
    waveAmplitude: 0.5,
    waveSpeed: 0.5,
    noiseIntensity: 0.02,
    vignetteIntensity: 0.4,
    vignetteRadius: 0.8,
    brightnessAdjust: 0.0,
    contrastAdjust: 1,
    timeSpeed: 1.0,
    hue: 270,
    saturation: 0.7,
    threshold1: 0.08,
    threshold2: 0.18,
    threshold3: 0.3,
    threshold4: 0.44,
    threshold5: 0.58,
  },
  fog: {
    cellSize: 8,
    waveAmplitude: 0.7,
    waveSpeed: 0.5,
    noiseIntensity: 0.05,
    vignetteIntensity: 0.8,
    vignetteRadius: 0.75,
    brightnessAdjust: 0.2,
    contrastAdjust: 1,
    timeSpeed: 0.5,
    hue: 200,
    saturation: 0.3,
    threshold1: 0.15,
    threshold2: 0.28,
    threshold3: 0.4,
    threshold4: 0.52,
    threshold5: 0.65,
  },
  red: {
    cellSize: 9.477363992838812,
    waveAmplitude: 0.19866627466604492,
    waveSpeed: 0.6728127000674906,
    noiseIntensity: 0.08127384570359468,
    vignetteIntensity: 0.9012567147515466,
    vignetteRadius: 0.6647325291352247,
    brightnessAdjust: -0.0859122219113787,
    contrastAdjust: 0.6656278165227767,
    timeSpeed: 1.1643690924738626,
    hue: 352.8274855467056,
    saturation: 0.8534068514321124,
    threshold1: 0.1679224645262462,
    threshold2: 0.4497505323208811,
    threshold3: 0.6843052202787598,
    threshold4: 0.658074487889079,
    threshold5: 0.7430026789072516,
  },
}

export interface AsciiCloudsRenderer {
  /** Match the canvas buffer to its CSS size. Returns true if the size changed. */
  resize(): boolean
  /** Draw one frame of `state` at `time` seconds. */
  render(state: AsciiCloudsState, time: number): void
}

/** RGB, each channel 0 to 1 */
export type Rgb = [number, number, number]

export interface AsciiCloudsRendererOptions {
  preserveDrawingBuffer?: boolean
  /** Color behind the glyphs. Defaults to near-black (#050505). */
  background?: Rgb
  /**
   * How the browser reads the canvas colors. 'display-p3' shows the same values with the wider
   * gamut of modern displays, so the greens come out deeper. Browsers without support keep sRGB.
   */
  colorSpace?: PredefinedColorSpace
}

/** Returns null when the browser has no WebGL2. */
export function createAsciiCloudsRenderer(
  canvas: HTMLCanvasElement,
  { preserveDrawingBuffer = false, background = [0.02, 0.02, 0.02], colorSpace = 'srgb' }: AsciiCloudsRendererOptions = {},
): AsciiCloudsRenderer | null {
  // ============================================
  // WebGL Setup
  // ============================================
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer })
  if (!gl) return null
  if ('drawingBufferColorSpace' in gl) gl.drawingBufferColorSpace = colorSpace

  // Shader sources
  const vertexShaderSource = `#version 300 es
    in vec2 a_position;
    out vec2 v_uv;

    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `

  const noiseFragmentShaderSource = `#version 300 es
    precision highp float;

    in vec2 v_uv;
    out vec4 fragColor;

    uniform float u_time;
    uniform vec2 u_resolution;
    uniform float u_waveAmplitude;
    uniform float u_waveSpeed;
    uniform float u_noiseIntensity;
    uniform float u_vignetteIntensity;
    uniform float u_vignetteRadius;
    uniform float u_brightnessAdjust;
    uniform float u_contrastAdjust;
    uniform float u_noiseSeed;

    // Simplex 3D noise
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);

      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);

      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;

      i = mod289(i);
      vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));

      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;

      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);

      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);

      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);

      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));

      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);

      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;

      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }

    // Fractional Brownian Motion
    float fbm(vec3 p) {
      float value = 0.0;
      float amplitude = 0.5;
      float frequency = 1.0;
      for (int i = 0; i < 4; i++) {
        value += amplitude * snoise(p * frequency);
        amplitude *= 0.5;
        frequency *= 2.0;
      }
      return value;
    }

    void main() {
      // Calculate vignette from original UV (before aspect correction) so it stays circular
      vec2 center = vec2(0.5, 0.5);
      float dist = length(v_uv - center);

      // Fix aspect ratio - reveal more pattern instead of stretching
      float aspect = u_resolution.x / u_resolution.y;
      vec2 uv = v_uv;
      uv.x *= aspect;

      // Persistent drift - pattern flows in a direction
      // Base rate ensures drift is always visible, scales with waveSpeed
      vec2 drift = u_time * (0.02 + 0.02 * u_waveSpeed) * vec2(0.3, 0.2);

      // IQ-style domain warping (https://iquilezles.org/articles/warp/)
      // Warp evolution uses max() to prevent wobbling at low speeds:
      // - Minimum 0.025 ensures smooth morphing (no visible noise oscillation)
      // - Scales with waveSpeed at higher values for more dynamic effect
      float warpTime = u_time * max(0.025, 0.04 * u_waveSpeed);

      // First layer: q = (fbm(p + drift), fbm(p + drift + offset))
      // Drift provides motion, warpTime provides morphing
      vec2 q = vec2(
        fbm(vec3(uv + drift, warpTime + u_noiseSeed)),
        fbm(vec3(uv + drift + vec2(5.2, 1.3), warpTime * 0.9 + u_noiseSeed))
      );

      // Second layer: r with slightly different drift for parallax depth
      vec2 driftR = u_time * (0.016 + 0.016 * u_waveSpeed) * vec2(0.25, 0.15);
      vec2 r = vec2(
        fbm(vec3(uv + 4.0 * q + vec2(1.7, 9.2) + driftR, warpTime * 0.8 + u_noiseSeed)),
        fbm(vec3(uv + 4.0 * q + vec2(8.3, 2.8) + driftR, warpTime * 0.7 + u_noiseSeed))
      );

      // Apply domain warping: warpedUV = p + strength * r
      // Scale so waveAmplitude 0.3 (default) gives moderate warping, 1.0 gives strong
      float warpStrength = u_waveAmplitude * 1.5;
      vec2 warpedUV = uv + warpStrength * r + drift;

      // Sample pattern with warped coordinates (also evolves over time)
      float density = fbm(vec3(warpedUV * 4.0, warpTime * 0.5 + u_noiseSeed)) * 0.5 + 0.5;

      // Add noise intensity with drift
      density += (snoise(vec3(uv * 50.0 + drift * 10.0, u_noiseSeed)) * 0.5 + 0.5) * u_noiseIntensity;

      // Soft threshold for billowing edges
      float visible = smoothstep(0.35, 0.70, density);

      // Vignette (uses original UV distance so it stays circular)
      float edgeFade = 1.0 - smoothstep(u_vignetteRadius * 0.5, u_vignetteRadius, dist) * u_vignetteIntensity;
      visible *= edgeFade;

      // Brightness and contrast adjustments
      visible = (visible + u_brightnessAdjust) * u_contrastAdjust;
      visible = clamp(visible, 0.0, 1.0);

      fragColor = vec4(vec3(visible), 1.0);
    }
  `

  const glyphFragmentShaderSource = `#version 300 es
    precision highp float;

    in vec2 v_uv;
    out vec4 fragColor;

    uniform sampler2D u_noiseTexture;
    uniform vec2 u_resolution;
    uniform float u_cellSize;
    uniform float u_hue;
    uniform float u_saturation;
    uniform float u_threshold1;
    uniform float u_threshold2;
    uniform float u_threshold3;
    uniform float u_threshold4;
    uniform float u_threshold5;
    uniform vec3 u_background;

    // HSL to RGB conversion
    vec3 hsl2rgb(float h, float s, float l) {
      float c = (1.0 - abs(2.0 * l - 1.0)) * s;
      float hp = h / 60.0;
      float x = c * (1.0 - abs(mod(hp, 2.0) - 1.0));
      vec3 rgb;
      if (hp < 1.0) rgb = vec3(c, x, 0.0);
      else if (hp < 2.0) rgb = vec3(x, c, 0.0);
      else if (hp < 3.0) rgb = vec3(0.0, c, x);
      else if (hp < 4.0) rgb = vec3(0.0, x, c);
      else if (hp < 5.0) rgb = vec3(x, 0.0, c);
      else rgb = vec3(c, 0.0, x);
      float m = l - c * 0.5;
      return rgb + m;
    }

    // Glyph drawing functions (SDF-based)
    float drawDot(vec2 uv) {
      vec2 center = vec2(0.5, 0.5);
      float dist = length(uv - center);
      return smoothstep(0.2, 0.15, dist);
    }

    float drawDash(vec2 uv) {
      float h = smoothstep(0.35, 0.4, uv.y) * smoothstep(0.65, 0.6, uv.y);
      float w = smoothstep(0.15, 0.2, uv.x) * smoothstep(0.85, 0.8, uv.x);
      return h * w;
    }

    float drawPlus(vec2 uv) {
      float horiz = smoothstep(0.35, 0.4, uv.y) * smoothstep(0.65, 0.6, uv.y) *
                    smoothstep(0.1, 0.15, uv.x) * smoothstep(0.9, 0.85, uv.x);
      float vert = smoothstep(0.35, 0.4, uv.x) * smoothstep(0.65, 0.6, uv.x) *
                   smoothstep(0.1, 0.15, uv.y) * smoothstep(0.9, 0.85, uv.y);
      return max(horiz, vert);
    }

    float drawO(vec2 uv) {
      vec2 center = vec2(0.5, 0.5);
      float dist = length(uv - center);
      float outer = smoothstep(0.4, 0.35, dist);
      float inner = smoothstep(0.2, 0.25, dist);
      return outer * inner;
    }

    float drawX(vec2 uv) {
      vec2 c = uv - 0.5;
      float d1 = abs(c.x - c.y);
      float d2 = abs(c.x + c.y);
      float line1 = smoothstep(0.15, 0.1, d1);
      float line2 = smoothstep(0.15, 0.1, d2);
      float bounds = smoothstep(0.45, 0.4, abs(c.x)) * smoothstep(0.45, 0.4, abs(c.y));
      return max(line1, line2) * bounds;
    }

    float getGlyph(float brightness, vec2 localUV) {
      if (brightness < u_threshold1) {
        return 0.0; // Empty
      } else if (brightness < u_threshold2) {
        return drawDot(localUV);
      } else if (brightness < u_threshold3) {
        return drawDash(localUV);
      } else if (brightness < u_threshold4) {
        return drawPlus(localUV);
      } else if (brightness < u_threshold5) {
        return drawO(localUV);
      } else {
        return drawX(localUV);
      }
    }

    void main() {
      // Calculate cell coordinates
      vec2 cellCount = u_resolution / u_cellSize;
      vec2 cellCoord = floor(v_uv * cellCount);
      vec2 cellUV = (cellCoord + 0.5) / cellCount;

      // Sample brightness at cell center
      float brightness = texture(u_noiseTexture, cellUV).r;

      // Get local position within cell (0-1)
      vec2 localUV = fract(v_uv * cellCount);

      // Get glyph value
      float glyphValue = getGlyph(brightness, localUV);

      // Apply color
      vec3 glyphColor = hsl2rgb(u_hue, u_saturation, 0.5 + brightness * 0.3);
      vec3 bgColor = u_background;

      vec3 finalColor = mix(bgColor, glyphColor, glyphValue * brightness);

      fragColor = vec4(finalColor, 1.0);
    }
  `

  function compileShader(type: number, source: string): WebGLShader {
    const shader = gl!.createShader(type)
    if (!shader) throw new Error('Failed to create shader')

    gl!.shaderSource(shader, source)
    gl!.compileShader(shader)

    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
      const info = gl!.getShaderInfoLog(shader)
      gl!.deleteShader(shader)
      throw new Error('Shader compilation error: ' + info)
    }

    return shader
  }

  function createProgram(vertSource: string, fragSource: string): WebGLProgram {
    const vertShader = compileShader(gl!.VERTEX_SHADER, vertSource)
    const fragShader = compileShader(gl!.FRAGMENT_SHADER, fragSource)

    const program = gl!.createProgram()
    if (!program) throw new Error('Failed to create program')

    gl!.attachShader(program, vertShader)
    gl!.attachShader(program, fragShader)
    gl!.linkProgram(program)

    if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
      const info = gl!.getProgramInfoLog(program)
      throw new Error('Program link error: ' + info)
    }

    return program
  }

  const noiseProgram = createProgram(vertexShaderSource, noiseFragmentShaderSource)
  const glyphProgram = createProgram(vertexShaderSource, glyphFragmentShaderSource)

  // Get uniform locations - noise program
  const noiseUniforms = {
    time: gl.getUniformLocation(noiseProgram, 'u_time'),
    resolution: gl.getUniformLocation(noiseProgram, 'u_resolution'),
    waveAmplitude: gl.getUniformLocation(noiseProgram, 'u_waveAmplitude'),
    waveSpeed: gl.getUniformLocation(noiseProgram, 'u_waveSpeed'),
    noiseIntensity: gl.getUniformLocation(noiseProgram, 'u_noiseIntensity'),
    vignetteIntensity: gl.getUniformLocation(noiseProgram, 'u_vignetteIntensity'),
    vignetteRadius: gl.getUniformLocation(noiseProgram, 'u_vignetteRadius'),
    brightnessAdjust: gl.getUniformLocation(noiseProgram, 'u_brightnessAdjust'),
    contrastAdjust: gl.getUniformLocation(noiseProgram, 'u_contrastAdjust'),
    noiseSeed: gl.getUniformLocation(noiseProgram, 'u_noiseSeed'),
  }

  // Get uniform locations - glyph program
  const glyphUniforms = {
    noiseTexture: gl.getUniformLocation(glyphProgram, 'u_noiseTexture'),
    resolution: gl.getUniformLocation(glyphProgram, 'u_resolution'),
    cellSize: gl.getUniformLocation(glyphProgram, 'u_cellSize'),
    hue: gl.getUniformLocation(glyphProgram, 'u_hue'),
    saturation: gl.getUniformLocation(glyphProgram, 'u_saturation'),
    threshold1: gl.getUniformLocation(glyphProgram, 'u_threshold1'),
    threshold2: gl.getUniformLocation(glyphProgram, 'u_threshold2'),
    threshold3: gl.getUniformLocation(glyphProgram, 'u_threshold3'),
    threshold4: gl.getUniformLocation(glyphProgram, 'u_threshold4'),
    threshold5: gl.getUniformLocation(glyphProgram, 'u_threshold5'),
    background: gl.getUniformLocation(glyphProgram, 'u_background'),
  }

  // Create full-screen quad
  const quadBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

  // Create VAO
  const quadVAO = gl.createVertexArray()
  gl.bindVertexArray(quadVAO)

  const positionLoc = gl.getAttribLocation(noiseProgram, 'a_position')
  gl.enableVertexAttribArray(positionLoc)
  gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0)

  // Create framebuffer and texture for noise pass
  let framebuffer: WebGLFramebuffer | null = null
  let noiseTexture: WebGLTexture | null = null

  function createFramebuffer(width: number, height: number) {
    // Clean up old resources
    if (framebuffer) gl!.deleteFramebuffer(framebuffer)
    if (noiseTexture) gl!.deleteTexture(noiseTexture)

    // Create texture
    noiseTexture = gl!.createTexture()
    gl!.bindTexture(gl!.TEXTURE_2D, noiseTexture)
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, width, height, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null)
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR)
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR)
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE)
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE)

    // Create framebuffer
    framebuffer = gl!.createFramebuffer()
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, framebuffer)
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, noiseTexture, 0)

    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null)
  }

  // Resize handler
  // Canvas pixels per CSS pixel. Capped at 2, and also used to scale the cell size so glyphs
  // keep the same CSS size on every screen.
  let dpr = 1

  function resize(): boolean {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
    const rect = canvas.getBoundingClientRect()
    const width = Math.floor(rect.width * dpr)
    const height = Math.floor(rect.height * dpr)

    // Also check the framebuffer: a renderer rebuilt after context loss starts without one even
    // though the canvas already has the right size
    if (canvas.width !== width || canvas.height !== height || !framebuffer) {
      canvas.width = width
      canvas.height = height
      createFramebuffer(width, height)
      return true
    }
    return false
  }

  function render(state: AsciiCloudsState, time: number) {
    resize()

    const width = canvas.width
    const height = canvas.height

    // Pass 1: Render noise to framebuffer
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, framebuffer)
    gl!.viewport(0, 0, width, height)
    gl!.useProgram(noiseProgram)

    gl!.uniform1f(noiseUniforms.time, time)
    gl!.uniform2f(noiseUniforms.resolution, width, height)
    gl!.uniform1f(noiseUniforms.waveAmplitude, state.waveAmplitude)
    gl!.uniform1f(noiseUniforms.waveSpeed, state.waveSpeed)
    gl!.uniform1f(noiseUniforms.noiseIntensity, state.noiseIntensity)
    gl!.uniform1f(noiseUniforms.vignetteIntensity, state.vignetteIntensity)
    gl!.uniform1f(noiseUniforms.vignetteRadius, state.vignetteRadius)
    gl!.uniform1f(noiseUniforms.brightnessAdjust, state.brightnessAdjust)
    gl!.uniform1f(noiseUniforms.contrastAdjust, state.contrastAdjust)
    gl!.uniform1f(noiseUniforms.noiseSeed, hashSeed(state.noiseSeed))

    gl!.bindVertexArray(quadVAO)
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)

    // Pass 2: Render glyphs to screen
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null)
    gl!.viewport(0, 0, width, height)
    gl!.useProgram(glyphProgram)

    gl!.activeTexture(gl!.TEXTURE0)
    gl!.bindTexture(gl!.TEXTURE_2D, noiseTexture)
    gl!.uniform1i(glyphUniforms.noiseTexture, 0)

    gl!.uniform2f(glyphUniforms.resolution, width, height)
    gl!.uniform1f(glyphUniforms.cellSize, state.cellSize * dpr)
    gl!.uniform1f(glyphUniforms.hue, state.hue)
    gl!.uniform1f(glyphUniforms.saturation, state.saturation)
    gl!.uniform1f(glyphUniforms.threshold1, state.threshold1)
    gl!.uniform1f(glyphUniforms.threshold2, state.threshold2)
    gl!.uniform1f(glyphUniforms.threshold3, state.threshold3)
    gl!.uniform1f(glyphUniforms.threshold4, state.threshold4)
    gl!.uniform1f(glyphUniforms.threshold5, state.threshold5)
    gl!.uniform3f(glyphUniforms.background, ...background)

    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
  }

  return { resize, render }
}

export interface AsciiClouds {
  /** Start animating. Ignored while the tab is hidden; it resumes when the tab returns. */
  start(): void
  stop(): void
  readonly running: boolean
}

/**
 * Draws `state` into `canvas` and animates it at a capped frame rate on request. Time follows
 * the real clock, so the clouds move at the same speed whatever the frame rate.
 *
 * It also redraws as soon as the canvas changes size (resizing clears a WebGL canvas, so
 * waiting for the next animation frame would flash blank), rebuilds the renderer if the GPU
 * drops the WebGL context, and pauses while the tab is hidden.
 *
 * Returns null when the browser has no WebGL2.
 */
export function mountAsciiClouds(
  canvas: HTMLCanvasElement,
  state: AsciiCloudsState,
  {
    fps = 30,
    startTime = 20,
    background,
    colorSpace,
  }: { fps?: number; startTime?: number; background?: Rgb; colorSpace?: PredefinedColorSpace } = {},
): AsciiClouds | null {
  let renderer = createAsciiCloudsRenderer(canvas, { background, colorSpace })
  if (!renderer) return null

  const interval = 1000 / fps
  let time = startTime
  let last = 0
  let frame: number | null = null
  // Whether the caller wants it animating, separate from whether a frame is scheduled
  let wanted = false

  const draw = () => renderer?.render(state, time)

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    // 1ms of slack so a 60Hz display draws every other frame instead of drifting
    if (now - last < interval - 1) return
    time += ((now - last) / 1000) * state.timeSpeed
    last = now
    draw()
  }

  const schedule = () => {
    if (frame !== null || !wanted || !renderer || document.hidden) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const unschedule = () => {
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
  }

  new ResizeObserver(() => {
    if (renderer?.resize()) draw()
  }).observe(canvas)

  document.addEventListener('visibilitychange', () => (document.hidden ? unschedule() : schedule()))

  canvas.addEventListener('webglcontextlost', (event) => {
    // preventDefault tells the browser we want the context back
    event.preventDefault()
    unschedule()
    renderer = null
  })

  canvas.addEventListener('webglcontextrestored', () => {
    renderer = createAsciiCloudsRenderer(canvas, { background, colorSpace })
    draw()
    schedule()
  })

  draw()

  return {
    start() {
      wanted = true
      schedule()
    },
    stop() {
      wanted = false
      unschedule()
    },
    get running() {
      return wanted
    },
  }
}
