import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ensureTakashiFont, isTakashiActiveInCanvas } from '../../utils/loadTakashiFont';

const CANVAS_HEIGHT = 128;
const FONT_SIZE = 74;
const PADDING_X = 28;
const DRAW_DURATION = 1.45;

const vertex = `#version 300 es
in vec2 position;
out vec2 uv;
void main() { uv = position * .5 + .5; gl_Position = vec4(position, 0., 1.); }
`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D lettering;
uniform float time;
uniform float drawIntro;
uniform vec2 resolution;
uniform vec2 canvasDims;
uniform vec2 seed;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float glyphDistance(vec2 p) {
  vec2 encoded = texture(lettering, p / canvasDims).rg;
  return (dot(encoded, vec2(65280., 255.)) - 32768.) / 256.;
}

float letters(vec2 p) {
  // Subtle living ripple keeping the completed calligraphy gently fluid (same as Hero)
  vec2 q = p + vec2(sin(p.y * .045 + time * .55), cos(p.x * .03 - time * .45)) * 0.42;
  float e = 1.25;
  float d = glyphDistance(q) * .25;
  d += (glyphDistance(q + vec2(e, 0.)) + glyphDistance(q - vec2(e, 0.))
      + glyphDistance(q + vec2(0., e)) + glyphDistance(q - vec2(0., e))) * .125;
  d += (glyphDistance(q + vec2(e, e)) + glyphDistance(q - vec2(e, e))
      + glyphDistance(q + vec2(e, -e)) + glyphDistance(q + vec2(-e, e))) * .0625;
  return d - .12;
}

// Identical incompressible-swirl suminagashi marbling as Hero (no puddle)
vec4 titleSuminagashi(vec2 p) {
  vec2 np = (p - canvasDims * 0.5) / (canvasDims.y * 0.95);
  vec2 w = np;

  float t = time * 0.085;
  vec2 driftA = vec2(sin(t * 0.63 + seed.x) * 0.35 + t * 0.12, cos(t * 0.51 + seed.y) * 0.35 - t * 0.08);
  vec2 driftB = vec2(cos(t * 0.47 - seed.y) * 0.32 - t * 0.09, sin(t * 0.59 + seed.x) * 0.32 + t * 0.11);

  vec2 breeze1 = vec2(
    snoise(w * 0.68 + seed + driftA),
    snoise(w * 0.68 + seed + vec2(5.7, 2.3) + driftB)
  );
  w += breeze1 * 0.24;

  vec2 sw1Center = vec2(-0.65 + sin(t * 0.4) * 0.14, 0.12 + cos(t * 0.35) * 0.10);
  vec2 ds1 = w - sw1Center;
  float th1 = 1.2 * exp(-dot(ds1, ds1) / 0.52);
  w = sw1Center + mat2(cos(th1), -sin(th1), sin(th1), cos(th1)) * ds1;

  vec2 sw2Center = vec2(0.65 + cos(t * 0.37) * 0.14, -0.14 + sin(t * 0.43) * 0.10);
  vec2 ds2 = w - sw2Center;
  float th2 = -1.1 * exp(-dot(ds2, ds2) / 0.56);
  w = sw2Center + mat2(cos(th2), -sin(th2), sin(th2), cos(th2)) * ds2;

  vec2 c0 = vec2(-0.95 + sin(t * 0.31) * 0.12, 0.18 + cos(t * 0.27) * 0.10);
  vec2 c1 = vec2(0.05 + cos(t * 0.29) * 0.12, -0.18 + sin(t * 0.33) * 0.10);
  vec2 c2 = vec2(1.02 + sin(t * 0.25) * 0.12, 0.14 - cos(t * 0.31) * 0.10);

  float r0 = length(w - c0) * 1.02;
  float r1 = length(w - c1) * 0.96 + 0.18;
  float r2 = length(w - c2) * 1.05 + 0.32;

  float ringDist = smin(smin(r0, r1, 0.42), r2, 0.44);

  float phase = ringDist * 13.4;
  float bandWave = sin(phase) + 0.16 * sin(phase * 2.0 + 0.5);

  float silverBand = smoothstep(-0.56, 0.16, bandWave);
  float subTone = 0.5 + 0.5 * cos(phase * 0.5 + 0.35);
  float bandHeight = silverBand * 0.6 + smoothstep(-0.85, 0.92, bandWave) * 0.4;

  // Calligraphic left-to-right flowing draw coordinate bent through the suminagashi swirls
  vec2 flowBend = w - np;
  float baseSweep = p.x / max(1.0, canvasDims.x);
  float stagger = 0.09 * sin(phase * 0.5 + 0.4) + 0.06 * sin(dot(w, vec2(2.3, -1.7)) + seed.x);
  float drawCoord = baseSweep + flowBend.x * 0.16 + flowBend.y * 0.08 + stagger;

  return vec4(silverBand, bandHeight, subTone, drawCoord);
}

// Same dark-studio chrome reflection environment as Hero & Background
float studioEnvBand(vec3 R, float phaseShift) {
  float curve = R.y * 1.65 + sin(R.x * 1.45 + R.z * 0.90 + phaseShift) * 0.30;

  float primarySoftbox = smoothstep(0.26, 0.92, sin(curve * 1.45 + 0.35) * 0.5 + 0.5);
  primarySoftbox = pow(primarySoftbox, 2.4);

  float secondarySoftbox = smoothstep(0.40, 0.96, cos(R.x * 1.75 - R.y * 1.55 + phaseShift * 0.6) * 0.5 + 0.5);
  secondarySoftbox = pow(secondarySoftbox, 3.0);

  float studioWrap = smoothstep(-0.35, 0.92, R.y * 0.60 + R.x * 0.35 + 0.22);
  studioWrap = pow(studioWrap, 2.0) * 0.34;

  vec3 keyDir = normalize(vec3(0.42, 0.66, 0.62));
  float keySheen = pow(max(dot(R, keyDir), 0.0), 24.0) * 0.92;

  vec3 rimDir = normalize(vec3(-0.56, -0.34, 0.75));
  float rimSheen = pow(max(dot(R, rimDir), 0.0), 14.0) * 0.48;

  return studioWrap + primarySoftbox * 0.68 + secondarySoftbox * 0.46 + keySheen + rimSheen;
}

float letterSurfaceHeight(float d, float bandHeight) {
  float body = 1.0 - exp(min(d, 0.0) / 6.5);
  return body * 7.5 + bandHeight * 1.3;
}

void main() {
  vec2 p = vec2(uv.x, 1. - uv.y) * canvasDims;
  float d = letters(p);
  float aa = max(.16, canvasDims.x / max(1.0, resolution.x) * .85);
  float shapeAlpha = 1. - smoothstep(-aa, aa, d);
  if (shapeAlpha < .001) { color = vec4(0.); return; }

  vec4 sumi0 = titleSuminagashi(p);
  float silverBand = sumi0.x;
  float bandHeight = sumi0.y;
  float subTone = sumi0.z;
  float drawCoord = sumi0.w;

  // Progressive suminagashi stroke-drawing reveal
  float drawMask = 1.0;
  if (drawIntro < 0.999) {
    float front = mix(-0.28, 1.32, drawIntro);
    drawMask = smoothstep(front, front - 0.20, drawCoord);
    drawMask = mix(drawMask, 1.0, smoothstep(0.95, 1.0, drawIntro));
  }

  float alpha = shapeAlpha * drawMask;
  if (alpha < .001) { color = vec4(0.); return; }

  float eps = 1.35;
  float dX = letters(p + vec2(eps, 0.0));
  float dY = letters(p + vec2(0.0, eps));
  float bX = titleSuminagashi(p + vec2(eps, 0.0)).y;
  float bY = titleSuminagashi(p + vec2(0.0, eps)).y;

  float h0 = letterSurfaceHeight(d, bandHeight);
  float hX = letterSurfaceHeight(dX, bX);
  float hY = letterSurfaceHeight(dY, bY);

  vec3 N = normalize(vec3((h0 - hX) * 0.42, (hY - h0) * 0.42, 1.0));
  vec2 np = (p - canvasDims * 0.5) / canvasDims.y;
  vec3 V = normalize(vec3(-np * 0.14, 1.0));
  vec3 R = reflect(-V, N);

  float envR = studioEnvBand(R, 0.022);
  float envG = studioEnvBand(R, 0.0);
  float envB = studioEnvBand(R, -0.028);
  vec3 chromeRefl = vec3(envR * 0.96, envG * 0.99, envB * 1.05);

  float NoV = max(dot(N, V), 0.0);
  float fresnel = 0.18 + 0.82 * pow(1.0 - NoV, 2.6);

  vec3 L1 = normalize(vec3(0.48, 0.70, 0.66));
  vec3 H1 = normalize(L1 + V);
  float spec1 = pow(max(dot(N, H1), 0.0), 42.0);

  vec3 L2 = normalize(vec3(-0.62, -0.34, 0.70));
  vec3 H2 = normalize(L2 + V);
  float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

  // Refined metallic gray palette matching the Hero name & dark suminagashi background
  vec3 darkVeinBase = vec3(0.105, 0.112, 0.128);
  vec3 steelMid = vec3(0.25, 0.265, 0.295);
  vec3 liquidGray = vec3(0.43, 0.455, 0.495);
  vec3 softChrome = vec3(0.72, 0.75, 0.80);

  vec3 darkVeinColor = darkVeinBase + chromeRefl * (0.14 + 0.18 * fresnel);
  vec3 silverBandColor = mix(steelMid, liquidGray, 0.45 + 0.55 * subTone)
    + chromeRefl * (0.22 + 0.28 * fresnel)
    + softChrome * (spec1 * 0.30 + spec2 * 0.14);

  vec3 finalColor = mix(darkVeinColor, silverBandColor, silverBand);

  float veinEdge = 4.0 * silverBand * (1.0 - silverBand);
  finalColor += softChrome * veinEdge * (0.06 + spec1 * 0.16);

  // Subtle beveled metallic-gray contour rim
  float contourRim = smoothstep(-5.0, -0.5, d) * (1.0 - smoothstep(-0.5, 0.5, d));
  finalColor = mix(finalColor, vec3(0.62, 0.65, 0.70), contourRim * 0.34);

  float drawTip = 4.0 * drawMask * (1.0 - drawMask);
  finalColor += softChrome * drawTip * 0.10;

  finalColor = finalColor / (vec3(1.0) + finalColor * 0.58);

  color = vec4(finalColor, alpha);
}
`;

function makeTitleField(text: string, maxTexSize: number) {
  const displayText = text.toUpperCase();
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) throw new Error('Canvas unavailable');
  mctx.font = `italic 400 ${FONT_SIZE}px "TakashiJapan", sans-serif`;
  const metrics = mctx.measureText(displayText);
  const logicalWidth = Math.max(
    180,
    Math.ceil(metrics.width + PADDING_X * 2)
  );
  const logicalHeight = CANVAS_HEIGHT;

  const scale = Math.min(2.5, maxTexSize / logicalWidth, maxTexSize / logicalHeight);
  const width = Math.round(logicalWidth * scale);
  const height = Math.round(logicalHeight * scale);

  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas unavailable');

  ctx.scale(scale, scale);
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 0.6;
  ctx.lineJoin = 'round';
  ctx.filter = 'blur(1.2px)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `italic 400 ${FONT_SIZE}px "TakashiJapan", sans-serif`;
  ctx.strokeText(displayText, PADDING_X * 0.55, logicalHeight / 2 + 2);
  ctx.fillText(displayText, PADDING_X * 0.55, logicalHeight / 2 + 2);

  const maskPixels = ctx.getImageData(0, 0, width, height).data;
  const totalPixels = width * height;
  const solid = new Uint8Array(totalPixels);
  for (let i = 0; i < totalPixels; i++) {
    solid[i] = maskPixels[i * 4 + 3] >= 128 ? 1 : 0;
  }

  // Strip tiny disconnected brush-splatter specks from the font mask
  const minGlyphArea = Math.round(90 * scale * scale);
  const visited = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  for (let i = 0; i < totalPixels; i++) {
    if (!solid[i] || visited[i]) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;
    while (head < tail) {
      const curr = queue[head++];
      const x = curr % width;
      const y = (curr - x) / width;
      if (x > 0 && solid[curr - 1] && !visited[curr - 1]) {
        visited[curr - 1] = 1;
        queue[tail++] = curr - 1;
      }
      if (x < width - 1 && solid[curr + 1] && !visited[curr + 1]) {
        visited[curr + 1] = 1;
        queue[tail++] = curr + 1;
      }
      if (y > 0 && solid[curr - width] && !visited[curr - width]) {
        visited[curr - width] = 1;
        queue[tail++] = curr - width;
      }
      if (y < height - 1 && solid[curr + width] && !visited[curr + width]) {
        visited[curr + width] = 1;
        queue[tail++] = curr + width;
      }
    }
    if (tail < minGlyphArea) {
      for (let j = 0; j < tail; j++) solid[queue[j]] = 0;
    }
  }

  const distance = new Float32Array(totalPixels);
  distance.fill(1e4);
  const inside = (i: number) => solid[i] === 1;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      if (
        inside(i) !== inside(i - 1) ||
        inside(i) !== inside(i + 1) ||
        inside(i) !== inside(i - width) ||
        inside(i) !== inside(i + width)
      ) {
        distance[i] = 0.5;
      }
    }
  }
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      distance[i] = Math.min(
        distance[i],
        distance[i - 1] + 1,
        distance[i - width] + 1,
        distance[i - width - 1] + Math.SQRT2,
        distance[i - width + 1] + Math.SQRT2
      );
    }
  }
  for (let y = height - 2; y > 0; y--) {
    for (let x = width - 2; x > 0; x--) {
      const i = y * width + x;
      distance[i] = Math.min(
        distance[i],
        distance[i + 1] + 1,
        distance[i + width] + 1,
        distance[i + width + 1] + Math.SQRT2,
        distance[i + width - 1] + Math.SQRT2
      );
    }
  }

  const pixels = new Uint8Array(width * height * 2);
  for (let i = 0; i < distance.length; i++) {
    const encoded = Math.round(
      Math.max(0, Math.min(65535, 32768 + ((inside(i) ? -1 : 1) * distance[i]) / scale * 256))
    );
    pixels[i * 2] = encoded >> 8;
    pixels[i * 2 + 1] = encoded & 255;
  }

  return { width, height, logicalWidth, logicalHeight, pixels };
}

interface SuminagashiTitleProps {
  text: string;
  className?: string;
}

export function SuminagashiTitle({ text, className = 'mb-12' }: SuminagashiTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generation, setGeneration] = useState(0);
  const [aspect, setAspect] = useState(3.2);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    let disposed = false;
    let ready = false;
    let visible = false;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let drawElapsed = 0;
    let logicalW = 400;
    let logicalH = CANVAS_HEIGHT;

    const seedX = Math.random() * 40;
    const seedY = Math.random() * 40;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) drawElapsed = DRAW_DURATION;

    const shaders: WebGLShader[] = [];
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error('Shader compilation failed');
      }
      return shader;
    };

    const program = gl.createProgram();
    if (!program) return;
    try {
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error('Shader linking failed');
      }
    } catch {
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uniforms = {
      time: gl.getUniformLocation(program, 'time'),
      drawIntro: gl.getUniformLocation(program, 'drawIntro'),
      resolution: gl.getUniformLocation(program, 'resolution'),
      canvasDims: gl.getUniformLocation(program, 'canvasDims'),
      seed: gl.getUniformLocation(program, 'seed'),
    };
    gl.uniform1i(gl.getUniformLocation(program, 'lettering'), 0);
    gl.uniform2f(uniforms.seed, seedX, seedY);

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      const w = Math.min(maxTex, Math.max(1, Math.round(bounds.width * dpr)));
      const h = Math.min(maxTex, Math.max(1, Math.round(bounds.height * dpr)));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uniforms.resolution, w, h);
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !ready || !visible || document.hidden || gl.isContextLost()) {
        last = 0;
        return;
      }
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      elapsed += media.matches ? 0 : dt;
      if (media.matches) {
        drawElapsed = DRAW_DURATION;
      } else {
        drawElapsed = Math.min(DRAW_DURATION, drawElapsed + dt);
      }

      const rawDraw = Math.min(1, drawElapsed / DRAW_DURATION);
      const drawProgress =
        rawDraw >= 1
          ? 1
          : rawDraw * (2 - rawDraw) * 0.45 + rawDraw * rawDraw * (3 - 2 * rawDraw) * 0.55;

      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform1f(uniforms.drawIntro, drawProgress);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      canvas.dataset.ready = 'true';

      if (!media.matches) {
        frame = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!frame && ready && visible && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(canvas);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
          visible = true;
          wake();
        } else if (!entry.isIntersecting) {
          visible = false;
          cancelAnimationFrame(frame);
          frame = 0;
          last = 0;
          if (!media.matches) drawElapsed = 0;
        }
      },
      { threshold: [0, 0.1] }
    );
    observer.observe(container);

    const onMotion = () => {
      if (media.matches) drawElapsed = DRAW_DURATION;
      wake();
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      delete canvas.dataset.ready;
    };
    const onRestored = () => setGeneration((g) => g + 1);

    let builtWithTakashi = false;

    const initMesh = () => {
      if (disposed || gl.isContextLost()) return;
      builtWithTakashi = isTakashiActiveInCanvas();
      const field = makeTitleField(text, gl.getParameter(gl.MAX_TEXTURE_SIZE));
      logicalW = field.logicalWidth;
      logicalH = field.logicalHeight;
      setAspect(logicalW / logicalH);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RG8,
        field.width,
        field.height,
        0,
        gl.RG,
        gl.UNSIGNED_BYTE,
        field.pixels
      );
      gl.uniform2f(uniforms.canvasDims, logicalW, logicalH);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      ready = true;
      canvas.dataset.ready = 'true';
      requestAnimationFrame(() => {
        if (disposed) return;
        resize();
        wake();
      });
    };

    const onFontsLoadingDone = () => {
      if (!builtWithTakashi && isTakashiActiveInCanvas()) {
        initMesh();
      }
    };

    if ('fonts' in document && typeof document.fonts.addEventListener === 'function') {
      document.fonts.addEventListener('loadingdone', onFontsLoadingDone);
    }

    void ensureTakashiFont()
      .then(initMesh)
      .catch(initMesh);

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', wake);
    media.addEventListener('change', onMotion);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      if ('fonts' in document && typeof document.fonts.removeEventListener === 'function') {
        document.fonts.removeEventListener('loadingdone', onFontsLoadingDone);
      }
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', wake);
      media.removeEventListener('change', onMotion);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach((s) => gl.deleteShader(s));
    };
  }, [text, generation]);

  return (
    <div ref={containerRef} className={`suminagashi-title-wrap ${className}`.trim()}>
      <h2 className="suminagashi-title-fallback">{text}</h2>
      <div
        className="suminagashi-title-stage"
        style={
          {
            aspectRatio: `${aspect}`,
            '--title-aspect': `${aspect}`,
          } as CSSProperties
        }
      >
        <canvas
          ref={canvasRef}
          className="suminagashi-title-canvas"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
