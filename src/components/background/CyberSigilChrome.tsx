import React from 'react';

interface SigilProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * CyberSigilSpine: Lateral barbed spine motif with sharp cyber-sigil thorns
 */
export const CyberSigilSpine: React.FC<SigilProps> = ({ className = '', style }) => {
  const id = React.useId().replace(/:/g, '');

  return (
    <div className={`select-none pointer-events-none ${className}`} style={style}>
      <svg
        viewBox="0 0 300 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_0_15px_rgba(255,255,255,0.18)] drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient id={`${id}-chrome1`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#8E8E93" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="#1C1C1E" />
            <stop offset="70%" stopColor="#636366" />
            <stop offset="88%" stopColor="#E5E5EA" />
            <stop offset="100%" stopColor="#2C2C2E" />
          </linearGradient>

          <linearGradient id={`${id}-chrome2`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#48484A" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#1C1C1E" />
            <stop offset="85%" stopColor="#D1D1D6" />
            <stop offset="100%" stopColor="#3A3A3C" />
          </linearGradient>

          <radialGradient id={`${id}-glint`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#E5E5EA" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central Barbed Blade Backbone */}
        <path
          d="M150 20 C155 120 185 180 230 220 C175 225 155 260 152 340 C165 310 210 320 250 360 C180 375 156 420 150 500 C145 420 120 375 50 360 C90 320 135 310 148 340 C145 260 125 225 70 220 C115 180 145 120 150 20 Z"
          fill={`url(#${id}-chrome1)`}
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.8"
        />

        {/* Outer Thorny Crescent Tendrils */}
        <path
          d="M150 80 C180 160 270 190 290 250 C260 235 220 235 190 265 C230 280 265 320 280 370 C240 340 195 345 170 380 C210 410 240 480 250 540 C220 490 180 470 150 520 C120 470 80 490 50 540 C60 480 90 410 130 380 C105 345 60 340 20 370 C35 320 70 280 110 265 C80 235 40 235 10 250 C30 190 120 160 150 80 Z"
          fill={`url(#${id}-chrome2)`}
          opacity="0.8"
        />

        {/* Needle-sharp Thorn Accents (Spikes) */}
        <path
          d="M150 20 L153 0 L156 20 Z M290 250 L300 252 L288 258 Z M10 250 L0 252 L12 258 Z M280 370 L295 378 L278 382 Z M20 370 L5 378 L22 382 Z"
          fill="#FFFFFF"
        />

        {/* Specular Glints on Nexus Nodes */}
        <circle cx="150" cy="220" r="14" fill={`url(#${id}-glint)`} />
        <circle cx="150" cy="220" r="2" fill="#FFFFFF" />
        <circle cx="150" cy="360" r="18" fill={`url(#${id}-glint)`} />
        <circle cx="150" cy="360" r="2.5" fill="#FFFFFF" />
        <circle cx="150" cy="500" r="12" fill={`url(#${id}-glint)`} />
        <circle cx="150" cy="500" r="1.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

/**
 * CyberSigilWing: Asymmetrical barbed liquid chrome wing for screen corners & edges
 */
export const CyberSigilWing: React.FC<SigilProps & { flip?: boolean }> = ({ className = '', style, flip = false }) => {
  const id = React.useId().replace(/:/g, '');

  return (
    <div
      className={`select-none pointer-events-none ${className}`}
      style={{
        ...style,
        transform: `${style?.transform || ''} ${flip ? 'scaleX(-1)' : ''}`,
      }}
    >
      <svg
        viewBox="0 0 400 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_0_20px_rgba(255,255,255,0.15)] drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)]"
      >
        <defs>
          <linearGradient id={`${id}-wing-chrome`} x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#AEAEB2" />
            <stop offset="40%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#1C1C1E" />
            <stop offset="65%" stopColor="#636366" />
            <stop offset="85%" stopColor="#E5E5EA" />
            <stop offset="100%" stopColor="#2C2C2E" />
          </linearGradient>

          <linearGradient id={`${id}-ridge`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#636366" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Primary Thorny Arc Wave */}
        <path
          d="M10 180 C80 120 160 80 240 60 C190 85 160 120 180 150 C230 110 290 80 370 70 C310 100 270 140 280 180 C320 150 360 140 395 145 C340 180 290 220 270 270 C250 210 200 190 150 200 C190 220 210 260 200 300 C170 240 110 220 50 240 C90 250 110 280 105 320 C80 260 40 220 10 180 Z"
          fill={`url(#${id}-wing-chrome)`}
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.75"
        />

        {/* Spine Sharp Ridge Line */}
        <path
          d="M15 180 C90 125 170 85 240 60 M180 150 C240 115 300 85 370 70 M280 180 C330 155 365 145 395 145"
          stroke={`url(#${id}-ridge)`}
          strokeWidth="1.2"
        />

        {/* Sharp Spikes on Perimeter */}
        <polygon points="370,70 385,62 372,75" fill="#FFFFFF" />
        <polygon points="395,145 405,143 394,152" fill="#FFFFFF" />
        <polygon points="270,270 278,285 266,275" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

/**
 * LiquidChromeRing: Molten liquid mercury halo with barbed gothic teeth
 */
export const LiquidChromeRing: React.FC<SigilProps> = ({ className = '', style }) => {
  const id = React.useId().replace(/:/g, '');

  return (
    <div className={`select-none pointer-events-none ${className}`} style={style}>
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]"
      >
        <defs>
          <linearGradient id={`${id}-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="22%" stopColor="#8E8E93" />
            <stop offset="48%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="#141416" />
            <stop offset="75%" stopColor="#A1A1AA" />
            <stop offset="100%" stopColor="#27272A" />
          </linearGradient>

          <radialGradient id={`${id}-center-sheen`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#71717A" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Center Sheen */}
        <circle cx="160" cy="160" r="90" fill={`url(#${id}-center-sheen)`} />

        {/* Barbed Liquid Ring */}
        <path
          d="M160 40 C180 70 210 80 240 65 C230 95 245 120 275 125 C250 145 255 175 280 190 C250 195 240 225 255 255 C225 240 200 255 190 280 C175 250 145 250 130 280 C120 255 95 240 65 255 C80 225 70 195 40 190 C65 175 70 145 45 125 C75 120 90 95 80 65 C110 80 140 70 160 40 Z"
          fill={`url(#${id}-ring)`}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="0.8"
        />

        {/* Inner Liquid Hollow */}
        <circle
          cx="160"
          cy="160"
          r="65"
          fill="#050505"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="0.75"
        />

        {/* Cardinal Needle Thorns */}
        <polygon points="160,25 163,40 157,40" fill="#FFFFFF" />
        <polygon points="160,295 163,280 157,280" fill="#FFFFFF" />
        <polygon points="25,160 40,163 40,157" fill="#FFFFFF" />
        <polygon points="295,160 280,163 280,157" fill="#FFFFFF" />
      </svg>
    </div>
  );
};
