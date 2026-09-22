import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <nav className="pointer-events-auto navbar-liquid-sigil flex items-center justify-between w-full max-w-6xl px-4 sm:px-7 py-2 sm:py-2.5 relative group">
        
        {/* SVG Chrome Gradient Definitions for Navbar Accents */}
        <svg width="0" height="0" className="absolute pointer-events-none opacity-0" aria-hidden="true">
          <defs>
            <linearGradient id="navCyberChrome" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="20%" stopColor="#D4D4D8" />
              <stop offset="45%" stopColor="#71717A" />
              <stop offset="55%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#A1A1AA" />
            </linearGradient>
            <linearGradient id="navMoltenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
              <stop offset="30%" stopColor="#71717A" stopOpacity="0.08" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#27272A" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>

        {/* Left Cyber-Sigilism Barbed Clasp */}
        <div className="absolute -left-3 sm:-left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-20 w-6 sm:w-7 h-10 sm:h-12 flex items-center justify-center">
          <svg viewBox="0 0 28 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
            <path
              d="M26 4 C16 12 6 18 2 24 C6 22 14 23 20 24 C10 26 4 30 0 40 C6 35 14 33 24 42 C18 35 17 30 20 24 C18 18 21 12 26 4 Z"
              fill="url(#navCyberChrome)"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="0.5"
            />
            <polygon points="2,24 0,23 3,25" fill="#FFFFFF" />
            <polygon points="0,40 -2,42 2,41" fill="#FFFFFF" />
            <polygon points="26,4 28,1 24,3" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Right Cyber-Sigilism Barbed Clasp (Mirrored) */}
        <div className="absolute -right-3 sm:-right-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-20 w-6 sm:w-7 h-10 sm:h-12 flex items-center justify-center transform scale-x-[-1]">
          <svg viewBox="0 0 28 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
            <path
              d="M26 4 C16 12 6 18 2 24 C6 22 14 23 20 24 C10 26 4 30 0 40 C6 35 14 33 24 42 C18 35 17 30 20 24 C18 18 21 12 26 4 Z"
              fill="url(#navCyberChrome)"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="0.5"
            />
            <polygon points="2,24 0,23 3,25" fill="#FFFFFF" />
            <polygon points="0,40 -2,42 2,41" fill="#FFFFFF" />
            <polygon points="26,4 28,1 24,3" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Internal Molten Liquid Chrome Wave Stream */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full z-0 opacity-40 mix-blend-screen">
          <svg className="w-full h-full" viewBox="0 0 1000 60" preserveAspectRatio="none" fill="none">
            <path
              d="M-50 30 C150 5 350 55 550 20 C750 -10 850 50 1050 25 L1050 65 L-50 65 Z"
              fill="url(#navMoltenGrad)"
            />
          </svg>
        </div>

        {/* Brand / Logo */}
        <a href="#" className="flex items-center group/brand relative z-10 py-0.5">
          <span className="navbar-brand-name">
            Iago Oliveira
          </span>
        </a>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center gap-7 text-xs font-mono uppercase tracking-[0.2em] font-medium text-neutral-400 relative z-10">
          <a href="#projects" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all">
            Projetos
          </a>
          <a href="#capabilities" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all">
            Especialidades
          </a>
          <a href="#about" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all">
            Sobre
          </a>
          <a href="#contact" className="hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all">
            Contato
          </a>
        </div>

        {/* Right Action - Milled Liquid Chrome Button */}
        <div className="flex items-center gap-3 relative z-10">
          <a
            href="#contact"
            className="metallic-github-btn px-4 sm:px-5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-white hover:text-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] flex items-center gap-1.5"
          >
            <span>Contato</span>
            <span className="text-[10px] text-neutral-300 font-mono">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

