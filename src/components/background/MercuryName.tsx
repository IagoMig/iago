import { useEffect, useRef } from 'react';
import { heroMaterialBridge } from './heroBridge';

/**
 * Registers the Hero lettering bounds with the unified LiquidMetalBackground shader
 * so IAGO OLIVEIRA emerges directly out of the background's own liquid metal field.
 */
export function MercuryName() {
  const trackerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tracker = trackerRef.current;
    const artEl = tracker?.closest<HTMLElement>('.mercury-art') ?? null;
    const sectionEl = tracker?.closest<HTMLElement>('.mercury-hero') ?? null;
    if (!artEl || !sectionEl) return;

    heroMaterialBridge.artEl = artEl;
    heroMaterialBridge.sectionEl = sectionEl;
    heroMaterialBridge.visible = true;

    return () => {
      if (heroMaterialBridge.artEl === artEl) {
        heroMaterialBridge.artEl = null;
        heroMaterialBridge.sectionEl = null;
        heroMaterialBridge.visible = false;
        heroMaterialBridge.progress = 0;
        heroMaterialBridge.targetProgress = 0;
      }
    };
  }, []);

  return <div ref={trackerRef} className="mercury-canvas" aria-hidden="true" />;
}
