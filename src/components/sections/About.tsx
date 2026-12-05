import React from 'react';
import { ContributionCard } from '../ui/ContributionCard';
import { LiquidCard } from '../ui/LiquidCard';
import { LiquidPortrait } from '../ui/LiquidPortrait';
import { SuminagashiTitle } from '../ui/SuminagashiTitle';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto">
      {/* Background Kanji: 機 (Ki - Automation / Mechanism) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 pr-2 sm:pr-8" aria-hidden="true">
        <span className="kanji-bg text-[16rem] sm:text-[24rem] block">機</span>
      </div>

      <div className="relative z-10">
        <SuminagashiTitle text="Sobre" className="mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left column: Bio + Experiência & Formação cards */}
          <div className="lg:col-span-7 space-y-6">
            {/* Bio Header */}
            <LiquidCard as="div" className="p-6 sm:p-7">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F4F5] tracking-tight">
                    Iago Oliveira
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">
                    21 anos · Taubaté, SP
                  </span>
                </div>
                <p className="text-base text-zinc-400 leading-relaxed font-normal">
                  Me chamo Iago, tenho 21 anos. Sou desenvolvedor de sistemas operacionais, com foco na criação de aplicações que auxiliam no dia a dia da sua empresa.
                </p>
              </div>
            </LiquidCard>

            {/* 2-Column Suminagashi Dark-Metal Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Experiência */}
              <LiquidCard as="div" className="h-full p-5 sm:p-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-5 font-semibold">
                    Experiência
                  </h4>
                  <ul className="divide-y divide-[#707a8e]/20">
                    <li className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-2">
                      <div>
                        <h5 className="text-sm font-medium text-[#F4F4F5]">Gestamp Taubaté</h5>
                        <p className="text-xs text-zinc-400 mt-0.5">Analista DevOps | AI</p>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-400 shrink-0">06/2026 - Atual</span>
                    </li>

                    <li className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-2">
                      <div>
                        <h5 className="text-sm font-medium text-[#F4F4F5]">EG Mídia Digital</h5>
                        <p className="text-xs text-zinc-400 mt-0.5">Full-Stack Developer</p>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-400 shrink-0">10/2025 - 06/2026</span>
                    </li>

                    <li className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-2">
                      <div>
                        <h5 className="text-sm font-medium text-[#F4F4F5]">Next</h5>
                        <p className="text-xs text-zinc-400 mt-0.5">Desenvolvimento web</p>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-400 shrink-0">Freelancer</span>
                    </li>
                  </ul>
                </div>
              </LiquidCard>

              {/* Formação */}
              <LiquidCard as="div" className="h-full p-5 sm:p-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-5 font-semibold">
                    Formação
                  </h4>
                  <ul className="divide-y divide-[#707a8e]/20">
                    <li className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3">
                      <div>
                        <h5 className="text-sm font-medium text-[#F4F4F5]">Desenvolvimento de Sistemas</h5>
                        <p className="text-xs text-zinc-400 mt-0.5">ETEC</p>
                      </div>
                      <span className="text-xs font-mono text-zinc-400 shrink-0">Concluído</span>
                    </li>

                    <li className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3">
                      <div>
                        <h5 className="text-sm font-medium text-[#F4F4F5]">DevOps</h5>
                        <p className="text-xs text-zinc-400 mt-0.5">Anhanguera</p>
                      </div>
                      <span className="text-xs font-mono text-zinc-400 shrink-0">Cursando</span>
                    </li>
                  </ul>
                </div>
              </LiquidCard>
            </div>
          </div>

          {/* Right column: Interactive Photo <-> Drawing portrait */}
          <div className="lg:col-span-5">
            <LiquidPortrait />
          </div>
        </div>

        {/* Languages card */}
        <div className="mt-6">
          <LiquidCard as="div" className="p-6 sm:p-7">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-5 font-semibold">
                Idiomas
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
                <div className="md:col-span-3 flex items-center justify-between md:flex-col md:items-start gap-2">
                  <h5 className="text-sm font-medium text-[#F4F4F5]">Português</h5>
                  <span className="suminagashi-chip px-2.5 py-0.5 rounded-md text-[11px] font-mono text-zinc-300">
                    Nativo
                  </span>
                </div>

                <div className="md:col-span-3 pt-4 md:pt-0 border-t md:border-t-0 md:border-l suminagashi-divider md:pl-6 flex items-center justify-between md:flex-col md:items-start gap-2">
                  <h5 className="text-sm font-medium text-[#F4F4F5]">Inglês</h5>
                  <span className="suminagashi-chip px-2.5 py-0.5 rounded-md text-[11px] font-mono text-zinc-300">
                    C1
                  </span>
                </div>

                <div className="md:col-span-6 pt-4 md:pt-0 border-t md:border-t-0 md:border-l suminagashi-divider md:pl-6">
                  <div className="flex items-center justify-between md:justify-start gap-2.5 mb-2">
                    <h5 className="text-sm font-medium text-[#F4F4F5]">Espanhol</h5>
                    <span className="suminagashi-chip px-2.5 py-0.5 rounded-md text-[11px] font-mono text-zinc-300">
                      C1
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Utilizado no dia a dia da Gestamp, com conversação diária com a equipe de desenvolvimento argentina e espanhola.
                  </p>
                </div>
              </div>
            </div>
          </LiquidCard>
        </div>

        {/* Git activity highlight card (418 GitHub contributions + corporate Azure DevOps) */}
        <div className="mt-6">
          <ContributionCard />
        </div>
      </div>
    </section>
  );
};
