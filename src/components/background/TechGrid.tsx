import React from 'react';

export const TechGrid: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden" 
      aria-hidden="true"
    >
      {/* 1px Technical Grid */}
      <div 
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.7) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Large Subtle Orbital Arcs (Matching Reference) */}
      <svg 
        className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1600px] h-[1600px] opacity-[0.05] pointer-events-none"
        viewBox="0 0 1600 1600" 
        fill="none"
      >
        <circle cx="800" cy="800" r="780" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="800" cy="800" r="620" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="800" cy="800" r="460" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="800" cy="800" r="300" stroke="#FFFFFF" strokeWidth="1" />
      </svg>

      {/* Structural Vertical Alignment Guides */}
      <div className="absolute inset-x-0 mx-auto max-w-7xl h-full border-x border-white/[0.02]" />
    </div>
  );
};
