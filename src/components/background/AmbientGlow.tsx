import React from 'react';

export const AmbientGlow: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Top Right Hero Glow */}
      <div 
        className="absolute -top-[10%] right-[5%] w-[650px] h-[650px] rounded-full opacity-[0.07] blur-[140px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(200,200,200,0.3) 40%, transparent 70%)',
        }}
      />

      {/* Center Section Soft Glow */}
      <div 
        className="absolute top-[45%] left-[10%] w-[500px] h-[500px] rounded-full opacity-[0.04] blur-[160px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
        }}
      />

      {/* Footer Ambient Glow */}
      <div 
        className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-[0.06] blur-[150px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom, rgba(255,255,255,0.7) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};
