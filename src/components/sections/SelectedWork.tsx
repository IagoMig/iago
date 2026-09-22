import React from 'react';
import { PROJECTS } from '../../data/projects';

interface SelectedWorkProps {
  sectionRef?: React.RefObject<HTMLDivElement | null>;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ sectionRef }) => {
  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-20 py-24 sm:py-36 px-6 sm:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header with Monumental Metallic Chrome Typography */}
      <div className="flex flex-col items-start max-w-3xl mb-14 sm:mb-16">
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-[0.94] select-none">
          <span className="metallic-text block">PROJETOS</span>
          <span className="metallic-text-silver block">
            SELECIONADOS<span className="text-neutral-600">.</span>
          </span>
        </h2>
      </div>

      {/* Bento Grid - Heavy Metallic Finish */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {PROJECTS.map((project, index) => {
          const isWide = index === 0 || index === 3;
          const colSpanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
          const visiblePillars = isWide ? project.pillars : project.pillars.slice(0, 2);
          const pillarColsClass = isWide ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2';

          return (
            <div
              key={project.id}
              className={`bento-metallic-card ${colSpanClass} p-8 sm:p-12 flex flex-col justify-between`}
            >
              <div className="relative z-10">
                {/* Top Row: Milled Metallic GitHub Button */}
                <div className="flex items-center justify-end mb-8">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="metallic-github-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono text-neutral-200 hover:text-white transition-all group select-none"
                    >
                      <svg
                        className="w-4 h-4 fill-current text-neutral-300 group-hover:text-white transition-colors"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span className="font-semibold tracking-wider">GitHub</span>
                      <span className="text-neutral-400 font-sans group-hover:text-white transition-colors">↗</span>
                    </a>
                  )}
                </div>

                {/* Monumental Liquid Chrome Project Title */}
                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase select-none mb-10">
                  <span className="metallic-text drop-shadow-[0_4px_25px_rgba(255,255,255,0.12)]">
                    {project.name}
                  </span>
                </h3>

                {/* Metallic Specular Divider */}
                <div className="metallic-divider mb-8" />

                {/* Module Titles with Silver Chrome Finish */}
                <div className={`grid ${pillarColsClass} gap-6`}>
                  {visiblePillars.map((pillar) => (
                    <h4
                      key={pillar.title}
                      className="text-sm sm:text-base font-extrabold uppercase tracking-tight select-none metallic-text-silver"
                    >
                      {pillar.title}
                    </h4>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
