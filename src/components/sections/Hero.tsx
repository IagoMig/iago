import React from 'react';
import { Button } from '../ui/Button';
import { ChromeStar } from '../background/ChromeStar';

interface HeroProps {
  heroRef?: React.RefObject<HTMLDivElement | null>;
  contentRef?: React.RefObject<HTMLDivElement | null>;
  starsRef?: React.RefObject<HTMLDivElement | null>;
}

export const Hero: React.FC<HeroProps> = ({
  heroRef,
  contentRef,
  starsRef,
}) => {
  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center py-20 px-6 sm:px-12 max-w-7xl mx-auto overflow-visible"
    >
      {/* Main Hero Body */}
      <div 
        ref={contentRef}
        className="relative z-10 my-auto flex flex-col items-start max-w-4xl pt-8"
      >
        {/* Monumental Name Headline - Pure Identity */}
        <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[9.5rem] font-black tracking-tight uppercase leading-[0.88] mb-12 select-none">
          <span className="metallic-text block">IAGO</span>
          <span className="metallic-text-silver block">
            OLIVEIRA<span className="text-neutral-600">.</span>
          </span>
        </h1>

        {/* Dual Actions */}
        <div className="flex flex-wrap items-center gap-4">
          <Button
            size="lg"
            variant="primary"
            asLink
            href="#projects"
            className="text-sm font-semibold tracking-tight shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            Ver Projetos Selecionados
            <span className="ml-2 font-mono">↗</span>
          </Button>

          <Button
            size="lg"
            variant="secondary"
            asLink
            href="#contact"
            className="text-sm font-medium tracking-tight"
          >
            Entrar em Contato
          </Button>
        </div>
      </div>

      {/* Floating Chrome Stars Group (Right Side - Matching Reference) */}
      <div
        ref={starsRef}
        className="absolute top-1/2 -translate-y-1/2 right-0 md:right-8 lg:right-16 pointer-events-none hidden sm:block z-20"
        aria-hidden="true"
      >
        {/* Primary Large Chrome Star */}
        <div className="relative">
          <ChromeStar
            size={230}
            rotation={6}
            className="animate-[float_6s_ease-in-out_infinite]"
          />

          {/* Secondary Medium Chrome Star */}
          <div className="absolute -top-14 -right-10">
            <ChromeStar
              size={120}
              rotation={-18}
              className="animate-[float_5s_ease-in-out_infinite_reverse]"
            />
          </div>

          {/* Tertiary Subtle Micro Star */}
          <div className="absolute -bottom-8 right-6">
            <ChromeStar
              size={54}
              rotation={28}
              className="animate-[float_7s_ease-in-out_infinite]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};




