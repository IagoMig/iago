import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 py-12 px-6 sm:px-12 border-t suminagashi-divider max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <span>© {new Date().getFullYear()} Iago Oliveira</span>
        <span>Taubaté, SP · Brasil</span>
      </div>
    </footer>
  );
};
