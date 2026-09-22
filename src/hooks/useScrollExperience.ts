import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRefs {
  heroRef: React.RefObject<HTMLDivElement | null>;
  heroContentRef: React.RefObject<HTMLDivElement | null>;
  heroStarsRef: React.RefObject<HTMLDivElement | null>;
  selectedWorkRef: React.RefObject<HTMLDivElement | null>;
  capabilitiesRef: React.RefObject<HTMLDivElement | null>;
  capabilitiesCardsRef: React.RefObject<HTMLDivElement | null>;
}

export const useScrollExperience = ({
  heroRef,
  heroContentRef,
  heroStarsRef,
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
      // 1. HERO PINNED & SLIDE TRANSITION TO PROJECTS
      if (heroRef.current && heroContentRef.current && selectedWorkRef.current) {
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '+=80%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        heroTl.to(heroContentRef.current, {
          scale: 0.92,
          opacity: 0.15,
          y: -40,
          ease: 'power2.inOut',
        });

        if (heroStarsRef.current) {
          heroTl.to(
            heroStarsRef.current,
            {
              scale: 1.25,
              y: -50,
              opacity: 0.4,
              ease: 'power1.inOut',
            },
            '<'
          );
        }
      }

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
    heroRef,
    heroContentRef,
    heroStarsRef,
    selectedWorkRef,
    capabilitiesRef,
    capabilitiesCardsRef,
  ]);
};
