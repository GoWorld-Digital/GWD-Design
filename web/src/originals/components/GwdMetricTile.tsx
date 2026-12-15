import React, { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';

export type MetricWindow = '24h' | '7d' | '30d';

export interface GwdMetricTileProps {
  label?: string;
  targetValue?: number;
  unit?: string;
  delta?: string;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const SERIES_BY_WINDOW: Record<MetricWindow, number[]> = {
  '24h': [68, 74, 72, 81, 86, 84, 92, 96],
  '7d': [54, 61, 66, 70, 77, 83, 89, 94],
  '30d': [40, 48, 55, 62, 69, 78, 88, 95],
};

export const GwdMetricTile: React.FC<GwdMetricTileProps> = ({
  label = 'LIGHTHOUSE PERFORMANCE',
  targetValue = 98,
  unit = '/100',
  delta = '+4.2%',
  accentColor = '#34d399',
  reducedMotion,
  className = '',
}) => {
  const [windowKey, setWindowKey] = useState<MetricWindow>('7d');
  const [displayVal, setDisplayVal] = useState(targetValue);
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

  useEffect(() => {
    if (isReduced) {
      setDisplayVal(targetValue);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const duration = 520;
    const from = Math.max(0, Math.round(targetValue * 0.65));

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayVal(Math.round(from + (targetValue - from) * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetValue, windowKey, isReduced]);

  const points = SERIES_BY_WINDOW[windowKey];
  const polyPoints = points
    .map((v, i) => `${(i / (points.length - 1)) * 220},${56 - ((v - 35) / 65) * 48}`)
    .join(' ');

  return (
    <div
      data-testid="gwd-metric-tile"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`w-full max-w-sm mx-auto rounded-2xl border border-white/12 bg-[#0d1017] p-5 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
          {label}
        </span>
        <div className="flex gap-1 rounded-md border border-white/10 bg-black/40 p-0.5">
          {(['24h', '7d', '30d'] as const).map((win) => (
            <button
              key={win}
              type="button"
              onClick={() => setWindowKey(win)}
              className="rounded px-2 py-0.5 font-mono text-[10px] uppercase transition"
              style={{
                backgroundColor: windowKey === win ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: windowKey === win ? accentColor : 'rgba(255,255,255,0.5)',
              }}
            >
              {win}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-4xl font-semibold tracking-tight">{displayVal}</span>
          <span className="font-mono text-xs text-white/50">{unit}</span>
        </div>
        <span
          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-xs"
          style={{ color: accentColor }}
        >
          <TrendingUp className="h-3 w-3" />
          {delta}
        </span>
      </div>

      <svg viewBox="0 0 220 60" className="mt-4 h-14 w-full overflow-visible" aria-hidden="true">
        <polyline
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyPoints}
        />
      </svg>
    </div>
  );
};

export default GwdMetricTile;
