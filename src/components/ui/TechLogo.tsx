import React from 'react';

export type TechKey =
  | 'java'
  | 'js'
  | 'ts'
  | 'sql'
  | 'sap'
  | 'abap'
  | 'angular'
  | 'node'
  | 'csharp'
  | 'python';

interface TechLogoProps {
  tech: TechKey;
  className?: string;
}

/**
 * Monochrome forged-steel / silver SVG technology marks strictly harmonized
 * with the site's obsidian & metallic suminagashi palette (zero neon/glow).
 */
export const TechLogo: React.FC<TechLogoProps> = ({ tech, className = 'w-4 h-4' }) => {
  switch (tech) {
    case 'js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M10.5 11v5.2c0 1.3-.7 2-2 2-.8 0-1.4-.3-1.8-.9M13.8 16.9c.4.8 1.2 1.3 2.3 1.3 1.3 0 2.2-.7 2.2-1.8 0-1-.6-1.5-1.8-1.9l-.6-.2c-1-.4-1.6-.8-1.6-1.7 0-.9.8-1.6 1.9-1.6.9 0 1.5.3 1.9 1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ts':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M6.5 11.2h5.2M9.1 11.2V18M13.8 16.9c.4.8 1.2 1.2 2.2 1.2 1.3 0 2.2-.7 2.2-1.7 0-1-.6-1.5-1.8-1.9l-.6-.2c-1-.3-1.6-.8-1.6-1.6 0-.9.8-1.6 1.9-1.6.9 0 1.5.3 1.9 1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'angular':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 3.5 5.6 4.9 16.8 12 21.5l7.1-4.7 1.4-11.2L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.8 7.8 16.2M12 6.8l4.2 9.4M9.4 13.4h5.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.2 16 9.5v4.6L12 16.4 8 14.1V9.5L12 7.2Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
            opacity="0.7"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 10.5h9.5v4.2a4.3 4.3 0 0 1-4.3 4.3h-.9a4.3 4.3 0 0 1-4.3-4.3v-4.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 11.5h1.6a2 2 0 0 1 0 4H16"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9.5 7.8c0-1.1 1.2-1.4 1.2-2.5M13 7.8c0-1.1 1.2-1.4 1.2-2.5M5.5 21h11.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'csharp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M11.4 9.5a3.2 3.2 0 1 0 0 5M14.4 9.8v4.4M16.5 9.8v4.4M13.5 11.2h4M13.5 12.9h4"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M2.5 7h19l-6.2 10H2.5V7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M6.8 10.7c-.8 0-1.3.3-1.3.8 0 1 2.2.7 2.2 1.8 0 .6-.6 1-1.4 1-.6 0-1-.2-1.2-.5M9.5 14.3l1.3-3.6 1.3 3.6M10 13.2h1.6M13.8 14.3v-3.6h1.2a1 1 0 0 1 0 2h-1.2"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'abap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3.5 5.5h17l-3.2 13h-13.8v-13Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 9.5 6.3 12l2.2 2.5M14.3 9.5 16.5 12l-2.2 2.5M12.2 8.8l-1.6 6.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.8 3.5c-3 0-2.8 1.3-2.8 1.3v2h5.2v.8H7.2S4.5 7.3 4.5 10.6c0 3.3 2.3 3.2 2.3 3.2h1.4v-1.8s-.1-2.3 2.3-2.3h4s2.2 0 2.2-2.2V5.3s.3-1.8-4.9-1.8Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 20.5c3 0 2.8-1.3 2.8-1.3v-2H9.8v-.8h7s2.7.3 2.7-3c0-3.3-2.3-3.2-2.3-3.2h-1.4V12s.1 2.3-2.3 2.3h-4s-2.2 0-2.2 2.2v2.2s-.3 1.8 4.9 1.8Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="5.7" r="0.7" fill="currentColor" />
          <circle cx="13.8" cy="18.3" r="0.7" fill="currentColor" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.7" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4.8 6.2v11.6c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7V6.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4.8 12c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7"
            stroke="currentColor"
            strokeWidth="1.35"
            opacity="0.75"
          />
        </svg>
      );
  }
};
