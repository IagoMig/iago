import { useCallback, useEffect, useRef, useState } from 'react';
import { LiquidMetalBackground } from './components/background/LiquidMetalBackground';
import { Hero } from './components/sections/Hero';
import { SelectedWork } from './components/sections/SelectedWork';
import { Capabilities } from './components/sections/Capabilities';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { useScrollExperience } from './hooks/useScrollExperience';

export const App = () => {
  const selectedWorkRef = useRef<HTMLDivElement | null>(null);
  const capabilitiesRef = useRef<HTMLDivElement | null>(null);
  const capabilitiesCardsRef = useRef<HTMLDivElement | null>(null);
  const [siteRevealed, setSiteRevealed] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useScrollExperience({ selectedWorkRef, capabilitiesRef, capabilitiesCardsRef });

  const handleRevealReady = useCallback(() => {
    setSiteRevealed(true);
  }, []);

  useEffect(() => {
    if (siteRevealed) return;
    // Safety fallback so content always reveals even if the tab opens in the background
    const fallbackTimer = window.setTimeout(() => {
      setSiteRevealed(true);
    }, 3200);
    return () => window.clearTimeout(fallbackTimer);
  }, [siteRevealed]);

  return (
    <div
      className="relative isolate min-h-screen bg-[#09090B] text-zinc-100 selection:bg-zinc-200 selection:text-zinc-900 overflow-x-clip"
      data-site-revealed={siteRevealed ? 'true' : 'false'}
    >
      <LiquidMetalBackground onRevealReady={handleRevealReady} />

      <div className="site-reveal-shell relative z-10" data-revealed={siteRevealed ? 'true' : 'false'}>
        <main className="pb-16">
          <Hero />
          <SelectedWork sectionRef={selectedWorkRef} />
          <Capabilities sectionRef={capabilitiesRef} cardsContainerRef={capabilitiesCardsRef} />
          <About />
          <Contact />
        </main>
      </div>
    </div>
  );
};

export default App;
