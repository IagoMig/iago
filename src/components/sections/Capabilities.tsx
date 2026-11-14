import type { RefObject } from 'react';
import { CAPABILITIES } from '../../data/capabilities';
import { LiquidReveal } from '../ui/LiquidReveal';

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
      <LiquidReveal>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] mb-12">
          Especialidades
        </h2>
      </LiquidReveal>

      <div ref={cardsContainerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CAPABILITIES.map(cap => (
          <LiquidReveal key={cap.id} className="h-full">
            <article className="h-full p-6 sm:p-7 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-colors flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[#F4F4F5] tracking-tight mb-3">
                  {cap.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {cap.description}
                </p>
              </div>
            </article>
          </LiquidReveal>
        ))}
      </div>
    </div>
  </section>
);
