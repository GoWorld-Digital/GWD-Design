import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export type SplitMode = 'chars' | 'words' | 'lines';
export type SplitDirection = 'up' | 'down' | 'blur';

export interface GwdSplitTextProps {
  text?: string;
  splitBy?: SplitMode;
  staggerMs?: number;
  durationMs?: number;
  direction?: SplitDirection;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdSplitText: React.FC<GwdSplitTextProps> = ({
  text = 'Design engineering built for real velocity.',
  splitBy = 'words',
  staggerMs = 45,
  durationMs = 520,
  direction = 'up',
  accentColor = '#dce6fe',
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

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
      setRevealed(true);
      return;
    }
    setRevealed(false);
    const id = window.setTimeout(() => setRevealed(true), 24);
    return () => window.clearTimeout(id);
  }, [text, splitBy, direction, replayKey, isReduced]);

  const segments = React.useMemo(() => {
    if (splitBy === 'chars') return Array.from(text);
    if (splitBy === 'lines') return text.split(/\n|(?<=[.!?])\s+/);
    return text.split(/(\s+)/);
  }, [text, splitBy]);

  const initialTransform =
    direction === 'down'
      ? 'translateY(-14px)'
      : direction === 'blur'
        ? 'scale(0.96)'
        : 'translateY(14px)';

  return (
    <div
      data-testid="gwd-split-text"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex w-full flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
          GWD // SPLIT TEXT · {splitBy}
        </span>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80 transition hover:border-white/35 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          Replay
        </button>
      </div>

      <p
        key={replayKey}
        aria-label={text}
        className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl"
        style={{ color: accentColor }}
      >
        {segments.map((seg, idx) => {
          if (/^\s+$/.test(seg) && splitBy === 'words') {
            return <span key={idx}>{seg}</span>;
          }
          const delay = isReduced ? 0 : idx * Math.max(0, Number(staggerMs) || 45);
          return (
            <span
              key={idx}
              aria-hidden="true"
              className={splitBy === 'lines' ? 'block' : 'inline-block'}
              style={{
                opacity: revealed || isReduced ? 1 : 0,
                transform: revealed || isReduced ? 'none' : initialTransform,
                filter:
                  revealed || isReduced
                    ? 'none'
                    : direction === 'blur'
                      ? 'blur(6px)'
                      : 'none',
                transition: isReduced
                  ? 'none'
                  : `opacity ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, filter ${durationMs}ms ease ${delay}ms`,
              }}
            >
              {seg === ' ' ? '\u00A0' : seg}
            </span>
          );
        })}
      </p>

      <div className="text-xs font-mono text-white/50">
        Stagger {staggerMs}ms · Duration {durationMs}ms · Direction {direction}
      </div>
    </div>
  );
};

export default GwdSplitText;
