import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import photoSrc from '../../assets/iago-photo.png';
import drawingSrc from '../../assets/iago-drawing.png';
import { portraitMorphBridge } from '../background/heroBridge';

const MORPH_DURATION = 2.2; // calm viscous melt-into-background + detach-from-background duration

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform sampler2D u_photo;
uniform sampler2D u_drawing;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_seed;
uniform float u_inverted;     // 0.0 = photo base (hover shows drawing), 1.0 = drawing base (hover shows photo)
uniform float u_morphActive;  // 0.0 = idle, 1.0 = swapping between photo <-> drawing through liquid background
uniform float u_morphT;       // 0.0..1.0 swap timeline (0..0.5 melt into bg, 0.5..1.0 detach new from bg)
uniform float u_morphTarget;  // 0.0 = morphing toward photo, 1.0 = morphing toward drawing
uniform vec3 u_trail[8];      // xy: uv position, z: strength (0..1) for fluid hover brush trail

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

// Matching dark-studio chrome reflection environment (same palette as background & Hero)
float studioEnvBand(vec3 R, float phaseShift) {
  float curve = R.y * 1.65 + sin(R.x * 1.45 + R.z * 0.90 + phaseShift) * 0.30;
  float primarySoftbox = pow(smoothstep(0.28, 0.92, sin(curve * 1.45 + 0.35) * 0.5 + 0.5), 2.6);
  float secondarySoftbox = pow(smoothstep(0.42, 0.96, cos(R.x * 1.75 - R.y * 1.55 + phaseShift * 0.6) * 0.5 + 0.5), 3.2);
  float studioWrap = pow(smoothstep(-0.35, 0.92, R.y * 0.60 + R.x * 0.35 + 0.18), 2.2) * 0.28;
  float keySheen = pow(max(dot(R, normalize(vec3(0.42, 0.66, 0.62))), 0.0), 26.0) * 0.92;
  float rimSheen = pow(max(dot(R, normalize(vec3(-0.56, -0.34, 0.75))), 0.0), 16.0) * 0.48;
  return studioWrap + primarySoftbox * 0.68 + secondarySoftbox * 0.46 + keySheen + rimSheen;
}

// Suminagashi marbling flow field used during morph & liquid brush edge
vec3 portraitSuminagashi(vec2 uv, out vec2 flowWarp) {
  float aspect = u_resolution.x / max(1.0, u_resolution.y);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 w = p;

  float t = u_time * 0.10;
  vec2 driftA = vec2(sin(t * 0.6 + u_seed.x) * 0.25 + t * 0.08, cos(t * 0.5 + u_seed.y) * 0.25);
  vec2 driftB = vec2(cos(t * 0.45 - u_seed.y) * 0.22, sin(t * 0.55 + u_seed.x) * 0.22 - t * 0.06);

  vec2 b1 = vec2(
    snoise(w * 1.35 + u_seed + driftA),
    snoise(w * 1.35 + u_seed + vec2(5.7, 2.3) + driftB)
  );
  w += b1 * 0.22;

  // Two gentle opposing swirls so the liquid metal visibly curls during melt & detach
  vec2 c1 = vec2(-0.18, 0.12);
  vec2 d1 = w - c1;
  float th1 = 1.35 * exp(-dot(d1, d1) / 0.22);
  w = c1 + mat2(cos(th1), -sin(th1), sin(th1), cos(th1)) * d1;

  vec2 c2 = vec2(0.20, -0.14);
  vec2 d2 = w - c2;
  float th2 = -1.25 * exp(-dot(d2, d2) / 0.24);
  w = c2 + mat2(cos(th2), -sin(th2), sin(th2), cos(th2)) * d2;

  flowWarp = w - p;

  float r0 = length(w - vec2(-0.22, 0.16));
  float r1 = length(w - vec2(0.24, -0.10)) + 0.14;
  float r2 = length(w - vec2(0.0, -0.32)) + 0.24;
  float ringDist = smin(smin(r0, r1, 0.34), r2, 0.36);

  float phase = ringDist * 14.5;
  float bandWave = sin(phase) + 0.16 * sin(phase * 2.0 + 0.5);
  float inkBand = smoothstep(-0.22, 0.42, bandWave);
  float subTone = 0.5 + 0.5 * cos(phase * 0.5 + 0.35);

  return vec3(bandWave, inkBand, subTone);
}

vec4 samplePortrait(float isDrawing, vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  // Flip Y for HTML image coordinates (top = 0, bottom = 1)
  vec2 texUV = vec2(uv.x, 1.0 - uv.y);
  vec4 tex = isDrawing > 0.5 ? texture(u_drawing, texUV) : texture(u_photo, texUV);
  // Subtle bottom fade so the waist integrates cleanly into the dark background with no hard cut line
  float bottomFade = smoothstep(0.0, 0.09, uv.y);
  tex.a *= bottomFade;
  return tex;
}

vec3 shadeLiquidMetal(vec2 uv, vec3 sumi, float lumHint) {
  float bandWave = sumi.x;
  float inkBand = sumi.y;
  float subTone = sumi.z;

  // Approximate surface slope from the marbling & portrait luminance contour
  float eps = 0.008;
  vec2 dummy;
  float bX = portraitSuminagashi(uv + vec2(eps, 0.0), dummy).x;
  float bY = portraitSuminagashi(uv + vec2(0.0, eps), dummy).x;
  vec3 N = normalize(vec3((bandWave - bX) * 1.15, (bandWave - bY) * 1.15, 0.42));
  vec3 V = normalize(vec3(-(uv - 0.5) * 0.35, 1.0));
  vec3 R = reflect(-V, N);

  float envR = studioEnvBand(R, 0.024);
  float envG = studioEnvBand(R, 0.0);
  float envB = studioEnvBand(R, -0.030);
  vec3 chromeRefl = vec3(envR * 0.96, envG * 0.99, envB * 1.05);

  float NoV = max(dot(N, V), 0.0);
  float fresnel = 0.18 + 0.82 * pow(1.0 - NoV, 2.8);

  vec3 L1 = normalize(vec3(0.48, 0.70, 0.66));
  float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 40.0);

  vec3 darkBase = vec3(0.055, 0.060, 0.072);
  vec3 grayMetal = mix(vec3(0.16, 0.172, 0.198), vec3(0.36, 0.385, 0.43), 0.35 + 0.45 * subTone + 0.20 * lumHint);
  vec3 rim = vec3(0.76, 0.80, 0.86);

  vec3 darkChannel = darkBase + chromeRefl * (0.08 + 0.10 * fresnel);
  vec3 metalRibbon = grayMetal + chromeRefl * (0.28 + 0.38 * fresnel) + rim * spec1 * 0.42;

  vec3 col = mix(darkChannel, metalRibbon, inkBand);
  float edge = 4.0 * inkBand * (1.0 - inkBand);
  col += rim * edge * (0.09 + spec1 * 0.24);
  return col / (vec3(1.0) + col * 0.52);
}

void main() {
  vec2 flowWarp;
  vec3 sumi = portraitSuminagashi(v_uv, flowWarp);
  float aspect = u_resolution.x / max(1.0, u_resolution.y);

  // --- CASE 1: ACTIVE LIQUID INVERSION MORPH (same logic as Hero: melt into background -> detach new image!) ---
  if (u_morphActive > 0.5) {
    float fromIsDrawing = 1.0 - u_morphTarget;
    float toIsDrawing = u_morphTarget;

    if (u_morphT < 0.5) {
      // Phase 1 (0.0 -> 0.5): current image transforms into dark liquid suminagashi and blends into the background
      float melt = smoothstep(0.0, 0.5, u_morphT);
      float meltPow = pow(melt, 1.45);

      // Pull & swirl image gently outward into the background's suminagashi flow
      vec2 centerOffset = v_uv - vec2(0.5, 0.48);
      vec2 warpedUV = v_uv + flowWarp * (meltPow * 0.22) - centerOffset * (meltPow * 0.08);
      vec4 src = samplePortrait(fromIsDrawing, warpedUV);
      if (src.a < 0.002) { fragColor = vec4(0.0); return; }

      // Transform colors into matching dark metallic suminagashi liquid before dissolving into the background
      float lum = dot(src.rgb, vec3(0.299, 0.587, 0.114));
      vec3 liquidCol = shadeLiquidMetal(v_uv, sumi, lum);
      float metalize = smoothstep(0.06, 0.62, melt);
      vec3 col = mix(src.rgb, liquidCol, metalize);

      // Erode along the thick suminagashi bands so it literally dissolves into the background's ribbons
      float strandField = (sumi.x * 0.5 + 0.5) * 0.72 + (1.0 - length(centerOffset) * 0.55) * 0.28;
      float dissolveCut = mix(-0.18, 1.18, smoothstep(0.18, 1.0, melt));
      float dissolveMask = smoothstep(dissolveCut - 0.16, dissolveCut + 0.16, strandField);

      // Metallic meniscus sheen right along the dissolving edge
      float edgeSheen = 4.0 * dissolveMask * (1.0 - dissolveMask);
      col += vec3(0.68, 0.72, 0.78) * edgeSheen * 0.25;

      float alpha = src.a * dissolveMask * (1.0 - smoothstep(0.86, 1.0, melt));
      fragColor = vec4(col, alpha);
      return;
    } else {
      // Phase 2 (0.5 -> 1.0): target image gathers from the background's liquid suminagashi & detaches cleanly!
      float form = smoothstep(0.5, 1.0, u_morphT);
      float unformed = 1.0 - form;
      float unformedPow = pow(unformed, 1.5);

      // Condense inward & untwist out of the background's suminagashi swirls
      vec2 centerOffset = v_uv - vec2(0.5, 0.48);
      vec2 warpedUV = v_uv + flowWarp * (unformedPow * 0.22) - centerOffset * (unformedPow * 0.08);
      vec4 dst = samplePortrait(toIsDrawing, warpedUV);
      if (dst.a < 0.002) { fragColor = vec4(0.0); return; }

      float lum = dot(dst.rgb, vec3(0.299, 0.587, 0.114));
      vec3 liquidCol = shadeLiquidMetal(v_uv, sumi, lum);

      // Emerge first along the thick suminagashi metallic ribbons, then fuse into the complete portrait
      float strandField = (sumi.x * 0.5 + 0.5) * 0.72 + (1.0 - length(centerOffset) * 0.55) * 0.28;
      float emergeCut = mix(1.18, -0.18, smoothstep(0.0, 0.76, form));
      float emergeMask = smoothstep(emergeCut - 0.16, emergeCut + 0.16, strandField);

      // Start as sculpted dark liquid metal matching the background, then detach & reveal crisp full artwork
      float colorReveal = smoothstep(0.32, 0.96, form);
      vec3 col = mix(liquidCol, dst.rgb, colorReveal);

      float edgeSheen = 4.0 * emergeMask * (1.0 - emergeMask);
      col += vec3(0.72, 0.76, 0.82) * edgeSheen * 0.24 * (1.0 - colorReveal * 0.6);

      float alpha = dst.a * emergeMask * smoothstep(0.0, 0.18, form);
      fragColor = vec4(col, alpha);
      return;
    }
  }

  // --- CASE 2: NORMAL / INVERTED IDLE + FLUID MOUSE HOVER BRUSH REVEAL ---
  vec4 baseTex = samplePortrait(u_inverted, v_uv);
  vec4 revealTex = samplePortrait(1.0 - u_inverted, v_uv);

  // Build smooth organic liquid-ink hover reveal mask from active pointer + silky fading trail
  float brushField = 0.0;
  for (int i = 0; i < 8; i++) {
    vec3 pt = u_trail[i];
    if (pt.z < 0.002) continue;
    vec2 d = (v_uv - pt.xy) * vec2(aspect, 1.0);
    // Subtle organic suminagashi distortion on the brush edge so it feels liquid, not a rigid circle
    vec2 warpedD = d + flowWarp * 0.045;
    float radius = mix(0.11, 0.20, pt.z);
    float dist = length(warpedD) / max(0.01, radius);
    float blob = smoothstep(1.18, 0.28, dist) * pt.z;
    brushField = max(brushField, blob);
  }

  float revealMask = smoothstep(0.12, 0.72, brushField);
  float brushRim = 4.0 * revealMask * (1.0 - revealMask);

  // Blend base & revealed image smoothly using premultiplied-safe mixing
  float outAlpha = mix(baseTex.a, revealTex.a, revealMask);
  if (outAlpha < 0.002) { fragColor = vec4(0.0); return; }

  vec3 baseRGB = baseTex.a > 0.002 ? baseTex.rgb : revealTex.rgb;
  vec3 revealRGB = revealTex.a > 0.002 ? revealTex.rgb : baseTex.rgb;
  vec3 col = mix(baseRGB, revealRGB, revealMask);

  // Delicate non-luminous dark-metallic ink contour right along the fluid hover edge
  vec3 edgeMetal = shadeLiquidMetal(v_uv, sumi, 0.5);
  col = mix(col, edgeMetal, brushRim * 0.32);

  fragColor = vec4(col, outAlpha);
}
`;

interface TrailPoint {
  x: number;
  y: number;
  strength: number;
}

export function LiquidPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inverted, setInverted] = useState(false);
  const [morphing, setMorphing] = useState(false);
  const [ready, setReady] = useState(false);

  // Mutable animation state read by the 60fps WebGL loop (zero React re-renders per frame)
  const animStateRef = useRef({
    inverted: false,
    morphActive: false,
    morphT: 0,
    morphTarget: 0,
    pointerInside: false,
    pointerX: 0.5,
    pointerY: 0.5,
    smoothX: 0.5,
    smoothY: 0.5,
    trail: Array.from({ length: 8 }, (): TrailPoint => ({ x: 0.5, y: 0.5, strength: 0 })),
    trailTimer: 0,
  });

  const handleInvertToggle = () => {
    const st = animStateRef.current;
    if (st.morphActive) return;

    const nextInverted = !st.inverted;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      st.inverted = nextInverted;
      setInverted(nextInverted);
      return;
    }

    st.morphActive = true;
    st.morphT = 0;
    st.morphTarget = nextInverted ? 1 : 0;
    // Clear hover trail cleanly during full-body liquid swap
    for (const pt of st.trail) pt.strength = 0;
    setMorphing(true);
  };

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
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let elapsed = 0;
    let loadedCount = 0;

    const seedX = Math.random() * 40;
    const seedY = Math.random() * 40;
    const shaders: WebGLShader[] = [];

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader compilation failed');
      }
      return shader;
    };

    const program = gl.createProgram();
    if (!program) return;
    try {
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) ?? 'Shader link failed');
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
    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const createImageTexture = (unit: number) => {
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );
      return tex;
    };

    const photoTex = createImageTexture(0);
    const drawingTex = createImageTexture(1);

    const uniforms = {
      photo: gl.getUniformLocation(program, 'u_photo'),
      drawing: gl.getUniformLocation(program, 'u_drawing'),
      time: gl.getUniformLocation(program, 'u_time'),
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      seed: gl.getUniformLocation(program, 'u_seed'),
      inverted: gl.getUniformLocation(program, 'u_inverted'),
      morphActive: gl.getUniformLocation(program, 'u_morphActive'),
      morphT: gl.getUniformLocation(program, 'u_morphT'),
      morphTarget: gl.getUniformLocation(program, 'u_morphTarget'),
      trail: gl.getUniformLocation(program, 'u_trail[0]'),
    };

    gl.uniform1i(uniforms.photo, 0);
    gl.uniform1i(uniforms.drawing, 1);
    gl.uniform2f(uniforms.seed, seedX, seedY);

    const trailFlat = new Float32Array(8 * 3);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    };

    const syncBackgroundBridge = (strength: number) => {
      if (strength < 0.002) {
        portraitMorphBridge.strength = 0;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const minDim = Math.max(1, Math.min(vw, vh));
      portraitMorphBridge.cx = (rect.left + rect.width * 0.5 - vw * 0.5) / minDim;
      portraitMorphBridge.cy = -(rect.top + rect.height * 0.5 - vh * 0.5) / minDim;
      portraitMorphBridge.radius = (Math.max(rect.width, rect.height) * 0.45) / minDim;
      portraitMorphBridge.strength = strength;
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !visible || document.hidden || gl.isContextLost() || loadedCount < 2) {
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;
      elapsed += dt;

      const st = animStateRef.current;

      // Advance full-body liquid morph when Invert button was pressed
      if (st.morphActive) {
        st.morphT = Math.min(1, st.morphT + dt / MORPH_DURATION);
        // Smooth bell driving the background swirl ONLY during the swap
        syncBackgroundBridge(Math.sin(st.morphT * Math.PI));

        if (st.morphT >= 1) {
          st.morphActive = false;
          st.morphT = 0;
          st.inverted = st.morphTarget > 0.5;
          syncBackgroundBridge(0);
          setInverted(st.inverted);
          setMorphing(false);
        }
      } else {
        syncBackgroundBridge(0);

        // Smooth fluid hover brush + organic fading trail
        const followEase = 1 - Math.exp(-dt * 12);
        st.smoothX += (st.pointerX - st.smoothX) * followEase;
        st.smoothY += (st.pointerY - st.smoothY) * followEase;

        const lead = st.trail[0];
        lead.x = st.smoothX;
        lead.y = st.smoothY;
        const targetLead = st.pointerInside ? 1 : 0;
        lead.strength += (targetLead - lead.strength) * (1 - Math.exp(-dt * (st.pointerInside ? 9 : 4.2)));

        // Shift trail softly behind the cursor so sweeping reveals a smooth ink-brush wake
        st.trailTimer += dt;
        if (st.trailTimer >= 0.045) {
          st.trailTimer = 0;
          for (let i = st.trail.length - 1; i >= 1; i--) {
            st.trail[i].x = st.trail[i - 1].x;
            st.trail[i].y = st.trail[i - 1].y;
            st.trail[i].strength = st.trail[i - 1].strength * 0.88;
          }
        }
        for (let i = 1; i < st.trail.length; i++) {
          st.trail[i].strength *= Math.exp(-dt * 2.2);
          if (st.trail[i].strength < 0.002) st.trail[i].strength = 0;
        }
      }

      for (let i = 0; i < 8; i++) {
        trailFlat[i * 3] = st.trail[i].x;
        trailFlat[i * 3 + 1] = st.trail[i].y;
        trailFlat[i * 3 + 2] = st.trail[i].strength;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform1f(uniforms.inverted, st.inverted ? 1 : 0);
      gl.uniform1f(uniforms.morphActive, st.morphActive ? 1 : 0);
      gl.uniform1f(uniforms.morphT, st.morphT);
      gl.uniform1f(uniforms.morphTarget, st.morphTarget);
      gl.uniform3fv(uniforms.trail, trailFlat);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!disposed && !frame && visible && !document.hidden && loadedCount >= 2) {
        frame = requestAnimationFrame(draw);
      }
    };

    const uploadImage = (src: string, unit: number, tex: WebGLTexture | null) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (disposed || gl.isContextLost() || !tex) return;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        loadedCount += 1;
        if (loadedCount >= 2) {
          setReady(true);
          resize();
          wake();
        }
      };
      img.src = src;
    };

    uploadImage(photoSrc, 0, photoTex);
    uploadImage(drawingSrc, 1, drawingTex);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      wake();
    });
    resizeObserver.observe(canvas);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        resize();
        wake();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
        portraitMorphBridge.strength = 0;
      }
    });
    observer.observe(container);

    const onVisibility = () => wake();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      disposed = true;
      portraitMorphBridge.strength = 0;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      gl.deleteTexture(photoTex);
      gl.deleteTexture(drawingTex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach((s) => gl.deleteShader(s));
    };
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const st = animStateRef.current;
    st.pointerX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    st.pointerY = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
    st.pointerInside = true;
  };

  return (
    <div ref={containerRef} className="relative flex flex-col items-center justify-end h-full">
      <div
        className="relative w-full max-w-[360px] mx-auto aspect-[875/1024] select-none cursor-crosshair"
        onPointerEnter={(e) => updatePointer(e.clientX, e.clientY)}
        onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
        onPointerLeave={() => {
          animStateRef.current.pointerInside = false;
        }}
      >
        {/* Accessible static fallback while WebGL textures initialize */}
        {!ready && (
          <img
            src={inverted ? drawingSrc : photoSrc}
            alt="Iago Oliveira"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />
        )}

        <canvas
          ref={canvasRef}
          className={`block w-full h-full transition-opacity duration-500 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
          role="img"
          aria-label={
            inverted
              ? 'Ilustração de Iago Oliveira — passe o mouse para revelar a foto'
              : 'Foto de Iago Oliveira — passe o mouse para revelar o desenho'
          }
        />
      </div>

      {/* Icon-only forged dark-metal inversion toggle button matching the suminagashi aesthetic */}
      <button
        type="button"
        onClick={handleInvertToggle}
        disabled={morphing}
        className="suminagashi-chip mt-3 inline-flex items-center justify-center p-2.5 rounded-lg text-zinc-300 hover:text-zinc-100 hover:border-[#9aa6bc]/40 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-wait"
        aria-pressed={inverted}
        aria-label={inverted ? 'Inverter para foto' : 'Inverter para desenho'}
        title={inverted ? 'Inverter para foto' : 'Inverter para desenho'}
      >
        <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
