import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = 'iago@lunaris.agency';
  const phone = '41991091473';
  const phoneFormatted = '(41) 99109-1473';

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-20 py-10 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto"
    >
      {/* SVG Definitions for Liquid Chrome Gradient on Icons */}
      <svg width="0" height="0" className="absolute pointer-events-none opacity-0" aria-hidden="true">
        <defs>
          <linearGradient id="chromeIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#D4D4D8" />
            <stop offset="45%" stopColor="#71717A" />
            <stop offset="55%" stopColor="#F4F4F5" />
            <stop offset="80%" stopColor="#52525B" />
            <stop offset="100%" stopColor="#E4E4E7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Liquid Metal Molten Section Plate */}
      <div className="liquid-metal-plate p-5 sm:p-7 lg:p-9 relative overflow-hidden">
        
        {/* Liquid Metal Molten Canvas Backdrop */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit] z-0">
          {/* Specular Liquid Glaze Sheen */}
          <div className="liquid-sheen-glaze" />

          {/* Liquid Mercury Molten Curves */}
          <svg 
            className="liquid-metal-stream absolute -top-[25%] -left-[10%] w-[125%] h-[150%] opacity-60 mix-blend-screen pointer-events-none" 
            viewBox="0 0 1000 600" 
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="mercuryGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
                <stop offset="20%" stopColor="#71717A" stopOpacity="0.2" />
                <stop offset="40%" stopColor="#F4F4F5" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#18181B" stopOpacity="0.1" />
                <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#52525B" stopOpacity="0.25" />
              </linearGradient>
              <linearGradient id="mercuryGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E4E4E7" stopOpacity="0.65" />
                <stop offset="25%" stopColor="#3F3F46" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.9" />
                <stop offset="75%" stopColor="#27272A" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#D4D4D8" stopOpacity="0.55" />
              </linearGradient>
              <radialGradient id="mercurySpot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
                <stop offset="45%" stopColor="#A1A1AA" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#18181B" stopOpacity="0" />
              </radialGradient>
              <filter id="mercuryBlur">
                <feGaussianBlur stdDeviation="18" />
              </filter>
            </defs>

            {/* Molten Liquid Waves */}
            <path 
              d="M-100,260 C140,70 340,490 620,170 C840,-50 940,390 1100,150 L1100,650 L-100,650 Z" 
              fill="url(#mercuryGrad1)" 
              filter="url(#mercuryBlur)"
            />
            <path 
              d="M-100,370 C180,490 440,110 720,330 C900,490 990,210 1100,290 L1100,650 L-100,650 Z" 
              fill="url(#mercuryGrad2)" 
              filter="url(#mercuryBlur)"
              opacity="0.85"
            />
            {/* Liquid Mercury Hotspots */}
            <ellipse cx="260" cy="170" rx="240" ry="100" fill="url(#mercurySpot)" transform="rotate(-16 260 170)" />
            <ellipse cx="790" cy="370" rx="280" ry="120" fill="url(#mercurySpot)" transform="rotate(14 790 370)" />
          </svg>
        </div>

        {/* Section Header - Compact Monumental Metallic */}
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10 relative z-10">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-none metallic-text">
            CONTATO<span className="text-neutral-500">.</span>
          </h2>
        </div>

        {/* 4 Compact Chromed Contact Cards Grid (4 columns on lg) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative z-10">
          
          {/* 1. GITHUB CARD */}
          <a
            href="https://github.com/IagoMig"
            target="_blank"
            rel="noopener noreferrer"
            className="compact-metal-card group p-4 sm:p-5 flex flex-col justify-between min-h-[120px] cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg bg-black/70 border border-white/20 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] group-hover:border-white/50 group-hover:scale-105 transition-all duration-300">
                <svg className="w-5 h-5 drop-shadow-[0_2px_6px_rgba(255,255,255,0.3)]" viewBox="0 0 24 24" fill="url(#chromeIconGrad)">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </div>
              <span className="font-mono text-xs text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                ↗
              </span>
            </div>
            <div className="mt-3">
              <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400 uppercase block mb-0.5">
                GITHUB
              </span>
              <div className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-neutral-200 transition-colors">
                IagoMig
              </div>
            </div>
          </a>

          {/* 2. LINKEDIN CARD */}
          <a
            href="https://www.linkedin.com/in/iago-oliveira-53b8013ab/"
            target="_blank"
            rel="noopener noreferrer"
            className="compact-metal-card group p-4 sm:p-5 flex flex-col justify-between min-h-[120px] cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg bg-black/70 border border-white/20 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] group-hover:border-white/50 group-hover:scale-105 transition-all duration-300">
                <svg className="w-4 h-4 drop-shadow-[0_2px_6px_rgba(255,255,255,0.3)]" viewBox="0 0 24 24" fill="url(#chromeIconGrad)">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <span className="font-mono text-xs text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                ↗
              </span>
            </div>
            <div className="mt-3">
              <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400 uppercase block mb-0.5">
                LINKEDIN
              </span>
              <div className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-neutral-200 transition-colors truncate">
                Iago Oliveira
              </div>
            </div>
          </a>

          {/* 3. TELEFONE / WHATSAPP CARD */}
          <div className="compact-metal-card group p-4 sm:p-5 flex flex-col justify-between min-h-[120px]">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg bg-black/70 border border-white/20 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] group-hover:border-white/50 group-hover:scale-105 transition-all duration-300">
                <svg className="w-4 h-4 drop-shadow-[0_2px_6px_rgba(255,255,255,0.3)]" viewBox="0 0 24 24" fill="url(#chromeIconGrad)">
                  <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1.02 1.02 0 0 0-1.02.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.21a.96.96 0 0 0 .25-1A11.36 11.36 0 0 1 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1zM19 12h2a9 9 0 0 0-9-9v2c3.87 0 7 3.13 7 7zm-4 0h2a5 5 0 0 0-5-5v2a3 3 0 0 1 3 3z" />
                </svg>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopy(phone, 'phone')}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-white/30 transition-all cursor-pointer"
                  title="Copiar telefone"
                >
                  {copiedPhone ? '✓' : 'Copiar'}
                </button>
                <a
                  href={`https://wa.me/55${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-neutral-400 hover:text-white transition-all"
                  title="Abrir no WhatsApp"
                >
                  ↗
                </a>
              </div>
            </div>
            <div className="mt-3">
              <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400 uppercase block mb-0.5">
                WHATSAPP
              </span>
              <a
                href={`https://wa.me/55${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-bold tracking-tight text-white hover:text-neutral-200 transition-colors block"
              >
                {phoneFormatted}
              </a>
            </div>
          </div>

          {/* 4. EMAIL CARD */}
          <div className="compact-metal-card group p-4 sm:p-5 flex flex-col justify-between min-h-[120px]">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg bg-black/70 border border-white/20 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] group-hover:border-white/50 group-hover:scale-105 transition-all duration-300">
                <svg className="w-4 h-4 drop-shadow-[0_2px_6px_rgba(255,255,255,0.3)]" viewBox="0 0 24 24" fill="url(#chromeIconGrad)">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopy(email, 'email')}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-white/30 transition-all cursor-pointer"
                  title="Copiar e-mail"
                >
                  {copiedEmail ? '✓' : 'Copiar'}
                </button>
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-xs text-neutral-400 hover:text-white transition-all"
                  title="Enviar e-mail"
                >
                  ↗
                </a>
              </div>
            </div>
            <div className="mt-3">
              <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400 uppercase block mb-0.5">
                E-MAIL DIRETO
              </span>
              <a
                href={`mailto:${email}`}
                className="text-xs sm:text-[13px] font-bold tracking-tight text-white hover:text-neutral-200 transition-colors break-all block"
              >
                {email}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


