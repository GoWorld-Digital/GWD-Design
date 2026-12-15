import React, { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';

export type RevealDirection = 'up' | 'left' | 'scale';

export interface GwdScrollRevealProps {
  direction?: RevealDirection;
  distance?: number;
  durationMs?: number;
  staggerMs?: number;
  reducedMotion?: boolean;
  className?: string;
}

const ITEMS = [
  { code: '01', title: 'Deterministic Tokens', detail: 'Zero-runtime contrast verified surfaces.' },
  { code: '02', title: 'Reduced Motion Safe', detail: 'Honors prefers-reduced-motion automatically.' },
  { code: '03', title: 'Observer Orchestration', detail: 'Native IntersectionObserver with clean teardown.' },
];

export const GwdScrollReveal: React.FC<GwdScrollRevealProps> = ({
  direction = 'up',
  distance = 24,
  durationMs = 560,
  staggerMs = 90,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [replayEpoch, setReplayEpoch] = useState(0);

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
      setVisible(true);
      return;
    }
    setVisible(false);
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setVisible(true), 40);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, distance, replayEpoch, isReduced]);

  const hiddenTransform =
    direction === 'left'
      ? `translateX(-${distance}px)`
      : direction === 'scale'
        ? 'scale(0.94)'
        : `translateY(${distance}px)`;

  return (
    <div
      ref={containerRef}
      data-testid="gwd-scroll-reveal"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex w-full flex-col gap-4 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
          GWD // SCROLL REVEAL · {direction}
        </span>
        <button
          type="button"
          onClick={() => setReplayEpoch((v) => v + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80 transition hover:border-white/35"
        >
          <Eye className="h-3 w-3" />
          Replay Reveal
        </button>
      </div>

      <div key={replayEpoch} className="grid gap-3 sm:grid-cols-3">
        {ITEMS.map((item, idx) => {
          const delay = isReduced ? 0 : idx * Math.max(0, Number(staggerMs) || 90);
          return (
            <div
              key={item.code}
              className="rounded-lg border border-white/10 bg-[#141821] p-4"
              style={{
                opacity: visible || isReduced ? 1 : 0,
                transform: visible || isReduced ? 'none' : hiddenTransform,
                transition: isReduced
                  ? 'none'
                  : `opacity ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
              }}
            >
              <span className="font-mono text-[11px] text-[#93c5fd]">{item.code}</span>
              <h3 className="mt-1.5 text-sm font-semibold text-[#f4f1eb]">{item.title}</h3>
              <p className="mt-1 text-xs text-white/60">{item.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GwdScrollReveal;
