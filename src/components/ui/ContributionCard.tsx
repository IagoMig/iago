import React from 'react';
import { GitCommitHorizontal, Layers } from 'lucide-react';
import { LiquidCard } from './LiquidCard';

const MONTHS = ['Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'];

/**
 * Deterministic 52-week x 7-day monochrome forged-steel contribution grid
 * echoing the 2026 GitHub activity rhythm (0 = idle, 1..4 = intensity levels).
 */
function buildContributionMatrix(): number[][] {
  const weeks = 52;
  const days = 7;

  // Approximate weekly intensity weights across Dec -> Nov matching the 2026 graph
  const monthWeights = [
    0.22, 0.25, 0.45, 0.55, // Dec
    0.30, 0.28, 0.42, 0.58, // Jan
    0.45, 0.35, 0.40, 0.32, // Feb
    0.48, 0.62, 0.72, 0.52, // Mar
    0.58, 0.48, 0.55, 0.65, // Apr
    0.52, 0.68, 0.62, 0.54, // May
    0.48, 0.74, 0.60, 0.45, // Jun
    0.40, 0.48, 0.38, 0.46, // Jul
    0.72, 0.80, 0.68, 0.78, // Aug
    0.66, 0.52, 0.62, 0.74, // Sep
    0.68, 0.76, 0.64, 0.72, // Oct
    0.58, 0.66, 0.52, 0.60, // Nov
    0.55, 0.64, 0.48, 0.44, // Late Nov
  ];

  // Key peak cells (week, day) from the 2026 contribution cadence
  const peaks = new Set([
    '7-5', '14-3', '19-3', '25-5', '32-1', '35-3', '40-4', '43-1', '49-5', '50-4',
  ]);

  const grid: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    const weight = monthWeights[w] ?? 0.45;
    for (let d = 0; d < days; d++) {
      if (peaks.has(`${w}-${d}`)) {
        col.push(4);
        continue;
      }
      // Deterministic pseudo-random per cell
      const n = Math.abs(Math.sin((w + 1) * 12.9898 + (d + 1) * 78.233) * 43758.5453) % 1;
      // Slightly quieter weekends (Sun = 0, Sat = 6)
      const dayBias = d === 0 || d === 6 ? 0.58 : 1.05;
      const score = n * weight * dayBias;

      if (score > 0.54) col.push(3);
      else if (score > 0.34) col.push(2);
      else if (score > 0.20) col.push(1);
      else col.push(0);
    }
    grid.push(col);
  }
  return grid;
}

const MATRIX = buildContributionMatrix();

// Monochrome forged-steel / obsidian palette matching the suminagashi background (zero glow)
const LEVEL_FILLS = [
  'rgba(18, 20, 26, 0.85)',
  'rgba(46, 52, 65, 0.82)',
  'rgba(82, 90, 108, 0.86)',
  'rgba(128, 138, 158, 0.90)',
  'rgba(186, 196, 214, 0.95)',
];

export const ContributionCard: React.FC = () => {
  return (
    <LiquidCard as="div" className="p-6 sm:p-7">
      <div className="space-y-5">
        {/* Header & metric summary */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block mb-2">
              Atividade · 2026
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] font-mono">
                418
              </span>
              <span className="text-sm sm:text-base font-medium text-zinc-300">
                contribuições apenas no Git neste ano
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed max-w-2xl">
              Histórico referente somente aos repositórios no GitHub — além das entregas diárias no Azure DevOps utilizado na empresa.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
            <span className="suminagashi-chip inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-zinc-300">
              <GitCommitHorizontal className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              GitHub · 418
            </span>
            <span className="suminagashi-chip inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-zinc-400">
              <Layers className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              + Azure DevOps (empresa)
            </span>
          </div>
        </div>

        {/* Monochrome metallic contribution grid */}
        <div className="pt-4 border-t suminagashi-divider" aria-hidden="true">
          <div className="grid grid-cols-12 text-[10px] font-mono text-zinc-500 mb-2 px-0.5">
            {MONTHS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <svg
            viewBox="0 0 572 77"
            className="w-full h-auto block"
            preserveAspectRatio="xMidYMid meet"
          >
            {MATRIX.map((week, wIdx) =>
              week.map((level, dIdx) => (
                <rect
                  key={`${wIdx}-${dIdx}`}
                  x={wIdx * 11}
                  y={dIdx * 11}
                  width={8.5}
                  height={8.5}
                  rx={1.8}
                  fill={LEVEL_FILLS[level]}
                  stroke={level === 0 ? 'rgba(90, 98, 116, 0.14)' : 'rgba(180, 190, 210, 0.12)'}
                  strokeWidth={0.5}
                />
              ))
            )}
          </svg>

          <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>GitHub · Últimos 12 meses</span>
            <div className="inline-flex items-center gap-1.5">
              <span>Menos</span>
              {LEVEL_FILLS.map((fill, i) => (
                <span
                  key={i}
                  className="inline-block w-2.5 h-2.5 rounded-[2px] border border-white/10"
                  style={{ backgroundColor: fill }}
                />
              ))}
              <span>Mais</span>
            </div>
          </div>
        </div>
      </div>
    </LiquidCard>
  );
};
