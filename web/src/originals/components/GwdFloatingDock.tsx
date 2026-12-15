import React, { useEffect, useState } from 'react';
import { Compass, Cpu, Layers, Palette, Sparkles, Terminal } from 'lucide-react';

export interface GwdFloatingDockProps {
  magnification?: number;
  accentColor?: string;
  showLabels?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const DOCK_ITEMS = [
  { id: 'discover', label: 'Discover', Icon: Compass },
  { id: 'components', label: 'Components', Icon: Layers },
  { id: 'backgrounds', label: 'Effects', Icon: Sparkles },
  { id: 'tokens', label: 'Tokens', Icon: Palette },
  { id: 'ai', label: 'AI Studio', Icon: Cpu },
  { id: 'cli', label: 'CLI', Icon: Terminal },
];

export const GwdFloatingDock: React.FC<GwdFloatingDockProps> = ({
  magnification = 1.38,
  accentColor = '#93c5fd',
  showLabels = true,
  reducedMotion,
  className = '',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeId, setActiveId] = useState('components');
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);
  const maxScale = Math.max(1, Math.min(1.6, Number(magnification) || 1.38));

  return (
    <div
      data-testid="gwd-floating-dock"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex min-h-[220px] w-full flex-col items-center justify-end gap-5 rounded-xl border border-white/10 bg-[#0b0d12] p-6 ${className}`}
    >
      <div className="font-mono text-xs text-white/60">
        Active destination: <span style={{ color: accentColor }}>{activeId}</span>
      </div>

      <nav
        aria-label="Floating Studio Dock"
        onMouseLeave={() => setHoveredIdx(null)}
        className="flex flex-wrap items-end justify-center gap-2 rounded-2xl border border-white/15 bg-[#141822]/90 px-3 py-2.5 backdrop-blur-md"
      >
        {DOCK_ITEMS.map(({ id, label, Icon }, idx) => {
          const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
          const scale =
            isReduced || dist > 2
              ? 1
              : dist === 0
                ? maxScale
                : 1 + (maxScale - 1) * (dist === 1 ? 0.45 : 0.16);
          const isActive = activeId === id;

          return (
            <button
              key={id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={() => setActiveId(id)}
              aria-label={label}
              aria-pressed={isActive}
              style={{
                transform: isReduced ? 'none' : `scale(${scale.toFixed(2)})`,
                transformOrigin: 'bottom center',
                borderColor: isActive ? accentColor : 'rgba(255,255,255,0.12)',
                transition: isReduced ? 'none' : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl border bg-[#1c2130] text-[#f4f1eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <Icon className="h-4 w-4" style={{ color: isActive ? accentColor : '#cbd5e1' }} />
              {showLabels && (
                <span className="pointer-events-none absolute -top-7 rounded bg-black/90 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {label}
                </span>
              )}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 h-1 w-1 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default GwdFloatingDock;
