import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRefs {
  selectedWorkRef: React.RefObject<HTMLDivElement | null>;
  capabilitiesRef: React.RefObject<HTMLDivElement | null>;
  capabilitiesCardsRef: React.RefObject<HTMLDivElement | null>;
}

export const useScrollExperience = ({
  selectedWorkRef,
  capabilitiesRef,
  capabilitiesCardsRef,
}: ScrollRefs) => {
  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const mm = gsap.matchMedia();

    // DESKTOP EXPERIENCE: >= 1024px
    mm.add('(min-width: 1024px)', () => {
      // 2. CAPABILITIES: Z-DEPTH ENTRANCE (scale + opacity + y)
      if (capabilitiesRef.current && capabilitiesCardsRef.current) {
        const cards = capabilitiesCardsRef.current.querySelectorAll('.capability-card');
        
        gsap.fromTo(
          cards,
          {
            scale: 0.86,
            opacity: 0,
            y: 70,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: capabilitiesRef.current,
              start: 'top 75%',
              end: 'top 35%',
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => {
      mm.revert(); // Strict cleanup on unmount
    };
  }, [
          selectedWorkRef,
    capabilitiesRef,
    capabilitiesCardsRef,
  ]);
};

