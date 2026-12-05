const TAKASHI_FAMILY = 'TakashiJapan';
const TAKASHI_SAMPLE = 'IAGO OLIVEIRA PROJETOS ESPECIALIDADES SOBRE CONTATO';

let loadPromise: Promise<boolean> | null = null;
let loadedConfirmed = false;

function getTakashiFontUrl(): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}fonts/TakashiJapan.ttf`;
}

/**
 * Verifies that Canvas 2D actually measures glyphs with TakashiJapan instead of
 * falling back to system sans-serif/serif/monospace (prevents iOS Safari's
 * 1-frame FontFace -> Canvas glyph-cache lag from baking fallback fonts into SDFs).
 */
export function isTakashiActiveInCanvas(): boolean {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  ctx.font = 'italic 400 72px monospace';
  const monoWidth = ctx.measureText(TAKASHI_SAMPLE).width;

  ctx.font = `italic 400 72px "${TAKASHI_FAMILY}", monospace`;
  const withMonoFallback = ctx.measureText(TAKASHI_SAMPLE).width;
  if (Math.abs(withMonoFallback - monoWidth) > 0.5) return true;

  ctx.font = 'italic 400 72px serif';
  const serifWidth = ctx.measureText(TAKASHI_SAMPLE).width;

  ctx.font = `italic 400 72px "${TAKASHI_FAMILY}", serif`;
  const withSerifFallback = ctx.measureText(TAKASHI_SAMPLE).width;
  return Math.abs(withSerifFallback - serifWidth) > 0.5;
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 16);
    }
  });
}

async function waitForCanvasActivation(maxFrames = 24): Promise<boolean> {
  for (let i = 0; i < maxFrames; i++) {
    if (isTakashiActiveInCanvas()) return true;
    await nextFrame();
  }
  return isTakashiActiveInCanvas();
}

async function loadViaFontFaceApi(): Promise<boolean> {
  if (typeof window === 'undefined' || !('FontFace' in window) || !('fonts' in document)) {
    return false;
  }

  const response = await fetch(getTakashiFontUrl(), {
    mode: 'cors',
    credentials: 'same-origin',
  });
  if (!response.ok) return false;

  const buffer = await response.arrayBuffer();
  if (buffer.byteLength === 0) return false;

  const italicFace = new FontFace(TAKASHI_FAMILY, buffer.slice(0), {
    style: 'italic',
    weight: '400',
    display: 'swap',
  });
  const normalFace = new FontFace(TAKASHI_FAMILY, buffer.slice(0), {
    style: 'normal',
    weight: '400',
    display: 'swap',
  });

  const [loadedItalic, loadedNormal] = await Promise.all([
    italicFace.load(),
    normalFace.load(),
  ]);

  document.fonts.add(loadedItalic);
  document.fonts.add(loadedNormal);

  await Promise.allSettled([
    document.fonts.load(`italic 400 115px "${TAKASHI_FAMILY}"`, TAKASHI_SAMPLE),
    document.fonts.load(`normal 400 74px "${TAKASHI_FAMILY}"`, TAKASHI_SAMPLE),
  ]);

  return waitForCanvasActivation(24);
}

async function loadViaCssFontSet(): Promise<boolean> {
  if (typeof document === 'undefined' || !('fonts' in document)) return false;

  try {
    await Promise.race([
      Promise.all([
        document.fonts.ready,
        document.fonts.load(`italic 400 115px "${TAKASHI_FAMILY}"`, TAKASHI_SAMPLE),
        document.fonts.load(`normal 400 74px "${TAKASHI_FAMILY}"`, TAKASHI_SAMPLE),
      ]),
      new Promise((resolve) => setTimeout(resolve, 6000)),
    ]);
  } catch {
    // Ignore and inspect canvas state below
  }

  return waitForCanvasActivation(12);
}

/**
 * Reliably fetches, registers, and verifies TakashiJapan on both desktop and mobile
 * (including iOS Safari and Android Chrome) before any Canvas 2D / WebGL2 SDF is baked.
 */
export function ensureTakashiFont(): Promise<boolean> {
  if (loadedConfirmed && isTakashiActiveInCanvas()) {
    return Promise.resolve(true);
  }
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    if (isTakashiActiveInCanvas()) {
      loadedConfirmed = true;
      return true;
    }

    try {
      const apiLoaded = await Promise.race([
        loadViaFontFaceApi(),
        new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 8000)),
      ]);
      if (apiLoaded) {
        loadedConfirmed = true;
        return true;
      }
    } catch {
      // Fall through to CSS FontFaceSet fallback
    }

    const cssLoaded = await loadViaCssFontSet();
    if (cssLoaded) {
      loadedConfirmed = true;
      return true;
    }

    // Allow a future call to retry if the network was transiently unavailable
    loadPromise = null;
    return false;
  })();

  return loadPromise;
}

export function isTakashiFontLoaded(): boolean {
  return loadedConfirmed || isTakashiActiveInCanvas();
}
