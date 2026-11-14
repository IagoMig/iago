import type { RefObject } from 'react';
import { PROJECTS } from '../../data/projects';
import { LiquidReveal } from '../ui/LiquidReveal';

export const SelectedWork = ({ sectionRef }: { sectionRef?: RefObject<HTMLDivElement | null> }) => (
  <section id="projects" ref={sectionRef} className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto">
    {/* Background Kanji: 創 (Sō - Innovation / Creation) */}
    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 pr-2 sm:pr-8" aria-hidden="true">
      <span className="kanji-bg text-[16rem] sm:text-[24rem] block">創</span>
    </div>

    <div className="relative z-10">
      <LiquidReveal>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] mb-12">
          Projetos
        </h2>
      </LiquidReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map(project => (
          <LiquidReveal key={project.id} className="h-full">
            <article className="h-full p-6 sm:p-7 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 transition-colors flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold text-[#F4F4F5] tracking-tight mb-3">
                  {project.name}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400 truncate mr-3">
                  {project.techString}
                </span>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 hover:text-white transition-colors shrink-0 inline-flex items-center gap-1"
                  >
                    GitHub <span>↗</span>
                  </a>
                ) : (
                  <span className="text-zinc-400 shrink-0">Interno</span>
                )}
              </div>
            </article>
          </LiquidReveal>
        ))}
      </div>
    </div>
  </section>
);
