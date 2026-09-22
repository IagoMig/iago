import React from 'react';
import { CyberSigilSpine, CyberSigilWing, LiquidChromeRing } from './CyberSigilChrome';

export const CyberSigilBackdrop: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* 1. Top Right - Subtle Cyber-Sigil Wing behind Hero & Work transition */}
      <div 
        className="absolute top-[350px] -right-16 sm:-right-8 w-[320px] sm:w-[420px] opacity-[0.22] mix-blend-screen transition-opacity duration-1000"
        style={{
          transform: 'rotate(-8deg)',
        }}
      >
        <CyberSigilWing />
      </div>

      {/* 2. Mid Left - Slender Barbed Spine flanking Selected Work & Capabilities */}
      <div 
        className="absolute top-[1450px] -left-20 sm:-left-10 w-[240px] sm:w-[320px] opacity-[0.18] mix-blend-screen transition-opacity duration-1000"
        style={{
          transform: 'rotate(4deg)',
        }}
      >
        <CyberSigilSpine />
      </div>

      {/* 3. Mid Right - Flipped Cyber-Sigil Wing between Capabilities & About */}
      <div 
        className="absolute top-[2550px] -right-24 sm:-right-12 w-[340px] sm:w-[440px] opacity-[0.20] mix-blend-screen transition-opacity duration-1000"
        style={{
          transform: 'rotate(12deg)',
        }}
      >
        <CyberSigilWing flip />
      </div>

      {/* 4. Lower Left - Liquid Chrome Ring flanking Contact */}
      <div 
        className="absolute top-[3500px] -left-16 sm:-left-6 w-[220px] sm:w-[280px] opacity-[0.22] mix-blend-screen transition-opacity duration-1000"
        style={{
          transform: 'rotate(-15deg)',
        }}
      >
        <LiquidChromeRing />
      </div>
    </div>
  );
};
