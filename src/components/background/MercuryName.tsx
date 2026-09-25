import { useEffect, useRef, useState } from 'react';

const WIDTH = 840;
const HEIGHT = 420;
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
uniform float progress;
uniform float time;
uniform vec2 resolution;

float glyphDistance(vec2 p) {
  // The texture is a distance field, preserving fine type contours at any viewport size.
  vec2 encoded = texture(lettering, p / vec2(840., 420.)).rg;
  return (dot(encoded, vec2(65280., 255.)) - 32768.) / 256.;
}
float letters(vec2 p) {
  // Smooth subpixel engraving in the font before deriving reflective surface normals.
  float e = 1.4;
  float d = glyphDistance(p) * .25;
  d += (glyphDistance(p + vec2(e, 0.)) + glyphDistance(p - vec2(e, 0.))
      + glyphDistance(p + vec2(0., e)) + glyphDistance(p - vec2(0., e))) * .125;
  d += (glyphDistance(p + vec2(e, e)) + glyphDistance(p - vec2(e, e))
      + glyphDistance(p + vec2(e, -e)) + glyphDistance(p + vec2(-e, e))) * .0625;
  return d - .55;
}
float field(vec2 p) {
  vec2 center = p - vec2(420., 210.);
  // Surface tension produces broad, rounded lobes in a shallow mercury puddle.
  vec2 pool = center / vec2(1.85, .88);
  float radius = length(pool);
  float angle = atan(pool.y, pool.x);
  float drift = sin(time * .22) * .07;
  float reach = 116.
              + 11. * sin(angle * 3. + .7 + drift)
              + 5. * cos(angle * 4. - .45 - drift)
              + 3. * sin(angle * 2. + time * .18);
  float drop = (radius - reach) * .8;
  float spread = smoothstep(0., .85, progress);
  vec2 q = center / mix(vec2(.43, .62), vec2(1.), spread) + vec2(420., 210.);
  // Small coherent waves keep the completed lettering alive without changing its font.
  q += vec2(sin(q.y * .035 + time * .7), cos(q.x * .023 - time * .6)) * mix(9., .8, spread);
  float type = letters(q);
  float blend = smoothstep(.06, .98, progress);
  return mix(drop, type, blend);
}
float surface(vec2 p) {
  float d = field(p);
  float body = 1. - exp(min(d, 0.) / mix(12., 7., progress));
  float flow = sin(p.x * .019 + p.y * .014 + time * .45) * .55
             + cos(p.y * .025 - p.x * .009 - time * .32) * .35;
  return body * mix(8., 12., progress) + flow * mix(.65, 2., progress);
}
void main() {
  vec2 p = vec2(uv.x, 1. - uv.y) * vec2(840., 420.);
  float d = field(p);
  float aa = max(.16, 840. / resolution.x * .8);
  float alpha = 1. - smoothstep(-aa, aa, d);
  if (alpha < .001) { color = vec4(0.); return; }
  float e = 2.;
  vec3 normal = normalize(vec3((surface(p - vec2(e, 0.)) - surface(p + vec2(e, 0.))) / (2. * e),
                              (surface(p - vec2(0., e)) - surface(p + vec2(0., e))) / (2. * e), 1.));
  vec3 reflected = reflect(vec3(0., 0., -1.), normal);
  float bend = sin(p.x * .009 + time * .24) * .19;
  float band = reflected.y * .72 + p.y / 420. * .65 + bend;
  float broad = exp(-pow((band - .32) / .20, 2.));
  float strip = exp(-pow((band + .20) / .048, 2.));
  float lower = exp(-pow((band - .86) / .095, 2.));
  float dark = exp(-pow((band - .59) / .085, 2.));
  float edge = pow(1. - max(normal.z, 0.), 2.);
  float silver = .19 + broad * .62 + strip * .78 + lower * .5 - dark * .14 + edge * .46;
  float glint = pow(max(0., dot(normal, normalize(vec3(-.5, -.7, 1.)))), 42.);
  vec3 chrome = vec3(.94, .97, 1.) * silver + glint * .36;
  color = vec4(clamp(chrome, 0., 1.), alpha);
}
`;

/** Generate the font silhouette once; the GPU animates and lights its distance field. */
function makeLettering(scale: number) {
  const width = Math.round(WIDTH * scale);
  const height = Math.round(HEIGHT * scale);
  const mask = document.createElement('canvas');
  mask.width = width; mask.height = height;
  const context = mask.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas unavailable');
  context.scale(scale, scale);
  context.fillStyle = '#fff';
  context.strokeStyle = '#fff';
  context.lineWidth = 1.7;
  context.lineJoin = 'round';
  context.filter = 'blur(3px)';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = '180px Aporrheton';
  context.strokeText('IAGO', WIDTH / 2, 130, 550);
  context.fillText('IAGO', WIDTH / 2, 130, 550);
  context.font = '132px Aporrheton';
  context.strokeText('OLIVEIRA', WIDTH / 2, 285, 750);
  context.fillText('OLIVEIRA', WIDTH / 2, 285, 750);
  const maskPixels = context.getImageData(0, 0, width, height).data;
  const distance = new Float32Array(width * height);
  distance.fill(1e4);
  const inside = (i: number) => maskPixels[i * 4 + 3] >= 128;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      if (inside(i) !== inside(i - 1) || inside(i) !== inside(i + 1) || inside(i) !== inside(i - width) || inside(i) !== inside(i + width)) distance[i] = .5;
    }
  }
  // Two chamfer sweeps give a smooth, bounded distance field in linear time.
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      distance[i] = Math.min(distance[i], distance[i - 1] + 1, distance[i - width] + 1, distance[i - width - 1] + Math.SQRT2, distance[i - width + 1] + Math.SQRT2);
    }
  }
  for (let y = height - 2; y > 0; y--) {
    for (let x = width - 2; x > 0; x--) {
      const i = y * width + x;
      distance[i] = Math.min(distance[i], distance[i + 1] + 1, distance[i + width] + 1, distance[i + width + 1] + Math.SQRT2, distance[i + width - 1] + Math.SQRT2);
    }
  }
  const pixels = new Uint8Array(width * height * 2);
  for (let i = 0; i < distance.length; i++) {
    const encoded = Math.round(Math.max(0, Math.min(65535, 32768 + (inside(i) ? -1 : 1) * distance[i] / scale * 256)));
    pixels[i * 2] = encoded >> 8; pixels[i * 2 + 1] = encoded & 255;
  }
  return { width, height, pixels };
}

export function MercuryName() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generation, setGeneration] = useState(0);
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest<HTMLElement>('.mercury-hero');
    if (!canvas || !section) return;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return; // The HTML name remains available without GPU support.
    let disposed = false;
    let ready = false;
    let visible = true;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let progress = 0;
    let target = 0;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shaders: WebGLShader[] = [];
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Shader compilation failed');
      return shader;
    };
    const program = gl.createProgram();
    if (!program) return;
    try {
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Shader linking failed');
    } catch {
      shaders.forEach(shader => gl.deleteShader(shader)); gl.deleteProgram(program); return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const uniforms = {
      progress: gl.getUniformLocation(program, 'progress'),
      time: gl.getUniformLocation(program, 'time'),
      resolution: gl.getUniformLocation(program, 'resolution'),
    };
    gl.uniform1i(gl.getUniformLocation(program, 'lettering'), 0);
    const readScroll = () => {
      target = media.matches ? 1 : Math.max(0, Math.min(1, -section.getBoundingClientRect().top / Math.max(1, section.offsetHeight - window.innerHeight) / .8));
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const width = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), Math.round(bounds.width * dpr));
      canvas.width = Math.max(1, width); canvas.height = Math.max(1, Math.round(width / 2));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      readScroll();
    };
    const draw = (now: number) => {
      frame = 0;
      if (disposed || !ready || !visible || document.hidden || gl.isContextLost()) { last = 0; return; }
      const dt = last ? Math.min((now - last) / 1000, .05) : 1 / 60;
      last = now;
      elapsed += media.matches ? 0 : dt;
      progress = media.matches ? 1 : progress + (target - progress) * (1 - Math.exp(-dt * 10));
      section.dataset.phase = progress > .96 ? 'identity' : progress > .05 ? 'forming' : 'liquid';
      gl.uniform1f(uniforms.progress, progress);
      gl.uniform1f(uniforms.time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      canvas.dataset.ready = 'true';
      if (!media.matches) frame = requestAnimationFrame(draw);
    };
    const wake = () => { if (!frame && ready && visible && !document.hidden) frame = requestAnimationFrame(draw); };
    const scroll = () => { readScroll(); wake(); };
    const resizeObserver = new ResizeObserver(() => { resize(); wake(); });
    resizeObserver.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { readScroll(); wake(); }
      else { cancelAnimationFrame(frame); frame = 0; last = 0; }
    });
    observer.observe(canvas);
    const motion = () => { readScroll(); wake(); };
    const lost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frame); frame = 0; delete canvas.dataset.ready; };
    // A restored context needs fresh resources; remount only this renderer.
    const restored = () => { setGeneration(value => value + 1); };
    document.fonts.load('180px Aporrheton').then(() => {
      if (disposed) return;
      const field = makeLettering(Math.min(3, gl.getParameter(gl.MAX_TEXTURE_SIZE) / WIDTH));
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, field.width, field.height, 0, gl.RG, gl.UNSIGNED_BYTE, field.pixels);
      ready = true; resize(); progress = target; wake();
    }).catch(() => { delete canvas.dataset.ready; });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', wake);
    media.addEventListener('change', motion);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); resizeObserver.disconnect();
      window.removeEventListener('scroll', scroll); window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', wake); media.removeEventListener('change', motion);
      canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('webglcontextrestored', restored);
      gl.deleteTexture(texture); gl.deleteBuffer(buffer); gl.deleteProgram(program);
      shaders.forEach(shader => gl.deleteShader(shader));
    };
  }, [generation]);
  return <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="mercury-canvas" aria-hidden="true" />;
}





