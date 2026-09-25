import { useId } from 'react';

/** Decorative chrome engraving, kept separate from readable typography. */
export function SigilMark({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`sigil-mark ${className}`} viewBox="0 0 180 100" fill="none" aria-hidden="true">
      <defs><linearGradient id={id} x1="25" y1="0" x2="145" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#f6f7fa" /><stop offset=".38" stopColor="#626670" /><stop offset=".54" stopColor="#e8eaee" /><stop offset="1" stopColor="#454952" /></linearGradient></defs>
      <g stroke={`url(#${id})`} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M90 7C85 32 80 42 63 50C80 53 86 65 90 93C94 65 100 53 117 50C100 42 95 32 90 7Z" />
        <path d="M7 25C33 46 52 31 72 47C57 49 45 56 24 76C47 64 61 69 78 58M173 25C147 46 128 31 108 47C123 49 135 56 156 76C133 64 119 69 102 58" />
        <path d="M43 12C55 29 59 35 78 39M137 12C125 29 121 35 102 39M57 88C70 76 74 73 83 67M123 88C110 76 106 73 97 67" />
      </g>
      <path d="M90 36L95 50L90 67L85 50Z" fill={`url(#${id})`} />
    </svg>
  );
}

export function SigilDivider() {
  return <div className="sigil-divider" aria-hidden="true"><span /><SigilMark /><span /></div>;
}
