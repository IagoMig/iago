import React from 'react';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-20 py-12 sm:py-16 px-6 sm:px-12 max-w-7xl mx-auto"
    >
      {/* Intense Metallic Plate - Compact & Dense */}
      <div className="intense-metallic-plate p-6 sm:p-8 lg:p-10">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
            <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight select-none">
              <span className="metallic-text drop-shadow-[0_4px_25px_rgba(255,255,255,0.18)]">
                IAGO OLIVEIRA
              </span>
            </h3>

            <div className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase">
              <span className="metallic-text-silver font-bold">21 ANOS</span>
              <span className="text-neutral-600">/</span>
              <span className="text-neutral-300">TAUBATÉ - SP</span>
            </div>
          </div>

          <p className="about-summary">Desenvolvedor full-stack e analista de sistemas. Interfaces, aplicações web e integrações.</p>
          <div className="metallic-divider my-6 sm:my-8" />

          {/* Compact 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* Left: Atuação (Span 7) */}
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[11px] font-mono metallic-text-silver uppercase tracking-widest font-semibold block mb-2">
                ATUAÇÃO ATUAL
              </span>

              <div className="space-y-2.5">
                {/* Role 1 */}
                <div className="metallic-strip p-3.5 px-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight truncate">
                      GESTAMP TAUBATÉ
                    </h4>
                    <span className="text-xs font-mono text-neutral-400 block">
                      Analista de Sistemas
                    </span>
                  </div>
                  <span className="metallic-pill px-3 py-0.5 rounded-full text-[11px] font-mono text-neutral-200 shrink-0 font-medium">
                    Atual
                  </span>
                </div>

                {/* Role 2 */}
                <div className="metallic-strip p-3.5 px-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight truncate">
                      EG MÍDIA DIGITAL
                    </h4>
                    <span className="text-xs font-mono text-neutral-400 block">
                      Desenvolvedor Full-Stack
                    </span>
                  </div>
                  <span className="metallic-pill px-3 py-0.5 rounded-full text-[11px] font-mono text-neutral-200 shrink-0 font-medium">
                    Atual
                  </span>
                </div>

                {/* Role 3 */}
                <div className="metallic-strip p-3.5 px-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight truncate">
                      NextDev
                    </h4>
                    <span className="text-xs font-mono text-neutral-400 block">
                      Engenharia & Soluções Web
                    </span>
                  </div>
                  <span className="metallic-pill px-3 py-0.5 rounded-full text-[11px] font-mono text-neutral-200 shrink-0 font-medium">
                    Atual
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Certificações (Span 5) */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[11px] font-mono metallic-text-silver uppercase tracking-widest font-semibold block mb-2">
                CERTIFICAÇÕES & FORMAÇÃO
              </span>

              <div className="space-y-2.5">
                {/* Cert 1 */}
                <div className="metallic-strip p-3.5 px-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight truncate">
                      DESENVOLVIMENTO DE SISTEMAS
                    </h4>
                    <span className="text-xs font-mono text-neutral-400 block">
                      ETEC
                    </span>
                  </div>
                  <span className="metallic-pill px-3 py-0.5 rounded-full text-[11px] font-mono text-neutral-200 shrink-0 font-medium">
                    Concluído
                  </span>
                </div>

                {/* Cert 2 */}
                <div className="metallic-strip p-3.5 px-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight truncate">
                      DEVOPS
                    </h4>
                    <span className="text-xs font-mono text-neutral-400 block">
                      Anhanguera
                    </span>
                  </div>
                  <span className="metallic-pill px-3 py-0.5 rounded-full text-[11px] font-mono text-neutral-200 shrink-0 font-medium">
                    Cursando
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};



