import React from 'react';
import { CAPABILITIES } from '../../data/capabilities';

interface CapabilitiesProps {
  sectionRef?: React.RefObject<HTMLDivElement | null>;
  cardsContainerRef?: React.RefObject<HTMLDivElement | null>;
}

export const Capabilities: React.FC<CapabilitiesProps> = ({
  sectionRef,
  cardsContainerRef,
}) => {
  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative z-20 py-24 sm:py-36 px-6 sm:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header with Monumental Metallic Chrome Typography */}
      <div className="flex flex-col items-start max-w-3xl mb-14 sm:mb-16">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-[0.94] select-none">
          <span className="metallic-text block">ESPECIALIDADES</span>
          <span className="metallic-text-silver block">
            DE ENGENHARIA<span className="text-neutral-600">.</span>
          </span>
        </h2>
      </div>

      {/* 3 Heavy Metallic Cards Grid */}
      <div
        ref={cardsContainerRef}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch perspective-1000"
      >
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.id}
            className={`bento-metallic-card capability-card p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 relative ${
              cap.isFeatured ? 'lg:-translate-y-2' : ''
            }`}
          >
            <div className="relative z-10">
              {/* Monumental Pillar Title */}
              <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight select-none mb-6">
                <span className="metallic-text drop-shadow-[0_4px_20px_rgba(255,255,255,0.12)]">
                  {cap.title}
                </span>
              </h3>

              {/* Metallic Specular Divider */}
              <div className="metallic-divider mb-8" />

              {/* Keywords List - Metallic Pills */}
              <div className="flex flex-wrap gap-2.5">
                {cap.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="metallic-pill px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider text-neutral-200 uppercase select-none transition-colors"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
