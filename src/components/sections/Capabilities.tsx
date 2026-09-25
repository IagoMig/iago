import type { RefObject } from 'react';
import { CAPABILITIES } from '../../data/capabilities';

interface CapabilitiesProps {
  sectionRef?: RefObject<HTMLDivElement | null>;
  cardsContainerRef?: RefObject<HTMLDivElement | null>;
}

export const Capabilities = ({ sectionRef, cardsContainerRef }: CapabilitiesProps) => (
  <section id="capabilities" ref={sectionRef} className="portfolio-section relative z-20 py-20 sm:py-24 px-6 sm:px-12 max-w-7xl mx-auto">
    <h2 className="section-title metallic-text mb-10">Especialidades.</h2>
    <div ref={cardsContainerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {CAPABILITIES.map(cap => (
        <article key={cap.id} className="sigil-card capability-card p-8">
          <h3 className="font-bold tracking-tight mb-4">{cap.title}</h3>
          <p className="capability-description mb-0">{cap.description}</p>
        </article>
      ))}
    </div>
  </section>
);
