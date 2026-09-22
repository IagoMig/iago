import React, { useRef } from 'react';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { SelectedWork } from './components/sections/SelectedWork';
import { Capabilities } from './components/sections/Capabilities';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { CyberSigilBackdrop } from './components/background/CyberSigilBackdrop';
import { useScrollExperience } from './hooks/useScrollExperience';

export const App: React.FC = () => {
  // Refs for GSAP ScrollTrigger orchestration
  const heroRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const heroStarsRef = useRef<HTMLDivElement | null>(null);
  const selectedWorkRef = useRef<HTMLDivElement | null>(null);
  const capabilitiesRef = useRef<HTMLDivElement | null>(null);
  const capabilitiesCardsRef = useRef<HTMLDivElement | null>(null);

  // Initialize GSAP scroll animations
  useScrollExperience({
    heroRef,
    heroContentRef,
    heroStarsRef,
    selectedWorkRef,
    capabilitiesRef,
    capabilitiesCardsRef,
  });

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black overflow-x-hidden">
      {/* Subtle Chrome / Liquid Metal / Cyber-Sigilism Background Accents */}
      <CyberSigilBackdrop />

      {/* Floating Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero
          heroRef={heroRef}
          contentRef={heroContentRef}
          starsRef={heroStarsRef}
        />

        <SelectedWork sectionRef={selectedWorkRef} />

        <Capabilities
          sectionRef={capabilitiesRef}
          cardsContainerRef={capabilitiesCardsRef}
        />

        <About />

        <Contact />
      </main>

      {/* Monumental Footer */}
      <Footer />
    </div>
  );
};

export default App;
