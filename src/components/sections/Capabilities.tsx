import type { RefObject } from 'react';
import { CAPABILITIES } from '../../data/capabilities';
import { LiquidCard } from '../ui/LiquidCard';
import { SuminagashiTitle } from '../ui/SuminagashiTitle';
import { TechLogo } from '../ui/TechLogo';

interface CapabilitiesProps {
  sectionRef?: RefObject<HTMLDivElement | null>;
  cardsContainerRef?: RefObject<HTMLDivElement | null>;
}

export const Capabilities = ({ sectionRef, cardsContainerRef }: CapabilitiesProps) => (
  <section id="capabilities" ref={sectionRef} className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto">
    {/* Background Kanji: 技 (Gi - Technology / Technique) */}
    <div className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 pl-2 sm:pl-8" aria-hidden="true">
      <span className="kanji-bg text-[16rem] sm:text-[24rem] block">技</span>
    </div>

    <div className="relative z-10">
      <SuminagashiTitle text="Especialidades" className="mb-10" />

      <div ref={cardsContainerRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CAPABILITIES.map((cap) => (
          <LiquidCard
            key={cap.id}
            className="h-full p-6 sm:p-7"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#F4F4F5] tracking-tight mb-3">
                {cap.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-normal mb-6">
                {cap.description}
              </p>
            </div>

            <div className="pt-4 border-t suminagashi-divider flex flex-wrap items-center gap-2">
              {cap.techs.map((tech) => (
                <span
                  key={tech.key}
                  className="suminagashi-chip inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-mono text-zinc-300"
                >
                  <TechLogo tech={tech.key} className="w-3.5 h-3.5 text-[#a7b1c4] shrink-0" />
                  <span>{tech.label}</span>
                </span>
              ))}
            </div>
          </LiquidCard>
        ))}
      </div>
    </div>
  </section>
);
