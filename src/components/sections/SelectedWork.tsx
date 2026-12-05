import type { RefObject } from 'react';
import { PROJECTS } from '../../data/projects';
import { LiquidCard } from '../ui/LiquidCard';
import { SuminagashiTitle } from '../ui/SuminagashiTitle';

export const SelectedWork = ({ sectionRef }: { sectionRef?: RefObject<HTMLDivElement | null> }) => (
  <section id="projects" ref={sectionRef} className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto">
    {/* Background Kanji: 創 (Sō - Innovation / Creation) */}
    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 pr-2 sm:pr-8" aria-hidden="true">
      <span className="kanji-bg text-[16rem] sm:text-[24rem] block">創</span>
    </div>

    <div className="relative z-10">
      <SuminagashiTitle text="Projetos" className="mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, index) => {
          const isFullWidth =
            PROJECTS.length % 2 === 1 && index === PROJECTS.length - 1;

          return (
            <LiquidCard
              key={project.id}
              wrapperClassName={isFullWidth ? 'md:col-span-2' : ''}
              className="h-full p-6 sm:p-7 group"
            >
              <div>
                <h3 className="text-xl font-semibold text-[#F4F4F5] tracking-tight mb-3">
                  {project.name}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed mb-5 font-normal">
                  {project.description}
                </p>

                {project.features && project.features.length > 0 && (
                  <ul className="flex flex-wrap gap-2 mb-6" aria-label="Funcionalidades">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="suminagashi-chip text-xs font-mono text-zinc-300/90 px-2.5 py-1 rounded-md"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t suminagashi-divider flex items-center justify-between text-xs font-mono">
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
            </LiquidCard>
          );
        })}
      </div>
    </div>
  </section>
);
