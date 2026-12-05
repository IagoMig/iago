import { useEffect, useRef, useState } from 'react';
import { ensureTakashiFont, isTakashiActiveInCanvas } from '../../utils/loadTakashiFont';
import { heroMaterialBridge, portraitMorphBridge } from './heroBridge';

const LETTER_W = 840;
const LETTER_H = 420;
const INTRO_DURATION = 2.35;

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 u_resolution;
uniform vec2 u_seed;
uniform vec2 u_driftA;
uniform vec2 u_driftB;
uniform float u_intro;        // 0..1 progressive calligraphic ink drawing reveal on load
uniform vec2 u_drawDir;       // unit direction along which the suminagashi draws across the canvas
uniform sampler2D u_lettering;// RG8 chamfer distance field for IAGO OLIVEIRA
uniform float u_letterReady;  // 1.0 once lettering SDF texture is uploaded
uniform vec4 u_heroBox;       // xy: center of .mercury-art in p-space, zw: halfWidth, halfHeight
uniform float u_heroProgress; // 0..1 scroll-driven formation progress
uniform float u_heroVisible;  // 1.0 while Hero stage is in viewport, 0.0 below Hero
uniform vec2 u_glyphCenters[12]; // exact 840x420 centers for I,A,G,O,O,L,I,V,E,I,R,A
uniform vec4 u_portraitMorph; // xy: center in p-space, z: radius, w: transient morph strength (0 when idle)
uniform vec4 u_drops[4];      // xy: floating ink-drop center, z: ring scale, w: ring phase offset
uniform vec4 u_swirls[3];     // xy: laminar eddy center, z: radius, w: rotation angle

// Smooth 2D Simplex Noise (Ashima / Gustavson)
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

float smax(float a, float b, float k) {
  if (k <= 0.001) return max(a, b);
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(a, b, h) + k * h * (1.0 - h);
}

// High-precision chamfer SDF lookup for IAGO OLIVEIRA
float glyphDistanceRaw(vec2 lp) {
  vec2 clamped = clamp(lp, vec2(1.0), vec2(839.0, 419.0));
  vec2 encoded = texture(u_lettering, clamped / vec2(840.0, 420.0)).rg;
  float d = (dot(encoded, vec2(65280.0, 255.0)) - 32768.0) / 256.0;
  // Smoothly extend distance outside the texture box so edges never clamp flat
  vec2 overflow = abs(lp - clamped);
  return d + length(overflow);
}

float sampleLettersSDF(vec2 lp) {
  float e = 1.35;
  float d = glyphDistanceRaw(lp) * 0.25;
  d += (glyphDistanceRaw(lp + vec2(e, 0.0)) + glyphDistanceRaw(lp - vec2(e, 0.0))
      + glyphDistanceRaw(lp + vec2(0.0, e)) + glyphDistanceRaw(lp - vec2(0.0, e))) * 0.125;
  d += (glyphDistanceRaw(lp + vec2(e, e)) + glyphDistanceRaw(lp - vec2(e, e))
      + glyphDistanceRaw(lp + vec2(e, -e)) + glyphDistanceRaw(lp + vec2(-e, e))) * 0.0625;
  return d - 0.15;
}

// Convert background p-space coordinate into 840x420 lettering space
vec2 pToLetterSpace(vec2 p) {
  vec2 span = max(u_heroBox.zw, vec2(0.05, 0.025));
  vec2 local = (p - u_heroBox.xy) / (span * 2.0) + 0.5;
  return vec2(local.x * 840.0, (1.0 - local.y) * 420.0);
}

// Convert 840x420 lettering space delta into background p-space delta
vec2 letterToPSpace(vec2 lp) {
  vec2 span = max(u_heroBox.zw, vec2(0.05, 0.025));
  vec2 local = vec2(lp.x / 840.0, 1.0 - lp.y / 420.0);
  return u_heroBox.xy + (local - 0.5) * (span * 2.0);
}

// Per-letter staggered scroll progress for each individual glyph k in 0..11
// Fully reversible: scrolling up returns every letter individually back into liquid inside the background
float glyphProgress(int k) {
  float startK = (float(k) / 11.0) * 0.52;
  return smoothstep(startK, startK + 0.40, u_heroProgress);
}

// Evaluates the suminagashi background field with localized per-letter material donation
// Returns: bgBandWave, bgSubTone, drawMask, plus outputs warped flow vector (w - p)
vec3 evalBackgroundSuminagashi(
  vec2 p,
  vec2 halfExtent,
  float heroActive,
  out vec2 outFlowWarp,
  out float outDepletion,
  out float outDip
) {
  vec2 w = p;
  outDepletion = 0.0;
  outDip = 0.0;

  // Hero-only localized per-letter material donation:
  // Each letter individually draws metal from the suminagashi band directly behind it, then heals back to normal!
  if (heroActive > 0.002) {
    vec2 lp = pToLetterSpace(p);
    if (lp.x > -320.0 && lp.x < 1160.0 && lp.y > -300.0 && lp.y < 720.0) {
      vec2 span = max(u_heroBox.zw, vec2(0.10, 0.05));
      float pxToP = (span.x * 2.0) / 840.0;
      float sumDepletion = 0.0;

      for (int k = 0; k < 12; k++) {
        float tK = glyphProgress(k);
        // Active donation bell per letter: 0 before forming, peaks mid-formation, heals cleanly back to 0 once forged
        float donateK = sin(clamp(tK / 0.92, 0.0, 1.0) * 3.14159265) * heroActive;
        if (donateK < 0.003) continue;

        vec2 gCenterP = letterToPSpace(u_glyphCenters[k]);
        vec2 rel = p - gCenterP;
        float glyphR = max(0.055, 68.0 * pxToP);
        float dNorm = length(rel) / glyphR;

        if (dNorm >= 3.2) continue;

        // C1-smooth zero-derivative window guarantees zero circular seam rings at dNorm = 3.2
        float smoothCut = smoothstep(3.2, 1.8, dNorm);
        float pullEnv = exp(-dNorm * dNorm * 0.52) * smoothCut;
        float feedRing = dNorm * exp(-dNorm * dNorm * 0.46) * smoothCut;
        vec2 outDir = rel / (length(rel) + 0.008);
        vec2 swirlDir = vec2(-outDir.y, outDir.x);

        // Locally pull the background's silver ribbon inward into THIS specific letter
        w += outDir * (feedRing * 0.17 + pullEnv * 0.085) * donateK;
        w += swirlDir * (pullEnv * 0.11 * (mod(float(k), 2.0) > 0.5 ? 1.0 : -1.0)) * donateK;

        // Smooth C-infinity accumulation across overlapping letters (zero intersection creases)
        sumDepletion += smoothstep(2.4, 0.25, dNorm) * smoothCut * donateK * 0.78;
        outDip -= pullEnv * donateK * 0.16;
      }

      outDepletion = 1.0 - exp(-sumDepletion * 1.35);
    }
  }

  // Transient fluid swirl strictly during About portrait inversion click (0 when idle, C1-smooth zero seams)
  if (u_portraitMorph.w > 0.002) {
    vec2 prel = p - u_portraitMorph.xy;
    float prad = max(0.10, u_portraitMorph.z);
    float pd = length(prel) / prad;
    if (pd < 2.8) {
      float pCut = smoothstep(2.8, 1.3, pd);
      float pEnv = exp(-pd * pd * 0.55) * pCut;
      float pFeed = pd * exp(-pd * pd * 0.48) * pCut;
      vec2 pOut = prel / (length(prel) + 0.01);
      vec2 pSwirl = vec2(-pOut.y, pOut.x);
      float pStr = u_portraitMorph.w;

      w += pOut * (pFeed * 0.22 + pEnv * 0.10) * pStr;
      w += pSwirl * (pEnv * 0.24) * pStr;
      outDip -= pEnv * pStr * 0.14;
    }
  }

  // 1. Laminar water drift
  vec2 breeze1 = vec2(
    snoise(w * 0.46 + u_seed + u_driftA),
    snoise(w * 0.46 + u_seed + vec2(5.7, 2.3) + u_driftB)
  );
  w += breeze1 * 0.25;

  // 2. Three incompressible rotational marbling swirls
  for (int i = 0; i < 3; i++) {
    vec4 sw = u_swirls[i];
    vec2 d = w - sw.xy;
    float r2 = sw.z * sw.z;
    float theta = sw.w * exp(-dot(d, d) / r2);
    float c = cos(theta);
    float s = sin(theta);
    w = sw.xy + mat2(c, -s, s, c) * d;
  }

  vec2 breeze2 = vec2(
    snoise(w * 0.34 + u_seed + vec2(11.3, 4.1) - u_driftB * 0.65),
    snoise(w * 0.34 + u_seed + vec2(2.9, 9.4) + u_driftA * 0.55)
  );
  w += breeze2 * 0.16;

  outFlowWarp = w - p;

  // 3. Four smooth-min merged concentric suminagashi ink drops
  float d0 = length(w - u_drops[0].xy) * u_drops[0].z + u_drops[0].w;
  float d1 = length(w - u_drops[1].xy) * u_drops[1].z + u_drops[1].w;
  float d2 = length(w - u_drops[2].xy) * u_drops[2].z + u_drops[2].w;
  float d3 = length(w - u_drops[3].xy) * u_drops[3].z + u_drops[3].w;

  float ringDist = smin(smin(d0, d1, 0.44), smin(d2, d3, 0.44), 0.46);

  float phase = ringDist * 11.4;
  float bandWave = sin(phase) + sin(phase * 2.0 + 0.5) * 0.16;
  float subTone = 0.5 + 0.5 * cos(phase * 0.5 + 0.35);

  // Progressive calligraphic reveal on page load
  float drawMask = 1.0;
  if (u_intro < 0.999) {
    vec2 dirSign = vec2(u_drawDir.x >= 0.0 ? 1.0 : -1.0, u_drawDir.y >= 0.0 ? 1.0 : -1.0);
    vec2 startCorner = -dirSign * halfExtent;
    vec2 endCorner = dirSign * halfExtent;
    float spanLen = max(0.001, dot(endCorner - startCorner, u_drawDir));
    float baseProgress = dot(p - startCorner, u_drawDir) / spanLen;

    float bandStagger =
      0.13 * sin(phase * 0.5 + 0.4) +
      0.08 * sin(phase * 0.25 + 1.35) +
      0.09 * sin(dot(w, vec2(2.2, -1.8)) + u_seed.x);
    float drawCoord = baseProgress + dot(outFlowWarp, u_drawDir) * 0.38 + bandStagger;

    float front = mix(-0.42, 1.72, u_intro);
    drawMask = smoothstep(front, front - 0.24, drawCoord);
    drawMask = mix(drawMask, 1.0, smoothstep(0.95, 1.0, u_intro));
  }

  return vec3(bandWave, subTone, drawMask);
}

// Evaluates the unified liquid-metal field where each letter individually forms from & melts back into the background
// Returns: vec4(unifiedInkMask, unifiedHeight, subTone, letterPureMask)
vec4 evalUnifiedLiquid(
  vec2 p,
  vec2 halfExtent,
  out float outLetterD,
  out float outBgInkHealed,
  out float outDrawMask,
  out float outLocalForm,
  out float outLocalDetach
) {
  float heroActive = u_heroVisible * u_letterReady * smoothstep(0.001, 0.02, u_heroProgress);

  vec2 flowWarp;
  float depletion;
  float dip;
  vec3 bg = evalBackgroundSuminagashi(p, halfExtent, heroActive, flowWarp, depletion, dip);

  float bandWave = bg.x;
  float subTone = bg.y;
  float drawMask = bg.z;
  outDrawMask = drawMask;

  float bgInkNormal = smoothstep(-0.20, 0.44, bandWave) * drawMask;
  float bgDomeNormal = smoothstep(-0.85, 0.92, bandWave);
  outBgInkHealed = bgInkNormal;
  outLetterD = 100.0;
  outLocalForm = 0.0;
  outLocalDetach = 0.0;

  if (heroActive < 0.002) {
    float height = (bgInkNormal * 0.58 + bgDomeNormal * 0.42) * drawMask;
    return vec4(bgInkNormal, height, subTone, 0.0);
  }

  // Convert pixel to 840x420 lettering space
  vec2 lp = pToLetterSpace(p);
  if (lp.x < -320.0 || lp.x > 1160.0 || lp.y < -300.0 || lp.y > 720.0) {
    float height = (bgInkNormal * 0.58 + bgDomeNormal * 0.42) * drawMask;
    return vec4(bgInkNormal, height, subTone, 0.0);
  }

  // Smooth per-letter ownership via Gaussian softmin over all 12 glyph centroids (zero Voronoi seams!)
  float totalW = 0.0;
  float weightedForm = 0.0;
  vec2 localGatherOffset = vec2(0.0);

  for (int k = 0; k < 12; k++) {
    vec2 gc = u_glyphCenters[k];
    vec2 diff = lp - gc;
    vec2 scaled = diff * vec2(1.0, 0.72);
    float wgt = exp(-dot(scaled, scaled) / (44.0 * 44.0));
    float tK = glyphProgress(k);

    totalW += wgt;
    weightedForm += wgt * tK;
    // Each letter draws its metal gently inward toward its own glyph center as it transforms
    float unformedK = 1.0 - tK;
    localGatherOffset += wgt * diff * (pow(unformedK, 1.5) * 0.11);
  }

  float localForm = totalW > 0.0001 ? weightedForm / totalW : 0.0;
  vec2 gatherOffset = totalW > 0.0001 ? localGatherOffset / totalW : vec2(0.0);
  float localDetach = smoothstep(0.62, 0.95, localForm);
  float unformed = 1.0 - localForm;

  outLocalForm = localForm;
  outLocalDetach = localDetach;

  if (localForm < 0.002) {
    float bgDonatedIdle = bandWave - depletion * 1.05;
    float inkIdle = smoothstep(-0.20, 0.44, bgDonatedIdle) * drawMask;
    float domeIdle = smoothstep(-0.85, 0.92, bgDonatedIdle);
    float heightIdle = (inkIdle * 0.58 + domeIdle * 0.42 + dip) * drawMask;
    return vec4(inkIdle, heightIdle, subTone, 0.0);
  }

  // Morph each individual letter cleanly out of the local suminagashi flow (clamped tightly to prevent stray specks)
  vec2 q = lp - gatherOffset;
  q += flowWarp * pow(unformed, 1.6) * 28.0;
  q += vec2(sin(q.y * 0.038 + u_driftA.x * 80.0), cos(q.x * 0.026 - u_driftB.y * 80.0)) * mix(1.4, 0.35, localForm);

  float rawD = sampleLettersSDF(lp);
  float warpedD = sampleLettersSDF(q);
  float letterD = max(warpedD, rawD - mix(16.0, 0.0, localForm));
  outLetterD = letterD;

  // Individual letter potential rises smoothly out of the background's liquid metal
  float letterErosion = pow(unformed, 1.35) * 10.0;
  float letterPotRaw = clamp(-(letterD + letterErosion) / 14.0, -1.65, 1.45);
  float letterPot = mix(-1.65, letterPotRaw, smoothstep(0.0, 0.56, localForm));

  // Surrounding background ribbons thin locally right while this letter is taking their metal
  float bgDonated = bandWave - depletion * 1.05;

  // Clean liquid metaball bridge (smax) connecting this letter to the background ribbons, zero orphan droplets
  float bridgeSmooth = mix(0.46, 0.0, smoothstep(0.16, 0.84, localForm)) * smoothstep(0.0, 0.14, localForm);
  float unifiedPot = smax(bgDonated, letterPot, bridgeSmooth);

  float unifiedInk = smoothstep(-0.20, 0.40, unifiedPot) * drawMask;
  float unifiedDome = smoothstep(-0.85, 0.92, unifiedPot);

  float pixelScale = 840.0 / max(1.0, u_heroBox.z * 2.0 * min(u_resolution.x, u_resolution.y));
  float sharpAA = max(0.22, pixelScale * 0.9);
  float letterPure = (1.0 - smoothstep(-sharpAA, sharpAA, letterD)) * smoothstep(0.12, 0.50, localForm) * drawMask;

  float letterRelief = (1.0 - exp(min(letterD, 0.0) / 7.0)) * 0.95 * smoothstep(0.20, 0.86, localForm);
  float baseHeight = (unifiedInk * 0.58 + unifiedDome * 0.42 + dip) * drawMask;
  float totalHeight = mix(baseHeight, max(baseHeight, 0.55 + letterRelief), localDetach * letterPure);
  totalHeight += letterRelief * 0.35 * (1.0 - localDetach) * smoothstep(-0.35, 0.45, letterPot);

  // Once this letter finishes forming, background behind it heals to normal while this letter stays crisp
  float finalInk = mix(unifiedInk, max(bgInkNormal, letterPure), localDetach);

  return vec4(finalInk, totalHeight, subTone, letterPure);
}

// Broad dark-studio chrome environment (unchanged metallic silver signature)
float studioEnvBand(vec3 R, float phaseShift) {
  float curve = R.y * 1.65 + sin(R.x * 1.45 + R.z * 0.90 + phaseShift) * 0.30;

  float primarySoftbox = smoothstep(0.28, 0.92, sin(curve * 1.45 + 0.35) * 0.5 + 0.5);
  primarySoftbox = pow(primarySoftbox, 2.6);

  float secondarySoftbox = smoothstep(0.42, 0.96, cos(R.x * 1.75 - R.y * 1.55 + phaseShift * 0.6) * 0.5 + 0.5);
  secondarySoftbox = pow(secondarySoftbox, 3.2);

  float studioWrap = smoothstep(-0.35, 0.92, R.y * 0.60 + R.x * 0.35 + 0.18);
  studioWrap = pow(studioWrap, 2.2) * 0.28;

  vec3 keyDir = normalize(vec3(0.42, 0.66, 0.62));
  float keySheen = pow(max(dot(R, keyDir), 0.0), 26.0) * 0.92;

  vec3 rimDir = normalize(vec3(-0.56, -0.34, 0.75));
  float rimSheen = pow(max(dot(R, rimDir), 0.0), 16.0) * 0.48;

  return studioWrap + primarySoftbox * 0.68 + secondarySoftbox * 0.46 + keySheen + rimSheen;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float minDim = min(u_resolution.x, u_resolution.y);
  vec2 halfExtent = 0.5 * u_resolution.xy / minDim;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / minDim;

  float eps = 0.0075;
  float letterD0, bgInk0, drawMask, localForm0, localDetach0;
  vec4 f0 = evalUnifiedLiquid(p, halfExtent, letterD0, bgInk0, drawMask, localForm0, localDetach0);

  float dummyD, dummyBg, dummyMask, dummyForm, dummyDetach;
  float hX = evalUnifiedLiquid(p + vec2(eps, 0.0), halfExtent, dummyD, dummyBg, dummyMask, dummyForm, dummyDetach).y;
  float hY = evalUnifiedLiquid(p + vec2(0.0, eps), halfExtent, dummyD, dummyBg, dummyMask, dummyForm, dummyDetach).y;

  float inkBand = f0.x;
  float h0 = f0.y;
  float subTone = f0.z;
  float letterPure = f0.w;

  vec2 grad = vec2(hX - h0, hY - h0) / eps;
  vec3 N = normalize(vec3(-grad * 0.78, 1.0));

  vec3 V = normalize(vec3(-p * 0.24, 1.0));
  vec3 R = reflect(-V, N);

  float envR = studioEnvBand(R, 0.024);
  float envG = studioEnvBand(R, 0.0);
  float envB = studioEnvBand(R, -0.030);
  vec3 chromeRefl = vec3(envR * 0.96, envG * 0.99, envB * 1.05);

  float NoV = max(dot(N, V), 0.0);
  float fresnel = 0.16 + 0.84 * pow(1.0 - NoV, 2.8);

  vec3 L1 = normalize(vec3(0.50, 0.70, 0.66));
  vec3 H1 = normalize(L1 + V);
  float spec1 = pow(max(dot(N, H1), 0.0), 46.0);

  vec3 L2 = normalize(vec3(-0.62, -0.34, 0.70));
  vec3 H2 = normalize(L2 + V);
  float spec2 = pow(max(dot(N, H2), 0.0), 24.0);

  // --- Base Suminagashi metallic liquid shading (exact site background palette) ---
  vec3 obsidianWater = vec3(0.028, 0.029, 0.036);
  vec3 graphiteInk = vec3(0.072, 0.078, 0.095);
  vec3 chromeInk = vec3(0.122, 0.134, 0.162);
  vec3 silverRim = vec3(0.84, 0.88, 0.94);

  vec3 inkBody = mix(graphiteInk, chromeInk, subTone);
  float edgeMeniscus = 4.0 * inkBand * (1.0 - inkBand);

  vec3 darkChannelColor = obsidianWater + chromeRefl * (0.035 + 0.045 * fresnel) * drawMask;
  vec3 metallicInkColor = inkBody
    + chromeRefl * (0.28 + 0.44 * fresnel)
    + silverRim * (spec1 * 0.54 + spec2 * 0.24);

  vec3 metalColor = mix(darkChannelColor, metallicInkColor, inkBand);
  metalColor += silverRim * edgeMeniscus * (0.105 + spec1 * 0.30 + chromeRefl.g * 0.11);

  // Subtle wet-mercury glint strictly at the advancing intro tip
  float tipEdge = 4.0 * drawMask * (1.0 - drawMask);
  metalColor += silverRim * tipEdge * inkBand * 0.16;

  // --- Per-letter forged elevation & contact shadow (each letter lifts individually out of the SAME material!) ---
  float heroLift = u_heroVisible * u_letterReady * smoothstep(0.22, 0.90, localForm0);
  if (heroLift > 0.002) {
    // Subtle dark contact shadow cast on the healed background beneath each detached letter
    if (localDetach0 > 0.002) {
      vec2 shadowLP = pToLetterSpace(p + vec2(0.0, 0.016));
      float shadowD = sampleLettersSDF(shadowLP);
      float shadowMask = (1.0 - smoothstep(-2.0, 14.0, shadowD)) * (1.0 - letterPure);
      metalColor *= 1.0 - shadowMask * localDetach0 * 0.62;
    }

    // Inside each formed letter: donated suminagashi metal settles into a sleek metallic gray / forged titanium
    // marbled with dark graphite veins (matching the background's monochrome steel tone)
    if (letterPure > 0.002) {
      float veinTone = smoothstep(-0.35, 0.72, bgInk0 * 0.55 + subTone * 0.55);
      vec3 forgedDarkVein = vec3(0.105, 0.112, 0.128) + chromeRefl * (0.14 + 0.18 * fresnel);
      vec3 forgedGray = mix(vec3(0.25, 0.265, 0.295), vec3(0.43, 0.455, 0.495), veinTone)
        + chromeRefl * (0.22 + 0.28 * fresnel)
        + silverRim * (spec1 * 0.30 + spec2 * 0.14);
      vec3 letterColor = mix(forgedDarkVein, forgedGray, 0.38 + 0.62 * veinTone);

      float contourRim = smoothstep(-5.0, -0.5, letterD0) * (1.0 - smoothstep(-0.5, 0.6, letterD0));
      letterColor = mix(letterColor, vec3(0.62, 0.65, 0.70), contourRim * 0.34 * heroLift);

      metalColor = mix(metalColor, letterColor, letterPure * heroLift);
    }
  }

  // Soft edge vignette (kept out of the lifted letters so IAGO OLIVEIRA stays crisp across its full width)
  float distCenter = length((uv - 0.5) * vec2(1.12, 1.0));
  float vignette = 1.0 - smoothstep(0.44, 1.12, distCenter) * 0.32 * (1.0 - letterPure * heroLift * 0.85);
  metalColor *= vignette;

  // Filmic tone compression keeping the text in a refined forged metallic gray
  float filmicK = mix(0.86, 0.62, letterPure * heroLift);
  metalColor = metalColor / (vec3(1.0) + metalColor * filmicK);

  vec3 finalColor = max(metalColor, vec3(0.028, 0.028, 0.035));

  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  finalColor += dither;

  fragColor = vec4(finalColor, 1.0);
}
`;

function measureRowGlyphCenters(
  ctx: CanvasRenderingContext2D,
  word: string,
  centerX: number,
  centerY: number,
  maxWidth: number
): [number, number][] {
  const fullW = ctx.measureText(word).width;
  const scaleX = fullW > maxWidth ? maxWidth / fullW : 1;
  const startX = centerX - (fullW * scaleX) / 2;
  const centers: [number, number][] = [];
  for (let i = 0; i < word.length; i++) {
    const prevW = i === 0 ? 0 : ctx.measureText(word.slice(0, i)).width;
    const nextW = ctx.measureText(word.slice(0, i + 1)).width;
    centers.push([startX + (prevW + nextW) * 0.5 * scaleX, centerY]);
  }
  return centers;
}

/** Generate the TakashiJapan font chamfer SDF + exact 12 individual glyph centroids once. */
function makeLetteringField(scale: number) {
  const width = Math.round(LETTER_W * scale);
  const height = Math.round(LETTER_H * scale);
  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas unavailable');

  ctx.scale(scale, scale);
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 0.5;
  ctx.lineJoin = 'round';
  ctx.filter = 'blur(1.5px)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 400 115px "TakashiJapan", sans-serif';
  const row1Centers = measureRowGlyphCenters(ctx, 'IAGO', LETTER_W / 2, 145, 520);
  ctx.strokeText('IAGO', LETTER_W / 2, 145, 520);
  ctx.fillText('IAGO', LETTER_W / 2, 145, 520);

  ctx.font = 'italic 400 82px "TakashiJapan", sans-serif';
  const row2Centers = measureRowGlyphCenters(ctx, 'OLIVEIRA', LETTER_W / 2, 275, 680);
  ctx.strokeText('OLIVEIRA', LETTER_W / 2, 275, 680);
  ctx.fillText('OLIVEIRA', LETTER_W / 2, 275, 680);

  const glyphCenters = new Float32Array(12 * 2);
  const allCenters = [...row1Centers, ...row2Centers];
  for (let i = 0; i < 12; i++) {
    glyphCenters[i * 2] = allCenters[i]?.[0] ?? LETTER_W / 2;
    glyphCenters[i * 2 + 1] = allCenters[i]?.[1] ?? LETTER_H / 2;
  }

  const maskPixels = ctx.getImageData(0, 0, width, height).data;
  const totalPixels = width * height;
  const solid = new Uint8Array(totalPixels);
  for (let i = 0; i < totalPixels; i++) {
    solid[i] = maskPixels[i * 4 + 3] >= 128 ? 1 : 0;
  }

  // Strip tiny disconnected brush-splatter particles from the font mask before generating the SDF
  const minGlyphArea = Math.round(160 * scale * scale);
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
  return { width, height, pixels, glyphCenters };
}

interface DriftNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  paramA: number;
  paramB: number;
  speed: number;
  retargetIn: number;
}

const randRange = (min: number, max: number) => min + Math.random() * (max - min);

function createDrops(): DriftNode[] {
  const anchors: [number, number][] = [
    [-0.55, 0.28],
    [0.52, 0.22],
    [-0.42, -0.32],
    [0.48, -0.28],
  ];
  return anchors.map(([ax, ay]) => ({
    x: ax + randRange(-0.18, 0.18),
    y: ay + randRange(-0.15, 0.15),
    vx: randRange(-0.002, 0.002),
    vy: randRange(-0.002, 0.002),
    tx: randRange(-0.85, 0.85),
    ty: randRange(-0.6, 0.6),
    paramA: randRange(0.88, 1.12),
    paramB: randRange(0, Math.PI * 2) * 0.08,
    speed: randRange(0.0032, 0.0072),
    retargetIn: randRange(22, 42),
  }));
}

function createSwirls(): DriftNode[] {
  const anchors: [number, number][] = [
    [-0.35, 0.05],
    [0.35, -0.1],
    [0.02, 0.32],
  ];
  return anchors.map(([ax, ay], idx) => ({
    x: ax + randRange(-0.22, 0.22),
    y: ay + randRange(-0.18, 0.18),
    vx: randRange(-0.002, 0.002),
    vy: randRange(-0.002, 0.002),
    tx: randRange(-0.85, 0.85),
    ty: randRange(-0.6, 0.6),
    paramA: randRange(0.46, 0.72),
    paramB: (idx % 2 === 0 ? 1 : -1) * randRange(0.95, 1.55),
    speed: randRange(0.0038, 0.0085),
    retargetIn: randRange(20, 40),
  }));
}

interface LiquidMetalBackgroundProps {
  onRevealReady?: () => void;
}

export function LiquidMetalBackground({ onRevealReady }: LiquidMetalBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const revealCallbackRef = useRef(onRevealReady);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    revealCallbackRef.current = onRevealReady;
  }, [onRevealReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let revealDispatched = false;
    const notifyRevealReady = () => {
      if (revealDispatched) return;
      revealDispatched = true;
      revealCallbackRef.current?.();
    };

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      notifyRevealReady();
      return;
    }

    let disposed = false;
    let frame = 0;
    let lastTime = 0;
    let letterReady = false;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shaders: WebGLShader[] = [];

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader) ?? 'Shader compilation failed';
        throw new Error(log);
      }
      return shader;
    };

    const program = gl.createProgram();
    if (!program) {
      notifyRevealReady();
      return;
    }

    try {
      gl.attachShader(program, compileShader(gl.VERTEX_SHADER, VERTEX_SHADER));
      gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) ?? 'Shader linking failed');
      }
    } catch {
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
      notifyRevealReady();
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

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    // Lettering SDF texture on unit 0
    const letterTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, letterTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    // 1x1 dummy neutral far-outside pixel until font loads
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, 1, 1, 0, gl.RG, gl.UNSIGNED_BYTE, new Uint8Array([255, 255]));

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      seed: gl.getUniformLocation(program, 'u_seed'),
      driftA: gl.getUniformLocation(program, 'u_driftA'),
      driftB: gl.getUniformLocation(program, 'u_driftB'),
      intro: gl.getUniformLocation(program, 'u_intro'),
      drawDir: gl.getUniformLocation(program, 'u_drawDir'),
      lettering: gl.getUniformLocation(program, 'u_lettering'),
      letterReady: gl.getUniformLocation(program, 'u_letterReady'),
      heroBox: gl.getUniformLocation(program, 'u_heroBox'),
      heroProgress: gl.getUniformLocation(program, 'u_heroProgress'),
      heroVisible: gl.getUniformLocation(program, 'u_heroVisible'),
      glyphCenters: gl.getUniformLocation(program, 'u_glyphCenters[0]'),
      portraitMorph: gl.getUniformLocation(program, 'u_portraitMorph'),
      drops: gl.getUniformLocation(program, 'u_drops[0]'),
      swirls: gl.getUniformLocation(program, 'u_swirls[0]'),
    };

    gl.uniform1i(uniforms.lettering, 0);

    let introElapsed = media.matches ? INTRO_DURATION : 0;

    const cornerIndex = Math.floor(Math.random() * 4);
    const baseAngles = [-Math.PI * 0.22, -Math.PI * 0.78, Math.PI * 0.22, Math.PI * 0.78];
    const drawAngle = baseAngles[cornerIndex] + randRange(-0.18, 0.18);
    const drawDirX = Math.cos(drawAngle);
    const drawDirY = Math.sin(drawAngle);

    const seedX = randRange(0, 60);
    const seedY = randRange(0, 60);
    let driftAx = 0;
    let driftAy = 0;
    let driftBx = 0;
    let driftBy = 0;
    let angleA = randRange(0, Math.PI * 2);
    let angleB = randRange(0, Math.PI * 2);
    let targetAngleA = angleA;
    let targetAngleB = angleB;
    let angleTimerA = randRange(18, 36);
    let angleTimerB = randRange(22, 42);

    const drops = createDrops();
    const swirls = createSwirls();
    const dropData = new Float32Array(4 * 4);
    const swirlData = new Float32Array(3 * 4);

    gl.uniform2f(uniforms.seed, seedX, seedY);
    gl.uniform2f(uniforms.drawDir, drawDirX, drawDirY);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(window.innerWidth * dpr));
      const height = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    };

    const packNodes = (nodes: DriftNode[], out: Float32Array) => {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        out[i * 4] = n.x;
        out[i * 4 + 1] = n.y;
        out[i * 4 + 2] = n.paramA;
        out[i * 4 + 3] = n.paramB;
      }
    };

    const stepNodes = (nodes: DriftNode[], dt: number, minSpeed: number, maxSpeed: number) => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const boundX = Math.max(0.65, Math.min(1.05, aspect * 0.55));
      const boundY = 0.58;
      const blend = 1 - Math.exp(-dt * 0.14);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.retargetIn -= dt;

        const dx = n.tx - n.x;
        const dy = n.ty - n.y;
        const dist = Math.hypot(dx, dy);

        if (n.retargetIn <= 0 || dist < 0.12) {
          n.tx = randRange(-boundX, boundX);
          n.ty = randRange(-boundY, boundY);
          n.speed = randRange(minSpeed, maxSpeed);
          n.retargetIn = randRange(22, 44);
        }

        if (dist > 0.001) {
          const desiredVx = (dx / dist) * n.speed;
          const desiredVy = (dy / dist) * n.speed;
          n.vx += (desiredVx - n.vx) * blend;
          n.vy += (desiredVy - n.vy) * blend;
        }

        n.x += n.vx * dt;
        n.y += n.vy * dt;
      }
    };

    const updateSimulation = (dt: number) => {
      angleTimerA -= dt;
      if (angleTimerA <= 0) {
        targetAngleA += randRange(-1.2, 1.2);
        angleTimerA = randRange(20, 40);
      }
      angleTimerB -= dt;
      if (angleTimerB <= 0) {
        targetAngleB += randRange(-1.2, 1.2);
        angleTimerB = randRange(24, 44);
      }

      const steer = 1 - Math.exp(-dt * 0.08);
      angleA += (targetAngleA - angleA) * steer;
      angleB += (targetAngleB - angleB) * steer;

      driftAx += Math.cos(angleA) * 0.0048 * dt;
      driftAy += Math.sin(angleA) * 0.0048 * dt;
      driftBx += Math.cos(angleB) * 0.0036 * dt;
      driftBy += Math.sin(angleB) * 0.0036 * dt;

      stepNodes(drops, dt, 0.003, 0.007);
      stepNodes(swirls, dt, 0.0035, 0.008);

      packNodes(drops, dropData);
      packNodes(swirls, swirlData);
    };

    const syncHeroFromDom = (dt: number) => {
      const artEl = heroMaterialBridge.artEl;
      const sectionEl = heroMaterialBridge.sectionEl;
      if (!artEl || !sectionEl) return;

      if (letterReady && artEl.dataset.heroShaderReady !== 'true') {
        artEl.dataset.heroShaderReady = 'true';
      }

      const secRect = sectionEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isVisible = secRect.bottom > -80 && secRect.top < vh + 80;
      heroMaterialBridge.visible = isVisible;

      if (isVisible) {
        const scrollRange = Math.max(1, sectionEl.offsetHeight - vh);
        const target = media.matches
          ? 1
          : Math.max(0, Math.min(1, -secRect.top / scrollRange / 0.86));
        heroMaterialBridge.targetProgress = target;
        if (media.matches) {
          heroMaterialBridge.progress = 1;
        } else {
          const desiredDelta = (target - heroMaterialBridge.progress) * (1 - Math.exp(-dt * 2.0));
          const maxStep = dt * 0.42;
          heroMaterialBridge.progress += Math.max(-maxStep, Math.min(maxStep, desiredDelta));
        }

        const artRect = artEl.getBoundingClientRect();
        const minDim = Math.max(1, Math.min(vw, vh));
        heroMaterialBridge.cx = (artRect.left + artRect.width * 0.5 - vw * 0.5) / minDim;
        heroMaterialBridge.cy = -(artRect.top + artRect.height * 0.5 - vh * 0.5) / minDim;
        heroMaterialBridge.hw = (artRect.width * 0.5) / minDim;
        heroMaterialBridge.hh = (artRect.height * 0.5) / minDim;

        sectionEl.dataset.phase =
          heroMaterialBridge.progress > 0.94
            ? 'identity'
            : heroMaterialBridge.progress > 0.03
              ? 'forming'
              : 'dormant';
      }
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || document.hidden || gl.isContextLost()) {
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      if (!media.matches) {
        introElapsed = Math.min(INTRO_DURATION, introElapsed + dt);
        updateSimulation(dt);
      } else {
        introElapsed = INTRO_DURATION;
        packNodes(drops, dropData);
        packNodes(swirls, swirlData);
      }

      syncHeroFromDom(dt);

      const rawIntro = Math.min(1, introElapsed / INTRO_DURATION);
      const introProgress =
        rawIntro >= 1
          ? 1
          : rawIntro * (2 - rawIntro) * 0.4 + rawIntro * rawIntro * (3 - 2 * rawIntro) * 0.6;

      if (rawIntro >= 0.82) {
        notifyRevealReady();
      }

      gl.uniform1f(uniforms.intro, introProgress);
      gl.uniform1f(uniforms.letterReady, letterReady ? 1 : 0);
      gl.uniform4f(
        uniforms.heroBox,
        heroMaterialBridge.cx,
        heroMaterialBridge.cy,
        heroMaterialBridge.hw,
        heroMaterialBridge.hh
      );
      gl.uniform1f(uniforms.heroProgress, heroMaterialBridge.progress);
      gl.uniform1f(uniforms.heroVisible, heroMaterialBridge.visible ? 1 : 0);
      gl.uniform4f(
        uniforms.portraitMorph,
        portraitMorphBridge.cx,
        portraitMorphBridge.cy,
        portraitMorphBridge.radius,
        portraitMorphBridge.strength
      );
      gl.uniform2f(uniforms.driftA, driftAx, driftAy);
      gl.uniform2f(uniforms.driftB, driftBx, driftBy);
      gl.uniform4fv(uniforms.drops, dropData);
      gl.uniform4fv(uniforms.swirls, swirlData);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!media.matches) {
        frame = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!disposed && !frame && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    };

    let builtWithTakashi = false;

    const initLetteringTexture = () => {
      if (disposed || gl.isContextLost()) return;
      try {
        builtWithTakashi = isTakashiActiveInCanvas();
        const field = makeLetteringField(
          Math.min(2.5, gl.getParameter(gl.MAX_TEXTURE_SIZE) / LETTER_W)
        );
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, letterTex);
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
        gl.uniform2fv(uniforms.glyphCenters, field.glyphCenters);
        letterReady = true;
        if (heroMaterialBridge.artEl) {
          heroMaterialBridge.artEl.dataset.heroShaderReady = 'true';
        }
        wake();
      } catch {
        // HTML fallback remains accessible if texture fails
      }
    };

    const onFontsLoadingDone = () => {
      if (!builtWithTakashi && isTakashiActiveInCanvas()) {
        initLetteringTexture();
      }
    };

    if ('fonts' in document && typeof document.fonts.addEventListener === 'function') {
      document.fonts.addEventListener('loadingdone', onFontsLoadingDone);
    }

    void ensureTakashiFont()
      .then(initLetteringTexture)
      .catch(initLetteringTexture);

    const onResize = () => {
      resize();
      wake();
    };

    const onScrollReduced = () => {
      if (media.matches) wake();
    };

    const onMotionChange = () => {
      wake();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      letterReady = false;
      if (heroMaterialBridge.artEl) {
        delete heroMaterialBridge.artEl.dataset.heroShaderReady;
      }
    };

    const onContextRestored = () => {
      setGeneration((g) => g + 1);
    };

    resize();
    wake();

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScrollReduced, { passive: true });
    document.addEventListener('visibilitychange', wake);
    media.addEventListener('change', onMotionChange);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      if ('fonts' in document && typeof document.fonts.removeEventListener === 'function') {
        document.fonts.removeEventListener('loadingdone', onFontsLoadingDone);
      }
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScrollReduced);
      document.removeEventListener('visibilitychange', wake);
      media.removeEventListener('change', onMotionChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      gl.deleteTexture(letterTex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach((s) => gl.deleteShader(s));
    };
  }, [generation]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#09090B]"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
    </div>
  );
}
