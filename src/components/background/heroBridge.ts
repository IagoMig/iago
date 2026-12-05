export interface HeroMaterialBridge {
  /** Target scroll progress through the Hero sticky stage (0 = pure background, 1 = name forged) */
  targetProgress: number;
  /** Smoothed progress used by the unified shader */
  progress: number;
  /** Whether the Hero stage is currently intersecting the viewport */
  visible: boolean;
  /** Center and half-extents of .mercury-art in normalized background shader p-space */
  cx: number;
  cy: number;
  hw: number;
  hh: number;
  /** Reference to .mercury-art element so the unified shader can mark it ready and hide HTML fallback */
  artEl: HTMLElement | null;
  sectionEl: HTMLElement | null;
}

export interface PortraitMorphBridge {
  /** 0 when idle, peaks smoothly at 1 mid-inversion while portrait melts into & detaches from background */
  strength: number;
  /** Center and radius of portrait in normalized background shader p-space */
  cx: number;
  cy: number;
  radius: number;
}

export const portraitMorphBridge: PortraitMorphBridge = {
  strength: 0,
  cx: 0,
  cy: 0,
  radius: 0.25,
};

export const heroMaterialBridge: HeroMaterialBridge = {
  targetProgress: 0,
  progress: 0,
  visible: true,
  cx: 0,
  cy: 0,
  hw: 0.45,
  hh: 0.22,
  artEl: null,
  sectionEl: null,
};
