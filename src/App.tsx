import { useRef } from 'react';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { SelectedWork } from './components/sections/SelectedWork';
import { Capabilities } from './components/sections/Capabilities';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { CyberSigilBackdrop } from './components/background/CyberSigilBackdrop';
import { useScrollExperience } from './hooks/useScrollExperience';

export const App = () => {
  const selectedWorkRef = useRef<HTMLDivElement | null>(null);
  const capabilitiesRef = useRef<HTMLDivElement | null>(null);
  const capabilitiesCardsRef = useRef<HTMLDivElement | null>(null);

  useScrollExperience({ selectedWorkRef, capabilitiesRef, capabilitiesCardsRef });

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black overflow-x-clip">
      <CyberSigilBackdrop />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <SelectedWork sectionRef={selectedWorkRef} />
        <Capabilities sectionRef={capabilitiesRef} cardsContainerRef={capabilitiesCardsRef} />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;


