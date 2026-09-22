import React from 'react';

interface ChromeStarProps {
  className?: string;
  size?: number;
  rotation?: number;
}

export const ChromeStar: React.FC<ChromeStarProps> = ({
  className = '',
  size = 180,
  rotation = 0,
}) => {
  const idPrefix = React.useId().replace(/:/g, '');

  return (
    <div
      className={`relative select-none pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] drop-shadow-[0_0_20px_rgba(255,255,255,0.12)]"
      >
        <defs>
          {/* Chrome Metallic Specular Gradients */}
          <linearGradient id={`${idPrefix}-facet-tl`} x1="100" y1="10" x2="20" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#D8D8D8" />
            <stop offset="75%" stopColor="#4A4A4A" />
            <stop offset="100%" stopColor="#1E1E1E" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-facet-tr`} x1="100" y1="10" x2="180" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#999999" />
            <stop offset="70%" stopColor="#222222" />
            <stop offset="100%" stopColor="#555555" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-facet-bl`} x1="100" y1="190" x2="20" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECECEC" />
            <stop offset="45%" stopColor="#3A3A3A" />
            <stop offset="80%" stopColor="#1A1A1A" />
            <stop offset="100%" stopColor="#888888" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-facet-br`} x1="100" y1="190" x2="180" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#B0B0B0" />
            <stop offset="65%" stopColor="#2B2B2B" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          {/* Central Ridge Highlight */}
          <linearGradient id={`${idPrefix}-ridge-vert`} x1="100" y1="10" x2="100" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-ridge-horiz`} x1="10" y1="100" x2="190" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
          </linearGradient>

          {/* Core Specular Glow */}
          <radialGradient id={`${idPrefix}-specular-glow`} cx="100" cy="100" r="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#E5E5E5" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 4 Facets forming the 3D Beveled Star */}
        {/* Top-Left Facet */}
        <path
          d="M 100 12 C 100 60 60 100 12 100 L 100 100 Z"
          fill={`url(#${idPrefix}-facet-tl)`}
        />

        {/* Top-Right Facet */}
        <path
          d="M 100 12 C 100 60 140 100 188 100 L 100 100 Z"
          fill={`url(#${idPrefix}-facet-tr)`}
        />

        {/* Bottom-Left Facet */}
        <path
          d="M 100 188 C 100 140 60 100 12 100 L 100 100 Z"
          fill={`url(#${idPrefix}-facet-bl)`}
        />

        {/* Bottom-Right Facet */}
        <path
          d="M 100 188 C 100 140 140 100 188 100 L 100 100 Z"
          fill={`url(#${idPrefix}-facet-br)`}
        />

        {/* Outer Contour Edge Reflection Stroke */}
        <path
          d="M 100 12 C 100 60 60 100 12 100 C 60 100 100 140 100 188 C 100 140 140 100 188 100 C 140 100 100 60 100 12 Z"
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth="1"
        />

        {/* Ridge Crease Lines for 3D Bevel Edge */}
        <line x1="100" y1="12" x2="100" y2="188" stroke={`url(#${idPrefix}-ridge-vert)`} strokeWidth="1.2" />
        <line x1="12" y1="100" x2="188" y2="100" stroke={`url(#${idPrefix}-ridge-horiz)`} strokeWidth="1.2" />

        {/* Center Specular Glint */}
        <circle cx="100" cy="100" r="16" fill={`url(#${idPrefix}-specular-glow)`} />
        <circle cx="100" cy="100" r="2.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
};
