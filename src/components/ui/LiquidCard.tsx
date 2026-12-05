import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

interface LiquidCardBaseProps {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
}

interface LiquidArticleCardProps extends LiquidCardBaseProps {
  as?: 'article' | 'div';
  href?: never;
  target?: never;
  rel?: never;
}

interface LiquidAnchorCardProps extends LiquidCardBaseProps {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
}

export type LiquidCardProps = LiquidArticleCardProps | LiquidAnchorCardProps;

const EMERGE_DURATION = 1.15; // seconds for clean expulsion from behind the background

/**
 * Generates deterministic closed organic concentric suminagashi rings (matching the
 * background's marbled liquid-metal ribbons) unique to each card instance.
 */
function buildOrganicRingPath(
  cx: number,
  cy: number,
  radius: number,
  aspectX: number,
  aspectY: number,
  phaseA: number,
  phaseB: number,
  tilt: number
): string {
  const segments = 14;
  const pts: { x: number; y: number }[] = [];
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  for (let i = 0; i < segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const warp =
      1 +
      0.14 * Math.sin(theta * 2 + phaseA) +
      0.08 * Math.cos(theta * 3 - phaseB) +
      0.045 * Math.sin(theta * 4 + phaseA * 0.7);
    const lx = Math.cos(theta) * radius * aspectX * warp;
    const ly = Math.sin(theta) * radius * aspectY * warp;
    pts.push({
      x: cx + lx * cosT - ly * sinT,
      y: cy + lx * sinT + ly * cosT,
    });
  }

  // Smooth Catmull-Rom / quadratic midpoint closed curve
  let d = '';
  for (let i = 0; i < segments; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % segments];
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    if (i === 0) {
      const prev = pts[segments - 1];
      d = `M ${((prev.x + curr.x) * 0.5).toFixed(1)} ${((prev.y + curr.y) * 0.5).toFixed(1)}`;
    }
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  return `${d} Z`;
}

function buildSuminagashiCardBands(seed: number) {
  const s1 = ((seed * 37) % 100) / 100;
  const s2 = ((seed * 73 + 19) % 100) / 100;
  const s3 = ((seed * 53 + 41) % 100) / 100;

  // Offset focal marbling origin near one edge/corner so thick bands sweep across the plate
  const corners: [number, number][] = [
    [60 + s1 * 120, 340 - s2 * 70],
    [540 - s1 * 120, 50 + s2 * 70],
    [520 - s2 * 110, 350 - s1 * 65],
    [80 + s2 * 110, 45 + s1 * 65],
  ];
  const [cx, cy] = corners[seed % corners.length];
  const tilt = (s3 - 0.5) * 0.7;
  const phaseA = s1 * Math.PI * 2;
  const phaseB = s2 * Math.PI * 2;

  const radii = [76, 138, 204, 274, 348, 426, 510, 598];
  return radii.map((r, idx) => ({
    d: buildOrganicRingPath(
      cx,
      cy,
      r,
      1.26,
      0.86,
      phaseA + idx * 0.16,
      phaseB - idx * 0.12,
      tilt
    ),
    isPrimary: idx % 2 === 0,
  }));
}

export const LiquidCard: React.FC<LiquidCardProps> = (props) => {
  const { children, className = '', wrapperClassName = '' } = props;

  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const filterId = `liquid-expel-${uid}`;
  const bandGradId = `suminagashi-band-${uid}`;
  const rimGradId = `suminagashi-rim-${uid}`;

  const anchorRef = useRef<HTMLDivElement | null>(null);
  const emergeRef = useRef<HTMLDivElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);

  const seed =
    Array.from(uid).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 97, 7) + 1;

  const bands = useMemo(() => buildSuminagashiCardBands(seed), [seed]);

  const [visible, setVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Trigger once when entering viewport (>= 14%), stay completely still, reset only when fully off-screen
  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.14) {
            setVisible(true);
          } else if (!entry.isIntersecting) {
            setVisible(false);
          }
        }
      },
      { threshold: [0, 0.14] }
    );

    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  // Clean expulsion from behind the background: brief liquid deformation ONLY while emerging, then 100% normal & still
  useEffect(() => {
    const emergeEl = emergeRef.current;
    const dispEl = dispRef.current;
    const turbEl = turbRef.current;

    if (!emergeEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      emergeEl.style.opacity = '1';
      emergeEl.style.transform = 'none';
      emergeEl.style.filter = 'none';
      emergeEl.style.pointerEvents = 'auto';
      return;
    }

    if (!visible) {
      emergeEl.style.opacity = '0';
      emergeEl.style.transform = 'perspective(900px) translateZ(-120px) scale(0.84)';
      emergeEl.style.filter = 'none';
      emergeEl.style.pointerEvents = 'none';
      if (dispEl) dispEl.setAttribute('scale', '0');
      return;
    }

    let rafId = 0;
    let startTime = 0;

    emergeEl.style.pointerEvents = 'auto';

    const animate = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) / 1000;
      const t = Math.min(1, elapsed / EMERGE_DURATION);

      const easeOut = 1 - Math.pow(1 - t, 3.0);
      const opacity = Math.min(1, Math.pow(t / 0.62, 1.15));

      const z = -120 * (1 - easeOut);
      const stretchPulse = Math.sin(t * Math.PI) * (1 - t) * 0.032;
      const scaleX = 0.84 + 0.16 * easeOut + stretchPulse;
      const scaleY = 0.84 + 0.16 * easeOut - stretchPulse * 0.65;

      const warpEnvelope = Math.sin(Math.pow(t, 0.72) * Math.PI) * Math.pow(1 - t, 0.65);
      const dispScale = 22 * warpEnvelope;
      const blurPx = 7 * Math.pow(1 - t, 2.2);

      emergeEl.style.opacity = opacity.toFixed(3);
      emergeEl.style.transform = `perspective(900px) translateZ(${z.toFixed(1)}px) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;

      if (dispEl) {
        dispEl.setAttribute('scale', dispScale.toFixed(2));
      }
      if (turbEl) {
        const fx = 0.009 + 0.005 * (1 - t);
        const fy = 0.011 + 0.006 * (1 - t);
        turbEl.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`);
      }

      if (dispScale > 0.25 || blurPx > 0.12) {
        const blurPart = blurPx > 0.12 ? ` blur(${blurPx.toFixed(2)}px)` : '';
        emergeEl.style.filter = `url(#${filterId})${blurPart}`;
      } else {
        emergeEl.style.filter = 'none';
      }

      if (t < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        emergeEl.style.opacity = '1';
        emergeEl.style.transform = 'none';
        emergeEl.style.filter = 'none';
        if (dispEl) dispEl.setAttribute('scale', '0');
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [visible, filterId]);

  const sharedClassName = `liquid-surface-card ${className}`.trim();

  const innerContent = (
    <>
      {/* Authentic dark-metal suminagashi marbling texture strictly matching the background (non-luminous) */}
      <svg
        className="suminagashi-card-surface"
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bandGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262b36" stopOpacity="0.65" />
            <stop offset="38%" stopColor="#14171f" stopOpacity="0.82" />
            <stop offset="72%" stopColor="#2c3240" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#101218" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8590a5" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#353b4a" stopOpacity="0.16" />
            <stop offset="80%" stopColor="#778297" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#1c1f28" stopOpacity="0.10" />
          </linearGradient>
        </defs>

        {bands.map((band, idx) => (
          <g key={idx}>
            <path
              d={band.d}
              fill="none"
              stroke={`url(#${bandGradId})`}
              strokeWidth={band.isPrimary ? 26 : 19}
              strokeOpacity={band.isPrimary ? 0.72 : 0.45}
            />
            <path
              d={band.d}
              fill="none"
              stroke={`url(#${rimGradId})`}
              strokeWidth={1.1}
            />
          </g>
        ))}
      </svg>

      <div className="relative z-10 flex flex-col justify-between h-full">
        {children}
      </div>
    </>
  );

  const surfaceElement =
    props.as === 'a' ? (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={sharedClassName}
      >
        {innerContent}
      </a>
    ) : props.as === 'div' ? (
      <div className={sharedClassName}>
        {innerContent}
      </div>
    ) : (
      <article className={sharedClassName}>
        {innerContent}
      </article>
    );

  return (
    <div ref={anchorRef} className={`relative h-full ${wrapperClassName}`.trim()}>
      {/* Clean low-frequency liquid membrane warp (active ONLY while emerging) */}
      <svg className="liquid-filter-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id={filterId}
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.011 0.014"
              numOctaves={2}
              seed={seed}
              result="liquidMembrane"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="liquidMembrane"
              scale={0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div ref={emergeRef} className="liquid-emerge h-full">
        {surfaceElement}
      </div>
    </div>
  );
};
