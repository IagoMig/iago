import React from 'react';
import { LiquidReveal } from '../ui/LiquidReveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto">
      {/* Background Kanji: 機 (Ki - Automation / Mechanism) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 pr-2 sm:pr-8" aria-hidden="true">
        <span className="kanji-bg text-[16rem] sm:text-[24rem] block">機</span>
      </div>

      <div className="relative z-10">
        <LiquidReveal>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] mb-12">
            Sobre
          </h2>
        </LiquidReveal>

        <LiquidReveal>
          <div className="space-y-12">
            {/* Bio Header */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F4F5] tracking-tight">
                  Iago Oliveira
                </h3>
                <span className="text-xs font-mono text-zinc-400">
                  21 anos · Taubaté, SP
                </span>
              </div>
              <p className="text-base text-zinc-400 leading-relaxed max-w-2xl font-normal">
                Desenvolvedor full-stack e analista de sistemas. Focado na criação de aplicações web, APIs e automações industriais integradas a sistemas legados.
              </p>
            </div>

            {/* 2-Column Clean Lists with thin 1px dividers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 pt-8 border-t border-[#27272A]">
              {/* Experiência */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-6 font-semibold">
                  Experiência
                </h4>
                <ul className="divide-y divide-[#27272A]">
                  <li className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-[#F4F4F5]">Gestamp Taubaté</h5>
                      <p className="text-xs text-zinc-400 mt-0.5">Analista de Sistemas</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 shrink-0">Atual</span>
                  </li>

                  <li className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-[#F4F4F5]">EG Mídia Digital</h5>
                      <p className="text-xs text-zinc-400 mt-0.5">Desenvolvedor Full-Stack</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 shrink-0">Atual</span>
                  </li>

                  <li className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-[#F4F4F5]">NextDev</h5>
                      <p className="text-xs text-zinc-400 mt-0.5">Engenharia Web</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 shrink-0">Atual</span>
                  </li>
                </ul>
              </div>

              {/* Formação */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-6 font-semibold">
                  Formação
                </h4>
                <ul className="divide-y divide-[#27272A]">
                  <li className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-[#F4F4F5]">Desenvolvimento de Sistemas</h5>
                      <p className="text-xs text-zinc-400 mt-0.5">ETEC</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 shrink-0">Concluído</span>
                  </li>

                  <li className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-[#F4F4F5]">DevOps</h5>
                      <p className="text-xs text-zinc-400 mt-0.5">Anhanguera</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 shrink-0">Cursando</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </LiquidReveal>
      </div>
    </section>
  );
};
